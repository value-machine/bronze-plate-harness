#!/usr/bin/env node
/**
 * Skill admission check — no skill lands in .agents/skills/ unless the catalog knows it
 * and it follows the recurring structure.
 * Registry SSOT: .agents/skills/router/references/catalog.md
 * Structure SSOT: .agents/skills/meta-write-skill/references/skill-template.md
 *
 * Usage:
 *   node scripts/validate-skills.cjs → "validate-skills: OK (…)", exit 0 | errors, exit 1
 *   node scripts/validate-skills.cjs --system <path…> → for the folders of one app system: the system
 *     skill to read and keep true, or its size and whether it needs one. Always exit 0
 *
 * `system-*` skills describe one large system of the app. Agents write them without asking
 * (.claude/rules/agent-behavior.md § Protected Files), so checkSystemSkill keeps them to a fixed
 * shape that can't steer how agents work. How to write one: loop-check/references/system-skill.md.
 */

const fs = require("fs");
const path = require("path");

const SKILLS_DIR = path.join(".agents", "skills");
const CATALOG = path.join(SKILLS_DIR, "router", "references", "catalog.md");
const NAME_PATTERN = /^(router|(loop|spec|meta)-[a-z]+(-[a-z]+)*)$/;
const SECTIONS = ["Edges", "Steps", "Examples", "Output", "Not for"];
const EDGE_FIELDS = ["In", "Out", "Calls", "Called by", "Next", "Owner stops"];
const MAX_DESCRIPTION = 1024;
const SYSTEM_NAME = /^system-[a-z0-9]+(-[a-z0-9]+)*$/;
const SYSTEM_SECTIONS = ["Covers", "Map", "How it works", "Never break", "Common changes", "Traps"];
/** Every session loads every description, so these stay far below MAX_DESCRIPTION. */
const MAX_SYSTEM_DESCRIPTION = 250;
/** Over one of these, a system needs a skill (owner's starting estimates, system-skills D2). */
const LARGE_FILES = 25;
const LARGE_LINES = 2500;
const PLACES = { app: /^src\//, server: /^(supabase\/functions|cloud-functions)\//, database: /^supabase\/migrations\// };
const REPO_PATH = /(?<![\w@.-]|[\w@-]\/)(?:src|supabase|cloud-functions|public|tests|scripts|documentation)\/[^\s`"'()|,;[\]]*/g;
const AGENT_CONTROL = /\.agents\/|\.\.\/(router|(loop|spec|meta)-[a-z-]+)\/|\.(claude|cursor|husky|github)\/|AGENTS\.md|CLAUDE\.md/;
const SKILL_LINK = /\]\(\.\.\/([a-z0-9-]+)\/SKILL\.md\)/g;

/** @param {string} text */
function stripCode(text) {
  return text.replace(/`/g, "").trim();
}

/**
 * Markdown table rows (cells trimmed), skipping header and separator rows.
 * @param {string} text
 * @returns {string[][]}
 */
function tableRows(text) {
  const rows = [];
  for (const line of text.split("\n")) {
    if (!line.trim().startsWith("|")) continue;
    const cells = line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
    if (cells.every((c) => /^:?-+:?$/.test(c))) continue;
    rows.push(cells);
  }
  return rows;
}

/**
 * Text of one `## <title>` section, up to the next `## ` heading.
 * @param {string} text
 * @param {string} title
 */
function section(text, title) {
  const lines = text.split("\n");
  const start = lines.findIndex((l) => l.trim() === `## ${title}`);
  if (start === -1) return "";
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => l.startsWith("## "));
  return (end === -1 ? rest : rest.slice(0, end)).join("\n");
}

/**
 * `## ` / `### ` headings outside code fences.
 * @param {string} text
 */
function headings(text) {
  const found = [];
  let inFence = false;
  for (const line of text.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    else if (!inFence && /^#{2,3} /.test(line)) found.push(line.trim());
  }
  return found;
}

/**
 * Minimal frontmatter reader: `key: value` and folded `key: >-` blocks.
 * @param {string} text
 * @returns {Record<string, string> | null}
 */
function frontmatter(text) {
  const match = /^---\n([\s\S]*?)\n---/.exec(text);
  if (!match) return null;
  const data = {};
  let key = null;
  for (const line of match[1].split("\n")) {
    const pair = /^([a-z_-]+):\s*(.*)$/i.exec(line);
    if (pair) {
      key = pair[1];
      data[key] = /^[>|]-?$/.test(pair[2]) ? "" : pair[2].replace(/^["']|["']$/g, "");
    } else if (key && /^\s+\S/.test(line)) {
      data[key] = `${data[key]} ${line.trim()}`.trim();
    }
  }
  return data;
}

/** @param {string} file */
function readIfExists(file) {
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
}

/**
 * @param {string} rootDir
 * @returns {Map<string, {status: string}> | null} skill → catalog row
 */
function readCatalog(rootDir) {
  const text = readIfExists(path.join(rootDir, CATALOG));
  if (text === null) return null;
  const skills = new Map();
  for (const [name, status] of tableRows(section(text, "Skills")).slice(1)) {
    skills.set(stripCode(name), { status: stripCode(status) });
  }
  return skills;
}

/**
 * @param {string} text SKILL.md contents
 * @returns {Map<string, string>} edge field → value cell
 */
function edgeFields(text) {
  const fields = new Map();
  for (const [field, value] of tableRows(section(text, "Edges"))) {
    if (field !== "Field") fields.set(field, value || "");
  }
  return fields;
}

/** @param {string} cell */
function linkedSkills(cell) {
  return [...(cell || "").matchAll(SKILL_LINK)].map((m) => m[1]);
}

/**
 * Checks 2–4, 8, 9 for one built skill.
 * @param {string} name
 * @param {string} text
 * @param {string} dir
 * @returns {string[]}
 */
function checkSkillFile(name, text, dir) {
  const errors = [];
  const meta = frontmatter(text);
  if (!NAME_PATTERN.test(name)) errors.push(`${name}: name must be router | loop-* | spec-* | meta-*`);
  if (!meta) return [...errors, `${name}: missing frontmatter`];
  if (meta.name !== name) errors.push(`${name}: frontmatter name "${meta.name}" ≠ folder`);
  const description = meta.description || "";
  if (!description) errors.push(`${name}: missing description`);
  if (description.length > MAX_DESCRIPTION) errors.push(`${name}: description over ${MAX_DESCRIPTION} characters`);
  if (description && !/use when/i.test(description)) errors.push(`${name}: description lacks "Use when"`);
  const order = headings(text).filter((h) => h.startsWith("## ")).map((h) => h.slice(3));
  const present = SECTIONS.filter((s) => order.includes(s));
  if (present.length !== SECTIONS.length) {
    errors.push(`${name}: missing sections ${SECTIONS.filter((s) => !order.includes(s)).join(", ")}`);
  } else if (present.map((s) => order.indexOf(s)).some((i, k, a) => k > 0 && i < a[k - 1])) {
    errors.push(`${name}: sections out of order (want ${SECTIONS.join(" → ")})`);
  }
  const edges = edgeFields(text);
  const missingEdges = EDGE_FIELDS.filter((f) => !edges.has(f));
  if (missingEdges.length) errors.push(`${name}: Edges missing ${missingEdges.join(", ")}`);
  if (name.startsWith("spec-")) {
    const callers = new Set(linkedSkills(edges.get("Called by")).filter((s) => s === "router" || s.startsWith("loop-")));
    if (callers.size < 2) errors.push(`${name}: a specialist needs ≥ 2 loop callers (skill-loop D53), has ${callers.size}`);
  }
  if (name.startsWith("loop-") && !hasEvalCase(dir)) errors.push(`${name}: loop skills need evals/<case>/prompt.md (skill-loop D59)`);
  return errors;
}

/** @param {string} dir */
function hasEvalCase(dir) {
  const evals = path.join(dir, "evals");
  if (!fs.existsSync(evals)) return false;
  return fs.readdirSync(evals).some((c) => fs.existsSync(path.join(evals, c, "prompt.md")));
}

/**
 * Check 5: Calls ⇄ Called by between built skills.
 * @param {Map<string, Map<string, string>>} edgesBySkill
 */
function checkReciprocity(edgesBySkill) {
  const errors = [];
  for (const [name, edges] of edgesBySkill) {
    for (const callee of linkedSkills(edges.get("Calls"))) {
      const other = edgesBySkill.get(callee);
      if (other && !linkedSkills(other.get("Called by")).includes(name)) {
        errors.push(`${name} calls ${callee}, but ${callee} § Called by does not list ${name}`);
      }
    }
    for (const caller of linkedSkills(edges.get("Called by"))) {
      const other = edgesBySkill.get(caller);
      if (other && !linkedSkills(other.get("Calls")).includes(name)) {
        errors.push(`${name} lists ${caller} in Called by, but ${caller} § Calls does not link ${name}`);
      }
    }
  }
  return errors;
}

/**
 * Checks 1 and 6: every folder has a built catalog row, and every built row has a folder.
 * @param {string[]} folders
 * @param {Map<string, {status: string}>} catalog
 */
function checkAdmission(folders, catalog) {
  const errors = [];
  for (const folder of folders) {
    const row = catalog.get(folder);
    if (folder.startsWith("system-")) {
      if (row) errors.push(`${folder}: system skills stay out of the catalog`);
    } else if (!row) errors.push(`${folder}: not in catalog — add it via meta-write-skill (skill-loop D37)`);
    else if (row.status !== "built") errors.push(`${folder}: folder exists but catalog status is "${row.status}"`);
  }
  for (const [name, row] of catalog) {
    if (row.status === "built" && !folders.includes(name)) errors.push(`${name}: catalog says built, folder missing`);
  }
  return errors;
}

/** Files under a folder, or the file itself; `*` in a file name matches. @param {string} rootDir @param {string} rel */
function filesAt(rootDir, rel) {
  const clean = rel.replace(/\\/g, "/").replace(/^\.\/|\/$/g, "");
  if (clean.includes("*")) {
    const pattern = new RegExp(`^${clean.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^/]*")}$`);
    return filesAt(rootDir, path.posix.dirname(clean)).filter((file) => pattern.test(file));
  }
  const stat = fs.lstatSync(path.join(rootDir, clean), { throwIfNoEntry: false });
  if (!stat?.isDirectory()) return stat ? [clean] : [];
  return fs.readdirSync(path.join(rootDir, clean)).flatMap((name) => filesAt(rootDir, `${clean}/${name}`));
}

/** The paths listed in § Covers. @param {string} text SKILL.md contents */
function coveredPaths(text) {
  return [...section(text, "Covers").matchAll(/^\s*- `([^`]+)`/gm)].map((m) => m[1]);
}

/**
 * A system skill describes the app and nothing else, and points only to files that exist.
 * @param {string} rootDir
 * @param {string} name
 * @returns {string[]}
 */
function checkSystemSkill(rootDir, name) {
  const dir = `.agents/skills/${name}`;
  const text = readIfExists(path.join(rootDir, dir, "SKILL.md"));
  const meta = text && frontmatter(text);
  if (!meta) return [`${name}: SKILL.md or its frontmatter is missing`];
  const description = meta.description || "";
  const covers = coveredPaths(text);
  const extraKeys = /^---\n([\s\S]*?)\n---/.exec(text)[1].split("\n").filter((l) => /^\S/.test(l) && !/^(name|description):/.test(l));
  const sections = headings(text).filter((h) => h.startsWith("## ")).map((h) => h.slice(3));
  const files = filesAt(rootDir, dir);
  const problems = [
    [!SYSTEM_NAME.test(name) || meta.name !== name, "name must be system-<name>, the same in folder and frontmatter"],
    [extraKeys.length > 0, "frontmatter allows only name and description"],
    [!/use when/i.test(description) || description.length > MAX_SYSTEM_DESCRIPTION, `description needs "Use when" and at most ${MAX_SYSTEM_DESCRIPTION} characters`],
    [sections.join() !== SYSTEM_SECTIONS.join(), `sections must be exactly ${SYSTEM_SECTIONS.join(" → ")}`],
    [!covers.length || covers.some((c) => c.includes("..") || !/^(src|supabase|cloud-functions)\/./.test(c)), "§ Covers must list folders or files of the app (- `src/…/`)"],
  ];
  for (const file of files) {
    const body = readIfExists(path.join(rootDir, file)) || "";
    const plainFile = /\/(SKILL|references\/[^/]+)\.md$/.test(file) && !fs.lstatSync(path.join(rootDir, file)).isSymbolicLink();
    problems.push([!plainFile, `${file}: only SKILL.md and references/*.md, as real files`]);
    problems.push([AGENT_CONTROL.test(body) || body.includes("!`"), `${file}: refers to or runs something that controls agents`]);
    for (const [match] of body.matchAll(REPO_PATH)) {
      const target = match.replace(/#.*$|:\d.*$/, "").replace(/[.:]+$/, "");
      if (!/[<>{}…]/.test(target)) problems.push([!filesAt(rootDir, target).length, `${file} points to ${target}, which does not exist`]);
    }
  }
  return problems.filter(([bad]) => bad).map(([, message]) => `${name}: ${message}`);
}

/**
 * One line for the folders of one app system: which skill covers it, or whether it needs one.
 * @param {string} rootDir
 * @param {string[]} paths
 */
function describeSystem(rootDir, paths) {
  const files = [...new Set(paths.flatMap((p) => filesAt(rootDir, p)))].filter((f) => !/\.(md|json)$|\.(test|spec)\./.test(f));
  const skills = fs
    .readdirSync(path.join(rootDir, SKILLS_DIR))
    .filter((name) => name.startsWith("system-"))
    .filter((name) => {
      const covered = coveredPaths(readIfExists(path.join(rootDir, SKILLS_DIR, name, "SKILL.md")) || "");
      return covered.flatMap((c) => filesAt(rootDir, c)).some((file) => files.includes(file));
    });
  if (skills.length) return `Covered: read and keep true ${skills.map((s) => `.agents/skills/${s}/SKILL.md`).join(", ")}`;
  const lines = files.reduce((sum, f) => sum + (readIfExists(path.join(rootDir, f)) || "").split("\n").length - 1, 0);
  const places = Object.keys(PLACES).filter((place) => files.some((f) => PLACES[place].test(f)));
  const large = files.length > LARGE_FILES || lines > LARGE_LINES || places.length > 2;
  return `${large ? "Needs a system skill" : "No system skill needed"}: ${files.length} files, ${lines} lines, in ${places.join(" + ") || "no app code"}`;
}

/**
 * @param {string} [rootDir]
 * @returns {{ok: boolean, errors: string[], built: number}}
 */
function validateSkills(rootDir = path.resolve(__dirname, "..")) {
  const catalog = readCatalog(rootDir);
  if (!catalog) return { ok: false, errors: [`missing ${CATALOG}`], built: 0 };
  const skillsRoot = path.join(rootDir, SKILLS_DIR);
  const folders = fs.readdirSync(skillsRoot, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  const errors = checkAdmission(folders, catalog);
  const edgesBySkill = new Map();
  for (const name of folders) {
    if (name.startsWith("system-")) errors.push(...checkSystemSkill(rootDir, name));
    if (catalog.get(name)?.status !== "built") continue;
    const dir = path.join(skillsRoot, name);
    const text = readIfExists(path.join(dir, "SKILL.md"));
    if (text === null) {
      errors.push(`${name}: SKILL.md missing`);
      continue;
    }
    errors.push(...checkSkillFile(name, text, dir));
    edgesBySkill.set(name, edgeFields(text));
  }
  errors.push(...checkReciprocity(edgesBySkill));
  return { ok: errors.length === 0, errors, built: edgesBySkill.size };
}

/** @returns {number} exit code */
function runCli() {
  const [mode, ...paths] = process.argv.slice(2);
  if (mode === "--system") {
    console.log(describeSystem(path.resolve(__dirname, ".."), paths));
    return 0;
  }
  const result = validateSkills(path.resolve(__dirname, ".."));
  if (!result.ok) {
    console.error("validate-skills: FAILED");
    result.errors.forEach((e) => console.error(`  - ${e}`));
    return 1;
  }
  console.log(`validate-skills: OK (${result.built} built)`);
  return 0;
}

if (require.main === module) process.exit(runCli());

module.exports = { validateSkills, describeSystem, runCli, frontmatter, headings, tableRows };
