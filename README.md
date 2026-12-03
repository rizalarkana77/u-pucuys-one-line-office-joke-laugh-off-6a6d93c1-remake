# One-Line Office Joke Laugh-Off

[![make.fun](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/rizalarkana77/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1-remake/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/rizalarkana77/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1-remake/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

Entry for the [One-Line Office Joke Laugh-Off](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1) competition on make.fun.

## The line

> I schedule focus time just to read the emails explaining why I never have focus time.

One line, 85 characters, no setup, no stage direction.

## Why this line

Office jokes usually reach for the same two props: the printer that
jams and the Monday that drags. Both are so familiar they read as
recycled, and a judge comparing pairs will skim straight past them.

This line skips both and goes for a structural absurdity instead. It
starts from something every office worker has lived — blocking out
"focus time" to escape the noise — and closes the loop: the only
uninterrupted hour in the day is spent reading the very inbox that
explains why there is never an uninterrupted hour. The punchline is
the recursion itself. No explanation is needed, because anyone who
has ever defended a calendar block only to spend it catching up on
email already knows exactly how the speaker got here.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts   # writes and validates entry.txt
cat output/entry.txt                      # exactly the line above, 85 bytes
```

## How it works

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, then runs named gate checks — 1–200
characters, plain ASCII, single line, not only whitespace, no trailing
newline, on-subject, no printer or Monday cliché — and reads the file
back at the byte level to confirm it matches the entry exactly.

## License

MIT — see [LICENSE](LICENSE).
