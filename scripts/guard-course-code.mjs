#!/usr/bin/env node
// Fails if anything that looks like course code, or a compiled program, is
// about to go into this public repo. Course policy bans sharing solution
// code; it belongs only in the private portfolio-demos repo.
//
// Runs on every file git would commit: tracked files plus new, unignored
// ones. Run it with `npm run guard`; GitHub Actions runs it before every
// deploy, so a mistake fails the build instead of being published.

import { execFileSync } from 'node:child_process';
import { openSync, readSync, closeSync, readFileSync, statSync } from 'node:fs';

// Source languages of course projects. Static builds copied into
// public/projects/ are HTML, CSS and JavaScript, so none of these belong here.
const BANNED_EXTENSIONS = ['.c', '.h', '.java', '.class', '.jar', '.go', '.o', '.so', '.dylib', '.exe'];

// Names that only appear in course code. When a new course project is added
// to portfolio-demos, add a few of its distinctive function or type names.
const COURSE_MARKERS = [
  // Othello (CS15)
  'checkOneDirection',
  'generateStartPiece',
  // Maze (CS0330)
  'drunken_walk',
  'struct maze_room',
  'get_opposite_dir',
  'print_pruned_path',
];

// Magic numbers at the start of compiled programs and Java classes.
const BINARY_MAGIC = [
  { name: 'ELF executable', bytes: [0x7f, 0x45, 0x4c, 0x46] },
  { name: 'Mach-O executable', bytes: [0xcf, 0xfa, 0xed, 0xfe] },
  { name: 'Mach-O executable', bytes: [0xce, 0xfa, 0xed, 0xfe] },
  { name: 'Mach-O / Java class', bytes: [0xca, 0xfe, 0xba, 0xbe] },
  { name: 'Windows executable', bytes: [0x4d, 0x5a] },
];

const SELF = 'scripts/guard-course-code.mjs';
const TEXT_LIMIT = 2 * 1024 * 1024;

const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z'], {
  encoding: 'utf8',
})
  .split('\0')
  .filter((f) => f && f !== SELF);

const problems = [];

for (const file of files) {
  let size;
  try {
    size = statSync(file).size;
  } catch {
    continue; // deleted in the working tree
  }
  const lower = file.toLowerCase();
  const ext = BANNED_EXTENSIONS.find((e) => lower.endsWith(e));
  if (ext) {
    problems.push(`${file}: ${ext} files are course-code languages and belong in portfolio-demos`);
    continue;
  }

  const head = Buffer.alloc(4);
  const fd = openSync(file, 'r');
  readSync(fd, head, 0, 4, 0);
  closeSync(fd);
  const magic = BINARY_MAGIC.find((m) => m.bytes.every((b, i) => head[i] === b));
  if (magic && size > 64) {
    problems.push(`${file}: looks like a compiled program (${magic.name})`);
    continue;
  }

  if (size <= TEXT_LIMIT) {
    const text = readFileSync(file, 'utf8');
    const marker = COURSE_MARKERS.find((m) => text.includes(m));
    if (marker) {
      problems.push(`${file}: contains "${marker}", a name from course code`);
    }
  }
}

if (problems.length) {
  console.error('Course-code guard failed. These must not go in the public site repo:\n');
  for (const p of problems) console.error(`  ✗ ${p}`);
  console.error('\nCourse code belongs only in the private portfolio-demos repo.');
  process.exit(1);
}
console.log(`Course-code guard passed (${files.length} files checked).`);
