# Decisions — owner-preferences

Job: `temp_job_owner-preferences`
Updated: 2027-01-01

## Closed

| id | topic | status | choice | source | notes |
|----|-------|--------|--------|--------|-------|
| D1 | Where a preference acts | closed | In the rule or skill that runs at the moment it matters, by the lesson home ladder; the list is an index with the owner's words and is not loaded every session | loop-refine | clear-winner: costs nothing per session and the always-loaded files are full. considered: load the list every session, an always-on rule holding the list |
| D2 | A new file | closed | One: `documentation/DOC_OWNER_PREFERENCES.md` | loop-refine | The owner needs one short page to read and remove from. considered: a section in the vision (product text, placeholder in the template), rows in the decision log (history, about 170 KB) |
| D3 | First occurrences | closed | A "Heard once" section in the same file, at most 20 lines, oldest dropped; written on the PR that is already open, never a PR of its own | loop-refine | The second remark comes in other words, so it is recognized by reading a short list, not by searching a long log. considered: `Heard once:` lines in the decision log, backlog tasks |
| D4 | Lesson or preference | closed | Lesson: the result was wrong, and the repo, a check or a test can show it. Preference: another way would have worked as well, and only the owner's word settles it | loop-refine | Both use the same ladder and consent |
| D5 | Template and project | closed | Each line has the existing scope tag: `harness` (new projects inherit it) or `repo`. The template records only `harness` lines; a new project empties "Heard once" and can drop inherited lines | loop-refine | considered: two files, two sections |
| D6 | Measuring success | closed | A correction on a confirmed preference adds a `missed <date>` to its line, and its home is strengthened as a lesson | loop-refine | Counts the corrections given again |
