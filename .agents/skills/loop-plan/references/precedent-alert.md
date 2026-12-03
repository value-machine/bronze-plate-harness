# Pattern risk alert template

Used by [`review-precedent.md`](review-precedent.md).

Use when pattern review finds **material** divergence from common industry practice. Summarize the same substance in plan § **Pattern & precedent**.

```markdown
### Pattern risk — review before implementing

**Capability:** <one line>

**Precedents considered:** <1–3 familiar products or patterns>

| Aspect (agent-chosen) | This design | Common practice | Risk if we proceed |
|-----------------------|-------------|-----------------|-------------------|
| … | … | … | … |

**Verdict:** `Aligns with precedent` | `Acceptable product-specific` | `Non-standard — waiver recommended`

**Options (if non-standard):**
- **A** — Align with common practice: …
- **B** — Alternative mainstream approach: …
- **C** — Proceed as proposed because …

**Pick:** <A/B/C> — <one-line reason> (agent pick per [`fork-checklist.md`](fork-checklist.md) § Tie resolution; an owner question only when the pick hits the stop list, [`review-precedent.md`](review-precedent.md) step 6).
```

Log the pick in the lap's `DECISIONS.md` before adding new structural coupling in application code; when the pick hits the stop list, wait for the owner's answer first.
