# StellarPay Stream

## Deployed Contract (Stellar Testnet)

| Contract | ID |
|---|---|
| Stream | `CBHH7IEOEC6KDWX77UZPK7PTCTJNQ6BPMJBGX4HSBPL766FTW3XQXAU6` |

🔍 [View on Stellar Expert](https://stellar.expert/explorer/testnet/contract/CBHH7IEOEC6KDWX77UZPK7PTCTJNQ6BPMJBGX4HSBPL766FTW3XQXAU6)

Real-time, per-ledger token streaming on Stellar — powered by Soroban smart contracts.

Instead of lump-sum payments, stream tokens continuously to any Stellar address over a defined time window. Recipients withdraw their vested portion at any moment. Senders can cancel and reclaim unvested funds.

---

## Use Cases

- **Contributor salaries** — stream monthly pay continuously instead of one payment
- **Grant disbursement** — release grant funds linearly over a project timeline
- **Vesting schedules** — token vesting for teams and investors
- **Subscription payments** — pay for services as they are delivered

---

## Architecture

```
stellarpay-stream/
├── contracts/
│   └── stream/          # Soroban streaming payments contract (Rust)
│       └── src/
│           ├── contract.rs  # Core logic: create, withdraw, cancel
│           ├── types.rs     # Stream struct, StreamStatus enum
│           ├── errors.rs    # StreamError codes
│           └── storage.rs   # Persistent storage helpers + TTL
├── frontend/            # Next.js 15 + TypeScript dApp
│   └── src/app/
│       ├── page.tsx         # Landing page
│       └── stream/
│           ├── page.tsx     # Stream lookup + withdraw UI
│           └── create/      # Create stream form
└── scripts/
    └── deploy.sh        # Build + deploy to Stellar Testnet
```

---

## Smart Contract

| Function | Who Calls | Description |
|---|---|---|
| `create_stream` | Sender | Deposits tokens, sets recipient + duration |
| `withdraw` | Anyone | Releases vested tokens to recipient |
| `cancel` | Sender | Splits remaining funds, ends stream |
| `get_stream` | Anyone | Returns full stream record |
| `get_vested` | Anyone | Returns vested amount at current ledger |
| `get_withdrawable` | Anyone | Returns amount available to withdraw now |

### Vesting formula
```
vested = total_amount × (current_ledger - start_ledger) / (end_ledger - start_ledger)
```
Linear, per-ledger, computed entirely on-chain.

---

## Getting Started

### Prerequisites
```bash
# Rust + WASM target
rustup target add wasm32v1-none

# Stellar CLI
cargo install --locked stellar-cli
```

### Build
```bash
stellar contract build
```

### Deploy to Testnet
```bash
stellar keys generate deployer --network testnet
stellar keys fund deployer --network testnet
DEPLOYER_KEY=deployer ./scripts/deploy.sh
```

### Run Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## Open Issues for Contributors

1. Add multi-token support validation tests
2. Build stream dashboard listing all streams by wallet
3. Add cliff period — tokens only start vesting after a cliff ledger
4. Add stream pause/resume functionality
5. Write TypeScript SDK wrapper for contract calls
6. Add event emission for all state changes
7. Build a stream simulator UI showing real-time vesting
8. Add support for streaming to a contract address (not just wallets)
9. Write integration tests using Soroban testutils
10. Add stream NFT — mint a transferable receipt for each stream

---

## Contributing

This project is part of the Stellar Wave Program on Drips.
Pick an open issue, apply on [drips.network/wave](https://drips.network/wave), and submit a PR.

---

## License

Apache 2.0
