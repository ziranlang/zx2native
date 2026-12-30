# zx2native

This ZX01 command runs `ziran build --target native` through the SDK's process bindings and returns the build status. It requires a local Ziran SDK on Linux.

```sh
export ZIRAN_ROOT=/absolute/path/to/ziran
"$ZIRAN_ROOT/ziran" run /absolute/zx2native.zx -- /absolute/input.zx -o /absolute/program
```

Omit `-o` to use the SDK default. Pass a saved `.zx` image. The SDK launcher validates paths and checks for output aliases before dispatch.

## Download and verify

Set `REV` to a trusted full commit ID and `SHA256` to the expected image digest.

```sh
curl -fL "https://git.waozi.xyz/ziran/zx2native/raw/commit/$REV/zx2native.zx" -o zx2native.zx
printf '%s  %s\n' "$SHA256" zx2native.zx | sha256sum -c -
```

## Rebuild and test from this directory

```sh
"$ZIRAN_ROOT/ziran" build main.ts -o zx2native.zx
./test.sh
```
