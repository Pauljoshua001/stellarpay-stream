//! StellarPay Stream — Soroban Streaming Payments Contract
//!
//! Enables per-second token streaming between two parties on Stellar.
//! A sender creates a stream with a total amount and duration.
//! The recipient can withdraw the vested portion at any time.
//! The sender can cancel the stream and reclaim the unvested portion.

#![no_std]

mod contract;
mod errors;
mod types;
mod storage;

pub use contract::StreamContract;
pub use errors::StreamError;
pub use types::{Stream, StreamStatus};

#[cfg(any(test, feature = "testutils"))]
pub use contract::StreamContractClient;
