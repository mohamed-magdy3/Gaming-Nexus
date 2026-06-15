import { Game, Tournament, LeaderboardPlayer, ActivityPost } from './types';
import cod from './assets/img/cod.webp';
import bf from './assets/img/bf.jpg';
import cp from './assets/img/cp.jpg';
import er from './assets/img/er.jpg';
import nf from './assets/img/nf.jpg';
import codm from './assets/img/codm.jpg';





export const GAMES: Game[] = [
  {
    id: 'cod-black-ops-6',
    title: 'Call of Duty: Black Ops 6',
    category: 'action',
    rating: 4.9,
    description: 'The ultimate signature first-person military shooter. Experience high-octane multiplayer mechanics, a dark mind-bending campaign, and chaotic round-based Zombies.',
    longDescription: 'Subvert everything. Blending signature boots-on-the-ground action with groundbreaking omnidirectional movement chains, Black Ops 6 delivers peak modern tactical warfare. Engage in cinematic mission campaigns or enter the sweating competition boards in 16 brand-new multiplayer maps.',
    coverImage: cod,
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    releaseYear: 2024,
    developer: 'Treyarch / Raven Software',
    genres: ['FPS', 'Action', 'Tactical', 'Competitive'],
    bgGradient: 'from-orange-600/35 via-zinc-900/40 to-black',
    trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    isFeatured: true
  },
  {
    id: 'battlefield-2042',
    title: 'Battlefield 2042',
    category: 'action',
    rating: 4.6,
    description: 'Scale-defying next-generation warfare. Deploy with extensive modern arsenals in massive, fully-destructible maps under dynamic weather patterns.',
    longDescription: 'Take active control of custom armored tanks, sleek defense helicopters, and roaring modern fighter jets. Battlefield 2042 defines legendary squad-based military conquest, changing the landscape of online shooters with massive storm events and dynamic terrain deformation.',
    coverImage: bf,
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    releaseYear: 2021,
    developer: 'DICE / Electronic Arts',
    genres: ['FPS', 'Warfare', 'Action', 'Vehicular'],
    bgGradient: 'from-cyan-600/35 via-slate-900/40 to-black'
  },
  {
    id: 'cyberpunk-2077',
    title: 'Cyberpunk 2077: Phantom Liberty',
    category: 'action',
    rating: 4.8,
    description: 'An immersive cyberpunk world of high-tech danger, cybernetic augmentation, and conspiracy in the walled district of Dogtown.',
    longDescription: 'Become V, a cyber-enhanced mercenary of Night City. Built with responsive katana swordplay, precision smart weapons, and heavy-duty hacking decks, fight your way through corporate security sectors to claim the ultimate cure for your dying neural core.',
    coverImage: cp,
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    releaseYear: 2023,
    developer: 'CD Projekt Red',
    genres: ['RPG', 'Open-World', 'Sci-Fi', 'First-Person'],
    bgGradient: 'from-pink-600/30 via-purple-900/35 to-black'
  },
  {
    id: 'elden-ring',
    title: 'Elden Ring: Shadow of the Erdtree',
    category: 'rpg',
    rating: 4.9,
    description: 'Rise, Tarnished, and explore the Land of Shadow—a world filled with dark sorcery, menacing bosses, and forgotten mythical lore.',
    longDescription: 'Guided by the Empyrean Miquella, cross the majestic Erdtree shadow lines. Master customizable weapon skills, devastating defensive elements, and encounter peak tactical bosses in a beautifully stylized dark fantasy masterpiece.',
    coverImage: er,
    platforms: ['PC', 'PS5', 'Xbox', 'PS4'],
    releaseYear: 2024,
    developer: 'FromSoftware / Bandai Namco',
    genres: ['RPG', 'Action', 'Fantasy', 'Souls-like'],
    bgGradient: 'from-amber-600/30 via-stone-900/35 to-black'
  },
  {
    id: 'nfs-unbound',
    title: 'Need for Speed: Unbound',
    category: 'racing',
    rating: 4.5,
    description: 'Race against high-speed police forces, outsmart street competitors, and prove your driving skill in the Lakeside street racing circuits.',
    longDescription: 'Feel the rush of adrenaline in custom drift rides. Customize elite hyper-tuned muscle cars with visual urban graffiti styles, light-refracting exhaust flames, and customized nitrous triggers to claim the crown of the underground racing scene.',
    coverImage: nf,
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    releaseYear: 2022,
    developer: 'Criterion Games',
    genres: ['Racing', 'Hi-Speed', 'Customization', 'Arcade'],
    bgGradient: 'from-purple-600/35 via-violet-950/40 to-black'
  },
  {
    id: 'cod-warzone-mobile',
    title: 'Call of Duty: Warzone Mobile',
    category: 'mobile',
    rating: 4.7,
    description: 'High-fidelity tactical battle royale optimized for mobile screens. Dominate inside legendary battle arenas like Verdansk or Rebirth Island.',
    longDescription: 'Engineered specifically for custom touch layouts and high-refresh performance. Experience seamless cross-progression, elite weapon customization guns, and intense 120-player lobbies fully fitted in your pocket.',
    coverImage: codm,
    platforms: ['Android', 'iOS'],
    releaseYear: 2024,
    developer: 'Activision Publishing, Inc.',
    genres: ['Mobile', 'FPS', 'Battle-Royale', 'Action'],
    bgGradient: 'from-rose-600/30 via-red-950/35 to-black'
  }
];

export const TOURNAMENTS: Tournament[] = [
  {
    id: 't-1',
    title: 'Black Ops 6 Pro League Launch Cup',
    gameId: 'cod-black-ops-6',
    gameTitle: 'Call of Duty: Black Ops 6',
    prizePool: '$250,000 USD',
    dateTime: '2026-07-15T18:00:00Z',
    registeredTeams: 94,
    maxTeams: 128,
    status: 'upcoming',
    mapMode: 'Search & Destroy (4v4)'
  },
  {
    id: 't-2',
    title: 'Battlefield Conquest Showdown',
    gameId: 'battlefield-2042',
    gameTitle: 'Battlefield 2042',
    prizePool: '$100,000 USD',
    dateTime: '2026-06-25T20:00:00Z',
    registeredTeams: 32,
    maxTeams: 32,
    status: 'live',
    mapMode: 'Conquest Large (64v64)'
  },
  {
    id: 't-3',
    title: 'Elden Lord Speedrun Invitationals',
    gameId: 'elden-ring',
    gameTitle: 'Elden Ring: Shadow of the Erdtree',
    prizePool: '$75,000 USD',
    dateTime: '2026-08-01T15:00:00Z',
    registeredTeams: 142,
    maxTeams: 256,
    status: 'upcoming',
    mapMode: 'Defeat Malenia Level 1 (No Hit)'
  }
];

export const LEADERBOARD_PLAYERS: LeaderboardPlayer[] = [
  {
    rank: 1,
    name: 'Xenon_Hunter',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Xenon_Hunter',
    level: 98,
    xp: 247850,
    mainGame: 'Call of Duty: Black Ops 6',
    badges: ['🥇 Orbit Champ', '⚡ Hyperspeed', '🏆 Alpha Shield'],
    tier: 'Apex'
  },
  {
    rank: 2,
    name: 'Kira_Pulse',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Kira_Pulse',
    level: 95,
    xp: 235123,
    mainGame: 'Battlefield 2042',
    badges: ['⚡ Hyperspeed', '🏁 Track Master', '🔥 Fire-Wall'],
    tier: 'Legend'
  },
  {
    rank: 3,
    name: 'Arcturus_Prime',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Arcturus_Prime',
    level: 92,
    xp: 219640,
    mainGame: 'Cyberpunk 2077: Phantom Liberty',
    badges: ['👑 Samurai Rebel', '📈 Netrunner'],
    tier: 'Diamond'
  },
  {
    rank: 4,
    name: 'HelixMeister',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=HelixMeister',
    level: 89,
    xp: 198255,
    mainGame: 'Elden Ring: Shadow of the Erdtree',
    badges: ['⏱️ Speedlord', '⚔️ Demigod Felled'],
    tier: 'Elite'
  },
  {
    rank: 5,
    name: 'ShadowCat_007',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=ShadowCat_007',
    level: 84,
    xp: 178220,
    mainGame: 'Call of Duty: Warzone Mobile',
    badges: ['👟 Wind Runner', '📱 Mobile Legend'],
    tier: 'Challenger'
  }
];

export const STAGE_ACTIVITIES: ActivityPost[] = [
  {
    id: 'act-1',
    username: 'ZephyrGaming',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=ZephyrGaming',
    status: 'ingame',
    gameName: 'Call of Duty: Black Ops 6',
    content: 'Just smashed my absolute quadra-kill record in the Black Ops 6 competitive qualifiers! The sniper is absolutely god-tier right now with the current damage multipliers. 🔥 Who is down for a lobby in 10 minutes?',
    timestamp: '2 mins ago',
    likes: 42,
    shares: 8
  },
  {
    id: 'act-2',
    username: 'Rippling_Scythe',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Rippling_Scythe',
    status: 'offline',
    content: 'We need to talk about the transport helicopter weight and lift mechanics in Battlefield 2042. Ascent curves seem slightly tighter after yesterday’s balance patch. Is anyone else noticing this or is it just lag?',
    timestamp: '14 mins ago',
    likes: 19,
    shares: 2
  },
  {
    id: 'act-3',
    username: 'Stellar_Overlord',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Stellar_Overlord',
    status: 'online',
    content: 'Anyone here attempting the DLC final boss in Elden Ring: Shadow of the Erdtree without summons? The final phase light wave combos are absolutely devastating. Needs an immediate parry strategy!',
    timestamp: '1 hour ago',
    likes: 31,
    shares: 12
  }
];
