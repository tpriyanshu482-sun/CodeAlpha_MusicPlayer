/**
 * VIBE PLAYER — Vanilla JavaScript Music Player Engine
 * Handles HTML5 Audio playback, playlists, favorites, search,
 * dynamic ambient theming, local file imports, and keyboard shortcuts.
 */

'use strict';

// ============================================================================
// 1. Music Library & Curated Collections
// ============================================================================
const DEFAULT_SONGS = [
  {
    id: 'song-1',
    title: 'Midnight Pulse',
    artist: 'Nova Echo',
    album: 'Neon Horizons',
    genre: 'Synthwave',
    duration: 24,
    cover: 'assets/covers/cover_01.svg',
    src: 'audio/midnight_pulse.wav',
    primaryColor: '#8b5cf6',
    secondaryColor: '#06b6d4',
  },
  {
    id: 'song-2',
    title: 'Velvet Skyline',
    artist: 'Kairo Vance',
    album: 'After Hours',
    genre: 'Lo-Fi Chill',
    duration: 24,
    cover: 'assets/covers/cover_02.svg',
    src: 'audio/velvet_skyline.wav',
    primaryColor: '#ec4899',
    secondaryColor: '#8b5cf6',
  },
  {
    id: 'song-3',
    title: 'Electric Mirage',
    artist: 'Zara Volt',
    album: 'Cybernetic Dreams',
    genre: 'Electronic',
    duration: 24,
    cover: 'assets/covers/cover_03.svg',
    src: 'audio/electric_mirage.wav',
    primaryColor: '#06b6d4',
    secondaryColor: '#3b82f6',
  },
  {
    id: 'song-4',
    title: 'Golden Dusk',
    artist: 'Solstice Trio',
    album: 'Warm Echoes',
    genre: 'Ambient',
    duration: 26,
    cover: 'assets/covers/cover_04.svg',
    src: 'audio/golden_dusk.wav',
    primaryColor: '#f59e0b',
    secondaryColor: '#ef4444',
  },
  {
    id: 'song-5',
    title: 'Neon Drift',
    artist: 'Tokyo Rain',
    album: 'Midnight Express',
    genre: 'Synthwave',
    duration: 24,
    cover: 'assets/covers/cover_05.svg',
    src: 'audio/neon_drift.wav',
    primaryColor: '#d946ef',
    secondaryColor: '#6366f1',
  },
  {
    id: 'song-6',
    title: 'Ocean Glass',
    artist: 'Marina Lune',
    album: 'Deep Currents',
    genre: 'Ambient',
    duration: 26,
    cover: 'assets/covers/cover_06.svg',
    src: 'audio/ocean_glass.wav',
    primaryColor: '#14b8a6',
    secondaryColor: '#0ea5e9',
  },
  {
    id: 'song-7',
    title: 'Starlight Groove',
    artist: 'Daft Echoes',
    album: 'Orbit 99',
    genre: 'Electronic',
    duration: 24,
    cover: 'assets/covers/cover_07.svg',
    src: 'audio/starlight_groove.wav',
    primaryColor: '#a855f7',
    secondaryColor: '#ec4899',
  },
  {
    id: 'song-8',
    title: 'Rainy Cafe',
    artist: 'Milo & Keys',
    album: 'Sunday Vinyl',
    genre: 'Lo-Fi Chill',
    duration: 25,
    cover: 'assets/covers/cover_08.svg',
    src: 'audio/rainy_cafe.wav',
    primaryColor: '#6366f1',
    secondaryColor: '#10b981',
  },
  {
    id: 'song-9',
    title: 'Crimson Beat',
    artist: 'Riven',
    album: 'Afterburn',
    genre: 'Hip-Hop Beat',
    duration: 24,
    cover: 'assets/covers/cover_09.svg',
    src: 'audio/crimson_beat.wav',
    primaryColor: '#f43f5e',
    secondaryColor: '#fb923c',
  },
  {
    id: 'song-10',
    title: 'Aurora Veil',
    artist: 'Nordic Sound',
    album: 'Polaris',
    genre: 'Ambient',
    duration: 26,
    cover: 'assets/covers/cover_10.svg',
    src: 'audio/aurora_veil.wav',
    primaryColor: '#22d3ee',
    secondaryColor: '#a855f7',
  },
  {
    id: 'song-11',
    title: 'Hyper Drive',
    artist: 'Vector 84',
    album: 'Outrun',
    genre: 'Synthwave',
    duration: 24,
    cover: 'assets/covers/cover_11.svg',
    src: 'audio/hyper_drive.wav',
    primaryColor: '#c084fc',
    secondaryColor: '#f472b6',
  },
  {
    id: 'song-12',
    title: 'Lunar Tides',
    artist: 'Sora Waves',
    album: 'Nocturne',
    genre: 'Lo-Fi Chill',
    duration: 25,
    cover: 'assets/covers/cover_12.svg',
    src: 'audio/lunar_tides.wav',
    primaryColor: '#38bdf8',
    secondaryColor: '#818cf8',
  },
];

const RECOMMENDED_PLAYLISTS = [
  {
    id: 'rec-synth',
    name: 'Neon Night Drive',
    description: 'Retrowave & synthwave anthems',
    cover: 'assets/covers/cover_05.svg',
    songIds: ['song-1', 'song-5', 'song-11', 'song-3'],
  },
  {
    id: 'rec-lofi',
    name: 'Late Night Lo-Fi',
    description: 'Warm keys for focus & chill',
    cover: 'assets/covers/cover_02.svg',
    songIds: ['song-2', 'song-8', 'song-12'],
  },
  {
    id: 'rec-ambient',
    name: 'Deep Focus Ambient',
    description: 'Atmospheric & weightless soundscapes',
    cover: 'assets/covers/cover_06.svg',
    songIds: ['song-4', 'song-6', 'song-10'],
  },
  {
    id: 'rec-energy',
    name: 'High Energy Pulse',
    description: 'Electronic & heavy beats',
    cover: 'assets/covers/cover_07.svg',
    songIds: ['song-3', 'song-7', 'song-9', 'song-11'],
  },
];

// ============================================================================
// 2. Application State & Storage Keys
// ============================================================================
const STORAGE_KEYS = {
  FAVORITES: 'vibe_player_favorites',
  RECENT: 'vibe_player_recent',
  PLAYLISTS: 'vibe_player_playlists',
  THEME: 'vibe_player_theme',
  VOLUME: 'vibe_player_volume',
};

const state = {
  songs: [...DEFAULT_SONGS],
  queue: DEFAULT_SONGS.map((s) => s.id),
  currentSongId: DEFAULT_SONGS[0].id,
  isPlaying: false,
  isShuffle: false,
  repeatMode: 'off', // 'off' | 'all' | 'one'
  volume: parseFloat(localStorage.getItem(STORAGE_KEYS.VOLUME) ?? '0.8'),
  isMuted: false,
  isSeeking: false,
  activeView: 'home',
  activeGenre: 'All',
  searchQuery: '',
  favorites: loadJSON(STORAGE_KEYS.FAVORITES, []),
  recentlyPlayed: loadJSON(STORAGE_KEYS.RECENT, []),
  customPlaylists: loadJSON(STORAGE_KEYS.PLAYLISTS, [
    { id: 'pl-default', name: 'Chill Vibes', songIds: ['song-1', 'song-2', 'song-6'] },
  ]),
  activePlaylistId: null,
  pendingSongForPlaylist: null,
};

const audio = new Audio();
audio.preload = 'metadata';
audio.volume = state.volume;

// ============================================================================
// 3. DOM References
// ============================================================================
const els = {
  preloader: document.getElementById('preloader'),
  sidebar: document.getElementById('sidebar'),
  sidebarBackdrop: document.getElementById('sidebar-backdrop'),
  mobileMenuBtn: document.getElementById('mobile-menu-btn'),
  closeSidebarBtn: document.getElementById('close-sidebar-btn'),
  navItems: document.querySelectorAll('.nav-item'),
  pageViews: document.querySelectorAll('.page-view'),
  themeToggle: document.getElementById('theme-toggle'),

  searchInput: document.getElementById('search-input'),
  clearSearchBtn: document.getElementById('clear-search-btn'),
  genreStrip: document.getElementById('genre-strip'),
  searchResultsSection: document.getElementById('search-results-section'),
  searchResultsTitle: document.getElementById('search-results-title'),
  searchResultsSub: document.getElementById('search-results-sub'),
  searchResultsList: document.getElementById('search-results-list'),
  resetFilterBtn: document.getElementById('reset-filter-btn'),

  heroPlayBtn: document.getElementById('hero-play-btn'),
  heroShuffleBtn: document.getElementById('hero-shuffle-btn'),
  heroCover: document.getElementById('hero-cover'),
  heroEq: document.getElementById('hero-eq'),
  heroTrackTitle: document.getElementById('hero-track-title'),
  heroTrackArtist: document.getElementById('hero-track-artist'),

  featuredAlbumsGrid: document.getElementById('featured-albums-grid'),
  trendingTrackList: document.getElementById('trending-track-list'),
  trendingCount: document.getElementById('trending-count'),
  homeRecentSection: document.getElementById('home-recent-section'),
  homeRecentGrid: document.getElementById('home-recent-grid'),
  recommendedPlaylistsGrid: document.getElementById('recommended-playlists-grid'),

  discoverGrid: document.getElementById('discover-grid'),
  discoverCount: document.getElementById('discover-count'),

  customPlaylistsGrid: document.getElementById('custom-playlists-grid'),
  sidebarCustomPlaylists: document.getElementById('sidebar-custom-playlists'),
  playlistDetailPanel: document.getElementById('playlist-detail-panel'),
  detailPlaylistName: document.getElementById('detail-playlist-name'),
  detailPlaylistMeta: document.getElementById('detail-playlist-meta'),
  detailPlaylistTracks: document.getElementById('detail-playlist-tracks'),
  playActivePlaylistBtn: document.getElementById('play-active-playlist-btn'),
  deleteActivePlaylistBtn: document.getElementById('delete-active-playlist-btn'),

  recentTrackList: document.getElementById('recent-track-list'),
  clearRecentBtn: document.getElementById('clear-recent-btn'),
  favoritesTrackList: document.getElementById('favorites-track-list'),
  favoritesMeta: document.getElementById('favorites-meta'),
  playFavoritesBtn: document.getElementById('play-favorites-btn'),

  navPlaylistCount: document.getElementById('nav-playlist-count'),
  navRecentCount: document.getElementById('nav-recent-count'),
  navFavCount: document.getElementById('nav-fav-count'),

  playerCover: document.getElementById('player-cover'),
  playerEq: document.getElementById('player-eq'),
  playerTitle: document.getElementById('player-title'),
  playerArtist: document.getElementById('player-artist'),
  playerFavBtn: document.getElementById('player-fav-btn'),
  playPauseBtn: document.getElementById('play-pause-btn'),
  prevBtn: document.getElementById('prev-btn'),
  nextBtn: document.getElementById('next-btn'),
  shuffleBtn: document.getElementById('shuffle-btn'),
  repeatBtn: document.getElementById('repeat-btn'),
  repeatOneBadge: document.getElementById('repeat-one-badge'),
  progressBar: document.getElementById('progress-bar'),
  progressFill: document.getElementById('progress-fill'),
  currentTime: document.getElementById('current-time'),
  totalDuration: document.getElementById('total-duration'),
  muteBtn: document.getElementById('mute-btn'),
  volumeSlider: document.getElementById('volume-slider'),

  localAudioInput: document.getElementById('local-audio-input'),
  uploadTriggerBtn: document.getElementById('upload-trigger-btn'),
  topbarUploadBtn: document.getElementById('topbar-upload-btn'),
  dropZone: document.getElementById('drop-zone'),

  createPlaylistModal: document.getElementById('create-playlist-modal'),
  createPlaylistForm: document.getElementById('create-playlist-form'),
  playlistNameInput: document.getElementById('playlist-name-input'),
  openCreatePlaylistBtn: document.getElementById('open-create-playlist-btn'),
  viewCreatePlaylistBtn: document.getElementById('view-create-playlist-btn'),

  addToPlaylistModal: document.getElementById('add-to-playlist-modal'),
  addModalSongLabel: document.getElementById('add-modal-song-label'),
  addModalPlaylistList: document.getElementById('add-modal-playlist-list'),

  shortcutsModal: document.getElementById('shortcuts-modal'),
  shortcutsBtn: document.getElementById('shortcuts-btn'),
  toastContainer: document.getElementById('toast-container'),
};

// ============================================================================
// 4. Utility Helpers
// ============================================================================
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function getSongById(id) {
  return state.songs.find((s) => s.id === id) || null;
}

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

// ============================================================================
// 5. Audio Playback Engine
// ============================================================================
function loadSong(songId, autoplay = false) {
  const song = getSongById(songId);
  if (!song) return;

  state.currentSongId = song.id;
  audio.src = song.src;
  audio.load();

  updatePlayerUI(song);
  updateDynamicBackground(song);
  updateAllTrackHighlights();

  if (autoplay) {
    playCurrentSong();
  }
}

function playCurrentSong() {
  if (!audio.src) {
    loadSong(state.currentSongId, true);
    return;
  }
  const playPromise = audio.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        state.isPlaying = true;
        syncPlayPauseUI();
        recordRecentlyPlayed(state.currentSongId);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          showToast('Unable to play this audio file.', 'error');
        }
      });
  }
}

function pauseCurrentSong() {
  audio.pause();
  state.isPlaying = false;
  syncPlayPauseUI();
}

function togglePlayPause() {
  if (state.isPlaying) {
    pauseCurrentSong();
  } else {
    playCurrentSong();
  }
}

function playSongFromList(songId, customQueueIds = null) {
  if (Array.isArray(customQueueIds) && customQueueIds.length > 0) {
    state.queue = [...customQueueIds];
  }
  if (songId === state.currentSongId && audio.src) {
    togglePlayPause();
    return;
  }
  loadSong(songId, true);
}

function playNext(fromAutoEnd = false) {
  if (state.repeatMode === 'one' && fromAutoEnd) {
    audio.currentTime = 0;
    playCurrentSong();
    return;
  }

  const queue = state.queue.length ? state.queue : state.songs.map((s) => s.id);
  if (!queue.length) return;

  let nextId;
  if (state.isShuffle && queue.length > 1) {
    const candidates = queue.filter((id) => id !== state.currentSongId);
    nextId = candidates[Math.floor(Math.random() * candidates.length)];
  } else {
    const idx = queue.indexOf(state.currentSongId);
    const nextIdx = idx + 1;
    if (nextIdx >= queue.length) {
      if (fromAutoEnd && state.repeatMode === 'off') {
        pauseCurrentSong();
        audio.currentTime = 0;
        updateProgressUI(0, audio.duration || 0);
        return;
      }
      nextId = queue[0];
    } else {
      nextId = queue[nextIdx];
    }
  }

  loadSong(nextId, true);
}

function playPrev() {
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  const queue = state.queue.length ? state.queue : state.songs.map((s) => s.id);
  if (!queue.length) return;
  const idx = queue.indexOf(state.currentSongId);
  const prevIdx = idx <= 0 ? queue.length - 1 : idx - 1;
  loadSong(queue[prevIdx], true);
}

function toggleShuffle() {
  state.isShuffle = !state.isShuffle;
  els.shuffleBtn.classList.toggle('active', state.isShuffle);
  showToast(state.isShuffle ? 'Shuffle enabled' : 'Shuffle disabled', 'info');
}

function cycleRepeat() {
  const modes = ['off', 'all', 'one'];
  const next = modes[(modes.indexOf(state.repeatMode) + 1) % modes.length];
  state.repeatMode = next;
  els.repeatBtn.classList.toggle('active', next !== 'off');
  els.repeatOneBadge.classList.toggle('hidden', next !== 'one');
  const labels = { off: 'Repeat: Off', all: 'Repeat: All Songs', one: 'Repeat: Current Song' };
  els.repeatBtn.title = `${labels[next]} (R)`;
  showToast(labels[next], 'info');
}

function setVolume(val) {
  const clamped = Math.max(0, Math.min(1, val));
  state.volume = clamped;
  audio.volume = clamped;
  state.isMuted = clamped === 0;
  audio.muted = state.isMuted;
  els.volumeSlider.value = clamped;
  saveJSON(STORAGE_KEYS.VOLUME, clamped);
  syncVolumeUI();
}

function toggleMute() {
  state.isMuted = !state.isMuted;
  audio.muted = state.isMuted;
  syncVolumeUI();
}

// Audio Event Listeners
audio.addEventListener('loadedmetadata', () => {
  const song = getSongById(state.currentSongId);
  if (song && Number.isFinite(audio.duration)) {
    song.duration = Math.round(audio.duration);
  }
  els.totalDuration.textContent = formatTime(audio.duration);
});

audio.addEventListener('timeupdate', () => {
  if (!state.isSeeking) {
    updateProgressUI(audio.currentTime, audio.duration);
  }
});

audio.addEventListener('ended', () => {
  playNext(true);
});

audio.addEventListener('error', () => {
  state.isPlaying = false;
  syncPlayPauseUI();
  showToast('Audio failed to load. Try importing a local MP3 file.', 'error');
});

// ============================================================================
// 6. UI Sync & Dynamic Background
// ============================================================================
function updatePlayerUI(song) {
  els.playerCover.style.opacity = '0.4';
  setTimeout(() => {
    els.playerCover.src = song.cover;
    els.playerCover.style.opacity = '1';
  }, 120);

  els.playerTitle.textContent = song.title;
  els.playerArtist.textContent = song.artist;
  els.totalDuration.textContent = formatTime(song.duration);
  els.currentTime.textContent = '0:00';
  els.progressFill.style.width = '0%';

  // Update Hero Spotlight too
  els.heroCover.src = song.cover;
  els.heroTrackTitle.textContent = song.title;
  els.heroTrackArtist.textContent = `${song.artist} • ${song.album}`;

  syncFavoriteButtonUI(els.playerFavBtn, state.favorites.includes(song.id));
}

function updateDynamicBackground(song) {
  document.documentElement.style.setProperty('--dynamic-primary', song.primaryColor || '#8b5cf6');
  document.documentElement.style.setProperty('--dynamic-secondary', song.secondaryColor || '#06b6d4');
}

function syncPlayPauseUI() {
  const iconPlay = els.playPauseBtn.querySelector('.icon-play');
  const iconPause = els.playPauseBtn.querySelector('.icon-pause');
  iconPlay.classList.toggle('hidden', state.isPlaying);
  iconPause.classList.toggle('hidden', !state.isPlaying);

  els.playerEq.classList.toggle('paused', !state.isPlaying);
  els.heroEq.classList.toggle('paused', !state.isPlaying);
  updateAllTrackHighlights();
}

function syncVolumeUI() {
  const highIcon = els.muteBtn.querySelector('.icon-vol-high');
  const muteIcon = els.muteBtn.querySelector('.icon-vol-mute');
  const muted = state.isMuted || audio.volume === 0;
  highIcon.classList.toggle('hidden', muted);
  muteIcon.classList.toggle('hidden', !muted);
}

function updateProgressUI(current, duration) {
  els.currentTime.textContent = formatTime(current);
  if (Number.isFinite(duration) && duration > 0) {
    const pct = Math.min(100, Math.max(0, (current / duration) * 100));
    els.progressFill.style.width = `${pct}%`;
    els.progressBar.setAttribute('aria-valuenow', Math.round(pct));
  }
}

function syncFavoriteButtonUI(btn, isFav) {
  if (!btn) return;
  btn.classList.toggle('is-fav', isFav);
  btn.title = isFav ? 'Remove from Favorites' : 'Add to Favorites';
}

function updateAllTrackHighlights() {
  document.querySelectorAll('.track-row').forEach((row) => {
    const isCurrent = row.dataset.songId === state.currentSongId;
    row.classList.toggle('active', isCurrent);
    const idxEl = row.querySelector('.track-index');
    if (idxEl) {
      if (isCurrent && state.isPlaying) {
        idxEl.innerHTML = '<div class="mini-eq"><span></span><span></span><span></span></div>';
      } else {
        idxEl.textContent = row.dataset.index;
      }
    }
  });

  document.querySelectorAll('.media-card[data-song-id]').forEach((card) => {
    card.classList.toggle('playing', card.dataset.songId === state.currentSongId && state.isPlaying);
  });
}

// ============================================================================
// 7. Favorites, Recently Played & Custom Playlists
// ============================================================================
function toggleFavorite(songId) {
  const song = getSongById(songId);
  if (!song) return;

  const idx = state.favorites.indexOf(songId);
  if (idx === -1) {
    state.favorites.unshift(songId);
    showToast(`Added "${song.title}" to Favorites`, 'success');
  } else {
    state.favorites.splice(idx, 1);
    showToast(`Removed "${song.title}" from Favorites`, 'info');
  }

  saveJSON(STORAGE_KEYS.FAVORITES, state.favorites);
  updateBadges();
  if (songId === state.currentSongId) {
    syncFavoriteButtonUI(els.playerFavBtn, state.favorites.includes(songId));
  }
  renderAllViews();
}

function recordRecentlyPlayed(songId) {
  state.recentlyPlayed = [songId, ...state.recentlyPlayed.filter((id) => id !== songId)].slice(0, 15);
  saveJSON(STORAGE_KEYS.RECENT, state.recentlyPlayed);
  updateBadges();
  renderRecentlyPlayed();
}

function createPlaylist(name) {
  const trimmed = name.trim();
  if (!trimmed) return;
  const newPl = {
    id: `pl-${Date.now()}`,
    name: trimmed,
    songIds: [],
  };
  state.customPlaylists.push(newPl);
  saveJSON(STORAGE_KEYS.PLAYLISTS, state.customPlaylists);
  updateBadges();
  renderPlaylistsView();
  renderSidebarPlaylists();
  showToast(`Playlist "${trimmed}" created`, 'success');
}

function addSongToPlaylist(playlistId, songId) {
  const pl = state.customPlaylists.find((p) => p.id === playlistId);
  const song = getSongById(songId);
  if (!pl || !song) return;

  if (!pl.songIds.includes(songId)) {
    pl.songIds.push(songId);
    saveJSON(STORAGE_KEYS.PLAYLISTS, state.customPlaylists);
    showToast(`Added "${song.title}" to "${pl.name}"`, 'success');
  } else {
    showToast(`"${song.title}" is already in "${pl.name}"`, 'info');
  }

  renderPlaylistsView();
  renderSidebarPlaylists();
}

function removeSongFromPlaylist(playlistId, songId) {
  const pl = state.customPlaylists.find((p) => p.id === playlistId);
  if (!pl) return;
  pl.songIds = pl.songIds.filter((id) => id !== songId);
  saveJSON(STORAGE_KEYS.PLAYLISTS, state.customPlaylists);
  renderPlaylistsView();
  renderSidebarPlaylists();
  showToast('Removed song from playlist', 'info');
}

function deletePlaylist(playlistId) {
  state.customPlaylists = state.customPlaylists.filter((p) => p.id !== playlistId);
  if (state.activePlaylistId === playlistId) {
    state.activePlaylistId = null;
  }
  saveJSON(STORAGE_KEYS.PLAYLISTS, state.customPlaylists);
  updateBadges();
  renderPlaylistsView();
  renderSidebarPlaylists();
  showToast('Playlist deleted', 'info');
}

function updateBadges() {
  els.navFavCount.textContent = state.favorites.length;
  els.navRecentCount.textContent = state.recentlyPlayed.length;
  els.navPlaylistCount.textContent = state.customPlaylists.length;
}

// ============================================================================
// 8. Rendering Components
// ============================================================================
function createTrackRow(song, index, queueIds, options = {}) {
  const row = document.createElement('div');
  row.className = 'track-row';
  row.dataset.songId = song.id;
  row.dataset.index = index + 1;

  const isFav = state.favorites.includes(song.id);
  const isCurrentPlaying = song.id === state.currentSongId && state.isPlaying;

  row.innerHTML = `
    <span class="track-index">${
      isCurrentPlaying ? '<div class="mini-eq"><span></span><span></span><span></span></div>' : index + 1
    }</span>
    <img class="track-thumb" src="${song.cover}" alt="${song.title}" loading="lazy" />
    <div class="track-info">
      <div class="track-title">${escapeHTML(song.title)}</div>
      <div class="track-artist">${escapeHTML(song.artist)}</div>
    </div>
    <div class="track-album">${escapeHTML(song.album)}</div>
    <div class="track-duration">${formatTime(song.duration)}</div>
    <div class="track-actions">
      <button class="icon-btn-sm fav-btn ${isFav ? 'is-fav' : ''}" title="${isFav ? 'Remove Favorite' : 'Add Favorite'}" aria-label="Favorite">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>
      ${
        options.removablePlaylistId
          ? `<button class="icon-btn-sm remove-pl-btn" title="Remove from playlist" aria-label="Remove from playlist">
               <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                 <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
               </svg>
             </button>`
          : `<button class="icon-btn-sm add-pl-btn" title="Add to playlist" aria-label="Add to playlist">
               <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                 <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
               </svg>
             </button>`
      }
    </div>
  `;

  if (song.id === state.currentSongId) {
    row.classList.add('active');
  }

  row.addEventListener('click', (e) => {
    if (e.target.closest('.fav-btn')) {
      e.stopPropagation();
      toggleFavorite(song.id);
      return;
    }
    if (e.target.closest('.add-pl-btn')) {
      e.stopPropagation();
      openAddToPlaylistModal(song.id);
      return;
    }
    if (e.target.closest('.remove-pl-btn')) {
      e.stopPropagation();
      removeSongFromPlaylist(options.removablePlaylistId, song.id);
      return;
    }
    playSongFromList(song.id, queueIds);
  });

  return row;
}

function createSongCard(song, queueIds) {
  const card = document.createElement('div');
  card.className = 'media-card';
  card.dataset.songId = song.id;
  if (song.id === state.currentSongId && state.isPlaying) {
    card.classList.add('playing');
  }

  card.innerHTML = `
    <div class="card-art">
      <img src="${song.cover}" alt="${escapeHTML(song.title)}" loading="lazy" />
      <button class="card-play-fab" aria-label="Play ${escapeHTML(song.title)}">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <polygon points="6 3 20 12 6 21 6 3" />
        </svg>
      </button>
    </div>
    <div class="card-title">${escapeHTML(song.title)}</div>
    <div class="card-sub">${escapeHTML(song.artist)} • ${escapeHTML(song.genre)}</div>
  `;

  card.addEventListener('click', () => playSongFromList(song.id, queueIds));
  return card;
}

function renderHome() {
  const allIds = state.songs.map((s) => s.id);

  // Featured Albums (first 5 songs)
  els.featuredAlbumsGrid.innerHTML = '';
  state.songs.slice(0, 5).forEach((song) => {
    const card = document.createElement('div');
    card.className = 'media-card';
    card.dataset.songId = song.id;
    card.innerHTML = `
      <div class="card-art">
        <img src="${song.cover}" alt="${escapeHTML(song.album)}" loading="lazy" />
        <button class="card-play-fab" aria-label="Play ${escapeHTML(song.album)}">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <polygon points="6 3 20 12 6 21 6 3" />
          </svg>
        </button>
      </div>
      <div class="card-title">${escapeHTML(song.album)}</div>
      <div class="card-sub">${escapeHTML(song.artist)}</div>
    `;
    card.addEventListener('click', () => playSongFromList(song.id, allIds));
    els.featuredAlbumsGrid.appendChild(card);
  });

  // Trending Songs
  els.trendingTrackList.innerHTML = '';
  els.trendingCount.textContent = state.songs.length;
  state.songs.forEach((song, idx) => {
    els.trendingTrackList.appendChild(createTrackRow(song, idx, allIds));
  });

  // Recommended Playlists
  els.recommendedPlaylistsGrid.innerHTML = '';
  RECOMMENDED_PLAYLISTS.forEach((pl) => {
    const card = document.createElement('div');
    card.className = 'media-card';
    card.innerHTML = `
      <div class="card-art">
        <img src="${pl.cover}" alt="${escapeHTML(pl.name)}" loading="lazy" />
        <button class="card-play-fab" aria-label="Play ${escapeHTML(pl.name)}">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <polygon points="6 3 20 12 6 21 6 3" />
          </svg>
        </button>
      </div>
      <div class="card-title">${escapeHTML(pl.name)}</div>
      <div class="card-sub">${pl.songIds.length} songs • ${escapeHTML(pl.description)}</div>
    `;
    card.addEventListener('click', () => {
      playSongFromList(pl.songIds[0], pl.songIds);
      showToast(`Playing "${pl.name}"`, 'info');
    });
    els.recommendedPlaylistsGrid.appendChild(card);
  });
}

function renderDiscover() {
  const allIds = state.songs.map((s) => s.id);
  els.discoverCount.textContent = `${state.songs.length} Songs`;
  els.discoverGrid.innerHTML = '';
  state.songs.forEach((song) => {
    els.discoverGrid.appendChild(createSongCard(song, allIds));
  });
}

function renderRecentlyPlayed() {
  const recentSongs = state.recentlyPlayed.map(getSongById).filter(Boolean);
  const recentIds = recentSongs.map((s) => s.id);

  // Home preview strip
  els.homeRecentGrid.innerHTML = '';
  if (recentSongs.length === 0) {
    els.homeRecentSection.classList.add('hidden');
  } else {
    els.homeRecentSection.classList.remove('hidden');
    recentSongs.slice(0, 5).forEach((song) => {
      els.homeRecentGrid.appendChild(createSongCard(song, recentIds));
    });
  }

  // Full Recently Played view
  els.recentTrackList.innerHTML = '';
  if (recentSongs.length === 0) {
    els.recentTrackList.innerHTML = `<div class="empty-state">No songs played yet. Hit play on any track to start your history!</div>`;
    return;
  }
  recentSongs.forEach((song, idx) => {
    els.recentTrackList.appendChild(createTrackRow(song, idx, recentIds));
  });
}

function renderFavorites() {
  const favSongs = state.favorites.map(getSongById).filter(Boolean);
  const favIds = favSongs.map((s) => s.id);
  els.favoritesMeta.textContent = `${favSongs.length} liked ${favSongs.length === 1 ? 'song' : 'songs'}`;
  els.favoritesTrackList.innerHTML = '';

  if (favSongs.length === 0) {
    els.favoritesTrackList.innerHTML = `<div class="empty-state">No favorite songs yet. Click the heart icon on any song to save it here.</div>`;
    return;
  }

  favSongs.forEach((song, idx) => {
    els.favoritesTrackList.appendChild(createTrackRow(song, idx, favIds));
  });
}

function renderSidebarPlaylists() {
  els.sidebarCustomPlaylists.innerHTML = '';
  state.customPlaylists.forEach((pl) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = 'custom-playlist-item';
    btn.innerHTML = `<span>${escapeHTML(pl.name)}</span><span class="pl-count">${pl.songIds.length}</span>`;
    btn.addEventListener('click', () => {
      state.activePlaylistId = pl.id;
      switchView('playlists');
      renderPlaylistsView();
    });
    li.appendChild(btn);
    els.sidebarCustomPlaylists.appendChild(li);
  });
}

function renderPlaylistsView() {
  els.customPlaylistsGrid.innerHTML = '';
  if (state.customPlaylists.length === 0) {
    els.customPlaylistsGrid.innerHTML = `<div class="empty-state">No custom playlists yet. Click "New Playlist" to create one.</div>`;
    els.playlistDetailPanel.classList.add('hidden');
    return;
  }

  if (!state.activePlaylistId || !state.customPlaylists.some((p) => p.id === state.activePlaylistId)) {
    state.activePlaylistId = state.customPlaylists[0].id;
  }

  state.customPlaylists.forEach((pl) => {
    const firstSong = getSongById(pl.songIds[0]);
    const cover = firstSong ? firstSong.cover : 'assets/covers/cover_01.svg';
    const card = document.createElement('div');
    card.className = `media-card ${pl.id === state.activePlaylistId ? 'playing' : ''}`;
    card.innerHTML = `
      <div class="card-art">
        <img src="${cover}" alt="${escapeHTML(pl.name)}" />
        <button class="card-play-fab" aria-label="Open ${escapeHTML(pl.name)}">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <polygon points="6 3 20 12 6 21 6 3" />
          </svg>
        </button>
      </div>
      <div class="card-title">${escapeHTML(pl.name)}</div>
      <div class="card-sub">${pl.songIds.length} ${pl.songIds.length === 1 ? 'song' : 'songs'}</div>
    `;
    card.addEventListener('click', () => {
      state.activePlaylistId = pl.id;
      renderPlaylistsView();
    });
    els.customPlaylistsGrid.appendChild(card);
  });

  // Render active playlist detail
  const activePl = state.customPlaylists.find((p) => p.id === state.activePlaylistId);
  if (!activePl) {
    els.playlistDetailPanel.classList.add('hidden');
    return;
  }

  els.playlistDetailPanel.classList.remove('hidden');
  const plSongs = activePl.songIds.map(getSongById).filter(Boolean);
  const totalSec = plSongs.reduce((acc, s) => acc + (s.duration || 0), 0);
  els.detailPlaylistName.textContent = activePl.name;
  els.detailPlaylistMeta.textContent = `${plSongs.length} ${plSongs.length === 1 ? 'song' : 'songs'} • ${formatTime(totalSec)}`;

  els.detailPlaylistTracks.innerHTML = '';
  if (plSongs.length === 0) {
    els.detailPlaylistTracks.innerHTML = `<div class="empty-state">This playlist is empty. Click the "+" button on any song to add it here!</div>`;
  } else {
    plSongs.forEach((song, idx) => {
      els.detailPlaylistTracks.appendChild(
        createTrackRow(song, idx, activePl.songIds, { removablePlaylistId: activePl.id })
      );
    });
  }
}

function renderSearchAndFilter() {
  const q = state.searchQuery.trim().toLowerCase();
  const genre = state.activeGenre;
  const isFiltering = q.length > 0 || genre !== 'All';

  els.clearSearchBtn.classList.toggle('hidden', q.length === 0);
  els.searchResultsSection.classList.toggle('hidden', !isFiltering);

  if (!isFiltering) return;

  const filtered = state.songs.filter((song) => {
    const matchesGenre = genre === 'All' || song.genre === genre;
    const matchesQuery =
      !q ||
      song.title.toLowerCase().includes(q) ||
      song.artist.toLowerCase().includes(q) ||
      song.album.toLowerCase().includes(q) ||
      song.genre.toLowerCase().includes(q);
    return matchesGenre && matchesQuery;
  });

  const filteredIds = filtered.map((s) => s.id);
  els.searchResultsTitle.textContent = q ? `Results for "${state.searchQuery}"` : `${genre} Tracks`;
  els.searchResultsSub.textContent = `${filtered.length} ${filtered.length === 1 ? 'song' : 'songs'} found`;

  els.searchResultsList.innerHTML = '';
  if (filtered.length === 0) {
    els.searchResultsList.innerHTML = `<div class="empty-state">No matching songs found. Try another search or import local MP3 files.</div>`;
    return;
  }
  filtered.forEach((song, idx) => {
    els.searchResultsList.appendChild(createTrackRow(song, idx, filteredIds));
  });
}

function renderAllViews() {
  renderHome();
  renderDiscover();
  renderRecentlyPlayed();
  renderFavorites();
  renderPlaylistsView();
  renderSidebarPlaylists();
  renderSearchAndFilter();
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ============================================================================
// 9. Navigation, Theme & Modals
// ============================================================================
function switchView(viewName) {
  state.activeView = viewName;
  els.navItems.forEach((item) => {
    item.classList.toggle('active', item.dataset.nav === viewName);
  });
  els.pageViews.forEach((view) => {
    view.classList.toggle('active', view.id === `view-${viewName}`);
  });
  closeMobileSidebar();
}

function openMobileSidebar() {
  els.sidebar.classList.add('open');
  els.sidebarBackdrop.classList.add('open');
}

function closeMobileSidebar() {
  els.sidebar.classList.remove('open');
  els.sidebarBackdrop.classList.remove('open');
}

function initTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(STORAGE_KEYS.THEME, next);
}

function openModal(modalEl) {
  modalEl.classList.remove('hidden');
}

function closeAllModals() {
  document.querySelectorAll('.modal').forEach((m) => m.classList.add('hidden'));
}

function openAddToPlaylistModal(songId) {
  const song = getSongById(songId);
  if (!song) return;
  state.pendingSongForPlaylist = songId;
  els.addModalSongLabel.textContent = `Select a playlist for "${song.title}"`;
  els.addModalPlaylistList.innerHTML = '';

  if (state.customPlaylists.length === 0) {
    els.addModalPlaylistList.innerHTML = `<p class="section-sub">No playlists yet. Create one first!</p>`;
  } else {
    state.customPlaylists.forEach((pl) => {
      const btn = document.createElement('button');
      btn.className = 'modal-pl-option';
      btn.innerHTML = `<span>${escapeHTML(pl.name)}</span><span class="pl-count">${pl.songIds.length} songs</span>`;
      btn.addEventListener('click', () => {
        addSongToPlaylist(pl.id, state.pendingSongForPlaylist);
        closeAllModals();
      });
      els.addModalPlaylistList.appendChild(btn);
    });
  }
  openModal(els.addToPlaylistModal);
}

// ============================================================================
// 10. Local Audio File Import (MP3 / WAV / OGG)
// ============================================================================
function handleLocalFiles(fileList) {
  const files = Array.from(fileList).filter((f) => f.type.startsWith('audio/') || /\.(mp3|wav|ogg|m4a|flac)$/i.test(f.name));
  if (!files.length) {
    showToast('Please select valid audio files (MP3, WAV, OGG).', 'error');
    return;
  }

  let firstNewId = null;
  files.forEach((file, i) => {
    const objectUrl = URL.createObjectURL(file);
    const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
    const coverIdx = ((state.songs.length + i) % 12) + 1;
    const coverPad = String(coverIdx).padStart(2, '0');
    const songId = `local-${Date.now()}-${i}`;

    const newSong = {
      id: songId,
      title: cleanTitle,
      artist: 'Local Audio',
      album: 'Imported Files',
      genre: 'Local',
      duration: 0,
      cover: `assets/covers/cover_${coverPad}.svg`,
      src: objectUrl,
      primaryColor: '#06b6d4',
      secondaryColor: '#8b5cf6',
    };

    if (!firstNewId) firstNewId = songId;
    state.songs.unshift(newSong);

    // Probe duration asynchronously
    const probe = new Audio(objectUrl);
    probe.addEventListener('loadedmetadata', () => {
      newSong.duration = Math.round(probe.duration);
      renderAllViews();
    });
  });

  state.queue = state.songs.map((s) => s.id);
  renderAllViews();
  showToast(`Imported ${files.length} local audio ${files.length === 1 ? 'track' : 'tracks'}`, 'success');
  if (firstNewId) {
    playSongFromList(firstNewId, state.queue);
  }
}

// ============================================================================
// 11. Event Listeners & Initialization
// ============================================================================
function bindEvents() {
  // Navigation
  document.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      switchView(btn.dataset.nav);
    });
  });

  els.mobileMenuBtn.addEventListener('click', openMobileSidebar);
  els.closeSidebarBtn.addEventListener('click', closeMobileSidebar);
  els.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

  // Theme
  els.themeToggle.addEventListener('click', toggleTheme);

  // Search & Genre Filter
  els.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderSearchAndFilter();
  });

  els.clearSearchBtn.addEventListener('click', () => {
    state.searchQuery = '';
    els.searchInput.value = '';
    renderSearchAndFilter();
  });

  els.resetFilterBtn.addEventListener('click', () => {
    state.searchQuery = '';
    state.activeGenre = 'All';
    els.searchInput.value = '';
    document.querySelectorAll('.genre-chip').forEach((c) => c.classList.toggle('active', c.dataset.genre === 'All'));
    renderSearchAndFilter();
  });

  els.genreStrip.addEventListener('click', (e) => {
    const chip = e.target.closest('.genre-chip');
    if (!chip) return;
    state.activeGenre = chip.dataset.genre;
    document.querySelectorAll('.genre-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    renderSearchAndFilter();
  });

  // Hero Buttons
  els.heroPlayBtn.addEventListener('click', () => {
    playSongFromList(state.currentSongId, state.songs.map((s) => s.id));
  });

  els.heroShuffleBtn.addEventListener('click', () => {
    state.isShuffle = true;
    els.shuffleBtn.classList.add('active');
    const randomSong = state.songs[Math.floor(Math.random() * state.songs.length)];
    playSongFromList(randomSong.id, state.songs.map((s) => s.id));
  });

  // Player Controls
  els.playPauseBtn.addEventListener('click', togglePlayPause);
  els.nextBtn.addEventListener('click', () => playNext(false));
  els.prevBtn.addEventListener('click', playPrev);
  els.shuffleBtn.addEventListener('click', toggleShuffle);
  els.repeatBtn.addEventListener('click', cycleRepeat);
  els.playerFavBtn.addEventListener('click', () => toggleFavorite(state.currentSongId));

  // Progress Bar Seeking (Click & Drag)
  const seekFromEvent = (clientX) => {
    const rect = els.progressBar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const dur = audio.duration || getSongById(state.currentSongId)?.duration || 0;
    if (dur > 0) {
      updateProgressUI(ratio * dur, dur);
      if (Number.isFinite(audio.duration)) {
        audio.currentTime = ratio * audio.duration;
      }
    }
  };

  els.progressBar.addEventListener('mousedown', (e) => {
    state.isSeeking = true;
    seekFromEvent(e.clientX);
  });
  window.addEventListener('mousemove', (e) => {
    if (state.isSeeking) seekFromEvent(e.clientX);
  });
  window.addEventListener('mouseup', () => {
    state.isSeeking = false;
  });

  // Touch support for progress bar
  els.progressBar.addEventListener('touchstart', (e) => {
    state.isSeeking = true;
    seekFromEvent(e.touches[0].clientX);
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (state.isSeeking) seekFromEvent(e.touches[0].clientX);
  }, { passive: true });
  window.addEventListener('touchend', () => {
    state.isSeeking = false;
  });

  // Volume
  els.volumeSlider.value = state.volume;
  els.volumeSlider.addEventListener('input', (e) => setVolume(parseFloat(e.target.value)));
  els.muteBtn.addEventListener('click', toggleMute);

  // Favorites & History Actions
  els.playFavoritesBtn.addEventListener('click', () => {
    if (!state.favorites.length) {
      showToast('Add some favorite songs first!', 'info');
      return;
    }
    playSongFromList(state.favorites[0], state.favorites);
  });

  els.clearRecentBtn.addEventListener('click', () => {
    state.recentlyPlayed = [];
    saveJSON(STORAGE_KEYS.RECENT, []);
    updateBadges();
    renderRecentlyPlayed();
    showToast('Listening history cleared', 'info');
  });

  // Playlist Actions & Modals
  els.openCreatePlaylistBtn.addEventListener('click', () => openModal(els.createPlaylistModal));
  els.viewCreatePlaylistBtn.addEventListener('click', () => openModal(els.createPlaylistModal));

  els.createPlaylistForm.addEventListener('submit', (e) => {
    e.preventDefault();
    createPlaylist(els.playlistNameInput.value);
    els.playlistNameInput.value = '';
    closeAllModals();
  });

  els.playActivePlaylistBtn.addEventListener('click', () => {
    const pl = state.customPlaylists.find((p) => p.id === state.activePlaylistId);
    if (!pl || !pl.songIds.length) {
      showToast('This playlist has no songs yet.', 'info');
      return;
    }
    playSongFromList(pl.songIds[0], pl.songIds);
  });

  els.deleteActivePlaylistBtn.addEventListener('click', () => {
    if (state.activePlaylistId) deletePlaylist(state.activePlaylistId);
  });

  els.shortcutsBtn.addEventListener('click', () => openModal(els.shortcutsModal));

  document.querySelectorAll('.close-modal-btn, .modal-backdrop').forEach((el) => {
    el.addEventListener('click', closeAllModals);
  });

  // Local File Upload & Drag-and-Drop
  els.uploadTriggerBtn.addEventListener('click', () => els.localAudioInput.click());
  els.topbarUploadBtn.addEventListener('click', () => els.localAudioInput.click());
  els.localAudioInput.addEventListener('change', (e) => {
    if (e.target.files.length) {
      handleLocalFiles(e.target.files);
      e.target.value = '';
    }
  });

  els.dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    els.dropZone.classList.add('drag-over');
  });
  els.dropZone.addEventListener('dragleave', () => {
    els.dropZone.classList.remove('drag-over');
  });
  els.dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    els.dropZone.classList.remove('drag-over');
    if (e.dataTransfer.files.length) {
      handleLocalFiles(e.dataTransfer.files);
    }
  });

  // Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.code === 'Space') {
      e.preventDefault();
      togglePlayPause();
    } else if (e.code === 'ArrowRight') {
      e.preventDefault();
      playNext(false);
    } else if (e.code === 'ArrowLeft') {
      e.preventDefault();
      playPrev();
    } else if (e.key === 'm' || e.key === 'M') {
      toggleMute();
    } else if (e.key === 's' || e.key === 'S') {
      toggleShuffle();
    } else if (e.key === 'r' || e.key === 'R') {
      cycleRepeat();
    } else if (e.key === 'Escape') {
      closeAllModals();
    }
  });
}

function init() {
  initTheme();
  syncVolumeUI();
  updateBadges();
  renderAllViews();
  loadSong(state.currentSongId, false);
  bindEvents();

  // Hide preloader smoothly
  setTimeout(() => {
    els.preloader.classList.add('fade-out');
  }, 450);
}

document.addEventListener('DOMContentLoaded', init);
