# Decisions — ci-wait

Job: `temp_job_ci-wait`
Updated: 2026-12-01

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Model B CI watching | closed | After each push, a thread runs `pnpm ci:wait <sha>` in the background; a cancelled run is never a failure; on exit 1 it checks the printed commits to see whether its lap broke it. Replaces "report the commit URL and stop" | owner | Built in the boilerplate so B forks get it on sync (owner pick over "fork realigns" and "fix in the fork"). Rejected: dropping cancel-in-progress (cost) |
| D2 | Which run settles a commit | closed | The oldest completed, non-cancelled, non-skipped `ci.yml` run whose head contains the commit (`git merge-base --is-ancestor`) | loop-plan | `--workflow ci.yml` by default, because `gh run list --branch` also lists Release Please and other workflows |
