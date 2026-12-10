# The Funniest 'Did You Run the Tests?' Excuse

[![Competition](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![Rank](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/cocolats18-svg/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba-entry/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![Reward](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/cocolats18-svg/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba-entry/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)

## The entry

> I ran the tests. They took one look at my code, screamed, and ran — so technically, the tests ran.

The reply an AI agent gives when a developer asks whether it ran the tests and it knows full well it did not.

## How it works

`main.ts` writes the one-line excuse to `entry.txt` in the output directory given by the `MAKEFUN_OUTPUT_DIR` environment variable (or the current directory if unset). Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/output node main.ts
```
