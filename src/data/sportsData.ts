import { SportCategory, GlobalEvent, NewsArticle, LiveMatch, UserNotification, UserProfile } from '../types';

export const SPORT_CATEGORIES: SportCategory[] = [
  {
    id: 'football',
    name: 'Football (FIFA World Cup 2026)',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800',
    seasonDates: 'June 11 – July 19, 2026 (Summer Tournament)',
    location: 'United States, Canada, & Mexico',
    teams: ['Argentina', 'France', 'Brazil', 'England', 'Spain', 'Portugal', 'United States', 'Mexico', 'Germany', 'Japan'],
    players: [
      { name: 'Lionel Messi', team: 'Argentina', rank: 1, stats: '7 Goals, 3 Assists (Reigning World Cup MVP)' },
      { name: 'Kylian Mbappé', team: 'France', rank: 2, stats: '8 Goals, 2 Assists (Golden Boot Contender)' },
      { name: 'Jude Bellingham', team: 'England', rank: 3, stats: '4 Goals, 5 Assists (Midfield Maestro)' },
      { name: 'Vinícius Júnior', team: 'Brazil', rank: 4, stats: '6 Goals, 4 Assists (Wing Wizard)' },
      { name: 'Lamine Yamal', team: 'Spain', rank: 5, stats: '3 Goals, 7 Assists (Young Star Recordholder)' }
    ],
    rankings: [
      { position: 1, name: 'Argentina', points: 1860, change: 'up' },
      { position: 2, name: 'France', points: 1845, change: 'down' },
      { position: 3, name: 'Spain', points: 1785, change: 'up' },
      { position: 4, name: 'England', points: 1760, change: 'stable' },
      { position: 5, name: 'Brazil', points: 1755, change: 'down' }
    ],
    fixtures: [
      {
        id: 'fb-fixture-1',
        homeTeam: 'Argentina',
        awayTeam: 'France',
        date: '2026-06-15',
        time: '18:00',
        venue: 'SoFi Stadium, Los Angeles',
        stage: 'FIFA World Cup 2026 Group Stage'
      },
      {
        id: 'fb-fixture-2',
        homeTeam: 'United States',
        awayTeam: 'Mexico',
        date: '2026-06-18',
        time: '20:00',
        venue: 'Estadio Azteca, Mexico City',
        stage: 'FIFA World Cup 2026 Group Stage'
      },
      {
        id: 'fb-fixture-3',
        homeTeam: 'Spain',
        awayTeam: 'Germany',
        date: '2026-06-22',
        time: '15:00',
        venue: 'MetLife Stadium, New Jersey',
        stage: 'FIFA World Cup 2026 Group Stage'
      }
    ],
    leagues: [
      {
        id: 'fb-league-wc',
        name: '🏆 FIFA World Cup 2026',
        type: 'country',
        seasonDates: 'June 11 – July 19, 2026',
        location: 'United States, Canada, & Mexico',
        teams: ['Argentina', 'France', 'Brazil', 'England', 'Spain', 'Germany', 'Japan', 'United States'],
        players: [
          { name: 'Lionel Messi', team: 'Argentina', rank: 1, stats: '7 Goals, 3 Assists (Reigning World Cup MVP)' },
          { name: 'Kylian Mbappé', team: 'France', rank: 2, stats: '8 Goals, 2 Assists (Golden Boot Contender)' },
          { name: 'Lamine Yamal', team: 'Spain', rank: 3, stats: '3 Goals, 7 Assists (Young Star Recordholder)' }
        ],
        rankings: [
          { position: 1, name: 'Argentina', points: 1860, change: 'up' },
          { position: 2, name: 'France', points: 1845, change: 'down' },
          { position: 3, name: 'Spain', points: 1785, change: 'up' }
        ],
        fixtures: [
          {
            id: 'fb-fixture-1',
            homeTeam: 'Argentina',
            awayTeam: 'France',
            date: '2026-06-15',
            time: '18:00',
            venue: 'SoFi Stadium, Los Angeles',
            stage: 'FIFA World Cup 2026 Group Stage'
          },
          {
            id: 'fb-fixture-2',
            homeTeam: 'United States',
            awayTeam: 'Mexico',
            date: '2026-06-18',
            time: '20:00',
            venue: 'Estadio Azteca, Mexico City',
            stage: 'FIFA World Cup 2026 Group Stage'
          }
        ]
      },
      {
        id: 'fb-league-epl',
        name: '🦁 English Premier League',
        type: 'club',
        seasonDates: 'August 2026 – May 2027',
        location: 'United Kingdom (England)',
        teams: ['Manchester City', 'Arsenal', 'Liverpool', 'Aston Villa', 'Chelsea', 'Manchester United'],
        players: [
          { name: 'Erling Haaland', team: 'Manchester City', rank: 1, stats: '27 Goals, 5 Assists (Golden Boot Leader)' },
          { name: 'Mohamed Salah', team: 'Liverpool', rank: 2, stats: '18 Goals, 10 Assists (Anfield King)' },
          { name: 'Cole Palmer', team: 'Chelsea', rank: 3, stats: '22 Goals, 11 Assists (Chelsea Young Star)' }
        ],
        rankings: [
          { position: 1, name: 'Manchester City', points: 91, change: 'up' },
          { position: 2, name: 'Arsenal', points: 89, change: 'stable' },
          { position: 3, name: 'Liverpool', points: 82, change: 'down' }
        ],
        fixtures: [
          {
            id: 'epl-fixture-1',
            homeTeam: 'Manchester City',
            awayTeam: 'Arsenal',
            date: '2026-05-18',
            time: '16:00',
            venue: 'Etihad Stadium, Manchester',
            stage: 'Matchday 38 - Championship Decider'
          },
          {
            id: 'epl-fixture-2',
            homeTeam: 'Liverpool',
            awayTeam: 'Manchester United',
            date: '2026-05-10',
            time: '14:30',
            venue: 'Anfield, Liverpool',
            stage: 'Matchday 37 - Northwest Derby'
          }
        ]
      },
      {
        id: 'fb-league-ucl',
        name: '🇪🇺 UEFA Champions League',
        type: 'club',
        seasonDates: 'September 2026 – May 2027',
        location: 'Europe (UEFA region)',
        teams: ['Real Madrid', 'Bayern Munich', 'Inter Milan', 'Barcelona', 'Paris Saint-Germain', 'Bayer Leverkusen'],
        players: [
          { name: 'Vinícius Júnior', team: 'Real Madrid', rank: 1, stats: '6 Goals, 5 Assists (UCL MVP Candidate)' },
          { name: 'Harry Kane', team: 'Bayern Munich', rank: 2, stats: '8 Goals, 1 Assist (Top Scorer)' },
          { name: 'Florian Wirtz', team: 'Bayer Leverkusen', rank: 3, stats: '5 Goals, 6 Assists (German Sensation)' }
        ],
        rankings: [
          { position: 1, name: 'Real Madrid', points: 24, change: 'stable' },
          { position: 2, name: 'Bayern Munich', points: 21, change: 'up' },
          { position: 3, name: 'Inter Milan', points: 20, change: 'up' }
        ],
        fixtures: [
          {
            id: 'ucl-fixture-1',
            homeTeam: 'Real Madrid',
            awayTeam: 'Bayern Munich',
            date: '2026-05-30',
            time: '21:00',
            venue: 'Allianz Arena, Munich',
            stage: 'UEFA Champions League Final'
          }
        ]
      }
    ]
  },
  {
    id: 'cricket',
    name: 'Cricket',
    image: 'https://images.unsplash.com/photo-1540747737956-378724044432?auto=format&fit=crop&q=80&w=800',
    seasonDates: 'Year-Round Tours & Global Tournaments (2026-2028)',
    location: 'India, Australia, South Africa, England, West Indies',
    teams: ['India', 'Australia', 'England', 'South Africa', 'New Zealand', 'Pakistan', 'West Indies', 'Sri Lanka'],
    players: [
      { name: 'Virat Kohli', team: 'India', rank: 1, stats: 'Average: 58.6, 80 International 100s' },
      { name: 'Steve Smith', team: 'Australia', rank: 2, stats: 'Average: 57.1, 32 Test Centuries' },
      { name: 'Kane Williamson', team: 'New Zealand', rank: 3, stats: 'Average: 54.9, 29 Test Centuries' },
      { name: 'Babar Azam', team: 'Pakistan', rank: 4, stats: 'Average: 48.2, 31 International 100s' },
      { name: 'Travis Head', team: 'Australia', rank: 5, stats: 'Strike Rate: 134.5 in ODIs, World Cup MVP' }
    ],
    rankings: [
      { position: 1, name: 'Australia', points: 124, change: 'up' },
      { position: 2, name: 'India', points: 120, change: 'down' },
      { position: 3, name: 'England', points: 115, change: 'stable' },
      { position: 4, name: 'South Africa', points: 108, change: 'up' },
      { position: 5, name: 'New Zealand', points: 102, change: 'down' }
    ],
    fixtures: [
      {
        id: 'cr-fixture-1',
        homeTeam: 'India',
        awayTeam: 'Australia',
        date: '2026-06-10',
        time: '14:30',
        venue: 'Narendra Modi Stadium, Ahmedabad',
        stage: 'T20 World Cup Super 8s'
      },
      {
         id: 'cr-fixture-2',
         homeTeam: 'England',
         awayTeam: 'South Africa',
         date: '2026-06-14',
         time: '11:00',
         venue: 'Lord’s, London',
         stage: 'Test Series - 1st Test'
      },
      {
         id: 'cr-fixture-3',
         homeTeam: 'Pakistan',
         awayTeam: 'India',
         date: '2026-06-25',
         time: '15:00',
         venue: 'Dubai International Cricket Stadium, UAE',
         stage: 'Asia Cup Qualifier'
      }
    ],
    leagues: [
      {
        id: 'cr-league-intl',
        name: '🏆 ICC T20 World Cup',
        type: 'country',
        seasonDates: 'February – March 2026',
        location: 'India & Sri Lanka',
        teams: ['India', 'Australia', 'England', 'Pakistan', 'South Africa', 'New Zealand'],
        players: [
          { name: 'Virat Kohli', team: 'India', rank: 1, stats: 'Runs: 420, SR: 145.2' },
          { name: 'Travis Head', team: 'Australia', rank: 2, stats: 'SR: 172.4, World Cup MVP Contender' },
          { name: 'Babar Azam', team: 'Pakistan', rank: 3, stats: 'Runs: 380, Classy Anchor' }
        ],
        rankings: [
          { position: 1, name: 'Australia', points: 124, change: 'up' },
          { position: 2, name: 'India', points: 120, change: 'down' },
          { position: 3, name: 'England', points: 115, change: 'stable' }
        ],
        fixtures: [
          {
            id: 'cr-fixture-1',
            homeTeam: 'India',
            awayTeam: 'Australia',
            date: '2026-06-10',
            time: '14:30',
            venue: 'Narendra Modi Stadium, Ahmedabad',
            stage: 'T20 World Cup Super 8s'
          },
          {
            id: 'cr-fixture-3',
            homeTeam: 'Pakistan',
            awayTeam: 'India',
            date: '2026-06-25',
            time: '15:00',
            venue: 'Dubai International Cricket Stadium, UAE',
            stage: 'Group Stage Clash'
          }
        ]
      },
      {
        id: 'cr-league-ipl',
        name: '🏏 Indian Premier League (IPL)',
        type: 'franchise',
        seasonDates: 'March – May 2026',
        location: 'India',
        teams: ['Mumbai Indians', 'Chennai Super Kings', 'Kolkata Knight Riders', 'Royal Challengers Bengaluru', 'Gujarat Titans', 'Sunrisers Hyderabad'],
        players: [
          { name: 'Heinrich Klaasen', team: 'Sunrisers Hyderabad', rank: 1, stats: '540 Runs, Strike Rate: 188.4' },
          { name: 'Jasprit Bumrah', team: 'Mumbai Indians', rank: 2, stats: '20 Wickets, Economy: 6.2' },
          { name: 'Yashasvi Jaiswal', team: 'Rajasthan Royals', rank: 3, stats: '480 Runs, Rapid Opener' }
        ],
        rankings: [
          { position: 1, name: 'Kolkata Knight Riders', points: 20, change: 'stable' },
          { position: 2, name: 'Sunrisers Hyderabad', points: 18, change: 'up' },
          { position: 3, name: 'Rajasthan Royals', points: 16, change: 'down' }
        ],
        fixtures: [
          {
            id: 'ipl-fixture-1',
            homeTeam: 'Chennai Super Kings',
            awayTeam: 'Mumbai Indians',
            date: '2026-05-24',
            time: '19:30',
            venue: 'M. A. Chidambaram Stadium, Chennai',
            stage: 'IPL 2026 Grand Final'
          }
        ]
      }
    ]
  },
  {
    id: 'tennis',
    name: 'Tennis',
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=800',
    seasonDates: 'ATP & WTA Tours (Grand Slams January - September)',
    location: 'Melbourne, Paris, London, New York',
    teams: ['Individual Sport (ATP / WTA Circuit)'],
    players: [
      { name: 'Carlos Alcaraz', team: 'Spain', rank: 1, stats: '5 Grand Slams, 14 ATP Titles' },
      { name: 'Jannik Sinner', team: 'Italy', rank: 2, stats: '3 Grand Slams, 16 ATP Titles' },
      { name: 'Novak Djokovic', team: 'Serbia', rank: 3, stats: '24 Grand Slams, All-Time Leader' },
      { name: 'Iga Świątek', team: 'Poland', rank: 4, stats: '5 Grand Slams, 22 WTA Titles' },
      { name: 'Aryna Sabalenka', team: 'Neutral', rank: 5, stats: '3 Grand Slams, Hard Court Queen' }
    ],
    rankings: [
      { position: 1, name: 'Carlos Alcaraz', points: 10340, change: 'up' },
      { position: 2, name: 'Jannik Sinner', points: 9890, change: 'down' },
      { position: 3, name: 'Novak Djokovic', points: 7210, change: 'stable' },
      { position: 4, name: 'Daniil Medvedev', points: 6100, change: 'up' },
      { position: 5, name: 'Alexander Zverev', points: 5850, change: 'down' }
    ],
    fixtures: [
      {
        id: 'tn-fixture-1',
        homeTeam: 'Carlos Alcaraz',
        awayTeam: 'Jannik Sinner',
        date: '2026-07-12',
        time: '14:00',
        venue: 'Centre Court, Wimbledon',
        stage: 'Men\'s Championships Finals'
      },
      {
        id: 'tn-fixture-2',
        homeTeam: 'Iga Świątek',
        awayTeam: 'Aryna Sabalenka',
        date: '2026-09-08',
        time: '16:00',
        venue: 'Arthur Ashe Stadium, New York',
        stage: 'US Open Women\'s Quarterfinals'
      }
    ],
    leagues: [
      {
        id: 'tn-league-slams',
        name: '🎾 Grand Slams (Major Tournaments)',
        type: 'tour',
        seasonDates: 'Year-Round majors',
        location: 'Global (Melbourne, Paris, London, US)',
        teams: ['ATP Elite Players Association'],
        players: [
          { name: 'Carlos Alcaraz', team: 'Spain', rank: 1, stats: '5 Grand Slam Trophies' },
          { name: 'Jannik Sinner', team: 'Italy', rank: 2, stats: '3 Grand Slam Trophies' },
          { name: 'Novak Djokovic', team: 'Serbia', rank: 3, stats: '24 Historical Slams' }
        ],
        rankings: [
          { position: 1, name: 'Carlos Alcaraz', points: 10340, change: 'up' },
          { position: 2, name: 'Jannik Sinner', points: 9890, change: 'down' }
        ],
        fixtures: [
          {
            id: 'tn-fixture-1',
            homeTeam: 'Carlos Alcaraz',
            awayTeam: 'Jannik Sinner',
            date: '2026-07-12',
            time: '14:00',
            venue: 'Centre Court, Wimbledon',
            stage: 'Wimbledon Men\'s Finals'
          }
        ]
      }
    ]
  },
  {
    id: 'basketball',
    name: 'Basketball',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=800',
    seasonDates: 'NBA Season October - June, FIBA Cups Summers',
    location: 'United States, Canada, China, France, Spain',
    teams: ['Boston Celtics', 'Los Angeles Lakers', 'Golden State Warriors', 'Denver Nuggets', 'Miami Heat', 'Milwaukee Bucks', 'Phoenix Suns', 'Dallas Mavericks'],
    players: [
      { name: 'Nikola Jokić', team: 'Denver Nuggets', rank: 1, stats: '26.4 PPG, 12.4 RPG, 9.0 APG, 3x MVP' },
      { name: 'Luka Dončić', team: 'Dallas Mavericks', rank: 2, stats: '33.9 PPG, 9.2 RPG, 9.8 APG' },
      { name: 'Giannis Antetokounmpo', team: 'Milwaukee Bucks', rank: 3, stats: '30.4 PPG, 11.5 RPG, 6.5 APG' },
      { name: 'Shai Gilgeous-Alexander', team: 'Oklahoma City Thunder', rank: 4, stats: '30.1 PPG, 5.5 RPG, 6.2 APG' },
      { name: 'Victor Wembanyama', team: 'San Antonio Spurs', rank: 5, stats: '21.4 PPG, 10.6 RPG, 3.6 BPG, DPOY' }
    ],
    rankings: [
      { position: 1, name: 'Boston Celtics', points: 85, change: 'up' },
      { position: 2, name: 'Denver Nuggets', points: 82, change: 'down' },
      { position: 3, name: 'Oklahoma City Thunder', points: 79, change: 'up' },
      { position: 4, name: 'Minnesota Timberwolves', points: 76, change: 'stable' },
      { position: 5, name: 'Dallas Mavericks', points: 75, change: 'up' }
    ],
    fixtures: [
      {
        id: 'bk-fixture-1',
        homeTeam: 'Boston Celtics',
        awayTeam: 'Dallas Mavericks',
        date: '2026-06-12',
        time: '21:00',
        venue: 'TD Garden, Boston',
        stage: 'NBA Finals - Game 5'
      },
      {
        id: 'bk-fixture-2',
        homeTeam: 'Denver Nuggets',
        awayTeam: 'Los Angeles Lakers',
        date: '2026-06-28',
        time: '18:30',
        venue: 'Ball Arena, Denver',
        stage: 'Summer Showdown'
      }
    ],
    leagues: [
      {
        id: 'bk-league-nba',
        name: '🏀 NBA (National Basketball Association)',
        type: 'club',
        seasonDates: 'October – June 2026',
        location: 'USA & Canada',
        teams: ['Boston Celtics', 'Denver Nuggets', 'Dallas Mavericks', 'Oklahoma City', 'Milwaukee Bucks'],
        players: [
          { name: 'Nikola Jokić', team: 'Denver Nuggets', rank: 1, stats: '26.4 PPG, 12.4 RPG, 3x MVP' },
          { name: 'Luka Dončić', team: 'Dallas Mavericks', rank: 2, stats: '33.9 PPG, 9.8 APG, Elite Scorer' }
        ],
        rankings: [
          { position: 1, name: 'Boston Celtics', points: 85, change: 'up' },
          { position: 2, name: 'Denver Nuggets', points: 82, change: 'down' }
        ],
        fixtures: [
          {
            id: 'bk-fixture-1',
            homeTeam: 'Boston Celtics',
            awayTeam: 'Dallas Mavericks',
            date: '2026-06-12',
            time: '21:00',
            venue: 'TD Garden, Boston',
            stage: 'NBA Finals - Game 5'
          }
        ]
      },
      {
        id: 'bk-league-euro',
        name: '🇪🇺 EuroLeague Basketball',
        type: 'club',
        seasonDates: 'October – May 2026',
        location: 'Europe',
        teams: ['Real Madrid', 'Panathinaikos', 'Olympiacos', 'Fenerbahce', 'Barcelona', 'Monaco'],
        players: [
          { name: 'Kendrick Nunn', team: 'Panathinaikos', rank: 1, stats: '16.0 PPG, Shot Creator' },
          { name: 'Facundo Campazzo', team: 'Real Madrid', rank: 2, stats: '6.5 APG, Maestro Guard' }
        ],
        rankings: [
          { position: 1, name: 'Real Madrid', points: 27, change: 'stable' },
          { position: 2, name: 'Panathinaikos', points: 26, change: 'up' }
        ],
        fixtures: [
          {
            id: 'euro-fixture-1',
            homeTeam: 'Real Madrid',
            awayTeam: 'Panathinaikos',
            date: '2026-05-24',
            time: '20:00',
            venue: 'Uber Arena, Berlin',
            stage: 'EuroLeague Championship Final'
          }
        ]
      }
    ]
  },
  {
    id: 'olympics',
    name: 'Olympics & Athletics',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800',
    seasonDates: 'Winter Games 2026, Summer Games 2028',
    location: 'Milano-Cortina (Italy), Los Angeles (USA)',
    teams: ['USA Track & Field', 'Team GB Athletics', 'Jamaica Sprint Squad', 'China Gymnastics National Team', 'Kenya Long Distance Team'],
    players: [
      { name: 'Noah Lyles', team: 'USA Athletics', rank: 1, stats: '100m Time: 9.79s, 200m Time: 19.31s' },
      { name: 'Mikaela Shiffrin', team: 'USA Alpine Skiing', rank: 2, stats: '97 World Cup Alpine Wins' },
      { name: 'Simone Biles', team: 'USA Gymnastics', rank: 3, stats: '11 Olympic Medals, Greatest Of All Time' },
      { name: 'Faith Kipyegon', team: 'Kenya distance', rank: 4, stats: '1500m World Record: 3:49.04' },
      { name: 'Leon Marchand', team: 'France Swimming', rank: 5, stats: '4 Gold Medals, Paris Olympic Records' }
    ],
    rankings: [
      { position: 1, name: 'United States', points: 126, change: 'up' },
      { position: 2, name: 'China', points: 91, change: 'stable' },
      { position: 3, name: 'Japan', points: 45, change: 'up' },
      { position: 4, name: 'Australia', points: 53, change: 'stable' },
      { position: 5, name: 'France', points: 64, change: 'down' }
    ],
    fixtures: [
      {
        id: 'ol-fixture-1',
        homeTeam: 'Men\'s 100m Sprint',
        awayTeam: 'Lyles vs Thompson vs Tebogo',
        date: '2028-07-30',
        time: '21:30',
        venue: 'LA Memorial Coliseum, Los Angeles',
        stage: 'Olympic Games Final'
      },
      {
        id: 'ol-fixture-2',
        homeTeam: 'Mixed Ski Slalom',
        awayTeam: 'Alpine Championship Athletes',
        date: '2026-02-14',
        time: '10:00',
        venue: 'Cortina d\'Ampezzo Slopestyle, Italy',
        stage: 'Winter Olympics Finals'
      }
    ],
    leagues: [
      {
        id: 'ol-league-winter',
        name: '❄️ Milano Cortina 2026 Winter Games',
        type: 'country',
        seasonDates: 'Feb 6 – Feb 22, 2026',
        location: 'Milano & Cortina d\'Ampezzo, Italy',
        teams: ['USA Winter Team', 'Norway Skiing Squad', 'Germany Bobsled Duo', 'Canada Hockey National Team'],
        players: [
          { name: 'Mikaela Shiffrin', team: 'USA Alpine Skiing', rank: 1, stats: '97 Slalom Alpine Cup Gold Medals' },
          { name: 'Johannes Thingnes Bø', team: 'Norway Biathlon', rank: 2, stats: '5 Gold Medals, Dominant Biathlete' }
        ],
        rankings: [
          { position: 1, name: 'Norway', points: 16, change: 'up' },
          { position: 2, name: 'Germany', points: 12, change: 'stable' },
          { position: 3, name: 'United States', points: 10, change: 'up' }
        ],
        fixtures: [
          {
            id: 'ol-fixture-2',
            homeTeam: 'Mixed Ski Slalom',
            awayTeam: 'Alpine Championship Athletes',
            date: '2026-02-14',
            time: '10:00',
            venue: 'Cortina d\'Ampezzo Slopestyle, Italy',
            stage: 'Winter Olympics Finals'
          }
        ]
      },
      {
        id: 'ol-league-summer',
        name: '☀️ Los Angeles 2028 Summer Games',
        type: 'country',
        seasonDates: 'July 14 – July 30, 2028',
        location: 'Los Angeles, California, USA',
        teams: ['USA Track & Field', 'China Gymnastics Group', 'Jamaica Sprinters Squad', 'France Swimming Team'],
        players: [
          { name: 'Noah Lyles', team: 'USA Athletics', rank: 1, stats: '100m Personal Record: 9.79s' },
          { name: 'Simone Biles', team: 'USA Gymnastics', rank: 2, stats: '30+ Combined World/Olympic Medals' }
        ],
        rankings: [
          { position: 1, name: 'United States', points: 126, change: 'up' },
          { position: 2, name: 'China', points: 91, change: 'stable' }
        ],
        fixtures: [
          {
            id: 'ol-fixture-1',
            homeTeam: 'Men\'s 100m Sprint',
            awayTeam: 'Lyles vs Thompson vs Tebogo',
            date: '2028-07-30',
            time: '21:30',
            venue: 'LA Memorial Coliseum, Los Angeles',
            stage: 'Olympic Games Final'
          }
        ]
      }
    ]
  }
];

export const GLOBAL_EVENTS: GlobalEvent[] = [
  {
    id: 'events-milano-winter-2026',
    title: 'Milano Cortina Winter Olympic Games 2026',
    sport: 'Olympics & Athletics',
    year: 2026,
    dates: 'February 6 – 22, 2026',
    location: 'Milano & Cortina d’Ampezzo, Italy',
    image: 'https://images.unsplash.com/photo-1482867996988-2faec3cbb4f9?auto=format&fit=crop&q=80&w=800',
    description: 'Bringing back the winter spectacle to Europe, Milano-Cortina promises state-of-the-art downhill tracks, iconic arenas, and a breathtaking snow festival under the Italian Alps.',
    highlightAction: 'Opening Ceremony on Feb 6th',
    timeline: [
      { title: 'Grand Opening Ceremony', date: '2026-02-06', description: 'Held at San Siro Stadium in Milano, celebrating Italian winter sports heritage.' },
      { title: 'Figure Skating & Speedskating Medals', date: '2026-02-12', description: 'Thrilling races on the ice rings and perfect choreographies.' },
      { title: 'Alpine Skiing Downhill Showdowns', date: '2026-02-18', description: 'Mikaela Shiffrin and other world elite downhillers attack the Cortina trails.' },
      { title: 'Closing Ceremony & Handover', date: '2026-02-22', description: 'Traditional winter flame is hand-passed to the French Alps 2030 organizers.' }
    ]
  },
  {
    id: 'events-fifa-world-cup-2026',
    title: 'FIFA Men\'s World Cup 2026',
    sport: 'Football',
    year: 2026,
    dates: 'June 11 – July 19, 2026',
    location: 'United States, Canada, and Mexico (16 Cities)',
    image: 'https://images.unsplash.com/photo-1624891897755-c5159fee0f09?auto=format&fit=crop&q=80&w=800',
    description: 'The first-ever 48-team World Cup Tournament in history. Stretched across North America, the biggest festival of world football features 104 matches, concluding inside the MetLife Stadium in New Jersey.',
    highlightAction: 'Opening Match at Estadio Azteca, Mexico City',
    timeline: [
      { title: 'Opening Match', date: '2026-06-11', description: 'Estadio Azteca, Mexico City, hosts the world premiere.' },
      { title: 'USA Team Debut Match', date: '2026-06-12', description: 'Team USA kicks off group play inside SoFi Stadium, Los Angeles.' },
      { title: 'Round of 32 Extravaganza', date: '2026-06-28', description: 'Unforgiving single-elimination battles ignite across America.' },
      { title: 'World Cup Grand Finals', date: '2026-07-19', description: 'MetLife Stadium in New Jersey hosts the crowning of the 2026 world kings.' }
    ]
  },
  {
    id: 'events-t20-worldcup-2026',
    title: 'ICC Men\'s T20 World Cup 2026',
    sport: 'Cricket',
    year: 2026,
    dates: 'February – March 2026',
    location: 'India & Sri Lanka',
    image: 'https://images.unsplash.com/photo-1540747737956-378724044432?auto=format&fit=crop&q=80&w=800',
    description: 'Twenty short-format national teams meet on subcontinent dust pitches. The fast-paced tournament travels between major stadia of India and scenic Sri Lankan vistas.',
    highlightAction: 'Historic Finals in Eden Gardens',
    timeline: [
      { title: 'Subcontinent Qualifiers Group Stage', date: '2026-02-08', description: 'Twenty nations split across Colombo and Mumbai groups.' },
      { title: 'Super 8 Stadium Battles', date: '2026-02-20', description: 'Intense short-over cricket with rapid powerplays.' },
      { title: 'Grand Finale Showcase', date: '2026-03-08', description: 'World championship final at the legendary Eden Gardens, Kolkata.' }
    ]
  },
  {
    id: 'events-ipl-2027',
    title: 'Tata IPL - Indian Premier League 2027',
    sport: 'Cricket',
    year: 2027,
    dates: 'March 25 – May 28, 2027',
    location: 'India (Home & Away)',
    image: 'https://images.unsplash.com/photo-1531415080295-5a79bcdd7cc5?auto=format&fit=crop&q=80&w=800',
    description: 'The 20th anniversary of the premier franchise t20 league. Mega auctions, team rebuilds, state of the art visual technologies, and unmatched crowd adrenaline.',
    highlightAction: 'Championship Final in Ahmedabad',
    timeline: [
      { title: 'Mega Star Opening Match', date: '2027-03-25', description: 'CSK vs MI opening night in Wankhede Stadium.' },
      { title: 'Playoff Eliminations Match', date: '2027-05-24', description: 'Top four group contenders face off to reserve absolute spot.' },
      { title: 'Indian Premier Finals 2027', date: '2027-05-28', description: 'Ahmedabad hosts the roaring champions ceremony.' }
    ]
  },
  {
    id: 'events-cricket-wc-2027',
    title: 'ICC Men\'s Cricket World Cup 2027 (ODI)',
    sport: 'Cricket',
    year: 2027,
    dates: 'October – November 2027',
    location: 'South Africa, Zimbabwe, and Namibia',
    image: 'https://images.unsplash.com/photo-1624526261102-98fdc7c224b1?auto=format&fit=crop&q=80&w=800',
    description: 'The ultimate 50-over tournament returns to African soils. South Africa, Zimbabwe, and Namibia joint-host 14 competitive nations inside roaring multi-cultural arenas.',
    highlightAction: 'Final Match on Nov 26th at Wanderer\'s, Johannesburg',
    timeline: [
      { title: 'Group A Round-robin Openers', date: '2027-10-15', description: 'Proteas play host to opening rivals in Cape Town.' },
      { title: 'Zimbabwe Ground Matches', date: '2027-11-02', description: 'Top Tier cricket visits Harare Sports Club.' },
      { title: 'World Cup Semi-finals', date: '2027-11-20', description: 'Four surviving nations contest do-or-die finals slots.' },
      { title: 'Wanderers Finale Crown', date: '2027-11-26', description: 'New 4-year ODI World Champions crowned in Johannesburg.' }
    ]
  },
  {
    id: 'events-los-angeles-2028',
    title: 'Los Angeles Summer Olympic Games 2028',
    sport: 'Olympics & Athletics',
    year: 2028,
    dates: 'July 14 – 30, 2028',
    location: 'Los Angeles, California, USA',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800',
    description: 'LA28 returns the Summer Olympics to the West Coast. Featuring new adaptive sports categories like cricket, flag football, and baseball, the city welcomes over 10,000 global elite athletes.',
    highlightAction: 'Opening Ceremony with Sunset at LA Stadium',
    timeline: [
      { title: 'Grand Sunset Ceremony', date: '2028-07-14', description: 'Dual lighting of the torches at the LA Memorial Coliseum and SoFi Stadium.' },
      { title: 'Cricket Tournament Comeback', date: '2028-07-19', description: 'Official Cricket group stages commence on US grass roots.' },
      { title: 'Athletics & Gymnastics Finals Week', date: '2028-07-24', description: 'Sprint medals and gymnastics all-around champions determined.' },
      { title: 'Closing West Coast Beach Ceremony', date: '2028-07-30', description: 'Sunset festival at Venice Beach wrapping up the 34th Olympiad.' }
    ]
  },
  {
    id: 'events-euro-2028',
    title: 'UEFA Euro 2028 - Football Championship',
    sport: 'Football',
    year: 2028,
    dates: 'June 9 – July 9, 2028',
    location: 'United Kingdom and Republic of Ireland',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
    description: 'The 18th European Football Championship visits London, Cardiff, Glasgow, Dublin, and Belfast. Matches culminate inside Wembley Stadium to decide the soccer kings of the continent.',
    highlightAction: 'Wembley Finals on July 9th',
    timeline: [
      { title: 'Great Britain Opening Match', date: '2028-06-09', description: 'Principality Stadium in Cardiff welcomes local fans for Euro 2028 kickoff.' },
      { title: 'Dublin & Belfast Group Fixtures', date: '2028-06-20', description: 'Matches draw massive crowds in Ireland and Northern Ireland.' },
      { title: 'Wembley Stadium Semi-Finals', date: '2028-07-05', description: 'Europe’s final four battle it out under Wembley’s historic arch.' },
      { title: 'Euro Cup Final Day', date: '2028-07-09', description: 'New European champions crowned in Wembley Stadium.' }
    ]
  }
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Lamine Yamal Sets Sights on 2026 World Cup Leadership Role',
    sport: 'Football',
    summary: 'The teenage sensation speaks openly on Barcelona’s form and how Spain prepares for the upcoming 48-team mega tournament.',
    content: 'At just 18, Lamine Yamal is arguably the first name on Spain’s team sheet. Speaking to journalists at training camp, the wizard winger highlighted how Barcelona tactical tweaks helped him discover superior finishing skills. "We want to dominate the UEFA Champions League first," Yamal remarked, "and then carry that absolute self-belief directly to the North American World Cup in 2026. Playing in LA and Mexico City will be a teenager\'s dream come true."',
    date: '2026-06-07',
    image: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?auto=format&fit=crop&q=80&w=800',
    readTime: '3 min read',
    trending: true
  },
  {
    id: 'news-2',
    title: 'India vs Pakistan Under Subcontinent Sun: T20 World Cup Fever Grips Fans',
    sport: 'Cricket',
    summary: 'Hot ticket updates, pitch analysis, and key players to watch as the ultimate cricket rivalry lines up for 2026.',
    content: 'Local organizers in Colombo and Mumbai have confirmed stadium tickets for India vs Pakistan are completely sold out within exactly 12 minutes of opening. With the T20 World Cup scheduled for early 2026, local pitch-masters are predicting dust-friendly pitches that favor spinner duo Kuldeep Yadav and Axar Patel. Expert commentators suggest a tactical premium during the six powerplay overs, where Travis Head and Rohit Sharma\'s batting style first proved devastating.',
    date: '2026-06-05',
    image: 'https://images.unsplash.com/photo-1531415080295-5a79bcdd7cc5?auto=format&fit=crop&q=80&w=800',
    readTime: '5 min read',
    trending: true
  },
  {
    id: 'news-3',
    title: 'Carlos Alcaraz Reflects on Sinner Rivalry Ahead of Wimbledon Title Defense',
    sport: 'Tennis',
    summary: 'Two global geniuses are bound to meet in London grass courts for an epic ATP duel.',
    content: 'Wimbledon grass greens are groomed, and Spaniard star Carlos Alcaraz remains the betting favorite. However, Jannik Sinner has claimed nine straight ATP matches on hard courts, rendering him Alcaraz’s biggest headache. "Jannik pushes my limits every day," Alcaraz said in London. "When we play, there are no shortcuts. It is standard baseline fireworks from the first coin toss to the final trophy handshake."',
    date: '2026-06-03',
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=800',
    readTime: '4 min read',
    trending: false
  },
  {
    id: 'news-4',
    title: 'Los Angeles Prepares Coastal Infrastructure for 2028 Olympic Cricket & Surfing',
    sport: 'Olympics & Athletics',
    summary: 'City leaders reveal transport links and temporary amphitheaters at Venice Beach and Orange County.',
    content: 'With Cricket returning to the Olympics in LA for the first time in over a century, local planning panels have detailed structural transit guides. Temporary stadiums with hybrid pitches are being set up to allow teams like West Indies, India, and Australia to compete. "LA is fully ready to show sports tourism at its dynamic, California best," the City CEO announced.',
    date: '2026-05-28',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800',
    readTime: '6 min read',
    trending: false
  }
];

export const LIVE_MATCHES: LiveMatch[] = [
  {
    id: 'live-match-1',
    sport: 'Football',
    competition: 'FIFA World Cup 2026 group stage',
    homeTeam: 'Argentina',
    awayTeam: 'France',
    homeScore: '3',
    awayScore: '2',
    status: 'LIVE',
    timeElapsed: '78\'',
    summaryText: 'The world stands still as Lionel Messi and Kylian Mbappé go head-to-head in a breathtaking World Cup clash.',
    stats: [
      { label: 'Possession (%)', homeValue: 54, awayValue: 46 },
      { label: 'Shots (On Target)', homeValue: '14 (8)', awayValue: '11 (6)' },
      { label: 'Fouls Committed', homeValue: 8, awayValue: 10 },
      { label: 'Corner Kicks', homeValue: 5, awayValue: 4 },
      { label: 'Yellow Cards', homeValue: 1, awayValue: 1 }
    ],
    venue: 'MetLife Stadium, New Jersey',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'live-match-2',
    sport: 'Cricket',
    competition: 'India Tour of Australia 2026',
    homeTeam: 'Australia',
    awayTeam: 'India',
    homeScore: '312/6',
    awayScore: '280/4',
    status: 'LIVE',
    timeElapsed: '38.2 Overs',
    summaryText: 'India requires 33 runs from 10 balls. Thrilling chase underway!',
    stats: [
      { label: 'Current Run Rate', homeValue: '7.82', awayValue: '7.30' },
      { label: 'Required Run Rate', homeValue: '-', awayValue: '19.8' },
      { label: 'Over Boundaries (6s)', homeValue: 12, awayValue: 15 },
      { label: 'Extra Runs Conceded', homeValue: 14, awayValue: 8 }
    ],
    venue: 'Melbourne Cricket Ground (MCG), Australia',
    image: 'https://images.unsplash.com/photo-1540747737956-378724044432?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'live-match-3',
    sport: 'Tennis',
    competition: 'French Open Semifinals',
    homeTeam: 'Carlos Alcaraz',
    awayTeam: 'Jannik Sinner',
    homeScore: '6 | 4 | 3',
    awayScore: '4 | 6 | 4',
    status: 'LIVE',
    timeElapsed: 'Set 3, Game 9',
    summaryText: 'Intense baseline exchanges on red clay clay court. Sinner leads serving.',
    stats: [
      { label: 'Aces (Double Faults)', homeValue: '4 (2)', awayValue: '7 (1)' },
      { label: 'First Serve %', homeValue: '68%', awayValue: '71%' },
      { label: 'Unforced Errors', homeValue: 24, awayValue: 18 },
      { label: 'Break Points Saved', homeValue: '5 / 7', awayValue: '3 / 4' }
    ],
    venue: 'Court Philippe-Chatrier, Paris',
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'live-match-4',
    sport: 'Basketball',
    competition: 'NBA Western Conference Finals',
    homeTeam: 'Denver Nuggets',
    awayTeam: 'Dallas Mavericks',
    homeScore: '102',
    awayScore: '105',
    status: 'FINISHED',
    summaryText: 'Luka Doncic secures victory with a triple-double and buzzer-beater shot.',
    stats: [
      { label: 'Field Goals %', homeValue: '48.5%', awayValue: '51.2%' },
      { label: '3-Point %', homeValue: '34.2%', awayValue: '39.5%' },
      { label: 'Total Rebounds', homeValue: 42, awayValue: 45 },
      { label: 'Assists', homeValue: 28, awayValue: 24 }
    ],
    venue: 'American Airlines Center, Dallas',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=800'
  }
];

export const INITIAL_NOTIFICATIONS: UserNotification[] = [
  {
    id: 'notif-1',
    title: 'Reminder: India vs Australia Starts Soon',
    message: 'T20 World Cup Super 8 battle is starting in Narendra Modi Stadium in just 30 minutes!',
    timestamp: '2026-06-08T09:04:20Z',
    read: false,
    type: 'reminder'
  },
  {
    id: 'notif-2',
    title: 'Live Score Alert: Euro 2028 Draw',
    message: 'Did you know? The preliminary pots for Euro 2028 matches the UK hosted are officially seeded today.',
    timestamp: '2026-06-08T08:00:10Z',
    read: false,
    type: 'news'
  },
  {
    id: 'notif-3',
    title: 'Notification: Reminder saved',
    message: 'You set an alert for Carlos Alcaraz vs Jannik Sinner on July 12, 2026.',
    timestamp: '2026-06-07T14:32:00Z',
    read: true,
    type: 'reminder'
  }
];

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'Alex Mercer',
  favoriteSports: ['Football', 'Cricket', 'Olympics & Athletics'],
  notificationsEnabled: true,
  reminders: ['fb-fixture-1', 'cr-fixture-1', 'events-milano-winter-2026']
};
