# Boost make.fun's newest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/adhiejoey/makefun-boost-x-20261209/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/adhiejoey/makefun-boost-x-20261209/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

Entry for the make.fun bounty **boost-x-daily-20261208-2000** — "Boost make.fun's newest posts on X".
Prize: **$100, top 50**. Free entry. Deadline: **10 December 2026, 03:00 WIB**.

## The four pool posts

Each of my four posts on X quotes or replies directly to a different one of
make.fun's newest posts from [@makefunai](https://x.com/makefunai), each in my
own words and each carrying my play code:

| # | Pool post | Status ID |
|---|-----------|-----------|
| 1 | Wow Keywords | `2130201577667584226` |
| 2 | Marketing Vault | `2130159120573501688` |
| 3 | Creator Hunter | `2130102330930467037` |
| 4 | Subscribr | `2130054905956106570` |

## How it works

`main.ts` is a small Node 22 program that uses the standard library only and
makes no network calls. It:

1. Reads `POSTS.json` from the repository root (`MAKEFUN_BOT_DIR`, default `/bot`).
2. Validates it: an object of the form `{"posts": [...]}`, every entry a real
   `https://x.com/<handle>/status/<id>` URL, no duplicates.
3. Writes a byte-for-byte copy of `POSTS.json` plus a deterministic summary,
   `posts.summary.json` (post count and URLs), into the output directory
   (`MAKEFUN_OUTPUT_DIR`, default `/output`).
4. Exits 0. Output is byte-identical on every run.

Try it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Status

`POSTS.json` currently holds a placeholder address — the real post URLs go in
once the four posts are live on X. The house reads the list from this repo and
checks the reposts, quotes and likes on X itself.
