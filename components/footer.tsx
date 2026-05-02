import Link from "next/link";
import { Crown, Shield, Bitcoin, Zap } from "lucide-react";

const links = {
  Platform: [
    { label: "Sports Betting", href: "/sports" },
    { label: "Premium Casino", href: "/casino" },
    { label: "VIP Lounge", href: "/vip" },
    { label: "Crypto Payments", href: "/crypto" },
  ],
  Support: [
    { label: "Help Center", href: "#" },
    { label: "Live Chat 24/7", href: "#" },
    { label: "Responsible Gaming", href: "#" },
    { label: "Fair Play Policy", href: "#" },
  ],
  Legal: [
    { label: "Terms & Conditions", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "AML Policy", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#050508]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Crown className="w-5 h-5 text-amber-400" />
              <span className="font-bold tracking-wide bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
                BET DUBAI
              </span>
            </Link>
            <p className="text-xs text-zinc-500 leading-relaxed mb-6">
              The ultimate premium betting and casino experience. Where luxury
              meets the thrill of victory.
            </p>
            <div className="flex gap-3">
              {[Shield, Bitcoin, Zap].map((Icon, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-zinc-500 hover:text-amber-400 hover:border-amber-500/30 transition-all cursor-pointer"
                >
                  <Icon className="w-4 h-4" />
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-xs text-zinc-500 hover:text-amber-400 transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap gap-3 mb-8 pb-8 border-b border-white/5">
          {[
            "🔒 SSL Secured",
            "✅ Licensed & Regulated",
            "⚡ Instant Payouts",
            "🛡️ Provably Fair",
            "🌍 190+ Countries",
          ].map((badge) => (
            <span
              key={badge}
              className="text-[11px] text-zinc-600 px-3 py-1 rounded-full border border-white/5 bg-white/3"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-zinc-600">
          <p>© 2026 Bet Dubai. All rights reserved. 18+ only. Gamble responsibly.</p>
          <p>Licensed by the Dubai Gaming Authority · Registration #DGA-2026-BD</p>
        </div>
      </div>
    </footer>
  );
}
