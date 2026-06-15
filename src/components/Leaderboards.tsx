import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Zap, Shield, Search, ChevronRight, Sparkles } from 'lucide-react';
import { LeaderboardPlayer } from '../types';
import { LEADERBOARD_PLAYERS } from '../data';

export default function Leaderboards() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState<string>('All');

  const tiers = ['All', 'Apex', 'Legend', 'Diamond', 'Elite', 'Challenger'];

  const filteredPlayers = LEADERBOARD_PLAYERS.filter((player) => {
    const matchesSearch = player.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          player.mainGame.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTier = selectedTier === 'All' || player.tier === selectedTier;
    return matchesSearch && matchesTier;
  });

  return (
    <section id="leaderboards" className="relative py-24 bg-[#080313] overflow-hidden">
      {/* Dynamic Background Grid Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e1e38_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />
      <div className="absolute top-[40%] -left-36 w-80 h-80 rounded-full bg-cyan-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-950/25 mb-4 animate-[pulse_3s_infinite]">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-cyan-400 uppercase">Apex Leaderboards</span>
          </div>
          <h2 className="font-sans font-black text-4xl sm:text-5xl tracking-tight text-white mb-4">
            GLOBAL AGENT <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-indigo-500">STANDINGS</span>
          </h2>
          <p className="font-sans text-sm text-white/60 tracking-wide leading-relaxed">
            Real-time synchronization of experienced nodes. Gain performance experience to climb tiers and authorize legendary titles.
          </p>
        </div>

        {/* Filter & Search Bar Controls */}
        <div className="mb-10 flex flex-col md:flex-row items-center justify-between gap-6 p-4 rounded-xl bg-white/[0.02] border border-white/5">
          {/* Tier Filters tabs */}
          <div id="ld-tier-filters" className="flex flex-wrap items-center gap-1.5 order-2 md:order-1">
            {tiers.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTier(t)}
                className={`px-3 py-1.5 rounded-lg font-mono text-[10px] tracking-wider uppercase transition-all duration-300 ${
                  selectedTier === t
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-400/30 font-bold'
                    : 'text-white/45 border border-transparent hover:text-white/80'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div id="ld-search-wrap" className="relative w-full md:w-80 order-1 md:order-2">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              id="ld-search-input"
              type="text"
              placeholder="Query Name or Franchise..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs font-mono text-white bg-black/60 rounded-lg border border-white/10 focus:outline-none focus:border-cyan-400/50 transition-colors"
            />
          </div>
        </div>

        {/* Leaderboard Table Grid wrapper */}
        <div className="overflow-x-auto rounded-2xl border border-white/5 bg-[#05020c]/85 backdrop-blur-md shadow-2xl">
          <table className="min-w-full divide-y divide-white/5 table-auto text-left">
            <thead className="bg-white/[0.02] font-mono text-[10px] tracking-[0.14em] text-white/40 uppercase">
              <tr>
                <th className="px-6 py-4 font-black">Rank</th>
                <th className="px-6 py-4 font-black">Agent Core</th>
                <th className="px-6 py-4 font-black">Franchise Mastery</th>
                <th className="px-6 py-4 font-black text-center">Achievements</th>
                <th className="px-6 py-4 font-black">Core Rank</th>
                <th className="px-6 py-4 font-black text-right">Experience (XP)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence mode="popLayout">
                {filteredPlayers.length > 0 ? (
                  filteredPlayers.map((player) => (
                    <motion.tr
                      key={player.rank}
                      id={`leaderboard-row-${player.rank}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="hover:bg-white/[0.02] transition-colors duration-150 group/row"
                    >
                      {/* Rank Position */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-1 font-mono text-sm font-black">
                          {player.rank === 1 ? (
                            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 shadow-[0_0_12px_rgba(234,179,8,0.1)]">
                              01
                            </span>
                          ) : player.rank === 2 ? (
                            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-slate-300/10 border border-slate-300/30 text-slate-300">
                              02
                            </span>
                          ) : player.rank === 3 ? (
                            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-amber-700/10 border border-amber-700/30 text-amber-500">
                              03
                            </span>
                          ) : (
                            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-white/5 text-white/50 border border-transparent">
                              {player.rank.toString().padStart(2, '0')}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Agent Profile */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 rounded-lg bg-[#140b28] border border-white/10 overflow-hidden shrink-0 group-hover/row:border-cyan-400/40 transition-colors">
                            <img
                              src={player.avatar}
                              alt={player.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                            {/* Inner active dot representation */}
                            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#05020c]" />
                          </div>
                          
                          <div className="flex flex-col">
                            <span className="font-sans font-black text-sm text-white group-hover/row:text-cyan-400 transition-colors">
                              {player.name}
                            </span>
                            <span className="font-mono text-[9px] tracking-wider text-white/40 uppercase">
                              Level {player.level}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Mastery Game */}
                      <td className="px-6 py-4 whitespace-nowrap font-mono text-xs text-white/70">
                        {player.mainGame}
                      </td>

                      {/* Badges Chips */}
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <div className="flex items-center justify-center gap-1.5 flex-wrap max-w-xs">
                          {player.badges.map((badge, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 border border-white/5 font-mono text-[9px] text-white/60 tracking-wide hover:border-white/20 hover:text-white transition-all cursor-default"
                            >
                              <span>{badge}</span>
                            </span>
                          ))}
                        </div>
                      </td>

                      {/* Core Rank Tier Category */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-[9px] tracking-widest uppercase font-bold text-center border ${
                          player.tier === 'Apex'
                            ? 'bg-red-500/10 text-red-400 border-red-500/30 shadow-[0_0_12px_rgba(239,68,68,0.1)]'
                            : player.tier === 'Legend'
                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                            : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
                        }`}>
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>{player.tier}</span>
                        </span>
                      </td>

                      {/* EXP Progression */}
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="inline-flex flex-col items-end">
                          <span className="font-mono text-xs font-black text-emerald-400">
                            {player.xp.toLocaleString()} XP
                          </span>
                          
                          {/* EXP bar represent */}
                          <div className="w-24 h-1 rounded bg-white/5 overflow-hidden mt-1.5">
                            <div
                              className="h-full bg-emerald-400 rounded"
                              style={{ width: `${(player.xp % 100000) / 1000}%` }}
                            />
                          </div>
                        </div>
                      </td>

                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-white/40 font-mono text-xs uppercase tracking-widest">
                      SYSTEM ERROR: NO SYNCHRONIZED ARCHIVES FOUND
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}
