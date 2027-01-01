const { describe, test, beforeEach, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { validateSkills, describeSystem, headings, frontmatter } = require("./validate-skills.cjs");

const REFS = path.join(".agents", "skills", "router", "references");

/**
 * @param {string} name
 * @param {{calls?: string, calledBy?: string, description?: string, sections?: string[]}} [opts]
 */
function skillText(name, opts = {}) {
  const sections = opts.sections || ["Edges", "Steps", "Examples", "Output", "Not for"];
  const body = sections.map((s) =>
    s === "Edges"
      ? [
          "## Edges",
          "",
          "| Field | Value |",
          "|---|---|",
          "| In | x |",
          "| Out | y |",
          `| Calls | ${opts.calls || "—"} |`,
          `| Called by | ${opts.calledBy || "owner"} |`,
          "| Next | — |",
          "| Owner stops | none |",
        ].join("\n")
      : `## ${s}\n\ntext`,
  );
  const description = opts.description ?? "Does a thing. Use when a thing is needed.";
  return `---\nname: ${name}\ndescription: >-\n  ${description}\n---\n\n# ${name}\n\nPurpose.\n\n${body.join("\n\n")}\n`;
}

describe("validate-skills", () => {
  /** @type {string} */
  let root;

  /** @param {string} rel @param {string} text */
  function write(rel, text) {
    const file = path.join(root, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
  }

  /** The catalog lives in the router folder, so every fixture carries a built `router` row and skill. @param {string[][]} rows */
  function catalog(rows) {
    const skills = [["router", "built"], ...rows].map(([n, s, src]) => `| \`${n}\` | ${s} | ${src || "—"} |`).join("\n");
    write(path.join(REFS, "catalog.md"), `# Catalog\n\n## Skills\n\n| Skill | Status | Replaces (v0.42.0) |\n|---|---|---|\n${skills}\n`);
  }

  /** @param {string} name @param {string} [text] */
  function skill(name, text) {
    write(path.join(".agents", "skills", name, "SKILL.md"), text || skillText(name));
  }

  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), "validate-skills-"));
    skill("router");
  });

  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

  test("should pass when every folder has a built row, whatever its Replaces cell says", () => {
    catalog([["meta-new", "built", "`old-skill`"]]);
    skill("meta-new");
    const result = validateSkills(root);
    assert.deepEqual(result.errors, []);
    assert.equal(result.built, 2);
  });

  test("should reject a folder when the catalog has no row for it", () => {
    catalog([["meta-new", "built"]]);
    skill("meta-new");
    skill("exotic");
    assert.match(validateSkills(root).errors.join("\n"), /exotic: not in catalog/);
  });

  test("should reject a folder when its row is still planned", () => {
    catalog([["meta-new", "planned"]]);
    skill("meta-new");
    assert.match(validateSkills(root).errors.join("\n"), /meta-new: folder exists but catalog status is "planned"/);
  });

  test("should reject a built row when its folder is missing", () => {
    catalog([["meta-new", "built"]]);
    assert.match(validateSkills(root).errors.join("\n"), /meta-new: catalog says built, folder missing/);
  });

  test("structure: name, description, section order, edges", () => {
    catalog([["meta-new", "built"]]);
    skill("meta-new", skillText("meta-other", { description: "No trigger here.", sections: ["Steps", "Edges", "Examples", "Output", "Not for"] }));
    const errors = validateSkills(root).errors.join("\n");
    assert.match(errors, /frontmatter name "meta-other"/);
    assert.match(errors, /lacks "Use when"/);
    assert.match(errors, /sections out of order/);
    skill("meta-new", skillText("meta-new", { sections: ["Edges", "Steps"] }));
    assert.match(validateSkills(root).errors.join("\n"), /missing sections Examples, Output, Not for/);
  });

  test("reciprocity between built skills", () => {
    catalog([["meta-a", "built"], ["meta-b", "built"]]);
    skill("meta-a", skillText("meta-a", { calls: "if x → [`meta-b`](../meta-b/SKILL.md)" }));
    skill("meta-b");
    assert.match(validateSkills(root).errors.join("\n"), /meta-a calls meta-b, but meta-b § Called by does not list meta-a/);
    skill("meta-b", skillText("meta-b", { calledBy: "[`meta-a`](../meta-a/SKILL.md)" }));
    assert.deepEqual(validateSkills(root).errors, []);
  });

  test("specialist threshold and loop evals", () => {
    catalog([["spec-x", "built"], ["loop-y", "built"]]);
    skill("spec-x", skillText("spec-x", { calledBy: "[`loop-y`](../loop-y/SKILL.md)" }));
    skill("loop-y", skillText("loop-y", { calls: "if z → [`spec-x`](../spec-x/SKILL.md)" }));
    const errors = validateSkills(root).errors.join("\n");
    assert.match(errors, /spec-x: a specialist needs ≥ 2 loop callers/);
    assert.match(errors, /loop-y: loop skills need evals/);
    write(".agents/skills/loop-y/evals/basic-case/prompt.md", "---\nmax_turns: 5\n---\n\nDo it");
    assert.doesNotMatch(validateSkills(root).errors.join("\n"), /loop-y: loop skills need evals/);
  });

  test("headings skips code fences; frontmatter folds >- blocks", () => {
    assert.deepEqual(headings("## A\n```\n## Not\n```\n### B"), ["## A", "### B"]);
    assert.equal(frontmatter("---\nname: x\ndescription: >-\n  one\n  two\n---").description, "one two");
  });

  describe("system skills", () => {
    const SKILL = ".agents/skills/system-world/SKILL.md";

    /** @param {string} dir @param {number} count @param {number} [lines] */
    function code(dir, count, lines = 3) {
      for (let i = 0; i < count; i += 1) write(`${dir}/part${i}.ts`, "x\n".repeat(lines));
    }

    /** @param {{covers?: string, map?: string, keys?: string, more?: string}} [o] */
    function systemSkill(o = {}) {
      const covers = o.covers || "- `src/features/world/`";
      const map = o.map || "Starts in `src/features/world/part0.ts:1`.";
      const rest = ["How it works", "Never break", "Common changes", "Traps"].map((s) => `## ${s}\n\ntext\n`).join("\n");
      const head = `---\nname: system-world\ndescription: How the world works. Use when changing the world.\n${o.keys || ""}---\n`;
      write(SKILL, `${head}\n# system-world\n\n## Covers\n\n${covers}\n\n## Map\n\n${map}\n\n${rest}${o.more || ""}`);
      return validateSkills(root).errors.join("\n");
    }

    beforeEach(() => {
      catalog([]);
      code("src/features/world", 26);
    });

    test("should need a skill when a system has more than 25 files or 2,500 lines", () => {
      assert.match(describeSystem(root, ["src/features/world/"]), /^Needs a system skill: 26 files, 78 lines, in app$/);
      code("src/features/story", 5, 501);
      assert.match(describeSystem(root, ["src/features/story"]), /^Needs a system skill: 5 files, 2505 lines/);
    });

    test("should need a skill when a small system is spread over app, server and database", () => {
      code("src/features/chat", 2);
      code("supabase/functions/send", 1);
      write("supabase/migrations/1_chat.sql", "create table chat ();\n");
      const paths = ["src/features/chat", "supabase/functions/send", "supabase/migrations/*_chat.sql"];
      assert.match(describeSystem(root, paths), /^Needs a system skill: 4 files, 10 lines, in app \+ server \+ database$/);
    });

    test("should not need a skill when a system is small and in one or two places", () => {
      code("src/features/notes", 25);
      write("src/features/notes/part0.test.ts", "x\n".repeat(3000));
      assert.match(describeSystem(root, ["src/features/notes"]), /^No system skill needed: 25 files/);
    });

    test("should name the skill to read when one covers the system", () => {
      assert.equal(systemSkill(), "");
      assert.equal(describeSystem(root, ["src/features/world/part3.ts"]), `Covered: read and keep true ${SKILL}`);
      assert.match(describeSystem(root, ["src/features/other"]), /^No system skill needed/);
    });

    test("should fail when a skill points to a path that does not exist", () => {
      assert.match(systemSkill({ map: "`src/gone.ts:12` and [b](../../../src/old/b.ts)" }), /points to src\/gone\.ts,[^]*points to src\/old\/b\.ts,/);
      assert.match(systemSkill({ covers: "- `src/features/world/`\n- `supabase/migrations/*_world.sql`" }), /points to supabase\/migrations\/\*_world\.sql,/);
    });

    test("should fail when a system skill reaches into how agents work", () => {
      assert.match(systemSkill({ more: "\n## Steps\n" }), /sections must be exactly/);
      assert.match(systemSkill({ keys: "allowed-tools: Bash\n" }), /only name and description/);
      assert.match(systemSkill({ covers: "- `.agents/skills/router/`" }), /§ Covers must list/);
      for (const map of ["See `AGENTS.md`.", "`.claude/rules/testing.md`", "[x](../router/SKILL.md)", "!`node x.js`"]) {
        assert.match(systemSkill({ map }), /controls agents/);
      }
      write(".agents/skills/system-world/scripts/run.cjs", "");
      fs.symlinkSync("../router/SKILL.md", path.join(root, ".agents/skills/system-world/references.md"));
      assert.match(systemSkill(), /run\.cjs: only SKILL[^]*references\.md: only|references\.md: only[^]*run\.cjs: only/);
    });

    test("should fail when a control skill is renamed to a system skill", () => {
      catalog([["meta-new", "built"]]);
      skill("system-new", skillText("system-new"));
      assert.match(validateSkills(root).errors.join("\n"), /meta-new: catalog says built, folder missing[^]*system-new: sections must be exactly/);
    });
  });
});
