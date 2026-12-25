import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  // 3 трека с реальным воспроизведением
  {
    id: 1,
    title: 'Night Drive',
    artist: 'Synthwave Lab',
    album: 'Neon Roads',
    duration: '6:12',
    cover: 'https://picsum.photos/seed/sp1/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    hasAudio: true,
  },
  {
    id: 2,
    title: 'Electric Horizon',
    artist: 'Pulse Runner',
    album: 'Midnight City',
    duration: '7:05',
    cover: 'https://picsum.photos/seed/sp2/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    hasAudio: true,
  },
  {
    id: 3,
    title: 'Rainy Lo-Fi',
    artist: 'Chill Beats',
    album: 'Coffee & Code',
    duration: '5:44',
    cover: 'https://picsum.photos/seed/sp3/300/300',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    hasAudio: true,
  },

  // 15 фейковых треков
  { id: 4, title: 'Sunset Blvd', artist: 'Kairo', album: 'Summer Vibes', duration: '3:24', cover: 'https://picsum.photos/seed/sp4/300/300', hasAudio: false },
  { id: 5, title: 'Lost in Tokyo', artist: 'Aoi', album: 'Shibuya Nights', duration: '2:58', cover: 'https://picsum.photos/seed/sp5/300/300', hasAudio: false },
  { id: 6, title: 'Gravity Zero', artist: 'Orbit', album: 'Deep Space', duration: '4:12', cover: 'https://picsum.photos/seed/sp6/300/300', hasAudio: false },
  { id: 7, title: 'Cold Brew', artist: 'Lofi Panda', album: 'Morning Routine', duration: '2:35', cover: 'https://picsum.photos/seed/sp7/300/300', hasAudio: false },
  { id: 8, title: 'Echoes', artist: 'Silverline', album: 'Reflections', duration: '3:49', cover: 'https://picsum.photos/seed/sp8/300/300', hasAudio: false },
  { id: 9, title: 'Fast Lane', artist: 'Turbo Kid', album: 'Overdrive', duration: '3:15', cover: 'https://picsum.photos/seed/sp9/300/300', hasAudio: false },
  { id: 10, title: 'Ocean Eyes (Remix)', artist: 'Wavez', album: 'Blue Tides', duration: '3:52', cover: 'https://picsum.photos/seed/sp10/300/300', hasAudio: false },
  { id: 11, title: 'After Hours', artist: 'The Echo', album: 'Late Shift', duration: '4:01', cover: 'https://picsum.photos/seed/sp11/300/300', hasAudio: false },
  { id: 12, title: 'Golden Hour', artist: 'Milo', album: 'Warm Days', duration: '3:08', cover: 'https://picsum.photos/seed/sp12/300/300', hasAudio: false },
  { id: 13, title: 'Cyber Funk', artist: 'Neon Grid', album: '2099', duration: '3:33', cover: 'https://picsum.photos/seed/sp13/300/300', hasAudio: false },
  { id: 14, title: 'Velvet Sky', artist: 'Luna', album: 'Stargazer', duration: '4:20', cover: 'https://picsum.photos/seed/sp14/300/300', hasAudio: false },
  { id: 15, title: 'Street Lights', artist: 'Urban Flow', album: 'Concrete', duration: '2:49', cover: 'https://picsum.photos/seed/sp15/300/300', hasAudio: false },
  { id: 16, title: 'Bassline Theory', artist: 'DJ Novak', album: 'Club Edit', duration: '3:17', cover: 'https://picsum.photos/seed/sp16/300/300', hasAudio: false },
  { id: 17, title: 'Faded Memories', artist: 'Paper Planes', album: 'Old Tape', duration: '3:44', cover: 'https://picsum.photos/seed/sp17/300/300', hasAudio: false },
  { id: 18, title: 'Final Boss', artist: 'Pixel Core', album: '8-Bit Legends', duration: '2:54', cover: 'https://picsum.photos/seed/sp18/300/300', hasAudio: false },
];

const PLAYLISTS = [
  { id: 2, name: 'Для кодинга', count: 'Плейлист • Lo-Fi & Synth', cover: 'https://picsum.photos/seed/pl2/100/100' },
  { id: 3, name: 'В дорогу', count: 'Плейлист • Night Vibes', cover: 'https://picsum.photos/seed/pl3/100/100' },
  { id: 4, name: 'Тренировка', count: 'Плейлист • Energy Mix', cover: 'https://picsum.photos/seed/pl4/100/100' },
  { id: 5, name: 'Ночной вайб', count: 'Плейлист • Chillhop', cover: 'https://picsum.photos/seed/pl5/100/100' },
];

const PlayIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const PauseIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
  </svg>
);

const HeartIcon = ({ filled = false }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

function formatTime(sec) {
  if (!sec || isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function App() {
  const audioRef = useRef(null);

  const [currentTrack, setCurrentTrack] = useState(TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [search, setSearch] = useState('');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [likedIds, setLikedIds] = useState([1, 3]);

  const filteredTracks = TRACKS.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.artist.toLowerCase().includes(search.toLowerCase())
  );

  const featuredTracks = TRACKS.filter((t) => t.hasAudio);
  const quickTracks = TRACKS.slice(0, 6);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleSelectTrack = (track) => {
    if (currentTrack.id === track.id) {
      togglePlay();
      return;
    }

    setCurrentTrack(track);
    setCurrentTime(0);

    if (track.hasAudio) {
      setIsPlaying(true);
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.load();
          audioRef.current.play().catch(() => { });
        }
      }, 0);
    } else {
      audioRef.current?.pause();
      setIsPlaying(false);
    }
  };

  const togglePlay = () => {
    if (!currentTrack.hasAudio) return;

    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      audioRef.current?.play().catch(() => { });
      setIsPlaying(true);
    }
  };

  const toggleLike = (e, id) => {
    e.stopPropagation();
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    const idx = TRACKS.findIndex((t) => t.id === currentTrack.id);
    handleSelectTrack(TRACKS[(idx + 1) % TRACKS.length]);
  };

  const handlePrev = () => {
    const idx = TRACKS.findIndex((t) => t.id === currentTrack.id);
    handleSelectTrack(TRACKS[(idx - 1 + TRACKS.length) % TRACKS.length]);
  };

  const handleSeek = (e) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
    if (audioRef.current && currentTrack.hasAudio) {
      audioRef.current.currentTime = val;
    }
  };

  return (
    <div className="app-container">
      <audio
        ref={audioRef}
        src={currentTrack.hasAudio ? currentTrack.audioUrl : undefined}
        onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime || 0)}
        onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)}
        onEnded={handleNext}
      />

      <div className="main-layout">
        {/* Левая панель */}
        <aside className="sidebar">
          <div className="sidebar-box">
            <div className="logo">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#1db954">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.59 14.42c-.18.3-.56.39-.86.21-2.36-1.44-5.33-1.77-8.83-.97-.34.08-.68-.13-.76-.47-.08-.34.13-.68.47-.76 3.83-.87 7.12-.5 9.77 1.13.3.18.39.56.21.86zm1.22-2.72c-.23.37-.71.49-1.08.26-2.7-1.66-6.82-2.14-10.01-1.17-.42.13-.86-.11-.99-.52-.13-.42.11-.86.52-.99 3.65-1.11 8.19-.57 11.3 1.34.37.23.49.71.26 1.08zm.11-2.83C14.68 8.95 9.33 8.77 6.23 9.71c-.5.15-1.03-.13-1.18-.63-.15-.5.13-1.03.63-1.18 3.55-1.08 9.46-.87 13.19 1.35.45.27.6.85.33 1.3-.27.45-.85.6-1.28.32z" />
              </svg>
              Spotify
            </div>

            <div className="nav-item active">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.5 3.247a1 1 0 0 0-1 0L4 7.577V20h5v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6h5V7.577l-7.5-4.33z" />
              </svg>
              Главная
            </div>
            <div className="nav-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              Поиск
            </div>
          </div>

          <div className="sidebar-box library-box">
            <div className="library-header">
              <div className="library-title">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zM15.5 2.134A1 1 0 0 0 14 3v18a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V6.464a1 1 0 0 0-.5-.866l-6-3.464zM9 2a1 1 0 0 0-1 1v18a1 1 0 1 0 2 0V3a1 1 0 0 0-1-1z" />
                </svg>
                Моя медиатека
              </div>
              <span style={{ cursor: 'pointer', fontSize: 20 }}>+</span>
            </div>

            <div className="library-tags">
              <span className="tag-pill">Плейлисты</span>
              <span className="tag-pill">Исполнители</span>
            </div>

            <div className="playlist-list">
              <div className="playlist-item">
                <div className="playlist-liked-icon">
                  <HeartIcon filled />
                </div>
                <div className="playlist-info">
                  <h4>Любимые треки</h4>
                  <p>Плейлист • {likedIds.length} треков</p>
                </div>
              </div>

              {PLAYLISTS.map((pl) => (
                <div className="playlist-item" key={pl.id}>
                  <img src={pl.cover} alt={pl.name} />
                  <div className="playlist-info">
                    <h4>{pl.name}</h4>
                    <p>{pl.count}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Основной экран */}
        <main className="content-area">
          <div className="top-bar">
            <div className="search-wrapper">
              <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                type="text"
                className="search-input"
                placeholder="Что хочешь включить?"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="top-actions">
              <div className="user-badge">
                <div className="user-avatar">S</div>
                <span>Профиль</span>
              </div>
            </div>
          </div>

          <div className="content-inner">
            <h1 className="greeting-title">Добрый вечер</h1>

            {/* Быстрые 6 карточек */}
            <div className="quick-grid">
              {quickTracks.map((track) => {
                const active = currentTrack.id === track.id;
                return (
                  <div
                    key={track.id}
                    className={`quick-card ${active ? 'active' : ''}`}
                    onClick={() => handleSelectTrack(track)}
                  >
                    <img src={track.cover} alt={track.title} />
                    <span>{track.title}</span>
                    <button className="quick-play-btn" type="button">
                      {active && isPlaying ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* 3 карточки со звуком */}
            <div className="section-header">
              <h2 className="section-title">Рекомендации со звуком</h2>
              <span className="section-sub">Нажми, чтобы слушать</span>
            </div>

            <div className="featured-grid">
              {featuredTracks.map((track) => {
                const active = currentTrack.id === track.id;
                return (
                  <div
                    key={track.id}
                    className={`featured-card ${active ? 'active' : ''}`}
                    onClick={() => handleSelectTrack(track)}
                  >
                    <div className="featured-cover-wrap">
                      <img src={track.cover} alt={track.title} />
                      <span className="audio-pill">AUDIO</span>
                      <button className="card-play-btn" type="button">
                        {active && isPlaying ? <PauseIcon size={20} /> : <PlayIcon size={20} />}
                      </button>
                    </div>
                    <h4>{track.title}</h4>
                    <p>{track.artist}</p>
                  </div>
                );
              })}
            </div>

            {/* Таблица всех треков */}
            <div className="section-header">
              <h2 className="section-title">Популярные треки</h2>
              <span className="section-sub">{filteredTracks.length} треков</span>
            </div>

            <div className="track-list">
              <div className="track-row track-header">
                <span style={{ textAlign: 'center' }}>#</span>
                <span>Название</span>
                <span>Альбом</span>
                <span></span>
                <span style={{ textAlign: 'right' }}>Время</span>
              </div>

              {filteredTracks.map((track, index) => {
                const isActive = currentTrack.id === track.id;
                const isLiked = likedIds.includes(track.id);
                return (
                  <div
                    key={track.id}
                    className={`track-row ${isActive ? 'active' : ''}`}
                    onClick={() => handleSelectTrack(track)}
                  >
                    <div className="track-index">
                      {isActive && isPlaying ? (
                        <div className="eq-bars">
                          <span /><span /><span />
                        </div>
                      ) : (
                        index + 1
                      )}
                    </div>

                    <div className="track-main">
                      <img src={track.cover} alt={track.title} />
                      <div style={{ overflow: 'hidden' }}>
                        <div className="track-title">
                          {track.title}
                          {track.hasAudio && <span className="real-audio-tag">AUDIO</span>}
                        </div>
                        <div className="track-artist">{track.artist}</div>
                      </div>
                    </div>

                    <span className="track-album">{track.album}</span>

                    <button
                      className={`like-btn ${isLiked ? 'liked' : ''}`}
                      onClick={(e) => toggleLike(e, track.id)}
                      title="Нравится"
                    >
                      <HeartIcon filled={isLiked} />
                    </button>

                    <span className="track-duration">{track.duration}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>

      {/* Нижний плеер */}
      <footer className="player-bar">
        <div className="player-track">
          <img src={currentTrack.cover} alt={currentTrack.title} />
          <div className="player-track-info">
            <h4>{currentTrack.title}</h4>
            <p>{currentTrack.artist}</p>
            {!currentTrack.hasAudio && (
              <div className="status-note">Демо-заглушка (без звука)</div>
            )}
          </div>
        </div>

        <div className="player-controls">
          <div className="control-buttons">
            <button className="btn-icon" onClick={handlePrev} title="Предыдущий">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
              </svg>
            </button>
            <button className="btn-play" onClick={togglePlay} title="Play / Pause">
              {isPlaying ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
            </button>
            <button className="btn-icon" onClick={handleNext} title="Следующий">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
              </svg>
            </button>
          </div>

          <div className="progress-container">
            <span>{formatTime(currentTime)}</span>
            <input
              type="range"
              className="progress-bar"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleSeek}
              disabled={!currentTrack.hasAudio}
            />
            <span>{currentTrack.hasAudio ? formatTime(duration) : currentTrack.duration}</span>
          </div>
        </div>

        <div className="player-volume">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
          </svg>
          <input
            type="range"
            className="volume-bar"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
        </div>
      </footer>
    </div>
  );
}