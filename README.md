# dsh-pstack

[pstack](https://github.com/cursor/plugins/tree/main/pstack) ported to [DeepSeek Harness](https://www.deepseek.com/en/harness/): Lauren Tan's rigorous engineering skills, rebuilt to run on DSH's tools instead of Cursor's.

59 skills, 22 playbooks, 24 principles, 2 subagent wrappers. One command routes a task to the right workflow:

```
/poteto-mode fix the duplicate rows in the CSV export. reproduce first, then fix and verify.
```

## What it gives you

- **`/poteto-mode`** picks a playbook, opens a task tree, and runs the other skills as steps need them.
- **22 playbooks** cover investigation, bug fix, perf, hillclimb, forensics, feature, refactoring, prototype, visual parity, skill authoring, eval, babysit, shipping, autonomous run, autopilot (full and stack), session pickup, pause safely, multi-phase plan, worktree cleanup, opening a PR.
- **24 principles** (Laziness Protocol, Prove It Works, Fix Root Causes, Guard the Context Window, …) that the model cites when it makes a decision.
- **`/swarm`**, **`/arena`**, **`/interrogate`**, **`/architect`** for fan-out, bakeoff, adversarial review, and design-first work.
- **`/tdd`**, **`/benchmark-checklist`**, **`/show-me-your-work`**, **`/ketchup`**, **`/recall`** for verification and context.
- **`/automate-me`**, **`/reflect`**, **`/correct`**, **`/create-verification-skill`** so the method itself keeps improving.

Only `/poteto-mode`, `/poteto-help` and `/setup-pstack` appear in the `/` menu. The other 56 skills load on demand, so the list stays short while the model can still reach every one of them.

## Install

Add this repository's market index (`https://xdlg93.github.io/dsh-pstack/index.json`) under **Plugins → Discover → Add index source**, then install **pstack for DSH** from the card.

Without the plugin, the same skills work as a plain skill pack:

```bash
git clone https://github.com/xdlg93/dsh-pstack /tmp/dsh-pstack
cp -r /tmp/dsh-pstack/skills/* ~/.dsh/skills/      # or <project>/.dsh/skills/
```

## What the port changed

Only host mechanics; the wording, structure, and examples stay as published.

| Cursor | DSH |
| --- | --- |
| `Task` / `subagent_type` / `run_in_background` | the `subagent` tool (`subagent_fork` when context must carry over), 8 at a time; a wider fan-out runs as successive batches |
| `~/.cursor/rules/pstack-models.mdc`, model slugs | omit `provider`/`model`/`reasoning_effort` to inherit the parent model; pass them on the call when a role needs one |
| `todolist` | the session's task-list tool: `timeline_tree` / `timeline_tasks` where available, `todo_write` on DSH 0.2.1-rc.1 and earlier |
| `AskUserQuestion` | `ask_user_question` |
| `~/.cursor/projects/<slug>/agent-transcripts/` | `~/.dsh/sessions/<slug>/session-<id>/session.v4.jsonl.zstd` |
| Bugbot, Automations, cloud agents, `/loop`, `/deslop`, `control-ui`, `control-cli`, `/visualize` | marked as Cursor-only in place, with the DSH equivalent named |

Also: `disable-model-invocation` is gone, so the model can load any skill by name (in DSH that key hides a skill from the model catalog, which would break `/poteto-mode` routing); `typescript-best-practices` loses its `paths:` glob because DSH has no path-activated skills; `worktree-audit.sh` scans the DSH session store and uses `grep -F` instead of `rg`.

## Not ported

`automations/benny/` (Cursor Automations only), `docs/guide/`, the logo assets, and the `statechart` test corpus. The TLA+/TLC toolchain under `statechart/scripts/` is included.

## Layout

```
index.js              skill provider: registers every bundled skill
manifest.json         name + description for each skill, generated at release time
cordis.patch.yml      bundle patch that mounts the provider
skills/<name>/        SKILL.md, plus playbooks/, references/, agents/, scripts/
docs/index.json       the market index for this plugin
```

## Credit

pstack is Lauren Tan's work (MIT). This repository is a port, not a fork of her repository: https://github.com/cursor/plugins/tree/main/pstack. If a skill here disagrees with upstream, upstream is right about intent and this repo is right about DSH mechanics.

## 中文

把 pstack 移植到 DeepSeek Harness：59 个技能、22 个 playbook、24 条原则。只改宿主机制（子 agent 调用、模型路由、任务树、提问工具、会话记录路径），英文原文、结构与示例保持原样。安装后直接用 `/poteto-mode`，或 `/swarm`、`/arena`、`/interrogate` 单独调用。

## License

MIT. See [LICENSE](LICENSE).
