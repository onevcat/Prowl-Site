---
title: Workflows
description: Let Prowl run a whole routine between agents (write, review, fix, hand off) in real panes you can watch. Built-in Review Loop and Handoff, your own YAML workflows, and the run history.
keywords: [workflow, orchestration, multi-agent, review loop, handoff, adversarial review, roles, steps, yaml, pwlworkflow, prowl.workflow/v1, start sheet, run panel, needs attention, workflow history, deliver, verdict, script action]
related: [agent-profiles, cli, for-agents, active-agents]
sources:
  - docs/components/workflows.md
  - docs/components/handoff.md
  - App/Sources/Domain/Workflow/WorkflowStarterTemplate.swift
---

You already do this by hand: ask one agent for a change, open another to review it, paste the review back, repeat. A workflow is that routine written down, and Prowl runs it. Every participant is a real agent in a real pane, so you can watch, step in, or take over at any moment.

Prowl types each instruction into the right pane, waits for the agent to deliver its result, passes it on, and shows the run in the toolbar until it is done.

## Two built in

### Review Loop

Start it from the agent that wrote the code. Prowl opens a reviewer from the profile you pick, in a split beside it. Each round, the reviewer reports findings with a verdict, and your agent fixes them or explains why not. The loop runs at least 2 and at most 4 rounds (you can change both), and stops early only when a review comes back clean and nothing changed since.

The reviewer looks at correctness, gaps in the plan, architecture and real regressions, one finding per pattern. Anything your agent is unsure about is not applied: it is listed under **Needs User Decision**, for you. The run ends with `clean`, `not clean` or `needs user decision`.

> [!NOTE]
> "Completed" means the review procedure finished, not that the code is clean. Read the verdict.

### Handoff

Your agent is deep in a task and out of context, or you want another agent to continue it. Handoff asks the current agent to write a briefing (objective, current state, next steps), saves it with the repository's context under `.prowl/handoff/`, and starts the receiving agent in a new tab with that packet. Choose **save** instead of **launch** to only keep the briefing for later.

## Start a run

- **Toolbar → Agents → Run a workflow.** The `…` beside a workflow has **Run with Options…**.
- **Command palette**: **Run Workflow: *name***.
- **Active Agents**: right-click an agent → **Run Workflow ▸**, with that agent as the starting one.
- **CLI**: `prowl workflow run prowl.review-loop --role reviewer="Claude Reviewer"`.

![The toolbar Agents menu: a Run a workflow section with two workflows, above the agent profiles](/images/shots/agents-menu.webp "Workflows sit at the top of the Agents menu.")

If something needs a decision, a **start sheet** asks first: which pane or profile plays each role, the workflow's options, and optional steps you may skip. **Don't ask again** makes later runs start directly when nothing is left to decide.

## While it runs

The middle of the toolbar shows the current step. Hover for the run panel, click to pin it.

- Prowl never interrupts a working agent. If one ends its turn without delivering, it gets one reminder.
- If a step needs you, the run shows **Needs attention** (an orange mark, and a notification) with the ways out that make sense: **Nudge Again**, **Keep Waiting**, **Retry**, **Relaunch Role**, **Accept as Delivered**, **Skip Step**, **Cancel Run**. A late delivery is still accepted.
- Agents in a run show `in <workflow> · <role>` in Active Agents.
- Nothing closes when a run ends. Panes stay until you close them, unless the workflow says otherwise.

## Afterwards: Workflow History

The checklist button next to the toolbar bell opens **Workflow History**: every run, every step, every prompt sent and every result delivered, with how long each took. Open a file, copy it, or **Export…** a finished run as a ZIP.

![Workflow History: a list of runs on the left, the steps of the selected run on the right](/images/shots/workflow-history.webp "Workflow History. Each step, what it was told, and what came back.")

Runs are kept under `~/.prowl/logs/workflow-runs/` and cleaned up three days after they finish (more eagerly past 5 GB). Export anything you want to keep.

## Write your own

A workflow is a folder ending in `.pwlworkflow` with a `workflow.yaml` inside. Put it in one of two places:

| Place | Who sees it |
| --- | --- |
| `~/.prowl/workflows/` | You, in every project |
| `<repo>/.prowl/workflows/` | Everyone who clones the repository, in its worktrees |

A workflow has **roles** and **steps**. A role is `current` (the pane you start from), `launch` (a new agent Prowl starts from a profile) or `pick` (an agent already running in the worktree). Here is a small review, written in the same shape as the starters Prowl creates:

```yaml
schema: prowl.workflow/v1
id: quick-review
name: Quick Review
description: A second agent reviews the current change; the author reads the review.
icon: checkmark.seal

roles:
  author:
    source: current
  reviewer:
    source: launch
    bind: ask          # choose the profile on the start sheet
    placement: split
    direction: right

steps:
  - id: review
    title: Review the change
    launch: reviewer
    prompt: |
      Review the uncommitted changes in this worktree for correctness and risk.
      Deliver your findings with the generated completion command.
    expect:
      delivery: review
      verdicts: [clean, issues]

  - id: respond
    title: Author answers the review
    message: author
    prompt: |
      A reviewer found: {{ deliveries.review.verdict }}.
      Read the full review at {{ deliveries.review.path }} and address what is worth fixing.

  - id: done
    notify: "Quick Review finished: {{ deliveries.review.verdict }}"
```

Beyond this: `if`/`else`, `while` loops with a round cap, typed `state`, `notify`, `close`, and script `action`s that ship inside the bundle (Prowl asks you to review a script before its first run).

**The easy way to write one** is to ask an agent. **Settings → Agents → Workflows → New Workflow…** creates a valid starter; **Create with Agent…** gives you a prompt that points your agent at the `prowl-workflow` skill, which knows the whole format:

```bash
prowl skills install prowl-workflow
prowl workflow validate ~/.prowl/workflows/quick-review.pwlworkflow
```

`validate` works even with Prowl closed. Settings shows the same checks, live, as you save the file.

## Settings

**Settings → Agents → Workflows** lists built-in and personal workflows as **Ready**, **Disabled**, **Invalid** or **Superseded**; a repository's workflows are in its Repo Settings. Select one to turn it off, choose a preferred profile for each launched role, decide whether it should always show the start sheet, see validation errors, or open the file.

> [!TIP]
> Workflows need the `prowl` CLI, because that is how agents deliver their results. If it is missing, the start sheet says so and offers **Install**. Set `PROWL_WORKFLOW_UI=0` before launching Prowl to hide workflows from the interface; the CLI keeps working.
