use soroban_sdk::{contracttype, Address};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum StreamStatus {
    Active,
    Cancelled,
    Completed,
}

#[contracttype]
#[derive(Clone, Debug)]
pub struct Stream {
    /// Address sending the funds
    pub sender: Address,
    /// Address receiving the funds
    pub recipient: Address,
    /// SEP-0041 token contract
    pub token: Address,
    /// Total amount deposited
    pub total_amount: i128,
    /// Amount already withdrawn by recipient
    pub withdrawn_amount: i128,
    /// Ledger number when stream starts
    pub start_ledger: u32,
    /// Ledger number when stream ends (fully vested)
    pub end_ledger: u32,
    /// Current stream status
    pub status: StreamStatus,
}
