# Agentic engineering setup

This repository shows how to let AI agents help with a real project while people keep control. Agents and people follow the same path:

**issue → draft plan → branch → pull request → checks → human review → merge**

## Set it up

1. Merge these files into the default branch. GitHub only runs most of them from there.
2. In `.github/CODEOWNERS`, replace the owner with yourself or your team.
3. Import both files in `.github/rulesets/` under **Settings → Rules → Rulesets → New ruleset → Import a ruleset**. Without them, nothing blocks a merge.
4. For the agentic workflows, create a fine-grained token with only the account permission **Copilot Requests: Read**. Store it with `gh secret set COPILOT_GITHUB_TOKEN`. This needs a Copilot plan.
5. Under **Settings → Actions → General**, allow only actions created by GitHub, plus `docker/*` and `wshihadeh/docker-deployment-action@*` for the deployment.
6. Create the label that starts the review team: `gh label create agent-review --description "Start the multi-agent review"`.
7. Optional: turn on the Copilot cloud agent for the repository in your Copilot settings.

The two rulesets split the rules on purpose:

- **Protect main** requires a pull request and passing checks. Nobody can bypass it.
- **Require code owner review** needs an approval from a code owner. Repository admins can bypass it on a pull request.

The bypass exists for people working alone. GitHub does not let you approve your own pull requests, and does not count your approval on ones you asked Copilot to open. In a team, remove `bypass_actors` so that everyone needs a review. An agent that uses an admin's login can use the bypass too, so give agents their own access.

## Where agents run and what they can do

| Context | Reads | Writes | Secrets | Defined in |
| --- | --- | --- | --- | --- |
| Your editor or terminal | Whatever you can | Your working copy, with your approval | Whatever is on your machine | `AGENTS.md`, `.github/hooks/` |
| Copilot cloud agent | This repository | Its own branch and pull request | None passed by this repository | `copilot-setup-steps.yml` |
| Agentic workflows | This repository | Nothing; a separate job posts the comment, issue or review | Copilot token, kept outside the agent's process | `issue-planner.md`, `security-review.md`, `review-team.md` |
| Checks | This repository | Plan Gate comments and CodeQL results | None | `code-quality.yml`, `plan-gate.yml` |

Your own machine is the least isolated context. Use the cloud agent or a container for work you do not want to supervise.

## Example: a multi-agent build team

The build team makes a change while you stay in the conversation. An orchestrator delegates to specialists, and each one has only the tools its job needs.

```mermaid
flowchart LR
  Y[Your request] --> O[orchestrator]
  O --> P[planner]
  P --> A{You approve the plan}
  A --> D[designer]
  A --> C[coder]
  D --> K[Checks and reviewers]
  C --> K
  K -->|confirmed findings| O
  K --> R[You commit and open a pull request]
```

| Agent | Can edit | Can run commands |
| --- | --- | --- |
| `orchestrator` | No | No |
| `planner` | No | No |
| `designer` | Yes | No |
| `coder` | Yes | Yes |
| The three reviewers | No | No |

To use it, create a branch and start [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli) with `copilot` in the repository folder. Run `/agent`, choose **orchestrator** and describe what you want:

```text
Add a search box to the home page that filters the collections by name.
Show a friendly message when nothing matches.
```

- **Approve the plan before anything is built.** The orchestrator stops and waits for you.
- **One owner per file.** Agents only work in parallel when their files do not overlap.
- **Keep the permission prompts on.** Do not use `--allow-all` on your own machine; it removes your chance to stop a command.
- **Models:** the agents use the model you selected. To give one its own, add a `model:` line to its file.

For a small fix, choose `coder` directly. The team is worth its cost when a change needs design and code, or touches both frontend and backend.

The roles are adapted from the GitHub Skills course [Build your AI dream team](https://github.com/skills/agent-orchestration-build-your-ai-dream-team).

## Example: a multi-agent review team

The build team works with you; the review team works on its own, on a pull request. Several agents only pay off when the work splits into independent parts. A pull request review does: each specialist needs different knowledge, and separate opinions catch more than one long prompt.

```mermaid
flowchart LR
  L[Label: agent-review] --> C[Coordinator]
  C --> R1[correctness-reviewer]
  C --> R2[security-reviewer]
  C --> R3[accessibility-reviewer]
  R1 --> V[Coordinator verifies and merges]
  R2 --> V
  R3 --> V
  V --> P[One review on the pull request]
  P --> H[A person decides]
```

What makes it work:

- **Same input:** a normal workflow step saves the diff once, so every agent reviews the same version.
- **Only who is needed:** the coordinator skips specialists the change does not concern.
- **Independent, then verified:** specialists do not see each other's findings. The coordinator checks each finding against the code before publishing it.
- **One voice:** the author gets a single review with at most eight inline comments. It cannot approve or block.
- **Trusted reviewers:** the workflow restores the agent files from the base branch, so a pull request cannot rewrite its own reviewers.

The specialists are ordinary files in `.github/agents/`, so you can also use each one alone in Copilot. To add one, create its agent file, add a row to the table in `review-team.md` and update the guardrail test.

Use a single agent when steps depend on each other, as in the issue planner. More agents would only add cost there.

## Limits and recovery

| Question | Answer in this repository |
| --- | --- |
| What stops a runaway agent? | Issue planner: 10 minutes, 25 turns, 200 AI credits per run and 1,000 per day. Security review: 15 minutes, 40 turns, 300 per run and 900 per day. Review team, all agents together: 20 minutes, 500 per run and 2,000 per day. |
| What stops a stuck check? | Every job has a timeout. GitHub's default is six hours. |
| Can agents trigger each other in a loop? | Comments and issues posted with the built-in Actions token do not start other workflows. A personal access token would, so do not use one for posting. |
| What happens when something fails? | The job stops and shows as failed. A failed agentic workflow also opens an issue. |
| Is it safe to run again? | Yes. Use **Re-run failed jobs** for temporary errors. A new plan or review replaces the old one. Agent runs are not retried by custom loops, because each retry costs credits. |
| When does a person step in? | When an agent meets a stop rule in `AGENTS.md`, when a plan has open questions, and before every merge. |
| How do I undo a change? | Before merging, close the pull request. After merging, use **Revert** on it. Undo database changes separately. |
| Where is the record? | Workflow logs, commits, and the plan and discussion in the pull request. |

The deployment runs in the [GitHub environment](https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments) `production`, which keeps its secrets. Add required reviewers there to approve each deployment. See [deployment.md](deployment.md).

## What each part does

| Part | File | Purpose |
| --- | --- | --- |
| Instructions | `AGENTS.md` | Project facts and boundaries for coding agents |
| Build team | `.github/agents/` | Orchestrator, planner, designer and coder for making a change |
| Reviewers | `.github/agents/` | Security, correctness and accessibility reviewers that can read and search, but not edit or run commands |
| Issue planner | `.github/workflows/issue-planner.md` | Comments a draft plan when someone with write access opens an issue |
| Security review | `.github/workflows/security-review.md` | Runs the reviewer on demand and reports in an issue |
| Review team | `.github/workflows/review-team.md` | Multi-agent review when someone adds the label `agent-review` |
| Command hook | `.github/hooks/` | Denies Copilot commands such as `rm -rf`, force pushes and merges |
| Plan template | `.github/pull_request_template.md` | Asks for goal, scope, steps, risks and rollback |
| Plan Gate | `.github/workflows/plan-gate.yml` | Fails until the plan is filled in (Dependabot is exempt) |
| Code quality | `.github/workflows/code-quality.yml` | Lint, type check, build, guardrail tests and CodeQL |
| Code owners | `.github/CODEOWNERS` | Requests a review from the owner of the changed paths |
| Rulesets | `.github/rulesets/` | Require a pull request, passing checks and a code owner review on the default branch |

`AGENTS.md` is guidance and the hook only matches command patterns, so an agent can get past both. The rulesets and the token permissions are the real boundaries.

## Change an agentic workflow

The `.md` file is the source; the `.lock.yml` next to it is generated. After changing the settings at the top, recompile and commit both:

```bash
gh extension install github/gh-aw   # once
gh aw compile
```

After changing a guardrail, run its tests:

```bash
node --test .github/tests/governance.test.cjs
```

## Try it

1. Open an issue such as "Add a search box to the gallery". The planner comments a draft plan.
2. Create a branch and give the issue to the `orchestrator`, or assign it to Copilot.
3. Open a pull request with an empty plan and watch the Plan Gate fail. Fill it in and it passes.
4. Add the label `agent-review` to the pull request and wait for the combined review.
5. Run the security review with `gh aw run security-review`.

## Background

- [Pull request governance controls](https://learn.microsoft.com/en-us/training/modules/design-agent-architecture-integration/5-pull-request-governance-controls) (Microsoft Learn)
- [Execution context boundaries](https://learn.microsoft.com/en-us/training/modules/agent-tooling-mcp-execution-environments/4-execution-context-boundaries) (Microsoft Learn)
- [Agent execution limits and protections](https://learn.microsoft.com/en-us/training/modules/agent-tooling-mcp-execution-environments/5-agent-execution-limits-protections) (Microsoft Learn)
- [Agent orchestration: build your AI dream team](https://github.com/skills/agent-orchestration-build-your-ai-dream-team) (GitHub Skills)
- [GitHub Agentic Workflows](https://github.github.com/gh-aw/)
