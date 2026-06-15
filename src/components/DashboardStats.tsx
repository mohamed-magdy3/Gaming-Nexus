import React from 'react';
import { Radio, Users, Trophy, Gamepad } from 'lucide-react';

export default function DashboardStats() {
  const stats = [
    {
      id: "stat-1",
      label: "Active Platform Endpoints",
      value: "4,821,504",
      subtext: "nodes active globally",
      icon: Users,
      color: "text-cyan-400",
      glowingBg: "bg-cyan-500/10",
      hudTag: "METRIC_S_END"
    },
    {
      id: "stat-2",
      label: "Sanctioned Tournaments",
      value: "1,452",
      subtext: "championship arenas",
      icon: Trophy,
      color: "text-magenta-500",
      glowingBg: "bg-magenta-500/10",
      hudTag: "METRIC_S_ARE"
    },
    {
      id: "stat-3",
      label: "Deployed franchises",
      value: "12 ACTIVE",
      subtext: "procedural titles ready",
      icon: Gamepad,
      color: "text-amber-500",
      glowingBg: "bg-amber-500/10",
      hudTag: "METRIC_S_TIT"
    },
    {
      id: "stat-4",
      label: "Global Syndicate Nodes",
      value: "1,192,408",
      subtext: "registered corporate clans",
      icon: Radio,
      color: "text-emerald-400",
      glowingBg: "bg-emerald-500/10",
      hudTag: "METRIC_S_CLAN"
    }
  ];

  return (
    <section id="statistics-banner" className="relative py-12 bg-black/80 border-y border-white/5 overflow-hidden">
      {/* Absolute faint grid mesh */}
      <div className="absolute inset-0 bg-[#04010a] pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={item.id}
                className="relative p-6 rounded-2xl bg-[#090416]/40 border border-white/5 backdrop-blur-md overflow-hidden group hover:border-white/10 transition-all duration-300"
              >
                {/* Micro visual alignment corner details */}
                <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/5 group-hover:border-white/20 transition-colors" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/5 group-hover:border-white/20 transition-colors" />

                {/* Micro tech marker code */}
                <span className="absolute top-3 right-3 font-mono text-[7px] text-white/20 tracking-widest font-bold">
                  [{item.hudTag}]
                </span>

                <div className="flex items-center gap-4">
                  {/* Glowing Icon plate */}
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${item.glowingBg} border border-white/5`}>
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>

                  <div className="flex flex-col text-left">
                    <span className="font-mono text-[8px] tracking-[0.25em] text-white/40 uppercase font-black">
                      {item.label}
                    </span>
                    <span className="font-sans font-black text-2xl text-white tracking-tight mt-1 leading-none">
                      {item.value}
                    </span>
                    <span className="font-sans text-[10px] text-white/40 mt-1.5 leading-none">
                      {item.subtext}
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
