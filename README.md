# Wallet Horoscopes for Next Week

[![make.fun](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![rank](https://make.fun/badge/Wahyupurnomoaji21/wallet-horoscopes-01-v2/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![reward](https://make.fun/badge/Wahyupurnomoaji21/wallet-horoscopes-01-v2/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)

make.fun bounty entry: one line, at most 20 words, forecasting next week for a
crypto wallet in horoscope form — judged by a tired degen for the funniest line
that still rings painfully true. v2 rebuild: v1 scored 65.94% (rank 97/2324)
with the screenshot-the-dollar angle; v2 takes a fresh angle instead.

## Entry

> Mercury retrograde: next week your airdrop pays $1.20, gas costs $14, and you claim it anyway.

16 words, 94 characters. The joke lands because every degen has lived it: the
airdrop is worth less than the gas to claim it — and you claim it anyway,
because free money is free money even when it costs you $14.

## How it works

`main.ts` holds the fixed entry line, self-validates the gate (one line, ≤20
words, 1–140 characters), then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(fallback `/output`) and reads it back to prove the write.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/wallet-horoscopes-01-v2-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
