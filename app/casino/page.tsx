"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Play, Users, Star, ArrowRight, Search, Flame, Sparkles } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/utils";

/* ─── data ──────────────────────────────────────────────────────── */

const categories = [
  { id: "all", label: "All Games", icon: "🎰" },
  { id: "slots", label: "Slots", icon: "🍒" },
  { id: "live", label: "Live Casino", icon: "📹" },
  { id: "table", label: "Table Games", icon: "🃏" },
  { id: "jackpot", label: "Jackpots", icon: "💰" },
  { id: "crash", label: "Crash Games", icon: "🚀" },
  { id: "poker", label: "Poker", icon: "♠️" },
  { id: "bingo", label: "Bingo", icon: "🎡" },
];

const games = [
  { id: 1, name: "Gates of Olympus", provider: "Pragmatic Play", tag: "HOT", tagCls: "text-orange-400 bg-orange-500/10 border-orange-500/30", image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&q=80", rtp: "96.5%", category: "slots", players: "3,241", rating: 4.9 },
  { id: 2, name: "Lightning Roulette", provider: "Evolution Gaming", tag: "LIVE", tagCls: "text-red-400 bg-red-500/10 border-red-500/30", image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80", rtp: "97.3%", category: "live", players: "1,876", rating: 4.8 },
  { id: 3, name: "Blackjack VIP", provider: "Evolution Gaming", tag: "VIP", tagCls: "text-amber-400 bg-amber-500/10 border-amber-500/30", image: "https://images.unsplash.com/photo-1605870445919-838d190e8e1b?w=400&q=80", rtp: "99.5%", category: "table", players: "892", rating: 5.0 },
  { id: 4, name: "Crazy Time", provider: "Evolution Gaming", tag: "NEW", tagCls: "text-green-400 bg-green-500/10 border-green-500/30", image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&q=80", rtp: "96.1%", category: "live", players: "5,112", rating: 4.7 },
  { id: 5, name: "Sweet Bonanza", provider: "Pragmatic Play", tag: "HOT", tagCls: "text-orange-400 bg-orange-500/10 border-orange-500/30", image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&q=80", rtp: "96.5%", category: "slots", players: "2,789", rating: 4.8 },
  { id: 6, name: "Baccarat Squeeze", provider: "Evolution Gaming", tag: "LIVE", tagCls: "text-red-400 bg-red-500/10 border-red-500/30", image: "https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=400&q=80", rtp: "98.9%", category: "table", players: "654", rating: 4.9 },
  { id: 7, name: "Mega Moolah", provider: "Microgaming", tag: "JACKPOT", tagCls: "text-yellow-400 bg-yellow-500/10 border-yellow-500/30", image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&q=80", rtp: "88.1%", category: "jackpot", players: "4,301", rating: 4.6 },
  { id: 8, name: "Book of Dead", provider: "Play'n GO", tag: "CLASSIC", tagCls: "text-purple-400 bg-purple-500/10 border-purple-500/30", image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&q=80", rtp: "96.2%", category: "slots", players: "1,445", rating: 4.7 },
  { id: 9, name: "Aviator", provider: "Spribe", tag: "TRENDING", tagCls: "text-blue-400 bg-blue-500/10 border-blue-500/30", image: "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=400&q=80", rtp: "97.0%", category: "crash", players: "7,890", rating: 4.9 },
  { id: 10, name: "Texas Hold'em VIP", provider: "Evolution Gaming", tag: "VIP", tagCls: "text-amber-400 bg-amber-500/10 border-amber-500/30", image: "https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=400&q=80", rtp: "97.9%", category: "poker", players: "321", rating: 4.8 },
  { id: 11, name: "Starburst XXXtreme", provider: "NetEnt", tag: "HOT", tagCls: "text-orange-400 bg-orange-500/10 border-orange-500/30", image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&q=80", rtp: "96.3%", category: "slots", players: "998", rating: 4.5 },
  { id: 12, name: "Dream Catcher", provider: "Evolution Gaming", tag: "LIVE", tagCls: "text-red-400 bg-red-500/10 border-red-500/30", image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80", rtp: "96.6%", category: "live", players: "2,567", rating: 4.7 },
  { id: 13, name: "European Roulette", provider: "NetEnt", tag: "CLASSIC", tagCls: "text-purple-400 bg-purple-500/10 border-purple-500/30", image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80", rtp: "97.3%", category: "table", players: "1,123", rating: 4.8 },
  { id: 14, name: "Gonzo's Quest", provider: "NetEnt", tag: "CLASSIC", tagCls: "text-purple-400 bg-purple-500/10 border-purple-500/30", image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&q=80", rtp: "95.9%", category: "slots", players: "876", rating: 4.6 },
  { id: 15, name: "Mega Ball", provider: "Evolution Gaming", tag: "NEW", tagCls: "text-green-400 bg-green-500/10 border-green-500/30", image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&q=80", rtp: "96.0%", category: "live", players: "1,654", rating: 4.8 },
  { id: 16, name: "Age of Gods Jackpot", provider: "Playtech", tag: "JACKPOT", tagCls: "text-yellow-400 bg-yellow-500/10 border-yellow-500/30", image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&q=80", rtp: "94.0%", category: "jackpot", players: "2,890", rating: 4.5 },
];

const jackpots = [
  { name: "Mega Moolah", amount: "$18,432,109", provider: "Microgaming" },
  { name: "Age of Gods", amount: "$9,217,435", provider: "Playtech" },
  { name: "Hall of Gods", amount: "$7,654,200", provider: "NetEnt" },
  { name: "Divine Fortune", amount: "$3,219,876", provider: "NetEnt" },
];

/* ─── component ─────────────────────────────────────────────────── */

export default function CasinoPage() {
  const [activeCat, setActiveCat] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = games.filter((g) => {
    const catOk = activeCat === "all" || g.category === activeCat;
    const searchOk = !search || g.name.toLowerCase().includes(search.toLowerCase()) || g.provider.toLowerCase().includes(search.toLowerCase());
    return catOk && searchOk;
  });

  return (
    <main className="min-h-screen bg-[#050508] text-[#f5f0e8] overflow-x-hidden">
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="relative pt-24 pb-16 px-6 md:px-10 bg-gradient-to-b from-[#12060e] to-[#050508] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(139,92,246,0.1),transparent)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_80%_50%,rgba(201,168,76,0.06),transparent)] pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <p className="text-xs uppercase tracking-widest text-purple-400 mb-3 font-medium">
              🎰 Premium Casino
            </p>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-4">
              Play{" "}
              <span className="bg-gradient-to-r from-purple-400 to-amber-400 bg-clip-text text-transparent">
                Premium
              </span>
            </h1>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto">
              {games.length}+ exclusive games. Live tables, jackpots, slots — all provably fair.
            </p>
          </motion.div>

          {/* Jackpot ticker */}
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none mb-6 justify-center flex-wrap">
            {jackpots.map((j) => (
              <div
                key={j.name}
                className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-yellow-950/50 to-amber-950/30 border border-yellow-500/20 shrink-0"
              >
                <span className="text-xl">💰</span>
                <div>
                  <p className="text-xs text-zinc-500">{j.name}</p>
                  <p className="text-lg font-black text-yellow-400 tabular-nums">{j.amount}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search games, providers..."
              className="w-full bg-zinc-900/80 border border-white/10 rounded-2xl pl-11 pr-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/40 transition-colors"
            />
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ────────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-6 max-w-7xl mx-auto">
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 min-h-[44px] border",
                activeCat === cat.id
                  ? "bg-purple-500/20 border-purple-500/40 text-purple-300"
                  : "bg-zinc-900/60 border-white/8 text-zinc-400 hover:border-white/20 hover:text-white"
              )}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* ── GAMES GRID ────────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-orange-400" />
            <span className="text-sm text-zinc-400">{filtered.length} games</span>
          </div>
          <button className="flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 transition-colors">
            <Sparkles className="w-3.5 h-3.5" />
            New Games
          </button>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-zinc-600">
            <p className="text-5xl mb-4">🎰</p>
            <p className="text-lg">No games found</p>
            <p className="text-sm mt-1">Try a different search or category</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map((game, i) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
              >
                <SpotlightCard className="group cursor-pointer" spotlightColor="rgba(139,92,246,0.1)">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-t-2xl">
                    <Image
                      src={game.image} alt={game.name} fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 50vw, 20vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <span className={cn("absolute top-2 left-2 text-[10px] font-bold uppercase px-2 py-0.5 rounded-md border", game.tagCls)}>
                      {game.tag}
                    </span>
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-white font-semibold text-sm leading-tight">{game.name}</p>
                      <p className="text-zinc-400 text-[11px]">{game.provider}</p>
                    </div>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-sm">
                      <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center shadow-xl">
                        <Play className="w-5 h-5 text-black fill-black ml-0.5" />
                      </div>
                      <span className="text-white text-xs font-semibold">Play Now</span>
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1 text-[11px] text-zinc-500">
                        <Users className="w-3 h-3" />
                        {game.players}
                      </div>
                      <div className="flex items-center gap-0.5">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <span className="text-[11px] text-amber-400 font-medium">{game.rating}</span>
                      </div>
                    </div>
                    <span className="text-[11px] text-zinc-600">RTP {game.rtp}</span>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <button className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/15 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-all">
            Load More Games <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ── LIVE CASINO HIGHLIGHT ─────────────────────────────────── */}
      <section className="px-6 md:px-10 py-16 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-r from-[#1a0f3d] via-[#0d0820] to-[#1a0f3d] border border-purple-500/15 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="flex items-center gap-1.5 text-xs font-bold text-red-400 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
              Live Tables Open Now
            </span>
            <h3 className="text-3xl md:text-4xl font-black text-white mb-2">
              Real Dealers.{" "}
              <span className="bg-gradient-to-r from-purple-300 to-amber-400 bg-clip-text text-transparent">
                Real Stakes.
              </span>
            </h3>
            <p className="text-zinc-400">Play with live dealers 24/7. HD streaming, instant chat, real-time betting.</p>
          </div>
          <button
            onClick={() => setActiveCat("live")}
            className="shrink-0 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-purple-700 text-white font-bold hover:from-purple-400 hover:to-purple-600 transition-all shadow-xl shadow-purple-500/30 hover:scale-105 min-h-[56px]"
          >
            <Play className="w-5 h-5 fill-white" />
            Open Live Casino
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
