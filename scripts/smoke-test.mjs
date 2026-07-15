import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const packageJson = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const extension = await readFile(join(root, "extensions/skill-anywhere.ts"), "utf8");
const skill = await readFile(join(root, "skills/pi-skill-anywhere/SKILL.md"), "utf8");

assert.equal(packageJson.name, "pi-skill-anywhere");
assert.deepEqual(packageJson.pi.extensions, ["./extensions/skill-anywhere.ts"]);
assert.deepEqual(packageJson.pi.skills, ["./skills"]);
assert.match(extension, /export default function \(pi: ExtensionAPI\)/);
assert.match(extension, /SKILL_PREFIX_AT_CURSOR/);
assert.match(extension, /fuzzyFilter/);
assert.match(skill, /^name: pi-skill-anywhere/m);
assert.match(skill, /^description: .+/m);

console.log("smoke: package manifest, extension entry point, and skills-cli SKILL.md passed");
