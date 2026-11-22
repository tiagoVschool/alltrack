// PostToolUse hook: after Claude edits or creates a .ts/.tsx file, type-check
// the whole project. Exit code 2 sends the errors back to Claude to fix.
// Exit 0 = all good (silent). Exit 1 = the hook itself broke (shown to you only).
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const input = JSON.parse(readFileSync(0, 'utf8')); // fd 0 = stdin
const filePath = input.tool_input?.file_path ?? '';
if (!/\.tsx?$/i.test(filePath)) process.exit(0);

const projectDir = process.env.CLAUDE_PROJECT_DIR ?? input.cwd ?? process.cwd();

// Same file `npx tsc` runs. Calling it with node skips npx, which needs a
// shell on Windows.
const tsc = path.join(projectDir, 'node_modules', 'typescript', 'bin', 'tsc');
if (!existsSync(tsc)) {
  console.error(`Type-check hook: ${tsc} not found. Run npm install.`);
  process.exit(1);
}

const result = spawnSync(process.execPath, [tsc, '--noEmit'], {
  cwd: projectDir,
  encoding: 'utf8',
});
if (result.status === 0) process.exit(0);

// The whole project is checked, because editing one file can break another.
// Cap the output so a cascade of errors doesn't flood Claude's context.
const MAX_LINES = 60;
const lines = `${result.stdout}${result.stderr}`.trim().split(/\r?\n/);
const more = lines.length > MAX_LINES ? `\n...and ${lines.length - MAX_LINES} more lines` : '';
console.error(
  `tsc --noEmit found type errors after editing ${path.relative(projectDir, filePath)}. Fix them:\n\n` +
    lines.slice(0, MAX_LINES).join('\n') +
    more,
);
process.exit(2);
