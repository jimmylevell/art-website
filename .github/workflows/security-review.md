---
description: Runs the security-reviewer agent on the repository and reports findings in an issue.

on:
  workflow_dispatch:
  # To run it every week as well, uncomment the next line and recompile.
  # schedule: weekly

engine: copilot

imports:
  - .github/agents/security-reviewer.agent.md

# The agent only reads. The issue is created by a separate safe-outputs job.
permissions:
  contents: read

network: defaults

tools:
  bash: ["cat", "ls", "find", "grep", "head", "tail", "wc"]
  github:
    toolsets: [repos]

safe-outputs:
  mentions: false
  create-issue:
    title-prefix: "[security review] "
    max: 1
    close-older-issues: true

timeout-minutes: 15
max-turns: 40
max-ai-credits: 300
max-daily-ai-credits: 900
---

# Security review

Review the checked-out code of ${{ github.repository }}.

- This repository is public, and so is the issue. If you find a problem that could be exploited on a live site, name only the affected area and ask the maintainer to look at the code privately. Leave out exploit steps.
- If there are findings, create one issue with at most ten, most severe first.
- If there are none, call `noop` with a one-line summary of what you checked.
