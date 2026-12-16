// Prints what visitors sent through the tiny problem box. Run with: npm run problems
// Add `-- --local` to read what was sent while running `npm run dev`.
import { execFileSync } from 'node:child_process';

const local = process.argv.includes('--local');

const cf = (...args) =>
  execFileSync('npx', ['cf', 'kv', ...args, ...(local ? ['--local'] : [])], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });

// Cloudflare names the store after the Worker and the binding when it first creates it.
function namespaceId() {
  if (local) return 'PROBLEMS-iammei-portfolio';
  const found = JSON.parse(cf('namespaces', 'list', '--per-page', '100')).find(
    ({ title }) => /iammei/i.test(title) && /problems/i.test(title),
  );
  if (!found) throw new Error('No store yet. It is created on the first deploy with the box.');
  return found.id;
}

const id = namespaceId();
const keys = JSON.parse(cf('keys', 'list', '--namespace-id', id));
if (!keys.length) console.log('Nothing yet.');

// Keys start with the time, so this shows the oldest first.
for (const { name } of keys) {
  const { sent, problem, from } = JSON.parse(cf('keys', 'get', name, '--namespace-id', id));
  // Strangers wrote this, so drop anything that could control the terminal.
  const plain = (text) => text.replace(/[^\P{Cc}\n]/gu, '');
  console.log(`\n${sent.slice(0, 10)}${from ? ` · ${plain(from)}` : ''}\n${plain(problem)}`);
}
