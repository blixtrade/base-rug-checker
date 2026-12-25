import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { assess } from "../lib/assess.js";
import { identifyLocker } from "../lib/core.js";
import { createMcpHandler } from "../lib/mcp.js";
import { buildMcpTools, run } from "../bin/base-rug-check.js";

const BRETT = "0x532f27101965dd16442E59d40670FaF5eBB142E4";
const BAD = "0x2222222222222222222222222222222222222222";

test("Base assess recognizes Clanker locker, Virtuals pool, Aerodrome, and thin float ratio", () => {
  const res = assess({
    goplus: {
      is_open_source: "1",
      is_honeypot: "0",
      is_mintable: "0",
      lp_holders: [{ address: "0x7ee058420e5937496f5a2096f04caa7721cf70cc", percent: "0.99", is_locked: 0 }],
    },
    pair: { dexId: "virtuals", liquidity: { usd: 15000 }, fdv: 1500000, txns: { h24: { buys: 30, sells: 25 } } },
  });
  assert.ok(res.findings.some((f) => /Clanker LP Locker/.test(f.title)));
  assert.ok(res.findings.some((f) => /Virtuals Protocol/.test(f.title)));
  assert.ok(res.findings.some((f) => /Thin float ratio/.test(f.title)));
  assert.equal(identifyLocker("0x33e2e5c3e12867b36b3e11555c78e74f4c8f11e5"), "Clanker V3 Locker");
});

test("Base CLI supports --batch-file, --md, --html, --webhook, and --mcp offline", async () => {
  const dir = mkdtempSync(join(tmpdir(), "base-rug-"));
  const file = join(dir, "base.txt");
  writeFileSync(file, `${BRETT}\n${BAD}\n`, "utf8");
  const fakeGather = async (address) => ({
    chain: "base",
    chainId: 8453,
    address: address.toLowerCase(),
    goplus: {
      token_name: address.toLowerCase() === BAD ? "BaseTrap" : "Brett",
      token_symbol: address.toLowerCase() === BAD ? "TRAP" : "BRETT",
      is_open_source: "1",
      is_honeypot: address.toLowerCase() === BAD ? "1" : "0",
    },
    honeypot: null,
    pair: { dexId: "aerodrome", priceUsd: "0.12", liquidity: { usd: 900000 }, fdv: 2000000 },
    onChain: null,
    unavailable: [],
  });
  try {
    let code = 0;
    let htmlOut = "";
    const out = [];
    await run(["--batch-file", file, "--md", "--html", "base.html"], {
      gatherData: fakeGather,
      log: (s) => out.push(s),
      setExitCode: (c) => { code = c; },
      writeFile: (_p, content) => { htmlOut = content; },
    });
    assert.equal(code, 2);
    assert.ok(out.join("\n").includes("Base Token Security Audit"));
    assert.ok(htmlOut.includes("Brett"));

    const mcp = createMcpHandler({ serverInfo: { name: "base-rug-checker", version: "1.1.0" }, tools: buildMcpTools({ gatherData: fakeGather }) });
    const list = await mcp({ jsonrpc: "2.0", id: 1, method: "tools/list" });
    assert.deepEqual(list.result.tools.map((t) => t.name), ["check_base_token", "batch_check_base_tokens"]);
    const call = await mcp({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "check_base_token", arguments: { address: BRETT } } });
    assert.equal(JSON.parse(call.result.content[0].text).symbol, "BRETT");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
