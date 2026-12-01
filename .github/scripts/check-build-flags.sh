#!/usr/bin/env bash
# Build-flag guard for RUSTSEC-2026-0620 (curve25519-dalek AVX-512 backend),
# SEC-43. deny.toml and app/src-tauri/deny.toml ignore that advisory for
# curve25519-dalek 4.1.3 (via spake2 0.4.0) only because the buggy AVX-512
# backend is never compiled in our builds:
#   - 4.0.0..=4.1.3 compile it only on a NIGHTLY rustc (build.rs sets
#     cfg(nightly)), then pick it at run time on avx512ifma+avx512vl CPUs;
#   - 5.0.0 compiles it with --cfg curve25519_dalek_backend="avx512" or the
#     avx512ifma/avx512vl target features (also via target-cpu=native).
# The ignore is by advisory ID, so it would also hide a future regression.
# This script fails when any of those conditions could appear:
#   1. rust-toolchain.toml is not channel = "stable";
#   2. a workflow installs a non-stable toolchain;
#   3. any tracked build/config file sets a dalek backend cfg, AVX-512 target
#      features, target-cpu, RUSTC_BOOTSTRAP or a nightly toolchain, or a
#      .cargo/config file exists at all (rustflags would hide there);
#   4. a Cargo.lock holds a curve25519-dalek version other than 4.1.x (safe on
#      stable) or >= 5.1.0 (patched).
# Usage: check-build-flags.sh [REPO_ROOT]   (default: current directory)
set -euo pipefail
root=${1:-.}
fail=0
err() { echo "::error file=$1::$2"; fail=1; }

# 1. Pinned toolchain must be stable.
tc="$root/rust-toolchain.toml"
if [ ! -f "$tc" ]; then
  err "$tc" "missing: the repo must pin channel = \"stable\""
elif ! grep -qE '^\s*channel\s*=\s*"stable"\s*$' "$tc"; then
  err "$tc" "toolchain channel must be \"stable\" (RUSTSEC-2026-0620: nightly enables dalek's AVX-512 backend)"
fi

# 2. Workflows: every toolchain input must be stable.
shopt -s nullglob
for f in "$root"/.github/workflows/*.yml "$root"/.github/workflows/*.yaml; do
  while IFS= read -r line; do
    val=$(sed -E 's/^[^:]*toolchain:[[:space:]]*["'\'']?([^"'\'' #]*).*/\1/' <<<"${line#*:}")
    if [ "$val" != "stable" ]; then
      err "$f" "toolchain must be stable: $line"
    fi
  done < <(grep -nE '^\s*toolchain:\s*' "$f" || true)
done

# 3. No .cargo/config*, and no dangerous flags in tracked build/config files.
#    Docs (*.md), lockfiles, deny policies and this script only describe them.
files=$(git -C "$root" ls-files)
if grep -E '(^|/)\.cargo/config(\.toml)?$' <<<"$files"; then
  err "$root" ".cargo/config is not allowed (rustflags there bypass review); put build settings in Cargo.toml"
fi
pattern='curve25519_dalek_backend|avx512|target-cpu|target[-_]feature|RUSTC_BOOTSTRAP|\+nightly|nightly-[0-9]{4}|channel\s*=\s*"nightly"|toolchain:\s*nightly'
while IFS= read -r rel; do
  case "$rel" in
    *.md|*Cargo.lock|*deny.toml|.github/scripts/check-build-flags.sh) continue ;;
    *.png|*.webp|*.jpg|*.jpeg|*.gif|*.ico|*.icns|*.mp4|*.woff|*.woff2|*.ttf) continue ;;
  esac
  [ -f "$root/$rel" ] || continue
  if hits=$(grep -nIE "$pattern" "$root/$rel"); then
    err "$rel" "AVX-512 / target-cpu / nightly build setting (RUSTSEC-2026-0620, SEC-43): $hits"
  fi
done <<<"$files"

# 4. Locked curve25519-dalek versions.
for lock in "$root/Cargo.lock" "$root/app/src-tauri/Cargo.lock"; do
  [ -f "$lock" ] || continue
  while IFS= read -r ver; do
    case "$ver" in
      4.1.*) ;;                                  # backend needs nightly
      5.[1-9]*|5.[1-9][0-9]*|[6-9].*) ;;         # patched (>= 5.1.0)
      *) err "$lock" "curve25519-dalek $ver is affected by RUSTSEC-2026-0620; upgrade to >= 5.1.0" ;;
    esac
  done < <(awk '/^name = "curve25519-dalek"$/ {getline; gsub(/version = |"/, ""); print}' "$lock")
done

if [ "$fail" -ne 0 ]; then
  exit 1
fi
echo "build flags ok: stable toolchain, no AVX-512 dalek backend, curve25519-dalek 4.1.x or >= 5.1.0"
