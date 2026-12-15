# Changelog

## 0.1.2

- Accept DSH 0.3.0-rc.1: widen `engines.dsh` so the bundle loads on the 0.3 line, and fix the `no-comments` skill path that still pointed at the pre-reinstall home directory.

## 0.1.1

- Show only the three entry points in the slash menu: `/poteto-mode`, `/poteto-help`, `/setup-pstack`. The other 56 skills stay model-invocable and load on demand, so `/swarm`, `/arena`, `/interrogate` and the 24 principles no longer crowd the `/` list.
- Read invocation from each skill's frontmatter at release time. `manifest.json` now carries `modelInvocable` and `userInvocable` per skill, and the provider no longer hardcodes both.

## 0.1.0

- Port pstack 0.15.48 to DeepSeek Harness: 59 skills, 22 playbooks, 24 principles, and the two subagent wrappers.
- Replace Cursor host mechanics with DSH ones: `subagent` for `Task`, `timeline_tree` / `timeline_tasks` for the todolist, `ask_user_question` for `AskUserQuestion`, per-call model selection for the removed `pstack-models.mdc` rule.
- Point session-history reads at `~/.dsh/sessions/<slug>/session-<id>/session.v4.jsonl.zstd`, with `zstdcat | jq` named in the audit steps.
- Mark Cursor-only features (Bugbot, Automations, cloud agents, `/loop`, `/deslop`, `control-ui`, `control-cli`, `/visualize`) and name the DSH equivalent in place.
- Ship the skill set as a bundle: one provider registers all 59 skills, each with its own directory as the resource base, so playbooks and references resolve after install.
- Drop `disable-model-invocation` so `/poteto-mode` can route to sibling skills, and drop the `paths:` glob from `typescript-best-practices` because DSH has no path-activated skills.
- Rewrite `worktree-audit.sh` for the DSH session store and replace `rg` with `grep -F`.
- Leave out `automations/benny/`, `docs/guide/`, the logo assets, and the `statechart` test corpus; keep the TLA+/TLC toolchain.
