import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, List, Music, Volume2, X, Sparkles, MessageCircle, Film, Loader2, BookOpen, Map, WifiOff } from 'lucide-react';

// --- INSTRUCTIONS FOR PC/APK BUILD ---
// When you run 'npm install @supabase/supabase-js' on your PC,
// UNCOMMENT the line below to enable the database connection:
// import { createClient } from '@supabase/supabase-js';

/**
 * ANITUNE PLAYER
 * Currently running in "Preview Mode" to prevent white screen errors.
 */

// --- CONFIGURATION ---
const SUPABASE_URL = "YOUR_SUPABASE_URL_HERE"; 
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY_HERE";
const apiKey = ""; // Gemini API Key

// --- DATABASE CLIENT SETUP ---
// On PC, replace 'null' with: createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
const supabase = null; 

// --- FALLBACK DATA (Demo Mode) ---
const DEMO_PLAYLIST = [
  {
    id: 1,
    title: "Blade of Destruction",
    artist: "Demon S.",
    duration: "2:45",
    cover: "bg-red-200", 
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", 
    animeSymbol: "sun"
  },
  {
    id: 2,
    title: "Ninja Way",
    artist: "Konoha Beats",
    duration: "3:20",
    cover: "bg-green-200",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    animeSymbol: "leaf"
  },
  {
    id: 3,
    title: "Dedicate Your Heart",
    artist: "Scouts",
    duration: "4:10",
    cover: "bg-yellow-100",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    animeSymbol: "wings"
  },
];

// --- THEME CONFIGURATION ---
const THEMES = [
  { 
    day: "Sunday", 
    name: "Sun Breathing", 
    anime: "Demon Slayer", 
    character: "Tanjiro",
    bg: "bg-[#FFF5E6]", 
    secondary: "bg-[#FFD6A5]", 
    accent: "text-[#FF9F43]",
    button: "bg-[#FF9F43] hover:bg-[#EE8E32]",
    symbol: "☀️"
  },
  { 
    day: "Monday", 
    name: "Hidden Leaf", 
    anime: "Naruto", 
    character: "Naruto",
    bg: "bg-[#E8F5E9]", 
    secondary: "bg-[#C8E6C9]", 
    accent: "text-[#4CAF50]",
    button: "bg-[#4CAF50] hover:bg-[#388E3C]",
    symbol: "🍃"
  },
  { 
    day: "Tuesday", 
    name: "Survey Corps", 
    anime: "Attack on Titan", 
    character: "Levi",
    bg: "bg-[#F5F5DC]", 
    secondary: "bg-[#D7CCC8]", 
    accent: "text-[#5D4037]",
    button: "bg-[#795548] hover:bg-[#5D4037]",
    symbol: "⚔️"
  },
  { 
    day: "Wednesday", 
    name: "Nezuko's Box", 
    anime: "Demon Slayer", 
    character: "Nezuko",
    bg: "bg-[#FCE4EC]", 
    secondary: "bg-[#F8BBD0]", 
    accent: "text-[#E91E63]",
    button: "bg-[#E91E63] hover:bg-[#C2185B]",
    symbol: "🎀"
  },
  { 
    day: "Thursday", 
    name: "Thunder Breathing", 
    anime: "Demon Slayer", 
    character: "Zenitsu",
    bg: "bg-[#FFFDE7]", 
    secondary: "bg-[#FFF59D]", 
    accent: "text-[#FBC02D]",
    button: "bg-[#FBC02D] hover:bg-[#F9A825]",
    symbol: "⚡"
  },
  { 
    day: "Friday", 
    name: "Water Breathing", 
    anime: "Demon Slayer", 
    character: "Giyu",
    bg: "bg-[#E3F2FD]", 
    secondary: "bg-[#BBDEFB]", 
    accent: "text-[#2196F3]",
    button: "bg-[#2196F3] hover:bg-[#1976D2]",
    symbol: "🌊"
  },
  { 
    day: "Saturday", 
    name: "Akatsuki Cloud", 
    anime: "Naruto", 
    character: "Itachi",
    bg: "bg-[#FFEBEE]", 
    secondary: "bg-[#FFCDD2]", 
    accent: "text-[#D32F2F]",
    button: "bg-[#D32F2F] hover:bg-[#B71C1C]",
    symbol: "☁️"
  }
];

// --- ICONS ---
const LeafSymbol = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2C7 2 2 7 2 12C2 17 7 22 12 22C17 22 22 17 22 12C22 7 17 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" opacity="0.2"/>
    <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
  </svg>
);

const SunSymbol = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <circle cx="12" cy="12" r="5" />
    <path d="M12 2V4M12 20V22M4 12H2M22 12H20M5.6 5.6L4.2 4.2M19.8 19.8L18.4 18.4M5.6 18.4L4.2 19.8M19.8 4.2L18.4 5.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const CloudSymbol = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/>
  </svg>
);

const GetDaySymbol = ({ index, className }) => {
  if (index === 0) return <SunSymbol className={className} />; 
  if (index === 1) return <LeafSymbol className={className} />; 
  if (index === 6) return <CloudSymbol className={className} />; 
  return <Music className={className} />;
};

// --- GEMINI HELPER ---
async function generateGeminiContent(prompt) {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );
    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "Connection with the anime world failed...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The spirits are silent right now. Try again later!";
  }
}

export default function AniTuneApp() {
  const [currentTheme, setCurrentTheme] = useState(THEMES[0]);
  const [playlist, setPlaylist] = useState(DEMO_PLAYLIST);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isLoadingSongs, setIsLoadingSongs] = useState(false);
  const [usingOfflineMode, setUsingOfflineMode] = useState(true);
  
  // AI State
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiContent, setAiContent] = useState(null);
  const [aiMode, setAiMode] = useState(null);
  const [showAiModal, setShowAiModal] = useState(false);
  
  const audioRef = useRef(null);

  // 1. Theme Selection
  useEffect(() => {
    const today = new Date().getDay(); 
    setCurrentTheme(THEMES[today]);
  }, []);

  // 2. Fetch Songs from Supabase (Simulation)
  useEffect(() => {
    async function fetchSongs() {
      // If supabase was initialized, we would fetch here.
      // For now, we are in preview mode.
      if (!supabase) {
        setUsingOfflineMode(true);
        return; 
      }

      setIsLoadingSongs(true);
      try {
        const { data, error } = await supabase
          .from('songs')
          .select('*');

        if (error) throw error;

        if (data && data.length > 0) {
          const mappedSongs = data.map(song => ({
            id: song.id,
            title: song.title,
            artist: song.artist,
            src: song.url, 
            duration: "0:00", 
            cover: song.cover_color || "bg-slate-200",
            animeSymbol: song.anime_symbol || "music"
          }));
          setPlaylist(mappedSongs);
          setUsingOfflineMode(false);
        }
      } catch (err) {
        console.error("Error fetching songs:", err);
      } finally {
        setIsLoadingSongs(false);
      }
    }

    fetchSongs();
  }, []);

  // 3. Audio Handling
  useEffect(() => {
    if (isPlaying && audioRef.current) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          if (error.name !== 'AbortError') console.error("Playback error:", error);
        });
      }
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentSongIndex, playlist]); 

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const current = audioRef.current.currentTime;
    const dur = audioRef.current.duration;
    setCurrentTime(current);
    setDuration(dur);
    if (dur > 0) setProgress((current / dur) * 100);
  };

  const handleSongEnd = () => nextSong();

  const nextSong = () => {
    setCurrentSongIndex((prev) => (prev + 1) % playlist.length);
    setIsPlaying(true);
    setAiContent(null);
  };

  const prevSong = () => {
    setCurrentSongIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
    setIsPlaying(true);
    setAiContent(null);
  };

  // --- GEMINI FUNCTIONS ---

  const handleCharacterReaction = async () => {
    if (!playlist[currentSongIndex]) return;

    setIsAiLoading(true);
    setAiMode('reaction');
    setShowAiModal(true);
    setAiContent(null);
    
    const activeSong = playlist[currentSongIndex];
    const prompt = `You are ${currentTheme.character} from the anime ${currentTheme.anime}. 
    You are listening to the song "${activeSong.title}" by "${activeSong.artist}". 
    Give a short, one-sentence reaction to this music in your specific character voice. 
    Be expressive and reference your anime's world (e.g. breathing styles, chakra, titans).`;

    const result = await generateGeminiContent(prompt);
    setAiContent(result);
    setIsAiLoading(false);
  };

  const handleAnimeVision = async () => {
    if (!playlist[currentSongIndex]) return;

    setIsAiLoading(true);
    setAiMode('vision');
    setShowAiModal(true);
    setAiContent(null);

    const activeSong = playlist[currentSongIndex];
    const prompt = `Create a short description (approx 50 words) of an imaginary Anime Music Video (AMV) scene for the song "${activeSong.title}" by "${activeSong.artist}".
    The visual style should heavily feature the aesthetics of ${currentTheme.anime} and the character ${currentTheme.character}.
    Describe the lighting, the action, and the emotion of the scene.`;

    const result = await generateGeminiContent(prompt);
    setAiContent(result);
    setIsAiLoading(false);
  };

  const handleEpisodeGen = async () => {
    if (!playlist[currentSongIndex]) return;

    setIsAiLoading(true);
    setAiMode('episode');
    setShowAiModal(true);
    setAiContent(null);

    const activeSong = playlist[currentSongIndex];
    const prompt = `Write a short, exciting synopsis (max 40 words) for a filler episode of ${currentTheme.anime} that features the character ${currentTheme.character}.
    The episode's mood should match the song "${activeSong.title}".
    Start with "Episode Title: [Make up a title]".`;

    const result = await generateGeminiContent(prompt);
    setAiContent(result);
    setIsAiLoading(false);
  };

  const handleSideQuest = async () => {
    if (!playlist[currentSongIndex]) return;

    setIsAiLoading(true);
    setAiMode('quest');
    setShowAiModal(true);
    setAiContent(null);

    const activeSong = playlist[currentSongIndex];
    const prompt = `Create a brief, fun "Side Quest" for the listener (max 25 words). 
    It should be a simple real-world activity inspired by ${currentTheme.anime} and the mood of "${activeSong.title}". 
    Start with "Quest:". E.g. "Quest: Walk while listening and imagine..."`;

    const result = await generateGeminiContent(prompt);
    setAiContent(result);
    setIsAiLoading(false);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const activeSong = playlist[currentSongIndex];

  // Helper to get title for modal
  const getModalTitle = () => {
    if (aiMode === 'reaction') return `${currentTheme.character} says:`;
    if (aiMode === 'vision') return 'Anime Vision';
    if (aiMode === 'episode') return 'Episode Plot';
    if (aiMode === 'quest') return 'Your Side Quest';
    return 'Gemini AI';
  };

  // Helper to get icon for modal
  const getModalIcon = () => {
    if (aiMode === 'reaction') return <MessageCircle size={20} className={currentTheme.accent} />;
    if (aiMode === 'vision') return <Film size={20} className={currentTheme.accent} />;
    if (aiMode === 'episode') return <BookOpen size={20} className={currentTheme.accent} />;
    if (aiMode === 'quest') return <Map size={20} className={currentTheme.accent} />;
    return <Sparkles size={20} className={currentTheme.accent} />;
  };

  if (!activeSong) return <div className="min-h-screen flex items-center justify-center">Loading Anime Vibes...</div>;

  return (
    <div className={`min-h-screen w-full font-sans transition-colors duration-500 ease-in-out ${currentTheme.bg} text-slate-800 flex flex-col items-center relative overflow-hidden`}>
      
      {/* BACKGROUND */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
        <div className="absolute top-[-10%] right-[-10%] w-[50vh] h-[50vh] text-black">
          <GetDaySymbol index={THEMES.indexOf(currentTheme)} className="w-full h-full" />
        </div>
        <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      </div>

      {/* HEADER */}
      <header className="w-full max-w-md p-6 flex justify-between items-center z-10">
        <div>
          <h1 className={`text-2xl font-black tracking-tighter ${currentTheme.accent}`}>ANITUNE</h1>
          <p className="text-xs opacity-60 font-medium uppercase tracking-widest">{currentTheme.day} • {currentTheme.name}</p>
        </div>
        <button 
          onClick={() => setShowPlaylist(!showPlaylist)}
          className={`p-2 rounded-full ${currentTheme.secondary} ${currentTheme.accent} transition-transform active:scale-95 shadow-sm`}
        >
          {showPlaylist ? <X size={24} /> : <List size={24} />}
        </button>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 w-full max-w-md flex flex-col justify-center items-center px-6 relative z-10 pb-24">
        
        {/* Offline Indicator */}
        {usingOfflineMode && (
          <div className="absolute top-20 flex items-center gap-1 text-[10px] text-slate-400 font-bold bg-white/50 px-2 py-1 rounded-full">
            <WifiOff size={10} /> OFFLINE / DEMO MODE
          </div>
        )}

        {/* ART */}
        <div className="relative w-64 h-64 mb-6 group mt-4">
          <div className={`absolute inset-0 rounded-[2rem] transform rotate-6 opacity-40 ${currentTheme.button}`}></div>
          <div className={`absolute inset-0 rounded-[2rem] transform -rotate-6 opacity-40 ${currentTheme.accent} bg-current`}></div>
          <div className={`relative w-full h-full rounded-[2rem] shadow-xl overflow-hidden ${activeSong.cover} flex items-center justify-center border-4 border-white`}>
            <div className={`w-24 h-24 rounded-full border-8 border-white/30 flex items-center justify-center text-white/50 animate-pulse`}>
               <Music size={48} />
            </div>
            <div className="absolute bottom-4 right-4 text-white/40 font-bold text-4xl opacity-50 select-none pointer-events-none">
              音楽
            </div>
          </div>
        </div>

        {/* SONG INFO */}
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold mb-1 truncate max-w-[300px]">{activeSong.title}</h2>
          <p className={`font-medium opacity-70 ${currentTheme.accent}`}>{activeSong.artist}</p>
        </div>

        {/* AI FEATURES GRID */}
        <div className="grid grid-cols-2 gap-2 mb-6 w-full max-w-[320px]">
            <button 
              onClick={handleCharacterReaction}
              className={`flex items-center justify-center gap-1 px-2 py-2 rounded-xl text-xs font-bold bg-white/60 hover:bg-white/90 transition-all shadow-sm ${currentTheme.accent}`}
            >
              <MessageCircle size={14} className={isAiLoading && aiMode === 'reaction' ? 'animate-spin' : ''} />
              {currentTheme.character} Reacts
            </button>
            <button 
              onClick={handleAnimeVision}
              className={`flex items-center justify-center gap-1 px-2 py-2 rounded-xl text-xs font-bold bg-white/60 hover:bg-white/90 transition-all shadow-sm ${currentTheme.accent}`}
            >
              <Film size={14} className={isAiLoading && aiMode === 'vision' ? 'animate-spin' : ''} />
              Anime Vision
            </button>
            <button 
              onClick={handleEpisodeGen}
              className={`flex items-center justify-center gap-1 px-2 py-2 rounded-xl text-xs font-bold bg-white/60 hover:bg-white/90 transition-all shadow-sm ${currentTheme.accent}`}
            >
              <BookOpen size={14} className={isAiLoading && aiMode === 'episode' ? 'animate-spin' : ''} />
              Episode Plot
            </button>
            <button 
              onClick={handleSideQuest}
              className={`flex items-center justify-center gap-1 px-2 py-2 rounded-xl text-xs font-bold bg-white/60 hover:bg-white/90 transition-all shadow-sm ${currentTheme.accent}`}
            >
              <Map size={14} className={isAiLoading && aiMode === 'quest' ? 'animate-spin' : ''} />
              Side Quest
            </button>
        </div>

        {/* PROGRESS */}
        <div className="w-full mb-8">
          <div className="flex justify-between text-xs font-bold opacity-40 mb-2">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
          <div 
            className="w-full h-2 bg-black/5 rounded-full overflow-hidden cursor-pointer relative"
            onClick={(e) => {
              if (audioRef.current && duration) {
                const bounds = e.currentTarget.getBoundingClientRect();
                const newTime = ((e.clientX - bounds.left) / bounds.width) * duration;
                audioRef.current.currentTime = newTime;
              }
            }}
          >
            <div 
              className={`h-full ${currentTheme.button} transition-all duration-100 ease-linear`}
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* CONTROLS */}
        <div className="flex items-center justify-between w-full max-w-[280px]">
          <button onClick={prevSong} className="p-3 opacity-60 hover:opacity-100 transition-opacity">
            <SkipBack size={28} />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg transform transition-all active:scale-95 hover:shadow-xl hover:-translate-y-1 ${currentTheme.button}`}
          >
            {isPlaying ? (
              <Pause size={28} fill="currentColor" />
            ) : (
              <Play size={28} fill="currentColor" className="ml-1" />
            )}
          </button>

          <button onClick={nextSong} className="p-3 opacity-60 hover:opacity-100 transition-opacity">
            <SkipForward size={28} />
          </button>
        </div>
      </main>

      {/* --- AI MODAL --- */}
      {showAiModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-black/20 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setShowAiModal(false)}>
           <div className="bg-white rounded-2xl p-6 shadow-2xl max-w-sm w-full relative overflow-hidden" onClick={e => e.stopPropagation()}>
              <div className={`absolute top-0 left-0 w-full h-1 ${currentTheme.button}`}></div>
              <button onClick={() => setShowAiModal(false)} className="absolute top-4 right-4 opacity-50 hover:opacity-100"><X size={20}/></button>
              
              <div className="flex items-center gap-2 mb-4">
                 {getModalIcon()}
                 <h3 className="font-bold text-lg">{getModalTitle()}</h3>
              </div>

              <div className="min-h-[100px] flex items-center justify-center">
                 {isAiLoading ? (
                   <div className="flex flex-col items-center gap-2 text-slate-400">
                      <Loader2 size={32} className="animate-spin" />
                      <span className="text-xs font-medium">Summoning {currentTheme.anime} spirits...</span>
                   </div>
                 ) : (
                   <div className="text-slate-700 leading-relaxed font-medium">
                     {aiMode === 'reaction' ? (
                        <div className="flex gap-3">
                           <div className={`w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-lg shadow-inner ${currentTheme.button}`}>
                              {currentTheme.character[0]}
                           </div>
                           <p className="italic text-sm">"{aiContent}"</p>
                        </div>
                     ) : (
                        <p className="text-sm border-l-4 pl-3 border-slate-200">{aiContent}</p>
                     )}
                   </div>
                 )}
              </div>
           </div>
        </div>
      )}

      {/* --- PLAYLIST OVERLAY --- */}
      {showPlaylist && (
        <div className="absolute inset-0 z-20 bg-white/90 backdrop-blur-md flex flex-col p-6 animate-in slide-in-from-bottom-10 fade-in duration-300">
           <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Up Next</h2>
              <button onClick={() => setShowPlaylist(false)} className="p-2 bg-black/5 rounded-full"><X size={20}/></button>
           </div>
           
           {isLoadingSongs ? (
             <div className="flex justify-center py-10"><Loader2 className="animate-spin" /></div>
           ) : (
             <div className="space-y-3 overflow-y-auto pb-20">
               {playlist.map((song, idx) => (
                 <div 
                    key={song.id} 
                    onClick={() => { setCurrentSongIndex(idx); setIsPlaying(true); setShowPlaylist(false); }}
                    className={`flex items-center p-3 rounded-xl transition-colors cursor-pointer ${currentSongIndex === idx ? currentTheme.secondary : 'hover:bg-black/5'}`}
                 >
                    <div className={`w-10 h-10 rounded-lg mr-4 flex items-center justify-center text-xs font-bold ${currentTheme.bg}`}>
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className={`font-bold text-sm ${currentSongIndex === idx ? currentTheme.accent : 'text-slate-700'}`}>{song.title}</h3>
                      <p className="text-xs opacity-50">{song.artist}</p>
                    </div>
                    {currentSongIndex === idx && <div className="ml-auto animate-pulse">
                      <Volume2 size={16} className={currentTheme.accent} />
                    </div>}
                 </div>
               ))}
             </div>
           )}
        </div>
      )}

      {/* --- AD BANNER --- */}
      <div className="w-full bg-white border-t border-black/5 p-3 z-30">
        <div className="w-full h-16 bg-slate-100 border border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center relative overflow-hidden">
           <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-200 px-1 rounded absolute top-1 right-1">Ad</span>
           <p className="text-xs text-slate-500 font-medium">✨ Premium Anime Merch Store ✨</p>
           <p className="text-[10px] text-slate-400">Get your {currentTheme.anime} figures today!</p>
           <div className={`mt-1 px-3 py-0.5 text-[10px] text-white rounded-full ${currentTheme.button}`}>Shop Now</div>
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={activeSong?.src}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleSongEnd}
      />
    </div>
  );
}
