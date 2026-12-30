#!/bin/sh
set -eu
: "${ZIRAN_ROOT:?Set ZIRAN_ROOT to the absolute SDK path}"
ziran=$ZIRAN_ROOT/ziran
here=$(CDPATH= cd -- "$(dirname "$0")" && pwd)
work=$(mktemp -d "$here/test-XXXXXX")
trap 'rm -rf "$work"' EXIT
cd "$work"
printf '%s\n' 'import { print } from "ziran";' 'print("converted");' > main.ts
"$ziran" build main.ts -o "$work/input.zx"
run() {
    "$ziran" run "$here/zx2native.zx" -- "$@"
}
run "$work/input.zx" -o "$work/native program"
test "$("$work/native program")" = converted
if run "$work/input.zx" --target web; then exit 1; else test "$?" = 2; fi
if run "$work/missing.zx"; then exit 1; fi
