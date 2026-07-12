#!/usr/bin/env bash
# Deploy StellarPay Stream contract to Stellar Testnet
set -euo pipefail

DEPLOYER_KEY="${DEPLOYER_KEY:-default}"

echo "▶ Building contracts..."
stellar contract build

echo "▶ Deploying Stream contract..."
STREAM_ID=$(stellar contract deploy \
    --wasm target/wasm32v1-none/release/stream.wasm \
    --source "$DEPLOYER_KEY" \
    --network testnet)

echo "✅ Stream contract deployed: $STREAM_ID"

# Generate TypeScript bindings
mkdir -p frontend/src/contracts
stellar contract bindings typescript \
    --wasm target/wasm32v1-none/release/stream.wasm \
    --contract-id "$STREAM_ID" \
    --output-dir frontend/src/contracts/stream \
    --network testnet

# Write frontend env
cat > frontend/.env.local <<EOF
NEXT_PUBLIC_STREAM_CONTRACT_ID=$STREAM_ID
NEXT_PUBLIC_NETWORK=testnet
NEXT_PUBLIC_RPC_URL=https://soroban-testnet.stellar.org
NEXT_PUBLIC_NETWORK_PASSPHRASE="Test SDF Network ; September 2015"
EOF

echo "✅ Done. Contract ID: $STREAM_ID"
