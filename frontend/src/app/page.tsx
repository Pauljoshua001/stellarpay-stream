import Link from "next/link";

const features = [
  { icon: "◈", title: "Create Streams", desc: "Lock tokens and stream them linearly to any Stellar address over time." },
  { icon: "⚡", title: "Withdraw Anytime", desc: "Recipients withdraw their vested portion at any moment — no waiting for the stream to end." },
  { icon: "🔒", title: "Cancel & Reclaim", desc: "Senders can cancel active streams and reclaim the unvested portion instantly." },
  { icon: "🔎", title: "Fully On-chain", desc: "Every stream is stored and verified on Stellar via Soroban. Transparent and auditable." },
];

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="text-center space-y-6 pt-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-900/30 border border-blue-700 rounded-full text-blue-300 text-sm">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          Live on Stellar Testnet
        </div>
        <h1 className="text-5xl font-bold tracking-tight">
          Stream Payments
          <span className="text-blue-400"> on Stellar</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Real-time, per-ledger token vesting and streaming powered by Soroban smart contracts.
          Send salaries, grants, and rewards as continuous flows — not lump sums.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/stream/create"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors"
            aria-label="Create a new payment stream"
          >
            Create Stream
          </Link>
          <Link
            href="/stream"
            className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
            aria-label="View existing streams"
          >
            View Streams
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map(({ icon, title, desc }) => (
          <div key={title} className="card flex gap-4">
            <div className="text-2xl">{icon}</div>
            <div>
              <h3 className="font-semibold mb-1">{title}</h3>
              <p className="text-gray-400 text-sm">{desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* How it works */}
      <section className="card">
        <h2 className="text-xl font-semibold mb-6">How it works</h2>
        <ol className="space-y-4">
          {[
            { step: "1", text: "Sender deposits tokens into the Soroban stream contract, setting a recipient, start ledger, and end ledger." },
            { step: "2", text: "Tokens vest linearly over the defined period. The recipient can withdraw their vested share at any time." },
            { step: "3", text: "If the sender cancels, the recipient receives the vested portion and the sender reclaims the rest." },
            { step: "4", text: "Once fully withdrawn or the stream completes, the contract marks it as done." },
          ].map(({ step, text }) => (
            <li key={step} className="flex gap-4 items-start">
              <span className="w-8 h-8 rounded-full bg-blue-900/50 border border-blue-700 text-blue-300 flex items-center justify-center text-sm font-bold shrink-0">
                {step}
              </span>
              <p className="text-gray-300 text-sm pt-1">{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
