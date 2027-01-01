import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";
import {
  HARNESS_OUTCOMES,
  HARNESS_STAGES,
  HARNESS_UPKEEP_SKILLS,
  listHarnessSkillNames,
} from "./harnessOverviewContent";

const SKILLS_DIR = resolve(__dirname, "../../../../.agents/skills");

describe("harnessOverviewContent", () => {
  it("should list every skill folder in .agents/skills when the content is read", () => {
    const folders = readdirSync(SKILLS_DIR, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      // system-* skills describe this app's own systems, not the harness (system-skills D1).
      .filter((name) => !name.startsWith("system-"));

    const listed = new Set(listHarnessSkillNames());
    const missing = folders.filter((name) => !listed.has(name));

    expect(
      missing,
      `Add these skills to src/features/harness-overview/services/harnessOverviewContent.ts: ${missing.join(", ")}`
    ).toEqual([]);
  });

  it("should not list a skill that has no folder in .agents/skills when the content is read", () => {
    const folders = new Set(readdirSync(SKILLS_DIR));

    const unknown = listHarnessSkillNames().filter((name) => !folders.has(name));

    expect(unknown).toEqual([]);
  });

  it("should put the owner steps on the backlog and verdict stages when the loop is read", () => {
    const stops = HARNESS_STAGES.filter((stage) => stage.ownerStep).map((stage) => stage.skill);

    expect(stops).toEqual(["loop-backlog", "loop-verdict"]);
    expect(HARNESS_UPKEEP_SKILLS.length).toBeGreaterThan(0);
  });

  it("should put the change live before the owner tries it when the last two stages are read", () => {
    const [ship, verdict] = HARNESS_STAGES.slice(-2);

    expect([ship.skill, verdict.skill]).toEqual(["loop-ship", "loop-verdict"]);
    expect(ship.summary).toMatch(/goes live without asking/i);
    expect(verdict.title).toMatch(/live app/i);
    const verdictTexts = [verdict, ...HARNESS_OUTCOMES].map(
      (item) => `${item.title} ${item.summary}`
    );
    expect(verdictTexts.join(" ")).not.toMatch(/preview/i);
  });
});
