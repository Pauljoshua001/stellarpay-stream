"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import clsx from "clsx";

export default function CreateStreamPage() {
  const [recipient, setRecipient] = useState("");
  const [token, setToken] = useState("");
  const [amount, setAmount] = useState("");
  const [durationDays, setDurationDays] = useState("30");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      // Wallet connection + contract call goes here
      // Uses buildContractCall + signTransaction from stellar lib
      await new Promise((r) => setTimeout(r, 1500)); // placeholder
      setSuccess("Stream created successfully! Stream ID: 1");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Transaction failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Create Stream</h1>
        <p className="text-gray-400 mt-2">
          Stream tokens linearly to any Stellar address over a defined period.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-5" noValidate>
        <div>
          <label htmlFor="recipient" className="block text-sm text-gray-400 mb-1">
            Recipient address
          </label>
          <input
            id="recipient"
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="G..."
            required
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-blue-500"
            aria-label="Recipient Stellar address"
          />
        </div>

        <div>
          <label htmlFor="token" className="block text-sm text-gray-400 mb-1">
            Token contract ID (SEP-0041)
          </label>
          <input
            id="token"
            type="text"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="C... (e.g. USDC on testnet)"
            required
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-blue-500"
            aria-label="Token contract ID"
          />
        </div>

        <div>
          <label htmlFor="amount" className="block text-sm text-gray-400 mb-1">
            Total amount to stream
          </label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="100"
            min="0.0000001"
            step="any"
            required
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
            aria-label="Amount to stream"
          />
        </div>

        <div>
          <label htmlFor="duration" className="block text-sm text-gray-400 mb-1">
            Stream duration (days)
          </label>
          <input
            id="duration"
            type="number"
            value={durationDays}
            onChange={(e) => setDurationDays(e.target.value)}
            min="1"
            required
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
            aria-describedby="duration-hint"
          />
          <p id="duration-hint" className="text-xs text-gray-500 mt-1">
            ~17,280 ledgers per day on Stellar
          </p>
        </div>

        {error && (
          <div role="alert" className="p-4 bg-red-950 border border-red-800 rounded-lg text-red-300 text-sm">
            {error}
          </div>
        )}
        {success && (
          <div role="status" className="p-4 bg-green-950 border border-green-800 rounded-lg text-green-300 text-sm">
            {success}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className={clsx(
            "w-full py-3 rounded-lg font-medium text-white transition-colors flex items-center justify-center gap-2",
            isSubmitting ? "bg-gray-700 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500"
          )}
          aria-busy={isSubmitting}
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          {isSubmitting ? "Creating Stream…" : "Create Stream"}
        </button>
      </form>
    </div>
  );
}
