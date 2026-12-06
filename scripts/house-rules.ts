/**
 * The house rules, enforced.
 *
 * PROMPT.md section 19. These four checks are what keep the promises in
 * section 3 alive past the tenth commit. Run: npm run house:check
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

type Violation = { file: string; line: number; rule: string; excerpt: string };

const violations: Violation[] = [];

const SKIP_DIRS = new Set(['node_modules', '.next', '.git', 'out', 'output', 'public']);

function walk(dir: string, exts: string[], out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(path.join(dir, entry.name), exts, out);
    } else if (exts.some((e) => entry.name.endsWith(e))) {
      out.push(path.join(dir, entry.name));
    }
  }
  return out;
}

function rel(file: string): string {
  return path.relative(ROOT, file).replace(/\\/g, '/');
}

function check(files: string[], rule: string, test: (line: string) => boolean) {
  for (const file of files) {
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, i) => {
      // Documented, reviewed exceptions carry an inline marker naming the reason.
      if (line.includes('house-allow')) return;
      if (test(line)) {
        violations.push({
          file: rel(file),
          line: i + 1,
          rule,
          excerpt: line.trim().slice(0, 110),
        });
      }
    });
  }
}

const contentFiles = walk(path.join(ROOT, 'content'), ['.md', '.mdx']);
const sourceFiles = walk(path.join(ROOT, 'src'), ['.ts', '.tsx']);
const styleFiles = walk(path.join(ROOT, 'src', 'styles'), ['.css']);
const allStyles = walk(path.join(ROOT, 'src'), ['.css']);

/* Rule 1. No em dash or en dash in prose. PROMPT.md 3.5.16 */
const DASHES = /[–—]/;
check([...contentFiles, ...sourceFiles], 'em dash or en dash in prose', (line) =>
  DASHES.test(line),
);

/* Rule 2. No emoji anywhere. PROMPT.md 3.3.8 */
const EMOJI =
  /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2728}\u{26A1}\u{2B50}\u{1F4A5}]/u;
check([...contentFiles, ...sourceFiles], 'emoji', (line) => EMOJI.test(line));

/* Rule 3. No pill shapes. PROMPT.md 3.2.6 */
check(
  [...sourceFiles, ...allStyles],
  'pill radius (border-radius 9999px or rounded-full)',
  // Only a radius context counts. An offscreen offset such as left-[-9999px] is
  // not a pill and must not trip the rule.
  (line) =>
    /border-radius:\s*9999px/.test(line) ||
    /rounded-\[9999px\]/.test(line) ||
    /rounded-full/.test(line),
);

/* Rule 4. No hex literal outside tokens.css. PROMPT.md 5.1 */
const HEX = /#[0-9a-fA-F]{3,8}\b/;
const HEX_ALLOWED = new Set([
  'src/styles/tokens.css',
  'src/lib/og.tsx', // ImageResponse cannot read CSS custom properties
  'src/components/method/MethodDiagram.tsx',
]);
check(
  [...sourceFiles, ...styleFiles].filter((f) => !HEX_ALLOWED.has(rel(f))),
  'hex colour outside tokens.css',
  (line) => HEX.test(line) && !/^\s*(\/\/|\*|\/\*)/.test(line),
);

/* Rule 5. No exclamation marks in content. PROMPT.md 3.5.18 */
check(contentFiles, 'exclamation mark', (line) => /!/.test(line) && !/!\[/.test(line));

/* Rule 6. Banned words. PROMPT.md 13.3 */
const BANNED = [
  'unlock',
  'elevate',
  'seamless',
  'game changer',
  'dive in',
  'delve',
  'tapestry',
  'testament to',
  'leverage',
  'cutting edge',
  'empower',
  'supercharge',
  'unleash',
  'revolutionize',
  'level up',
  'navigate the world of',
  'in today',
  'look no further',
  'at the end of the day',
  'when it comes to',
  'ultimate guide',
  'everything you need to know',
  'we have got you covered',
  'buckle up',
  'lorem ipsum',
];
const bannedRe = new RegExp(`\\b(${BANNED.join('|')})\\b`, 'i');
check(contentFiles, 'banned word or construction', (line) => bannedRe.test(line));

/* ------------------------------------------------------------------ report */

const byRule = new Map<string, Violation[]>();
for (const v of violations) {
  const list = byRule.get(v.rule) ?? [];
  list.push(v);
  byRule.set(v.rule, list);
}

if (violations.length === 0) {
  console.log('[house] All six house rules pass.');
  console.log(
    `[house] Scanned ${contentFiles.length} content files and ${sourceFiles.length} source files.`,
  );
  process.exit(0);
}

console.error(`[house] ${violations.length} violations across ${byRule.size} rules.\n`);
for (const [rule, list] of byRule) {
  console.error(`  ${rule} (${list.length})`);
  for (const v of list.slice(0, 12)) {
    console.error(`    ${v.file}:${v.line}  ${v.excerpt}`);
  }
  if (list.length > 12) console.error(`    ... and ${list.length - 12} more`);
  console.error('');
}
process.exit(1);
