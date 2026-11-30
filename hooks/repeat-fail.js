// Counts repeated failures of the same tool call; at N failures injects a "stop, run real-problem" reminder.
const fs = require("fs"), os = require("os"), path = require("path"), crypto = require("crypto");
const N = 4;
let d;
try { d = JSON.parse(fs.readFileSync(0, "utf8")); } catch { process.exit(0); }
const inp = d.tool_input || {};
const target = inp.command || inp.file_path || inp.pattern || inp.url || JSON.stringify(inp);
const id = crypto.createHash("sha1").update(`${d.tool_name}|${String(target).slice(0, 300)}`).digest("hex").slice(0, 16);
const dir = path.join(os.tmpdir(), "repeat-fail", String(d.session_id || "x").slice(0, 36));
const f = path.join(dir, id);
fs.mkdirSync(dir, { recursive: true });
if (d.hook_event_name === "PostToolUse") { try { fs.unlinkSync(f); } catch {} process.exit(0); }
let n = 0;
try { n = parseInt(fs.readFileSync(f, "utf8"), 10) || 0; } catch {}
n += 1;
fs.writeFileSync(f, String(n));
if (n >= N) {
  fs.writeFileSync(f, "0");
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: "PostToolUseFailure", additionalContext:
    `STOP. The same ${d.tool_name} call has failed ${n} times. Do not try again. Tell the user in the chat that you stopped, then follow the real-problem skill (~/.claude/skills/real-problem/SKILL.md): state what failed with the exact error, ask "what is the real problem here?", isolate it with evidence, and only then write code.` } }));
}
