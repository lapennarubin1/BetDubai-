"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  Crown,
  Bitcoin,
  Dices,
  Trophy,
  HeadphonesIcon,
  Zap,
  ChevronRight,
  Star,
  Shield,
  ArrowRight,
  Play,
  TrendingUp,
  Users,
} from "lucide-react";
import { BeamsBackground } from "@/components/ui/beams-background";
import { BentoGrid } from "@/components/ui/bento-grid";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { cn } from "@/lib/utils";

/* ─── data ──────────────────────────────────────────────────────── */

const stats = [
  { value: "2.4M+", label: "Active Members" },
  { value: "$4.8B", label: "Paid Out" },
  { value: "190+", label: "Countries" },
  { value: "99.98%", label: "Uptime" },
];

const features = [
  {
    id: 1,
    icon: <Trophy className="w-6 h-6" />,
    title: "Live Sports Betting",
    description:
      "Bet in real-time on thousands of live sporting events worldwide. Football, basketball, tennis, F1, and more — odds updated by the millisecond.",
    colSpan: 2 as const,
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80",
    tag: "Most Popular",
    href: "/sports",
  },
  {
    id: 2,
    icon: <Dices className="w-6 h-6" />,
    title: "Premium Casino",
    description:
      "Roulette, blackjack, baccarat, and hundreds of exclusive slot titles from the world's top providers.",
    colSpan: 1 as const,
    image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=800&q=80",
    tag: "Live Tables",
    href: "/casino",
  },
  {
    id: 3,
    icon: <Crown className="w-6 h-6" />,
    title: "VIP Lounge",
    description:
      "Private tables, dedicated managers, exclusive bonuses, and invitations to high-stakes tournaments.",
    colSpan: 1 as const,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    tag: "Invite Only",
    href: "/vip",
  },
  {
    id: 4,
    icon: <Bitcoin className="w-6 h-6" />,
    title: "Instant Crypto",
    description:
      "BTC, ETH, USDT, SOL — deposit and withdraw in seconds. No intermediaries, total privacy.",
    colSpan: 1 as const,
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80",
    tag: "< 30 Seconds",
    href: "/crypto",
  },
  {
    id: 5,
    icon: <HeadphonesIcon className="w-6 h-6" />,
    title: "24/7 Concierge",
    description:
      "Dedicated support in 12 languages. Your concierge handles everything from account questions to luxury event arrangements.",
    colSpan: 1 as const,
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
    tag: "Always On",
    href: "#",
  },
  {
    id: 6,
    icon: <Zap className="w-6 h-6" />,
    title: "Provably Fair",
    description:
      "Every bet, every spin verifiable on-chain. Cryptographic fairness you can audit yourself.",
    colSpan: 1 as const,
    image: "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?w=800&q=80",
    tag: "Blockchain",
    href: "/crypto",
  },
];

const gameCategories = ["All", "Slots", "Live Casino", "Table Games", "Sports"];

const featuredGames = [
  {
    id: 1, name: "Gates of Olympus", provider: "Pragmatic Play",
    tag: "HOT", tagCls: "text-orange-400 bg-orange-500/10 border-orange-500/30",
    image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&q=80",
    rtp: "96.5%", category: "Slots", players: "3,241",
  },
  {
    id: 2, name: "Lightning Roulette", provider: "Evolution Gaming",
    tag: "LIVE", tagCls: "text-red-400 bg-red-500/10 border-red-500/30",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80",
    rtp: "97.3%", category: "Live Casino", players: "1,876",
  },
  {
    id: 3, name: "Blackjack VIP", provider: "Evolution Gaming",
    tag: "VIP", tagCls: "text-amber-400 bg-amber-500/10 border-amber-500/30",
    image: "https://images.unsplash.com/photo-1605870445919-838d190e8e1b?w=400&q=80",
    rtp: "99.5%", category: "Table Games", players: "892",
  },
  {
    id: 4, name: "Crazy Time", provider: "Evolution Gaming",
    tag: "NEW", tagCls: "text-green-400 bg-green-500/10 border-green-500/30",
    image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&q=80",
    rtp: "96.1%", category: "Live Casino", players: "5,112",
  },
  {
    id: 5, name: "Sweet Bonanza", provider: "Pragmatic Play",
    tag: "HOT", tagCls: "text-orange-400 bg-orange-500/10 border-orange-500/30",
    image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&q=80",
    rtp: "96.5%", category: "Slots", players: "2,789",
  },
  {
    id: 6, name: "Baccarat Squeeze", provider: "Evolution Gaming",
    tag: "LIVE", tagCls: "text-red-400 bg-red-500/10 border-red-500/30",
    image: "https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=400&q=80",
    rtp: "98.9%", category: "Table Games", players: "654",
  },
  {
    id: 7, name: "Book of Dead", provider: "Play'n GO",
    tag: "CLASSIC", tagCls: "text-purple-400 bg-purple-500/10 border-purple-500/30",
    image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=400&q=80",
    rtp: "96.2%", category: "Slots", players: "1,445",
  },
  {
    id: 8, name: "Football Studio", provider: "Evolution Gaming",
    tag: "SPORTS", tagCls: "text-amber-400 bg-amber-500/10 border-amber-500/30",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80",
    rtp: "96.3%", category: "Sports", players: "987",
  },
];

const liveMatches = [
  {
    id: 1, sportEmoji: "⚽", sportName: "Football",
    league: "UEFA Champions League",
    teamA: "Real Madrid", teamB: "Man City",
    scoreA: 1, scoreB: 1, time: "67'",
    odds: ["2.40", "3.20", "2.90"], labels: ["1", "X", "2"],
  },
  {
    id: 2, sportEmoji: "⚽", sportName: "Football",
    league: "Premier League",
    teamA: "Arsenal", teamB: "Chelsea",
    scoreA: 2, scoreB: 1, time: "82'",
    odds: ["1.75", "3.60", "4.50"], labels: ["1", "X", "2"],
  },
  {
    id: 3, sportEmoji: "🏀", sportName: "Basketball",
    league: "NBA",
    teamA: "LA Lakers", teamB: "Golden State",
    scoreA: 78, scoreB: 82, time: "Q3 8:45",
    odds: ["1.95", "—", "1.85"], labels: ["1", "", "2"],
  },
  {
    id: 4, sportEmoji: "🎾", sportName: "Tennis",
    league: "Roland Garros — SF",
    teamA: "Djokovic", teamB: "Alcaraz",
    scoreA: 1, scoreB: 2, time: "Set 3",
    odds: ["2.10", "—", "1.75"], labels: ["1", "", "2"],
  },
  {
    id: 5, sportEmoji: "⚽", sportName: "Football",
    league: "La Liga",
    teamA: "Barcelona", teamB: "Atlético",
    scoreA: 0, scoreB: 0, time: "34'",
    odds: ["2.05", "3.30", "3.60"], labels: ["1", "X", "2"],
  },
  {
    id: 6, sportEmoji: "🏀", sportName: "Basketball",
    league: "NBA",
    teamA: "Boston Celtics", teamB: "Miami Heat",
    scoreA: 95, scoreB: 87, time: "Q4 3:20",
    odds: ["1.25", "—", "4.00"], labels: ["1", "", "2"],
  },
  {
    id: 7, sportEmoji: "🏎️", sportName: "Formula 1",
    league: "Monaco Grand Prix",
    teamA: "Verstappen", teamB: "Leclerc",
    scoreA: 1, scoreB: 2, time: "Lap 42/78",
    odds: ["1.60", "—", "2.40"], labels: ["P1", "", "P2"],
  },
  {
    id: 8, sportEmoji: "🏒", sportName: "Ice Hockey",
    league: "NHL Playoffs",
    teamA: "NY Rangers", teamB: "Toronto",
    scoreA: 3, scoreB: 2, time: "3rd 12:05",
    odds: ["1.70", "—", "2.15"], labels: ["1", "", "2"],
  },
];

/* ─── component ─────────────────────────────────────────────────── */

export default function Home() {
  const prefersReduced = useReducedMotion();
  const [activeGameCat, setActiveGameCat] = useState("All");

  const visibleGames =
    activeGameCat === "All"
      ? featuredGames
      : featuredGames.filter((g) => g.category === activeGameCat);

  return (
    <main className="min-h-screen bg-[#050508] text-[#f5f0e8] overflow-x-hidden">
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <BeamsBackground
        className="min-h-screen bg-gradient-to-b from-[#0a0612] via-[#08050f] to-[#050508]"
        intensity="high"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(201,168,76,0.12),transparent)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_70%_80%,rgba(74,45,158,0.15),transparent)] pointer-events-none" />

        <div className="relative flex flex-col items-center justify-center min-h-screen px-6 pt-24 pb-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-medium tracking-widest uppercase mb-8"
          >
            <Star className="w-3 h-3 fill-amber-400" />
            Dubai&apos;s #1 Premium Platform
            <Star className="w-3 h-3 fill-amber-400" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="text-7xl sm:text-8xl md:text-[10rem] lg:text-[12rem] font-black tracking-tighter leading-none mb-6"
          >
            <span className="bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent drop-shadow-[0_0_60px_rgba(201,168,76,0.4)]">
              BET
            </span>
            <br />
            <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              DUBAI
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-2xl text-lg md:text-xl text-zinc-300 leading-relaxed mb-4"
          >
            The Ultimate Premium Betting &amp; Casino Experience.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="max-w-xl text-base text-zinc-500 leading-relaxed mb-12"
          >
            Welcome to the future of high-stakes. Where luxury meets the thrill of victory.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 items-center"
          >
            <Link
              href="/vip"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-black font-bold text-base hover:from-amber-300 hover:to-amber-500 transition-all duration-300 shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-105 min-h-[56px]"
            >
              <Crown className="w-5 h-5" />
              Join the VIP Club
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/casino"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 bg-white/5 text-white font-semibold text-base hover:bg-white/10 hover:border-white/30 transition-all duration-300 backdrop-blur-sm min-h-[56px]"
            >
              Explore Games
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-wrap justify-center items-center gap-4 md:gap-6 mt-16 text-zinc-500 text-xs"
          >
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-amber-500" /> Licensed &amp; Regulated
            </div>
            <div className="w-px h-3 bg-zinc-700 hidden md:block" />
            <div className="flex items-center gap-1.5">
              <Bitcoin className="w-3.5 h-3.5 text-amber-500" /> Crypto Native
            </div>
            <div className="w-px h-3 bg-zinc-700 hidden md:block" />
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" /> Instant Payouts
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-zinc-600 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-amber-500/60 to-transparent"
          />
        </motion.div>
      </BeamsBackground>

      {/* ── STATS ─────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-r from-amber-950/20 via-amber-900/10 to-amber-950/20 border-y border-amber-500/10 py-10 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={prefersReduced ? {} : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col gap-1"
            >
              <span className="text-3xl md:text-4xl font-black bg-gradient-to-b from-amber-300 to-amber-500 bg-clip-text text-transparent">
                {stat.value}
              </span>
              <span className="text-xs text-zinc-500 uppercase tracking-widest">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FEATURES BENTO ────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-24 max-w-7xl mx-auto">
        <motion.div
          initial={prefersReduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-widest text-amber-500 mb-3 font-medium">Platform</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Everything a High Roller
            <br />
            <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
              Could Ever Want
            </span>
          </h2>
          <p className="text-zinc-400 text-base max-w-xl mx-auto">
            From live sports to provably fair casino games — built for the player who expects the best.
          </p>
        </motion.div>

        <BentoGrid className="gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.id}
              initial={prefersReduced ? {} : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={f.colSpan === 2 ? "md:col-span-2" : ""}
            >
              <Link href={f.href}>
                <SpotlightCard
                  className="h-full min-h-[320px] cursor-pointer"
                  spotlightColor={
                    i % 3 === 0
                      ? "rgba(201,168,76,0.14)"
                      : i % 3 === 1
                      ? "rgba(139,92,246,0.12)"
                      : "rgba(201,168,76,0.1)"
                  }
                >
                  <div className="relative h-full flex flex-col overflow-hidden rounded-2xl">
                    <div className="relative w-full h-44 overflow-hidden flex-shrink-0">
                      <Image
                        src={f.image} alt={f.title} fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />
                      <span className="absolute top-3 right-3 text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/60 border border-amber-500/30 text-amber-400 backdrop-blur-sm">
                        {f.tag}
                      </span>
                    </div>
                    <div className="flex flex-col gap-3 p-5 flex-1">
                      <div className="flex items-center gap-2.5 text-amber-400">
                        {f.icon}
                        <h3 className="text-base font-bold text-white">{f.title}</h3>
                      </div>
                      <p className="text-sm text-zinc-400 leading-relaxed">{f.description}</p>
                      <span className="mt-auto self-start inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors group/btn">
                        Explore <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </Link>
            </motion.div>
          ))}
        </BentoGrid>
      </section>

      {/* ── GAMES SHOWCASE ────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-20 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-widest text-amber-500 mb-2 font-medium">
              <Dices className="w-3.5 h-3.5 inline mr-1" />Featured Games
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Top Games Right Now
            </h2>
          </div>
          <Link href="/casino" className="inline-flex items-center gap-1.5 text-sm text-amber-400 hover:text-amber-300 transition-colors font-medium shrink-0">
            View all games <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
          {gameCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveGameCat(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 min-h-[40px]",
                activeGameCat === cat
                  ? "bg-amber-500 text-black shadow-lg shadow-amber-500/30"
                  : "bg-white/5 text-zinc-400 border border-white/8 hover:bg-white/10 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Games grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {visibleGames.map((game, i) => (
            <motion.div
              key={game.id}
              initial={prefersReduced ? {} : { opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <SpotlightCard className="group cursor-pointer" spotlightColor="rgba(201,168,76,0.1)">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-2xl">
                  <Image
                    src={game.image} alt={game.name} fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className={cn("absolute top-2 left-2 text-[10px] font-bold uppercase px-2 py-0.5 rounded-md border", game.tagCls)}>
                    {game.tag}
                  </span>
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-semibold text-sm leading-tight">{game.name}</p>
                    <p className="text-zinc-400 text-[11px]">{game.provider}</p>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center shadow-xl">
                      <Play className="w-5 h-5 text-black fill-black ml-0.5" />
                    </div>
                  </div>
                </div>
                <div className="p-3 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[11px] text-zinc-500">
                    <Users className="w-3 h-3" />
                    {game.players}
                  </div>
                  <span className="text-[11px] text-amber-500 font-medium">RTP {game.rtp}</span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── LIVE NOW ──────────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-20 bg-gradient-to-b from-transparent via-[#0a0510]/60 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-red-400 bg-red-500/10 border border-red-500/30 px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                  Live Now
                </span>
                <span className="text-xs text-zinc-600">{liveMatches.length} events</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Bet on Live Sports
              </h2>
            </div>
            <Link href="/sports" className="inline-flex items-center gap-1.5 text-sm text-amber-400 hover:text-amber-300 transition-colors font-medium shrink-0">
              All live events <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Live matches grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {liveMatches.map((match, i) => (
              <motion.div
                key={match.id}
                initial={prefersReduced ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <div className="rounded-2xl bg-zinc-900/70 border border-white/8 p-4 flex flex-col gap-3 hover:border-amber-500/30 hover:bg-zinc-900/90 transition-all duration-300 cursor-pointer group">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-zinc-500 truncate flex-1">
                      {match.sportEmoji} {match.league}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full shrink-0 ml-2">
                      <span className="w-1 h-1 rounded-full bg-red-400 animate-pulse" />
                      {match.time}
                    </span>
                  </div>

                  {/* Teams + Score */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-white text-sm truncate">{match.teamA}</p>
                      <p className="font-semibold text-white text-sm truncate mt-1">{match.teamB}</p>
                    </div>
                    <div className="flex flex-col items-center gap-1 px-3">
                      <span className="text-xl font-black text-white tabular-nums">{match.scoreA}</span>
                      <span className="text-xl font-black text-white tabular-nums">{match.scoreB}</span>
                    </div>
                  </div>

                  {/* Odds */}
                  <div className="grid grid-cols-3 gap-1.5">
                    {match.odds.map((odd, j) => (
                      <button
                        key={j}
                        className={cn(
                          "flex flex-col items-center py-1.5 rounded-xl border transition-all duration-200",
                          match.labels[j]
                            ? "bg-zinc-800/80 border-white/5 hover:bg-amber-500/15 hover:border-amber-500/40"
                            : "opacity-0 pointer-events-none"
                        )}
                      >
                        <span className="text-[9px] text-zinc-500 uppercase">{match.labels[j]}</span>
                        <span className="text-xs font-bold text-white">{odd}</span>
                      </button>
                    ))}
                  </div>

                  {/* Bet button */}
                  <button className="w-full py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold hover:bg-amber-500/20 hover:border-amber-500/40 transition-all flex items-center justify-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Place Bet
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VIP CTA ───────────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-24">
        <motion.div
          initial={prefersReduced ? {} : { opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto relative overflow-hidden rounded-3xl border border-amber-500/20 bg-gradient-to-br from-[#1a0f3d] via-[#0f0a24] to-[#0a0612] p-12 md:p-16 text-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(201,168,76,0.12),transparent)] pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-amber-500/60 to-transparent" />
          <div className="relative">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-amber-500/30 bg-amber-500/10 mb-8">
              <Crown className="w-8 h-8 text-amber-400" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Ready to Play at the{" "}
              <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
                Highest Level?
              </span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-lg mx-auto mb-10">
              Join over 2.4 million players who&apos;ve chosen Bet Dubai as their exclusive premium platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/vip"
                className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 text-black font-bold text-base hover:from-amber-300 hover:to-amber-500 transition-all duration-300 shadow-xl shadow-amber-500/30 hover:scale-105 min-h-[56px]"
              >
                <Crown className="w-5 h-5" />
                Create Your Account
              </Link>
              <Link
                href="/casino"
                className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full border border-white/15 bg-white/5 text-white font-semibold text-base hover:bg-white/10 transition-all duration-300 min-h-[56px]"
              >
                View All Games
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
