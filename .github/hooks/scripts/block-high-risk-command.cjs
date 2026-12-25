// GitHub Copilot preToolUse hook: denies high-risk tool calls.
// Input is a JSON object on stdin; a denial is a JSON object on stdout.
// If this script crashes, Copilot denies the call as well.
const RULES = [
  [/\brm\b(?=[^|;&\n]*\s(?:-[a-z]*r|--recursive))(?=[^|;&\n]*\s(?:-[a-z]*f|--force))/i, 'recursive forced delete'],
  [/\b(?:Remove-Item|ri|rm|del|rd|rmdir)\b[^|;&\n]*\s(?:-Recurse\b|\/s\b)/i, 'recursive delete'],
  [/\bgit\b[^|;&\n]*\spush\b[^|;&\n]*\s(?:-[a-z]*f|--force|\+\S)/i, 'force push'],
  [/\bgit\b[^|;&\n]*\spush\b[^|;&\n]*[\s:](?:refs\/heads\/)?main(?=["'\s;&|]|$)/i, 'direct push to main'],
  [/\bgit\b[^|;&\n]*\sreset\b[^|;&\n]*\s--hard\b/i, 'hard reset'],
  [/\bgit\b[^|;&\n]*\sclean\b[^|;&\n]*\s(?:-[a-z]*f|--force)/i, 'deleting untracked files'],
  [/\bgh\s+pr\s+merge\b/i, 'merging a pull request'],
  [/\bgh\s+repo\s+delete\b/i, 'deleting a repository'],
];

function findRisk(toolName, toolArgs) {
  if (/delete/i.test(toolName)) return 'delete tool';
  if (!/^(?:bash|powershell|shell)$/i.test(toolName)) return null;
  const args = typeof toolArgs === 'string' ? JSON.parse(toolArgs) : toolArgs;
  const rule = RULES.find(([pattern]) => pattern.test(args.command));
  return rule ? rule[1] : null;
}

if (require.main === module) {
  const { toolName, toolArgs } = JSON.parse(require('node:fs').readFileSync(0, 'utf8'));
  if (!toolName) throw new Error('Missing toolName in hook input');
  const risk = findRisk(toolName, toolArgs);
  if (risk) {
    console.log(JSON.stringify({
      permissionDecision: 'deny',
      permissionDecisionReason: `Blocked high-risk command: ${risk}. Ask a human to run it if it is needed.`,
    }));
  }
}

module.exports = { findRisk };
