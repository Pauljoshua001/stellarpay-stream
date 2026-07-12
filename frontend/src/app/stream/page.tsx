"use client";

import { useState } from "react";
import { Search, Loader2, Play, StopCircle } from "lucide-react";
import clsx from "clsx";

interface StreamDisplay {
  id: string;
  sender: string;
  recipient: string;
  total: string;
  withdrawn: string;
  withdrawable: string;
  status: string;
  progress: number;
}

export default function StreamsPage() {
  const [searchId, setSearchId] = useState("");
  const [stream, setStream] = useState<StreamDisplay | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId) return;
    setIsLoading(true);
    setError(null);

    try {
      // Contract query goes here
      await new Promise((r) => setTimeout(r, 800));
      // Mock result for UI demonstration
      setStream({
        id: searchId,
        sender: "GABC...1234",
        recipient: "GXYZ...5678",
        total: "1,000 USDC",
        withdrawn: "250 USDC",
        withdrawable: "150 USDC",
        status: "Active",
        progress: 40,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Stream not found");
    } finally {
      setIsLoading(false);
    }
  };

  const statusColor: Record<string, string> = {
    Active: "text-green-400 bg-green-900/30 border-green-700",
    Cancelled: "text-red-400 bg-red-900/30 border-red-700",
    Completed: "text-blue-400 bg-blue-900/30 border-blue-700",
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold">View Stream</h1>
        <p className="text-gray-400 mt-2">Look up any stream by its ID.</p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="card">
        <label htmlFor="stream-id" className="block text-sm text-gray-400 mb-2">
          Stream ID
        </label>
        <div className="flex gap-3">
          <input
            id="stream-id"
            type="number"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="e.g. 1"
            min="1"
            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
            aria-label="Stream ID to look up"
          />
          <button
            type="submit"
            disabled={isLoading || !searchId}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-lg text-sm flex items-center gap-2 transition-colors"
          >
            {isLoading
              ? <Loader2 className="w-4 h-4 animate-spin" />
              : <Search className="w-4 h-4" />}
            Look up
          </button>
        </div>
      </form>

      {error && (
        <div role="alert" className="p-4 bg-gray-900 border border-gray-700 rounded-lg text-gray-400 text-sm">
          {error}
        </div>
      )}

      {/* Stream detail */}
      {stream && (
        <div className="card space-y-6" aria-live="polite">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">Stream #{stream.id}</h2>
            <span className={clsx("px-3 py-1 rounded-full border text-xs font-semibold", statusColor[stream.status])}>
              {stream.status}
            </span>
          </div>

          {/* Progress bar */}
          <div>
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Progress</span>
              <span>{stream.progress}%</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all"
                style={{ width: `${stream.progress}%` }}
                role="progressbar"
                aria-valuenow={stream.progress}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            {[
              { label: "Sender", value: stream.sender },
              { label: "Recipient", value: stream.recipient },
              { label: "Total Amount", value: stream.total },
              { label: "Withdrawn", value: stream.withdrawn },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-800 rounded-lg p-3">
                <div className="text-gray-500 text-xs mb-1">{label}</div>
                <div className="font-mono text-xs truncate">{value}</div>
              </div>
            ))}
          </div>

          {/* Withdrawable */}
          <div className="bg-blue-900/20 border border-blue-800 rounded-lg p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-blue-400 mb-1">Available to withdraw</div>
              <div className="text-xl font-bold text-white">{stream.withdrawable}</div>
            </div>
            <button
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors"
              aria-label="Withdraw vested tokens"
            >
              <Play className="w-4 h-4" />
              Withdraw
            </button>
          </div>

          {/* Cancel */}
          {stream.status === "Active" && (
            <button
              className="w-full flex items-center justify-center gap-2 py-2.5 border border-red-800 text-red-400 hover:bg-red-950 rounded-lg text-sm transition-colors"
              aria-label="Cancel this stream"
            >
              <StopCircle className="w-4 h-4" />
              Cancel Stream
            </button>
          )}
        </div>
      )}
    </div>
  );
}
