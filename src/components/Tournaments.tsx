import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Trophy, Users, Timer, Sparkles, Map, ShieldAlert } from 'lucide-react';
import { Tournament } from '../types';
import { TOURNAMENTS } from '../data';

export default function Tournaments() {
  return (
    <section id="tournaments" className="relative py-24 bg-gradient-to-b from-[#04010a] to-[#080313] overflow-hidden">
      {/* Absolute Decorative Particle Orbs */}
      <div className="absolute top-[20%] left-1/4 w-72 h-72 rounded-full bg-cyan-400/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-10 w-96 h-96 rounded-full bg-magenta-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-magenta-500/20 bg-magenta-950/25 mb-4 animate-[pulse_3s_infinite]">
            <span className="w-1.5 h-1.5 rounded-full bg-magenta-500" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-magenta-400 uppercase">Interactive Arenas</span>
          </div>
          <h2 className="font-sans font-black text-4xl sm:text-5xl tracking-tight text-white mb-4">
            CHAMPIONSHIP <span className="bg-clip-text text-transparent bg-gradient-to-r from-magenta-400 to-amber-500">TOURNAMENTS</span>
          </h2>
          <p className="font-sans text-sm text-white/60 tracking-wide leading-relaxed">
            Squad up, synchronize protocols, and compete for massive secure cryptocurrency allocations in our global sanctioned arenas.
          </p>
        </div>

        {/* Tournaments Grid */}
        <div id="tournaments-cards-grid" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TOURNAMENTS.map((tournament) => (
            <TournamentCard key={tournament.id} tournament={tournament} />
          ))}
        </div>

        {/* Global Pro Bracket Info CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-[#0e071e] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-xl bg-magenta-500/10 border border-magenta-500/30 flex items-center justify-center shrink-0">
              <Trophy className="w-6 h-6 text-magenta-500" />
            </div>
            <div>
              <h4 className="font-sans font-extrabold text-lg text-white">READY TO JOIN THE CHAMPIONS RING?</h4>
              <p className="font-sans text-xs text-white/50 leading-relaxed max-w-lg mt-0.5">
                Register as an individual agent or synchronize your corporate clan to receive priority invitations to major orbital bracket launches.
              </p>
            </div>
          </div>
          
          <button
            id="register-clan-btn"
            className="w-full md:w-auto px-6 py-3 rounded-lg font-mono text-xs font-black tracking-widest text-magenta-400 border border-magenta-500/30 bg-magenta-950/15 uppercase hover:bg-magenta-500 hover:text-white hover:border-transparent transition-all duration-300"
          >
            SYNCHRONIZE CLAN
          </button>
        </div>

      </div>
    </section>
  );
}

// Subcomponent: Live-tracking Countdown Card
function TournamentCard({ tournament }: { tournament: Tournament; key?: string }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(tournament.dateTime) - +new Date();
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isExpired: false,
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, [tournament.dateTime]);

  const capacityPct = (tournament.registeredTeams / tournament.maxTeams) * 100;

  return (
    <div
      id={`tournament-card-${tournament.id}`}
      className="relative flex flex-col justify-between h-[450px] p-6 rounded-2xl bg-[#090416] border border-white/5 hover:border-white/15 transition-all duration-300 group hover:shadow-xl hover:shadow-magenta-500/5"
    >
      {/* Glowing status lamp */}
      <div className="absolute top-6 right-6 flex items-center gap-1.5 px-2 py-0.5 rounded bg-black border border-white/5 font-mono text-[9px] font-black uppercase tracking-wider">
        {tournament.status === 'live' ? (
          <>
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
            <span className="text-red-400">LIVE SPECTATING</span>
          </>
        ) : (
          <>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-400">OPEN PROTOCOL</span>
          </>
        )}
      </div>

      <div className="space-y-6">
        {/* Game category display */}
        <div>
          <span className="font-mono text-[10px] text-magenta-500 tracking-[0.2em] font-black uppercase">
            {tournament.gameTitle}
          </span>
          <h3 className="font-sans font-black text-2xl text-white mt-1 group-hover:text-magenta-400 transition-colors duration-300 leading-tight">
            {tournament.title}
          </h3>
        </div>

        {/* Dynamic Countdown Block */}
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 text-center">
          <div className="flex items-center gap-1 justify-center text-white/50 mb-2">
            <Timer className="w-3.5 h-3.5" />
            <span className="font-mono text-[9px] tracking-widest uppercase">
              {timeLeft.isExpired ? 'ARENA LIVE NOW' : 'T-MINUS CLOCK'}
            </span>
          </div>

          {timeLeft.isExpired ? (
            <div className="font-mono text-2xl font-black text-magenta-400 tracking-wider">
              MATCH IN PROGRESS
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              <div className="text-center">
                <span className="block font-sans text-2xl font-extrabold text-white tracking-tight">
                  {timeLeft.days}
                </span>
                <span className="block font-mono text-[8px] text-white/40 uppercase">Days</span>
              </div>
              <div className="text-center border-l border-white/5">
                <span className="block font-sans text-2xl font-extrabold text-white tracking-tight">
                  {timeLeft.hours.toString().padStart(2, '0')}
                </span>
                <span className="block font-mono text-[8px] text-white/40 uppercase">Hrs</span>
              </div>
              <div className="text-center border-l border-white/5">
                <span className="block font-sans text-2xl font-extrabold text-white tracking-tight">
                  {timeLeft.minutes.toString().padStart(2, '0')}
                </span>
                <span className="block font-mono text-[8px] text-white/40 uppercase">Min</span>
              </div>
              <div className="text-center border-l border-white/5">
                <span className="block font-sans text-2xl font-extrabold text-magenta-500 tracking-tight">
                  {timeLeft.seconds.toString().padStart(2, '0')}
                </span>
                <span className="block font-mono text-[8px] text-white/40 uppercase">Sec</span>
              </div>
            </div>
          )}
        </div>

        {/* Mode / Maps detail */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 font-mono text-xs text-white/60">
            <Map className="w-3.5 h-3.5 text-magenta-500" />
            <span>Map Grid: <strong className="text-white">{tournament.mapMode}</strong></span>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-white/60">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Prize Allocation: <strong className="text-emerald-400 font-bold">{tournament.prizePool}</strong></span>
          </div>
        </div>
      </div>

      {/* Progress & Registration Action */}
      <div className="space-y-4 pt-4 border-t border-white/5">
        
        {/* Fill slider capacity bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[10px] text-white/40">
            <span>REGISTERED SLOTS</span>
            <span className="text-white font-bold">{tournament.registeredTeams} / {tournament.maxTeams} Clans</span>
          </div>
          
          <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${capacityPct}%` }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="h-full bg-gradient-to-r from-magenta-500 to-amber-500 rounded-full"
            />
          </div>
        </div>

        {/* CTA buttons */}
        <button
          id={`reg-btn-${tournament.id}`}
          disabled={capacityPct >= 100}
          className={`w-full py-3 rounded-lg font-mono text-xs font-black tracking-widest text-center uppercase transition-all duration-300 ${
            capacityPct >= 100
              ? 'bg-neutral-800 text-neutral-500 border border-neutral-700 cursor-not-allowed'
              : 'bg-white/5 hover:bg-gradient-to-r hover:from-magenta-500 hover:to-amber-500 hover:text-black border border-white/10 transition-colors duration-300'
          }`}
        >
          {capacityPct >= 100 ? 'REGISTRATION SHUT' : 'LAUNCH REGISTRATION'}
        </button>
      </div>

    </div>
  );
}
