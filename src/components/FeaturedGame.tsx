import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Volume2, ShieldAlert, Award, Radio, Monitor, CheckCircle, X } from 'lucide-react';
import { Game } from '../types';

interface FeaturedGameProps {
  game: Game;
}

export default function FeaturedGame({ game }: FeaturedGameProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [counters, setCounters] = useState({
    activePlayers: 1980000,
    tournamentsCount: 64,
    prizePools: 11200000,
    serverLatency: 28,
  });

  // Animated telemetry ticker values
  useEffect(() => {
    const interval = setInterval(() => {
      setCounters((prev) => ({
        activePlayers: prev.activePlayers + Math.floor(Math.random() * 80) - 35,
        tournamentsCount: prev.tournamentsCount,
        prizePools: prev.prizePools + (Math.random() > 0.8 ? 500 : 0),
        serverLatency: Math.max(12, Math.min(45, prev.serverLatency + Math.floor(Math.random() * 3) - 1)),
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <section id="featured" className="relative py-28 bg-[#04010a] overflow-hidden">
      {/* Dynamic Grid Background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#ff0055_0.5px,transparent_0.5px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-1/4 bg-gradient-to-b from-black to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-1/4 bg-gradient-to-t from-black to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-[1px] bg-gradient-to-r from-transparent to-magenta-500" />
          <span className="font-mono text-xs tracking-[0.3em] text-magenta-500 uppercase font-black">Featured Launch</span>
          <div className="w-4 h-4 rounded-full border border-magenta-500 flex items-center justify-center p-0.5 animate-spin">
            <Radio className="w-full h-full text-magenta-500" />
          </div>
          <div className="grow h-[1px] bg-gradient-to-r from-magenta-500 to-transparent" />
        </div>

        {/* Cinematic Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Banner Media Column */}
          <div className="lg:col-span-6 relative group transform hover:scale-[1.01] transition-transform duration-500">
            {/* Ambient Backlight Glow */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-magenta-500 to-cyan-400 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-all duration-500" />
            
            {/* Cinematic frame block */}
            <div className="relative aspect-[16/9] w-full bg-black rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-black/80">
              <img
                src={game.coverImage}
                alt={game.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Play Video Trigger Overlay */}
              <div
                onClick={() => setModalOpen(true)}
                className="absolute inset-0 bg-black/50 backdrop-blur-[1px] flex items-center justify-center cursor-pointer transition-opacity duration-300 group-hover:bg-black/35"
              >
                <div className="relative flex items-center justify-center">
                  {/* Glowing core waves */}
                  <div className="absolute w-20 h-20 rounded-full bg-cyan-400/20 blur-md animate-ping" />
                  <div className="absolute w-16 h-16 rounded-full bg-magenta-500/25 blur-sm animate-[pulse_2s_infinite]" />
                  <div className="relative w-14 h-14 rounded-full bg-black/60 border border-cyan-400 flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:border-white">
                    <Play className="w-5 h-5 text-cyan-400 fill-cyan-400 translate-x-0.5 group-hover:text-white" />
                  </div>
                </div>
              </div>

              {/* Status flag bottom bar */}
              <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-md bg-black/75 backdrop-blur-md border border-white/10 font-mono text-[9px] tracking-widest text-white/80">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>MULTIVERSE CLOUD SERVICES ONLINE</span>
              </div>
            </div>
          </div>

          {/* Core Lore Description Details Column */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-sans font-black text-5xl sm:text-6xl tracking-tighter text-white leading-none uppercase">
              {game.title}
            </h1>
            
            <div className="flex gap-2">
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/5 font-mono text-[10px] tracking-wider text-white/70">
                UE5 NEXT-GEN GRAPHICS
              </span>
              <span className="px-2.5 py-1 rounded bg-cyan-950/40 border border-cyan-500/20 font-mono text-[10px] tracking-wider text-cyan-400">
                ORBITAL ZERO-G FIGHT
              </span>
            </div>

            <p className="font-sans text-sm text-white/75 leading-relaxed">
              {game.longDescription}
            </p>

            {/* Platform compatibility */}
            <div className="flex flex-wrap items-center gap-6 py-2 border-y border-white/5 font-mono text-xs">
              <div className="flex items-center gap-2 text-white/50">
                <Monitor className="w-4 h-4 text-cyan-400" />
                <span>Engine Platform: <strong className="text-white">PC, PS5, XBOX SERIES X</strong></span>
              </div>
              <div className="flex items-center gap-2 text-white/50">
                <CheckCircle className="w-4 h-4 text-magenta-500" />
                <span>Release Status: <strong className="text-emerald-400">LIVE READY</strong></span>
              </div>
            </div>

            {/* Custom Stat Grid widgets */}
            <div id="featured-stats-grid" className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-center">
                <span className="block font-sans text-xl font-black text-cyan-400 tracking-tight">
                  {(counters.activePlayers / 1000000).toFixed(2)}M
                </span>
                <span className="block font-mono text-[8px] tracking-widest text-white/40 uppercase mt-1">
                  Peak Online
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-center">
                <span className="block font-sans text-xl font-black text-magenta-500 tracking-tight">
                  {counters.tournamentsCount}+
                </span>
                <span className="block font-mono text-[8px] tracking-widest text-white/40 uppercase mt-1">
                  Daily Arenas
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-center">
                <span className="block font-sans text-xl font-black text-white tracking-tight">
                  {(counters.prizePools / 1000000).toFixed(1)}M
                </span>
                <span className="block font-mono text-[8px] tracking-widest text-white/40 uppercase mt-1">
                  Distributed
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-center">
                <span className="block font-sans text-xl font-black text-emerald-400 tracking-tight">
                  {counters.serverLatency}ms
                </span>
                <span className="block font-mono text-[8px] tracking-widest text-white/40 uppercase mt-1">
                  Core Ping
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                id="ft-play-now"
                className="px-8 py-4 rounded-xl font-mono text-xs font-black tracking-[0.2em] text-black bg-gradient-to-r from-cyan-400 to-magenta-500 uppercase overflow-hidden hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-cyan-500/10 cursor-pointer"
              >
                DEPLOY PROTOCOL
              </button>
              
              <button
                id="ft-watch-trailer"
                onClick={() => setModalOpen(true)}
                className="px-6 py-4 rounded-xl font-mono text-xs font-black tracking-[0.2em] text-white border border-white/10 hover:border-cyan-400 hover:bg-white/5 uppercase transition-all duration-300 cursor-pointer"
              >
                WATCH DOCUMENTARY
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Cinematic Modal Trailer Viewer */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            id="featured-trailer-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 w-full h-full z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              id="featured-trailer-modal-content"
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative w-full max-w-4xl rounded-2xl bg-black border border-cyan-500/20 overflow-hidden shadow-2xl shadow-cyan-400/20"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header bar */}
              <div className="flex items-center justify-between px-6 py-4 bg-[#080313] border-b border-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="font-mono text-xs tracking-widest text-cyan-400 font-bold uppercase">
                    AETHER VANGUARD // HOLO_TRAILER_112_B
                  </span>
                </div>
                <button
                  id="featured-trailer-close"
                  onClick={() => setModalOpen(false)}
                  className="p-1.5 rounded-md hover:bg-white/5 text-white/50 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Video body iframe container */}
              <div className="relative aspect-[16/9] w-full bg-black">
                {/* Embedded YouTube video setup representing cybergame layout */}
                <iframe
                  title="Featured Game Trailer"
                  src={`${game.trailerUrl}?autoplay=1&mute=1`}
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Subtitle footer feedback bar */}
              <div className="px-6 py-4 bg-[#080aa] font-mono text-[9px] text-white/40 tracking-wider uppercase text-center border-t border-white/5">
                © Nexus Gaming Studios . Singularity drives online . Access credentials strictly confidential
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
