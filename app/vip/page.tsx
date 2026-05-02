"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Crown, CheckCircle, Gift, HeadphonesIcon, Trophy, Star, Zap, Globe, ArrowRight, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { BeamsBackground } from "@/components/ui/beams-background";
import { cn } from "@/lib/utils";

/* ─── data ──────────────────────────────────────────────────────── */

const tiers = [
  {
    id: "silver",
    name: "Silver",
    emoji: "🥈",
    color: "from-zinc-400 to-zinc-500",
    borderColor: "border-zinc-500/30",
    glowColor: "rgba(161,161,170,0.1)",
    minDeposit: "$1,000",
    bonus: "10% Monthly Reload",
    benefits: [
      "Dedicated account manager",
      "Weekly cashback up to 5%",
      "Exclusive Silver tournaments",
      "Priority customer support",
      "Birthday bonus",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    emoji: "🥇",
    color: "from-amber-400 to-amber-600",
    borderColor: "border-amber-500/40",
    glowColor: "rgba(201,168,76,0.15)",
    minDeposit: "$10,000",
    bonus: "20% Monthly Reload",
    featured: true,
    benefits: [
      "Personal VIP manager 24/7",
      "Weekly cashback up to 10%",
      "Exclusive Gold tournaments",
      "Faster withdrawal processing",
      "Luxury gifts & merchandise",
      "Event invitations",
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    emoji: "💎",
    color: "from-sky-300 to-blue-500",
    borderColor: "border-sky-500/30",
    glowColor: "rgba(14,165,233,0.1)",
    minDeposit: "$50,000",
    bonus: "30% Monthly Reload",
    benefits: [
      "Elite private account manager",
      "Weekly cashback up to 15%",
      "Private Platinum tables",
      "Instant withdrawals (priority)",
      "5-star travel experiences",
      "Personal concierge service",
      "Annual VIP gala invitation",
    ],
  },
  {
    id: "black",
    name: "Black Card",
    emoji: "🖤",
    color: "from-zinc-200 to-white",
    borderColor: "border-white/20",
    glowColor: "rgba(255,255,255,0.08)",
    minDeposit: "By Invitation",
    bonus: "Unlimited Reload",
    elite: true,
    benefits: [
      "Direct CEO access",
      "Unlimited weekly cashback",
      "Private offshore tables",
      "Private jet & yacht access",
      "Dedicated 24/7 concierge team",
      "Luxury real estate experiences",
      "Bespoke tournament creation",
      "Annual Black Card gala (Dubai)",
    ],
  },
];

const benefits = [
  { icon: <Crown className="w-6 h-6" />, title: "Exclusive Tournaments", desc: "High-stakes private tournaments with prize pools up to $5M." },
  { icon: <Gift className="w-6 h-6" />, title: "Luxury Gifts", desc: "Receive curated gifts — watches, tech, and exclusive merchandise." },
  { icon: <HeadphonesIcon className="w-6 h-6" />, title: "24/7 Personal Manager", desc: "A dedicated VIP manager available around the clock, just for you." },
  { icon: <Zap className="w-6 h-6" />, title: "Instant Withdrawals", desc: "Skip the queue. VIP members get funds within minutes." },
  { icon: <Globe className="w-6 h-6" />, title: "Travel & Experiences", desc: "Exclusive invitations to Dubai events, Formula 1, and private dinners." },
  { icon: <Trophy className="w-6 h-6" />, title: "Higher Limits", desc: "Bet bigger. VIP members get custom betting limits tailored to them." },
];

const testimonials = [
  { name: "K. Al-Rashid", tier: "Black Card", quote: "Bet Dubai redefined luxury betting for me. The Black Card treatment is unmatched anywhere in the world.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80" },
  { name: "M. Laurent", tier: "Platinum", quote: "From my personal manager to the VIP table access — every experience feels bespoke. Truly world-class.", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80" },
  { name: "S. Yamamoto", tier: "Gold", quote: "The cashback alone is worth it. Gold tier has genuinely improved my ROI while making every session feel exclusive.", avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=80&q=80" },
];

/* ─── component ─────────────────────────────────────────────────── */

export default function VIPPage() {
  return (
    <main className="min-h-screen bg-[#050508] text-[#f5f0e8] overflow-x-hidden">
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <BeamsBackground
        className="min-h-[70vh] bg-gradient-to-b from-[#12090f] via-[#09050e] to-[#050508]"
        intensity="medium"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(201,168,76,0.15),transparent)] pointer-events-none" />
        <div className="relative flex flex-col items-center justify-center min-h-[70vh] px-6 pt-24 pb-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-20 h-20 rounded-full border-2 border-amber-500/40 bg-amber-500/10 flex items-center justify-center mb-8 shadow-2xl shadow-amber-500/20"
          >
            <Crown className="w-10 h-10 text-amber-400" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xs uppercase tracking-[0.3em] text-amber-500 mb-4 font-medium"
          >
            Exclusive Members Club
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black text-white leading-none mb-6"
          >
            <span className="bg-gradient-to-b from-amber-200 to-amber-500 bg-clip-text text-transparent">
              VIP
            </span>{" "}
            Lounge
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-zinc-400 text-lg max-w-2xl mb-10"
          >
            Where privilege meets play. Our VIP programme rewards your loyalty with exclusive privileges,
            personal service, and extraordinary experiences — curated for those who demand the best.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 text-black font-bold hover:from-amber-300 hover:to-amber-500 transition-all shadow-xl shadow-amber-500/30 hover:scale-105 min-h-[56px]">
              <Crown className="w-5 h-5" />
              Apply for VIP
              <ChevronRight className="w-4 h-4" />
            </button>
            <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 bg-white/5 text-white font-semibold hover:bg-white/10 transition-all min-h-[56px]">
              Learn More <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </BeamsBackground>

      {/* ── TIERS ─────────────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-widest text-amber-500 mb-3 font-medium">Membership Tiers</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Choose Your{" "}
            <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
              Status
            </span>
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Every level unlocks a new world of privileges. The higher you climb, the more extraordinary your experience becomes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(tier.featured && "lg:-mt-4 lg:mb-4")}
            >
              <SpotlightCard
                className={cn("h-full border", tier.borderColor, tier.featured && "ring-1 ring-amber-500/30")}
                spotlightColor={tier.glowColor}
              >
                <div className="p-6 flex flex-col h-full gap-4">
                  {tier.featured && (
                    <span className="self-start text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400">
                      Most Popular
                    </span>
                  )}
                  {tier.elite && (
                    <span className="self-start text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white">
                      By Invitation Only
                    </span>
                  )}

                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{tier.emoji}</span>
                    <div>
                      <h3 className={cn("text-xl font-black bg-gradient-to-r bg-clip-text text-transparent", tier.color)}>
                        {tier.name}
                      </h3>
                      <p className="text-xs text-zinc-500">Min. {tier.minDeposit}</p>
                    </div>
                  </div>

                  <div className="py-3 px-4 rounded-xl bg-white/5 border border-white/8">
                    <p className="text-xs text-zinc-500 mb-0.5">Monthly Bonus</p>
                    <p className={cn("font-bold bg-gradient-to-r bg-clip-text text-transparent", tier.color)}>
                      {tier.bonus}
                    </p>
                  </div>

                  <ul className="space-y-2.5 flex-1">
                    {tier.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-zinc-300">
                        <CheckCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <button className={cn(
                    "mt-4 w-full py-3 rounded-xl text-sm font-bold transition-all min-h-[48px]",
                    tier.elite
                      ? "bg-white/10 border border-white/20 text-white hover:bg-white/15"
                      : tier.featured
                      ? "bg-gradient-to-r from-amber-400 to-amber-600 text-black hover:from-amber-300 hover:to-amber-500 shadow-lg shadow-amber-500/20"
                      : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
                  )}>
                    {tier.elite ? "Request Invitation" : "Get Started"}
                  </button>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── BENEFITS ──────────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-16 bg-gradient-to-b from-transparent via-[#0a0510]/40 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              VIP{" "}
              <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
                Privileges
              </span>
            </h2>
            <p className="text-zinc-400">Every benefit is designed to elevate your experience.</p>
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
                <SpotlightCard className="p-6" spotlightColor="rgba(201,168,76,0.08)">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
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
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            What Our{" "}
            <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
              VIPs Say
            </span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <SpotlightCard className="p-6" spotlightColor="rgba(201,168,76,0.08)">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed mb-6 italic">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-amber-500/30">
                    <Image src={t.avatar} alt={t.name} fill className="object-cover" sizes="40px" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-amber-500">{t.tier} Member</p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="px-6 md:px-10 py-20 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-[#1a0f3d] via-[#0f0a24] to-[#0a0612] border border-amber-500/20 p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(201,168,76,0.1),transparent)] pointer-events-none" />
          <div className="relative">
            <Crown className="w-12 h-12 text-amber-400 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Ready to Claim Your{" "}
              <span className="bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
                Status?
              </span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-lg mx-auto mb-10">
              Start your VIP journey today. Create an account and climb the ranks to unlock world-class privileges.
            </p>
            <button className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 text-black font-bold text-lg hover:from-amber-300 hover:to-amber-500 transition-all shadow-2xl shadow-amber-500/30 hover:scale-105 min-h-[60px]">
              <Crown className="w-6 h-6" />
              Join Bet Dubai VIP
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
