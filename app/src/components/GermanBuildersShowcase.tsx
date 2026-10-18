import React from 'react';
import { 
  Cpu, 
  MapPin, 
  Zap, 
  Users, 
  ExternalLink, 
  Terminal, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const GermanBuildersShowcase: React.FC = () => {
  const lumaUrl = "https://luma.com/breakpoint2026?tk=HYnlfc";

  const hubs = [
    {
      city: "Berlin",
      role: "Capital of Web3 & Protocol Devs",
      description: "Home of legendary Solana Hacker Houses, zero-knowledge research groups, and early Anchor contributors.",
      vibe: "Hardcore protocol engineering & open-source infrastructure."
    },
    {
      city: "Munich",
      role: "Enterprise & Hardware Pioneers",
      description: "Top technical universities (TUM), hardware validation testing, and automotive/industrial blockchain pilots.",
      vibe: "Institutional security & high-performance computing."
    },
    {
      city: "Frankfurt",
      role: "Financial Data & Latency Hub",
      description: "Europe's primary internet exchange (DE-CIX) and low-latency validator routing connecting to Jump Firedancer nodes.",
      vibe: "High-frequency DeFi, MEV research & institutional liquidity."
    }
  ];

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono font-bold text-amber-400">GERMAN SOLANA ECOSYSTEM</span>
            <h3 className="text-xl font-bold text-white">Why Germany is the Engineering Backbone of Solana</h3>
            <p className="text-xs text-slate-400">Precision engineering, validator infrastructure, and unmatched developer density.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 font-mono text-xs border border-amber-500/30">
              Superteam Germany 🇩🇪
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {hubs.map((hub) => (
            <div
              key={hub.city}
              className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-500/40 transition-all space-y-3"
            >
              <div className="flex items-center gap-2 text-amber-400">
                <MapPin className="w-4 h-4 shrink-0" />
                <h4 className="font-black text-white text-base">{hub.city}</h4>
              </div>
              <span className="text-[11px] font-mono text-slate-400 block">{hub.role}</span>
              <p className="text-xs text-slate-300 leading-relaxed">{hub.description}</p>
              <div className="pt-2 border-t border-slate-800 text-[11px] text-amber-400/90 font-medium">
                Vibe: {hub.vibe}
              </div>
            </div>
          ))}
        </div>

        {/* Luma Registration Card */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/20 via-slate-900 to-slate-900 border border-amber-500/40 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-black text-white">Join Superteam Germany at Breakpoint 2026</h4>
            <p className="text-xs text-slate-300 max-w-xl">
              Don't miss the biggest gathering of Solana founders, core engineers, and ecosystem funds. Use the official Superteam link to claim your registration pass.
            </p>
          </div>

          <a
            href={lumaUrl}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/25 transition-all flex items-center gap-2 shrink-0"
          >
            <span>Register on Luma Now</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
