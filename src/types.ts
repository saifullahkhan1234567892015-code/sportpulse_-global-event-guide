export interface League {
  id: string;
  name: string;
  type: 'country' | 'club' | 'franchise' | 'tour';
  seasonDates: string;
  location?: string;
  teams: string[];
  players: { name: string; team: string; rank: number; stats: string }[];
  rankings: { position: number; name: string; points: number; change: 'up' | 'down' | 'stable' }[];
  fixtures: {
    id: string;
    homeTeam: string;
    awayTeam: string;
    date: string;
    time: string;
    venue: string;
    stage: string;
  }[];
}

export interface SportCategory {
  id: string;
  name: string;
  image: string;
  seasonDates: string;
  location?: string;
  teams: string[];
  players: { name: string; team: string; rank: number; stats: string }[];
  rankings: { position: number; name: string; points: number; change: 'up' | 'down' | 'stable' }[];
  fixtures: {
    id: string;
    homeTeam: string;
    awayTeam: string;
    date: string;
    time: string;
    venue: string;
    stage: string;
  }[];
  leagues?: League[];
}

export interface GlobalEvent {
  id: string;
  title: string;
  sport: string;
  year: number;
  dates: string;
  location: string;
  image: string;
  description: string;
  highlightAction?: string;
  timeline: { title: string; date: string; description: string }[];
}

export interface NewsArticle {
  id: string;
  title: string;
  sport: string;
  summary: string;
  content: string;
  date: string;
  image: string;
  readTime: string;
  trending: boolean;
}

export interface LiveMatch {
  id: string;
  sport: string;
  competition: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: string;
  awayScore: string;
  status: 'LIVE' | 'UPCOMING' | 'FINISHED';
  timeElapsed?: string;
  summaryText?: string;
  stats: { label: string; homeValue: string | number; awayValue: string | number }[];
  venue: string;
  image: string;
}

export interface UserNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'reminder' | 'score' | 'news';
}

export interface UserProfile {
  name: string;
  favoriteSports: string[];
  notificationsEnabled: boolean;
  reminders: string[]; // List of fixture or event IDs the user has set reminders for
}
