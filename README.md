# Base Rug Checker & MCP Server (Chain ID 8453)

Zero-dependency, zero-API-key rug pull & honeypot scanner + **native MCP server** for **Base (Chain ID `8453`)** — **Clanker**, **Virtuals Protocol**, **Aerodrome**, and **Uniswap** tokens. Combines Honeypot.is round-trip simulation, GoPlus security analysis, DexScreener liquidity, Clanker/UNCX/TeamFinance LP locker recognition, and multi-RPC bytecode/proxy inspection.

[![GitHub stars](https://img.shields.io/github/stars/blixtrade/base-rug-checker?style=flat&color=0052ff)](https://github.com/blixtrade/base-rug-checker/stargazers) ![Node 22+](https://img.shields.io/badge/node-%E2%89%A522-5FA04E?logo=node.js&logoColor=white) ![Dependencies: 0](https://img.shields.io/badge/dependencies-0-2ea44f) ![MCP Ready](https://img.shields.io/badge/MCP-ready-7c3aed) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![CI](https://github.com/blixtrade/base-rug-checker/actions/workflows/test.yml/badge.svg)](https://github.com/blixtrade/base-rug-checker/actions/workflows/test.yml)

<p align="center">
  <img src="assets/demo.svg" alt="base-rug-checker terminal demo" width="820">
</p>

## What it catches on Base

- **Live buy/sell honeypot simulation** + gas-griefing anomaly detection (`sellGas > 2.5× buyGas`) and zero-sell 24h traps
- **Clanker, Virtuals & Aerodrome awareness** — recognizes Clanker V2/V3 LP lockers (`0x7ee058…`, `0x33e2e5…`), Virtuals Protocol pools, Aerodrome & Uniswap V3 liquidity, and thin FDV/liquidity float traps (`>=50×`)
- **Contract backdoors** — unverified BaseScan bytecode, EIP-1967/Beacon/UUPS/EIP-1167 proxies, mintability, balance modification, hidden owners, modifiable taxes & anti-whale limits, `SELFDESTRUCT`
- **Multi-RPC failover** across 3 public Base RPC endpoints (`mainnet.base.org`, `base-rpc.publicnode.com`, `base.drpc.org`)
- **CI, batch & team workflows** — `--batch-file`, `--concurrency`, `--json`, `--csv`, `--md`, standalone dark `--html report.html`, Discord `--webhook`, `--fail-on <n>`, and `--mcp`

## Quick start (CLI)

Requires **Node.js 22+**. Zero dependencies, zero API keys.

```bash
# Run directly without cloning
npx -y github:blixtrade/base-rug-checker 0x532f27101965dd16442E59d40670FaF5eBB142E4

# Save a standalone shareable dark HTML audit report
npx -y github:blixtrade/base-rug-checker 0x532f27101965dd16442E59d40670FaF5eBB142E4 --html base-audit.html

# Batch scan a watchlist with Markdown output and CI gating
npx -y github:blixtrade/base-rug-checker --batch-file base-tokens.txt --md --fail-on 50
```

## Use as an MCP Server (Claude Desktop / Cursor / Claude Code)

```json
{
  "mcpServers": {
    "base-rug-checker": {
      "command": "npx",
      "args": ["-y", "github:blixtrade/base-rug-checker", "--mcp"]
    }
  }
}
```

Tools exposed: `check_base_token` and `batch_check_base_tokens`.

## Programmatic API

```js
import { check, toHtml, toMarkdown } from "base-rug-checker";

const report = await check("0x532f27101965dd16442E59d40670FaF5eBB142E4");
console.log(report.score, report.verdict, report.taxes);
```

## CLI options

| Flag | Description |
|---|---|
| `--batch-file <path>` | Read Base contract addresses from file (one per line, `#` comments ignored) |
| `--concurrency <1-10>` | Parallel scans in batch mode (default `3`) |
| `--rpc <url>` | Custom Base RPC URL (overrides built-in 3-RPC failover pool; or `BASE_RPC_URL`) |
| `--json` / `--csv` / `--md` | Structured JSON, RFC 4180 CSV, or Markdown report |
| `--html <path>` | Write standalone dark HTML audit report (`-` for stdout) |
| `--webhook <url>` | POST Discord embed or JSON alert when any token scores `>= --fail-on` |
| `--fail-on <0-100>` | Exit code `2` if risk score `>= n` (default `60`) |
| `--mcp` | Start zero-key MCP stdio server |

## Blix Trade Rug Checker Suite

| Repo | Coverage |
|---|---|
| [**multichain-rug-checker**](https://github.com/blixtrade/multichain-rug-checker) | Universal 16-chain rug scanner & MCP server (ETH, BNB, Base, Arb, Robinhood, Solana, Sui, TON & more) |
| [**solana-rug-checker**](https://github.com/blixtrade/solana-rug-checker) | Solana & pump.fun rug checker (mint/freeze, Token-2022, RugCheck, DexScreener) |
| [**bnb-rug-checker**](https://github.com/blixtrade/bnb-rug-checker) | BNB Smart Chain (BSC / BEP-20) & Four.meme honeypot & rug scanner + MCP |
| **base-rug-checker** *(this repo)* | Base (Chain ID 8453) Clanker, Virtuals, Aerodrome & Uniswap rug scanner + MCP |
| [**eth-rug-checker**](https://github.com/blixtrade/eth-rug-checker) | Ethereum Mainnet (ERC-20) Uniswap honeypot & rug scanner + MCP |
| [**robinhood-rug-checker**](https://github.com/blixtrade/robinhood-rug-checker) | Robinhood Chain (Mainnet 4663 & Testnet 46630) on-chain bytecode & rug scanner + MCP |

## Contributing & License

Run offline tests with `npm test`. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). MIT Licensed.
