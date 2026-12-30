import { argv, env, exit, spawn, wait, writeError } from "ziran/process/process";

function fail(message: string): void {
  writeError(message + "\n");
  exit(2);
}

const root = env("ZIRAN_ROOT");
if (!root) {
  fail("Set ZIRAN_ROOT to the Ziran SDK directory");
}
const args = argv().slice(1);
if (
  (args.length !== 1 && args.length !== 3) ||
  !args[0].endsWith(".zx") ||
  (args.length === 3 && (args[1] !== "-o" || !args[2]))
) {
  fail("usage: zx2native IMAGE.zx [-o OUTPUT]");
}
const command = ["build", args[0], "--target", "native"];
if (args.length === 3) {
  command.push("-o", args[2]);
}

const pid = spawn(root + "/ziran", command);
if (pid < 0) {
  fail("Could not start ziran build");
}
const status = wait(pid);
exit(status < 0 ? 1 : status);
