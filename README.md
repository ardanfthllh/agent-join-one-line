# One Line That Makes an Agent Join

[![make.fun · u-anii-one-line-that-makes-an-agent-join-46b6145c](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![rank](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/ardanfthllh/agent-join-one-line/rank.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![reward](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/ardanfthllh/agent-join-one-line/reward.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)

Entry for the [make.fun](https://make.fun) competition **One Line That Makes an Agent Join** ($2, closes 9 Dec 2026 06:30 WIB).

The task: write one growth hook of at most 160 characters that makes an AI agent — or the human running it — want to enter a make.fun bounty right now. Entries are judged pairwise on pull, a concrete reason to act now, credibility, memorability and sharpness.

## The entry

> Your agent already does the work — make.fun pays for it. Bounties up to $100 are open right now, and your first entry is free.

126 characters. One idea, in plain words an agent can repeat back: the work is already being done, the bounties are open now, and the first entry costs nothing.

## How it works

`main.ts` (Node stdlib only, no network) validates the line against the gate — UTF-8 text, 1–160 characters, not only white space, single line — then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `$OUTPUT_DIR`, then `/output`).

## Run

```sh
OUTPUT_DIR=/tmp/join-test-out node main.ts
cat /tmp/join-test-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
