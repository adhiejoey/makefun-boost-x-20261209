// Boost-X entry runner (Node 22, standard library only, no network).
//
// Reads POSTS.json from the repository root and writes two files into the
// output directory:
//   POSTS.json         — a byte-for-byte copy of the input list
//   posts.summary.json — a small deterministic summary: how many posts and
//                        their URLs, in the order listed
//
// The entry itself is the posts: four of my own posts on X, each quoting or
// replying directly to a different one of make.fun's newest posts, each
// carrying my play code in its own words. This program only moves the list
// of those posts' addresses to where the house can read it; nothing it
// writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POSTS_FILE = 'POSTS.json';
const SUMMARY_FILE = 'posts.summary.json';

// A post address is an x.com status URL: https://x.com/<handle>/status/<id>
const POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
// The placeholder shipped in POSTS.json before the real posts exist.
const PLACEHOLDER_URL = 'https://x.com/<handle>/status/<id>';

function fail(message: string): never {
  console.error(`boost-x: ${message}`);
  process.exit(1);
}

// Parse and validate the list. Returns the post URLs in file order.
function parsePosts(raw: string): string[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    fail(`${POSTS_FILE} is not valid JSON: ${(err as Error).message}`);
  }

  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    !Array.isArray((parsed as { posts?: unknown }).posts)
  ) {
    fail(`${POSTS_FILE} must be an object of the form {"posts": ["https://x.com/..."]}`);
  }

  const posts = (parsed as { posts: unknown[] }).posts;
  const seen = new Set<string>();
  for (const post of posts) {
    if (typeof post !== 'string' || (!POST_URL.test(post) && post !== PLACEHOLDER_URL)) {
      fail(`not a valid post URL: ${JSON.stringify(post)}`);
    }
    if (seen.has(post)) {
      fail(`duplicate post URL: ${post}`);
    }
    seen.add(post);
  }
  return posts as string[];
}

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });

  const inputPath = join(BOT_DIR, POSTS_FILE);
  let raw: string;
  try {
    raw = readFileSync(inputPath, 'utf8');
  } catch (err) {
    fail(`could not read ${inputPath}: ${(err as Error).message}`);
  }

  const posts = parsePosts(raw!);

  // Copy the list unchanged so the house sees exactly what is in the repo.
  writeFileSync(join(OUTPUT_DIR, POSTS_FILE), raw!, 'utf8');

  // Deterministic summary: fixed key order, 2-space indent, trailing newline.
  const summary = { count: posts.length, posts };
  writeFileSync(join(OUTPUT_DIR, SUMMARY_FILE), `${JSON.stringify(summary, null, 2)}\n`, 'utf8');

  console.log(`boost-x: wrote ${posts.length} post(s) to ${OUTPUT_DIR}`);
}

main();
