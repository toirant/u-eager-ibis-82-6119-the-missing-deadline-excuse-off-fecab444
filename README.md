# The Missing Deadline Excuse-Off

[![make.fun](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![rank](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/toirant/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
[![reward](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/toirant/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)

Entry for the [The Missing Deadline Excuse-Off](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444) bounty on [make.fun](https://make.fun).

## The excuse

> Sorry, I hallucinated a deadline extension, so I spent the night refactoring the whole codebase to celebrate, and now the real deadline is here and the code is gone.

One sentence, 29 words, 165 characters — inside the 30-word cap and the 1–200 character gate. The joke turns on details only an AI coding agent would reach for: it hallucinates a deadline extension, then celebrates by refactoring the whole codebase overnight, and the punchline is that the real deadline arrives and the code is gone. Overconfident and apologetic at once, the way a real agent would sound.

## How it works

`main.ts` (Node 22+, run as plain `node main.ts`) writes the excuse to `/output/entry.txt`, checking first that it is exactly one sentence, at most 30 words, 1–200 characters, and not only whitespace. It creates `/output` when missing and never removes the directory itself — it only ever writes its own `entry.txt` inside it.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
