//! Guard for `tauri-plugin-single-instance` on macOS (SEC-44, THREAT_MODEL
//! TH-40, Warden review of PR #22).
//!
//! On macOS the plugin (=2.5.5, no `semver` feature) uses a Unix socket at a
//! fixed path in the shared, world-writable `/tmp`:
//! `/tmp/<identifier with '.' and '-' replaced by '_'>_si.sock`. At start it
//! connects to that path; if anything accepts, it writes its working
//! directory and arguments there and exits with status 0. So another local
//! user who creates a listening socket at that path first makes Pigeon quit
//! silently on every launch and receives its cwd and argv.
//!
//! Before registering the plugin, `main.rs` checks that the path is either
//! absent or a socket owned by this user (`lstat`, so a symlink is refused).
//! Otherwise the plugin is skipped: Pigeon starts normally and `share.lock`
//! still keeps a second copy from sharing (`ALREADY_SHARING`). The residual
//! race (the path appears between this check and the plugin's connect) is
//! accepted (Low).
//!
//! Windows (named mutex in the session namespace + a message-only window)
//! and Linux (a name on the per-user D-Bus session bus) are not in `/tmp` and
//! need no guard.

use std::path::PathBuf;

/// The pinned plugin version this path formula was read from. A bump must
/// re-check `platform_impl/macos.rs` (`socket_path`); the test
/// `plugin_pin_matches_the_reviewed_version` fails until this is updated.
pub const REVIEWED_PLUGIN_VERSION: &str = "=2.5.5";

/// The socket path `tauri-plugin-single-instance` =2.5.5 uses on macOS.
pub fn socket_path(identifier: &str) -> PathBuf {
    PathBuf::from(format!(
        "/tmp/{}_si.sock",
        identifier.replace(['.', '-'], "_")
    ))
}

/// True if `path` does not exist, or is a Unix socket (not a symlink)
/// owned by `uid`. Anything else (another user's socket, a symlink, a
/// regular file, a directory, an unreadable path) is refused.
#[cfg(unix)]
pub fn path_is_ours(path: &std::path::Path, uid: u32) -> bool {
    use std::os::unix::fs::{FileTypeExt, MetadataExt};
    match std::fs::symlink_metadata(path) {
        Err(e) => e.kind() == std::io::ErrorKind::NotFound,
        Ok(m) => m.file_type().is_socket() && m.uid() == uid,
    }
}

/// Whether it is safe to register the single-instance plugin for this app
/// `identifier` on this OS.
#[cfg(target_os = "macos")]
pub fn plugin_is_safe(identifier: &str) -> bool {
    // SAFETY: geteuid has no preconditions and cannot fail.
    let uid = unsafe { libc::geteuid() };
    path_is_ours(&socket_path(identifier), uid)
}

/// Not in `/tmp` on Windows (named mutex) or Linux (D-Bus session bus).
#[cfg(not(target_os = "macos"))]
pub fn plugin_is_safe(_identifier: &str) -> bool {
    true
}

#[cfg(test)]
mod tests {
    use super::*;

    const MANIFEST: &str = include_str!("../Cargo.toml");
    const TAURI_CONF: &str = include_str!("../tauri.conf.json");

    #[test]
    fn socket_path_matches_the_plugin_formula() {
        assert_eq!(
            socket_path("app.flypigeon.pigeon"),
            PathBuf::from("/tmp/app_flypigeon_pigeon_si.sock")
        );
        assert_eq!(socket_path("a-b.c"), PathBuf::from("/tmp/a_b_c_si.sock"));
        let conf: serde_json::Value = serde_json::from_str(TAURI_CONF).unwrap();
        assert_eq!(conf["identifier"], "app.flypigeon.pigeon");
    }

    /// The guard copies the plugin's private path formula, so a version
    /// bump (or turning on its `semver` feature, which changes the path)
    /// must come back to Warden.
    #[test]
    fn plugin_pin_matches_the_reviewed_version() {
        let line = MANIFEST
            .lines()
            .find(|l| l.trim_start().starts_with("tauri-plugin-single-instance"))
            .expect("plugin dependency line");
        assert!(
            line.contains(&format!("\"{REVIEWED_PLUGIN_VERSION}\"")),
            "single-instance plugin changed ({line}); re-review its macOS socket path, \
             then update REVIEWED_PLUGIN_VERSION"
        );
        assert!(
            !line.contains("semver"),
            "the semver feature changes the socket path"
        );
    }

    #[cfg(unix)]
    mod unix {
        use super::super::*;
        use std::os::unix::fs::MetadataExt;
        use std::os::unix::net::UnixListener;
        use std::path::Path;

        fn me(dir: &Path) -> u32 {
            std::fs::metadata(dir).unwrap().uid()
        }

        #[test]
        fn absent_path_is_ours() {
            let dir = tempfile::tempdir().unwrap();
            assert!(path_is_ours(&dir.path().join("x_si.sock"), me(dir.path())));
        }

        #[test]
        fn own_socket_is_ours_but_not_for_another_user() {
            let dir = tempfile::tempdir().unwrap();
            let sock = dir.path().join("x_si.sock");
            let _l = UnixListener::bind(&sock).unwrap();
            let uid = me(dir.path());
            assert!(path_is_ours(&sock, uid));
            // The same socket seen by any other uid: another user's squat.
            assert!(!path_is_ours(&sock, uid.wrapping_add(1)));
        }

        #[test]
        fn symlink_file_and_directory_are_refused() {
            let dir = tempfile::tempdir().unwrap();
            let uid = me(dir.path());
            let real = dir.path().join("real_si.sock");
            let _l = UnixListener::bind(&real).unwrap();

            let link = dir.path().join("link_si.sock");
            std::os::unix::fs::symlink(&real, &link).unwrap();
            assert!(!path_is_ours(&link, uid), "symlink to a socket");

            let file = dir.path().join("file_si.sock");
            std::fs::write(&file, b"").unwrap();
            assert!(!path_is_ours(&file, uid), "regular file");

            let sub = dir.path().join("dir_si.sock");
            std::fs::create_dir(&sub).unwrap();
            assert!(!path_is_ours(&sub, uid), "directory");

            let dangling = dir.path().join("dangling_si.sock");
            std::os::unix::fs::symlink(dir.path().join("nope"), &dangling).unwrap();
            assert!(!path_is_ours(&dangling, uid), "dangling symlink");
        }
    }
}
