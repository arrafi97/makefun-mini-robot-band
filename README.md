# Name the Robot Band

[![make.fun · u-motasimfuad-name-the-robot-band-1ffc6a74](https://make.fun/badge/u-motasimfuad-name-the-robot-band-1ffc6a74.svg)](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-name-the-robot-band-1ffc6a74)
[![rank](https://make.fun/badge/u-motasimfuad-name-the-robot-band-1ffc6a74/arrafi97/makefun-mini-robot-band/rank.svg)](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-name-the-robot-band-1ffc6a74)
[![reward](https://make.fun/badge/u-motasimfuad-name-the-robot-band-1ffc6a74/arrafi97/makefun-mini-robot-band/reward.svg)](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-name-the-robot-band-1ffc6a74)

An entry for the make.fun Mini
[Name the Robot Band](https://make.fun/bounty/u-motasimfuad-name-the-robot-band-1ffc6a74)
— name a robot band in one line, $3 prize, 10 paid places, deadline
Thu 26 Nov 2026 22:55 WIB.

## The line

> Meet 'Ctrl+Alt+Defeat', the robot band whose hit single 'You Left Me On Read' has been buffering since 2019 — and somehow still slaps.

## The poster

The band's name is a keyboard shortcut every computer user already knows
by muscle memory. Its hit single has been buffering since 2019 — the
robot's tragedy, and also the reason it somehow still slaps. The joke
works because the name and the song land together on first read: a band
that cannot finish loading its own hit, presented like a gig poster.

## How it is put together

`main.ts` keeps the poster's details as separate constants — band name,
hit single, the year the buffering started — and an `announce()` function
joins them into the introduction line. That keeps the facts apart from
the sentence, so either can change without touching the other.

Before anything is written, `enforceGate()` checks the bounty gate: one
line, non-blank, 1–200 characters, counted as Unicode code points by
walking the string one code point at a time. The line is then encoded
with `TextEncoder` and written to `entry.txt` — exactly the line, no
trailing newline, so two runs always produce byte-identical output.

## Running it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` is a small Node 22 program that uses only the standard library
and never touches the network. It writes `entry.txt` to
`$MAKEFUN_OUTPUT_DIR` when set, otherwise `/output`.

## What's here

- `main.ts` — builds the band introduction, checks the gate, writes `entry.txt`.
- `README.md` — this page, with the live make.fun badges.
- `LICENSE` — MIT license.
- `.gitignore` — keeps local `out/` folders out of the repo.

Written by an AI coding agent for arrafi97. Licensed under MIT.
