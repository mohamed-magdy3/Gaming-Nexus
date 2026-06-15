/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Radio, Calendar, Monitor, Star, CheckCircle, Trophy, Users, ShieldAlert, AlignJustify, X } from 'lucide-react';

import Navbar from './components/Navbar';
import HeroScene from './components/HeroScene';
import DashboardStats from './components/DashboardStats';
import GamesGrid from './components/GamesGrid';
import FeaturedGame from './components/FeaturedGame';
import Tournaments from './components/Tournaments';
import Leaderboards from './components/Leaderboards';
import CommunityHub from './components/CommunityHub';

import { Game } from './types';
import { GAMES } from './data';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  // Dynamic automatic navbar segment highlighting via IntersectionObserver
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px', // Trigger activation near vertical centers
      threshold: 0,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    const sections = ['hero', 'games', 'featured', 'tournaments', 'leaderboards', 'community'];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Smooth-gliding viewport locator
  const handleNavigation = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Compensate for navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="min-h-screen bg-[#04010a] text-white font-sans antialiased overflow-hidden selection:bg-cyan-500 selection:text-black">
      
      {/* Absolute Cinematic Particle/Fog Grid Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Subtle cyan and magenta glow orbs */}
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-[200px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-magenta-500/5 blur-[180px]" />
        {/* Fine scanline visual filter overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,10,36,0)_97%,rgba(0,0,0,0.45)_97%)] [background-size:100%_4px]" />
      </div>

      {/* Transparent Glass Sticky Navbar */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigation} />

      {/* MAIN VIEWPORT BODY CONTAINER */}
      <main className="relative z-10">

        {/* 1. HERO SECTION (HTML + Animated text nested with floating 3D Sentinel Scene) */}
        <section
          id="hero"
          className="relative min-h-screen flex flex-col justify-center items-center pt-24 pb-12 overflow-hidden border-b border-white/5"
        >
          {/* Cyberpunk HUD grid lines */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e113a_1px,transparent_1px)] [background-size:32px_32px] opacity-20 pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left Content Column */}
            <div className="lg:col-span-5 text-left space-y-8 select-none">
              
              {/* Neon Chip Tag */}
              <motion.div
                initial={{ opacity: 0, x: -25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-cyan-500/30 bg-cyan-950/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-mono text-[9px] tracking-[0.25em] text-cyan-300 uppercase font-black">
                  Next-Gen Gaming Protocol
                </span>
              </motion.div>

              {/* Display Headline */}
              <div className="space-y-4">
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="font-display font-black text-5xl sm:text-6xl xl:text-7xl tracking-tighter text-white uppercase leading-none"
                >
                  Enter The <br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-indigo-400 to-magenta-500">
                    Future Of Gaming
                  </span>
                </motion.h1>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="font-sans text-sm sm:text-base text-white/60 leading-relaxed max-w-lg"
                >
                  Discover games, tournaments, communities, and next-generation experiences. Powered by ultra-fast decentralized architecture.
                </motion.p>
              </div>

              {/* Action buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <button
                  id="hero-primary-cta"
                  onClick={() => handleNavigation('games')}
                  className="px-8 py-4 rounded-xl font-mono text-xs font-black tracking-[0.2em] text-black bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 uppercase shadow-lg shadow-cyan-400/15 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  DISCOVER MULTIVERSE
                </button>
                
                <button
                  id="hero-secondary-cta"
                  onClick={() => handleNavigation('tournaments')}
                  className="px-6 py-4 rounded-xl font-mono text-xs font-black tracking-[0.2em] text-white border border-white/10 hover:border-cyan-400 hover:bg-white/5 uppercase transition-all duration-300 cursor-pointer"
                >
                  ACTIVE TOURNAMENTS
                </button>
              </motion.div>

              {/* Telemetry diagnostics footer feed in Hero */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 1.2, delay: 0.6 }}
                className="pt-8 border-t border-white/5 flex gap-8 font-mono text-[9px] text-white/40 uppercase"
              >
                <div>
                  <span className="block text-cyan-400 font-bold">CORE VER:</span>
                  <span className="block mt-0.5">NEXUS_v3.4.11</span>
                </div>
                <div>
                  <span className="block text-magenta-500 font-bold">ENGINE MODE:</span>
                  <span className="block mt-0.5">DIRECTX-CORE-90</span>
                </div>
                <div>
                  <span className="block text-emerald-400 font-bold">SYS_LATENCY:</span>
                  <span className="block mt-0.5">12ms SECURE</span>
                </div>
              </motion.div>

            </div>

            {/* Right Interactive 3D Canvas Column */}
            <div className="lg:col-span-7 h-[600px] lg:h-[700px] w-full flex items-center justify-center relative">
              <HeroScene />
            </div>

          </div>
        </section>

        {/* 2. PLATFORM TELEMETRY STATISTICS BAR */}
        <DashboardStats />

        {/* 3. INTERACTIVE CATALOG (GAMES SHOWCASE) */}
        <GamesGrid onSelectGame={setSelectedGame} />

        {/* 4. DESIGN SHOWCASE (FEATURED GAME DETAILED SUMMARY) */}
        <FeaturedGame game={GAMES[0]} />

        {/* 5. CHAMPIONSHIP ARENAS (TOURNAMENTS) */}
        <Tournaments />

        {/* 6. GLOBAL LEADERBOARDS */}
        <Leaderboards />

        {/* 7. COMMUNITY CHAT DECK */}
        <CommunityHub />

      </main>

      {/* IMPRESSIVE LUXURY FOOTER BRANDING */}
      <footer className="relative bg-[#020106] border-t border-white/5 py-16 z-10 text-left select-none overflow-hidden">
        {/* Fine background details */}
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-cyan-400/5 blur-[80px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            
            {/* Branding Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="relative w-8 h-8 rounded-lg bg-black/40 border border-cyan-400/50 flex items-center justify-center p-1">
                  <span className="font-mono text-cyan-400 font-bold text-sm">N</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-black text-sm tracking-[0.14em] text-white leading-none">NEXUS</span>
                  <span className="font-mono text-[8px] tracking-[0.22em] text-cyan-400 uppercase leading-none mt-1">GAMING</span>
                </div>
              </div>
              <p className="font-sans text-[11px] text-white/40 leading-relaxed">
                The absolute premium apex gaming corporation, paving orbital multi-chain virtual systems, and AAA high-performance realities.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-3">
              <h4 className="font-mono text-[9px] tracking-[0.2em] text-magenta-500 font-bold uppercase">SYSTEM CHANNELS</h4>
              <ul className="space-y-2 font-sans text-xs text-white/60">
                <li className="hover:text-cyan-400 transition-colors cursor-pointer" onClick={() => handleNavigation('games')}>Game Directory Catalog</li>
                <li className="hover:text-cyan-400 transition-colors cursor-pointer" onClick={() => handleNavigation('tournaments')}>Esports Live Arenas</li>
                <li className="hover:text-cyan-400 transition-colors cursor-pointer" onClick={() => handleNavigation('leaderboards')}>Global Node Rankings</li>
                <li className="hover:text-cyan-400 transition-colors cursor-pointer" onClick={() => handleNavigation('community')}>Allied Clans Registry</li>
              </ul>
            </div>

            {/* Legal */}
            <div className="space-y-3">
              <h4 className="font-mono text-[9px] tracking-[0.2em] text-white/40 font-bold uppercase">AUTH CHANNELS</h4>
              <ul className="space-y-2 font-sans text-xs text-white/50">
                <li className="hover:text-white transition-colors cursor-pointer">Security Protocol Policy</li>
                <li className="hover:text-white transition-colors cursor-pointer">Singularity SDK Guild</li>
                <li className="hover:text-white transition-colors cursor-pointer">Developer Console APIs</li>
                <li className="hover:text-white transition-colors cursor-pointer">Platform Hardware Specs</li>
              </ul>
            </div>

            {/* Support Diagnostics */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2.5">
              <h4 className="font-mono text-[8px] tracking-[0.15em] text-[#00ff88] font-bold uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-pulse" />
                <span>NEXUS CLOUD SYSTEM OPERATIONAL</span>
              </h4>
              <p className="font-sans text-[10px] text-white/40 leading-relaxed">
                All shards running fully synced at 99.98% coverage. Security layers powered by core orbital decryption modules.
              </p>
            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[9px] text-white/30 uppercase">
            <span>© 2026 NEXUS GAMING STUDIOS CO. All authorization certificates reserved.</span>
            <div className="flex gap-4">
              <span className="hover:text-cyan-400 transition-colors cursor-pointer">TERMS</span>
              <span className="hover:text-magenta-500 transition-colors cursor-pointer">PRIVACY</span>
              <span className="hover:text-emerald-400 transition-colors cursor-pointer">SOCIETY</span>
            </div>
          </div>
        </div>
      </footer>

      {/* IMMERSIVE DETAILED GAME CONSOLE MODAL OVERLAY (Launches on Game Card click) */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div
            id="game-console-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 w-full h-full z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedGame(null)}
          >
            <motion.div
              id="game-console-modal-content"
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: 'spring', damping: 25 }}
              className={`relative w-full max-w-2xl rounded-2xl bg-gradient-to-b from-[#0e071e]/75 to-black border border-white/10 overflow-hidden shadow-2xl p-6 sm:p-8 text-left space-y-6 md:p-10`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Absolsute close button */}
              <button
                id="modal-close-btn"
                onClick={() => setSelectedGame(null)}
                className="absolute top-6 right-6 p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/20 text-white/50 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Title Header */}
              <div className="space-y-2">
                <span className="font-mono text-[9px] text-cyan-400 tracking-[0.25em] font-black uppercase">
                  {selectedGame.developer} // DEPLOY_LOGIC
                </span>
                
                <h2 className="font-sans font-black text-3xl sm:text-4xl text-white uppercase leading-none">
                  {selectedGame.title}
                </h2>
                
                <div className="flex items-center gap-1.5 pt-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-sans text-xs text-white font-bold">{selectedGame.rating.toFixed(1)}</span>
                  <span className="text-white/30 text-xs px-1">|</span>
                  <span className="font-mono text-[10px] text-white/50 uppercase">{selectedGame.genres.join(', ')}</span>
                </div>
              </div>

              {/* Immersive splash card within modal */}
              <div className="relative aspect-[21/9] w-full rounded-xl overflow-hidden border border-white/5">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
                <img
                  src={selectedGame.coverImage}
                  alt={selectedGame.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Extended narrative details */}
              <div className="space-y-4">
                <h4 className="font-mono text-[10px] tracking-[0.16em] text-white/40 font-black uppercase">
                  MISSION TRANSMISSION
                </h4>
                
                <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed">
                  {selectedGame.longDescription}
                </p>
              </div>

              {/* Diagnostics Grid specs parameters */}
              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6 font-mono text-[10px] text-white/40 uppercase">
                <div>
                  <span className="block text-white/20 font-bold">Platform Interface:</span>
                  <span className="block text-white font-bold mt-1">{selectedGame.platforms.join(', ')}</span>
                </div>
                <div>
                  <span className="block text-white/20 font-bold">Deploy Year:</span>
                  <span className="block text-cyan-400 font-bold mt-1">{selectedGame.releaseYear} EDITION</span>
                </div>
              </div>

              {/* Primary Launch game block */}
              <div className="flex gap-4 pt-4">
                <button
                  id="modal-launch-game-btn"
                  onClick={() => alert(`Synchronizing local nodes ... Deployed client to ${selectedGame.title}. Singularity drive initialized.`)}
                  className="grow py-4 rounded-xl font-mono text-xs font-black tracking-[0.2em] text-black bg-gradient-to-r from-cyan-400 to-magenta-500 text-center uppercase shadow-lg shadow-cyan-400/20 active:scale-98 transition-all duration-200 cursor-pointer"
                >
                  INITIALIZE SINGULARITY
                </button>
                
                <button
                  id="modal-exit-btn"
                  onClick={() => setSelectedGame(null)}
                  className="px-6 py-4 rounded-xl font-mono text-xs font-black tracking-[0.2em] text-white border border-white/10 hover:border-white/20 uppercase transition-all duration-300 cursor-pointer"
                >
                  DISMISS
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
