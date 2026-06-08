import React, { useState, useEffect, useRef } from 'react';
import {
  Calendar,
  MapPin,
  Trophy,
  Activity,
  Bell,
  Search,
  Send,
  Sparkles,
  Bookmark,
  ChevronRight,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  AlertCircle,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Heart,
  Info,
  Check,
  CheckCircle2,
  Users,
  Award,
  ChevronDown,
  ChevronUp,
  X,
  User,
  HeartOff,
  Moon,
  Sun
} from 'lucide-react';

import {
  SPORT_CATEGORIES,
  GLOBAL_EVENTS,
  NEWS_ARTICLES,
  LIVE_MATCHES as INITIAL_LIVE_MATCHES,
  INITIAL_NOTIFICATIONS,
  INITIAL_USER_PROFILE
} from './data/sportsData';
import { SportCategory, GlobalEvent, NewsArticle, LiveMatch, UserNotification, UserProfile } from './types';

export default function App() {
  // Theme and UI Tabs
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'home' | 'events' | 'sports' | 'live' | 'profile'>('home');

  // Sport categories state
  const [selectedSportId, setSelectedSportId] = useState<string>('football');
  const [selectedLeagueId, setSelectedLeagueId] = useState<string>('fb-league-wc');

  // Global events state & filtered list
  const [eventYearFilter, setEventYearFilter] = useState<string>('All');
  const [eventSportFilter, setEventSportFilter] = useState<string>('All');
  const [eventSearchQuery, setEventSearchQuery] = useState<string>('');
  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);

  // Live match simulator states
  const [liveMatches, setLiveMatches] = useState<LiveMatch[]>(INITIAL_LIVE_MATCHES);
  const [selectedLiveMatchId, setSelectedLiveMatchId] = useState<string>('live-match-1');
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([
    "Match coverage commenced. Satellite link established.",
    "Warm-ups finished. Tactical systems confirmed."
  ]);

  // AI Assistant states
  const [aiInput, setAiInput] = useState<string>('');
  const [aiChatHistory, setAiChatHistory] = useState<{ role: 'user' | 'model'; text: string; timestamp: Date }[]>([
    {
      role: 'model',
      text: "👋 Welcome! I am your **Gemini Sports Coordinator**. Ask me anything about the grand tournaments slate from **2026 to 2028** (the 2026 FIFA World Cup, 2028 LA Olympics, Grand Slams, or the IPL). I can analyze player stats, forecast winners, or draft custom tournament summaries for you!",
      timestamp: new Date()
    }
  ]);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // News Modal Viewer state
  const [activeNews, setActiveNews] = useState<NewsArticle | null>(null);

  // Notifications and profile storage rules
  const [notifications, setNotifications] = useState<UserNotification[]>(INITIAL_NOTIFICATIONS);
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('global_sports_profile_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return INITIAL_USER_PROFILE;
  });
  const [showNotificationCenter, setShowNotificationCenter] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Authentication check gating states
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('global_sports_auth_v1') === 'true';
  });
  const [loginName, setLoginName] = useState<string>('');
  const [loginFavSports, setLoginFavSports] = useState<string[]>(['Football', 'Cricket']);
  const [authError, setAuthError] = useState<string | null>(null);

  const toggleLoginFavSport = (sport: string) => {
    if (loginFavSports.includes(sport)) {
      setLoginFavSports(prev => prev.filter(s => s !== sport));
    } else {
      setLoginFavSports(prev => [...prev, sport]);
    }
  };

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('global_sports_profile_v1', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('global_sports_auth_v1', isAuthenticated ? 'true' : 'false');
  }, [isAuthenticated]);

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginName.trim()) {
      setAuthError('Please enter a valid display name!');
      return;
    }
    const customProfile: UserProfile = {
      name: loginName.trim(),
      favoriteSports: loginFavSports,
      notificationsEnabled: true,
      reminders: ['fb-fixture-1', 'cr-fixture-1']
    };
    setProfile(customProfile);
    setIsAuthenticated(true);
    setAuthError(null);
    triggerToast(`Welcome tracking, ${customProfile.name}!`);
  };

  const handleContinueAsGuest = () => {
    const guestProfile: UserProfile = {
      name: 'Guest Spectator',
      favoriteSports: ['Football', 'Cricket', 'Tennis'],
      notificationsEnabled: false,
      reminders: []
    };
    setProfile(guestProfile);
    setIsAuthenticated(true);
    setAuthError(null);
    triggerToast("Signed in as Guest. Full access granted!");
  };

  // Auto-scoll chat
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiChatHistory, isAiLoading]);

  // Tick simulation of live matches to make the interface incredibly engaging
  useEffect(() => {
    let interval: any;
    if (isSimulating) {
      interval = setInterval(() => {
        setLiveMatches(prev => prev.map(match => {
          if (match.status !== 'LIVE') return match;

          // Random score incremental triggers
          const rand = Math.random();
          let scored = false;
          let newHome = match.homeScore;
          let newAway = match.awayScore;
          let logEvent = "";

          if (match.sport === 'Football') {
            if (rand < 0.15) {
              const homeScores = Math.random() > 0.5;
              if (homeScores) {
                newHome = String(parseInt(match.homeScore) + 1);
                logEvent = `⚽ GOAL! ${match.homeTeam} scores inside the box! Spectacular strike. (${newHome}-${newAway})`;
              } else {
                newAway = String(parseInt(match.awayScore) + 1);
                logEvent = `⚽ GOAL! ${match.awayTeam} counters hard with a header! (${newHome}-${newAway})`;
              }
              scored = true;
            }
          } else if (match.sport === 'Cricket') {
            if (rand < 0.25) {
              const runIncrease = Math.floor(Math.random() * 6) + 1;
              const matchesScore = match.awayScore.split('/'); // e.g. "280/4" => ["280", "4"]
              if (matchesScore.length === 2) {
                let runs = parseInt(matchesScore[0]) + runIncrease;
                let wickets = parseInt(matchesScore[1]);
                if (Math.random() < 0.05 && wickets < 10) {
                  wickets += 1;
                  logEvent = `🏏 WICKET! Australia gets a crucial breakthrough! India is now ${runs}/${wickets}`;
                } else {
                  logEvent = `🏏 MATCH PLAY: India batsman bats with supreme focus and scores +${runIncrease} runs! (${runs}/${wickets})`;
                }
                newAway = `${runs}/${wickets}`;
                scored = true;
              }
            }
          } else if (match.sport === 'Tennis') {
            if (rand < 0.2) {
              const points = ["15-0", "30-15", "40-30", "DEUCE", "ADVANTAGE", "GAME"];
              const pickEvent = points[Math.floor(Math.random() * points.length)];
              logEvent = `🎾 TENNIS POINT: High intensity rally between Alcaraz & Sinner. Current state is ${pickEvent}!`;
              scored = true;
            }
          }

          if (scored && logEvent) {
            setSimulationLogs(prevLogs => [logEvent, ...prevLogs.slice(0, 15)]);
          }

          return {
            ...match,
            homeScore: newHome,
            awayScore: newAway,
            timeElapsed: match.sport === 'Football' ? `${Math.min(90, parseInt(match.timeElapsed || '78') + 1)}'` : match.timeElapsed
          };
        }));
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  // Show customized system toast messages
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Toggle user bookmark reminders
  const toggleReminder = (id: string, name: string) => {
    const hasReminder = profile.reminders.includes(id);
    let updatedReminders: string[];

    if (hasReminder) {
      updatedReminders = profile.reminders.filter(rid => rid !== id);
      triggerToast(`Removed reminder for: ${name}`);

      // Add notification update
      const newNotif: UserNotification = {
        id: `notif-${Date.now()}`,
        title: 'Reminder Canceled',
        message: `You will no longer receive match or venue alerts for "${name}".`,
        timestamp: new Date().toISOString(),
        read: false,
        type: 'reminder'
      };
      setNotifications(prev => [newNotif, ...prev]);
    } else {
      updatedReminders = [...profile.reminders, id];
      triggerToast(`🎯 Secure reminder set for: ${name}`);

      // Add notification update
      const newNotif: UserNotification = {
        id: `notif-${Date.now()}`,
        title: '🎯 Reminder Booked Successfully',
        message: `Alert confirmed! We will notify you when "${name}" goes live on network streams.`,
        timestamp: new Date().toISOString(),
        read: false,
        type: 'reminder'
      };
      setNotifications(prev => [newNotif, ...prev]);
    }

    setProfile(prev => ({
      ...prev,
      reminders: updatedReminders
    }));
  };

  // User manual notification generator
  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(notif => notif.id === id ? { ...notif, read: true } : notif));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, read: true })));
    triggerToast("All notifications marked as read");
  };

  const clearNotifications = () => {
    setNotifications([]);
    triggerToast("Notification drawer cleared");
  };

  // Toggle Profile Sports Interest
  const toggleFavSport = (sportName: string) => {
    const favorites = [...profile.favoriteSports];
    const index = favorites.indexOf(sportName);
    if (index > -1) {
      favorites.splice(index, 1);
      triggerToast(`Removed "${sportName}" from interests preference`);
    } else {
      favorites.push(sportName);
      triggerToast(`💖 Added "${sportName}" to interests feed`);
    }
    setProfile(prev => ({ ...prev, favoriteSports: favorites }));
  };

  // Handlers for AI Assistant inquiries
  const handleAiInquiry = async (customPrompt?: string) => {
    const rawPrompt = customPrompt || aiInput;
    if (!rawPrompt.trim()) return;

    setAiInput('');
    const userMsg = { role: 'user' as const, text: rawPrompt, timestamp: new Date() };
    setAiChatHistory(prev => [...prev, userMsg]);
    setIsAiLoading(true);

    try {
      const activeSport = SPORT_CATEGORIES.find(s => s.id === selectedSportId)?.name || 'General';
      const response = await fetch('/api/sports-ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt: rawPrompt,
          sport: activeSport,
          history: aiChatHistory.slice(-5).map(h => ({ role: h.role, text: h.text }))
        })
      });

      if (!response.ok) {
        throw new Error("Failure from Sports AI server connection.");
      }

      const data = await response.json();
      const modelMsg = {
        role: 'model' as const,
        text: data.text,
        timestamp: new Date()
      };
      setAiChatHistory(prev => [...prev, modelMsg]);

    } catch (err: any) {
      console.error(err);
      setAiChatHistory(prev => [
        ...prev,
        {
          role: 'model',
          text: `⚠️ **System Integration Notice**\n\nThere was an error communicating with the back-end AI module. Please verify your internet connection or ensure the server is restarted. Here is localized data for 2026-2028: The Olympic Games kick off in Los Angeles in July 2028, and the FIFA World Cup is scheduled across America in Summer 2026!`,
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Profile customized feed filtering
  const getPersonalizedNews = () => {
    return NEWS_ARTICLES.filter(article =>
      profile.favoriteSports.some(sport =>
        article.sport.toLowerCase().includes(sport.toLowerCase()) ||
        sport.toLowerCase().includes(article.sport.toLowerCase())
      )
    );
  };

  const getPersonalizedEvents = () => {
    return GLOBAL_EVENTS.filter(ev =>
      profile.favoriteSports.some(sport =>
        ev.sport.toLowerCase().includes(sport.toLowerCase()) ||
        sport.toLowerCase().includes(ev.sport.toLowerCase())
      )
    );
  };

  // Filter global events database based on parameters
  const getFilteredEvents = () => {
    return GLOBAL_EVENTS.filter(ev => {
      const matchesYear = eventYearFilter === 'All' || ev.year.toString() === eventYearFilter;
      const matchesSport = eventSportFilter === 'All' || ev.sport.toLowerCase() === eventSportFilter.toLowerCase();
      const matchesSearch = ev.title.toLowerCase().includes(eventSearchQuery.toLowerCase()) ||
                            ev.location.toLowerCase().includes(eventSearchQuery.toLowerCase()) ||
                            ev.description.toLowerCase().includes(eventSearchQuery.toLowerCase());
      return matchesYear && matchesSport && matchesSearch;
    });
  };

  // Count unread notifications
  const unreadNotifCount = notifications.filter(n => !n.read).length;

  if (!isAuthenticated) {
    return (
      <div className={`min-h-screen font-sans flex flex-col justify-between transition-colors duration-300 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`} id="auth-gate-wrapper">
        
        {/* TOP BAR WITH MODE */}
        <div className="flex justify-between items-center px-6 py-4 max-w-7xl w-full mx-auto" id="auth-top-bar">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-indigo-500 animate-pulse" />
            <span className="font-black text-xs uppercase tracking-wider font-display text-slate-400">GLOBAL SPORTS HUB</span>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition-all border ${darkMode ? 'bg-slate-900 border-slate-800 text-amber-400' : 'bg-white border-slate-200 shadow-sm text-slate-700'}`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* PORTAL BOX GUEST / MEMBER ACCESS */}
        <div className="max-w-4xl w-full mx-auto px-4 py-8 flex-1 flex flex-col justify-center" id="auth-box-area">
          <div className="text-center max-w-xl mx-auto mb-8 animate-fadeIn">
            <div className="inline-flex p-3 bg-indigo-650/10 rounded-2xl text-indigo-405 border border-indigo-505/20 mb-4 shadow-xl">
              <Trophy className="w-10 h-10 animate-pulse" />
            </div>
            <h2 className="text-3xl font-black font-display tracking-tight mb-2.5">
              Ultimate Sports Portal
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Unlock our immersive terminal tracking the 2026 FIFA World Cup, 2028 Los Angeles Summer Games, Grand Slams, live match indicators, and direct Gemini AI synthesis models.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch" id="auth-flow-bento">
            
            {/* REGISTER PROFILE FORM */}
            <div className={`md:col-span-7 p-6 rounded-2xl border text-left flex flex-col justify-between ${darkMode ? 'bg-slate-900/60 border-slate-800 shadow-xl' : 'bg-white border-slate-200 shadow-md'}`}>
              <form onSubmit={handleCustomLogin} className="space-y-4">
                <div>
                  <span className="text-[9px] text-indigo-400 font-mono font-black uppercase tracking-widest block mb-1">SPECTATOR IDENTITY CARD</span>
                  <h3 className="text-base font-black tracking-tight text-slate-100 flex items-center gap-1.5">
                    Configure Custom Profile
                  </h3>
                  <p className="text-[11px] text-slate-400 leading-normal">Enables database reminders and personalized news categories curation.</p>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">Your Display Name</label>
                  <input
                    type="text"
                    required
                    value={loginName}
                    onChange={(e) => {
                      setLoginName(e.target.value);
                      if (authError) setAuthError(null);
                    }}
                    placeholder="Enter full name or spectator handle..."
                    className={`w-full text-xs px-3 py-2.5 rounded-lg border outline-none ${darkMode ? 'bg-slate-950 border-slate-800 text-slate-200 placeholder-slate-600 focus:border-indigo-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-indigo-400'}`}
                  />
                </div>

                {/* SELECT SPORTS PREFERENCES */}
                <div className="space-y-2 pb-1">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase block">Pick Your Favorite Sports (Pre-set)</span>
                  <div className="flex flex-wrap gap-1.5">
                    {['Football', 'Cricket', 'Tennis', 'Basketball', 'Olympics & Athletics'].map((sport) => {
                      const isSelected = loginFavSports.includes(sport);
                      return (
                        <button
                          key={sport}
                          type="button"
                          onClick={() => toggleLoginFavSport(sport)}
                          className={`text-[10px] px-2.5 py-1.5 rounded-lg border font-black transition-all ${isSelected ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-400 shadow-sm' : 'bg-slate-950 border-slate-850 hover:bg-slate-900 text-slate-400'}`}
                        >
                          {isSelected ? '❤️' : '🤍'} {sport}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {authError && (
                  <p className="text-[11px] text-rose-450 font-semibold">{authError}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-600/10 flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" /> Go to Authorized Sports Hub
                </button>
              </form>
            </div>

            {/* CONTINUE AS GUEST SPEC */}
            <div className={`md:col-span-5 p-6 rounded-2xl border text-center flex flex-col justify-between items-center ${darkMode ? 'bg-slate-900/30 border-slate-850 shadow-inner' : 'bg-slate-100/50 border-slate-200/60'}`}>
              <div className="my-auto space-y-4">
                <div className="p-3 bg-slate-950/60 rounded-full inline-block border border-slate-800">
                  <Users className="w-8 h-8 text-slate-400" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-black text-slate-200 font-display">Just Visiting?</h3>
                  <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
                    Skip custom profile registrations and continue cleanly with guest permissions. You can track all livescores and sports timetables instantly.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleContinueAsGuest}
                className={`w-full py-2.5 rounded-lg text-xs font-extrabold border transition-all mt-6 ${darkMode ? 'bg-slate-950 hover:bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-200' : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-800 shadow-sm'}`}
              >
                Continue as Guest ➔
              </button>
            </div>

          </div>
        </div>

        {/* BOTTOM AUTH FOOTER */}
        <div className="py-4 text-center border-t border-slate-900/10">
          <p className="text-[10px] text-slate-500 font-mono">
            Global Athletics Tracking Interface • 2026 Sports Database Systems
          </p>
        </div>

      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`} id="app-container">
      
      {/* GLOBAL TOAST BANNER */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-emerald-600 text-white px-5 py-3 rounded-lg shadow-2xl animate-bounce" id="global-toast">
          <CheckCircle2 className="w-5 h-5" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* HEADER SECTION */}
      <header className={`sticky top-0 z-30 border-b ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/95 border-slate-200'} backdrop-blur-md`} id="header-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Slogan */}
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-500/30" id="header-logo">
                <Trophy className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-1.5 font-display text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                  Global Sports Hub
                </h1>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'} font-medium`}>
                  Golden Era Athletics Network <span className="bg-slate-800 text-slate-300 px-1 py-0.2 rounded text-[10px] font-mono select-none">2026 – 2028</span>
                </p>
              </div>
            </div>

            {/* Sandbox Global Time metadata */}
            <div className="hidden md:flex xl:flex items-center gap-2.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1.5 rounded-lg text-xs font-mono" id="sandbox-clock">
              <Clock className="w-4 h-4 text-indigo-400" />
              <span>TIME WINDOW: JUNE 2026 (PRESENT TIME)</span>
            </div>

            {/* Interactive Settings and Notification center */}
            <div className="flex items-center gap-3" id="header-actions">
              {/* Light/Dark Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg border transition-all ${darkMode ? 'bg-slate-800 border-slate-700 text-yellow-400 hover:bg-slate-700' : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'}`}
                title="Toggle visual theme"
                id="theme-toggler"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Notification badge trigger */}
              <div className="relative">
                <button
                  onClick={() => setShowNotificationCenter(!showNotificationCenter)}
                  className={`p-2 rounded-lg border relative transition-all ${darkMode ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-300' : 'bg-slate-100 border-slate-300 hover:bg-slate-200 text-slate-700'}`}
                  id="notif-bell-btn"
                >
                  <Bell className="w-5 h-5" />
                  {unreadNotifCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-ping">
                      {unreadNotifCount}
                    </span>
                  )}
                  {unreadNotifCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center z-10">
                      {unreadNotifCount}
                    </span>
                  )}
                </button>

                {/* NOTIFICATIONS PANEL DROPDOWN */}
                {showNotificationCenter && (
                  <div className={`absolute right-0 mt-3 w-80 sm:w-96 rounded-xl shadow-2xl z-50 border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'}`} id="notifications-dropdown-panel">
                    <div className="p-4 border-b border-indigo-500/20 flex justify-between items-center bg-indigo-600/10">
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-indigo-500" />
                        <span className="font-bold text-sm">Notifications Drawer</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={markAllNotificationsRead}
                          className="text-[11px] text-indigo-400 hover:underline font-semibold"
                        >
                          Mark all read
                        </button>
                        <button
                          onClick={() => setShowNotificationCenter(false)}
                          className="p-1 rounded bg-slate-800/50 hover:bg-slate-800"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="max-h-80 overflow-y-auto divide-y divide-slate-800">
                      {notifications.length === 0 ? (
                        <div className="p-8 text-center text-slate-500 text-xs">
                          No notifications registered. Alerts will display here as matches update.
                        </div>
                      ) : (
                        notifications.map(notif => (
                          <div
                            key={notif.id}
                            className={`p-3.5 transition-colors text-xs hover:bg-indigo-500/5 ${!notif.read ? 'bg-indigo-500/10 border-l-2 border-indigo-600' : ''}`}
                            onClick={() => markNotificationRead(notif.id)}
                          >
                            <div className="flex justify-between items-start mb-1">
                              <span className="font-bold text-indigo-400 tracking-wide uppercase text-[9px]">
                                {notif.type}
                              </span>
                              <span className="text-[10px] text-slate-500">
                                {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <h4 className="font-semibold text-slate-200 mb-0.5">{notif.title}</h4>
                            <p className="text-slate-400 leading-relaxed text-[11px]">{notif.message}</p>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="p-2 border-t border-slate-800 text-center bg-slate-950/40 flex justify-between px-4">
                      <button
                        onClick={clearNotifications}
                        className="text-xs text-rose-400 hover:underline py-1.5"
                      >
                        Clear All
                      </button>
                      <button
                        onClick={() => setShowNotificationCenter(false)}
                        className="text-xs text-slate-400 hover:text-slate-100 py-1.5 font-bold"
                      >
                        Close Panel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* SUB-HEADER TIME TICKER ALERT */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-950 to-purple-900 border-b border-indigo-950 text-indigo-200 text-xs py-2 px-4 shadow-inner" id="scrolling-ticker">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto whitespace-nowrap gap-6 scrollbar-none">
          <div className="flex items-center gap-2 shrink-0">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
            </span>
            <span className="font-black text-[10px] tracking-widest text-indigo-400 uppercase">LIVE TICKER (2026 Season):</span>
          </div>

          <div className="flex gap-8 text-slate-300 font-medium">
            <span>⚽ <strong>World Cup 2026:</strong> Commencing June 11 in Mexico City. Estadio Azteca stadium configured!</span>
            <span>🏏 <strong>India tour Australia:</strong> Match Active at MCG Stadium. Quick play-by-play interactive counters available!</span>
            <span>🎿 <strong>Milano-Cortina retrospective:</strong> Highlights available inside the "Events" tab.</span>
            <span>🎾 <strong>Tennis Grand Slams:</strong> Alcaraz and Sinner maintain high baseline rivalry.</span>
          </div>

          <div className="shrink-0 bg-indigo-600/30 text-indigo-300 px-2 py-0.5 rounded text-[10px] font-mono select-none">
            ACTIVE SIMULATION
          </div>
        </div>
      </div>

      {/* CORE WRAPPER CONTROLLER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24" id="main-content-area">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* PRIMARY ROUTE PAGES (9 COLS) */}
          <div className="lg:col-span-8 space-y-6">

            {/* TAB CONTENT: HOME */}
            {activeTab === 'home' && (
              <div className="space-y-6" id="home-dashboard-tab">
                {/* 🆕 🖼️ REQUIRED MAIN HEADER BANNER WITH DATES AND PLACES */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-indigo-500/20" id="home-top-banner">
                  <img
                    src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=1200"
                    alt="Sports Stadium Collage"
                    className="w-full h-56 sm:h-72 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-slate-950/20 flex flex-col justify-end p-6 sm:p-8">
                    <div className="flex flex-wrap gap-2 mb-2">
                      <span className="bg-indigo-600 text-white font-mono text-[10px] uppercase font-bold px-2 py-1 rounded-md flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> 2026 – 2028 SCHEDULE ACTIVE
                      </span>
                      <span className="bg-indigo-950 text-indigo-300 font-mono text-[10px] uppercase font-bold px-2 py-1 rounded-md border border-indigo-800 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> GLOBAL CHAMPIONSHIPS
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white font-display mb-1 text-shadow">
                      The Golden Era of Global Athletics
                    </h2>
                    <p className="text-sm text-slate-200 max-w-2xl leading-relaxed">
                      Track upcoming historical timelines, live statistics, team rosters, and converse with your Server-Side AI Sports coordinator for the ultimate sports intelligence.
                    </p>
                  </div>
                </div>

                {/* CURRENT TRENDING MATCH TICKER */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-black tracking-tight flex items-center gap-2">
                      <Activity className="text-pink-500" /> Trending Match Center
                    </h3>
                    <button
                      onClick={() => setActiveTab('live')}
                      className="text-xs text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1"
                    >
                      All Live Matchrooms <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="home-match-center-grid">
                    {liveMatches.slice(0, 2).map(match => (
                      <div
                        key={match.id}
                        className={`p-4 rounded-xl border relative transition-all duration-300 hover:scale-[1.01] cursor-pointer ${darkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}
                        onClick={() => {
                          setSelectedLiveMatchId(match.id);
                          setActiveTab('live');
                        }}
                      >
                        <div className="flex justify-between items-center mb-2.5">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${match.status === 'LIVE' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-slate-700 text-slate-300'}`}>
                            {match.status} {match.timeElapsed && `• ${match.timeElapsed}`}
                          </span>
                          <span className="text-xs text-slate-400 font-mono">{match.competition}</span>
                        </div>

                        <div className="flex justify-between items-center py-2" id="score-ticker-row">
                          <div className="space-y-1 text-left">
                            <h4 className="font-extrabold text-sm sm:text-base">{match.homeTeam}</h4>
                            <p className="text-xs text-slate-400">Home squad</p>
                          </div>
                          <div className="px-4 py-1.5 bg-slate-800/80 rounded-lg text-center font-mono">
                            <span className="text-lg sm:text-xl font-black text-indigo-400">{match.homeScore}</span>
                            <span className="text-slate-500 mx-1.5">:</span>
                            <span className="text-lg sm:text-xl font-black text-indigo-400">{match.awayScore}</span>
                          </div>
                          <div className="space-y-1 text-right">
                            <h4 className="font-extrabold text-sm sm:text-base">{match.awayTeam}</h4>
                            <p className="text-xs text-slate-400">Away squad</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-slate-800/40 text-[11px] text-slate-400" id="match-venue-row">
                          <MapPin className="w-3 h-3 text-indigo-500 shrink-0" />
                          <span className="truncate">{match.venue}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FEATURED SPORTS INTERACTIVE LINKS */}
                <div id="quick-categories-dashboard">
                  <h3 className="text-lg font-black tracking-tight mb-3">Explore Sports Disciplines</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {SPORT_CATEGORIES.map(sport => (
                      <button
                        key={sport.id}
                        onClick={() => {
                          setSelectedSportId(sport.id);
                          setActiveTab('sports');
                        }}
                        className={`p-3 rounded-xl border text-center transition-all ${darkMode ? 'bg-slate-900/60 border-slate-850 hover:bg-slate-800/80 hover:border-indigo-500/30' : 'bg-white border-slate-200 shadow-sm hover:border-slate-300'}`}
                      >
                        <span className="text-2xl block mb-1">
                          {sport.id === 'football' && '⚽'}
                          {sport.id === 'cricket' && '🏏'}
                          {sport.id === 'tennis' && '🎾'}
                          {sport.id === 'basketball' && '🏀'}
                          {sport.id === 'olympics' && '🏔️'}
                        </span>
                        <span className="text-xs font-bold block">{sport.name}</span>
                        <span className="text-[9px] text-indigo-400 block mt-0.5">{sport.fixtures.length} Fixtures</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* NEWS ROUNDUP HERO GRID */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-black tracking-tight flex items-center gap-2">
                      <Calendar className="text-indigo-400" /> Latest & Trending News Headlines
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="news-grid-area">
                    {NEWS_ARTICLES.map(article => (
                      <div
                        key={article.id}
                        onClick={() => setActiveNews(article)}
                        className={`rounded-xl overflow-hidden border transition-all cursor-pointer group hover:scale-[1.01] ${darkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 shadow-sm'}`}
                      >
                        <div className="relative h-40">
                          <img
                            src={article.image}
                            alt={article.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-2 left-2 flex gap-1.5">
                            {article.trending && (
                              <span className="bg-pink-600 text-white font-mono text-[9px] uppercase font-extrabold px-2 py-0.5 rounded">
                                🔥 TRENDING
                              </span>
                            )}
                            <span className="bg-slate-900/80 text-white font-mono text-[9px] uppercase font-extrabold px-2 py-0.5 rounded">
                              {article.sport}
                            </span>
                          </div>
                          <div className="absolute bottom-2 right-2 bg-slate-950/70 text-slate-300 text-[10px] px-2 py-0.5 rounded">
                            {article.readTime}
                          </div>
                        </div>
                        <div className="p-4 space-y-2 text-left">
                          <span className="text-[10px] text-slate-500 font-mono block">{article.date}</span>
                          <h4 className="font-extrabold text-sm sm:text-base text-slate-100 group-hover:text-indigo-400 transition-colors line-clamp-2 leading-snug">
                            {article.title}
                          </h4>
                          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                            {article.summary}
                          </p>
                          <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-bold pt-2 border-t border-slate-800/40">
                            Read Coverage <ChevronRight className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB CONTENT: EVENTS TIMELINE (2026-2028) */}
            {activeTab === 'events' && (
              <div className="space-y-6" id="events-timeline-tab">
                {/* 🆕 🖼️ REQUIRED COVER BANNER */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-indigo-500/20" id="events-banner">
                  <img
                    src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=1200"
                    alt="Olympic ceremony timeline"
                    className="w-full h-44 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/70 to-slate-950/20 flex flex-col justify-end p-6">
                    <h2 className="text-2xl sm:text-3xl font-black text-white">Championships Timeline</h2>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                      Full calendars, venues, and interactive dates for tournaments spanning 2026 to 2028.
                    </p>
                  </div>
                </div>

                {/* FILTERS PANEL CODES */}
                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`} id="filters-container">
                  <div className="flex items-center justify-between mb-3 text-xs font-extrabold uppercase tracking-widest text-indigo-400">
                    <span className="flex items-center gap-1.5">
                      <SlidersHorizontal className="w-4 h-4" /> Filtering Coordinates
                    </span>
                    <span>{getFilteredEvents().length} Event matching</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {/* Search query box */}
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Search Keywords</label>
                      <div className="relative">
                        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                        <input
                          type="text"
                          value={eventSearchQuery}
                          onChange={(e) => setEventSearchQuery(e.target.value)}
                          placeholder="e.g. Mexico, Wembley, Finals..."
                          className={`w-full text-xs pl-9 pr-4 py-2 rounded-lg border focus:ring-1 outline-none ${darkMode ? 'bg-slate-950 border-slate-800 focus:ring-indigo-500 text-slate-100' : 'bg-slate-50 border-slate-300 focus:ring-indigo-400 text-slate-900'}`}
                        />
                      </div>
                    </div>

                    {/* Filter by Year */}
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Timeline Target (Year)</label>
                      <select
                        value={eventYearFilter}
                        onChange={(e) => setEventYearFilter(e.target.value)}
                        className={`w-full text-xs px-3 py-2 rounded-lg border outline-none ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200 focus:ring-indigo-500 text-slate-100'}`}
                      >
                        <option value="All">All Years (2026 - 2028)</option>
                        <option value="2026">2026 Timeline</option>
                        <option value="2027">2027 Timeline</option>
                        <option value="2028">2028 Timeline</option>
                      </select>
                    </div>

                    {/* Filter by Sports discipline */}
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Athletic Discipline</label>
                      <select
                        value={eventSportFilter}
                        onChange={(e) => setEventSportFilter(e.target.value)}
                        className={`w-full text-xs px-3 py-2 rounded-lg border outline-none ${darkMode ? 'bg-slate-950 border-slate-800 focus:ring-indigo-500 text-slate-100' : 'bg-slate-100 border-slate-300 text-slate-950'}`}
                      >
                        <option value="All">All Sports</option>
                        <option value="Football">Football</option>
                        <option value="Cricket">Cricket</option>
                        <option value="Tennis">Tennis</option>
                        <option value="Basketball">Basketball</option>
                        <option value="Olympics & Athletics">Olympics & Athletics</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* EVENTS CONTAINER ROADMAP */}
                <div className="space-y-6" id="timeline-list">
                  {getFilteredEvents().length === 0 ? (
                    <div className="p-12 text-center rounded-xl bg-slate-900/40 text-slate-500 border border-slate-850">
                      No events discovered with selected coordinates or search parameters. Try swapping filters!
                    </div>
                  ) : (
                    getFilteredEvents().map(ev => {
                      const isExpanded = expandedEventId === ev.id;
                      const userReminded = profile.reminders.includes(ev.id);

                      return (
                        <div
                          key={ev.id}
                          className={`rounded-2xl border transition-all overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}
                          id={`event-card-${ev.id}`}
                        >
                          {/* 🆕 🖼️ REQUIRED TOP EVENT IMAGE BANNER */}
                          <div className="relative h-48 sm:h-56">
                            <img
                              src={ev.image}
                              alt={ev.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-950/40 to-transparent"></div>
                            
                            {/* Badges Overlay */}
                            <div className="absolute top-4 left-4 flex gap-2">
                              <span className="bg-indigo-600 text-white font-mono text-[10px] uppercase font-black px-2.5 py-1 rounded-md">
                                {ev.sport}
                              </span>
                              <span className="bg-pink-600 text-white font-mono text-[10px] uppercase font-black px-2.5 py-1 rounded-md">
                                Year {ev.year}
                              </span>
                            </div>

                            {/* Date and Location indicators */}
                            <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:justify-between sm:items-end gap-2 text-white">
                              <div>
                                <h3 className="text-lg sm:text-xl font-black tracking-tight drop-shadow-md">
                                  {ev.title}
                                </h3>
                                <div className="flex flex-wrap items-center gap-4 text-xs font-mono font-bold mt-1.5 text-slate-200">
                                  <span className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4 text-emerald-400" /> {ev.dates}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4 text-rose-400" /> {ev.location}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Descriptive card body */}
                          <div className="p-5 space-y-4 text-left">
                            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                              {ev.description}
                            </p>

                            {/* Button controllers */}
                            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
                              <button
                                onClick={() => setExpandedEventId(isExpanded ? null : ev.id)}
                                className="text-xs px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-505 text-white font-bold flex items-center gap-1.5 transition-all"
                              >
                                {isExpanded ? "Collapse Timeline" : "Explore Match Timeline"}
                                <ChevronRight className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                              </button>

                              <button
                                onClick={() => toggleReminder(ev.id, ev.title)}
                                className={`text-xs px-4 py-2 rounded-lg border font-bold flex items-center gap-1.5 transition-all ${userReminded ? 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30' : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}`}
                              >
                                <Bookmark className={`w-4 h-4 ${userReminded ? 'fill-indigo-400 text-indigo-400' : ''}`} />
                                {userReminded ? "Bookmarked ✓" : "Set Alert Reminder"}
                              </button>
                            </div>

                            {/* COLLAPSIBLE TIMELINE STEPS ACCORDION */}
                            {isExpanded && (
                              <div className="mt-4 p-4 rounded-xl bg-slate-950 border border-slate-800 text-left space-y-4">
                                <h4 className="text-xs font-extrabold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5 mb-2">
                                  <Calendar className="w-4 h-4" /> Recommended Tournament Schedule Stages
                                </h4>
                                <div className="relative border-l border-indigo-500/30 pl-4 ml-2 space-y-4 py-1">
                                  {ev.timeline.map((item, idx) => (
                                    <div key={idx} className="relative">
                                      {/* Chrono Node dot */}
                                      <span className="absolute -left-[21px] top-1.5 flex h-2.5 w-2.5 rounded-full bg-indigo-500 ring-4 ring-slate-950"></span>
                                      
                                      <div className="text-xs font-mono font-bold text-emerald-400">
                                        {item.date}
                                      </div>
                                      <div className="-mt-0.5">
                                        <h5 className="font-extrabold text-xs text-slate-200">{item.title}</h5>
                                        <p className="text-[11px] text-slate-400 mt-0.5">{item.description}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                          </div>
                        </div>
                      )
                    })
                  )}
                </div>

              </div>
            )}

            {/* TAB CONTENT: SPORTS CATEGORIES */}
            {activeTab === 'sports' && (
              <div className="space-y-6" id="sports-categories-tab">
                
                {/* HORIZONTAL SPORTS SWITCHER */}
                <div className={`p-1.5 rounded-xl border flex overflow-x-auto gap-1 scrollbar-none sticky top-[80px] z-20 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`} id="sports-pills">
                  {SPORT_CATEGORIES.map(sport => {
                    const isActive = selectedSportId === sport.id;
                    return (
                      <button
                        key={sport.id}
                        onClick={() => setSelectedSportId(sport.id)}
                        className={`px-4 py-2.5 rounded-lg text-xs font-black tracking-tight shrink-0 transition-all flex items-center gap-2 ${isActive ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`}
                      >
                        <span className="text-lg">
                          {sport.id === 'football' && '⚽'}
                          {sport.id === 'cricket' && '🏏'}
                          {sport.id === 'tennis' && '🎾'}
                          {sport.id === 'basketball' && '🏀'}
                          {sport.id === 'olympics' && '🏔️'}
                        </span>
                        <span>{sport.name}</span>
                      </button>
                    )
                  })}
                </div>

                {/* CURRENTLY SELECTED SPORT CATEGORY RENDERING DISPLAY */}
                {SPORT_CATEGORIES.map(sport => {
                  if (sport.id !== selectedSportId) return null;

                  const availableLeagues = sport.leagues || [];
                  const activeLeague = availableLeagues.find(l => l.id === selectedLeagueId) || availableLeagues[0] || sport;

                  return (
                    <div key={sport.id} className="space-y-6 text-left animate-fadeIn" id={`sports-view-${sport.id}`}>
                      
                      {/* 🆕 🖼️ REQUIRED COVER HEADER BANNER */}
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-indigo-500/20 animate-scaleIn" id={`sports-banner-${sport.id}`}>
                        <img
                          src={sport.image}
                          alt={sport.name}
                          className="w-full h-56 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent flex flex-col justify-end p-6">
                          <h2 className="text-3xl font-black text-white tracking-tight font-display flex items-center gap-2">
                            <span>{activeLeague.name}</span>
                          </h2>
                          <div className="flex flex-wrap items-center mt-2.5 gap-4">
                            <span className="bg-emerald-600 text-white font-mono text-[10px] uppercase font-black px-2.5 py-1 rounded">
                              📅 SEASON: {activeLeague.seasonDates}
                            </span>
                            {activeLeague.location && (
                              <span className="bg-slate-900/80 text-slate-300 font-mono text-[10px] uppercase font-black px-2.5 py-1 rounded border border-slate-700/35">
                                📍 REGION: {activeLeague.location}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* 🆕 LEAGUE SELECTOR PANEL */}
                      {availableLeagues.length > 0 && (
                        <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200/60 shadow-sm'}`} id="league-selector-dashboard">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-3.5 border-b border-slate-850/50 pb-3">
                            <div>
                              <h3 className="text-sm font-black text-slate-100 uppercase tracking-tight flex items-center gap-2">
                                <span className="text-indigo-500">🏆</span> Sports Leagues & Tournaments
                              </h3>
                              <p className="text-[11px] text-slate-400">Toggle between world country championships or professional leagues</p>
                            </div>
                            <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 self-start sm:self-center px-2 py-0.5 rounded font-extrabold tracking-wider border border-indigo-500/15">
                              {availableLeagues.length} LEAGUES INTRODUCED
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5" id="leagues-pills-list">
                            {availableLeagues.map(league => {
                              const isLeagueActive = activeLeague.id === league.id;
                              return (
                                <button
                                  key={league.id}
                                  onClick={() => setSelectedLeagueId(league.id)}
                                  className={`p-3 rounded-xl text-xs font-bold text-left transition-all border flex flex-col justify-between gap-1.5 ${isLeagueActive ? 'bg-indigo-600/15 text-indigo-400 border-indigo-500/40 shadow-inner' : 'bg-slate-950/40 hover:bg-slate-900/40 border-slate-850 text-slate-400 hover:text-slate-200'}`}
                                >
                                  <div className="flex items-center justify-between w-full">
                                    <span className="font-extrabold truncate">{league.name}</span>
                                    <span className={`text-[8px] uppercase font-mono px-1.5 py-0.5 rounded font-black ${isLeagueActive ? 'bg-indigo-500 text-slate-950' : 'bg-slate-800 text-slate-500'}`}>
                                      {league.type}
                                    </span>
                                  </div>
                                  <span className="text-[9px] text-slate-500 font-mono font-medium truncate">
                                    {league.seasonDates}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* TEAMS AND ROSTERS LIST */}
                      <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`} id="sports-teams-box">
                        <h3 className="text-sm font-black text-indigo-400 tracking-wider uppercase mb-3 flex items-center gap-2">
                          <Users className="w-4.5 h-4.5" /> Featured Teams & Units
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {activeLeague.teams.map((team, idx) => (
                            <span
                              key={idx}
                              className={`text-xs font-bold px-3.5 py-1.5 rounded-lg border ${darkMode ? 'bg-slate-950 border-slate-850 hover:border-slate-750 text-slate-200' : 'bg-slate-50 border-slate-200'}`}
                            >
                              🛡️ {team}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* STAR PLAYERS PROFILE */}
                      <div>
                        <h3 className="text-base font-black tracking-tight mb-3 flex items-center gap-2">
                          <Award className="text-indigo-400" /> Star Competitors to Watch
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="athletes-grid">
                          {activeLeague.players.map((plyr, idx) => (
                            <div
                              key={idx}
                              className={`p-4 rounded-xl border flex justify-between items-center ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}
                            >
                              <div className="space-y-1.5 text-left">
                                <span className="bg-indigo-600/20 text-indigo-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                                  RANK #{plyr.rank}
                                </span>
                                <h4 className="font-extrabold text-slate-100 text-sm sm:text-base">{plyr.name}</h4>
                                <p className="text-xs text-slate-400">Representing: {plyr.team}</p>
                              </div>
                              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-850 text-right shrink-0 max-w-[180px]">
                                <span className="text-[10px] text-indigo-400 font-mono block mb-0.5">STATISTICS HIGHLIGHT</span>
                                <span className="text-xs font-bold text-slate-200 block truncate" title={plyr.stats}>{plyr.stats}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* FIXTURES AND REMINDERS LIST */}
                      <div>
                        <h3 className="text-base font-black tracking-tight mb-3 flex items-center gap-2">
                          <Calendar className="text-indigo-400" /> Season Fixtures Schedules
                        </h3>
                        {activeLeague.fixtures.length > 0 ? (
                          <div className="space-y-3" id="fixtures-list">
                            {activeLeague.fixtures.map(fxtr => {
                              const isSaved = profile.reminders.includes(fxtr.id);
                              return (
                                <div
                                  key={fxtr.id}
                                  className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-all hover:border-indigo-500/30 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}
                                >
                                  <div className="space-y-2 text-left">
                                    <div className="flex items-center gap-2">
                                      <span className="bg-emerald-600/15 text-emerald-400 text-[9px] font-mono font-black px-2 py-0.5 rounded border border-emerald-600/20">
                                        {fxtr.stage}
                                      </span>
                                      <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                                        <Clock className="w-3.5 h-3.5" /> {fxtr.date} • {fxtr.time}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-slate-100">
                                      <span>{fxtr.homeTeam}</span>
                                      <span className="text-xs text-indigo-500 font-mono px-1">vs</span>
                                      <span>{fxtr.awayTeam}</span>
                                    </div>
                                    <div className="text-[11px] text-slate-400 flex items-center gap-1">
                                      <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                                      <span>{fxtr.venue}</span>
                                    </div>
                                  </div>

                                  <div className="shrink-0">
                                    <button
                                      onClick={() => toggleReminder(fxtr.id, `${fxtr.homeTeam} vs ${fxtr.awayTeam}`)}
                                      className={`text-xs w-full sm:w-auto px-4 py-2 rounded-lg border font-bold flex items-center justify-center gap-1.5 transition-all ${isSaved ? 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30' : 'bg-slate-850 hover:bg-slate-800 border-slate-700 text-slate-300'}`}
                                    >
                                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-indigo-400 text-indigo-400' : ''}`} />
                                      {isSaved ? "Saved Reminder ✓" : "Notify Me"}
                                    </button>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        ) : (
                          <div className={`p-8 text-center rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-850' : 'bg-slate-50 border-slate-200'}`}>
                            <p className="text-slate-500 text-sm">No upcoming fixtures scheduled for this league at present.</p>
                          </div>
                        )}
                      </div>

                      {/* LEADERBOARD STANDINGS */}
                      <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-815' : 'bg-white border-slate-200 shadow-sm'}`}>
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-base font-black tracking-tight text-slate-100 flex items-center gap-2">
                            <Trophy className="text-indigo-400" /> Championship Standings / Rankings
                          </h3>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs text-slate-300">
                            <thead>
                              <tr className="border-b border-slate-800 text-[10px] text-slate-500 uppercase font-mono">
                                <th className="py-2.5">Pos</th>
                                <th className="py-2.5">Name/Nation</th>
                                <th className="py-2.5">Tournament Points</th>
                                <th className="py-2.5 text-right">Trend / Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/40">
                              {activeLeague.rankings.map(rnk => (
                                <tr key={rnk.position} className="hover:bg-slate-850/40 transition-colors">
                                  <td className="py-3 font-semibold text-slate-400">#{rnk.position}</td>
                                  <td className="py-3 font-extrabold text-slate-200 flex items-center gap-1.5">
                                    🛡️ {rnk.name}
                                  </td>
                                  <td className="py-3 font-mono text-indigo-400 font-bold">{rnk.points}</td>
                                  <td className="py-3 text-right font-semibold">
                                    {rnk.change === 'up' && (
                                      <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                                        <ArrowUpRight className="w-3.5 h-3.5" /> CLIMBING
                                      </span>
                                    )}
                                    {rnk.change === 'down' && (
                                      <span className="inline-flex items-center gap-1 text-[10px] text-rose-400 font-bold bg-rose-500/10 px-2 py-0.5 rounded">
                                        <ArrowDownRight className="w-3.5 h-3.5" /> DOWN
                                      </span>
                                    )}
                                    {rnk.change === 'stable' && (
                                      <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 font-bold bg-slate-800 px-2 py-0.5 rounded">
                                        STABLE
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                    </div>
                  )
                })}

              </div>
            )}

            {/* TAB CONTENT: LIVE SCORES & RESULTS (SIMULATED MATCHROOMS) */}
            {activeTab === 'live' && (
              <div className="space-y-6" id="live-scores-tab">
                {/* 🆕 🖼️ REQUIRED SECTION COVER BANNER */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-indigo-500/20" id="live-room-banner">
                  <img
                    src="https://images.unsplash.com/photo-1540747737956-378724044432?auto=format&fit=crop&q=80&w=1200"
                    alt="Cricket pitch live view"
                    className="w-full h-44 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent flex flex-col justify-end p-6">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="bg-rose-500 h-2 w-2 rounded-full animate-ping"></span>
                      <span className="bg-rose-500 h-2 w-2 rounded-full absolute"></span>
                      <span className="text-xs font-mono font-black text-rose-400 uppercase tracking-widest pl-3">LIVE ACTION ROOM</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white">Interactive Score Simulator</h2>
                    <p className="text-xs text-slate-300 mt-1">
                      Run the real-time simulation engine to update match events, logs, and scorecards below!
                    </p>
                  </div>
                </div>

                {/* MATCHROOM SELECTOR BADGES */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5" id="live-selector-pills">
                  {liveMatches.map(m => {
                    const isActive = selectedLiveMatchId === m.id;
                    return (
                      <button
                        key={m.id}
                        onClick={() => setSelectedLiveMatchId(m.id)}
                        className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden ${isActive ? 'bg-indigo-600 text-white border-indigo-500 shadow-md' : 'bg-slate-900 border-slate-850 hover:bg-slate-800 text-slate-300'}`}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[9px] font-mono font-bold tracking-wider uppercase opacity-80">{m.sport}</span>
                          <span className={`w-1.5 h-1.5 rounded-full ${m.status === 'LIVE' ? 'bg-rose-500 animate-pulse' : 'bg-slate-500'}`}></span>
                        </div>
                        <h4 className="font-extrabold text-xs truncate">{m.homeTeam} vs {m.awayTeam}</h4>
                        <span className="text-[11px] font-mono mt-1 pr-1 font-bold tracking-wide text-indigo-200 block">
                          SCORE: {m.homeScore} - {m.awayScore}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* ACTIVE SELECTED MATCH EXPANSION & DETAILED PANEL */}
                {liveMatches.map(match => {
                  if (match.id !== selectedLiveMatchId) return null;

                  return (
                    <div key={match.id} className="space-y-6 animate-fadeIn">
                      
                      {/* Active Game Score Card Deck */}
                      <div className={`p-6 rounded-2xl border text-center ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-md'}`} id={`live-bigcard-${match.id}`}>
                        <span className="text-[10px] font-black tracking-widest text-indigo-400 uppercase font-mono block mb-2">
                          {match.competition} • VENUE: {match.venue}
                        </span>

                        <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-4">
                          {/* Home */}
                          <div className="text-center space-y-2">
                            <div className="w-16 h-16 bg-slate-800 border-2 border-indigo-500/30 rounded-full mx-auto flex items-center justify-center text-xl font-bold">
                              🛡️
                            </div>
                            <h3 className="text-lg sm:text-xl font-black text-slate-100">{match.homeTeam}</h3>
                            <span className="text-xs text-slate-400">HOME CONTENDER</span>
                          </div>

                          {/* Scores big visual */}
                          <div className="text-center space-y-2">
                            <span className={`text-[10px] font-bold px-3 py-1 bg-rose-500/25 text-rose-400 border border-rose-500/30 rounded-full inline-block ${match.status === 'LIVE' ? 'animate-pulse' : ''}`}>
                              {match.status} {match.timeElapsed && `• ${match.timeElapsed}`}
                            </span>
                            <div className="text-4xl sm:text-5xl font-black font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-pink-400 to-purple-400">
                              {match.homeScore} : {match.awayScore}
                            </div>
                            {match.summaryText && (
                              <p className="text-xs text-indigo-200 bg-slate-950 px-4 py-2 rounded-lg max-w-sm mx-auto leading-relaxed italic border border-slate-850">
                                "{match.summaryText}"
                              </p>
                            )}
                          </div>

                          {/* Away */}
                          <div className="text-center space-y-2">
                            <div className="w-16 h-16 bg-slate-800 border-2 border-indigo-500/30 rounded-full mx-auto flex items-center justify-center text-xl font-bold">
                              ⚔️
                            </div>
                            <h3 className="text-lg sm:text-xl font-black text-slate-100">{match.awayTeam}</h3>
                            <span className="text-xs text-slate-400">AWAY CONTENDER</span>
                          </div>
                        </div>

                        {/* ENGAGING SIMULATOR CONTROLS */}
                        <div className="mt-6 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                          <div className="text-left">
                            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wide">Live Stream Match Simulator</h4>
                            <p className="text-[11px] text-slate-400">Toggle simulation to run background score updates automatically.</p>
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                setIsSimulating(!isSimulating);
                                triggerToast(isSimulating ? "Disabled live mock score changes" : "⚡ Interactive simulation enabled! Sports logic runs every 5s.");
                              }}
                              className={`text-xs px-4 py-2.5 rounded-lg border font-bold flex items-center gap-2 transition-all ${isSimulating ? 'bg-rose-600 text-white border-rose-500' : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}`}
                            >
                              <Play className={`w-4 h-4 ${isSimulating ? 'fill-white' : ''}`} />
                              {isSimulating ? "Simulating Active" : "Run Simulation Engine"}
                            </button>

                            <button
                              onClick={() => {
                                setLiveMatches(INITIAL_LIVE_MATCHES);
                                setSimulationLogs([
                                  "Simulator reset coordinates completed.",
                                  "Reset scoreboard parameters to initial season standards."
                                ]);
                                triggerToast("Scores reset to raw database default status!");
                              }}
                              className="text-xs px-3 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200"
                              title="Reset scoreboard parameters"
                            >
                              <RotateCcw className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* STATS PROGRESS BARS CONTAINER */}
                      <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                        <h3 className="text-sm font-black text-indigo-400 tracking-wider uppercase mb-4 flex items-center gap-1.5">
                          <Activity className="w-4.5 h-4.5" /> Detailed Competitor Statistics
                        </h3>
                        
                        <div className="space-y-4" id="match-center-stats">
                          {match.stats.map((stat, sIdx) => {
                            // Calculate percentage support for visual styling
                            let hVal = typeof stat.homeValue === 'number' ? stat.homeValue : parseFloat(String(stat.homeValue));
                            let aVal = typeof stat.awayValue === 'number' ? stat.awayValue : parseFloat(String(stat.awayValue));
                            let total = hVal + aVal;
                            let homePct = total > 0 ? (hVal / total) * 100 : 50;
                            if (isNaN(homePct)) homePct = 50;

                            return (
                              <div key={sIdx} className="space-y-1">
                                <div className="flex justify-between items-center text-xs">
                                  <span className="font-extrabold text-slate-200 text-left w-12">{stat.homeValue}</span>
                                  <span className="text-slate-400 font-bold uppercase text-[10px] tracking-wide shrink-0">{stat.label}</span>
                                  <span className="font-extrabold text-slate-200 text-right w-12">{stat.awayValue}</span>
                                </div>
                                {/* Bar chart indicator */}
                                <div className="h-2 rounded-full overflow-hidden bg-slate-800 flex">
                                  <div
                                    className="bg-indigo-500 h-full transition-all duration-500"
                                    style={{ width: `${homePct}%` }}
                                  ></div>
                                  <div
                                    className="bg-pink-500 h-full transition-all duration-500"
                                    style={{ width: `${100 - homePct}%` }}
                                  ></div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>

                      {/* SIMULATION REAL TIME TEXT LOG */}
                      <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                        <div className="flex justify-between items-center mb-3">
                          <h3 className="text-sm font-black text-indigo-400 tracking-wider uppercase flex items-center gap-1.5">
                            <Info className="w-4.5 h-4.5" /> Simulation Live Stream Commentary
                          </h3>
                          <span className="text-[10px] font-mono text-slate-500">
                            Updates trigger automatically
                          </span>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 h-44 overflow-y-auto space-y-2.5 text-left font-mono text-[11px] leading-relaxed">
                          {simulationLogs.map((log, lIdx) => (
                            <div key={lIdx} className="flex gap-2">
                              <span className="text-slate-500 shrink-0 select-none">[{lIdx + 1}]</span>
                              <span className={lIdx === 0 ? 'text-indigo-400 font-bold' : 'text-slate-400'}>
                                {log}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  )
                })}

              </div>
            )}

            {/* TAB CONTENT: USER PROFILE & INTERESTS */}
            {activeTab === 'profile' && (
              <div className="space-y-6" id="user-profile-tab">
                {/* 🆕 🖼️ REQUIRED SECTION COVER BANNER */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-indigo-500/20" id="profile-banner">
                  <img
                    src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=1200"
                    alt="Football pitch lights closeup"
                    className="w-full h-40 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent flex flex-col justify-end p-6">
                    <h2 className="text-2xl sm:text-3xl font-black text-white">Your Analytics & Settings</h2>
                    <p className="text-xs text-slate-300 mt-1">
                      Personalize interests feeds, notification controls, and view saved tournament reminders.
                    </p>
                  </div>
                </div>

                {/* USER PROFILE CARD */}
                <div className={`p-6 rounded-2xl border text-left ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`} id="user-info-card">
                  <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-xl shadow-indigo-500/5 shrink-0">
                      <Users className="w-8 h-8 text-indigo-400" />
                    </div>
                    <div className="space-y-1.5 flex-1 text-center sm:text-left">
                      <h3 className="text-xl font-extrabold text-slate-100">{profile.name}</h3>
                      <p className="text-xs text-indigo-400 font-mono">AUTHORIZED RESIDENT FAN • REGIONAL CODES: NORTH AMERICA</p>
                      
                      <div className="flex flex-wrap justify-center sm:justify-start gap-3 pt-2 text-xs font-mono font-bold text-slate-400">
                        <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-950 border border-slate-800 rounded-lg">
                          🔔 Reminders: {profile.reminders.length} Booked
                        </span>
                        <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-950 border border-slate-800 rounded-lg">
                          📍 Timezone: UTC
                        </span>
                        <button
                          onClick={() => {
                            setIsAuthenticated(false);
                            setLoginName('');
                            triggerToast("Logged out successfully. Select dynamic profile!");
                          }}
                          className="flex items-center gap-1.5 px-3 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-lg transition-all font-bold"
                          title="Return to Onboarding authentication desk"
                        >
                          🚪 Switch Account / Logout
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* VISUAL SPORTS PREFERENCES CONTROLLERS */}
                <div className={`p-6 rounded-2xl border text-left ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`} id="favorites-categories-box">
                  <h3 className="text-sm font-black text-indigo-400 tracking-wider uppercase mb-3 flex items-center gap-2">
                    <Heart className="w-4.5 h-4.5 fill-pink-500 text-pink-500" /> Personalized Interests Preferences
                  </h3>
                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                    Select your preferred global sports elements. Our system will generate a custom personalized activity stream based precisely on these coordinates!
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {['Football', 'Cricket', 'Tennis', 'Basketball', 'Olympics & Athletics'].map(sport => {
                      const isFavorited = profile.favoriteSports.includes(sport);
                      return (
                        <button
                          key={sport}
                          onClick={() => toggleFavSport(sport)}
                          className={`text-xs px-4 py-2 bg-slate-100 rounded-lg border font-bold flex items-center gap-2 transition-all ${isFavorited ? 'bg-indigo-600/30 text-indigo-400 border-indigo-500/40' : 'bg-slate-950 border-slate-850 hover:bg-slate-800/60 text-slate-400'}`}
                        >
                          {isFavorited ? '❤️' : '🤍'} {sport}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* REMINDERS LIST WITH ACTIVE REMOVAL ACTIONS */}
                <div className={`p-6 rounded-2xl border text-left ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`} id="reminders-overview-box">
                  <h3 className="text-sm font-black text-indigo-400 tracking-wider uppercase mb-3 flex items-center gap-1.5">
                    <Bookmark className="w-4.5 h-4.5" /> Bookmarked Reminders & Schedules ({profile.reminders.length})
                  </h3>
                  
                  {profile.reminders.length === 0 ? (
                    <div className="p-8 text-center bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-500">
                      No tournament schedules bookmarked. Explore the "Events" or "Sports" tabs to toggle notification alerts!
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {profile.reminders.map(remId => {
                        // Find match metadata from events or fixtures
                        const foundEvent = GLOBAL_EVENTS.find(e => e.id === remId);
                        const foundFixture = SPORT_CATEGORIES.flatMap(s => s.fixtures).find(f => f.id === remId);
                        
                        const title = foundEvent ? foundEvent.title : (foundFixture ? `${foundFixture.homeTeam} vs ${foundFixture.awayTeam}` : 'Global Matchup');
                        const subtitle = foundEvent ? `Global Tournament • ${foundEvent.dates}` : (foundFixture ? `${foundFixture.stage} • ${foundFixture.date}` : 'Upcoming Event');
                        const location = foundEvent ? foundEvent.location : (foundFixture ? foundFixture.venue : 'International Arena');

                        return (
                          <div
                            key={remId}
                            className="p-3.5 rounded-xl bg-slate-950 border border-slate-850 flex justify-between items-center text-xs gap-4"
                          >
                            <div className="space-y-1 text-left min-w-0">
                              <h4 className="font-extrabold text-slate-200 truncate">{title}</h4>
                              <p className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5 shrink-0" /> {subtitle}
                              </p>
                              <p className="text-[11px] text-slate-500 truncate flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" /> {location}
                              </p>
                            </div>

                            <button
                              onClick={() => toggleReminder(remId, title)}
                              className="p-2 text-rose-450 hover:bg-rose-500/10 text-rose-400 rounded-lg shrink-0 border border-rose-500/20"
                              title="Delete bookmark"
                            >
                              <X className="w-4.5 h-4.5" />
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>

                {/* PERSONALIZED FEED ELEMENT GENERATION */}
                <div className={`p-6 rounded-2xl border text-left ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`} id="personalized-feed-box">
                  <h3 className="text-sm font-black text-indigo-400 tracking-wider uppercase mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-4.5 h-4.5 text-indigo-400 animate-pulse" /> Your Algorithmic Custom Activity Stream
                  </h3>
                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                    Personalized based on interests selections in interests panel above.
                  </p>

                  <div className="space-y-3">
                    {getPersonalizedNews().length === 0 ? (
                      <div className="p-8 text-center bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-500">
                        No customized interests registered yet. Keep "Football" or "Cricket" toggled above to draw news streams!
                      </div>
                    ) : (
                      getPersonalizedNews().map(article => (
                        <div
                          key={article.id}
                          onClick={() => setActiveNews(article)}
                          className="p-3.5 rounded-xl bg-slate-950/65 hover:bg-slate-950 border border-slate-850 hover:border-slate-750 transition-all cursor-pointer flex gap-4 text-xs text-left"
                        >
                          <img
                            src={article.image}
                            alt=""
                            className="w-16 h-16 rounded-lg object-cover shrink-0"
                          />
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] font-mono font-black text-indigo-400 uppercase tracking-widest bg-indigo-505/10 rounded px-1.5 py-0.2 border border-indigo-505/20">
                                {article.sport}
                              </span>
                              <span className="text-[10px] text-slate-500">{article.date}</span>
                            </div>
                            <h4 className="font-extrabold text-slate-200 text-xs sm:text-sm truncate hover:text-indigo-400 transition-colors">
                              {article.title}
                            </h4>
                            <p className="text-[11px] text-slate-400 line-clamp-1 leading-relaxed">{article.summary}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* AI ASSISTANT COLUMN (4 COLS) - PERSISTENT & BEAUTIFULLY POLISHED */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className={`p-4 sm:p-5 rounded-2xl border text-left sticky top-[96px] flex flex-col h-[560px] ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`} id="ai-assistant-wrapper">
              
              {/* AI HEADER */}
              <div className="pb-3 border-b border-indigo-500/20 flex justify-between items-center" id="ai-header-panel">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg text-white">
                    <Sparkles className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-xs sm:text-sm text-slate-100 flex items-center gap-1.5">
                      Gemini Sports AI Room
                    </h3>
                    <span className="text-[9px] text-indigo-400 font-mono uppercase tracking-widest font-black block">Server-Side Integration</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 bg-emerald-505/10 border border-emerald-500/25 px-2 py-0.5 rounded text-[9px] font-mono text-emerald-400 font-bold">
                  <span>● ONLINE</span>
                </div>
              </div>

              {/* MESSAGES VIEW SCRATCHPAD */}
              <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1 text-xs" id="chat-scroller-area">
                {aiChatHistory.map((chat, idx) => {
                  const isUser = chat.role === 'user';
                  return (
                    <div key={idx} className={`flex ${isUser ? 'justify-end' : 'justify-start'} text-left`}>
                      <div className={`p-3 max-w-[85%] rounded-xl shadow-md border ${isUser ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-slate-950 text-slate-200 border-slate-850'}`}>
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <span className="font-bold text-[10px] tracking-wide text-slate-400">
                            {isUser ? `${profile.name.toUpperCase()} (You)` : 'GEMINI COORDINATOR'}
                          </span>
                          <span className="text-[9px] text-slate-600 font-mono">
                            {chat.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        
                        {/* Render simple HTML style markdown equivalents for formatting */}
                        <div className="leading-relaxed text-[11.5px] whitespace-pre-line text-left space-y-1 select-text">
                          {chat.text}
                        </div>
                      </div>
                    </div>
                  )
                })}

                {/* Loading Bubble */}
                {isAiLoading && (
                  <div className="flex justify-start text-left">
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-850 text-slate-400 flex items-center gap-2">
                      <span className="flex h-1.5 w-1.5 rounded-full bg-indigo-500 animate-bounce"></span>
                      <span className="flex h-1.5 w-1.5 rounded-full bg-indigo-500 animate-bounce delay-100"></span>
                      <span className="flex h-1.5 w-1.5 rounded-full bg-indigo-500 animate-bounce delay-200"></span>
                      <span className="text-[10px] font-mono font-bold tracking-wider">Gemini is synthesizing sports analytics...</span>
                    </div>
                  </div>
                )}
                
                <div ref={chatBottomRef} />
              </div>

              {/* SUGGESTION COORDINATES */}
              <div className="py-2.5 border-t border-slate-800/60" id="ai-quick-triggers">
                <span className="text-[9px] uppercase font-mono text-slate-500 block mb-1.5 font-bold tracking-wider">RECOMMENDED PROMPTS</span>
                <div className="flex flex-wrap gap-1">
                  <button
                    id="ai-prompt-world-cup"
                    onClick={() => handleAiInquiry("Predict the champion candidates for FIFA Men's World Cup 2026 scheduling")}
                    className="text-[10px] bg-slate-950 hover:bg-indigo-950/60 hover:text-indigo-400 border border-slate-850 px-2.5 py-1 text-slate-400 rounded-lg text-left"
                  >
                    🚀 World Cup 2026 Forecast
                  </button>
                  <button
                    id="ai-prompt-cricket-wc"
                    onClick={() => handleAiInquiry("What countries host the 2027 ICC Cricket World Cup (ODI) and their dates?")}
                    className="text-[10px] bg-slate-950 hover:bg-indigo-950/60 hover:text-indigo-400 border border-slate-850 px-2.5 py-1 text-slate-400 rounded-lg text-left"
                  >
                    🏏 Cricket WC 2027 Schedule
                  </button>
                  <button
                    id="ai-prompt-yamal-star"
                    onClick={() => handleAiInquiry("Explain Lamine Yamal's statistics and role in Spain's football matches")}
                    className="text-[10px] bg-slate-950 hover:bg-indigo-950/60 hover:text-indigo-400 border border-slate-850 px-2.5 py-1 text-slate-400 rounded-lg text-left"
                  >
                    ⚽ Star Lamine Yamal Review
                  </button>
                </div>
              </div>

              {/* INPUT BOX CONTROL */}
              <div className="pt-2" id="ai-input-form">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAiInquiry();
                    }}
                    placeholder="Ask AI Coordinator about 2026-2028 sports..."
                    className={`flex-1 text-xs px-3 py-2.5 rounded-lg border outline-none ${darkMode ? 'bg-slate-950 border-slate-800 focus:ring-1 focus:ring-indigo-500 text-slate-100' : 'bg-slate-100 border-slate-300 focus:ring-1 focus:ring-indigo-400 text-slate-900'}`}
                  />
                  <button
                    onClick={() => handleAiInquiry()}
                    className="p-2.5 bg-indigo-600 hover:bg-indigo-505 rounded-lg text-white font-bold transition-all shadow-md shadow-indigo-600/20"
                    title="Send to assistant"
                  >
                    <Send className="w-4.5 h-4.5" />
                  </button>
                </div>
                <span className="text-[9px] text-slate-500 text-center block mt-1.5 font-mono">
                  Grounding engine: Sports database 2026-2028
                </span>
              </div>

            </div>

          </div>

        </div>
      </main>

      {/* DETAILED NEWS MODAL POPUP */}
      {activeNews && (
        <div className="fixed inset-0 bg-slate-950/80 z-50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn" id="news-details-modal">
          <div className={`max-w-2xl w-full rounded-2xl overflow-hidden border shadow-2xl ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 text-slate-900'}`} id="inside-modal-card">
            <div className="relative h-56 sm:h-72">
              <img
                src={activeNews.image}
                alt={activeNews.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 text-white"></div>
              <button
                onClick={() => setActiveNews(null)}
                className="absolute top-4 right-4 p-2 bg-slate-950/80 rounded-full text-slate-200 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="flex gap-2">
                  <span className="bg-indigo-600 px-2 py-0.5 rounded text-[10px] font-mono uppercase font-black">
                    {activeNews.sport}
                  </span>
                  <span className="bg-slate-800 px-2 py-0.5 rounded text-[10px] font-mono">
                    {activeNews.readTime}
                  </span>
                </div>
                <h3 className="text-lg sm:text-2xl font-black mt-1.5 text-left leading-normal text-slate-100 drop-shadow">
                  {activeNews.title}
                </h3>
              </div>
            </div>

            <div className="p-6 text-left space-y-4">
              <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                <span>By Athletic Staff Sports Reporter</span>
                <span>Published: {activeNews.date}</span>
              </div>

              <blockquote className="border-l-4 border-indigo-500 pl-4 py-1 italic text-xs sm:text-sm text-indigo-200">
                "{activeNews.summary}"
              </blockquote>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal whitespace-pre-line">
                {activeNews.content}
              </p>

              <div className="pt-4 border-t border-slate-850 flex justify-end gap-2 text-xs">
                <button
                  onClick={() => {
                    triggerToast("Article bookmarked to local reading pool!");
                  }}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-750 rounded-lg text-slate-300 transition-all font-bold"
                >
                  Save Offline
                </button>
                <button
                  onClick={() => setActiveNews(null)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-505 rounded-lg text-white font-bold transition-all"
                >
                  Dismiss Reader
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE PERSISTENT COMPACT DOCK TABBAR NAVIGATION (PORT: 3000 RENDERS PERFECTLY AT MULTI PLATFORMS) */}
      <nav className={`fixed bottom-0 left-0 right-0 z-40 border-t ${darkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-slate-200'} backdrop-blur-md shadow-2xl`} id="mobile-navigation-dock">
        <div className="max-w-md mx-auto px-4 py-2 sm:py-3 flex justify-around items-center">
          {[
            { id: 'home', icon: Trophy, label: 'Home' },
            { id: 'events', icon: Calendar, label: 'Events' },
            { id: 'sports', icon: Award, label: 'Sports' },
            { id: 'live', icon: Activity, label: 'Live' },
            { id: 'profile', icon: User, label: 'Profile' }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setShowNotificationCenter(false);
                }}
                className={`flex flex-col items-center justify-center p-1 sm:p-2 transition-all text-center shrink-0 ${isActive ? 'text-indigo-500 scale-105 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
                id={`tab-btn-${tab.id}`}
              >
                <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                <span className="text-[9px] sm:text-[10px] tracking-tight">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

    </div>
  );
}
