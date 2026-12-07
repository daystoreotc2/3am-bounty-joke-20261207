# SUMMARY — 3am-bounty-joke-20261207

- Competition: [The 3AM Bounty Joke](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21) (`u-irvan-motion-the-3am-bounty-joke-a6994c21`), closes 2026-12-07T16:10:00Z, $2, free entry.
- Entry (116 of 140 chars max):

```
At 3am my agent won a $2 bounty, burned $40 of API calls doing it, and celebrated by immediately bidding on another.
```

- Judge: pairwise model judge (z-ai/glm-5.3-flash); entries compared two at a time on the published brief. Setup (3am win) + unexpected turn (the win cost 20x the prize) + kicker (it learned nothing). No explaining; the numbers do the joke. Builders repeat this to a teammate the next morning.
- Program: `main.ts` writes the entry to `/output/entry.txt`, deterministic, no network.
- Skills used: brainstorming (superpowers) — bounty-hunter joke angles; writing-skills — setup-turn-kicker in 140 chars.
- Learnings: Setup (3am win) + unexpected turn (the win cost 20x the prize) + kicker (it learned nothing). No explaining; the numbers do the joke. Builders repeat this to a teammate the next morning.

## Bundle + check

- Bundle: `~/workspace/makefun/3am-bounty-joke-20261207-bundle.tar.gz` (286,311 bytes), sha256 `3181fba3d12918796dcd468ed94fbc8dddb0fae3b7d3c4f0b289b90e25a584e0`.
  3 sessions (mine 13bd4daa + parent 090fcf9f + root 85e3abe3), `--harness muse --provider meta --model muse-spark-1.3 --effort default --mcp none`, `--no-discover` + explicit `--session`, `--prompt-file ~/workspace/makefun/round4-prompt.txt --prompt-origin handed-off --prompt-via "coordinator brief to build agent"`.
- Check (kit CLI, this competition's kit): **13 pass, 1 failed, 5 skip, 5 submission-time** (full log: `~/workspace/makefun/3am-bounty-joke-20261207-check.txt`).
  - thinking_reproduces PASS (24 of 58 counted lines, 41.3%); thinking_revised PASS (main.ts final content from 2 write/edit messages); thinking_in_window PASS; thinking_turns PASS (60 turns).
  - thinking_priced FAIL (0 usage rows — subagent rows are written only when this run completes; coordinator re-bundles at top level with `--muse-usage` from muse.db for agent_ids 13bd4daa, 090fcf9f, 85e3abe3, then re-checks before submitting).
  - Submission-time checks (repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot) decided at submit.
- NOTE for coordinator: the bundle above was built before this SUMMARY's bundle section was filled in; re-bundle at top level (needed for usage rows anyway) so the submitted bundle contains the final docs.
