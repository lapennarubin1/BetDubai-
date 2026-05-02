"use client";

import { motion } from "motion/react";
import { Bitcoin, Zap, Shield, Lock, ArrowRight, CheckCircle, TrendingUp, Globe, Clock } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SpotlightCard } from "@/components/ui/spotlight-card";

/* ─── data ──────────────────────────────────────────────────────── */

const coins = [
  { symbol: "BTC", name: "Bitcoin", emoji: "₿", color: "text-orange-400 bg-orange-500/10 border-orange-500/20", min: "$10", max: "$500K", time: "~10 min", fee: "0%" },
  { symbol: "ETH", name: "Ethereum", emoji: "Ξ", color: "text-blue-400 bg-blue-500/10 border-blue-500/20", min: "$5", max: "$200K", time: "~2 min", fee: "0%" },
  { symbol: "USDT", name: "Tether", emoji: "₮", color: "text-green-400 bg-green-500/10 border-green-500/20", min: "$1", max: "$1M", time: "~1 min", fee: "0%" },
  { symbol: "SOL", name: "Solana", emoji: "◎", color: "text-purple-400 bg-purple-500/10 border-purple-500/20", min: "$5", max: "$200K", time: "< 30s", fee: "0%" },
  { symbol: "BNB", name: "BNB Chain", emoji: "⬡", color: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20", min: "$5", max: "$100K", time: "< 1 min", fee: "0%" },
  { symbol: "XRP", name: "Ripple", emoji: "✕", color: "text-sky-400 bg-sky-500/10 border-sky-500/20", min: "$5", max: "$100K", time: "< 5s", fee: "0%" },
  { symbol: "USDC", name: "USD Coin", emoji: "$", color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20", min: "$1", max: "$1M", time: "< 1 min", fee: "0%" },
  { symbol: "LTC", name: "Litecoin", emoji: "Ł", color: "text-zinc-300 bg-zinc-500/10 border-zinc-500/20", min: "$5", max: "$100K", time: "~2 min", fee: "0%" },
  { symbol: "DOGE", name: "Dogecoin", emoji: "Ð", color: "text-amber-400 bg-amber-500/10 border-amber-500/20", min: "$1", max: "$50K", time: "~1 min", fee: "0%" },
  { symbol: "TRX", name: "TRON", emoji: "T", color: "text-red-400 bg-red-500/10 border-red-500/20", min: "$1", max: "$100K", time: "< 30s", fee: "0%" },
  { symbol: "MATIC", name: "Polygon", emoji: "⬡", color: "text-violet-400 bg-violet-500/10 border-violet-500/20", min: "$1", max: "$100K", time: "< 30s", fee: "0%" },
  { symbol: "ADA", name: "Cardano", emoji: "₳", color: "text-teal-400 bg-teal-500/10 border-teal-500/20", min: "$5", max: "$100K", time: "~1 min", fee: "0%" },
];

const steps = [
  { step: "01", title: "Select Your Coin", desc: "Choose from 12+ supported cryptocurrencies. All major coins supported with instant conversion.", icon: <Bitcoin className="w-6 h-6" /> },
  { step: "02", title: "Send to Your Wallet", desc: "Copy your unique deposit address or scan the QR code. Send from any wallet or exchange.", icon: <Globe className="w-6 h-6" /> },
  { step: "03", title: "Funds Confirmed", desc: "Once confirmed on-chain, your balance is credited instantly. Start betting within seconds.", icon: <CheckCircle className="w-6 h-6" /> },
];

const benefits = [
  { icon: <Zap className="w-6 h-6" />, title: "Lightning Fast", desc: "Deposits credited in under 30 seconds. Withdrawals processed before the next block." },
  { icon: <Shield className="w-6 h-6" />, title: "100% Fee-Free", desc: "We absorb all network fees on withdrawals over $50. You keep every cent of your winnings." },
  { icon: <Lock className="w-6 h-6" />, title: "Total Privacy", desc: "No bank involvement. No third-party payment processors. Your data stays yours." },
  { icon: <TrendingUp className="w-6 h-6" />, title: "Best Limits", desc: "Crypto players get 3x higher betting and withdrawal limits vs. fiat methods." },
  { icon: <Clock className="w-6 h-6" />, title: "24/7 Available", desc: "Crypto never sleeps. Deposit and withdraw any time — weekends, holidays, 3am." },
  { icon: <Globe className="w-6 h-6" />, title: "Global Access", desc: "Available in all 190+ countries we operate in. No banking restrictions." },
];

const stats = [
  { value: "$4.8B+", label: "Crypto Processed" },
  { value: "< 30s", label: "Avg. Deposit Time" },
  { value: "0%", label: "Withdrawal Fees" },
  { value: "12+", label: "Coins Supported" },
];

/* ─── component ─────────────────────────────────────────────────── */

export default function CryptoPage() {
  return (
    <main className="min-h-screen bg-[#050508] text-[#f5f0e8] overflow-x-hidden">
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="relative pt-24 pb-20 px-6 md:px-10 bg-gradient-to-b from-[#060d12] to-[#050508] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(14,165,233,0.07),transparent)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_80%_60%,rgba(201,168,76,0.06),transparent)] pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6">
              <Bitcoin className="w-10 h-10 text-orange-400" />
            </div>
            <p className="text-xs uppercase tracking-widest text-orange-400 mb-3 font-medium">Crypto Payments</p>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-4">
              Bet with{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Crypto
              </span>
            </h1>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto">
              The fastest, most private way to fund your account. Zero fees. Instant transactions. Full control.
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 + 0.2 }}
                className="text-center py-4 px-3 rounded-2xl bg-zinc-900/60 border border-white/8"
              >
                <p className="text-2xl font-black bg-gradient-to-b from-amber-300 to-amber-500 bg-clip-text text-transparent">
                  {s.value}
                </p>
                <p className="text-xs text-zinc-500 mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-widest text-amber-500 mb-3 font-medium">Simple Process</p>
          <h2 className="text-4xl font-bold text-white mb-3">
            How to{" "}
            <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
              Deposit
            </span>
          </h2>
          <p className="text-zinc-400">3 steps. Under 2 minutes total.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[calc(50%+40px)] right-0 h-px bg-gradient-to-r from-amber-500/30 to-transparent z-0" />
              )}
              <SpotlightCard className="p-6 relative z-10" spotlightColor="rgba(201,168,76,0.08)">
                <div className="flex items-start gap-4">
                  <div className="relative shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                      {step.icon}
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-amber-500 text-black text-[10px] font-black flex items-center justify-center">
                      {step.step.slice(1)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── COINS ─────────────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-16 bg-gradient-to-b from-transparent via-[#0a0510]/40 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-widest text-amber-500 mb-3 font-medium">Supported Currencies</p>
            <h2 className="text-4xl font-bold text-white mb-3">
              12+ Cryptocurrencies
            </h2>
            <p className="text-zinc-400">All major coins. More added regularly.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3">
            {coins.map((coin, i) => (
              <motion.div
                key={coin.symbol}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                <SpotlightCard className="cursor-pointer" spotlightColor="rgba(201,168,76,0.08)">
                  <div className="p-4 flex flex-col items-center gap-3 text-center">
                    <div className={`w-12 h-12 rounded-full border flex items-center justify-center text-xl font-black ${coin.color}`}>
                      {coin.emoji}
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">{coin.symbol}</p>
                      <p className="text-[11px] text-zinc-500">{coin.name}</p>
                    </div>
                    <div className="w-full space-y-1">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-zinc-600">Min</span>
                        <span className="text-zinc-400">{coin.min}</span>
                      </div>
                      <div className="flex justify-between text-[10px]">
                        <span className="text-zinc-600">Time</span>
                        <span className="text-green-400 font-medium">{coin.time}</span>
                      </div>
                      <div className="flex justify-between text-[10px]">
                        <span className="text-zinc-600">Fee</span>
                        <span className="text-amber-400 font-bold">{coin.fee}</span>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ──────────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-3">
            Why{" "}
            <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
              Crypto?
            </span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
            >
              <SpotlightCard className="p-6" spotlightColor="rgba(251,146,60,0.08)">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
                    {b.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">{b.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-20 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-[#0d1a20] via-[#080f14] to-[#050508] border border-orange-500/15 p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(251,146,60,0.08),transparent)] pointer-events-none" />
          <div className="relative">
            <Bitcoin className="w-12 h-12 text-orange-400 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Start Betting with{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Crypto Today
              </span>
            </h2>
            <p className="text-zinc-400 max-w-lg mx-auto mb-8">
              Deposit in seconds. Get a 20% crypto deposit bonus on your first transaction.
              No wagering requirements for VIP members.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-black font-bold hover:from-orange-400 hover:to-amber-400 transition-all shadow-xl shadow-orange-500/25 hover:scale-105 min-h-[56px]">
                <Bitcoin className="w-5 h-5" />
                Deposit Crypto Now
              </button>
              <button className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full border border-white/15 bg-white/5 text-white font-semibold hover:bg-white/10 transition-all min-h-[56px]">
                View Supported Coins <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
