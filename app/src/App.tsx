import React, { useState } from 'react';
import { 
  Flame, 
  Sparkles, 
  MessageSquare, 
  MapPin, 
  Zap, 
  ExternalLink,
  Share2,
  Calendar
} from 'lucide-react';
import { ContentGenerator } from './components/ContentGenerator';
import { GermanBuildersShowcase } from './components/GermanBuildersShowcase';
import { BreakpointRoadmap } from './components/BreakpointRoadmap';

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function App() {
  const [activeTab, setActiveTab] = useState<'content' | 'germany' | 'roadmap'>('content');
  const lumaUrl = "https://luma.com/breakpoint2026?tk=HYnlfc";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white px-4 py-1.5 text-center text-xs font-bold flex items-center justify-center gap-2">
        <Flame className="w-4 h-4 animate-bounce" />
        <span>Superteam Germany Bounty Submission // Travel Boost for Breakpoint 2026 (6,000 USDG Pool)</span>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 p-0.5 shadow-lg shadow-amber-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-amber-400 font-black">
                🇩🇪
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-black text-white tracking-tight">Breakpoint 2026</h1>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  Superteam Germany
                </span>
              </div>
              <p className="text-[11px] text-slate-400">German Builder Showcase & Content Hub</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('content')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'content'
                  ? 'bg-slate-800 text-amber-400 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Viral Content Studio</span>
            </button>

            <button
              onClick={() => setActiveTab('germany')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'germany'
                  ? 'bg-slate-800 text-amber-400 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>German Ecosystem Hubs</span>
            </button>

            <button
              onClick={() => setActiveTab('roadmap')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'roadmap'
                  ? 'bg-slate-800 text-amber-400 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Breakpoint Breakthroughs</span>
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={lumaUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-4 py-2 rounded-xl shadow-md shadow-amber-500/20 transition-all flex items-center gap-1.5"
            >
              <span>Register on Luma</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mobile Tab Switcher */}
        <div className="flex md:hidden mb-6 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('content')}
            className={`flex-1 py-2 rounded-lg font-bold ${
              activeTab === 'content' ? 'bg-slate-800 text-amber-400' : 'text-slate-400'
            }`}
          >
            Content Studio
          </button>
          <button
            onClick={() => setActiveTab('germany')}
            className={`flex-1 py-2 rounded-lg font-bold ${
              activeTab === 'germany' ? 'bg-slate-800 text-amber-400' : 'text-slate-400'
            }`}
          >
            Germany Hubs
          </button>
          <button
            onClick={() => setActiveTab('roadmap')}
            className={`flex-1 py-2 rounded-lg font-bold ${
              activeTab === 'roadmap' ? 'bg-slate-800 text-amber-400' : 'text-slate-400'
            }`}
          >
            Breakthroughs
          </button>
        </div>

        {activeTab === 'content' && <ContentGenerator />}
        {activeTab === 'germany' && <GermanBuildersShowcase />}
        {activeTab === 'roadmap' && <BreakpointRoadmap />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/80 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-400">Breakpoint 2026 Germany Hub</span>
            <span>•</span>
            <span>Tagging @SuperteamDE & @SolanaEvents</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/markankamaransheogarat-sys/breakpoint-2026-superteam-germany"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub Source</span>
            </a>
            <span>•</span>
            <span className="text-amber-400">German Engineering on Solana</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
