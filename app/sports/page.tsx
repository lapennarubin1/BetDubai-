"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { TrendingUp, ArrowRight, Search, Filter, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/utils";

/* ─── sports categories ─────────────────────────────────────────── */

const sportCategories = [
  { id: "all", label: "All Sports", emoji: "🌐", count: 248 },
  { id: "football", label: "Football", emoji: "⚽", count: 94 },
  { id: "basketball", label: "Basketball", emoji: "🏀", count: 38 },
  { id: "tennis", label: "Tennis", emoji: "🎾", count: 27 },
  { id: "baseball", label: "Baseball", emoji: "⚾", count: 18 },
  { id: "americanfootball", label: "NFL", emoji: "🏈", count: 14 },
  { id: "boxing", label: "Boxing", emoji: "🥊", count: 8 },
  { id: "mma", label: "MMA / UFC", emoji: "🥋", count: 12 },
  { id: "f1", label: "Formula 1", emoji: "🏎️", count: 6 },
  { id: "rugby", label: "Rugby", emoji: "🏉", count: 11 },
  { id: "cricket", label: "Cricket", emoji: "🏏", count: 9 },
  { id: "volleyball", label: "Volleyball", emoji: "🏐", count: 7 },
  { id: "hockey", label: "Ice Hockey", emoji: "🏒", count: 16 },
  { id: "snooker", label: "Snooker", emoji: "🎱", count: 4 },
  { id: "golf", label: "Golf", emoji: "🏌️", count: 5 },
  { id: "horseracing", label: "Horse Racing", emoji: "🏇", count: 31 },
  { id: "darts", label: "Darts", emoji: "🎯", count: 6 },
  { id: "esports", label: "Esports", emoji: "🎮", count: 22 },
  { id: "cycling", label: "Cycling", emoji: "🚴", count: 4 },
  { id: "athletics", label: "Athletics", emoji: "🏃", count: 7 },
];

/* ─── leagues ───────────────────────────────────────────────────── */

const popularLeagues = [
  { name: "UEFA Champions League", emoji: "🏆", sport: "Football", matches: 8 },
  { name: "English Premier League", emoji: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", sport: "Football", matches: 10 },
  { name: "La Liga", emoji: "🇪🇸", sport: "Football", matches: 10 },
  { name: "Bundesliga", emoji: "🇩🇪", sport: "Football", matches: 9 },
  { name: "Serie A", emoji: "🇮🇹", sport: "Football", matches: 10 },
  { name: "NBA", emoji: "🏀", sport: "Basketball", matches: 12 },
  { name: "ATP Tour", emoji: "🎾", sport: "Tennis", matches: 8 },
  { name: "NHL", emoji: "🏒", sport: "Ice Hockey", matches: 7 },
  { name: "MLB", emoji: "⚾", sport: "Baseball", matches: 15 },
  { name: "UFC", emoji: "🥋", sport: "MMA", matches: 3 },
  { name: "Formula 1", emoji: "🏎️", sport: "F1", matches: 1 },
  { name: "IPL", emoji: "🏏", sport: "Cricket", matches: 4 },
];

/* ─── live & upcoming matches ───────────────────────────────────── */

const allMatches = [
  // Live
  { id: 1, status: "LIVE", sport: "⚽", league: "Champions League", teamA: "Real Madrid", teamB: "Man City", scoreA: 1, scoreB: 1, time: "67'", odds: ["2.40", "3.20", "2.90"], labels: ["1", "X", "2"], sportId: "football" },
  { id: 2, status: "LIVE", sport: "⚽", league: "Premier League", teamA: "Arsenal", teamB: "Chelsea", scoreA: 2, scoreB: 1, time: "82'", odds: ["1.75", "3.60", "4.50"], labels: ["1", "X", "2"], sportId: "football" },
  { id: 3, status: "LIVE", sport: "🏀", league: "NBA", teamA: "LA Lakers", teamB: "Golden State", scoreA: 78, scoreB: 82, time: "Q3 8:45", odds: ["1.95", "—", "1.85"], labels: ["1", "", "2"], sportId: "basketball" },
  { id: 4, status: "LIVE", sport: "🎾", league: "Roland Garros", teamA: "Djokovic", teamB: "Alcaraz", scoreA: 1, scoreB: 2, time: "Set 3", odds: ["2.10", "—", "1.75"], labels: ["1", "", "2"], sportId: "tennis" },
  { id: 5, status: "LIVE", sport: "⚽", league: "La Liga", teamA: "Barcelona", teamB: "Atlético", scoreA: 0, scoreB: 0, time: "34'", odds: ["2.05", "3.30", "3.60"], labels: ["1", "X", "2"], sportId: "football" },
  { id: 6, status: "LIVE", sport: "🏒", league: "NHL Playoffs", teamA: "NY Rangers", teamB: "Toronto", scoreA: 3, scoreB: 2, time: "3rd 12:05", odds: ["1.70", "—", "2.15"], labels: ["1", "", "2"], sportId: "hockey" },
  { id: 7, status: "LIVE", sport: "🏎️", league: "Monaco Grand Prix", teamA: "Verstappen", teamB: "Leclerc", scoreA: 1, scoreB: 2, time: "Lap 42/78", odds: ["1.60", "—", "2.40"], labels: ["P1", "", "P2"], sportId: "f1" },
  { id: 8, status: "LIVE", sport: "🏀", league: "NBA", teamA: "Boston Celtics", teamB: "Miami Heat", scoreA: 95, scoreB: 87, time: "Q4 3:20", odds: ["1.25", "—", "4.00"], labels: ["1", "", "2"], sportId: "basketball" },

  // Upcoming
  { id: 9, status: "TODAY", sport: "⚽", league: "Bundesliga", teamA: "Bayern Munich", teamB: "Dortmund", scoreA: 0, scoreB: 0, time: "20:30", odds: ["1.65", "4.00", "5.00"], labels: ["1", "X", "2"], sportId: "football" },
  { id: 10, status: "TODAY", sport: "⚽", league: "Serie A", teamA: "AC Milan", teamB: "Juventus", scoreA: 0, scoreB: 0, time: "21:45", odds: ["2.30", "3.10", "3.00"], labels: ["1", "X", "2"], sportId: "football" },
  { id: 11, status: "TODAY", sport: "🎾", league: "Wimbledon QF", teamA: "Medvedev", teamB: "Sinner", scoreA: 0, scoreB: 0, time: "14:00", odds: ["2.50", "—", "1.55"], labels: ["1", "", "2"], sportId: "tennis" },
  { id: 12, status: "TODAY", sport: "🥊", league: "WBC Heavyweight", teamA: "Fury", teamB: "Joshua", scoreA: 0, scoreB: 0, time: "23:00", odds: ["1.80", "—", "2.05"], labels: ["1", "", "2"], sportId: "boxing" },
  { id: 13, status: "TOMORROW", sport: "🏈", league: "NFL", teamA: "Kansas City", teamB: "San Francisco", scoreA: 0, scoreB: 0, time: "Sun 01:25", odds: ["1.85", "—", "1.95"], labels: ["1", "", "2"], sportId: "americanfootball" },
  { id: 14, status: "TOMORROW", sport: "⚾", league: "MLB", teamA: "NY Yankees", teamB: "Boston Red Sox", scoreA: 0, scoreB: 0, time: "02:05", odds: ["1.70", "—", "2.20"], labels: ["1", "", "2"], sportId: "baseball" },
  { id: 15, status: "TOMORROW", sport: "🏏", league: "T20 World Cup", teamA: "India", teamB: "Australia", scoreA: 0, scoreB: 0, time: "10:00", odds: ["1.90", "—", "1.95"], labels: ["1", "", "2"], sportId: "cricket" },
  { id: 16, status: "TOMORROW", sport: "🎮", league: "ESL Pro League", teamA: "Navi", teamB: "Astralis", scoreA: 0, scoreB: 0, time: "17:00", odds: ["1.45", "—", "2.75"], labels: ["1", "", "2"], sportId: "esports" },
  { id: 17, status: "TOMORROW", sport: "🏉", league: "Six Nations", teamA: "England", teamB: "France", scoreA: 0, scoreB: 0, time: "16:00", odds: ["2.20", "8.00", "1.70"], labels: ["1", "X", "2"], sportId: "rugby" },
  { id: 18, status: "TOMORROW", sport: "🏌️", league: "PGA Tour", teamA: "Tiger Woods", teamB: "Rory McIlroy", scoreA: 0, scoreB: 0, time: "15:30", odds: ["3.50", "—", "1.30"], labels: ["1", "", "2"], sportId: "golf" },
];

/* ─── component ─────────────────────────────────────────────────── */

export default function SportsPage() {
  const [activeSport, setActiveSport] = useState("all");
  const [activeTab, setActiveTab] = useState<"all" | "live" | "today" | "tomorrow">("all");

  const filtered = allMatches.filter((m) => {
    const sportOk = activeSport === "all" || m.sportId === activeSport;
    const tabOk =
      activeTab === "all" ||
      (activeTab === "live" && m.status === "LIVE") ||
      (activeTab === "today" && m.status === "TODAY") ||
      (activeTab === "tomorrow" && m.status === "TOMORROW");
    return sportOk && tabOk;
  });

  const liveCount = allMatches.filter((m) => m.status === "LIVE").length;

  return (
    <main className="min-h-screen bg-[#050508] text-[#f5f0e8] overflow-x-hidden">
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="relative pt-24 pb-16 px-6 md:px-10 bg-gradient-to-b from-[#08050f] to-[#050508] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(201,168,76,0.08),transparent)] pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <p className="text-xs uppercase tracking-widest text-amber-500 mb-3 font-medium">
              ⚽ Sports Betting
            </p>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-4">
              Bet on Every{" "}
              <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
                Sport
              </span>
            </h1>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto">
              {allMatches.length}+ matches available today. Live odds, live scores, instant payouts.
            </p>
          </motion.div>

          {/* Search */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search teams, leagues, tournaments..."
              className="w-full bg-zinc-900/80 border border-white/10 rounded-2xl pl-11 pr-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40 transition-colors"
            />
          </div>
        </div>
      </section>

      {/* ── SPORT CATEGORIES ──────────────────────────────────────── */}
      <section className="px-6 md:px-10 pb-8 max-w-7xl mx-auto">
        <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-none">
          {sportCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveSport(cat.id)}
              className={cn(
                "flex flex-col items-center gap-1.5 px-4 py-3 rounded-2xl border transition-all duration-200 shrink-0 min-w-[80px]",
                activeSport === cat.id
                  ? "bg-amber-500/15 border-amber-500/40 text-amber-400"
                  : "bg-zinc-900/60 border-white/8 text-zinc-400 hover:border-white/20 hover:text-white"
              )}
            >
              <span className="text-2xl">{cat.emoji}</span>
              <span className="text-xs font-medium whitespace-nowrap">{cat.label}</span>
              <span className="text-[10px] text-zinc-600">{cat.count}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── POPULAR LEAGUES ───────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-6 max-w-7xl mx-auto">
        <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-widest mb-4">
          Popular Leagues
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
          {popularLeagues.map((league) => (
            <button
              key={league.name}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900/60 border border-white/8 hover:border-amber-500/30 hover:bg-zinc-900 transition-all duration-200 shrink-0 group"
            >
              <span className="text-lg">{league.emoji}</span>
              <div className="text-left">
                <p className="text-xs font-semibold text-white whitespace-nowrap group-hover:text-amber-400 transition-colors">
                  {league.name}
                </p>
                <p className="text-[10px] text-zinc-600">{league.matches} matches</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── MATCHES ───────────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-8 max-w-7xl mx-auto">
        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {(["all", "live", "today", "tomorrow"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all min-h-[40px]",
                activeTab === tab
                  ? "bg-amber-500 text-black"
                  : "bg-white/5 text-zinc-400 border border-white/8 hover:text-white hover:bg-white/10"
              )}
            >
              {tab === "live" && (
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              )}
              {tab === "live" ? `Live (${liveCount})` : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
          <button className="ml-auto flex items-center gap-1.5 text-xs text-zinc-500 hover:text-white transition-colors">
            <Filter className="w-3.5 h-3.5" /> Filter
          </button>
        </div>

        {/* Matches list */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-zinc-600">
              <p className="text-4xl mb-3">🔍</p>
              <p>No matches found for this selection.</p>
            </div>
          ) : (
            filtered.map((match, i) => (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                <SpotlightCard
                  className="cursor-pointer"
                  spotlightColor="rgba(201,168,76,0.07)"
                >
                  <div className="p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                    {/* Left: info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm">{match.sport}</span>
                        <span className="text-[11px] text-zinc-500 truncate">{match.league}</span>
                        {match.status === "LIVE" ? (
                          <span className="flex items-center gap-1 text-[10px] font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full shrink-0">
                            <span className="w-1 h-1 rounded-full bg-red-400 animate-pulse" />
                            LIVE {match.time}
                          </span>
                        ) : (
                          <span className={cn(
                            "text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0",
                            match.status === "TODAY" ? "text-amber-400 bg-amber-500/10" : "text-zinc-400 bg-zinc-800"
                          )}>
                            {match.status === "TODAY" ? `🕐 ${match.time}` : `📅 ${match.time}`}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="font-semibold text-white text-sm">{match.teamA}</p>
                          <p className="font-semibold text-white text-sm mt-0.5">{match.teamB}</p>
                        </div>
                        {match.status === "LIVE" && (
                          <div className="flex flex-col items-center">
                            <span className="text-lg font-black text-white tabular-nums">{match.scoreA}</span>
                            <span className="text-lg font-black text-white tabular-nums">{match.scoreB}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right: odds */}
                    <div className="flex gap-2 shrink-0">
                      {match.odds.map((odd, j) => (
                        match.labels[j] ? (
                          <button
                            key={j}
                            className="flex flex-col items-center py-2 px-3 sm:px-4 rounded-xl bg-zinc-800/80 border border-white/5 hover:bg-amber-500/15 hover:border-amber-500/40 transition-all duration-200 min-w-[52px]"
                          >
                            <span className="text-[9px] text-zinc-500 uppercase">{match.labels[j]}</span>
                            <span className="text-sm font-bold text-white">{odd}</span>
                          </button>
                        ) : (
                          <div key={j} className="w-[52px]" />
                        )
                      ))}
                      <button className="flex items-center justify-center px-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 hover:bg-amber-500/20 transition-all">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))
          )}
        </div>

        <div className="mt-8 text-center">
          <button className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-white/15 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-all">
            Load More Matches <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ── PROMO BANNER ──────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-16 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-r from-[#1a0f3d] via-[#0d0820] to-[#1a0f3d] border border-amber-500/15 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-amber-500 mb-2">Welcome Offer</p>
            <h3 className="text-3xl md:text-4xl font-black text-white mb-2">
              Get{" "}
              <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
                100% Bonus
              </span>{" "}
              on First Bet
            </h3>
            <p className="text-zinc-400">Up to $500 free bet on your first sports wager. New members only.</p>
          </div>
          <Link
            href="/vip"
            className="shrink-0 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 text-black font-bold hover:from-amber-300 hover:to-amber-500 transition-all shadow-xl shadow-amber-500/30 hover:scale-105 min-h-[56px]"
          >
            <TrendingUp className="w-5 h-5" />
            Claim Bonus
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
