# The First $1,000 Playbook

[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![Rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/daviddika/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/rank.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![Reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/daviddika/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/reward.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

A program (`main.ts`, Node 22) that writes one short playbook text to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`): how someone makes
$1,000 in the first week with an AI agent.

The plan: sell dentists and salons a missed-call text-back agent at $250
setup, paid by card before switch-on. The agent finds 100 local businesses
with no after-hours reply, writes the outreach, and builds each demo in an
hour from the business's own FAQ page. 100 emails → 10 replies → 5 demos →
4 closes = $1,000 gross, about $970 after card fees, with a price-cut
fallback if only 2 close. Cost to start: $0.

Run it with:

```sh
node main.ts
```

It is deterministic (no network, no randomness, no clock) and self-validates
the 1–900 character gate before writing.
