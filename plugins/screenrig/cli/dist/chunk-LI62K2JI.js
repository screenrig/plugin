import { createRequire as screenrigCreateRequire } from "node:module";
const require = screenrigCreateRequire(import.meta.url);
import {
  requireOptionGroup
} from "./chunk-Y7ESIVPC.js";

// dist/cli-commands/context-options.js
function addContextOptions(command, what, optional = false) {
  command.option("--context <TEXT>", "What the ".concat(what, " is for, where it is used and how it stays current (markdown)")).option("--context-file <FILE>", "Read the context from a file, or - for stdin");
  requireOptionGroup(command, optional ? "atMostOne" : "exactlyOne", ["--context", "--context-file"]);
  return command;
}

// dist/apex-origin.js
var APEX_HOSTS = /* @__PURE__ */ new Map([
  ["api.screenrig.ai", "screenrig.ai"],
  ["api.stage.screenrig.ai", "stage.screenrig.ai"],
  ["api.screenrig.localhost", "screenrig.localhost"]
]);
function apexHost(apiHostname) {
  return APEX_HOSTS.get(apiHostname);
}

export {
  addContextOptions,
  apexHost
};
