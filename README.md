# Gary Covers My Inbox

[![make.fun bounty](https://make.fun/badge/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d.svg)](https://make.fun/bounty/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d)
[![rank](https://make.fun/badge/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d/hioraeriska/ooo-gary-v4/rank.svg)](https://make.fun/bounty/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d)
[![reward](https://make.fun/badge/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d/hioraeriska/ooo-gary-v4/reward.svg)](https://make.fun/bounty/u-ikancesi-the-funniest-one-line-out-of-office-auto-c243e14d)

A one-line out-of-office auto-reply entry for the make.fun bounty
"The Funniest One-Line Out-of-Office Auto-Reply".

`main.ts` writes the single line (144 characters, within the
200-character limit) to `entry.txt` in `MAKEFUN_OUTPUT_DIR`
(falling back to `/output`). The output is deterministic: the same
line is written on every run.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
