import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Heart, Send, Users, ShieldAlert, Sparkles, Radio, Calendar } from 'lucide-react';
import { ActivityPost } from '../types';
import { STAGE_ACTIVITIES } from '../data';

export default function CommunityHub() {
  const [feed, setFeed] = useState<ActivityPost[]>(STAGE_ACTIVITIES);
  const [newPostText, setNewPostText] = useState('');
  const [factions, setFactions] = useState([
    { id: 'f-1', name: 'CYBER CLAW SYNDICATE', members: 12480, joined: false, bio: 'Melee slasher enthusiasts based in Shatter City.' },
    { id: 'f-2', name: 'ORBITAL DREADNOUGHTS', members: 8430, joined: false, bio: 'Tactical fleet strategists and Asteroid miners.' },
    { id: 'f-3', name: 'HYPER-GRAVITY RACERS', members: 15900, joined: true, bio: 'Adrenaline junkies riding light-refracting circuits.' },
  ]);

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    const post: ActivityPost = {
      id: `act-${Date.now()}`,
      username: 'Guest_Agent',
      avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Guest_Agent',
      status: 'online',
      content: newPostText,
      timestamp: 'Just now',
      likes: 0,
      shares: 0,
    };

    setFeed([post, ...feed]);
    setNewPostText('');
  };

  const handleLike = (id: string) => {
    setFeed(feed.map(item => item.id === id ? { ...item, likes: item.likes + 1 } : item));
  };

  const toggleFactionJoin = (id: string) => {
    setFactions(factions.map(fac => fac.id === id ? { ...fac, joined: !fac.joined, members: fac.joined ? fac.members - 1 : fac.members + 1 } : fac));
  };

  return (
    <section id="community" className="relative py-24 bg-gradient-to-b from-[#080313] to-[#04010a] overflow-hidden">
      {/* Decorative Cyber Grid Graphic */}
      <div className="absolute top-[40%] right-[-100px] w-96 h-96 rounded-full bg-magenta-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-950/25 mb-4 animate-[pulse_3s_infinite]">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-cyan-400 uppercase">Interactive Hub</span>
          </div>
          <h2 className="font-sans font-black text-4xl sm:text-5xl tracking-tight text-white mb-4">
            COMMUNITY <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-magenta-500">INTERLINK</span>
          </h2>
          <p className="font-sans text-sm text-white/60 tracking-wide leading-relaxed">
            Synchronize networks. Share layout clips, recruit deck commanders, and engage with live transmissions from surrounding sectors.
          </p>
        </div>

        {/* Cinematic Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Factions/Groups (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl bg-[#080313]/90 border border-white/5 space-y-5">
              <div className="flex items-center gap-2.5 pb-4 border-b border-white/5">
                <Users className="w-5 h-5 text-cyan-400" />
                <h3 className="font-mono text-xs tracking-[0.15em] text-white font-black uppercase">
                  ACTIVE SYNDICATES
                </h3>
              </div>

              <div id="syndicates-list" className="space-y-4">
                {factions.map((fac) => (
                  <div key={fac.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans font-bold text-xs text-white leading-tight">
                        {fac.name}
                      </span>
                      
                      <button
                        onClick={() => toggleFactionJoin(fac.id)}
                        className={`px-3 py-1 rounded font-mono text-[9px] tracking-wider uppercase transition-all duration-300 ${
                          fac.joined
                            ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                            : 'bg-white/5 text-white/60 border border-transparent hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {fac.joined ? 'SYNCED' : 'ALIGN'}
                      </button>
                    </div>
                    
                    <p className="font-sans text-[10px] text-white/40 mt-1 lines-clamp-2">
                      {fac.bio}
                    </p>
                    
                    <div className="font-mono text-[9px] text-cyan-400/50 mt-2">
                      {fac.members.toLocaleString()} aligned nodes
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Micro Event Deck Calendar */}
            <div className="p-6 rounded-2xl bg-[#080313]/90 border border-white/5 space-y-4">
              <div className="flex items-center gap-2.5 pb-4 border-b border-white/5">
                <Calendar className="w-4 h-4 text-magenta-500" />
                <h3 className="font-mono text-xs tracking-[0.14em] text-white font-black uppercase">
                  UPCOMING HOLO-DISCUSS
                </h3>
              </div>
              
              <div className="p-3 bg-magenta-550/10 border border-magenta-500/20 rounded-xl">
                <span className="font-mono text-[9px] text-magenta-500 font-bold block">[ JUN 28 | 19:00 UTC ]</span>
                <span className="font-sans font-black text-xs text-white block mt-0.5">METAVERSE SPEEDRUN TECH DEEPDIVE</span>
                <p className="font-sans text-[10px] text-white/40 mt-1">Interlink conference with Neon Overdrive dev crew.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Live feed updates (8 cols) */}
          <div className="lg:col-span-8 p-6 rounded-2xl bg-[#080313]/90 border border-white/5 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/5">
              <div className="flex items-center gap-2.5">
                <Radio className="w-5 h-5 text-emerald-400 animate-pulse" />
                <h3 className="font-mono text-xs tracking-[0.15em] text-white font-black uppercase">
                  LIVE DECK FEED
                </h3>
              </div>
              <span className="font-mono text-[9px] tracking-widest text-[#00ff88] uppercase bg-emerald-950/30 border border-emerald-400/20 px-2.5 py-1 rounded">
                SECURE CONSOLE LINKED
              </span>
            </div>

            {/* Posting text box */}
            <form onSubmit={handlePostSubmit} id="feed-post-form" className="flex flex-col gap-3">
              <textarea
                id="feed-textarea"
                placeholder="Transmit a state status payload..."
                value={newPostText}
                onChange={(e) => setNewPostText(e.target.value)}
                rows={3}
                className="w-full p-4 rounded-xl bg-black/60 border border-white/10 text-sm font-sans text-white placeholder-white/30 focus:outline-none focus:border-cyan-400/50 transition-colors resize-none"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  id="feed-submit"
                  className="px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black font-mono text-xs font-black tracking-widest uppercase flex items-center gap-2 transition-all duration-200"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>TRANSMIT STATE</span>
                </button>
              </div>
            </form>

            {/* Feed Streams */}
            <div id="deck-stream-list" className="space-y-4 pt-2">
              <AnimatePresence mode="popLayout">
                {feed.map((post) => (
                  <motion.div
                    key={post.id}
                    id={`post-node-${post.id}`}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="p-5 rounded-xl bg-white/[0.015] border border-white/5 space-y-3 relative group"
                  >
                    {/* Header bar metadata */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#140b28] border border-white/5 overflow-hidden shrink-0">
                          <img
                            src={post.avatar}
                            alt={post.username}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1.5">
                            <span className="font-sans font-black text-xs text-white group-hover:text-cyan-400 transition-colors">
                              {post.username}
                            </span>
                            {post.status === 'ingame' && (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-cyan-950/50 border border-cyan-400/20 text-[8px] font-mono text-cyan-300 font-bold uppercase">
                                IN: {post.gameName}
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-[9px] text-white/30 mt-0.5">{post.timestamp}</span>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <p className="font-sans text-xs text-white/80 leading-relaxed pl-1.5 border-l border-white/5">
                      {post.content}
                    </p>

                    {/* Likes/Social actions toolbar */}
                    <div className="flex items-center gap-4 pt-2 pl-1.5 font-mono text-[10px] text-white/40">
                      <button
                        onClick={() => handleLike(post.id)}
                        className="flex items-center gap-1.5 hover:text-red-400 transition-colors group/like"
                      >
                        <Heart className="w-3.5 h-3.5 group-hover/like:fill-red-400" />
                        <span>{post.likes}</span>
                      </button>
                      
                      <button className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Reply</span>
                      </button>
                    </div>

                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
