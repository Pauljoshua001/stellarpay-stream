use soroban_sdk::contracterror;

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum StreamError {
    NotFound = 1,
    Unauthorized = 2,
    InvalidStatus = 3,
    InvalidAmount = 4,
    InvalidLedger = 5,
    NothingToWithdraw = 6,
    AlreadyExists = 7,
}
