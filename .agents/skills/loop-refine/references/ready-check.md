# Ready-for-planning check

How [`loop-refine`](../SKILL.md) step 9 checks the written `BRIEF.md` as a whole before it goes to [`loop-plan`](../../loop-plan/SKILL.md). The claim check (step 7) tests single facts about the repo; this tests whether the brief, read once from top to bottom, can be planned without anyone inventing anything. Adopted from Compound Engineering `ce-brainstorm` Ready for Planning Check (v3.38.2) (refine-ready-check D2, D5).

Run it after sizing, because a size cut changes the scope.

## The four checks

1. **Complete:** no placeholder is left: no `<…>` from the template, no `TBD`, no half-written section, no `Claim check: pending`. Every Open row in the lap's `DECISIONS.md` is either answered or is the reason the lap is parked.
2. **Consistent:** no section contradicts another. The success check tests what § In scope builds, nothing in § Out of scope; § Edges names every feature area § In scope touches; § Size matches the edges. A rule is stated once; other sections cite it.
3. **Focused:** the brief covers one outcome. Anything else appears only under § Out of scope or as a follow-up task, never in the problem, success check or in-scope list ([`one-piece.md`](one-piece.md)).
4. **Usable by planning:** `loop-plan` can decide how to build it without inventing product behavior, scope, users or a success criterion. Implementation choices may stay open; product choices may not.

## When a check fails

- **The fix keeps what was settled** (a leftover placeholder, a missing edge row, a duplicated rule, a size that no longer matches): fix it in the brief, then rerun the failed checks.
- **The fix would choose product behavior or scope:** it is a gap. Ask it as step 6 asks a gap, under the same rules, away switch included ([`asking.md`](asking.md)). Update the brief after the answer and rerun the failed checks.

Don't write the checklist into the brief; the corrected brief is the result. Then post the restatement line.
