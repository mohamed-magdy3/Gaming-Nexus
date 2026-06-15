import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Menu, X, Radio, Trophy, Users, LayoutDashboard, Compass } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home', icon: Compass },
    { id: 'games', label: 'Games', icon: Shield },
    { id: 'featured', label: 'Featured', icon: Radio },
    { id: 'tournaments', label: 'Tournaments', icon: Trophy },
    { id: 'leaderboards', label: 'Leaderboard', icon: LayoutDashboard },
    { id: 'community', label: 'Community', icon: Users },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav
      id="nexus-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-black/75 backdrop-blur-md border-white/10 shadow-lg shadow-black/50 py-3'
          : 'bg-transparent border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <div
            id="navbar-logo"
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => handleLinkClick('hero')}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500 rounded-lg blur-md opacity-30 group-hover:opacity-70 transition-all duration-300" />
              <div className="relative w-10 h-10 rounded-lg bg-black/40 border border-cyan-400 flex items-center justify-center p-1.5 transition-transform duration-300 group-hover:scale-105">
                <Shield className="w-full h-full text-cyan-400 stroke-[1.5]" />
              </div>
            </div>
            
            <div className="flex flex-col">
              <span className="font-sans font-black text-lg tracking-[0.15em] text-white leading-none">
                NEXUS
              </span>
              <span className="font-mono text-[9px] tracking-[0.25em] text-cyan-400 uppercase leading-none mt-1">
                GAMING
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div id="desktop-nav-items" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative px-4 py-2 rounded-md font-mono text-xs tracking-wider transition-all duration-300 flex items-center gap-2 uppercase overflow-hidden ${
                    isActive
                      ? 'text-cyan-400 font-medium'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 stroke-[2]" />
                  <span>{item.label}</span>
                  
                  {isActive && (
                    <motion.div
                      layoutId="activeGlow"
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-cyan-400 to-magenta-500 shadow-sm shadow-cyan-400"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Connect Button / CTAs */}
          <div id="navbar-ctas" className="hidden md:flex items-center gap-4">
            <button
              id="nav-connect-wallet-btn"
              className="relative px-5 py-2.5 rounded-lg border border-cyan-500/30 text-xs font-mono font-bold tracking-widest text-cyan-400 bg-cyan-950/20 uppercase transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-950/40 hover:text-white hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
              <span className="relative z-10">ENTER METAVERSE</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden">
            <button
              id="mobile-nav-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-white/70 hover:text-white focus:outline-none focus:ring-1 focus:ring-cyan-500"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/95 border-b border-white/10 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-link-${item.id}`}
                    onClick={() => handleLinkClick(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg border font-mono text-sm tracking-widest uppercase transition-all duration-300 ${
                      isActive
                        ? 'bg-cyan-950/40 text-cyan-400 border-cyan-500/30 font-bold'
                        : 'border-transparent text-white/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-cyan-400" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              
              <div className="pt-4 border-t border-white/10">
                <button
                  id="mobile-connect-wallet-btn"
                  className="w-full flex items-center justify-center py-3 px-4 rounded-lg bg-gradient-to-r from-cyan-500 to-magenta-500 text-white font-mono text-sm tracking-widest uppercase font-bold shadow-lg shadow-cyan-500/20"
                >
                  ENTER METAVERSE
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
