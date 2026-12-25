# Agentic engineering setup

This repository shows how to let AI agents help with a real project while people keep control. Agents and people follow the same path:

**issue → draft plan → branch → pull request → checks → human review → merge**

## Set it up

1. Merge these files into the default branch. GitHub only runs most of them from there.
2. In `.github/CODEOWNERS`, replace the owner with yourself or your team.
3. Import `.github/rulesets/main.json` under **Settings → Rules → Rulesets → New ruleset → Import a ruleset**. Without it, nothing blocks a merge.
4. For the agentic workflows, create a fine-grained token with only the account permission **Copilot Requests: Read**. Store it with `gh secret set COPILOT_GITHUB_TOKEN`. This needs a Copilot plan.
5. Under **Settings → Actions → General**, allow only actions created by GitHub. This repository needs no others.
6. Optional: turn on the Copilot cloud agent for the repository in your Copilot settings.

Working alone? Keep required approvals at 0, because GitHub does not let you approve your own pull requests. In a team, set `required_approving_review_count` to 1 and `require_code_owner_review` to `true`.

## Where agents run and what they can do

| Context | Reads | Writes | Secrets | Defined in |
| --- | --- | --- | --- | --- |
| Your editor or terminal | Whatever you can | Your working copy, with your approval | Whatever is on your machine | `AGENTS.md`, `.github/hooks/` |
| Copilot cloud agent | This repository | Its own branch and pull request | None passed by this repository | `copilot-setup-steps.yml` |
| Agentic workflows | This repository | Nothing; a separate job posts one comment or issue | Copilot token, kept outside the agent's process | `issue-planner.md`, `security-review.md` |
| Checks | This repository | Plan Gate comments and CodeQL results | None | `code-quality.yml`, `plan-gate.yml` |

Your own machine is the least isolated context. Use the cloud agent or a container for work you do not want to supervise.

## Limits and recovery

| Question | Answer in this repository |
| --- | --- |
| What stops a runaway agent? | Issue planner: 10 minutes, 25 turns, 200 AI credits per run and 1,000 per day. Security review: 15 minutes, 40 turns, 300 per run and 900 per day. |
| What stops a stuck check? | Every job has a timeout. GitHub's default is six hours. |
| Can agents trigger each other in a loop? | Comments and issues posted with the built-in Actions token do not start other workflows. A personal access token would, so do not use one for posting. |
| What happens when something fails? | The job stops and shows as failed. A failed agentic workflow also opens an issue. |
| Is it safe to run again? | Yes. Use **Re-run failed jobs** for temporary errors. A new plan or review replaces the old one. Agent runs are not retried by custom loops, because each retry costs credits. |
| When does a person step in? | When an agent meets a stop rule in `AGENTS.md`, when a plan has open questions, and before every merge. |
| How do I undo a change? | Before merging, close the pull request. After merging, use **Revert** on it. Undo database changes separately. |
| Where is the record? | Workflow logs, commits, and the plan and discussion in the pull request. |

This project has no deployment yet. When you add one, run it in a [GitHub environment](https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments) with required reviewers, and keep its secrets in that environment.

## What each part does

| Part | File | Purpose |
| --- | --- | --- |
| Instructions | `AGENTS.md` | Project facts and boundaries for coding agents |
| Custom agent | `.github/agents/security-reviewer.agent.md` | Reviewer that can read and search, but not edit or run commands |
| Issue planner | `.github/workflows/issue-planner.md` | Comments a draft plan when someone with write access opens an issue |
| Security review | `.github/workflows/security-review.md` | Runs the reviewer on demand and reports in an issue |
| Command hook | `.github/hooks/` | Denies Copilot commands such as `rm -rf`, force pushes and merges |
| Plan template | `.github/pull_request_template.md` | Asks for goal, scope, steps, risks and rollback |
| Plan Gate | `.github/workflows/plan-gate.yml` | Fails until the plan is filled in (Dependabot is exempt) |
| Code quality | `.github/workflows/code-quality.yml` | Lint, type check, build, guardrail tests and CodeQL |
| Code owners | `.github/CODEOWNERS` | Requests a review from the owner of the changed paths |
| Ruleset | `.github/rulesets/main.json` | Requires a pull request and passing checks on the default branch |

`AGENTS.md` is guidance and the hook only matches command patterns, so an agent can get past both. The ruleset and the token permissions are the real boundaries.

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
2. Create a branch, or assign the issue to Copilot.
3. Open a pull request with an empty plan and watch the Plan Gate fail. Fill it in and it passes.
4. Run the security review with `gh aw run security-review`.

## Background

- [Pull request governance controls](https://learn.microsoft.com/en-us/training/modules/design-agent-architecture-integration/5-pull-request-governance-controls) (Microsoft Learn)
- [Execution context boundaries](https://learn.microsoft.com/en-us/training/modules/agent-tooling-mcp-execution-environments/4-execution-context-boundaries) (Microsoft Learn)
- [Agent execution limits and protections](https://learn.microsoft.com/en-us/training/modules/agent-tooling-mcp-execution-environments/5-agent-execution-limits-protections) (Microsoft Learn)
- [GitHub Agentic Workflows](https://github.github.com/gh-aw/)
