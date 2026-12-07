#!/usr/bin/env node
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const USAGE = `Usage: node check-ui.mjs <file or directory>... [--ignore <path substring>]...

Scans .tsx, .ts, .jsx and .js files for mechanical ui-design defects and prints
file:line:column  severity  rule  message
Exit code 1 when an error is found, 0 otherwise. Warnings never fail the run.`;

const EXTENSIONS = new Set(['.tsx', '.ts', '.jsx', '.js']);
const SKIPPED_DIRECTORIES = new Set(['node_modules', 'dist', 'build', '.next', '.turbo', 'coverage', '.git', 'storybook-static']);

const COLOR_UTILITIES = 'bg|text|border|border-[trblxy]|ring|ring-offset|fill|stroke|from|via|to|outline|divide|placeholder|decoration|accent|caret|shadow';
const PALETTE = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
const TOKEN_REFERENCE = /^(var\(|--)/;
const PROPERTY_LIST = /^[a-z-]+(,[a-z-]+)*$/;

const RULES = [
  {
    id: 'arbitrary-value',
    severity: 'error',
    pattern: /(?<![\w-])((?:[\w-]+:)*)(-?[a-z][a-z0-9-]*)-\[([^\]\s]+)\](?!:)/g,
    accept: (match) => {
      const [, , utility, value] = match;
      if (TOKEN_REFERENCE.test(value)) return false;
      if (utility === 'transition' && PROPERTY_LIST.test(value)) return false;
      return true;
    },
    message: 'arbitrary value; use a token or add one to the design system',
  },
  {
    id: 'raw-color',
    severity: 'error',
    pattern: /(?<=["'`\s(:])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])|\b(?:oklch|oklab|rgba?|hsla?)\(/g,
    message: 'raw color value; use a color token',
  },
  {
    id: 'palette-color',
    severity: 'error',
    pattern: new RegExp(`(?<![\\w-])(?:[\\w-]+:)*(?:${COLOR_UTILITIES})-(?:(?:${PALETTE})-\\d{2,3}|black|white)(?:\\/\\d+)?(?![\\w-])`, 'g'),
    message: 'Tailwind palette color; use a color token',
  },
  {
    id: 'dark-override',
    severity: 'error',
    pattern: new RegExp(`(?<![\\w-])dark:(?:[\\w-]+:)*(?:${COLOR_UTILITIES})-[\\w/.-]+`, 'g'),
    message: 'dark: color override; use tokens that switch with the theme',
  },
  {
    id: 'transition-all',
    severity: 'error',
    pattern: /(?<![\w-])transition-all(?![\w-])|transition(?:Property)?\s*:\s*['"]?all\b/g,
    message: 'transition all; list the properties (transform, opacity, colors)',
  },
  {
    id: 'ease-in',
    severity: 'error',
    pattern: /(?<![\w-])ease-in(?![\w-])|['"]ease-in['"]/g,
    message: 'ease-in feels slow on entry and input; use the --ease-out token',
  },
  {
    id: 'heavy-weight',
    severity: 'error',
    pattern: /(?<![\w-])font-(?:bold|extrabold|black)(?![\w-])|fontWeight\s*:\s*['"]?(?:[7-9]00|bold)\b/g,
    message: 'weight above 600; use 400, 500 or 600',
  },
  {
    id: 'raw-leading',
    severity: 'error',
    pattern: /(?<![\w-])leading-[\w.()-]+/g,
    message: 'raw line height; use a type role utility',
  },
  {
    id: 'space-utility',
    severity: 'error',
    pattern: /(?<![\w-])-?space-[xy]-[\w.]+/g,
    message: 'space-x/space-y; use flex or grid with a gap token',
  },
  {
    id: 'animate-pulse',
    severity: 'warning',
    pattern: /(?<![\w-])animate-pulse(?![\w-])/g,
    message: 'pulse animation; allowed only on a loading skeleton',
  },
];

function parseArguments(argv) {
  const targets = [];
  const ignores = [];
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === '--help' || argument === '-h') return null;
    if (argument === '--ignore') {
      const value = argv[index + 1];
      if (!value) return null;
      ignores.push(value);
      index += 1;
    } else {
      targets.push(argument);
    }
  }
  return targets.length > 0 ? { targets, ignores } : null;
}

function collectFiles(target, ignores, files) {
  if (ignores.some((ignore) => target.includes(ignore))) return;
  const stats = statSync(target);
  if (stats.isDirectory()) {
    for (const entry of readdirSync(target)) {
      if (SKIPPED_DIRECTORIES.has(entry)) continue;
      collectFiles(join(target, entry), ignores, files);
    }
  } else if (EXTENSIONS.has(extname(target)) && !target.endsWith('.d.ts')) {
    files.push(target);
  }
}

function scanFile(file) {
  const findings = [];
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, lineIndex) => {
    for (const rule of RULES) {
      for (const match of line.matchAll(rule.pattern)) {
        if (rule.accept && !rule.accept(match)) continue;
        findings.push({
          file,
          line: lineIndex + 1,
          column: match.index + 1,
          severity: rule.severity,
          rule: rule.id,
          text: match[0],
          message: rule.message,
        });
      }
    }
  });
  return findings.sort((first, second) => first.line - second.line || first.column - second.column);
}

function main() {
  const options = parseArguments(process.argv.slice(2));
  if (!options) {
    console.log(USAGE);
    process.exit(2);
  }

  const files = [];
  for (const target of options.targets) {
    try {
      collectFiles(target, options.ignores, files);
    } catch {
      console.error(`Cannot read ${target}`);
      process.exit(2);
    }
  }

  const findings = files.flatMap(scanFile);
  for (const finding of findings) {
    const location = `${relative(process.cwd(), finding.file)}:${finding.line}:${finding.column}`;
    console.log(`${location}  ${finding.severity}  ${finding.rule}  ${finding.text}  ${finding.message}`);
  }

  const errorCount = findings.filter((finding) => finding.severity === 'error').length;
  const warningCount = findings.length - errorCount;
  console.log(`\n${files.length} files checked, ${errorCount} errors, ${warningCount} warnings`);
  process.exit(errorCount > 0 ? 1 : 0);
}

main();
