import { createRequire as screenrigCreateRequire } from "node:module";
const require = screenrigCreateRequire(import.meta.url);
import {
  formatLogfmtValue
} from "./chunk-MET7SRYP.js";
import "./chunk-V7LAJBVM.js";
import "./chunk-7X44XU45.js";
import "./chunk-EWLNRK2K.js";
import "./chunk-ZJCPKAKD.js";
import "./chunk-6GLHD4MC.js";
import "./chunk-FU3IDVIF.js";
import "./chunk-UGSOEOOU.js";
import "./chunk-DEUL7ZFF.js";
import "./chunk-CBXY3MFS.js";
import "./chunk-RSXEZUCE.js";
import "./chunk-CDJ5KXSD.js";
import {
  redactEvent,
  redactText
} from "./chunk-KNQNEC2Z.js";
import "./chunk-NZQ5YDS4.js";

// dist/dev/output.js
function formatDevLine(entry) {
  const parts = ["at=".concat(entry.at), "type=".concat(entry.type)];
  if (entry.level)
    parts.push("level=".concat(entry.level));
  if (entry.code)
    parts.push("code=".concat(formatLogfmtValue(entry.code)));
  if (entry.message)
    parts.push("message=".concat(formatLogfmtValue(redactText(entry.message))));
  for (const [key, value] of Object.entries(redactEvent(entry.detail ?? {}))) {
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean")
      parts.push("".concat(key, "=").concat(formatLogfmtValue(typeof value === "string" ? redactText(value) : value)));
  }
  return parts.join(" ");
}
function devEventData(entry) {
  return redactEvent({
    event: entry.type,
    at: entry.at,
    ...entry.level ? { level: entry.level } : {},
    ...entry.code ? { code: entry.code } : {},
    ...entry.message ? { message: redactText(entry.message) } : {},
    ...entry.detail ?? {}
  });
}
export {
  devEventData,
  formatDevLine
};
