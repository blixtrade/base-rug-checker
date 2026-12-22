# Base Rug Checker (Chain ID 8453)

Zero-dependency rug pull and honeypot scanner for **Base** memecoins — Clanker, Virtuals, Aerodrome, and Uniswap v2/v3/v4 tokens. Combines GoPlus Security, Honeypot.is buy/sell simulation, DexScreener liquidity, and direct Base RPC inspection into a **0–100 risk score**.

[![GitHub stars](https://img.shields.io/github/stars/blixtrade/base-rug-checker?style=flat&color=0052ff)](https://github.com/blixtrade/base-rug-checker/stargazers) ![Node 22+](https://img.shields.io/badge/node-%E2%89%A522-5FA04E?logo=node.js&logoColor=white) ![Dependencies: 0](https://img.shields.io/badge/dependencies-0-2ea44f) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![CI](https://github.com/blixtrade/base-rug-checker/actions/workflows/test.yml/badge.svg)](https://github.com/blixtrade/base-rug-checker/actions/workflows/test.yml)

<p align="center">
  <img src="assets/demo.svg" alt="base-rug-checker terminal demo" width="820">
</p>

## Quick start

```bash
git clone https://github.com/blixtrade/base-rug-checker.git
cd base-rug-checker
node bin/base-rug-check.js 0x532f27101965dd16442E59d40670FaF5eBB142E4
```

Supports batch scanning, `--json`, `--csv`, `--fail-on <n>` (exit code 2 for bots/CI), and `--rpc <url>`.

```js
import { check } from "base-rug-checker";
const res = await check("0x532f27101965dd16442E59d40670FaF5eBB142E4");
```

## Blix Trade Rug Checker Suite

| Repo | Coverage |
|---|---|
| [**solana-rug-checker**](https://github.com/blixtrade/solana-rug-checker) | Solana & pump.fun rug checker (mint/freeze, Token-2022, RugCheck, DexScreener) |
| [**bnb-rug-checker**](https://github.com/blixtrade/bnb-rug-checker) | BNB Smart Chain (BSC / BEP-20) & Four.meme honeypot and rug scanner |
| [**robinhood-rug-checker**](https://github.com/blixtrade/robinhood-rug-checker) | Robinhood Chain (Mainnet 4663 & Testnet 46630) on-chain bytecode & rug scanner |
| **base-rug-checker** *(this repo)* | Base (Chain ID 8453) Clanker, Aerodrome & Uniswap rug scanner |
| [**eth-rug-checker**](https://github.com/blixtrade/eth-rug-checker) | Ethereum Mainnet (ERC-20) Uniswap honeypot & rug scanner |
| [**multichain-rug-checker**](https://github.com/blixtrade/multichain-rug-checker) | Universal 15-chain rug scanner (ETH, BNB, Base, Arbitrum, Polygon, Avalanche, Robinhood, Solana, Sui, TON & more) |

