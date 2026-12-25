// Checks that a pull request description contains a completed plan.
const FIELDS = ['Goal', 'Scope', 'Steps', 'Success criteria', 'Risks', 'Rollback'];
const MARKER = '<!-- plan-gate -->';

/** Returns the names of the plan fields that are missing or empty. */
function findMissingFields(body) {
  const text = (body || '').replace(/\r\n/g, '\n').replace(/<!--[\s\S]*?-->/g, '');
  const plan = text.split(/^## /m).find((section) => /^Plan\b/i.test(section)) || '';
  const entries = plan.split(/^- \*\*/m).slice(1);

  return FIELDS.filter((field) => {
    const entry = entries.find((e) => e.toLowerCase().startsWith(field.toLowerCase()));
    if (!entry) return true;
    const value = entry
      .slice(entry.indexOf('**') + 2)
      .replace(/^\s*(?:\d+\.|[-*](?: \[[ xX]\])?)(?=\s|$)/gm, '');
    return value.trim() === '';
  });
}

async function run({ github, context, core }) {
  const missing = findMissingFields(context.payload.pull_request.body);
  const issue = { ...context.repo, issue_number: context.payload.pull_request.number };
  const message = missing.length
    ? `Plan Gate failed. Complete these plan fields in the pull request description: ${missing.join(', ')}.`
    : 'Plan Gate passed. The plan is complete and ready for review.';

  // Commenting is best effort: pull requests from forks only get a read-only token.
  try {
    const comments = await github.paginate(github.rest.issues.listComments, issue);
    const existing = comments.find(
      (c) => c.user?.login === 'github-actions[bot]' && c.body?.startsWith(MARKER),
    );
    const body = `${MARKER}\n${message}`;
    if (existing) {
      await github.rest.issues.updateComment({ ...context.repo, comment_id: existing.id, body });
    } else if (missing.length) {
      await github.rest.issues.createComment({ ...issue, body });
    }
  } catch (error) {
    core.warning(`Could not comment on the pull request: ${error.message}`);
  }

  if (missing.length) core.setFailed(message);
  else core.info(message);
}

module.exports = { findMissingFields, run };
