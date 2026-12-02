# Apakah semua air sama?

One sharp, funny line answering whether all water is the same — and why —
written for the
[make.fun bounty](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a).

[![make.fun](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/ichwann12/u-coral-stork-91-apakah-semua-air-sama-09b3382a/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/ichwann12/u-coral-stork-91-apakah-semua-air-sama-09b3382a/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)

## Entry

> Tidak — air laut asin, air mata asin, air keringat asin; yang tawar cuma janji mantan.

86 characters, one line, one sentence, in Indonesian.

## How it works

`main.ts` (Node 22, standard library only) validates the line against the
bounty's gate — 1 to 140 characters, a single line, not only white space —
then writes it to `entry.txt` under `MAKEFUN_OUTPUT_DIR` (falling back to
`MAKEFUN_BOT_DIR`, then `/output`).

Run it:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
