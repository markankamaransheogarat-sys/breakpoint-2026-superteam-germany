import React, { useState } from 'react';
import { 
  Sparkles, 
  Copy, 
  Check, 
  Video, 
  ExternalLink, 
  MessageSquare, 
  Share2,
  Flame,
  Award
} from 'lucide-react';

export const ContentGenerator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'thread' | 'video' | 'qrt'>('thread');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const lumaUrl = "https://luma.com/breakpoint2026?tk=HYnlfc";
  const superteamTweetUrl = "https://x.com/SuperteamDE/status/2110642401895194874?s=2010:03";

  const threadTweets = [
    {
      id: "t1",
      number: 1,
      tag: "THE HOOK // GERMANY TO BREAKPOINT",
      text: `Germany has always been the world's powerhouse of precision engineering. In Web3, that same precision is building the backbone of Solana. 🇩🇪⚡️

From the Berlin Hacker House alumni to the validator nodes powering Firedancer benchmarks, the German Solana scene is unmatched.

That’s why I am beyond hyped for Breakpoint 2026 with @SuperteamDE and @SolanaEvents!

Here is why this year's Breakpoint is historic — and why you need to be there: 🧵👇`
    },
    {
      id: "t2",
      number: 2,
      tag: "WHY BREAKPOINT 2026 MATTERS",
      text: `1/ Why Breakpoint isn't just another crypto conference:

Most conferences are corporate talk-shops. Breakpoint is where the actual code ships.

• Firedancer transitioning to mainnet scale (>50,000 TPS)
• Solana Mobile Seeker delivering native crypto handhelds to millions
• Actions & Blinks turning every link on the internet into a decentralized payment rail

This is where the next decade of global consumer finance gets deployed live on stage.`
    },
    {
      id: "t3",
      number: 3,
      tag: "THE SUPERTEAM GERMANY COMMUNITY",
      text: `2/ The @SuperteamDE community factor 🇩🇪

If you’ve ever hung out with the German Solana crew in Berlin, Munich, or Frankfurt, you know the energy: zero hype, 100% relentless execution.

Meeting the builders in person, comparing notes on Rust Anchor architectures, and scheming new dApps over German pretzels and coffee is an unfair advantage for any founder.

The Superteam network turns solo hackers into venture-backed protocol teams.`
    },
    {
      id: "t4",
      number: 4,
      tag: "PERSONAL MISSION & WHAT I'M BUILDING",
      text: `3/ What our team is bringing to Breakpoint 2026 🛠

We’ve been building autonomous trading agents, high-frequency liquidity routing engines, and trustless milestone escrows on Solana.

Breakpoint is where we’re connecting with ecosystem allocators, testing low-latency RPC integrations, and onboarding the first wave of institutional liquidity providers.`
    },
    {
      id: "t5",
      number: 5,
      tag: "CALL TO ACTION & REGISTRATION",
      text: `4/ Don't sit on the sidelines while history gets built.

Whether you're a senior Rust dev, an aspiring founder, or a community power user, Breakpoint 2026 will change your trajectory in Web3.

👉 Secure your spot and register here now: ${lumaUrl}

Huge shoutout to @SuperteamDE and @SolanaEvents for supercharging European builders. Let’s make Breakpoint 2026 legendary! 🚀🔥`
    }
  ];

  const qrtText = `Germany's engineering precision meets the highest throughput blockchain on earth. 🇩🇪⚡️

Hyped to see @SuperteamDE and @SolanaEvents supercharging creators and builders heading to Breakpoint 2026!

If you are building the future of financial rails, register now: ${lumaUrl}

See you on the ground in Breakpoint! 🚀`;

  const videoScript = `[SCENE 1: FAST-PACED INTRO - 0:00 to 0:10]
(Visual: Close-up of terminal compiling Rust code, then cutting to dynamic Solana Breakpoint logo)
Voiceover: "What happens when German engineering precision meets the fastest blockchain in the world? You get Breakpoint 2026."

[SCENE 2: THE ECOSYSTEM LEAP - 0:10 to 0:25]
(Visual: Quick stats on screen: 50,000+ TPS, Firedancer, Solana Mobile Seeker, Blinks)
Voiceover: "We're not talking about promises or roadmaps anymore. We're talking about Firedancer hitting mainnet, millions of Solana mobile devices in pockets, and Internet-native payments happening in 400 milliseconds."

[SCENE 3: THE SUPERTEAM GERMANY ANGLE - 0:25 to 0:42]
(Visual: Photos/clips from Superteam Germany Berlin hacker events, community meetups)
Voiceover: "The team at Superteam Germany (@SuperteamDE) has been quietly assembling some of the sharpest Rust engineers, quant traders, and dApp architects in Europe. Being in the room with this crew at Breakpoint is an unfair advantage for any developer."

[SCENE 4: CALL TO ACTION - 0:42 to 0:60]
(Visual: Luma registration QR code and URL on screen: https://luma.com/breakpoint2026?tk=HYnlfc)
Voiceover: "Don't watch from Twitter while history ships. Grab your ticket at the Luma link below, join @SuperteamDE and @SolanaEvents, and I will see you at Breakpoint 2026!"`;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            SUPERTEAM GERMANY // TRAVEL BOOST 2026
          </span>
          <span className="text-xs text-slate-400">15 Winners • 400 USDG Each • Deadline: Oct 25</span>
        </div>
        <h2 className="text-2xl font-black text-white mb-2">
          Breakpoint 2026 Content Studio & Viral Campaign Hub
        </h2>
        <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
          High-energy viral campaign highlighting the German builder community, technical innovations (Firedancer, Seeker, Blinks), and official Luma registration.
        </p>

        {/* Verification Checklist */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 text-xs font-semibold">
          <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 flex items-center gap-1.5">
            <span className="text-emerald-400">✓</span>
            <span>Tag: @SuperteamDE</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 flex items-center gap-1.5">
            <span className="text-emerald-400">✓</span>
            <span>Tag: @SolanaEvents</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 flex items-center gap-1.5">
            <span className="text-emerald-400">✓</span>
            <span>Luma CTA Link</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 flex items-center gap-1.5">
            <span className="text-emerald-400">✓</span>
            <span>Video & QRT Ready</span>
          </div>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex bg-slate-900 p-1.5 rounded-2xl border border-slate-800 gap-2">
        <button
          onClick={() => setActiveTab('thread')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'thread'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Original Viral Thread (5 Tweets)</span>
        </button>

        <button
          onClick={() => setActiveTab('qrt')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'qrt'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Share2 className="w-4 h-4" />
          <span>Quote Retweet (QRT Post)</span>
        </button>

        <button
          onClick={() => setActiveTab('video')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'video'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Video className="w-4 h-4" />
          <span>60-Sec Video Script (Favored by Judges)</span>
        </button>
      </div>

      {/* Tab 1: Thread */}
      {activeTab === 'thread' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center px-1 text-xs text-slate-400">
            <span>Ready-to-publish 5-part high-engagement thread</span>
            <button
              onClick={() => copyToClipboard(threadTweets.map(t => `${t.number > 1 ? `${t.number}/ ` : ''}${t.text}`).join('\n\n---\n\n'), 'all_thread')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold transition-colors"
            >
              {copiedId === 'all_thread' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedId === 'all_thread' ? 'Copied Full Thread!' : 'Copy Entire Thread'}</span>
            </button>
          </div>

          {threadTweets.map((t) => (
            <div
              key={t.id}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 font-mono text-xs font-bold flex items-center justify-center">
                    {t.number}
                  </span>
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                    {t.tag}
                  </span>
                </div>

                <button
                  onClick={() => copyToClipboard(t.text, t.id)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs transition-colors"
                >
                  {copiedId === t.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 text-[11px]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="text-[11px]">Copy</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-sm text-slate-200 whitespace-pre-line leading-relaxed font-sans pl-8">
                {t.text}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: QRT */}
      {activeTab === 'qrt' && (
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h3 className="text-base font-bold text-white">Quote Retweet of Superteam Germany Post</h3>
              <p className="text-xs text-slate-400">Target post: {superteamTweetUrl}</p>
            </div>
            <a
              href={superteamTweetUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold flex items-center gap-1.5"
            >
              <span>Open Tweet on X</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-sm text-slate-200 whitespace-pre-line font-sans leading-relaxed">
            {qrtText}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => copyToClipboard(qrtText, 'qrt')}
              className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs transition-colors"
            >
              {copiedId === 'qrt' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedId === 'qrt' ? 'QRT Text Copied!' : 'Copy QRT Text'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: Video Script */}
      {activeTab === 'video' && (
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                  FAVORED BY JUDGES
                </span>
                <h3 className="text-base font-bold text-white">60-Second Video / Reel / Short Teleprompter Script</h3>
              </div>
              <p className="text-xs text-slate-400 mt-1">High-energy delivery designed for TikTok, X Video, and Instagram Reels.</p>
            </div>

            <button
              onClick={() => copyToClipboard(videoScript, 'video')}
              className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs transition-colors shrink-0"
            >
              {copiedId === 'video' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedId === 'video' ? 'Script Copied!' : 'Copy Video Script'}</span>
            </button>
          </div>

          <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-line">
            {videoScript}
          </div>
        </div>
      )}
    </div>
  );
};
