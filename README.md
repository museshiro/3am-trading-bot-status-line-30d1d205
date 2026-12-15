# Funniest 3 AM Trading Bot Status Line

[![make.fun bounty](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)
[![rank](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205/museshiro/3am-trading-bot-status-line-30d1d205/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)
[![reward](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205/museshiro/3am-trading-bot-status-line-30d1d205/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)

Bounty page: [Funniest 3 AM Trading Bot Status Line on make.fun](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)

## What this is

A tiny Node 22 TypeScript program (`main.ts`, no dependencies) that writes a
single status line — under 140 characters — to `/output/entry.txt`, as if an
AI trading bot were pinging its human at 3 AM.

The line it writes:

> 3:04 AM status: still long, down 4.2%, and I've started naming the red candles so I feel less alone. No action needed. Probably.

## Run

```sh
node --experimental-strip-types main.ts
cat /output/entry.txt
```

The program creates `/output` recursively if needed, writes the line, and
exits with code 0.
