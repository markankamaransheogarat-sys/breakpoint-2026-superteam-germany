import React from 'react';
import { 
  Zap, 
  Smartphone, 
  Share2, 
  Building2, 
  ArrowUpRight 
} from 'lucide-react';

export const BreakpointRoadmap: React.FC = () => {
  const roadmapItems = [
    {
      badge: "THROUGHPUT REVOLUTION",
      title: "Firedancer Mainnet Benchmark",
      description: "Jump Crypto's C++ validator is moving from consensus testing to full mainnet deployment. Witness live multi-threaded block production demonstrations cracking 50,000+ real-world TPS.",
      icon: Zap,
      accent: "text-amber-400 border-amber-500/30 bg-amber-500/10"
    },
    {
      badge: "CONSUMER HARDWARE",
      title: "Solana Mobile Seeker Ecosystem",
      description: "Following 140,000+ pre-orders, Breakpoint 2026 will showcase native crypto handheld apps, Seed Vault hardware biometrics, and fee-free dApp store rollouts.",
      icon: Smartphone,
      accent: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10"
    },
    {
      badge: "WEB3 PRIMITIVES",
      title: "Solana Actions & Blinks Mainstream Adoption",
      description: "How social feeds (X, Reddit, Discord) are converting into one-click checkout and voting rails without ever leaving the website or downloading extensions.",
      icon: Share2,
      accent: "text-purple-400 border-purple-500/30 bg-purple-500/10"
    },
    {
      badge: "INSTITUTIONAL FINANCE",
      title: "RWA & Tokenized Treasury Rails",
      description: "European fintechs and German funds leveraging Solana's sub-second finality to tokenize commercial paper, stablecoins, and private credit trustlessly.",
      icon: Building2,
      accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono font-bold text-amber-400">WHAT TO EXPECT AT BREAKPOINT 2026</span>
            <h3 className="text-xl font-bold text-white">The Defining Breakthroughs of the Solana Ecosystem</h3>
            <p className="text-xs text-slate-400">Real production milestones, not empty keynote promises.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roadmapItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {item.badge}
                  </span>
                  <div className={`p-2 rounded-xl border ${item.accent}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <h4 className="text-base font-bold text-white">{item.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
