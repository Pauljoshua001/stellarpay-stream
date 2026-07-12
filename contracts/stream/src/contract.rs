//! Stream contract — core logic

#![allow(deprecated)]

use soroban_sdk::{contract, contractimpl, token, Address, Env};
use crate::{errors::StreamError, storage, types::{Stream, StreamStatus}};

#[contract]
pub struct StreamContract;

#[contractimpl]
impl StreamContract {
    /// Create a new payment stream.
    /// Sender deposits total_amount; recipient can withdraw linearly over time.
    pub fn create_stream(
        env: Env,
        sender: Address,
        recipient: Address,
        token: Address,
        total_amount: i128,
        start_ledger: u32,
        end_ledger: u32,
    ) -> Result<u64, StreamError> {
        sender.require_auth();

        if total_amount <= 0 { return Err(StreamError::InvalidAmount); }
        if end_ledger <= start_ledger { return Err(StreamError::InvalidLedger); }
        if end_ledger <= env.ledger().sequence() { return Err(StreamError::InvalidLedger); }

        // Transfer funds into contract
        token::TokenClient::new(&env, &token)
            .transfer(&sender, &env.current_contract_address(), &total_amount);

        let id = storage::increment_counter(&env);
        storage::set_stream(&env, id, &Stream {
            sender,
            recipient,
            token,
            total_amount,
            withdrawn_amount: 0,
            start_ledger,
            end_ledger,
            status: StreamStatus::Active,
        });
        Ok(id)
    }

    /// Withdraw vested tokens. Anyone can call but funds go to recipient.
    pub fn withdraw(env: Env, stream_id: u64) -> Result<i128, StreamError> {
        let mut stream = storage::get_stream(&env, stream_id)
            .ok_or(StreamError::NotFound)?;

        if stream.status != StreamStatus::Active {
            return Err(StreamError::InvalidStatus);
        }

        let vested = Self::vested_amount(&env, &stream);
        let withdrawable = vested
            .checked_sub(stream.withdrawn_amount)
            .ok_or(StreamError::InvalidAmount)?;

        if withdrawable <= 0 { return Err(StreamError::NothingToWithdraw); }

        stream.withdrawn_amount = stream.withdrawn_amount
            .checked_add(withdrawable)
            .ok_or(StreamError::InvalidAmount)?;

        // Mark complete if fully withdrawn
        if stream.withdrawn_amount >= stream.total_amount {
            stream.status = StreamStatus::Completed;
        }

        storage::set_stream(&env, stream_id, &stream);

        token::TokenClient::new(&env, &stream.token)
            .transfer(&env.current_contract_address(), &stream.recipient, &withdrawable);

        Ok(withdrawable)
    }

    /// Sender cancels the stream. Recipient gets vested portion, sender gets the rest.
    pub fn cancel(env: Env, sender: Address, stream_id: u64) -> Result<(), StreamError> {
        sender.require_auth();

        let mut stream = storage::get_stream(&env, stream_id)
            .ok_or(StreamError::NotFound)?;

        if sender != stream.sender { return Err(StreamError::Unauthorized); }
        if stream.status != StreamStatus::Active { return Err(StreamError::InvalidStatus); }

        let vested = Self::vested_amount(&env, &stream);
        let recipient_amount = vested
            .checked_sub(stream.withdrawn_amount)
            .unwrap_or(0);
        let sender_refund = stream.total_amount
            .checked_sub(vested)
            .unwrap_or(0);

        stream.status = StreamStatus::Cancelled;
        storage::set_stream(&env, stream_id, &stream);

        let token_client = token::TokenClient::new(&env, &stream.token);
        if recipient_amount > 0 {
            token_client.transfer(
                &env.current_contract_address(),
                &stream.recipient,
                &recipient_amount,
            );
        }
        if sender_refund > 0 {
            token_client.transfer(
                &env.current_contract_address(),
                &stream.sender,
                &sender_refund,
            );
        }
        Ok(())
    }

    /// Read-only: how much has vested so far
    pub fn get_vested(env: Env, stream_id: u64) -> Result<i128, StreamError> {
        let stream = storage::get_stream(&env, stream_id)
            .ok_or(StreamError::NotFound)?;
        Ok(Self::vested_amount(&env, &stream))
    }

    /// Read-only: full stream details
    pub fn get_stream(env: Env, stream_id: u64) -> Result<Stream, StreamError> {
        storage::get_stream(&env, stream_id).ok_or(StreamError::NotFound)
    }

    /// Read-only: withdrawable amount right now
    pub fn get_withdrawable(env: Env, stream_id: u64) -> Result<i128, StreamError> {
        let stream = storage::get_stream(&env, stream_id)
            .ok_or(StreamError::NotFound)?;
        let vested = Self::vested_amount(&env, &stream);
        Ok(vested.saturating_sub(stream.withdrawn_amount))
    }

    // ── Internal ─────────────────────────────────────────────────────────────

    fn vested_amount(env: &Env, stream: &Stream) -> i128 {
        let current = env.ledger().sequence();
        if current <= stream.start_ledger { return 0; }
        if current >= stream.end_ledger { return stream.total_amount; }

        let elapsed = (current - stream.start_ledger) as i128;
        let duration = (stream.end_ledger - stream.start_ledger) as i128;
        stream.total_amount * elapsed / duration
    }
}
