# pstack for DSH

把 [pstack](https://github.com/cursor/plugins/tree/main/pstack)（Lauren Tan / @poteto，MIT）移植到 DeepSeek Harness。pstack 不是编排引擎，而是一套把资深工程师工作方式写成 agent 可执行资产的技能集；本插件把这些资产原样带进 DSH，只替换宿主机制。

## 里面有什么

- **入口** `/poteto-mode`：读任务，从 22 个 playbook 里选一个，建任务树，按步骤调用其它技能。
- **22 个 playbook**：investigation、bug fix、perf、hillclimb、runtime/trace forensics、feature、refactoring、prototype、visual parity、authoring a skill、eval、babysit、shipping、autonomous run、autopilot-full、autopilot-stack、session pickup、pause safely、multi-phase plan、worktree cleanup、opening a PR。
- **24 条原则**：Laziness Protocol、Foundational Thinking、Prove It Works、Fix Root Causes、Guard the Context Window 等，模型做决定时要点名引用。
- **编排与评审**：`/swarm`（分片并行）、`/arena`（多方案 PK）、`/interrogate`（对抗评审，只保留跑出证据的发现）、`/architect`（先定类型与边界）。
- **验证与上下文**：`/tdd`、`/benchmark-checklist`、`/show-me-your-work`、`/ketchup`、`/recall`、`/blast-radius`。
- **自我改进**：`/automate-me`（把你的工作方式变成 `-mode` 技能）、`/reflect`（把一次长任务的配方写回技能）、`/correct`（把重复错误提升到架构/类型/lint 层）。

## 安装

在市场索引里选 **pstack for DSH** 安装，或直接：

```bash
dsh plugin install dsh-pstack
```

不想装插件也能用：把 `skills/` 拷进 `~/.dsh/skills/` 或 `<项目>/.dsh/skills/`，DSH 会当普通项目技能发现。

## 移植改了什么

| Cursor | DSH |
| --- | --- |
| `Task` / `subagent_type` / `run_in_background` | `subagent` 工具（需继承对话用 `subagent_fork`），并发 8，更多时分批运行 |
| `~/.cursor/rules/pstack-models.mdc`、模型 slug | 省略 `provider`/`model`/`reasoning_effort` 即继承父模型；需要时在该次调用上显式传 |
| `todolist` | 会话的任务清单工具：有 `timeline_tree` / `timeline_tasks` 时用它们，DSH 0.2.1-rc.1 及更早用 `todo_write` |
| `AskUserQuestion` | `ask_user_question` |
| `~/.cursor/projects/<slug>/agent-transcripts/` | `~/.dsh/sessions/<slug>/session-<id>/session.v4.jsonl.zstd` |
| Bugbot、Automations、cloud agents、`/loop`、`/deslop`、`control-ui`、`control-cli`、`/visualize` | 原地标注“Cursor 专有”，并给出 DSH 替代 |

另外：删掉 `disable-model-invocation`（DSH 里它会把技能从模型目录隐藏，`/poteto-mode` 就无法路由）；`typescript-best-practices` 去掉 `paths:` glob（DSH 没有按路径激活）；`worktree-audit.sh` 改扫 DSH 会话目录，`rg` 换 `grep -F`。

## 没移植

`automations/benny/`（Cursor Automations 专用）、`docs/guide/`、logo 资源、`statechart` 测试语料。TLA+/TLC 工具链保留。

## 实现

`index.js` 是一个技能提供者：读取 `manifest.json`，把 59 个技能注册进 `ctx.skills`，每个技能的 `resourceBase` 指向它自己的目录，所以 `playbooks/<x>.md`、`references/<x>.md` 在安装后仍能按相对路径读到。`manifest.json` 在发版时由技能 frontmatter 生成。

## 许可

MIT。pstack 版权归 Lauren Tan，本仓库是移植版，不是她的仓库的 fork。
