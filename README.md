# BridgeSplit

**Track:** Payments & Remittances — Build Your Bridge Hackathon (Stellar / Rise In)
**Team:** denz.ai (solo, APAC)

## Problem
Indonesia is one of the world's largest remittance-receiving countries. When money
arrives home, family needs, savings and debt repayment compete for the same
transfer — and the savings/debt part is usually what gets spent first.

## Solution
BridgeSplit splits one remittance into three destinations — **family needs,
savings, debt repayment** — inside a **single atomic Stellar transaction** with
three payment operations. All three allocations land together, or none do. The
sender sets the percentages once (default 60/25/15); the family receives a
transparent, on-chain record of exactly how the money was divided.

## Stellar tools used
- Stellar testnet + Horizon (`horizon-testnet.stellar.org`)
- `@stellar/stellar-sdk` — multi-operation `TransactionBuilder`, payment operations, memo
- Friendbot for demo account funding
- Mainnet path: same transaction shape with the USDC asset and Freighter signing

## Run the demo
```bash
npm install
node demo.mjs
```
This funds four testnet accounts, submits a real 100 XLM split
(60 needs / 25 savings / 15 debt) as one transaction, and prints the
stellar.expert explorer link.

Open `index.html` for the split preview UI.

## Roadmap
- Freighter wallet signing + USDC on mainnet
- Saved split presets per family member
- SEP-24 anchor cash-out so the needs portion lands as rupiah

## Testnet proof (10 Dec 2026)
Atomic split transaction submitted on Stellar testnet:
- Tx hash: `6bb84d839b41e440b48bfe9f2522242e9a9b8eaae6e03b5e15cc7ce6fe7df608`
- Explorer: https://stellar.expert/explorer/testnet/tx/6bb84d839b41e440b48bfe9f2522242e9a9b8eaae6e03b5e15cc7ce6fe7df608
- Split: 100 XLM -> 60 needs / 25 savings / 15 debt, one transaction, three payment operations
