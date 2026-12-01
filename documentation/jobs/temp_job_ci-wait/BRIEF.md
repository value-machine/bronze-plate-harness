# Brief — ci-wait

**Problem:** in Model B forks, several threads push laps straight to `develop`; `ci.yml` cancels the running push run on each new push, so threads read cancelled runs as failures and chase newer runs. Cancellation stays (Actions cost, ci-cost D3).

**Success check:** `pnpm ci:wait <sha>` exits 0 on the first finished, non-cancelled `ci.yml` run on the branch whose head contains the commit, 1 on a covering failure (printing failed jobs and the commits between), 2 on timeout; the Model B CI watcher row, `loop-ship`, `loop-orchestrate` and the promotion bootstrap point at it.

**In scope:** `scripts/ci-wait.cjs` + test, `package.json` (`ci:wait`, test list), git-workflow rule Model B row, `loop-ship` step 6, `push-safety.md` bootstrap, `loop-orchestrate` step 4.

**Out of scope:** `ci.yml`, permission settings (owner instruction).

**Owner test:** none (tooling for Model B forks; this repo runs Model C).

**Size:** S.
