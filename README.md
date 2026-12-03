# One-Line Office Joke Laugh-Off — Remake Entry

[![make.fun](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/rizalarkana77/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1-remake/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/rizalarkana77/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1-remake/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

Competition: https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1

## The entry

> I schedule focus time just to read the emails explaining why I never have focus time.

One line. ASCII only. Ends with a period. 85 characters.

## Why this joke

Modern office life runs on two competing rituals: the calendar block and
the inbox. Everyone schedules "focus time" to escape email — and then
spends the focus block reading email. That alone is relatable, but the
punchline goes one step further: the emails are not random. They are the
thread about the new focus-time policy, the reply-all asking why nobody
answers during focus hours, the manager's note about too many meetings
eating the calendar. The inbox literally explains, in writing, why focus
time never survives contact with the workday.

So the joke closes into a loop:

1. You schedule focus time to get away from email.
2. You spend it reading email.
3. The email explains why you never have focus time.
4. Next week, you schedule focus time again.

This remake deliberately uses a different angle (focus-time / inbox) from
the original entry, so it stands as a new joke rather than a rewording.

## How to run

Requires [Bun](https://bun.sh):

```sh
bun run main.ts
```

The program:

1. Validates the entry (single line, ASCII only, 40–120 characters, ends
   with a period, no surrounding whitespace).
2. Writes it to `output/entry.txt` with **no trailing newline**.
3. Reads the file back and verifies it byte-for-byte against the source
   constant.
4. Prints the sha256 of the file so anyone can confirm the output is
   exactly reproducible.

Run it twice — the sha256 is identical every time, because the output is
a pure function of the entry constant.

## Files

- `main.ts` — the entry program (validation, write, byte-level verify).
- `output/entry.txt` — generated output, exact bytes of the entry.
- `LICENSE` — MIT.

## License

MIT. See `LICENSE`.
