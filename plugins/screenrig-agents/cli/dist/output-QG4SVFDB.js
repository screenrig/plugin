import { createRequire as screenrigCreateRequire } from "node:module";
const require = screenrigCreateRequire(import.meta.url);
import {
  formatLogfmtValue
} from "./chunk-C7SBULJW.js";
import "./chunk-V7LAJBVM.js";
import "./chunk-7X44XU45.js";
import "./chunk-43Y5E55V.js";
import "./chunk-TW2MCKG3.js";
import "./chunk-Y3QD5GIE.js";
import "./chunk-CBU3DPIB.js";
import "./chunk-3B4JB7R7.js";
import "./chunk-UEF6L7X6.js";
import "./chunk-DI5RRCKV.js";
import "./chunk-RSXEZUCE.js";
import "./chunk-FHX5YTTO.js";
import {
  redactEvent,
  redactText
} from "./chunk-I3OHWFXH.js";
import "./chunk-3FYAGULW.js";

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
