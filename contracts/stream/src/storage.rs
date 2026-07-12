use soroban_sdk::{Env, symbol_short};
use crate::types::Stream;

const TTL: u32 = 30 * 24 * 60 * 12;

pub fn get_stream(env: &Env, stream_id: u64) -> Option<Stream> {
    env.storage().persistent().get(&(symbol_short!("STREAM"), stream_id))
}

pub fn set_stream(env: &Env, stream_id: u64, stream: &Stream) {
    let key = (symbol_short!("STREAM"), stream_id);
    env.storage().persistent().set(&key, stream);
    env.storage().persistent().extend_ttl(&key, TTL, TTL);
}

pub fn get_counter(env: &Env) -> u64 {
    env.storage().instance().get(&symbol_short!("CTR")).unwrap_or(0u64)
}

pub fn increment_counter(env: &Env) -> u64 {
    let next = get_counter(env) + 1;
    env.storage().instance().set(&symbol_short!("CTR"), &next);
    env.storage().instance().extend_ttl(TTL, TTL);
    next
}
