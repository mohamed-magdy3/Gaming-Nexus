export interface Game {
  id: string;
  title: string;
  category: 'action' | 'rpg' | 'racing' | 'strategy' | 'mobile';
  rating: number;
  description: string;
  longDescription: string;
  coverImage: string;
  platforms: string[];
  releaseYear: number;
  developer: string;
  genres: string[];
  bgGradient: string;
  trailerUrl?: string;
  isFeatured?: boolean;
}

export interface Tournament {
  id: string;
  title: string;
  gameId: string;
  gameTitle: string;
  prizePool: string;
  dateTime: string;
  registeredTeams: number;
  maxTeams: number;
  status: 'upcoming' | 'live' | 'completed';
  mapMode: string;
}

export interface LeaderboardPlayer {
  rank: number;
  name: string;
  avatar: string;
  level: number;
  xp: number;
  mainGame: string;
  badges: string[];
  tier: 'Apex' | 'Legend' | 'Diamond' | 'Elite' | 'Challenger';
}

export interface ActivityPost {
  id: string;
  username: string;
  avatar: string;
  status: 'online' | 'ingame' | 'offline';
  gameName?: string;
  content: string;
  timestamp: string;
  likes: number;
  shares: number;
}
