[![make.fun · u-hamsyh-the-dinner-table-argument-line-7ea9b9b1](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Cm11w/dinner-table-argument-line/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Cm11w/dinner-table-argument-line/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

# The Dinner Table Argument Line

Entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1): a program that writes one plain-text sentence — an unpopular food opinion, at most 180 characters — to `/output/entry.txt`.

## The text

> Your air fryer is an oven that went to business school and came back smaller.

15 words, 77 UTF-8 characters (77 bytes), one sentence.

## How it works

`main.ts` (Node 22, standard library only) writes the text — a string constant — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). Before writing, it checks the competition gate (1–180 characters, a single line, non-empty) and the judge's brief (one sentence, at most 25 words), and throws instead of writing an invalid entry; after writing, it reads the file back and proves the bytes on disk are exactly the gated line. No network, no clock, no randomness: every run produces the identical file.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this text

Against the judge's published brief, in its order: first, it is a single sentence stating a real unpopular food opinion — the air fryer is just a small oven — so it never loses on subject. The wit is a two-beat turn: "went to business school" promises a success story and "came back smaller" snaps it shut, with the punch on the final word; it reads cleanly out loud, like something blurted mid-meal. The take is fresh in this field, where salting before tasting, well-done steak, turkey, cereal-is-soup, ketchup and the last slice crowd the entries and no entered title touches the air fryer. Everyone at the table has a stake — air-fryer owners defend theirs on sight — and at 15 words nothing pads the punch.

## License

MIT — see [LICENSE](LICENSE).
