/**
 * Checks the per-page copy files.
 *
 * Each page under `components/i18n/pages` holds its strings in four
 * languages, keyed by the English text the page shows. This makes sure every
 * language has every key, that no string is empty, that nothing came back
 * garbled, and that every line a component translates has a translation.
 *
 * Run it with `npm run check:i18n`.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const pagesDir = join(root, "components", "i18n", "pages");
const locales = ["en", "ar", "zh", "fr"];

const problems = [];
const warnings = [];
const report = [];

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(tsx|ts)$/.test(entry)) out.push(full);
  }
  return out;
}

/** A run of the same character or word, long enough to be a glitch. */
function degenerate(text) {
  if (text.includes("\n")) return false;
  const flat = text.replace(/\s+/g, " ");
  const word = /(\S{4,})\s+\1\s+\1/.test(flat);
  const char = /(.)\1{5,}/.test(text);
  return word || char;
}

const files = readdirSync(pagesDir).filter((name) => name.endsWith(".ts"));
const allKeys = new Set();

for (const file of files) {
  const module = await import(pathToFileURL(join(pagesDir, file)).href);
  const name = file.replace(/\.ts$/, "");
  const copy = module[`${name}Copy`] ?? Object.values(module)[0];

  if (!copy || typeof copy !== "object") {
    problems.push(`${file}: no copy object exported`);
    continue;
  }

  for (const locale of locales) {
    if (!copy[locale]) problems.push(`${file}: missing the ${locale} locale`);
  }

  const english = copy.en ?? {};
  for (const key of Object.keys(english)) allKeys.add(key);

  for (const locale of locales) {
    const table = copy[locale];
    if (!table) continue;
    for (const key of Object.keys(english)) {
      if (!(key in table)) problems.push(`${file} [${locale}]: missing key "${key}"`);
      else if (!String(table[key]).trim()) problems.push(`${file} [${locale}]: empty "${key}"`);
    }
    for (const key of Object.keys(table)) {
      if (!(key in english)) problems.push(`${file} [${locale}]: extra key "${key}"`);
    }
    for (const [key, value] of Object.entries(table)) {
      const text = String(value);
      if (text.includes("\uFFFD")) problems.push(`${file} [${locale}]: "${key}" has a broken character`);
      if (degenerate(text)) problems.push(`${file} [${locale}]: "${key}" looks repeated or garbled`);
      if (locale !== "en" && text === key) {
        warnings.push(`${file} [${locale}]: "${key}" is still English`);
      }
    }
  }

  report.push(`${name}: ${Object.keys(english).length} strings`);
}

/* Every line a component translates has to exist in some copy file. */
const sources = [...walk(join(root, "app")), ...walk(join(root, "components"))];
let used = 0;
for (const file of sources) {
  if (file.startsWith(pagesDir)) continue;
  const text = readFileSync(file, "utf8");
  for (const match of text.matchAll(/\btr\(\s*"([^"]+)"/g)) {
    used += 1;
    if (!allKeys.has(match[1])) {
      problems.push(`${file.replace(root + "\\", "")}: translates "${match[1]}", which no copy file holds`);
    }
  }
}

/* And every key in a copy file has to be a line that is really on the page. */
const corpus = sources
  .filter((file) => !file.startsWith(pagesDir))
  .map((file) => readFileSync(file, "utf8"))
  .join("\n")
  .replace(/&apos;|&#39;/g, "'")
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, "&");
for (const key of allKeys) {
  if (!corpus.includes(key)) warnings.push(`"${key}" is in a copy file but not on any page`);
}

console.log(report.join("\n"));
console.log(`\n${files.length} page copy files, ${allKeys.size} distinct keys, ${used} translated lines.`);

if (warnings.length) {
  console.log("\nwarnings:");
  for (const warning of warnings.slice(0, 40)) console.log(`  ${warning}`);
  if (warnings.length > 40) console.log(`  …and ${warnings.length - 40} more`);
}

if (problems.length) {
  console.log("\nproblems:");
  for (const problem of problems) console.log(`  ${problem}`);
  process.exit(1);
}
console.log("\nAll page copy files are in step.");
