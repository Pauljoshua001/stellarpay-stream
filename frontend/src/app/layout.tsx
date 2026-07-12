import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StellarPay Stream",
  description: "Real-time token streaming on Stellar. Create, manage, and withdraw payment streams powered by Soroban.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-gray-950 text-gray-50 min-h-screen">
        <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur sticky top-0 z-50">
          <div className="container mx-auto px-4 max-w-5xl flex items-center justify-between h-16">
            <div className="font-bold text-lg flex items-center gap-2">
              <span className="text-blue-400">◈</span>
              <span>StellarPay Stream</span>
            </div>
            <span className="text-xs text-gray-500 bg-gray-800 px-3 py-1 rounded-full">
              Stellar Testnet
            </span>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8 max-w-5xl">{children}</main>
      </body>
    </html>
  );
}
