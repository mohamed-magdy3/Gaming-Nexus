import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Shield, Smartphone, Laptop, Gamepad } from 'lucide-react';
import { Game } from '../types';
import { GAMES } from '../data';

export default function GamesGrid({ onSelectGame }: { onSelectGame: (game: Game) => void }) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Games' },
    { id: 'action', label: 'Action' },
    { id: 'rpg', label: 'RPG' },
    { id: 'racing', label: 'Racing' },
    { id: 'strategy', label: 'Strategy' },
    { id: 'mobile', label: 'Mobile' },
  ];

  const filteredGames = activeCategory === 'all'
    ? GAMES
    : GAMES.filter(game => game.category === activeCategory);

  return (
    <section id="games" className="relative py-24 bg-black/40 overflow-hidden">
      {/* Background Decorative Vector Accent */}
      <div className="absolute top-[30%] -right-48 w-96 h-96 rounded-full bg-magenta-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] -left-48 w-96 h-96 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-950/25 mb-4 animate-[pulse_3s_infinite]">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-cyan-400 uppercase">Interactive Catalog</span>
          </div>
          <h2 className="font-sans font-black text-4xl sm:text-5xl tracking-tight text-white mb-4">
            DISCOVER THE <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-magenta-500">NEXUS MULTIVERSE</span>
          </h2>
          <p className="font-sans text-sm text-white/60 tracking-wide leading-relaxed">
            High-fidelity mechanics, persistent virtual economies, and breathtaking world building. Select a franchise to deploy.
          </p>
        </div>

        {/* Tab Filters */}
        <div id="games-category-filters" className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`relative px-5 py-2.5 rounded-lg font-mono text-xs tracking-widest uppercase transition-all duration-300 border ${
                activeCategory === cat.id
                  ? 'border-cyan-500 bg-cyan-950/30 text-cyan-400 font-bold shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                  : 'border-white/5 bg-white/5 text-white/50 hover:border-white/20 hover:text-white'
              }`}
            >
              <span className="relative z-10">{cat.label}</span>
              {activeCategory === cat.id && (
                <span className="absolute inset-0 bg-cyan-500/10 rounded-lg blur-sm pointer-events-none" />
              )}
            </button>
          ))}
        </div>

        {/* Display Grid */}
        <motion.div
          id="games-catalog-grid"
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredGames.map((game) => (
              <GameCard key={game.id} game={game} onSelect={onSelectGame} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

// Subcomponent: GameCard with custom 3D mouse hover tilt
interface GameCardProps {
  game: Game;
  onSelect: (game: Game) => void;
  key?: string;
}

function GameCard({ game, onSelect }: GameCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [shineStyle, setShineStyle] = useState<React.CSSProperties>({});

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'pc':
        return <Laptop className="w-3.5 h-3.5" />;
      case 'android':
      case 'ios':
      case 'iphone':
        return <Smartphone className="w-3.5 h-3.5" />;
      default:
        return <Gamepad className="w-3.5 h-3.5" />;
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Mouse coords relative to card starting from card center
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Normalize and convert to maximum rotation angles
    const degX = -(mouseY / (height / 2)) * 12; // Max 12 deg
    const degY = (mouseX / (width / 2)) * 12;

    setRotateX(degX);
    setRotateY(degY);

    // Dynamic light shine layer following cursor coordinates
    const shineX = ((e.clientX - rect.left) / width) * 100;
    const shineY = ((e.clientY - rect.top) / height) * 100;
    setShineStyle({
      background: `radial-gradient(circle at ${shineX}% ${shineY}%, rgba(255, 255, 255, 0.12) 0%, transparent 60%)`,
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setShineStyle({});
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col h-[460px] rounded-2xl bg-[#080313] border border-white/5 overflow-hidden transition-all duration-300 hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-cyan-400/10 cursor-pointer group"
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: 'preserve-3d',
      }}
      onClick={() => onSelect(game)}
    >
      {/* Absolute Dynamic Shine Layer */}
      <div className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-300 opacity-0 group-hover:opacity-100" style={shineStyle} />

      {/* Frame thumbnail block */}
      <div className="relative h-[220px] w-full overflow-hidden shrink-0">
        {/* Glow backdrop overlay tailored per category/meta gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080313] to-transparent z-10" />
        
        {/* Cover Image */}
        <img
          src={game.coverImage}
          alt={game.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Rating Floating Badge */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="font-mono text-xs text-white/90 font-bold">{game.rating.toFixed(1)}</span>
        </div>

        {/* Release tag */}
        <div className="absolute top-4 left-4 z-20 px-2 py-0.5 rounded bg-cyan-950/85 backdrop-blur-md border border-cyan-400/30">
          <span className="font-mono text-[9px] tracking-wider text-cyan-300 font-black uppercase">{game.releaseYear}</span>
        </div>
      </div>

      {/* Content wrapper */}
      <div className="p-6 flex flex-col justify-between grow">
        <div className="space-y-3">
          {/* Platforms Row */}
          <div className="flex items-center gap-2 mb-1">
            {game.platforms.map((platform, index) => (
              <span
                key={index}
                className="flex items-center gap-1 text-[10px] font-mono text-white/40 bg-white/5 border border-white/5 px-2 py-1 rounded"
              >
                {getPlatformIcon(platform)}
                <span>{platform}</span>
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="font-sans font-extrabold text-xl text-white group-hover:text-cyan-400 transition-colors duration-300 line-clamp-1">
            {game.title}
          </h3>

          {/* Abstract */}
          <p className="font-sans text-xs text-white/50 leading-relaxed line-clamp-3">
            {game.description}
          </p>
        </div>

        {/* Card CTA Footer with sliding arrow */}
        <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-2">
          <span className="font-mono text-[9px] tracking-[0.2em] text-cyan-400 uppercase font-black">
            {game.developer}
          </span>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(game);
            }}
            className="flex items-center gap-1 text-xs font-mono tracking-wider text-white bg-white/5 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-magenta-500 hover:border-transparent px-3 py-1.5 rounded-lg border border-white/10 transition-all duration-300"
          >
            <span>LAUNCH DEPLOY</span>
            <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
