const API_KEY = "AIzaSyCLSvVjeJkynT6AtI_6ozcceDCOSJQdbXk";

const CHIP_LANGUAGES = ["All", "Telugu", "Hindi", "Tamil", "English"];
const ALLOWED_LANGUAGES = new Set(["Telugu", "Hindi", "Tamil", "English"]);

const CURATED_ARTISTS = [
  "Devi Sri Prasad",
  "Thaman S",
  "Sid Sriram",
  "Anurag Kulkarni",
  "Anirudh Ravichander",
  "A. R. Rahman",
  "Arijit Singh",
  "Shreya Ghoshal",
  "Taylor Swift",
  "Ed Sheeran",
  "The Weeknd",
  "Dua Lipa",
];

const SEED_ARTISTS_BY_LANG = {
  Telugu: [
    "Devi Sri Prasad",
    "Thaman S",
    "Sid Sriram",
    "Anurag Kulkarni",
    "Mangli",
    "Ram Miriyala",
  ],
  Hindi: ["Arijit Singh", "Shreya Ghoshal", "Pritam", "Sachin-Jigar"],
  Tamil: [
    "Anirudh Ravichander",
    "A. R. Rahman",
    "Yuvan Shankar Raja",
    "Harris Jayaraj",
  ],
  English: ["Taylor Swift", "Ed Sheeran", "The Weeknd", "Dua Lipa"],
};

const STARTER_LANGUAGES = ["Telugu", "Hindi", "Tamil", "English"];

const ENGLISH_GENRES = new Set([
  "pop",
  "rock",
  "hip-hop/rap",
  "hip-hop",
  "r&b/soul",
  "dance",
  "electronic",
  "alternative",
  "country",
  "indie pop",
  "singer/songwriter",
  "folk",
  "jazz",
  "soul",
  "reggae",
  "classical crossover",
]);

const ITUNES_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const DEEZER_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const LOOKUP_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const YT_FALLBACK_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
const YT_META_MATCH_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const ITUNES_RATE_LIMIT = 15; // max ~15 requests per 60s
const ITUNES_RATE_WINDOW_MS = 60 * 1000;
const DEEZER_RATE_LIMIT = 38; // strictly under 40 requests per 5s
const DEEZER_RATE_WINDOW_MS = 5 * 1000;

const ITUNES_CACHE_PREFIX = "swara_itunes_v6:";
const DEEZER_CACHE_PREFIX = "swara_deezer_v1:";
const LOOKUP_CACHE_PREFIX = "swara_lookup_v1:";
const YT_FALLBACK_CACHE_PREFIX = "swara_yt_search_v1:";
const YT_META_MATCH_CACHE_PREFIX = "swara_yt_match_v1:";
const YT_VID_CACHE_PREFIX = "swara_yt_vid_v3:";
const YT_CANDIDATES_CACHE_PREFIX = "swara_yt_cands_v4:";
const LYRICS_CACHE_PREFIX = "swara_lyrics_v5:";
const LYRICS_OFFSET_PREFIX = "swara_lyrics_offset_v1:";
const NP_MODE_KEY = "swara_np_mode_v1";
const HISTORY_KEY = "swara_history_v3";
const FAVORITES_KEY = "swara_favorites_v3";
const SAVED_ALBUMS_KEY = "swara_saved_albums_v1";
const FOLLOWED_ARTISTS_KEY = "swara_followed_artists_v1";
const PICKED_ARTISTS_KEY = "swara_picked_artists_v3";
const MAX_HISTORY = 200;

const BROWSE_CATEGORIES = [
  { id: "trending", title: "Trending", sub: "Top hits now", gradient: "linear-gradient(135deg, #f0508a, #b83fc9)" },
  { id: "new", title: "New Releases", sub: "Fresh drops", gradient: "linear-gradient(135deg, #7c3aed, #db2777)" },
  { id: "dj", title: "DJ and Remix", sub: "Club & bass", gradient: "linear-gradient(135deg, #e11d48, #9333ea)" },
  { id: "folk", title: "Folk", sub: "Janapada & roots", gradient: "linear-gradient(135deg, #c026d3, #f97316)" },
  { id: "mass", title: "Mass Beats", sub: "High energy", gradient: "linear-gradient(135deg, #be123c, #a855f7)" },
  { id: "love", title: "Love Songs", sub: "Romantic hits", gradient: "linear-gradient(135deg, #ec4899, #8b5cf6)" },
  { id: "melody", title: "Melody", sub: "Soothing tunes", gradient: "linear-gradient(135deg, #6366f1, #d946ef)" },
  { id: "devotional", title: "Devotional", sub: "Bhakti & peace", gradient: "linear-gradient(135deg, #9333ea, #f59e0b)" },
  { id: "party", title: "Party", sub: "Dance floor", gradient: "linear-gradient(135deg, #f43f5e, #c026d3)" },
  { id: "sad", title: "Sad Songs", sub: "Heartbreak", gradient: "linear-gradient(135deg, #4338ca, #9d174d)" },
  { id: "90s", title: "90s Hits", sub: "Golden classics", gradient: "linear-gradient(135deg, #7e22ce, #e11d48)" },
  { id: "2000s", title: "2000s Hits", sub: "Nostalgia", gradient: "linear-gradient(135deg, #a21caf, #ec4899)" },
];

const TELUGU_FOLK_SEEDS = [
  "janapada",
  "folk",
  "Mangli",
  "Ram Miriyala",
  "Rela Re Rela",
  "Folk Hits",
];

const ITUNES_API_URL = "https://itunes.apple.com/search";
const ITUNES_LOOKUP_URL = "https://itunes.apple.com/lookup";
const DEEZER_BASE_URL = "https://api.deezer.com";
const DEEZER_API_URL = "https://api.deezer.com/search";
const YT_SEARCH_URL = "https://www.googleapis.com/youtube/v3/search";
const YT_VIDEOS_URL = "https://www.googleapis.com/youtube/v3/videos";
const LRCLIB_SEARCH_URL = "https://lrclib.net/api/search";

const OFFICIAL_LABELS = [
  "t-series",
  "aditya music",
  "lahari music",
  "saregama",
  "sony music south",
  "think music",
  "zee music",
];

const PENALTY_KEYWORDS = [
  "cover",
  "reaction",
  "remix",
  "slowed",
  "reverb",
  "karaoke",
  "live",
];

const itunesRateTimestamps = [];
const itunesInFlight = new Map();
const deezerRateTimestamps = [];
const deezerInFlight = new Map();
let jsonpSeq = 0;

const state = {
  activeNav: "home", // "home" | "search" | "library" | "profile"
  libraryTab: "songs", // "songs" | "albums" | "artists"
  selectedLanguage: "All",
  history: loadJsonArray(HISTORY_KEY),
  favorites: loadJsonArray(FAVORITES_KEY),
  savedAlbums: loadJsonArray(SAVED_ALBUMS_KEY),
  followedArtists: loadJsonArray(FOLLOWED_ARTISTS_KEY),
  pickedArtists: loadJsonArray(PICKED_ARTISTS_KEY),
  screenStack: [], // { type: "artist"|"album"|"category", params: object }
  isHandlingPopState: false,
  searchSongs: [],
  searchAlbums: [],
  searchArtists: [],
  searchYtSongs: [],
  searchQuery: "",
  searchOffset: 0,
  searchExactMode: false,
  searchToken: 0,
  categoryState: {
    category: null,
    language: "Telugu",
    songs: [],
    offset: 0,
    token: 0,
    showLangBar: true,
  },
  artistPageState: {
    token: 0,
    artist: null,
    popular: [],
    albums: [],
    singles: [],
    related: [],
  },
  albumPageState: {
    token: 0,
    album: null,
    tracks: [],
  },
  artistSheetSongs: [],
  queue: [],
  queueIndex: -1,
  currentSong: null,
  currentCandidates: [],
  currentCandidateIndex: 0,
  playbackSource: "idle", // "idle" | "preview" | "youtube"
  previewAudio: new Audio(),
  player: null,
  playerReady: false,
  pendingVideoId: null,
  isPlaying: false,
  playButtonState: "play", // "play" | "pause" | "buffering"
  isNowPlayingOpen: false,
  activeBgLayer: "a",
  previewFallbackUsed: false,
  npMode: loadNpMode(), // "cover" | "video" | "lyrics"
  lyrics: {
    status: "idle", // "idle" | "loading" | "synced" | "plain" | "empty"
    lines: [],
    rawCandidates: null,
    activeLineIndex: -1,
    offsetSeconds: 0,
    trackName: "",
    artistName: "",
  },
  progressTimer: null,
  lyricsTimer: null,
  sweepRafId: null,
  scrollRafId: null,
  blobPulseTimer: null,
  lyricsObserver: null,
  toastTimer: null,
  homeRenderToken: 0,
  consecutiveErrors: 0,
};

const dom = {
  splashScreen: document.getElementById("splash-screen"),
  splashLogoStage: document.getElementById("splash-logo-stage"),
  splashLogoWrap: document.getElementById("splash-logo-wrap"),
  headerLogoImg: document.getElementById("header-logo-img"),
  greetingHeading: document.getElementById("greeting-heading"),
  headerSubtitle: document.getElementById("header-subtitle"),
  headerRefreshBtn: document.getElementById("header-refresh-btn"),
  chipsNav: document.getElementById("chips-nav"),
  languageChips: document.getElementById("language-chips"),
  errorBanner: document.getElementById("error-banner"),
  errorTitle: document.getElementById("error-title"),
  errorMessage: document.getElementById("error-message"),
  errorCloseBtn: document.getElementById("error-close-btn"),

  // Views
  viewHome: document.getElementById("view-home"),
  viewSearch: document.getElementById("view-search"),
  viewLibrary: document.getElementById("view-library"),
  viewProfile: document.getElementById("view-profile"),
  homeRows: document.getElementById("home-rows"),

  // Search
  searchForm: document.getElementById("search-form"),
  searchInput: document.getElementById("search-input"),
  clearSearchBtn: document.getElementById("clear-search-btn"),
  searchCategoriesWrap: document.getElementById("search-categories-wrap"),
  categoryTiles: document.getElementById("category-tiles"),
  searchResultsWrap: document.getElementById("search-results-wrap"),
  searchCorrectionBar: document.getElementById("search-correction-bar"),
  searchCorrectionText: document.getElementById("search-correction-text"),
  searchExactBtn: document.getElementById("search-exact-btn"),
  searchHeading: document.getElementById("search-heading"),
  searchScopePill: document.getElementById("search-scope-pill"),
  searchArtistsSection: document.getElementById("search-artists-section"),
  searchArtistsRow: document.getElementById("search-artists-row"),
  searchAlbumsSection: document.getElementById("search-albums-section"),
  searchAlbumsRow: document.getElementById("search-albums-row"),
  searchList: document.getElementById("search-list"),
  searchLoadMoreWrap: document.getElementById("search-load-more-wrap"),
  searchLoadMoreBtn: document.getElementById("search-load-more-btn"),
  searchEmpty: document.getElementById("search-empty"),
  searchEmptyText: document.getElementById("search-empty-text"),
  ytFallbackPrompt: document.getElementById("yt-fallback-prompt"),
  ytFallbackBtn: document.getElementById("yt-fallback-btn"),
  ytResultsSection: document.getElementById("yt-results-section"),
  ytResultsList: document.getElementById("yt-results-list"),

  // Library
  libTabSongs: document.getElementById("lib-tab-songs"),
  libTabAlbums: document.getElementById("lib-tab-albums"),
  libTabArtists: document.getElementById("lib-tab-artists"),
  libSongsCount: document.getElementById("lib-songs-count"),
  libAlbumsCount: document.getElementById("lib-albums-count"),
  libArtistsCount: document.getElementById("lib-artists-count"),
  libFavCount: document.getElementById("lib-fav-count"),
  libRecentCount: document.getElementById("lib-recent-count"),
  librarySongsPanel: document.getElementById("library-songs-panel"),
  libraryAlbumsPanel: document.getElementById("library-albums-panel"),
  libraryArtistsPanel: document.getElementById("library-artists-panel"),
  favoritesList: document.getElementById("favorites-list"),
  favoritesEmpty: document.getElementById("favorites-empty"),
  recentList: document.getElementById("recent-list"),
  recentEmpty: document.getElementById("recent-empty"),
  savedAlbumsList: document.getElementById("saved-albums-list"),
  savedAlbumsEmpty: document.getElementById("saved-albums-empty"),
  followedArtistsList: document.getElementById("followed-artists-list"),
  followedArtistsEmpty: document.getElementById("followed-artists-empty"),

  // Profile
  profileTopLang: document.getElementById("profile-top-lang"),
  profileTotalPlays: document.getElementById("profile-total-plays"),
  profileTopArtists: document.getElementById("profile-top-artists"),
  settingsApiStatus: document.getElementById("settings-api-status"),
  settingsApiBadge: document.getElementById("settings-api-badge"),
  settingsCacheSummary: document.getElementById("settings-cache-summary"),
  clearHistoryBtn: document.getElementById("clear-history-btn"),
  clearCacheBtn: document.getElementById("clear-cache-btn"),

  // Artist, Album & Category Sheets
  mainScroll: document.querySelector(".main-scroll"),
  artistSheet: document.getElementById("artist-sheet"),
  artistBackBtn: document.getElementById("artist-back-btn"),
  artistHeroMedia: document.getElementById("artist-hero-media"),
  artistHeroImg: document.getElementById("artist-hero-img"),
  artistSheetName: document.getElementById("artist-sheet-name"),
  artistSheetSub: document.getElementById("artist-sheet-sub"),
  artistPlayBtn: document.getElementById("artist-play-btn"),
  artistShuffleBtn: document.getElementById("artist-shuffle-btn"),
  artistFollowBtn: document.getElementById("artist-follow-btn"),
  artistErrorCard: document.getElementById("artist-error-card"),
  artistSongsList: document.getElementById("artist-songs-list"),
  artistAlbumsSection: document.getElementById("artist-albums-section"),
  artistAlbumsRow: document.getElementById("artist-albums-row"),
  artistSinglesSection: document.getElementById("artist-singles-section"),
  artistSinglesRow: document.getElementById("artist-singles-row"),
  artistRelatedSection: document.getElementById("artist-related-section"),
  artistRelatedRow: document.getElementById("artist-related-row"),

  albumSheet: document.getElementById("album-sheet"),
  albumBackBtn: document.getElementById("album-back-btn"),
  albumCoverWrap: document.getElementById("album-cover-wrap"),
  albumCoverImg: document.getElementById("album-cover-img"),
  albumPageTitle: document.getElementById("album-page-title"),
  albumArtistBtn: document.getElementById("album-artist-btn"),
  albumPageMeta: document.getElementById("album-page-meta"),
  albumPlayBtn: document.getElementById("album-play-btn"),
  albumShuffleBtn: document.getElementById("album-shuffle-btn"),
  albumSaveBtn: document.getElementById("album-save-btn"),
  albumErrorCard: document.getElementById("album-error-card"),
  albumTracksList: document.getElementById("album-tracks-list"),

  categorySheet: document.getElementById("category-sheet"),
  categoryBackBtn: document.getElementById("category-back-btn"),
  categorySheetTitle: document.getElementById("category-sheet-title"),
  categorySheetSub: document.getElementById("category-sheet-sub"),
  categoryLangBar: document.getElementById("category-lang-bar"),
  categorySongsList: document.getElementById("category-songs-list"),
  categoryLoadMoreWrap: document.getElementById("category-load-more-wrap"),
  categoryLoadMoreBtn: document.getElementById("category-load-more-btn"),
  categoryEmpty: document.getElementById("category-empty"),

  // Nav & Mini Player
  navItems: document.querySelectorAll(".nav-item"),
  toast: document.getElementById("toast"),
  miniPlayer: document.getElementById("mini-player"),
  miniProgressFill: document.getElementById("mini-progress-fill"),
  miniOpenBtn: document.getElementById("mini-open-btn"),
  miniThumbWrap: document.getElementById("mini-thumb-wrap"),
  miniThumb: document.getElementById("mini-thumb"),
  miniTitle: document.getElementById("mini-title"),
  miniArtist: document.getElementById("mini-artist"),
  miniPlayBtn: document.getElementById("mini-play-btn"),
  miniNextBtn: document.getElementById("mini-next-btn"),

  // Now Playing
  nowPlayingScreen: document.getElementById("now-playing-screen"),
  npBgA: document.getElementById("np-bg-a"),
  npBgB: document.getElementById("np-bg-b"),
  npCloseBtn: document.getElementById("np-close-btn"),
  npSourceBadge: document.getElementById("np-source-badge"),
  npModeButtons: document.querySelectorAll(".np-seg-btn"),
  npMain: document.getElementById("np-main"),
  npCoverStage: document.getElementById("np-cover-stage"),
  npCoverImg: document.getElementById("np-cover-img"),
  wrongSongBtn: document.getElementById("wrong-song-btn"),
  ytCard: document.getElementById("yt-card"),
  ytVideoBox: document.getElementById("yt-video-box"),
  npLyricsView: document.getElementById("np-lyrics-view"),
  lyricsBlobs: document.getElementById("lyrics-blobs"),
  lyricsStatusLabel: document.getElementById("lyrics-status-label"),
  lyricsTimingNote: document.getElementById("lyrics-timing-note"),
  offsetControl: document.getElementById("offset-control"),
  offsetMinusBtn: document.getElementById("offset-minus-btn"),
  offsetValueLabel: document.getElementById("offset-value-label"),
  offsetPlusBtn: document.getElementById("offset-plus-btn"),
  lyricsEditToggle: document.getElementById("lyrics-edit-toggle"),
  lyricsRetryForm: document.getElementById("lyrics-retry-form"),
  retryTrackInput: document.getElementById("retry-track-input"),
  retryArtistInput: document.getElementById("retry-artist-input"),
  lyricsScrollContainer: document.getElementById("lyrics-scroll-container"),
  lyricsContent: document.getElementById("lyrics-content"),
  npTitle: document.getElementById("np-title"),
  npArtist: document.getElementById("np-artist"),
  npAlbum: document.getElementById("np-album"),
  npFavBtn: document.getElementById("np-fav-btn"),
  npSeekBar: document.getElementById("np-seek-bar"),
  npSeekFill: document.getElementById("np-seek-fill"),
  npCurrentTime: document.getElementById("np-current-time"),
  npTotalTime: document.getElementById("np-total-time"),
  npPrevBtn: document.getElementById("np-prev-btn"),
  npPlayBtn: document.getElementById("np-play-btn"),
  npNextBtn: document.getElementById("np-next-btn"),
};

/* ---------- Initialization & Splash Intro ---------- */

const SPLASH_SEEN_KEY = "ssai_intro_seen_v1";

function initSplashIntro() {
  const splash = dom.splashScreen;
  if (!splash) return;

  let alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem(SPLASH_SEEN_KEY) === "1";
  } catch {
    alreadySeen = false;
  }

  if (alreadySeen) {
    document.documentElement.classList.add("splash-done");
    document.documentElement.classList.remove("splash-active");
    splash.hidden = true;
    return;
  }

  document.documentElement.classList.add("splash-active");
  const reducedMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let finished = false;
  let exitTimer = null;
  let cleanupTimer = null;

  const finishSplash = (skip = false) => {
    if (finished) return;
    finished = true;
    if (exitTimer) clearTimeout(exitTimer);
    if (cleanupTimer) clearTimeout(cleanupTimer);

    try {
      sessionStorage.setItem(SPLASH_SEEN_KEY, "1");
    } catch {
      // Ignore storage errors
    }

    if (!reducedMotion && !skip && dom.splashLogoStage && dom.splashLogoWrap && dom.headerLogoImg) {
      const stageRect = dom.splashLogoStage.getBoundingClientRect();
      const wrapRect = dom.splashLogoWrap.getBoundingClientRect();
      const targetRect = dom.headerLogoImg.getBoundingClientRect();
      if (wrapRect.height > 0 && targetRect.height > 0) {
        const dx =
          targetRect.left +
          targetRect.width / 2 -
          (stageRect.left + stageRect.width / 2);
        const dy =
          targetRect.top +
          targetRect.height / 2 -
          (stageRect.top + stageRect.height / 2);
        const scale = targetRect.height / wrapRect.height;
        dom.splashLogoStage.style.setProperty("--exit-x", `${dx.toFixed(1)}px`);
        dom.splashLogoStage.style.setProperty("--exit-y", `${dy.toFixed(1)}px`);
        dom.splashLogoStage.style.setProperty("--exit-scale", scale.toFixed(4));
      }
    }

    if (skip) {
      splash.classList.add("is-skipping");
    }

    requestAnimationFrame(() => {
      splash.classList.add("is-exiting");
      document.documentElement.classList.remove("splash-active");
    });

    const hideDelay = skip || reducedMotion ? 320 : 800;
    cleanupTimer = setTimeout(() => {
      document.documentElement.classList.add("splash-done");
      splash.hidden = true;
    }, hideDelay);
  };

  splash.addEventListener("click", () => finishSplash(true));

  const holdDurationMs = reducedMotion ? 800 : 2200;
  exitTimer = setTimeout(() => finishSplash(false), holdDurationMs);
}

function init() {
  initSplashIntro();
  updateGreeting();
  renderLanguageChips();
  renderBrowseCategoryTiles();
  setNowPlayingMode(state.npMode, { persist: false });
  setPlayButtonState("play");
  bindPreviewAudioEvents();
  bindEvents();
  updateLibraryUI();
  updateProfileUI();

  if (window.YT && typeof window.YT.Player === "function") {
    initYouTubePlayer();
  }

  renderHomeScreen();
}

function updateGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) {
    dom.greetingHeading.textContent = "Good morning";
  } else if (hour < 17) {
    dom.greetingHeading.textContent = "Good afternoon";
  } else {
    dom.greetingHeading.textContent = "Good evening";
  }
}

function bindEvents() {
  window.addEventListener("popstate", handlePopStateNavigation);

  dom.navItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchNav(btn.dataset.nav);
    });
  });

  dom.headerRefreshBtn.addEventListener("click", () => {
    clearStorageByPrefix(ITUNES_CACHE_PREFIX);
    clearStorageByPrefix(DEEZER_CACHE_PREFIX);
    clearStorageByPrefix(LOOKUP_CACHE_PREFIX);
    if (state.activeNav === "search" && state.searchQuery) {
      runSearch(state.searchQuery, { forceRefresh: true });
    } else {
      renderHomeScreen({ forceRefresh: true });
    }
    showToast("Refreshing music feed...");
  });

  dom.errorCloseBtn.addEventListener("click", hideError);

  // Search
  dom.searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const q = dom.searchInput.value.trim();
    if (!q) {
      resetSearchToCategories();
      return;
    }
    state.searchQuery = q;
    state.searchExactMode = false;
    runSearch(q);
  });

  dom.searchInput.addEventListener("input", () => {
    const val = dom.searchInput.value;
    dom.clearSearchBtn.hidden = val.length === 0;
    if (val.trim().length === 0) {
      resetSearchToCategories();
    }
  });

  dom.clearSearchBtn.addEventListener("click", () => {
    dom.searchInput.value = "";
    dom.clearSearchBtn.hidden = true;
    resetSearchToCategories();
  });

  dom.searchExactBtn.addEventListener("click", () => {
    if (!state.searchQuery) return;
    state.searchExactMode = true;
    runSearch(state.searchQuery, { exactMode: true });
  });

  dom.searchLoadMoreBtn.addEventListener("click", () => loadMoreSearchResults());
  dom.ytFallbackBtn.addEventListener("click", () => searchMoreOnYouTube());

  // Artist, Album & Category sheets
  dom.artistBackBtn.addEventListener("click", navigateBack);
  dom.albumBackBtn.addEventListener("click", navigateBack);
  dom.categoryBackBtn.addEventListener("click", navigateBack);
  dom.categoryLoadMoreBtn.addEventListener("click", () => loadMoreCategorySongs());

  dom.artistPlayBtn.addEventListener("click", () => {
    const tracks = state.artistPageState.popular;
    if (tracks.length > 0) playFromList(tracks, 0);
  });
  dom.artistShuffleBtn.addEventListener("click", () => {
    const tracks = shuffleArray(state.artistPageState.popular);
    if (tracks.length > 0) playFromList(tracks, 0);
  });
  dom.artistFollowBtn.addEventListener("click", () => {
    if (state.artistPageState.artist) {
      toggleFollowArtist(state.artistPageState.artist);
    }
  });

  dom.albumArtistBtn.addEventListener("click", () => {
    const album = state.albumPageState.album;
    if (!album?.artist) return;
    openArtistPage({ name: album.artist, artistId: album.artistId || "" });
  });
  dom.albumPlayBtn.addEventListener("click", () => {
    const tracks = state.albumPageState.tracks;
    if (tracks.length > 0) playFromList(tracks, 0);
  });
  dom.albumShuffleBtn.addEventListener("click", () => {
    const tracks = shuffleArray(state.albumPageState.tracks);
    if (tracks.length > 0) playFromList(tracks, 0);
  });
  dom.albumSaveBtn.addEventListener("click", () => {
    if (state.albumPageState.album) {
      toggleSaveAlbum(state.albumPageState.album);
    }
  });

  // Library tabs
  dom.libTabSongs.addEventListener("click", () => switchLibraryTab("songs"));
  dom.libTabAlbums.addEventListener("click", () => switchLibraryTab("albums"));
  dom.libTabArtists.addEventListener("click", () => switchLibraryTab("artists"));

  // Profile actions
  dom.clearHistoryBtn.addEventListener("click", () => {
    state.history = [];
    saveJson(HISTORY_KEY, []);
    updateLibraryUI();
    updateProfileUI();
    renderHomeScreen();
    showToast("Listening history cleared");
  });

  dom.clearCacheBtn.addEventListener("click", () => {
    const c1 = clearStorageByPrefix(ITUNES_CACHE_PREFIX);
    const c2 = clearStorageByPrefix(DEEZER_CACHE_PREFIX);
    const c3 = clearStorageByPrefix(LOOKUP_CACHE_PREFIX);
    const c4 = clearStorageByPrefix(LYRICS_CACHE_PREFIX);
    const c5 = clearStorageByPrefix(YT_FALLBACK_CACHE_PREFIX);
    const c6 = clearStorageByPrefix(YT_META_MATCH_CACHE_PREFIX);
    updateProfileUI();
    showToast(`Cleared ${c1 + c2 + c3 + c4 + c5 + c6} cached items`);
  });

  // Mini player & Now Playing
  dom.miniOpenBtn.addEventListener("click", openNowPlaying);
  dom.npCloseBtn.addEventListener("click", () => closeNowPlaying());
  dom.npArtist.addEventListener("click", () => {
    const song = state.currentSong;
    if (!song?.artist) return;
    closeNowPlaying({ silentHistory: true });
    openArtistPage({
      name: cleanArtistForLyrics(song.artist) || song.artist,
      artistId: song.artistId || "",
      language: song.language,
    });
  });
  dom.npAlbum.addEventListener("click", () => {
    const song = state.currentSong;
    if (!song?.album) return;
    closeNowPlaying({ silentHistory: true });
    openAlbumPage({
      title: song.album,
      collectionId: song.collectionId || "",
      artist: song.artist,
      artistId: song.artistId || "",
      artwork: song.artwork,
      itunesArtwork: song.itunesArtwork,
      deezerArtwork: song.deezerArtwork,
    });
  });
  dom.miniPlayBtn.addEventListener("click", togglePlayPause);
  dom.npPlayBtn.addEventListener("click", togglePlayPause);
  dom.miniNextBtn.addEventListener("click", () => playNext(false));
  dom.npNextBtn.addEventListener("click", () => playNext(false));
  dom.npPrevBtn.addEventListener("click", playPrevious);

  dom.npFavBtn.addEventListener("click", () => {
    if (state.currentSong) {
      toggleFavorite(state.currentSong);
    }
  });

  dom.wrongSongBtn.addEventListener("click", handleWrongSong);

  dom.npSeekBar.addEventListener("click", handleSeekClick);
  dom.npSeekBar.addEventListener("keydown", handleSeekKey);

  // Now Playing modes & Lyrics
  dom.npModeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setNowPlayingMode(btn.dataset.npMode);
    });
  });

  dom.offsetMinusBtn.addEventListener("click", () => adjustLyricsOffset(-0.5));
  dom.offsetPlusBtn.addEventListener("click", () => adjustLyricsOffset(0.5));

  dom.lyricsEditToggle.addEventListener("click", () => {
    dom.lyricsRetryForm.hidden = !dom.lyricsRetryForm.hidden;
  });

  dom.lyricsRetryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const customTrack = dom.retryTrackInput.value.trim();
    const customArtist = dom.retryArtistInput.value.trim();
    if (!customTrack || !state.currentSong) return;
    fetchLyricsForSong(state.currentSong, {
      overrideTrack: customTrack,
      overrideArtist: customArtist,
      bypassCache: true,
    });
  });
}

function bindPreviewAudioEvents() {
  const audio = state.previewAudio;
  audio.preload = "auto";

  audio.addEventListener("playing", () => {
    if (state.playbackSource === "preview") {
      state.isPlaying = true;
      setPlayButtonState("pause");
      startProgressPolling();
      if (state.npMode === "lyrics" && state.lyrics.status === "synced") {
        startLyricsPolling();
      }
    }
  });

  audio.addEventListener("pause", () => {
    if (state.playbackSource === "preview") {
      state.isPlaying = false;
      setPlayButtonState("play");
      stopProgressPolling();
      stopLyricsPolling();
    }
  });

  audio.addEventListener("ended", () => {
    if (state.playbackSource === "preview") {
      state.isPlaying = false;
      setPlayButtonState("play");
      stopProgressPolling();
      stopLyricsPolling();
      playNext(true);
    }
  });
}

/* ---------- Storage Helpers ---------- */

function loadJsonArray(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function clearStorageByPrefix(prefix) {
  let removed = 0;
  try {
    const keys = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (k && k.startsWith(prefix)) keys.push(k);
    }
    keys.forEach((k) => {
      localStorage.removeItem(k);
      removed += 1;
    });
  } catch {
    // Ignore
  }
  return removed;
}

/* ---------- Navigation, Screen Stack & Chips ---------- */

function syncOverlayVisibility() {
  const top = state.screenStack[state.screenStack.length - 1] || null;
  dom.artistSheet.hidden = top?.type !== "artist";
  dom.albumSheet.hidden = top?.type !== "album";
  dom.categorySheet.hidden = top?.type !== "category";

  if (top) {
    dom.viewHome.hidden = true;
    dom.viewSearch.hidden = true;
    dom.viewLibrary.hidden = true;
    dom.viewProfile.hidden = true;
    dom.chipsNav.hidden = true;
    dom.headerRefreshBtn.hidden = true;
  } else {
    dom.viewHome.hidden = state.activeNav !== "home";
    dom.viewSearch.hidden = state.activeNav !== "search";
    dom.viewLibrary.hidden = state.activeNav !== "library";
    dom.viewProfile.hidden = state.activeNav !== "profile";
    dom.chipsNav.hidden = state.activeNav !== "home";
    dom.headerRefreshBtn.hidden = state.activeNav !== "home";
  }
}

function pushScreenToStack(entry) {
  state.screenStack.push(entry);
  syncOverlayVisibility();
  if (dom.mainScroll) dom.mainScroll.scrollTop = 0;

  if (!state.isHandlingPopState) {
    try {
      window.history.pushState(
        {
          swaraDepth: state.screenStack.length,
          swaraNowPlaying: state.isNowPlayingOpen,
        },
        ""
      );
    } catch {
      // Ignore history errors on restricted protocols
    }
  }
}

function restoreScreenEntry(entry) {
  if (!entry) return;
  if (entry.type === "artist") {
    openArtistPage(entry.params, { fromRestore: true });
  } else if (entry.type === "album") {
    openAlbumPage(entry.params, { fromRestore: true });
  } else if (entry.type === "category") {
    openCategorySheet(entry.params.categoryId, entry.params.language, {
      showLangBar: entry.params.showLangBar,
      fromRestore: true,
    });
  }
}

function popTopOverlay() {
  if (state.screenStack.length === 0) return;
  const popped = state.screenStack.pop();
  if (popped?.type === "artist") state.artistPageState.token += 1;
  if (popped?.type === "album") state.albumPageState.token += 1;
  if (popped?.type === "category") state.categoryState.token += 1;

  const newTop = state.screenStack[state.screenStack.length - 1];
  syncOverlayVisibility();
  if (newTop) {
    restoreScreenEntry(newTop);
  }
}

function navigateBack() {
  if (window.history.state && (window.history.state.swaraDepth > 0 || window.history.state.swaraNowPlaying)) {
    window.history.back();
    return;
  }
  if (state.isNowPlayingOpen) {
    closeNowPlaying({ silentHistory: true });
    return;
  }
  popTopOverlay();
}

function handlePopStateNavigation(event) {
  state.isHandlingPopState = true;
  try {
    const targetDepth = Number(event.state?.swaraDepth || 0);
    const targetNp = Boolean(event.state?.swaraNowPlaying);

    if (state.isNowPlayingOpen && !targetNp) {
      closeNowPlaying({ fromPopState: true });
    }

    while (state.screenStack.length > targetDepth) {
      popTopOverlay();
    }
  } finally {
    state.isHandlingPopState = false;
  }
}

function switchNav(navName) {
  state.activeNav = navName;
  state.screenStack = [];
  if (state.isNowPlayingOpen) {
    closeNowPlaying({ silentHistory: true });
  }

  dom.navItems.forEach((btn) => {
    const active = btn.dataset.nav === navName;
    btn.classList.toggle("is-active", active);
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });

  syncOverlayVisibility();
  if (dom.mainScroll) dom.mainScroll.scrollTop = 0;

  if (navName === "library") {
    updateLibraryUI();
  } else if (navName === "profile") {
    updateProfileUI();
  }
}

function switchLibraryTab(tab) {
  state.libraryTab = tab;
  dom.libTabSongs.classList.toggle("is-active", tab === "songs");
  dom.libTabAlbums.classList.toggle("is-active", tab === "albums");
  dom.libTabArtists.classList.toggle("is-active", tab === "artists");

  dom.libTabSongs.setAttribute("aria-selected", String(tab === "songs"));
  dom.libTabAlbums.setAttribute("aria-selected", String(tab === "albums"));
  dom.libTabArtists.setAttribute("aria-selected", String(tab === "artists"));

  dom.librarySongsPanel.hidden = tab !== "songs";
  dom.libraryAlbumsPanel.hidden = tab !== "albums";
  dom.libraryArtistsPanel.hidden = tab !== "artists";
}

function renderLanguageChips() {
  dom.languageChips.innerHTML = "";
  CHIP_LANGUAGES.forEach((lang) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lang-chip";
    btn.role = "tab";
    btn.textContent = lang;
    const isActive = state.selectedLanguage === lang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));

    btn.addEventListener("click", () => {
      state.screenStack = [];
      syncOverlayVisibility();
      state.selectedLanguage = lang;
      renderLanguageChips();
      if (state.activeNav === "home") {
        renderHomeScreen();
      }
    });

    dom.languageChips.appendChild(btn);
  });
}

function shuffleArray(list) {
  const arr = [...(list || [])];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

/* ---------- iTunes Search API (6h cache + ~15 req/min rate limit) ---------- */

function mapGenreToLanguage(primaryGenreName, country) {
  const g = (primaryGenreName || "").trim().toLowerCase();
  if (!g) return null;

  if (g === "telugu") return "Telugu";
  if (g === "tamil") return "Tamil";
  if (g === "bollywood" || g === "hindi" || g === "hindi film" || g === "hindi pop") {
    return "Hindi";
  }
  if (country === "US" && ENGLISH_GENRES.has(g)) {
    return "English";
  }
  return null;
}

function shouldDropDubbedTrack(trackName, collectionName, targetLanguage) {
  const text = `${trackName || ""} ${collectionName || ""}`.toLowerCase();
  if (
    text.includes("dubbed") ||
    text.includes("malayalam") ||
    text.includes("kannada")
  ) {
    return true;
  }
  if (text.includes("telugu version") && targetLanguage !== "Telugu") return true;
  if (text.includes("tamil version") && targetLanguage !== "Tamil") return true;
  if (text.includes("hindi version") && targetLanguage !== "Hindi") return true;
  return false;
}

function getCachedItunes(cacheKey) {
  try {
    const raw = localStorage.getItem(cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.cachedAt !== "number" || !Array.isArray(parsed.items)) {
      localStorage.removeItem(cacheKey);
      return null;
    }
    if (Date.now() - parsed.cachedAt >= ITUNES_CACHE_TTL_MS) {
      localStorage.removeItem(cacheKey);
      return null;
    }
    return parsed.items;
  } catch {
    return null;
  }
}

function setCachedItunes(cacheKey, items) {
  try {
    localStorage.setItem(cacheKey, JSON.stringify({ cachedAt: Date.now(), items }));
  } catch {
    // Ignore storage quota errors
  }
}

async function waitForRateSlot(timestamps, limit, windowMs) {
  while (true) {
    const now = Date.now();
    while (timestamps.length > 0 && now - timestamps[0] >= windowMs) {
      timestamps.shift();
    }
    if (timestamps.length < limit) {
      timestamps.push(now);
      return;
    }
    const waitMs = windowMs - (now - timestamps[0]) + 100;
    await new Promise((resolve) => setTimeout(resolve, waitMs));
  }
}

function waitForItunesSlot() {
  return waitForRateSlot(itunesRateTimestamps, ITUNES_RATE_LIMIT, ITUNES_RATE_WINDOW_MS);
}

function waitForDeezerSlot() {
  return waitForRateSlot(deezerRateTimestamps, DEEZER_RATE_LIMIT, DEEZER_RATE_WINDOW_MS);
}

/**
 * JSONP transport for CORS-restricted endpoints (such as Deezer public API).
 * Rejects after timeoutMs and always cleans up the injected script and global callback.
 */
function jsonp(url, timeoutMs = 6000) {
  return new Promise((resolve, reject) => {
    const cbName = `swaraJsonpCb_${Date.now()}_${++jsonpSeq}`;
    const script = document.createElement("script");
    let settled = false;
    let timerId = null;

    const cleanup = () => {
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      try {
        delete window[cbName];
      } catch {
        window[cbName] = undefined;
      }
    };

    window[cbName] = (data) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(data);
    };

    timerId = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error("Deezer JSONP request timed out"));
    }, timeoutMs);

    script.onerror = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error("Deezer JSONP request failed"));
    };

    const parsed = new URL(url);
    parsed.searchParams.set("output", "jsonp");
    parsed.searchParams.set("callback", cbName);
    script.async = true;
    script.src = parsed.toString();
    document.head.appendChild(script);
  });
}

function getCachedDeezer(cacheKey) {
  try {
    const raw = localStorage.getItem(cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.cachedAt !== "number" || !Array.isArray(parsed.items)) {
      localStorage.removeItem(cacheKey);
      return null;
    }
    if (Date.now() - parsed.cachedAt >= DEEZER_CACHE_TTL_MS) {
      localStorage.removeItem(cacheKey);
      return null;
    }
    return parsed.items;
  } catch {
    return null;
  }
}

function setCachedDeezer(cacheKey, items) {
  try {
    localStorage.setItem(cacheKey, JSON.stringify({ cachedAt: Date.now(), items }));
  } catch {
    // Ignore storage quota errors
  }
}

async function searchDeezer(term, { limit = 25, index = 0, forceRefresh = false } = {}) {
  const normalizedTerm = (term || "").trim();
  if (!normalizedTerm) return [];

  const cacheKey = `${DEEZER_CACHE_PREFIX}${limit}::${index}::${normalizedTerm.toLowerCase()}`;
  if (!forceRefresh) {
    const cached = getCachedDeezer(cacheKey);
    if (cached) return cached;
  }

  const inflightKey = `${limit}::${index}::${normalizedTerm.toLowerCase()}`;
  if (!deezerInFlight.has(inflightKey)) {
    const promise = (async () => {
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        return [];
      }
      await waitForDeezerSlot();

      const params = new URLSearchParams({
        q: normalizedTerm,
        limit: String(limit),
      });
      if (index > 0) params.set("index", String(index));

      const data = await jsonp(`${DEEZER_API_URL}?${params.toString()}`, 6000);
      if (data && data.error) {
        throw new Error(data.error.message || "Deezer search error");
      }

      const items = (data?.data || [])
        .map((track) => {
          if (!track?.id || !track?.title || !track?.artist?.name) return null;
          const coverXl = track.album?.cover_xl || "";
          const coverBig = track.album?.cover_big || "";
          const coverMed = track.album?.cover_medium || "";
          const artwork = coverXl || coverBig || coverMed || "";
          const artworkResolution = coverXl ? 1000 : coverBig ? 500 : coverMed ? 250 : 0;

          return {
            id: `dz_${track.id}`,
            title: track.title,
            artist: track.artist.name,
            album: track.album?.title || "",
            artwork,
            itunesArtwork: "",
            deezerArtwork: coverXl,
            coverBig,
            youtubeThumb: "",
            artworkResolution,
            previewUrl: track.preview || "",
            durationMs: (Number(track.duration) || 0) * 1000,
            genre: "Deezer",
            language: "Telugu",
            source: "deezer",
          };
        })
        .filter(Boolean);

      setCachedDeezer(cacheKey, items);
      return items;
    })();

    deezerInFlight.set(inflightKey, promise);
    promise.finally(() => deezerInFlight.delete(inflightKey));
  }

  return deezerInFlight.get(inflightKey);
}

function filterAndDedupeSongs(items, filterLanguage = "All") {
  const seenIds = new Set();
  const seenTitleArtist = new Set();
  const filtered = [];

  for (const item of items) {
    if (!item || !item.language || !ALLOWED_LANGUAGES.has(item.language)) continue;
    if (filterLanguage !== "All" && item.language !== filterLanguage) continue;
    if (shouldDropDubbedTrack(item.title, item.album, item.language)) continue;

    const dedupeKey = `${item.title.trim().toLowerCase()}::${item.artist.trim().toLowerCase()}`;
    if (seenIds.has(item.id) || seenTitleArtist.has(dedupeKey)) continue;
    seenIds.add(item.id);
    seenTitleArtist.add(dedupeKey);
    filtered.push(item);
  }
  return filtered;
}

async function searchItunes(
  term,
  {
    country = "IN",
    filterLanguage = "All",
    limit = 25,
    offset = 0,
    attribute = "",
    skipGenreFilter = false,
    forceRefresh = false,
    logContext = "",
  } = {}
) {
  const normalizedTerm = term.trim();
  if (!normalizedTerm) return [];

  const modeTag = skipGenreFilter ? "raw" : "tagged";
  const cacheKey = `${ITUNES_CACHE_PREFIX}${modeTag}:${country}:${limit}:${offset}:${attribute || "any"}:${normalizedTerm.toLowerCase()}`;
  if (!forceRefresh) {
    const cached = getCachedItunes(cacheKey);
    if (cached) {
      return skipGenreFilter ? cached : filterAndDedupeSongs(cached, filterLanguage);
    }
  }

  const inflightKey = `${modeTag}::${country}::${limit}::${offset}::${attribute}::${normalizedTerm.toLowerCase()}`;
  if (!itunesInFlight.has(inflightKey)) {
    const promise = (async () => {
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        throw {
          title: "No Internet Connection",
          message: "You are offline. Connect to the internet to browse songs.",
        };
      }

      await waitForItunesSlot();

      const params = new URLSearchParams({
        term: normalizedTerm,
        country,
        media: "music",
        entity: "song",
        limit: String(limit),
      });
      if (offset > 0) params.set("offset", String(offset));
      if (attribute) params.set("attribute", attribute);

      let res;
      try {
        res = await fetch(`${ITUNES_API_URL}?${params.toString()}`);
      } catch {
        throw {
          title: "No Internet Connection",
          message: "Could not reach iTunes Search API. Check your connection and try again.",
        };
      }

      if (!res.ok) {
        throw {
          title: "Music Catalog Unavailable",
          message: `iTunes Search returned status ${res.status}. Please try again shortly.`,
        };
      }

      const data = await res.json().catch(() => ({ results: [] }));
      const distinctGenres = new Set();
      const items = [];
      const seenIds = new Set();

      (data.results || []).forEach((track) => {
        if (!track.trackId || !track.trackName || !track.artistName) return;
        if (track.primaryGenreName) distinctGenres.add(track.primaryGenreName);

        const id = String(track.trackId);
        if (skipGenreFilter && seenIds.has(id)) return;

        const mappedLang = mapGenreToLanguage(track.primaryGenreName, country);
        if (!skipGenreFilter && !mappedLang) return;
        seenIds.add(id);

        const artSmall = track.artworkUrl100 || "";
        const artwork = artSmall ? artSmall.replace("100x100", "600x600") : "";
        items.push({
          id,
          artistId: track.artistId ? String(track.artistId) : "",
          collectionId: track.collectionId ? String(track.collectionId) : "",
          releaseDate: track.releaseDate || "",
          trackCount: Number(track.trackCount) || 0,
          title: track.trackName,
          artist: track.artistName,
          album: track.collectionName || "",
          artwork,
          itunesArtwork: artwork,
          deezerArtwork: "",
          coverBig: "",
          youtubeThumb: "",
          artworkResolution: artwork ? 600 : 0,
          previewUrl: track.previewUrl || "",
          durationMs: Number(track.trackTimeMillis) || 0,
          genre: track.primaryGenreName || "",
          language: mappedLang || (country === "US" ? "English" : "Telugu"),
          source: "itunes",
        });
      });

      if (!skipGenreFilter) {
        console.log(
          `[SSAI Music][iTunes primaryGenreName][${logContext || `${country}:${normalizedTerm}`}]`,
          [...distinctGenres]
        );
      }

      setCachedItunes(cacheKey, items);
      return items;
    })();

    itunesInFlight.set(inflightKey, promise);
    promise.finally(() => itunesInFlight.delete(inflightKey));
  }

  const rawItems = await itunesInFlight.get(inflightKey);
  return skipGenreFilter ? rawItems : filterAndDedupeSongs(rawItems, filterLanguage);
}

/* ---------- Listening History & Taste Ranking ---------- */

function recordPlayHistory(song) {
  const validLang = ALLOWED_LANGUAGES.has(song.language) ? song.language : "Telugu";
  const entry = {
    id: song.id,
    artistId: song.artistId || "",
    collectionId: song.collectionId || "",
    title: song.title,
    artist: song.artist,
    album: song.album || "",
    language: validLang,
    artwork: getPrimaryCoverUrl(song),
    itunesArtwork: song.itunesArtwork || "",
    deezerArtwork: song.deezerArtwork || "",
    coverBig: song.coverBig || "",
    youtubeThumb: song.youtubeThumb || "",
    artworkResolution: Number(song.artworkResolution) || 0,
    previewUrl: song.previewUrl || "",
    durationMs: Number(song.durationMs) || 0,
    isYouTubeDirect: Boolean(song.isYouTubeDirect),
    youtubeVideoId: song.youtubeVideoId || "",
    showYtBadge: Boolean(song.showYtBadge),
    timestamp: Date.now(),
  };

  state.history = [entry, ...state.history].slice(0, MAX_HISTORY);
  saveJson(HISTORY_KEY, state.history);
  updateLibraryUI();
  updateProfileUI();
}

function computeTasteProfile() {
  const now = Date.now();
  const artistScores = new Map();
  const langScores = new Map();
  let validPlays = 0;

  state.history.forEach((item) => {
    if (item.language && !ALLOWED_LANGUAGES.has(item.language)) return;
    validPlays += 1;
    const ageDays = Math.max(0, (now - (item.timestamp || now)) / 86400000);
    const weight = 1 / (1 + ageDays * 0.25);

    if (item.artist) {
      const primaryArtist = item.artist.split(/,|&|\bfeat\.?\b|\bft\.?\b/i)[0].trim() || item.artist;
      artistScores.set(primaryArtist, (artistScores.get(primaryArtist) || 0) + weight);
    }

    if (item.language && ALLOWED_LANGUAGES.has(item.language)) {
      langScores.set(item.language, (langScores.get(item.language) || 0) + weight);
    }
  });

  const topArtists = [...artistScores.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name]) => name);

  const topLanguageEntry = [...langScores.entries()].sort((a, b) => b[1] - a[1])[0];
  const topLanguage = topLanguageEntry ? topLanguageEntry[0] : "Telugu";

  return {
    topArtists,
    topLanguage,
    totalPlays: validPlays,
  };
}

function getUniqueRecentSongs(limit = 10, languageFilter = "All") {
  const seen = new Set();
  const result = [];

  for (const item of state.history) {
    if (item.language && !ALLOWED_LANGUAGES.has(item.language)) continue;
    if (languageFilter !== "All" && item.language !== languageFilter) continue;
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    result.push(item);
    if (result.length >= limit) break;
  }

  return result;
}

/* ---------- Home Screen (Personalized + Seed Artists + New User Rows) ---------- */

function getCountryForLanguage(lang) {
  return lang === "English" ? "US" : "IN";
}

function guessArtistLanguage(artist) {
  for (const [lang, artists] of Object.entries(SEED_ARTISTS_BY_LANG)) {
    if (artists.some((a) => a.toLowerCase() === artist.toLowerCase())) {
      return lang;
    }
  }
  const historyHit = state.history.find(
    (h) =>
      ALLOWED_LANGUAGES.has(h.language) &&
      h.artist.toLowerCase().includes(artist.toLowerCase())
  );
  return historyHit ? historyHit.language : "Telugu";
}

async function fetchLanguageCatalog(lang, { forceRefresh = false } = {}) {
  const country = getCountryForLanguage(lang);
  const seeds = SEED_ARTISTS_BY_LANG[lang] || [];
  const terms = [`${lang} latest hits`, `${lang} new songs 2026`, ...seeds];

  const lists = await Promise.all(
    terms.map((term) =>
      searchItunes(term, {
        country,
        filterLanguage: lang,
        forceRefresh,
        logContext: lang,
      })
    )
  );

  return {
    latestHits: lists[0] || [],
    newReleases: lists[1] || [],
    seedPool: interleaveSongs(lists.slice(2)),
    allCombined: interleaveSongs(lists),
  };
}

function buildHomeMoodSpecs(chipLang, effectiveLang) {
  const queryLang = chipLang !== "All" ? chipLang : effectiveLang;
  const country = getCountryForLanguage(queryLang);
  const filterLanguage = chipLang !== "All" ? chipLang : "All";

  const specs = [
    {
      categoryId: "dj",
      title: "DJ and Remix",
      lang: chipLang,
      queryLang,
      country,
      filterLanguage,
      queries: [`${queryLang} dj remix`],
    },
  ];

  if (chipLang === "All" || chipLang === "Telugu") {
    specs.push({
      categoryId: "folk",
      title: "Folk and Janapada",
      lang: "Telugu",
      queryLang: "Telugu",
      country: "IN",
      filterLanguage: "Telugu",
      queries: ["janapada", "Mangli"],
    });
  }

  specs.push(
    {
      categoryId: "mass",
      title: "Mass Beats",
      lang: chipLang,
      queryLang,
      country,
      filterLanguage,
      queries: [`${queryLang} mass songs`],
    },
    {
      categoryId: "love",
      title: "Love Songs",
      lang: chipLang,
      queryLang,
      country,
      filterLanguage,
      queries: [`${queryLang} love songs`],
    },
    {
      categoryId: "melody",
      title: "Melody",
      lang: chipLang,
      queryLang,
      country,
      filterLanguage,
      queries: [`${queryLang} melody songs`],
    }
  );

  return specs;
}

async function fetchHomeMoodSpec(spec, forceRefresh) {
  const lists = await Promise.all(
    spec.queries.map((q) =>
      searchItunes(q, {
        country: spec.country,
        filterLanguage: spec.filterLanguage,
        limit: 50,
        forceRefresh,
        logContext: `Home-${spec.categoryId}-${spec.queryLang}`,
      })
    )
  );
  return interleaveSongs(lists).slice(0, 25);
}

async function renderHomeScreen({ forceRefresh = false } = {}) {
  const token = ++state.homeRenderToken;
  const chipLang = state.selectedLanguage;
  const taste = computeTasteProfile();
  const hasHistory = taste.totalPlays > 0;

  dom.homeRows.innerHTML = "";
  hideError();

  if (!hasHistory) {
    dom.headerSubtitle.textContent = "Pick artists or explore new hits";
    renderPickFavoriteArtistsRow();

    const langsToShow = chipLang === "All" ? STARTER_LANGUAGES : [chipLang];
    const trendingNowSection = createSkeletonRowSection("Trending now", () =>
      openCategorySheet("trending", chipLang)
    );
    const newReleasesSection = createSkeletonRowSection("New releases", () =>
      openCategorySheet("new", chipLang)
    );

    const moodSpecs = buildHomeMoodSpecs(chipLang, "Telugu");
    const moodSections = moodSpecs.map((spec) => ({
      spec,
      section: createSkeletonRowSection(spec.title, () =>
        openCategorySheet(spec.categoryId, spec.lang)
      ),
    }));

    try {
      const [trendingLists, newLists, moodLists] = await Promise.all([
        Promise.all(
          langsToShow.map((lang) =>
            searchItunes(`${lang} latest hits`, {
              country: getCountryForLanguage(lang),
              filterLanguage: lang,
              limit: 25,
              forceRefresh,
              logContext: lang,
            })
          )
        ),
        Promise.all(
          langsToShow.map((lang) =>
            searchItunes(`${lang} new songs 2026`, {
              country: getCountryForLanguage(lang),
              filterLanguage: lang,
              limit: 25,
              forceRefresh,
              logContext: lang,
            })
          )
        ),
        Promise.all(moodSpecs.map((spec) => fetchHomeMoodSpec(spec, forceRefresh))),
      ]);

      if (token !== state.homeRenderToken) return;

      fillAlbumRowSection(trendingNowSection, interleaveSongs(trendingLists).slice(0, 25));
      fillAlbumRowSection(newReleasesSection, interleaveSongs(newLists).slice(0, 25));
      moodSections.forEach(({ section }, idx) => {
        fillAlbumRowSection(section, moodLists[idx] || []);
      });
    } catch (err) {
      if (token !== state.homeRenderToken) return;
      showError(err.title || "Catalog Error", err.message || "Unable to load music rows.");
    }
    return;
  }

  const effectiveLang = chipLang !== "All" ? chipLang : taste.topLanguage;
  dom.headerSubtitle.textContent =
    chipLang === "All" ? `Personalized • Top: ${taste.topLanguage}` : `${chipLang} mix`;

  const jumpBackSongs = getUniqueRecentSongs(25, chipLang);
  if (jumpBackSongs.length > 0) {
    appendAlbumRow("Jump back in", jumpBackSongs, () => switchNav("library"));
  }

  const topArtists = taste.topArtists;
  const madeForYouArtists = [...new Set([...taste.topArtists, ...state.pickedArtists])].slice(0, 3);

  const madeForYouSection = createSkeletonRowSection("Made for you", () =>
    openCategorySheet("trending", effectiveLang)
  );
  const artistSections = topArtists.map((artist) => ({
    artist,
    section: createSkeletonRowSection(`Because you listened to ${artist}`, () =>
      openArtistSheet(artist, chipLang)
    ),
  }));
  const moreLangSection = createSkeletonRowSection(
    chipLang === "All" ? "More across all languages" : `More ${effectiveLang} for you`,
    () => openCategorySheet("trending", chipLang)
  );
  const trendingSection = createSkeletonRowSection("Trending now", () =>
    openCategorySheet("trending", chipLang)
  );
  const newReleasesSection = createSkeletonRowSection("New releases", () =>
    openCategorySheet("new", chipLang)
  );

  const moodSpecs = buildHomeMoodSpecs(chipLang, effectiveLang);
  const moodSections = moodSpecs.map((spec) => ({
    spec,
    section: createSkeletonRowSection(spec.title, () =>
      openCategorySheet(spec.categoryId, spec.lang)
    ),
  }));

  const topArtistsSection = createTopArtistsRowSection(effectiveLang, topArtists, chipLang);

  try {
    const artistPromises = artistSections.map(async ({ artist, section }) => {
      const targetLang = chipLang !== "All" ? chipLang : guessArtistLanguage(artist);
      const songs = await searchItunes(artist, {
        country: getCountryForLanguage(targetLang),
        filterLanguage: chipLang !== "All" ? chipLang : "All",
        limit: 25,
        forceRefresh,
        logContext: targetLang,
      });
      if (token !== state.homeRenderToken) return [];
      fillAlbumRowSection(section, songs.slice(0, 25));
      return songs;
    });

    const moodPromise = Promise.all(moodSpecs.map((spec) => fetchHomeMoodSpec(spec, forceRefresh)));

    if (chipLang !== "All") {
      const [artistResults, langCatalog, moodLists] = await Promise.all([
        Promise.all(artistPromises),
        fetchLanguageCatalog(chipLang, { forceRefresh }),
        moodPromise,
      ]);
      if (token !== state.homeRenderToken) return;

      fillAlbumRowSection(moreLangSection, langCatalog.seedPool.slice(0, 25));
      fillAlbumRowSection(
        trendingSection,
        interleaveSongs([langCatalog.latestHits, langCatalog.seedPool]).slice(0, 25)
      );
      fillAlbumRowSection(
        newReleasesSection,
        interleaveSongs([langCatalog.newReleases, langCatalog.seedPool]).slice(0, 25)
      );
      moodSections.forEach(({ section }, idx) => {
        fillAlbumRowSection(section, moodLists[idx] || []);
      });

      let madeForYouLists = artistResults;
      if (madeForYouLists.length === 0 && madeForYouArtists.length > 0) {
        madeForYouLists = await Promise.all(
          madeForYouArtists.map((artist) =>
            searchItunes(artist, {
              country: getCountryForLanguage(chipLang),
              filterLanguage: chipLang,
              limit: 25,
              forceRefresh,
              logContext: chipLang,
            })
          )
        );
      }
      fillAlbumRowSection(
        madeForYouSection,
        interleaveSongs([...madeForYouLists, langCatalog.allCombined]).slice(0, 25)
      );
      hideError();
      hydrateTopArtistAvatars(topArtistsSection, artistResults);
      return;
    }

    // "All" chip: mix all 4 languages while tagging every track accurately
    const allLangTrendingPromise = Promise.all(
      STARTER_LANGUAGES.map((lang) =>
        searchItunes(`${lang} latest hits`, {
          country: getCountryForLanguage(lang),
          filterLanguage: lang,
          limit: 25,
          forceRefresh,
          logContext: lang,
        })
      )
    );

    const allLangNewPromise = Promise.all(
      STARTER_LANGUAGES.map((lang) =>
        searchItunes(`${lang} new songs 2026`, {
          country: getCountryForLanguage(lang),
          filterLanguage: lang,
          limit: 25,
          forceRefresh,
          logContext: lang,
        })
      )
    );

    const moreTopLangPromise = searchItunes(
      `${taste.topLanguage} latest hits`,
      {
        country: getCountryForLanguage(taste.topLanguage),
        filterLanguage: taste.topLanguage,
        limit: 25,
        forceRefresh,
        logContext: taste.topLanguage,
      }
    );

    const [artistResults, trendingByLang, newByLang, moreTopLangSongs, moodLists] = await Promise.all([
      Promise.all(artistPromises),
      allLangTrendingPromise,
      allLangNewPromise,
      moreTopLangPromise,
      moodPromise,
    ]);

    if (token !== state.homeRenderToken) return;

    const mixedTrending = interleaveSongs(trendingByLang);
    const mixedNew = interleaveSongs(newByLang);

    fillAlbumRowSection(moreLangSection, interleaveSongs([moreTopLangSongs, mixedTrending]).slice(0, 25));
    fillAlbumRowSection(trendingSection, mixedTrending.slice(0, 25));
    fillAlbumRowSection(newReleasesSection, mixedNew.slice(0, 25));
    moodSections.forEach(({ section }, idx) => {
      fillAlbumRowSection(section, moodLists[idx] || []);
    });

    let madeForYouLists = artistResults;
    if (madeForYouLists.length === 0 && madeForYouArtists.length > 0) {
      madeForYouLists = await Promise.all(
        madeForYouArtists.map((artist) => {
          const aLang = guessArtistLanguage(artist);
          return searchItunes(artist, {
            country: getCountryForLanguage(aLang),
            filterLanguage: aLang,
            limit: 25,
            forceRefresh,
            logContext: aLang,
          });
        })
      );
    }
    fillAlbumRowSection(
      madeForYouSection,
      interleaveSongs([...madeForYouLists, mixedTrending]).slice(0, 25)
    );
    hideError();
    hydrateTopArtistAvatars(topArtistsSection, artistResults);
  } catch (err) {
    if (token !== state.homeRenderToken) return;
    showError(err.title || "Catalog Error", err.message || "Could not load home feed.");
  }
}

function interleaveSongs(lists) {
  const seen = new Set();
  const output = [];
  const maxLen = Math.max(0, ...lists.map((l) => l.length));

  for (let i = 0; i < maxLen; i += 1) {
    for (const list of lists) {
      const song = list[i];
      if (!song || seen.has(song.id)) continue;
      seen.add(song.id);
      output.push(song);
    }
  }
  return output;
}

function buildRowSectionHeader(title, onSeeAll) {
  const head = document.createElement("div");
  head.className = "section-head";
  const h2 = document.createElement("h2");
  h2.textContent = title;
  head.appendChild(h2);

  if (typeof onSeeAll === "function") {
    const seeAllBtn = document.createElement("button");
    seeAllBtn.type = "button";
    seeAllBtn.className = "see-all-btn";
    seeAllBtn.textContent = "See all";
    seeAllBtn.addEventListener("click", onSeeAll);
    head.appendChild(seeAllBtn);
  }
  return head;
}

function createTrackSkeletonsMarkup(count = 6) {
  return Array.from({ length: count })
    .map(
      () =>
        `<div class="track-row skeleton track-skeleton-row" style="height:68px"><img class="skeleton-mini-logo" src="assets/ssai-logo-symbol.png" alt="" aria-hidden="true" /></div>`
    )
    .join("");
}

function createSkeletonRowSection(title, onSeeAll) {
  const section = document.createElement("section");
  section.className = "row-section";

  const head = buildRowSectionHeader(title, onSeeAll);

  const row = document.createElement("div");
  row.className = "horiz-row";
  row.innerHTML = Array.from({ length: 4 })
    .map(
      () =>
        `<div class="skeleton-card skeleton"><img class="skeleton-mini-logo" src="assets/ssai-logo-symbol.png" alt="" aria-hidden="true" /></div>`
    )
    .join("");

  section.append(head, row);
  dom.homeRows.appendChild(section);
  return section;
}

function appendAlbumRow(title, songs, onSeeAll) {
  const section = document.createElement("section");
  section.className = "row-section";
  const head = buildRowSectionHeader(title, onSeeAll);

  const row = document.createElement("div");
  row.className = "horiz-row";
  section.append(head, row);
  dom.homeRows.appendChild(section);
  fillAlbumRowSection(section, (songs || []).slice(0, 25));
}

/**
 * Cover priority: iTunes (600x600) -> Deezer cover_xl (1000x1000) -> cover_big -> artwork -> YouTube thumbnail.
 */
function getSongCoverChain(song) {
  if (!song) return [];
  const rawGeneric =
    song.isYouTubeDirect && song.showYtBadge !== false ? "" : song.artwork;
  const urls = [
    song.itunesArtwork,
    song.deezerArtwork,
    song.coverBig,
    rawGeneric,
    song.youtubeThumb,
    song.artwork,
    song.youtubeVideoId
      ? `https://i.ytimg.com/vi/${song.youtubeVideoId}/hqdefault.jpg`
      : "",
  ];
  return [...new Set(urls.map((u) => (u || "").trim()).filter(Boolean))];
}

function getPrimaryCoverUrl(song) {
  return getSongCoverChain(song)[0] || "";
}

function createFallbackArtTile(useBrandLogo = false) {
  const tile = document.createElement("span");
  tile.className = "art-fallback-tile";
  tile.setAttribute("aria-hidden", "true");
  if (useBrandLogo) {
    tile.innerHTML = `<img class="fallback-brand-logo" src="assets/ssai-logo-symbol.png" alt="" />`;
  } else {
    tile.innerHTML = `
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6Z" />
      </svg>
    `;
  }
  return tile;
}

/**
 * Attaches lazy cover loading with gradient skeleton, cascading fallbacks on error,
 * and a gradient fallback tile (SSAI logo on Now Playing, music note elsewhere) if all cover URLs fail.
 */
function bindCoverElement(imgEl, wrapEl, song) {
  if (!imgEl || !wrapEl) return;
  const token = String((Number(imgEl.dataset.artToken || 0) || 0) + 1);
  imgEl.dataset.artToken = token;

  wrapEl.querySelectorAll(".art-fallback-tile").forEach((el) => el.remove());
  wrapEl.classList.remove("is-art-fallback");
  wrapEl.classList.add("art-loading");

  const sources = getSongCoverChain(song);
  const useBrandLogo = wrapEl === dom.npCoverStage;
  let idx = 0;

  const showFallback = () => {
    if (imgEl.dataset.artToken !== token) return;
    wrapEl.classList.remove("art-loading");
    wrapEl.classList.add("is-art-fallback");
    if (!wrapEl.querySelector(".art-fallback-tile")) {
      wrapEl.appendChild(createFallbackArtTile(useBrandLogo));
    }
    imgEl.removeAttribute("src");
  };

  if (sources.length === 0) {
    showFallback();
    return;
  }

  imgEl.alt = song?.title || "";
  imgEl.loading = "lazy";

  imgEl.onload = () => {
    if (imgEl.dataset.artToken !== token) return;
    wrapEl.classList.remove("art-loading", "is-art-fallback");
  };

  imgEl.onerror = () => {
    if (imgEl.dataset.artToken !== token) return;
    idx += 1;
    if (idx < sources.length) {
      imgEl.src = sources[idx];
    } else {
      showFallback();
    }
  };

  imgEl.src = sources[0];
  if (imgEl.complete && imgEl.naturalWidth > 0) {
    wrapEl.classList.remove("art-loading", "is-art-fallback");
  }
}

function fillAlbumRowSection(section, songs) {
  const row = section.querySelector(".horiz-row");
  if (!row) return;
  row.innerHTML = "";

  const displaySongs = (songs || []).slice(0, 25);
  if (displaySongs.length === 0) {
    section.hidden = true;
    return;
  }

  section.hidden = false;
  const fragment = document.createDocumentFragment();

  displaySongs.forEach((song, index) => {
    const card = document.createElement("article");
    card.className = "album-card";
    card.dataset.songId = song.id;
    if (state.currentSong?.id === song.id) {
      card.classList.add("is-playing");
    }

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "album-card-trigger";
    trigger.addEventListener("click", () => playFromList(displaySongs, index));

    const artWrap = document.createElement("div");
    artWrap.className = "square-art-wrap";

    const img = document.createElement("img");
    artWrap.appendChild(img);
    bindCoverElement(img, artWrap, song);

    if (state.currentSong?.id === song.id) {
      const badge = document.createElement("span");
      badge.className = "playing-pill";
      badge.textContent = "Playing";
      artWrap.appendChild(badge);
    }

    const titleEl = document.createElement("h3");
    titleEl.className = "card-title";
    titleEl.textContent = song.title;

    trigger.append(artWrap, titleEl);

    const artistBtn = document.createElement("button");
    artistBtn.type = "button";
    artistBtn.className = "card-artist-btn";
    artistBtn.textContent = song.artist;
    artistBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      openArtistPage({
        name: cleanArtistForLyrics(song.artist) || song.artist,
        artistId: song.artistId || "",
        language: song.language,
      });
    });

    const favBtn = createCardFavButton(song);

    card.append(trigger, artistBtn, favBtn);
    fragment.appendChild(card);
  });

  row.appendChild(fragment);
}

function renderPickFavoriteArtistsRow() {
  const section = document.createElement("section");
  section.className = "row-section";

  const head = document.createElement("div");
  head.className = "section-head";
  const h2 = document.createElement("h2");
  h2.textContent = "Pick your favorite artists";
  const pill = document.createElement("span");
  pill.className = "soft-pill";
  pill.textContent = `${state.pickedArtists.length} picked`;
  head.append(h2, pill);

  const row = document.createElement("div");
  row.className = "horiz-row";

  CURATED_ARTISTS.forEach((artist) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "round-artist-card";
    const picked = state.pickedArtists.includes(artist);
    btn.classList.toggle("is-picked", picked);

    const avatar = document.createElement("div");
    avatar.className = "round-avatar";
    avatar.textContent = getInitials(artist);

    if (picked) {
      const check = document.createElement("span");
      check.className = "picked-check";
      check.textContent = "✓";
      avatar.appendChild(check);
    }

    const label = document.createElement("span");
    label.className = "round-artist-name";
    label.textContent = artist;

    btn.append(avatar, label);
    btn.addEventListener("click", () => {
      togglePickedArtist(artist);
      const isNowPicked = state.pickedArtists.includes(artist);
      btn.classList.toggle("is-picked", isNowPicked);
      const existingCheck = avatar.querySelector(".picked-check");
      if (isNowPicked && !existingCheck) {
        const check = document.createElement("span");
        check.className = "picked-check";
        check.textContent = "✓";
        avatar.appendChild(check);
      } else if (!isNowPicked && existingCheck) {
        existingCheck.remove();
      }
      pill.textContent = `${state.pickedArtists.length} picked`;
    });

    row.appendChild(btn);
  });

  section.append(head, row);
  dom.homeRows.appendChild(section);
}

function togglePickedArtist(artist) {
  if (state.pickedArtists.includes(artist)) {
    state.pickedArtists = state.pickedArtists.filter((a) => a !== artist);
  } else {
    state.pickedArtists = [...state.pickedArtists, artist];
  }
  saveJson(PICKED_ARTISTS_KEY, state.pickedArtists);
}

function createTopArtistsRowSection(effectiveLang, topArtists, chipLang) {
  const section = document.createElement("section");
  section.className = "row-section";

  const head = document.createElement("div");
  head.className = "section-head";
  const h2 = document.createElement("h2");
  h2.textContent = "Top artists";
  head.appendChild(h2);

  const row = document.createElement("div");
  row.className = "horiz-row";

  const langPool =
    chipLang && chipLang !== "All"
      ? SEED_ARTISTS_BY_LANG[chipLang] || CURATED_ARTISTS
      : [...topArtists, ...state.pickedArtists, ...CURATED_ARTISTS];

  const merged = [...new Set(langPool)].slice(0, 12);
  merged.forEach((artist) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "round-artist-card";
    card.dataset.artistName = artist;

    const avatar = document.createElement("div");
    avatar.className = "round-avatar";
    avatar.textContent = getInitials(artist);

    const nameEl = document.createElement("span");
    nameEl.className = "round-artist-name";
    nameEl.textContent = artist;

    card.append(avatar, nameEl);
    card.addEventListener("click", () =>
      openArtistSheet(artist, chipLang !== "All" ? chipLang : guessArtistLanguage(artist))
    );
    row.appendChild(card);
  });

  section.append(head, row);
  dom.homeRows.appendChild(section);
  return section;
}

function hydrateTopArtistAvatars(section, artistSongLists) {
  const cards = section.querySelectorAll(".round-artist-card");
  cards.forEach((card) => {
    const artist = card.dataset.artistName;
    const matchFromHistory = state.history.find((h) =>
      h.artist.toLowerCase().includes(artist.toLowerCase())
    );
    let artUrl = matchFromHistory?.artwork || "";

    if (!artUrl) {
      for (const list of artistSongLists) {
        const hit = list.find((s) => s.artist.toLowerCase().includes(artist.toLowerCase()));
        if (hit?.artwork) {
          artUrl = hit.artwork;
          break;
        }
      }
    }

    if (artUrl) {
      const avatar = card.querySelector(".round-avatar");
      if (avatar && !avatar.querySelector("img")) {
        const img = document.createElement("img");
        img.src = artUrl;
        img.alt = artist;
        img.loading = "lazy";
        avatar.appendChild(img);
      }
    }
  });
}

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

/* ---------- Shared 6h Lookup Cache & Artist / Album Pages ---------- */

function getCachedLookup(cacheKey) {
  try {
    const raw = localStorage.getItem(`${LOOKUP_CACHE_PREFIX}${cacheKey}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.cachedAt !== "number") {
      localStorage.removeItem(`${LOOKUP_CACHE_PREFIX}${cacheKey}`);
      return null;
    }
    if (Date.now() - parsed.cachedAt >= LOOKUP_CACHE_TTL_MS) {
      localStorage.removeItem(`${LOOKUP_CACHE_PREFIX}${cacheKey}`);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function setCachedLookup(cacheKey, data) {
  try {
    localStorage.setItem(
      `${LOOKUP_CACHE_PREFIX}${cacheKey}`,
      JSON.stringify({ cachedAt: Date.now(), data })
    );
  } catch {
    // Ignore storage quota errors
  }
}

async function lookupItunesCached(paramsObj) {
  const params = new URLSearchParams(paramsObj);
  const cacheKey = `it_lookup:${params.toString()}`;
  const cached = getCachedLookup(cacheKey);
  if (cached) return cached;

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new Error("You are offline. Connect to load catalog details.");
  }

  await waitForItunesSlot();
  const res = await fetch(`${ITUNES_LOOKUP_URL}?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`iTunes lookup returned status ${res.status}`);
  }
  const json = await res.json().catch(() => ({ results: [] }));
  const results = Array.isArray(json.results) ? json.results : [];
  setCachedLookup(cacheKey, results);
  return results;
}

async function searchItunesEntityCached(term, country, entity, limit = 15) {
  const cleanTerm = (term || "").trim();
  if (!cleanTerm) return [];
  const params = new URLSearchParams({
    term: cleanTerm,
    country,
    media: "music",
    entity,
    limit: String(limit),
  });
  const cacheKey = `it_ent:${params.toString()}`;
  const cached = getCachedLookup(cacheKey);
  if (cached) return cached;

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return [];
  }

  await waitForItunesSlot();
  const res = await fetch(`${ITUNES_API_URL}?${params.toString()}`);
  if (!res.ok) return [];
  const json = await res.json().catch(() => ({ results: [] }));
  const results = Array.isArray(json.results) ? json.results : [];
  setCachedLookup(cacheKey, results);
  return results;
}

async function deezerJsonpCached(pathAndQuery) {
  const cacheKey = `dz:${pathAndQuery}`;
  const cached = getCachedLookup(cacheKey);
  if (cached) return cached;

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new Error("Offline");
  }

  await waitForDeezerSlot();
  const data = await jsonp(`${DEEZER_BASE_URL}${pathAndQuery}`, 6000);
  if (data && data.error) {
    throw new Error(data.error.message || "Deezer lookup error");
  }
  setCachedLookup(cacheKey, data);
  return data;
}

function mapItunesRawTrack(item, defaultLang = "Telugu") {
  const artSmall = item.artworkUrl100 || "";
  const artwork = artSmall ? artSmall.replace("100x100", "600x600") : "";
  return {
    id: String(item.trackId),
    artistId: item.artistId ? String(item.artistId) : "",
    collectionId: item.collectionId ? String(item.collectionId) : "",
    trackNumber: Number(item.trackNumber) || 0,
    title: item.trackName || "Untitled",
    artist: item.artistName || "Unknown Artist",
    album: item.collectionName || "",
    artwork,
    itunesArtwork: artwork,
    deezerArtwork: "",
    coverBig: "",
    youtubeThumb: "",
    artworkResolution: artwork ? 600 : 0,
    previewUrl: item.previewUrl || "",
    durationMs: Number(item.trackTimeMillis) || 0,
    language: defaultLang,
    source: "itunes",
  };
}

function mapDeezerRawTrack(track, fallbackAlbum = null) {
  const coverXl = track.album?.cover_xl || fallbackAlbum?.deezerArtwork || "";
  const coverBig = track.album?.cover_big || fallbackAlbum?.coverBig || "";
  const itunesArt = fallbackAlbum?.itunesArtwork || "";
  const artwork = itunesArt || coverXl || coverBig || fallbackAlbum?.artwork || "";

  return {
    id: `dz_${track.id}`,
    artistId: "",
    collectionId: fallbackAlbum?.collectionId || "",
    trackNumber: Number(track.track_position) || 0,
    title: track.title || "Untitled",
    artist: track.artist?.name || fallbackAlbum?.artist || "Unknown Artist",
    album: track.album?.title || fallbackAlbum?.title || "",
    artwork,
    itunesArtwork: itunesArt,
    deezerArtwork: coverXl,
    coverBig,
    youtubeThumb: "",
    artworkResolution: itunesArt ? 600 : coverXl ? 1000 : coverBig ? 500 : 0,
    previewUrl: track.preview || "",
    durationMs: (Number(track.duration) || 0) * 1000,
    language: "Telugu",
    source: "deezer",
  };
}

function normalizeAlbumEntry(raw, source) {
  if (source === "itunes") {
    const artSmall = raw.artworkUrl100 || "";
    const artwork = artSmall ? artSmall.replace("100x100", "600x600") : "";
    return {
      id: `col_${raw.collectionId}`,
      collectionId: raw.collectionId ? String(raw.collectionId) : "",
      deezerAlbumId: "",
      title: raw.collectionName || "Album",
      artist: raw.artistName || "Artist",
      artistId: raw.artistId ? String(raw.artistId) : "",
      artwork,
      itunesArtwork: artwork,
      deezerArtwork: "",
      coverBig: "",
      artworkResolution: artwork ? 600 : 0,
      releaseDate: raw.releaseDate || "",
      year: raw.releaseDate ? String(raw.releaseDate).slice(0, 4) : "",
      trackCount: Number(raw.trackCount) || 0,
    };
  }
  const coverXl = raw.cover_xl || "";
  const coverBig = raw.cover_big || raw.cover_medium || "";
  return {
    id: `dz_alb_${raw.id}`,
    collectionId: "",
    deezerAlbumId: raw.id ? String(raw.id) : "",
    title: raw.title || "Album",
    artist: raw.artist?.name || "Artist",
    artistId: "",
    artwork: coverXl || coverBig,
    itunesArtwork: "",
    deezerArtwork: coverXl,
    coverBig,
    artworkResolution: coverXl ? 1000 : coverBig ? 500 : 0,
    releaseDate: raw.release_date || "",
    year: raw.release_date ? String(raw.release_date).slice(0, 4) : "",
    trackCount: Number(raw.nb_tracks) || 0,
  };
}

function dedupeAndSortAlbums(albums) {
  const byName = new Map();
  for (const alb of albums) {
    const key = normalizeSearchText(alb.title);
    if (!key) continue;
    const prev = byName.get(key);
    if (!prev || alb.trackCount > prev.trackCount || alb.artworkResolution > prev.artworkResolution) {
      byName.set(key, {
        ...prev,
        ...alb,
        itunesArtwork: prev?.itunesArtwork || alb.itunesArtwork || "",
        deezerArtwork: prev?.deezerArtwork || alb.deezerArtwork || "",
      });
    }
  }
  return [...byName.values()].sort((a, b) => {
    const ta = a.releaseDate ? Date.parse(a.releaseDate) || 0 : 0;
    const tb = b.releaseDate ? Date.parse(b.releaseDate) || 0 : 0;
    return tb - ta;
  });
}

function isArtistFollowed(artistObj) {
  if (!artistObj) return false;
  const targetName = normalizeSearchText(artistObj.name);
  return state.followedArtists.some(
    (a) =>
      (artistObj.artistId && a.artistId === artistObj.artistId) ||
      (artistObj.deezerArtistId && a.deezerArtistId === artistObj.deezerArtistId) ||
      normalizeSearchText(a.name) === targetName
  );
}

function toggleFollowArtist(artistObj) {
  if (!artistObj?.name) return;
  const targetName = normalizeSearchText(artistObj.name);
  if (isArtistFollowed(artistObj)) {
    state.followedArtists = state.followedArtists.filter(
      (a) =>
        !(
          (artistObj.artistId && a.artistId === artistObj.artistId) ||
          (artistObj.deezerArtistId && a.deezerArtistId === artistObj.deezerArtistId) ||
          normalizeSearchText(a.name) === targetName
        )
    );
    showToast(`Unfollowed ${artistObj.name}`);
  } else {
    state.followedArtists = [
      {
        id: artistObj.artistId || artistObj.deezerArtistId || `art_${targetName}`,
        name: artistObj.name,
        artistId: artistObj.artistId || "",
        deezerArtistId: artistObj.deezerArtistId || "",
        image: artistObj.image || "",
        followedAt: Date.now(),
      },
      ...state.followedArtists,
    ];
    showToast(`Following ${artistObj.name}`);
  }
  saveJson(FOLLOWED_ARTISTS_KEY, state.followedArtists);
  updateArtistFollowButton();
  updateLibraryUI();
}

function updateArtistFollowButton() {
  const followed = isArtistFollowed(state.artistPageState.artist);
  dom.artistFollowBtn.textContent = followed ? "Following" : "Follow";
  dom.artistFollowBtn.classList.toggle("is-active", followed);
  dom.artistFollowBtn.setAttribute("aria-pressed", String(followed));
}

function isAlbumSaved(albumObj) {
  if (!albumObj) return false;
  return state.savedAlbums.some(
    (a) =>
      (albumObj.collectionId && a.collectionId === albumObj.collectionId) ||
      (albumObj.deezerAlbumId && a.deezerAlbumId === albumObj.deezerAlbumId) ||
      (normalizeSearchText(a.title) === normalizeSearchText(albumObj.title) &&
        normalizeSearchText(a.artist) === normalizeSearchText(albumObj.artist))
  );
}

function toggleSaveAlbum(albumObj) {
  if (!albumObj?.title) return;
  if (isAlbumSaved(albumObj)) {
    state.savedAlbums = state.savedAlbums.filter(
      (a) =>
        !(
          (albumObj.collectionId && a.collectionId === albumObj.collectionId) ||
          (albumObj.deezerAlbumId && a.deezerAlbumId === albumObj.deezerAlbumId) ||
          (normalizeSearchText(a.title) === normalizeSearchText(albumObj.title) &&
            normalizeSearchText(a.artist) === normalizeSearchText(albumObj.artist))
        )
    );
    showToast("Removed album from Library");
  } else {
    state.savedAlbums = [{ ...albumObj, savedAt: Date.now() }, ...state.savedAlbums];
    showToast("Album saved to Library");
  }
  saveJson(SAVED_ALBUMS_KEY, state.savedAlbums);
  updateAlbumSaveButton();
  updateLibraryUI();
}

function updateAlbumSaveButton() {
  const saved = isAlbumSaved(state.albumPageState.album);
  dom.albumSaveBtn.textContent = saved ? "Saved" : "Save album";
  dom.albumSaveBtn.classList.toggle("is-active", saved);
  dom.albumSaveBtn.setAttribute("aria-pressed", String(saved));
}

function setArtistHeroPhoto(imageUrl, artistName) {
  dom.artistHeroMedia.querySelectorAll(".artist-initial-fallback").forEach((el) => el.remove());

  const showInitialFallback = () => {
    dom.artistHeroImg.hidden = true;
    const div = document.createElement("div");
    div.className = "artist-initial-fallback";
    div.textContent = getInitials(artistName || "A");
    dom.artistHeroMedia.insertBefore(div, dom.artistHeroMedia.firstChild);
  };

  if (!imageUrl) {
    showInitialFallback();
    return;
  }

  dom.artistHeroImg.hidden = false;
  dom.artistHeroImg.alt = artistName;
  dom.artistHeroImg.onerror = showInitialFallback;
  dom.artistHeroImg.onload = () => {
    dom.artistHeroMedia.querySelectorAll(".artist-initial-fallback").forEach((el) => el.remove());
  };
  dom.artistHeroImg.src = imageUrl;
}

function renderAlbumCardsRow(container, albums) {
  container.innerHTML = "";
  const fragment = document.createDocumentFragment();

  albums.forEach((album) => {
    const card = document.createElement("article");
    card.className = "album-card";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "album-card-trigger";
    trigger.addEventListener("click", () => openAlbumPage(album));

    const artWrap = document.createElement("div");
    artWrap.className = "square-art-wrap";

    const img = document.createElement("img");
    artWrap.appendChild(img);
    bindCoverElement(img, artWrap, album);

    const titleEl = document.createElement("h3");
    titleEl.className = "card-title";
    titleEl.textContent = album.title;

    const metaEl = document.createElement("p");
    metaEl.className = "card-artist";
    const metaParts = [album.year, album.trackCount ? `${album.trackCount} tracks` : ""].filter(Boolean);
    metaEl.textContent = metaParts.join(" • ") || album.artist;

    trigger.append(artWrap, titleEl, metaEl);
    card.appendChild(trigger);
    fragment.appendChild(card);
  });

  container.appendChild(fragment);
}

function renderRelatedArtistsRow(container, artists) {
  container.innerHTML = "";
  const fragment = document.createDocumentFragment();

  artists.forEach((rel) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "round-artist-card";

    const avatar = document.createElement("div");
    avatar.className = "round-avatar";
    avatar.textContent = getInitials(rel.name);

    const photo = rel.image || rel.picture_xl || rel.picture_big || rel.picture_medium || "";
    if (photo) {
      const img = document.createElement("img");
      img.alt = rel.name;
      img.loading = "lazy";
      img.onerror = () => img.remove();
      img.src = photo;
      avatar.appendChild(img);
    }

    const label = document.createElement("span");
    label.className = "round-artist-name";
    label.textContent = rel.name;

    btn.append(avatar, label);
    btn.addEventListener("click", () =>
      openArtistPage({
        name: rel.name,
        deezerArtistId: rel.deezerArtistId || (rel.id ? String(rel.id) : ""),
        artistId: rel.artistId || "",
        image: photo,
      })
    );
    fragment.appendChild(btn);
  });

  container.appendChild(fragment);
}

function openArtistSheet(artistName, languageTag) {
  return openArtistPage({ name: artistName, language: languageTag });
}

async function openArtistPage(params, { fromRestore = false } = {}) {
  const artistName = (params?.name || "Artist").trim();
  let artistId = params?.artistId ? String(params.artistId) : "";
  let deezerArtistId = params?.deezerArtistId ? String(params.deezerArtistId) : "";
  const initialImage = params?.image || "";
  const token = ++state.artistPageState.token;

  state.artistPageState.artist = {
    name: artistName,
    artistId,
    deezerArtistId,
    image: initialImage,
  };
  state.artistPageState.popular = [];
  state.artistPageState.albums = [];
  state.artistPageState.singles = [];
  state.artistPageState.related = [];

  if (!fromRestore) {
    pushScreenToStack({ type: "artist", params: { ...params, name: artistName } });
  } else {
    syncOverlayVisibility();
  }

  dom.artistSheetName.textContent = artistName;
  dom.artistSheetSub.textContent = "Loading top songs & albums...";
  dom.artistErrorCard.hidden = true;
  dom.artistAlbumsSection.hidden = true;
  dom.artistSinglesSection.hidden = true;
  dom.artistRelatedSection.hidden = true;
  setArtistHeroPhoto(initialImage, artistName);
  updateArtistFollowButton();

  dom.artistSongsList.innerHTML = createTrackSkeletonsMarkup(5);

  try {
    const langHint = ALLOWED_LANGUAGES.has(params?.language)
      ? params.language
      : guessArtistLanguage(artistName);
    const country = getCountryForLanguage(langHint);

    // Resolve Deezer artist photo + ID and iTunes artistId in parallel
    const [dzSearchRes, itArtistIn, itArtistUs] = await Promise.all([
      deezerJsonpCached(`/search/artist?q=${encodeURIComponent(artistName)}`).catch(() => null),
      artistId ? Promise.resolve([]) : searchItunesEntityCached(artistName, country, "musicArtist", 5),
      artistId || country === "US"
        ? Promise.resolve([])
        : searchItunesEntityCached(artistName, "US", "musicArtist", 5),
    ]);

    if (token !== state.artistPageState.token) return;

    const dzList = Array.isArray(dzSearchRes?.data) ? dzSearchRes.data : [];
    const normTarget = normalizeSearchText(artistName);
    const dzMatch =
      dzList.find((a) => normalizeSearchText(a.name) === normTarget) || dzList[0] || null;

    if (!deezerArtistId && dzMatch?.id) {
      deezerArtistId = String(dzMatch.id);
    }
    const heroPhoto =
      dzMatch?.picture_xl || dzMatch?.picture_big || dzMatch?.picture_medium || initialImage || "";
    setArtistHeroPhoto(heroPhoto, artistName);

    if (!artistId) {
      const itCandidates = [...itArtistIn, ...itArtistUs];
      const itMatch =
        itCandidates.find((a) => normalizeSearchText(a.artistName) === normTarget) ||
        itCandidates[0] ||
        null;
      if (itMatch?.artistId) {
        artistId = String(itMatch.artistId);
      }
    }

    state.artistPageState.artist = {
      name: artistName,
      artistId,
      deezerArtistId,
      image: heroPhoto,
    };
    updateArtistFollowButton();

    // Fetch Popular songs, Albums, and Related artists in parallel
    const [itSongsRes, itAlbumsRes, dzTopRes, dzAlbumsRes, dzRelatedRes] = await Promise.all([
      artistId ? lookupItunesCached({ id: artistId, entity: "song", limit: 25 }).catch(() => []) : Promise.resolve([]),
      artistId ? lookupItunesCached({ id: artistId, entity: "album", limit: 50 }).catch(() => []) : Promise.resolve([]),
      deezerArtistId ? deezerJsonpCached(`/artist/${deezerArtistId}/top?limit=10`).catch(() => null) : Promise.resolve(null),
      deezerArtistId ? deezerJsonpCached(`/artist/${deezerArtistId}/albums?limit=50`).catch(() => null) : Promise.resolve(null),
      deezerArtistId ? deezerJsonpCached(`/artist/${deezerArtistId}/related`).catch(() => null) : Promise.resolve(null),
    ]);

    if (token !== state.artistPageState.token) return;

    let popularSongs = itSongsRes
      .filter((r) => r.wrapperType === "track" && r.trackId)
      .map((r) => mapItunesRawTrack(r, langHint));

    // Remove duplicate popular track titles cleanly and slice top 10
    popularSongs = mergeSearchTracks(popularSongs).slice(0, 10);

    if (popularSongs.length === 0 && Array.isArray(dzTopRes?.data)) {
      popularSongs = dzTopRes.data.slice(0, 10).map((t) => mapDeezerRawTrack(t));
    }

    const itAlbums = itAlbumsRes
      .filter((r) => r.wrapperType === "collection" && r.collectionId)
      .map((r) => normalizeAlbumEntry(r, "itunes"));
    const dzAlbums = Array.isArray(dzAlbumsRes?.data)
      ? dzAlbumsRes.data.map((a) => normalizeAlbumEntry(a, "deezer"))
      : [];

    const allDiscography = dedupeAndSortAlbums(itAlbums.length > 0 ? itAlbums : dzAlbums);
    const singlesAndEps = allDiscography.filter((a) => a.trackCount >= 1 && a.trackCount <= 6);
    const studioAlbums = allDiscography.filter((a) => a.trackCount > 6 || a.trackCount === 0);

    const relatedArtists = Array.isArray(dzRelatedRes?.data)
      ? dzRelatedRes.data.slice(0, 12).map((a) => ({
          id: String(a.id),
          deezerArtistId: String(a.id),
          name: a.name,
          image: a.picture_xl || a.picture_big || a.picture_medium || "",
        }))
      : [];

    state.artistPageState.popular = popularSongs;
    state.artistPageState.albums = studioAlbums;
    state.artistPageState.singles = singlesAndEps;
    state.artistPageState.related = relatedArtists;

    dom.artistSheetSub.textContent = `${popularSongs.length} popular • ${allDiscography.length} releases`;
    renderTrackList(dom.artistSongsList, popularSongs);

    dom.artistAlbumsSection.hidden = studioAlbums.length === 0;
    if (studioAlbums.length > 0) {
      renderAlbumCardsRow(dom.artistAlbumsRow, studioAlbums);
    }

    dom.artistSinglesSection.hidden = singlesAndEps.length === 0;
    if (singlesAndEps.length > 0) {
      renderAlbumCardsRow(dom.artistSinglesRow, singlesAndEps);
    }

    dom.artistRelatedSection.hidden = relatedArtists.length === 0;
    if (relatedArtists.length > 0) {
      renderRelatedArtistsRow(dom.artistRelatedRow, relatedArtists);
    }

    if (popularSongs.length === 0 && allDiscography.length === 0) {
      dom.artistErrorCard.hidden = false;
      dom.artistErrorCard.textContent = `Could not find tracks or albums for "${artistName}".`;
    }
  } catch (err) {
    if (token !== state.artistPageState.token) return;
    dom.artistSongsList.innerHTML = "";
    dom.artistSheetSub.textContent = "Unable to load artist";
    dom.artistErrorCard.hidden = false;
    dom.artistErrorCard.textContent = err?.message || "Failed to load artist details.";
  }
}

function closeArtistSheet() {
  if (!dom.artistSheet.hidden) {
    navigateBack();
  }
}

async function openAlbumPage(params, { fromRestore = false } = {}) {
  const albumTitle = (params?.title || "Album").trim();
  const artistName = (params?.artist || "Artist").trim();
  let collectionId = params?.collectionId ? String(params.collectionId) : "";
  let deezerAlbumId = params?.deezerAlbumId ? String(params.deezerAlbumId) : "";
  const token = ++state.albumPageState.token;

  const baseAlbum = {
    id: collectionId ? `col_${collectionId}` : deezerAlbumId ? `dz_alb_${deezerAlbumId}` : `alb_${normalizeSearchText(albumTitle)}`,
    collectionId,
    deezerAlbumId,
    title: albumTitle,
    artist: artistName,
    artistId: params?.artistId ? String(params.artistId) : "",
    artwork: params?.artwork || "",
    itunesArtwork: params?.itunesArtwork || "",
    deezerArtwork: params?.deezerArtwork || "",
    coverBig: params?.coverBig || "",
    year: params?.year || "",
    trackCount: Number(params?.trackCount) || 0,
  };

  state.albumPageState.album = baseAlbum;
  state.albumPageState.tracks = [];

  if (!fromRestore) {
    pushScreenToStack({ type: "album", params: { ...baseAlbum } });
  } else {
    syncOverlayVisibility();
  }

  dom.albumPageTitle.textContent = baseAlbum.title;
  dom.albumArtistBtn.textContent = baseAlbum.artist;
  dom.albumPageMeta.textContent = "Loading album tracks...";
  dom.albumErrorCard.hidden = true;
  bindCoverElement(dom.albumCoverImg, dom.albumCoverWrap, baseAlbum);
  updateAlbumSaveButton();

  dom.albumTracksList.innerHTML = createTrackSkeletonsMarkup(6);

  try {
    if (!collectionId && !deezerAlbumId) {
      const searchQ = `${albumTitle} ${artistName}`.trim();
      const [itAlbIn, itAlbUs, dzAlbRes] = await Promise.all([
        searchItunesEntityCached(searchQ, "IN", "album", 5),
        searchItunesEntityCached(searchQ, "US", "album", 5),
        deezerJsonpCached(`/search/album?q=${encodeURIComponent(searchQ)}&limit=5`).catch(() => null),
      ]);
      if (token !== state.albumPageState.token) return;

      const normAlb = normalizeSearchText(albumTitle);
      const itHits = [...itAlbIn, ...itAlbUs];
      const itBest = itHits.find((a) => normalizeSearchText(a.collectionName) === normAlb) || itHits[0];
      if (itBest?.collectionId) {
        collectionId = String(itBest.collectionId);
      }
      const dzHits = Array.isArray(dzAlbRes?.data) ? dzAlbRes.data : [];
      const dzBest = dzHits.find((a) => normalizeSearchText(a.title) === normAlb) || dzHits[0];
      if (dzBest?.id) {
        deezerAlbumId = String(dzBest.id);
      }
    }

    let tracks = [];
    let resolvedMeta = { ...baseAlbum, collectionId, deezerAlbumId };

    if (collectionId) {
      const results = await lookupItunesCached({ id: collectionId, entity: "song" }).catch(() => []);
      if (token !== state.albumPageState.token) return;

      if (results.length > 0) {
        const albumHeader = results[0]?.wrapperType === "collection" ? results[0] : results.find((r) => r.wrapperType === "collection");
        if (albumHeader) {
          const itArt = (albumHeader.artworkUrl100 || "").replace("100x100", "600x600");
          resolvedMeta = {
            ...resolvedMeta,
            id: `col_${collectionId}`,
            collectionId,
            title: albumHeader.collectionName || resolvedMeta.title,
            artist: albumHeader.artistName || resolvedMeta.artist,
            artistId: albumHeader.artistId ? String(albumHeader.artistId) : resolvedMeta.artistId,
            itunesArtwork: itArt || resolvedMeta.itunesArtwork,
            artwork: itArt || resolvedMeta.artwork,
            year: albumHeader.releaseDate ? String(albumHeader.releaseDate).slice(0, 4) : resolvedMeta.year,
            trackCount: Number(albumHeader.trackCount) || resolvedMeta.trackCount,
          };
        }

        // Skip the first result (the album itself) and keep tracks
        tracks = results
          .slice(1)
          .filter((r) => r.wrapperType === "track" && r.trackId)
          .sort((a, b) => (Number(a.trackNumber) || 0) - (Number(b.trackNumber) || 0))
          .map((r) => mapItunesRawTrack(r));
      }
    }

    if (tracks.length === 0 && deezerAlbumId) {
      const [dzAlbumObj, dzTracksRes] = await Promise.all([
        deezerJsonpCached(`/album/${deezerAlbumId}`).catch(() => null),
        deezerJsonpCached(`/album/${deezerAlbumId}/tracks`).catch(() => null),
      ]);
      if (token !== state.albumPageState.token) return;

      if (dzAlbumObj) {
        const coverXl = dzAlbumObj.cover_xl || "";
        const coverBig = dzAlbumObj.cover_big || "";
        resolvedMeta = {
          ...resolvedMeta,
          id: `dz_alb_${deezerAlbumId}`,
          deezerAlbumId,
          title: dzAlbumObj.title || resolvedMeta.title,
          artist: dzAlbumObj.artist?.name || resolvedMeta.artist,
          deezerArtwork: coverXl || resolvedMeta.deezerArtwork,
          coverBig: coverBig || resolvedMeta.coverBig,
          artwork: resolvedMeta.itunesArtwork || coverXl || coverBig || resolvedMeta.artwork,
          year: dzAlbumObj.release_date ? String(dzAlbumObj.release_date).slice(0, 4) : resolvedMeta.year,
          trackCount: Number(dzAlbumObj.nb_tracks) || resolvedMeta.trackCount,
        };
      }

      const rawDzTracks = Array.isArray(dzTracksRes?.data)
        ? dzTracksRes.data
        : Array.isArray(dzAlbumObj?.tracks?.data)
          ? dzAlbumObj.tracks.data
          : [];
      tracks = rawDzTracks.map((t) => mapDeezerRawTrack(t, resolvedMeta));
    }

    resolvedMeta.trackCount = tracks.length || resolvedMeta.trackCount;
    state.albumPageState.album = resolvedMeta;
    state.albumPageState.tracks = tracks;

    dom.albumPageTitle.textContent = resolvedMeta.title;
    dom.albumArtistBtn.textContent = resolvedMeta.artist;
    const metaParts = [
      resolvedMeta.year,
      tracks.length > 0 ? `${tracks.length} songs` : "",
    ].filter(Boolean);
    dom.albumPageMeta.textContent = metaParts.join(" • ") || "Album";
    bindCoverElement(dom.albumCoverImg, dom.albumCoverWrap, resolvedMeta);
    updateAlbumSaveButton();

    renderAlbumTrackList(dom.albumTracksList, tracks);
    if (tracks.length === 0) {
      dom.albumErrorCard.hidden = false;
      dom.albumErrorCard.textContent = `Could not load tracklist for "${resolvedMeta.title}".`;
    }
  } catch (err) {
    if (token !== state.albumPageState.token) return;
    dom.albumTracksList.innerHTML = "";
    dom.albumPageMeta.textContent = "Unable to load album";
    dom.albumErrorCard.hidden = false;
    dom.albumErrorCard.textContent = err?.message || "Album lookup failed.";
  }
}

function renderAlbumTrackList(container, tracks) {
  container.innerHTML = "";
  const fragment = document.createDocumentFragment();

  tracks.forEach((song, index) => {
    const row = document.createElement("article");
    row.className = "track-row";
    row.dataset.songId = song.id;
    if (state.currentSong?.id === song.id) {
      row.classList.add("is-playing");
    }

    const trigger = document.createElement("div");
    trigger.className = "track-row-trigger";

    const numEl = document.createElement("span");
    numEl.className = "album-track-num";
    numEl.textContent = String(song.trackNumber || index + 1);

    const meta = document.createElement("div");
    meta.className = "track-row-meta";

    const titleBtn = document.createElement("button");
    titleBtn.type = "button";
    titleBtn.className = "track-row-title-btn";
    titleBtn.textContent = song.title;
    titleBtn.addEventListener("click", () => playFromList(tracks, index));

    const artistBtn = document.createElement("button");
    artistBtn.type = "button";
    artistBtn.className = "meta-link-btn";
    artistBtn.textContent = song.artist;
    artistBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      openArtistPage({
        name: cleanArtistForLyrics(song.artist) || song.artist,
        artistId: song.artistId || "",
      });
    });

    meta.append(titleBtn, artistBtn);

    const durEl = document.createElement("span");
    durEl.className = "album-track-duration";
    durEl.textContent = song.durationMs > 0 ? formatTime(song.durationMs / 1000) : "";

    trigger.append(numEl, meta, durEl);
    row.addEventListener("click", (event) => {
      if (event.target.closest("button")) return;
      playFromList(tracks, index);
    });

    const favBtn = createCardFavButton(song, "list-fav-btn");
    row.append(trigger, favBtn);
    fragment.appendChild(row);
  });

  container.appendChild(fragment);
}

/* ---------- Browse Categories & Category Drilldown ---------- */

const CATEGORY_QUERY_SUFFIX = {
  trending: "latest hits",
  new: "new songs 2026",
  dj: "dj remix",
  folk: "folk songs",
  mass: "mass songs",
  love: "love songs",
  melody: "melody songs",
  devotional: "devotional",
  party: "party songs",
  sad: "sad songs",
  "90s": "90s hits",
  "2000s": "2000s hits",
};

function renderBrowseCategoryTiles() {
  if (!dom.categoryTiles) return;
  dom.categoryTiles.innerHTML = "";
  const fragment = document.createDocumentFragment();

  BROWSE_CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "category-tile";
    btn.style.background = cat.gradient;

    const title = document.createElement("span");
    title.className = "category-tile-title";
    title.textContent = cat.title;

    const sub = document.createElement("span");
    sub.className = "category-tile-sub";
    sub.textContent = cat.sub;

    btn.append(title, sub);
    btn.addEventListener("click", () => {
      openCategorySheet(cat.id, "All", { showLangBar: true });
    });
    fragment.appendChild(btn);
  });

  dom.categoryTiles.appendChild(fragment);
}

function resetSearchToCategories() {
  state.searchToken += 1;
  state.searchQuery = "";
  state.searchSongs = [];
  state.searchAlbums = [];
  state.searchArtists = [];
  state.searchYtSongs = [];
  state.searchOffset = 0;
  state.searchExactMode = false;

  dom.searchCategoriesWrap.hidden = false;
  dom.searchResultsWrap.hidden = true;
  dom.searchCorrectionBar.hidden = true;
  dom.searchArtistsSection.hidden = true;
  dom.searchArtistsRow.innerHTML = "";
  dom.searchAlbumsSection.hidden = true;
  dom.searchAlbumsRow.innerHTML = "";
  dom.searchList.innerHTML = "";
  dom.searchLoadMoreWrap.hidden = true;
  dom.searchEmpty.hidden = true;
  dom.ytFallbackPrompt.hidden = true;
  dom.ytResultsSection.hidden = true;
  dom.ytResultsList.innerHTML = "";
}

function renderCategoryLanguageBar(activeLang) {
  dom.categoryLangBar.innerHTML = "";
  const langs = ["Telugu", "Hindi", "Tamil", "English", "All"];
  langs.forEach((lang) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `chip-btn${lang === activeLang ? " is-active" : ""}`;
    btn.role = "tab";
    btn.ariaSelected = String(lang === activeLang);
    btn.textContent = lang;
    btn.addEventListener("click", () => {
      if (state.categoryState.language === lang) return;
      openCategorySheet(state.categoryState.category.id, lang, { showLangBar: true });
    });
    dom.categoryLangBar.appendChild(btn);
  });
}

async function openCategorySheet(
  categoryId,
  language = "All",
  { showLangBar = true, fromRestore = false } = {}
) {
  const cat = BROWSE_CATEGORIES.find((c) => c.id === categoryId) || BROWSE_CATEGORIES[0];
  const token = ++state.categoryState.token;

  state.categoryState.category = cat;
  state.categoryState.language = language;
  state.categoryState.songs = [];
  state.categoryState.offset = 0;
  state.categoryState.showLangBar = showLangBar;

  if (!fromRestore) {
    const top = state.screenStack[state.screenStack.length - 1];
    if (top && top.type === "category") {
      top.params = { categoryId: cat.id, language, showLangBar };
      syncOverlayVisibility();
    } else {
      pushScreenToStack({
        type: "category",
        params: { categoryId: cat.id, language, showLangBar },
      });
    }
  } else {
    syncOverlayVisibility();
  }

  dom.categorySheetTitle.textContent = cat.title;
  dom.categorySheetSub.textContent =
    language === "All" ? `${cat.sub} • All languages (IN + US)` : `${language} • ${cat.sub}`;
  dom.categoryLangBar.hidden = !showLangBar;
  if (showLangBar) {
    renderCategoryLanguageBar(language);
  }

  dom.categoryEmpty.hidden = true;
  dom.categoryLoadMoreWrap.hidden = true;
  dom.categorySongsList.innerHTML = createTrackSkeletonsMarkup(8);

  await fetchAndRenderCategoryPage(token, { append: false });
}

async function loadMoreCategorySongs() {
  if (!state.categoryState.category) return;
  state.categoryState.offset += 50;
  dom.categoryLoadMoreBtn.disabled = true;
  dom.categoryLoadMoreBtn.textContent = "Loading...";
  try {
    await fetchAndRenderCategoryPage(state.categoryState.token, { append: true });
  } finally {
    dom.categoryLoadMoreBtn.disabled = false;
    dom.categoryLoadMoreBtn.textContent = "Load more";
  }
}

async function fetchAndRenderCategoryPage(token, { append = false } = {}) {
  const { category, language, offset } = state.categoryState;
  const suffix = CATEGORY_QUERY_SUFFIX[category.id] || category.title.toLowerCase();

  try {
    const requests = [];

    if (language === "All") {
      STARTER_LANGUAGES.forEach((lang) => {
        const term = `${lang} ${suffix}`;
        requests.push(
          searchItunes(term, {
            country: "IN",
            filterLanguage: lang,
            limit: 50,
            offset,
            logContext: `Cat-${category.id}-${lang}-IN`,
          }),
          searchItunes(term, {
            country: "US",
            filterLanguage: lang,
            limit: 50,
            offset,
            logContext: `Cat-${category.id}-${lang}-US`,
          })
        );
      });
      if (category.id === "folk") {
        ["janapada", "Mangli"].forEach((seed) => {
          requests.push(
            searchItunes(seed, {
              country: "IN",
              filterLanguage: "Telugu",
              limit: 50,
              offset,
              logContext: `Cat-folk-${seed}`,
            })
          );
        });
      }
    } else {
      const primaryTerm = `${language} ${suffix}`;
      requests.push(
        searchItunes(primaryTerm, {
          country: "IN",
          filterLanguage: language,
          limit: 50,
          offset,
          logContext: `Cat-${category.id}-${language}-IN`,
        }),
        searchItunes(primaryTerm, {
          country: "US",
          filterLanguage: language,
          limit: 50,
          offset,
          logContext: `Cat-${category.id}-${language}-US`,
        })
      );

      if (category.id === "folk" && language === "Telugu") {
        TELUGU_FOLK_SEEDS.forEach((seed) => {
          requests.push(
            searchItunes(seed, {
              country: "IN",
              filterLanguage: "Telugu",
              limit: 50,
              offset,
              logContext: `Cat-TeluguFolk-${seed}`,
            })
          );
        });
        requests.push(
          searchItunes("janapada", {
            country: "US",
            filterLanguage: "Telugu",
            limit: 50,
            offset,
            logContext: "Cat-TeluguFolk-US",
          })
        );
      }
    }

    const settled = await Promise.allSettled(requests);
    if (token !== state.categoryState.token) return;

    const lists = [];
    let firstError = null;
    settled.forEach((res) => {
      if (res.status === "fulfilled") {
        lists.push(res.value || []);
      } else if (!firstError) {
        firstError = res.reason;
      }
    });

    if (lists.length === 0 && firstError) {
      throw firstError;
    }

    const batch = interleaveSongs(lists);
    const merged = append
      ? interleaveSongs([state.categoryState.songs, batch])
      : batch;
    const addedCount = merged.length - state.categoryState.songs.length;

    state.categoryState.songs = merged;
    dom.categorySheetSub.textContent =
      language === "All"
        ? `${category.title} • ${merged.length} songs`
        : `${language} ${category.title} • ${merged.length} songs`;

    renderTrackList(dom.categorySongsList, merged);
    dom.categoryEmpty.hidden = merged.length > 0;
    dom.categoryLoadMoreWrap.hidden = batch.length === 0 || (append && addedCount === 0);
  } catch (err) {
    if (token !== state.categoryState.token) return;
    if (!append) {
      dom.categorySongsList.innerHTML = "";
      dom.categoryEmpty.hidden = false;
    }
    showError(err.title || "Catalog Error", err.message || "Could not load category tracks.");
  }
}

function closeCategorySheet() {
  if (!dom.categorySheet.hidden) {
    navigateBack();
  }
}

/* ---------- Typo-Tolerant Search & Fuzzy Ranking ---------- */

function normalizeSearchText(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function collapseSearchVowels(norm) {
  return norm
    .replace(/aa/g, "a")
    .replace(/ee/g, "i")
    .replace(/oo/g, "u")
    .replace(/ii/g, "i")
    .replace(/uu/g, "u");
}

function swapIndianSpelling(norm) {
  const single = norm.replace(/([a-z])\1+/g, "$1");
  const simplified = single
    .replace(/th/g, "t")
    .replace(/dh/g, "d")
    .replace(/sh/g, "s")
    .replace(/ph/g, "f")
    .replace(/w/g, "v")
    .replace(/z/g, "j")
    .replace(/c(?!h)/g, "k");

  if (simplified !== norm) {
    return simplified;
  }

  return single
    .replace(/t/g, "th")
    .replace(/d/g, "dh")
    .replace(/s/g, "sh")
    .replace(/f/g, "ph")
    .replace(/v/g, "w")
    .replace(/j/g, "z")
    .replace(/k/g, "c");
}

function buildQueryVariants(rawQuery, exactMode = false) {
  const norm = normalizeSearchText(rawQuery);
  if (!norm) return [];
  if (exactMode) return [rawQuery.trim()];

  const variants = [];
  const addVariant = (v) => {
    const clean = (v || "").replace(/\s+/g, " ").trim();
    if (clean && !variants.includes(clean) && variants.length < 5) {
      variants.push(clean);
    }
  };

  addVariant(norm); // a) original normalized text
  addVariant(collapseSearchVowels(norm)); // b) vowel-collapsed
  addVariant(swapIndianSpelling(norm)); // c) Indian spelling swaps & double letters

  const words = norm.split(" ").filter(Boolean);
  if (words.length >= 2) {
    addVariant(words.slice(0, 2).join(" ")); // d) first two words
  }
  if (words.length >= 3) {
    const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");
    addVariant(longest); // e) longest word (3+ words)
  }

  return variants.slice(0, 5);
}

function levenshteinDistance(a, b) {
  const s = a.slice(0, 64);
  const t = b.slice(0, 64);
  const n = s.length;
  const m = t.length;
  if (n === 0) return m;
  if (m === 0) return n;

  let prev = Array.from({ length: m + 1 }, (_, j) => j);
  let curr = new Array(m + 1);

  for (let i = 1; i <= n; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= m; j += 1) {
      const cost = s[i - 1] === t[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }
  return prev[m];
}

function levenshteinSimilarity(a, b) {
  if (!a || !b) return 0;
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  return Math.max(0, 1 - levenshteinDistance(a, b) / maxLen);
}

function buildTrigrams(str) {
  const padded = `  ${str} `;
  const set = new Set();
  for (let i = 0; i <= padded.length - 3; i += 1) {
    set.add(padded.slice(i, i + 3));
  }
  return set;
}

function trigramSimilarity(a, b) {
  if (!a || !b) return 0;
  const setA = buildTrigrams(a);
  const setB = buildTrigrams(b);
  let overlap = 0;
  setA.forEach((tri) => {
    if (setB.has(tri)) overlap += 1;
  });
  return (2 * overlap) / (setA.size + setB.size || 1);
}

function scoreFieldSimilarity(normQuery, queryForms, rawField) {
  const cand = normalizeSearchText(rawField);
  if (!cand) return 0;

  let best = Math.max(
    trigramSimilarity(normQuery, cand),
    levenshteinSimilarity(normQuery, cand)
  );

  // Also test phonetic query forms so Indian spelling variations score tightly
  for (const qForm of queryForms) {
    if (qForm === normQuery) continue;
    const sim = Math.max(
      trigramSimilarity(qForm, cand),
      levenshteinSimilarity(qForm, cand)
    );
    if (sim > best) best = sim;
  }

  // Compare against word windows inside longer multi-word titles
  const candWords = cand.split(" ").filter(Boolean);
  const qWordCount = normQuery.split(" ").filter(Boolean).length;
  if (candWords.length > qWordCount) {
    for (let i = 0; i <= candWords.length - qWordCount; i += 1) {
      const slice = candWords.slice(i, i + qWordCount).join(" ");
      const sim = Math.max(
        trigramSimilarity(normQuery, slice),
        levenshteinSimilarity(normQuery, slice)
      );
      if (sim > best) best = sim;
    }
  }

  if (cand === normQuery) {
    best += 0.6;
  } else if (cand.startsWith(normQuery)) {
    best += 0.45;
  } else if (cand.includes(normQuery)) {
    best += 0.28;
  } else {
    const collapsedCand = collapseSearchVowels(cand);
    for (const qForm of queryForms) {
      const cq = collapseSearchVowels(qForm);
      if (cq && collapsedCand.startsWith(cq)) {
        best += 0.34;
        break;
      }
      if (cq && collapsedCand.includes(cq)) {
        best += 0.2;
        break;
      }
    }
  }

  return best;
}

function rankSearchResults(rawQuery, songs, exactMode = false) {
  const normQ = normalizeSearchText(rawQuery);
  if (!normQ) return [];

  const queryForms = [...new Set([
    normQ,
    collapseSearchVowels(normQ),
    swapIndianSpelling(normQ),
  ])];
  const queryTokens = normQ.split(" ").filter((w) => w.length >= 2);
  const threshold = exactMode ? 0.16 : 0.22;

  const scored = [];

  for (const song of songs) {
    const cleanTitle = cleanTrackForLyrics(song.title, "") || song.title;
    const rawTitleScore = scoreFieldSimilarity(normQ, queryForms, song.title);
    const cleanTitleScore = scoreFieldSimilarity(normQ, queryForms, cleanTitle);
    const titleScore = Math.max(rawTitleScore, cleanTitleScore);

    const artistScore = scoreFieldSimilarity(normQ, queryForms, song.artist) * 0.9;
    const albumScore = scoreFieldSimilarity(normQ, queryForms, song.album) * 0.72;
    const combinedScore = scoreFieldSimilarity(normQ, queryForms, `${cleanTitle} ${song.artist}`) * 0.95;

    let total = Math.max(titleScore, artistScore, albumScore, combinedScore);

    // Extra boost when title explicitly starts with the normalized query
    if (normalizeSearchText(cleanTitle).startsWith(normQ)) {
      total += 0.25;
    }

    // Token coverage bonus across combined metadata
    if (queryTokens.length > 0) {
      const metaNorm = normalizeSearchText(`${cleanTitle} ${song.artist} ${song.album}`);
      const metaWords = metaNorm.split(" ").filter(Boolean);
      let matchedTokens = 0;
      queryTokens.forEach((qt) => {
        if (metaNorm.includes(qt)) {
          matchedTokens += 1;
        } else if (metaWords.some((mw) => levenshteinSimilarity(qt, mw) >= 0.72)) {
          matchedTokens += 0.8;
        }
      });
      total += (matchedTokens / queryTokens.length) * 0.25;
    }

    if (exactMode) {
      const exactSub = normQ;
      const hay = normalizeSearchText(`${song.title} ${song.artist} ${song.album}`);
      if (!hay.includes(exactSub) && total < 0.45) {
        continue;
      }
    }

    if (total >= threshold) {
      scored.push({
        song,
        score: total,
        matchedField:
          artistScore > titleScore && artistScore >= albumScore
            ? song.artist
            : cleanTitle,
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

function mergeSearchTracks(tracks) {
  const seenIds = new Set();
  const byMetaKey = new Map();

  for (const track of tracks) {
    if (!track || !track.id) continue;
    if (seenIds.has(track.id)) continue;
    seenIds.add(track.id);

    const cleanTitle = normalizeSearchText(cleanTrackForLyrics(track.title, "") || track.title);
    const primaryArtist = normalizeSearchText(cleanArtistForLyrics(track.artist) || track.artist);
    const metaKey = `${cleanTitle}::${primaryArtist}`;

    if (!byMetaKey.has(metaKey)) {
      byMetaKey.set(metaKey, {
        ...track,
        itunesArtwork: track.itunesArtwork || (track.source === "itunes" ? track.artwork || "" : ""),
        deezerArtwork: track.deezerArtwork || (track.source === "deezer" ? track.artwork || "" : ""),
        artworkResolution:
          Number(track.artworkResolution) || (track.source === "itunes" && track.artwork ? 600 : 0),
      });
      continue;
    }

    const existing = byMetaKey.get(metaKey);
    const existingRes = existing.artworkResolution || 0;
    const incomingRes =
      Number(track.artworkResolution) || (track.source === "itunes" && track.artwork ? 600 : 0);
    const winner = incomingRes > existingRes ? track : existing;

    const itunesArtwork = existing.itunesArtwork || track.itunesArtwork || (track.source === "itunes" ? track.artwork || "" : "");
    const deezerArtwork = existing.deezerArtwork || track.deezerArtwork || (track.source === "deezer" ? track.artwork || "" : "");
    const coverBig = existing.coverBig || track.coverBig || "";
    const youtubeThumb = existing.youtubeThumb || track.youtubeThumb || "";

    const merged = {
      ...winner,
      itunesArtwork,
      deezerArtwork,
      coverBig,
      youtubeThumb,
      artworkResolution: Math.max(existingRes, incomingRes),
      previewUrl: winner.previewUrl || existing.previewUrl || track.previewUrl || "",
      durationMs: winner.durationMs || existing.durationMs || track.durationMs || 0,
    };
    merged.artwork = getPrimaryCoverUrl(merged) || winner.artwork || "";
    byMetaKey.set(metaKey, merged);
  }

  return [...byMetaKey.values()];
}

/* ---------- Search Execution, Pagination & YouTube Fallback ---------- */

function mergeSearchArtists(dzArtists, itArtists) {
  const byName = new Map();
  const addArtist = (entry) => {
    const key = normalizeSearchText(entry.name);
    if (!key) return;
    const prev = byName.get(key);
    if (!prev) {
      byName.set(key, entry);
    } else {
      byName.set(key, {
        name: prev.name || entry.name,
        artistId: prev.artistId || entry.artistId || "",
        deezerArtistId: prev.deezerArtistId || entry.deezerArtistId || "",
        image: prev.image || entry.image || "",
      });
    }
  };

  (dzArtists || []).forEach((a) => {
    if (!a?.name) return;
    addArtist({
      name: a.name,
      artistId: "",
      deezerArtistId: a.id ? String(a.id) : "",
      image: a.picture_xl || a.picture_big || a.picture_medium || "",
    });
  });

  (itArtists || []).forEach((a) => {
    if (!a?.artistName) return;
    addArtist({
      name: a.artistName,
      artistId: a.artistId ? String(a.artistId) : "",
      deezerArtistId: "",
      image: "",
    });
  });

  return [...byName.values()].slice(0, 12);
}

function renderSearchArtistsGroup(artists) {
  dom.searchArtistsRow.innerHTML = "";
  dom.searchArtistsSection.hidden = !artists || artists.length === 0;
  if (!artists || artists.length === 0) return;

  const fragment = document.createDocumentFragment();
  artists.forEach((artist) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "round-artist-card";

    const avatar = document.createElement("div");
    avatar.className = "round-avatar";
    avatar.textContent = getInitials(artist.name);

    if (artist.image) {
      const img = document.createElement("img");
      img.alt = artist.name;
      img.loading = "lazy";
      img.onerror = () => img.remove();
      img.src = artist.image;
      avatar.appendChild(img);
    }

    const label = document.createElement("span");
    label.className = "round-artist-name";
    label.textContent = artist.name;

    btn.append(avatar, label);
    btn.addEventListener("click", () => openArtistPage(artist));
    fragment.appendChild(btn);
  });

  dom.searchArtistsRow.appendChild(fragment);
}

function renderSearchAlbumsGroup(albums) {
  dom.searchAlbumsRow.innerHTML = "";
  dom.searchAlbumsSection.hidden = !albums || albums.length === 0;
  if (!albums || albums.length === 0) return;
  renderAlbumCardsRow(dom.searchAlbumsRow, albums);
}

async function runSearch(
  query,
  { offset = 0, append = false, exactMode = false, forceRefresh = false } = {}
) {
  const token = append ? state.searchToken : ++state.searchToken;
  if (!append) {
    state.searchOffset = 0;
    state.searchSongs = [];
    state.searchAlbums = [];
    state.searchArtists = [];
    state.searchYtSongs = [];
  }

  dom.searchCategoriesWrap.hidden = true;
  dom.searchResultsWrap.hidden = false;
  dom.searchHeading.textContent = exactMode ? `Exact: "${query}"` : "Songs";
  dom.searchScopePill.textContent = "iTunes + Deezer";

  if (!append) {
    dom.searchEmpty.hidden = true;
    dom.searchCorrectionBar.hidden = true;
    dom.searchLoadMoreWrap.hidden = true;
    dom.searchArtistsSection.hidden = true;
    dom.searchArtistsRow.innerHTML = "";
    dom.searchAlbumsSection.hidden = true;
    dom.searchAlbumsRow.innerHTML = "";
    dom.ytFallbackPrompt.hidden = true;
    dom.ytResultsSection.hidden = true;
    dom.ytResultsList.innerHTML = "";
    dom.searchList.innerHTML = createTrackSkeletonsMarkup(6);
  }

  try {
    const variants = buildQueryVariants(query, exactMode);
    const itunesRequestSpecs = [];
    const deezerIndex = Math.floor(offset / 50) * 25;

    if (offset === 0) {
      variants.forEach((variant) => {
        itunesRequestSpecs.push(
          { term: variant, country: "IN", attribute: "" },
          { term: variant, country: "US", attribute: "" }
        );
      });

      if (!exactMode) {
        const attrPool = [
          { term: query.trim(), country: "IN", attribute: "songTerm" },
          { term: query.trim(), country: "US", attribute: "songTerm" },
          { term: query.trim(), country: "IN", attribute: "artistTerm" },
          { term: query.trim(), country: "US", attribute: "artistTerm" },
          { term: query.trim(), country: "IN", attribute: "albumTerm" },
        ];
        // Reserve 2 iTunes requests for album search so total <= 14 req/min
        for (const spec of attrPool) {
          if (itunesRequestSpecs.length >= 12) break;
          itunesRequestSpecs.push(spec);
        }
      }
    } else {
      const pageVariants = variants.slice(0, 3);
      pageVariants.forEach((variant) => {
        itunesRequestSpecs.push(
          { term: variant, country: "IN", attribute: "" },
          { term: variant, country: "US", attribute: "" }
        );
      });
      if (!exactMode && itunesRequestSpecs.length < 12) {
        itunesRequestSpecs.push(
          { term: query.trim(), country: "IN", attribute: "songTerm" },
          { term: query.trim(), country: "US", attribute: "songTerm" }
        );
      }
    }

    const deezerVariants = offset === 0 ? variants : variants.slice(0, 3);
    const itunesPromises = itunesRequestSpecs.map((spec) =>
      searchItunes(spec.term, {
        country: spec.country,
        filterLanguage: "All",
        limit: 50,
        offset,
        attribute: spec.attribute,
        skipGenreFilter: true,
        forceRefresh,
        logContext: `Search-${spec.country}${spec.attribute ? `-${spec.attribute}` : ""}`,
      })
    );
    const deezerPromises = deezerVariants.map((variant) =>
      searchDeezer(variant, {
        limit: 25,
        index: deezerIndex,
        forceRefresh,
      })
    );

    // Fetch Artists and Albums groups on page 0 in parallel
    const groupPromise =
      offset === 0
        ? Promise.all([
            deezerJsonpCached(`/search/artist?q=${encodeURIComponent(query)}&limit=10`).catch(() => null),
            searchItunesEntityCached(query, "IN", "musicArtist", 6).catch(() => []),
            searchItunesEntityCached(query, "IN", "album", 15).catch(() => []),
            searchItunesEntityCached(query, "US", "album", 15).catch(() => []),
            deezerJsonpCached(`/search/album?q=${encodeURIComponent(query)}&limit=12`).catch(() => null),
          ])
        : Promise.resolve(null);

    const [settled, groupResults] = await Promise.all([
      Promise.allSettled([...itunesPromises, ...deezerPromises]),
      groupPromise,
    ]);

    if (token !== state.searchToken) return;

    if (groupResults) {
      const [dzArtistRes, itArtistHits, itAlbumsIn, itAlbumsUs, dzAlbumsRes] = groupResults;
      const mergedArtists = mergeSearchArtists(dzArtistRes?.data, itArtistHits);
      const itAlbums = [...itAlbumsIn, ...itAlbumsUs].map((a) => normalizeAlbumEntry(a, "itunes"));
      const dzAlbums = Array.isArray(dzAlbumsRes?.data)
        ? dzAlbumsRes.data.map((a) => normalizeAlbumEntry(a, "deezer"))
        : [];
      const mergedAlbums = dedupeAndSortAlbums([...itAlbums, ...dzAlbums]).slice(0, 15);

      state.searchArtists = mergedArtists;
      state.searchAlbums = mergedAlbums;
      renderSearchArtistsGroup(mergedArtists);
      renderSearchAlbumsGroup(mergedAlbums);
    }

    const batchTracks = append ? [...state.searchSongs] : [];
    let fulfilledCount = 0;
    let firstError = null;
    let rawBatchCount = 0;

    settled.forEach((res) => {
      if (res.status === "fulfilled") {
        fulfilledCount += 1;
        const batch = res.value || [];
        rawBatchCount += batch.length;
        batchTracks.push(...batch);
      } else if (!firstError) {
        firstError = res.reason;
      }
    });

    if (fulfilledCount === 0 && firstError) {
      throw firstError;
    }

    const dedupedTracks = mergeSearchTracks(batchTracks);
    const rankedEntries = rankSearchResults(query, dedupedTracks, exactMode);
    const rankedSongs = rankedEntries.map((entry) => entry.song);
    const previousCount = state.searchSongs.length;

    hideError();
    state.searchSongs = rankedSongs;
    renderTrackList(dom.searchList, rankedSongs);

    // Show spelling suggestion if best match differs from typed query
    const normTyped = normalizeSearchText(query);
    if (!exactMode && rankedEntries.length > 0) {
      const topEntry = rankedEntries[0];
      const bestLabel = topEntry.matchedField;
      const bestNorm = normalizeSearchText(bestLabel);
      if (bestNorm && bestNorm !== normTyped && !bestNorm.includes(normTyped)) {
        dom.searchCorrectionBar.hidden = false;
        dom.searchCorrectionText.textContent = `Showing results for ${bestLabel}`;
        dom.searchExactBtn.textContent = `Search exactly: ${query}`;
      } else {
        dom.searchCorrectionBar.hidden = true;
      }
    } else {
      dom.searchCorrectionBar.hidden = true;
    }

    // Empty state & YouTube fallback ONLY after all variants complete
    if (rankedSongs.length === 0 && state.searchAlbums.length === 0 && state.searchArtists.length === 0) {
      dom.searchEmpty.hidden = false;
      dom.searchEmptyText.textContent = `No songs, albums, or artists found for "${query}".`;
    } else {
      dom.searchEmpty.hidden = rankedSongs.length > 0;
      if (rankedSongs.length === 0) {
        dom.searchEmptyText.textContent = `No song matches found for "${query}".`;
      }
    }

    dom.ytFallbackPrompt.hidden = rankedSongs.length >= 5;
    dom.searchLoadMoreWrap.hidden =
      rankedSongs.length === 0 || rawBatchCount === 0 || (append && rankedSongs.length === previousCount);
  } catch (err) {
    if (token !== state.searchToken) return;
    if (!append) {
      dom.searchList.innerHTML = "";
      dom.searchEmpty.hidden = false;
      dom.searchEmptyText.textContent = err.message || "Search failed.";
      dom.ytFallbackPrompt.hidden = false;
    }
    showError(err.title || "Search Error", err.message || "Search failed.");
  }
}

async function loadMoreSearchResults() {
  if (!state.searchQuery) return;
  state.searchOffset += 50;
  dom.searchLoadMoreBtn.disabled = true;
  dom.searchLoadMoreBtn.textContent = "Loading...";
  try {
    await runSearch(state.searchQuery, {
      offset: state.searchOffset,
      append: true,
      exactMode: state.searchExactMode,
    });
  } finally {
    dom.searchLoadMoreBtn.disabled = false;
    dom.searchLoadMoreBtn.textContent = "Load more";
  }
}

function cleanYouTubeSongTitle(rawTitle) {
  let title = String(rawTitle || "");
  const pipeIdx = title.indexOf("|");
  if (pipeIdx !== -1) {
    title = title.slice(0, pipeIdx);
  }
  title = title
    .replace(/\([^)]*\)/g, " ")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\{[^}]*\}/g, " ")
    .replace(
      /\b(full\s+video|official\s+video|official\s+audio|lyrical\s+video|lyrical|official|4k|uhd|hd)\b/gi,
      " "
    )
    .replace(/[-–—:]+\s*$/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return title || String(rawTitle || "").trim();
}

function getCachedYouTubeSearch(normQuery) {
  try {
    const raw = localStorage.getItem(`${YT_FALLBACK_CACHE_PREFIX}${normQuery}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.cachedAt !== "number" || !Array.isArray(parsed.items)) {
      localStorage.removeItem(`${YT_FALLBACK_CACHE_PREFIX}${normQuery}`);
      return null;
    }
    if (Date.now() - parsed.cachedAt >= YT_FALLBACK_CACHE_TTL_MS) {
      localStorage.removeItem(`${YT_FALLBACK_CACHE_PREFIX}${normQuery}`);
      return null;
    }
    return parsed.items;
  } catch {
    return null;
  }
}

function setCachedYouTubeSearch(normQuery, items) {
  try {
    localStorage.setItem(
      `${YT_FALLBACK_CACHE_PREFIX}${normQuery}`,
      JSON.stringify({ cachedAt: Date.now(), items })
    );
  } catch {
    // Ignore storage quota errors
  }
}

function getCachedYouTubeMatch(videoId) {
  try {
    const raw = localStorage.getItem(`${YT_META_MATCH_CACHE_PREFIX}${videoId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.cachedAt !== "number") {
      localStorage.removeItem(`${YT_META_MATCH_CACHE_PREFIX}${videoId}`);
      return null;
    }
    if (Date.now() - parsed.cachedAt >= YT_META_MATCH_TTL_MS) {
      localStorage.removeItem(`${YT_META_MATCH_CACHE_PREFIX}${videoId}`);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function setCachedYouTubeMatch(videoId, payload) {
  try {
    localStorage.setItem(
      `${YT_META_MATCH_CACHE_PREFIX}${videoId}`,
      JSON.stringify({ cachedAt: Date.now(), ...payload })
    );
  } catch {
    // Ignore storage quota errors
  }
}

function applyMatchedCatalogData(ytSong, data) {
  if (!data || !data.matched) {
    return { ...ytSong, showYtBadge: true };
  }
  const next = {
    ...ytSong,
    title: data.title || ytSong.title,
    artist: data.artist || ytSong.artist,
    album: data.album || "",
    itunesArtwork: data.itunesArtwork || ytSong.itunesArtwork || "",
    deezerArtwork: data.deezerArtwork || ytSong.deezerArtwork || "",
    coverBig: data.coverBig || ytSong.coverBig || "",
    youtubeThumb: ytSong.youtubeThumb || ytSong.artwork || "",
    previewUrl: data.previewUrl || ytSong.previewUrl || "",
    durationMs: Number(data.durationMs) || ytSong.durationMs,
    isYouTubeDirect: true,
    youtubeVideoId: ytSong.youtubeVideoId,
    showYtBadge: false,
  };
  next.artwork = getPrimaryCoverUrl(next) || ytSong.artwork;
  return next;
}

function findBestCatalogMatch(cleanedTitle, durationSec, candidates) {
  const normTarget = normalizeSearchText(cleanedTitle);
  if (!normTarget || !durationSec || durationSec <= 0) return null;

  let bestCand = null;
  let bestSim = 0;

  for (const cand of candidates || []) {
    const candDurationSec = (Number(cand?.durationMs) || 0) / 1000;
    if (candDurationSec <= 0 || Math.abs(durationSec - candDurationSec) > 6) {
      continue;
    }

    const cleanCand = normalizeSearchText(cleanTrackForLyrics(cand.title, "") || cand.title);
    const rawCand = normalizeSearchText(cand.title);
    const sim = Math.max(
      trigramSimilarity(normTarget, cleanCand),
      levenshteinSimilarity(normTarget, cleanCand),
      trigramSimilarity(normTarget, rawCand),
      levenshteinSimilarity(normTarget, rawCand)
    );

    if (sim >= 0.7 && sim > bestSim) {
      bestSim = sim;
      bestCand = cand;
    }
  }

  return bestCand;
}

async function enrichYouTubeSong(ytSong) {
  const videoId = ytSong?.youtubeVideoId;
  if (!videoId) return ytSong;

  const cached = getCachedYouTubeMatch(videoId);
  if (cached) {
    return applyMatchedCatalogData(ytSong, cached);
  }

  const cleanedTitle = ytSong.title;
  const durationSec = (Number(ytSong.durationMs) || 0) / 1000;

  // Try Deezer first with cleaned title
  let match = null;
  try {
    const dzCandidates = await searchDeezer(cleanedTitle, { limit: 15 });
    match = findBestCatalogMatch(cleanedTitle, durationSec, dzCandidates);
  } catch {
    match = null;
  }

  // Fallback to iTunes IN + US with cleaned title
  if (!match) {
    try {
      const [itIn, itUs] = await Promise.all([
        searchItunes(cleanedTitle, {
          country: "IN",
          filterLanguage: "All",
          limit: 25,
          skipGenreFilter: true,
          logContext: "YTEnrich-IN",
        }),
        searchItunes(cleanedTitle, {
          country: "US",
          filterLanguage: "All",
          limit: 25,
          skipGenreFilter: true,
          logContext: "YTEnrich-US",
        }),
      ]);
      match = findBestCatalogMatch(cleanedTitle, durationSec, [...itIn, ...itUs]);
    } catch {
      match = null;
    }
  }

  if (match) {
    const payload = {
      matched: true,
      title: match.title,
      artist: match.artist,
      album: match.album || "",
      itunesArtwork: match.itunesArtwork || (match.source === "itunes" ? match.artwork || "" : ""),
      deezerArtwork: match.deezerArtwork || (match.source === "deezer" ? match.artwork || "" : ""),
      coverBig: match.coverBig || "",
      previewUrl: match.previewUrl || "",
      durationMs: match.durationMs || ytSong.durationMs,
    };
    setCachedYouTubeMatch(videoId, payload);
    return applyMatchedCatalogData(ytSong, payload);
  }

  setCachedYouTubeMatch(videoId, { matched: false });
  return { ...ytSong, showYtBadge: true };
}

async function searchMoreOnYouTube() {
  const query = state.searchQuery.trim();
  if (!query) return;

  if (!isApiKeyConfigured()) {
    showError("YouTube API Key Needed", "Add your YouTube API key in script.js");
    return;
  }

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    showError("No Internet Connection", "You are offline. Connect to search on YouTube.");
    return;
  }

  const normKey = normalizeSearchText(query);
  const searchToken = state.searchToken;
  const cached = getCachedYouTubeSearch(normKey);

  const renderAndEnrichYouTube = async (baseSongs) => {
    const preMatched = baseSongs.map((s) => {
      const cachedMatch = s.youtubeVideoId ? getCachedYouTubeMatch(s.youtubeVideoId) : null;
      return cachedMatch ? applyMatchedCatalogData(s, cachedMatch) : { ...s, showYtBadge: true };
    });

    if (searchToken !== state.searchToken) return;
    state.searchYtSongs = preMatched;
    dom.ytResultsSection.hidden = preMatched.length === 0;
    renderTrackList(dom.ytResultsList, preMatched);

    if (preMatched.length === 0) {
      showToast("No YouTube song results found");
      return;
    }

    const enriched = await Promise.all(preMatched.map((song) => enrichYouTubeSong(song)));
    if (searchToken !== state.searchToken) return;

    state.searchYtSongs = enriched;
    setCachedYouTubeSearch(normKey, enriched);
    renderTrackList(dom.ytResultsList, enriched);

    // Keep Now Playing UI synchronized if user already started one of these tracks
    if (state.currentSong?.youtubeVideoId) {
      const updatedCurrent = enriched.find(
        (s) => s.youtubeVideoId === state.currentSong.youtubeVideoId
      );
      if (updatedCurrent) {
        state.currentSong = updatedCurrent;
        updateNowPlayingUI(updatedCurrent);
      }
    }
  };

  if (cached) {
    await renderAndEnrichYouTube(cached);
    return;
  }

  dom.ytFallbackBtn.disabled = true;
  dom.ytFallbackBtn.textContent = "Searching YouTube...";

  try {
    const searchUrl = new URL("https://www.googleapis.com/youtube/v3/search");
    searchUrl.searchParams.set("part", "snippet");
    searchUrl.searchParams.set("q", `${query} song`);
    searchUrl.searchParams.set("type", "video");
    searchUrl.searchParams.set("videoCategoryId", "10");
    searchUrl.searchParams.set("maxResults", "15");
    searchUrl.searchParams.set("key", API_KEY);

    const searchRes = await fetch(searchUrl.toString());
    const searchData = await searchRes.json().catch(() => ({}));
    if (!searchRes.ok) {
      throw classifyYouTubeError(searchRes.status, searchData);
    }

    const searchItems = searchData.items || [];
    const videoIds = searchItems.map((it) => it?.id?.videoId).filter(Boolean);
    if (videoIds.length === 0) {
      setCachedYouTubeSearch(normKey, []);
      dom.ytResultsSection.hidden = true;
      showToast("No YouTube song results found");
      return;
    }

    const videosUrl = new URL("https://www.googleapis.com/youtube/v3/videos");
    videosUrl.searchParams.set("part", "contentDetails,snippet");
    videosUrl.searchParams.set("id", videoIds.join(","));
    videosUrl.searchParams.set("key", API_KEY);

    const videosRes = await fetch(videosUrl.toString());
    const videosData = await videosRes.json().catch(() => ({}));
    if (!videosRes.ok) {
      throw classifyYouTubeError(videosRes.status, videosData);
    }

    const durationById = new Map();
    const detailById = new Map();
    (videosData.items || []).forEach((vid) => {
      durationById.set(vid.id, parseIsoDurationSeconds(vid.contentDetails?.duration));
      detailById.set(vid.id, vid);
    });

    const songs = searchItems
      .map((item) => {
        const videoId = item?.id?.videoId;
        if (!videoId) return null;
        const detail = detailById.get(videoId);
        const snippet = detail?.snippet || item.snippet || {};
        const thumbs = snippet.thumbnails || {};
        const artwork =
          thumbs.high?.url || thumbs.medium?.url || thumbs.default?.url || "";
        const durationSec = durationById.get(videoId) || 0;
        const artist = (snippet.channelTitle || "YouTube")
          .replace(/\s*-\s*Topic$/i, "")
          .trim();

        return {
          id: `yt_${videoId}`,
          title: cleanYouTubeSongTitle(snippet.title),
          artist: artist || "YouTube",
          album: "",
          artwork,
          itunesArtwork: "",
          deezerArtwork: "",
          coverBig: "",
          youtubeThumb: artwork,
          artworkResolution: 0,
          previewUrl: "",
          durationMs: durationSec * 1000,
          language: "Telugu",
          isYouTubeDirect: true,
          youtubeVideoId: videoId,
          showYtBadge: true,
        };
      })
      .filter(Boolean);

    setCachedYouTubeSearch(normKey, songs);
    hideError();
    await renderAndEnrichYouTube(songs);
  } catch (err) {
    showError(err.title || "YouTube Search Error", err.message || "Could not search YouTube.");
  } finally {
    dom.ytFallbackBtn.disabled = false;
    dom.ytFallbackBtn.textContent = "Search more on YouTube";
  }
}

function renderTrackList(container, songs) {
  container.innerHTML = "";
  const fragment = document.createDocumentFragment();

  songs.forEach((song, index) => {
    const row = document.createElement("article");
    row.className = "track-row";
    row.dataset.songId = song.id;
    if (state.currentSong?.id === song.id) {
      row.classList.add("is-playing");
    }

    const trigger = document.createElement("div");
    trigger.className = "track-row-trigger";

    const artWrap = document.createElement("span");
    artWrap.className = "track-row-art-wrap";
    artWrap.addEventListener("click", () => playFromList(songs, index));

    const img = document.createElement("img");
    img.className = "track-row-art";
    artWrap.appendChild(img);
    bindCoverElement(img, artWrap, song);

    const meta = document.createElement("div");
    meta.className = "track-row-meta";

    const titleBtn = document.createElement("button");
    titleBtn.type = "button";
    titleBtn.className = "track-row-title-btn";
    titleBtn.textContent = song.title;
    titleBtn.addEventListener("click", () => playFromList(songs, index));

    const sub = document.createElement("div");
    sub.className = "track-row-sub";

    const artistBtn = document.createElement("button");
    artistBtn.type = "button";
    artistBtn.className = "meta-link-btn";
    artistBtn.textContent = song.artist;
    artistBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      openArtistPage({
        name: cleanArtistForLyrics(song.artist) || song.artist,
        artistId: song.artistId || "",
        language: song.language,
      });
    });
    sub.appendChild(artistBtn);

    if (song.album) {
      const sep = document.createElement("span");
      sep.className = "meta-sep";
      sep.textContent = "•";

      const albumBtn = document.createElement("button");
      albumBtn.type = "button";
      albumBtn.className = "meta-link-btn";
      albumBtn.textContent = song.album;
      albumBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        openAlbumPage({
          title: song.album,
          collectionId: song.collectionId || "",
          artist: song.artist,
          artistId: song.artistId || "",
          artwork: song.artwork,
          itunesArtwork: song.itunesArtwork,
          deezerArtwork: song.deezerArtwork,
        });
      });
      sub.append(sep, albumBtn);
    }

    meta.append(titleBtn, sub);
    trigger.append(artWrap, meta);

    if (song.isYouTubeDirect && song.showYtBadge !== false) {
      const badge = document.createElement("span");
      badge.className = "yt-badge";
      badge.textContent = "YouTube";
      trigger.appendChild(badge);
    }

    row.addEventListener("click", (event) => {
      if (event.target.closest("button")) return;
      playFromList(songs, index);
    });

    const favBtn = createCardFavButton(song, "list-fav-btn");
    row.append(trigger, favBtn);
    fragment.appendChild(row);
  });

  container.appendChild(fragment);
}

function createCardFavButton(song, className = "card-fav-btn") {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = className;
  const saved = isFavorited(song.id);
  btn.classList.toggle("is-favorited", saved);
  btn.setAttribute("aria-pressed", String(saved));
  btn.setAttribute("aria-label", saved ? "Remove from favorites" : "Save to favorites");
  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  `;
  btn.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleFavorite(song);
  });
  return btn;
}

/* ---------- Favorites, Library & Profile ---------- */

function isFavorited(songId) {
  return state.favorites.some((item) => item.id === songId);
}

function toggleFavorite(song) {
  if (isFavorited(song.id)) {
    state.favorites = state.favorites.filter((item) => item.id !== song.id);
    showToast("Removed from Library");
  } else {
    state.favorites = [{ ...song }, ...state.favorites];
    showToast("Saved to Library");
  }
  saveJson(FAVORITES_KEY, state.favorites);
  updateLibraryUI();
}

function renderLibrarySavedAlbums() {
  dom.savedAlbumsList.innerHTML = "";
  dom.savedAlbumsEmpty.hidden = state.savedAlbums.length > 0;
  if (state.savedAlbums.length === 0) return;

  const fragment = document.createDocumentFragment();
  state.savedAlbums.forEach((album) => {
    const card = document.createElement("article");
    card.className = "album-card";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "album-card-trigger";
    trigger.addEventListener("click", () => openAlbumPage(album));

    const artWrap = document.createElement("div");
    artWrap.className = "square-art-wrap";
    const img = document.createElement("img");
    artWrap.appendChild(img);
    bindCoverElement(img, artWrap, album);

    const titleEl = document.createElement("h3");
    titleEl.className = "card-title";
    titleEl.textContent = album.title;

    trigger.append(artWrap, titleEl);

    const artistBtn = document.createElement("button");
    artistBtn.type = "button";
    artistBtn.className = "card-artist-btn";
    artistBtn.textContent = album.artist;
    artistBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      openArtistPage({ name: album.artist, artistId: album.artistId || "" });
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "card-fav-btn is-favorited";
    removeBtn.setAttribute("aria-label", `Remove ${album.title}`);
    removeBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    `;
    removeBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleSaveAlbum(album);
    });

    card.append(trigger, artistBtn, removeBtn);
    fragment.appendChild(card);
  });
  dom.savedAlbumsList.appendChild(fragment);
}

function renderLibraryFollowedArtists() {
  dom.followedArtistsList.innerHTML = "";
  dom.followedArtistsEmpty.hidden = state.followedArtists.length > 0;
  if (state.followedArtists.length === 0) return;

  const fragment = document.createDocumentFragment();
  state.followedArtists.forEach((artist) => {
    const card = document.createElement("article");
    card.className = "followed-artist-card";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "followed-artist-trigger";
    trigger.addEventListener("click", () => openArtistPage(artist));

    const avatar = document.createElement("div");
    avatar.className = "round-avatar";
    avatar.textContent = getInitials(artist.name);

    if (artist.image) {
      const img = document.createElement("img");
      img.alt = artist.name;
      img.loading = "lazy";
      img.onerror = () => img.remove();
      img.src = artist.image;
      avatar.appendChild(img);
    }

    const nameEl = document.createElement("span");
    nameEl.className = "round-artist-name";
    nameEl.textContent = artist.name;

    trigger.append(avatar, nameEl);

    const unfollowBtn = document.createElement("button");
    unfollowBtn.type = "button";
    unfollowBtn.className = "outline-pill-btn small-btn is-active";
    unfollowBtn.textContent = "Following";
    unfollowBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleFollowArtist(artist);
    });

    card.append(trigger, unfollowBtn);
    fragment.appendChild(card);
  });
  dom.followedArtistsList.appendChild(fragment);
}

function updateLibraryUI() {
  const recentSongs = getUniqueRecentSongs(40, "All");
  dom.libSongsCount.textContent = String(state.favorites.length);
  dom.libAlbumsCount.textContent = String(state.savedAlbums.length);
  dom.libArtistsCount.textContent = String(state.followedArtists.length);
  dom.libFavCount.textContent = String(state.favorites.length);
  dom.libRecentCount.textContent = String(recentSongs.length);

  renderTrackList(dom.favoritesList, state.favorites);
  dom.favoritesEmpty.hidden = state.favorites.length > 0;

  renderTrackList(dom.recentList, recentSongs);
  dom.recentEmpty.hidden = recentSongs.length > 0;

  renderLibrarySavedAlbums();
  renderLibraryFollowedArtists();

  document.querySelectorAll("[data-song-id]").forEach((el) => {
    const id = el.dataset.songId;
    const btn = el.querySelector(".card-fav-btn, .list-fav-btn");
    if (!btn) return;
    const saved = isFavorited(id);
    btn.classList.toggle("is-favorited", saved);
    btn.setAttribute("aria-pressed", String(saved));
  });

  if (state.currentSong) {
    const saved = isFavorited(state.currentSong.id);
    dom.npFavBtn.classList.toggle("is-favorited", saved);
    dom.npFavBtn.setAttribute("aria-pressed", String(saved));
  }
}

function updateProfileUI() {
  const taste = computeTasteProfile();
  dom.profileTotalPlays.textContent = String(taste.totalPlays);
  dom.profileTopLang.textContent =
    taste.totalPlays > 0 ? taste.topLanguage : "No plays yet";

  dom.profileTopArtists.innerHTML = "";
  if (taste.topArtists.length > 0) {
    taste.topArtists.forEach((artist, idx) => {
      const pill = document.createElement("span");
      pill.className = "artist-rank-pill";
      pill.textContent = `#${idx + 1} ${artist}`;
      dom.profileTopArtists.appendChild(pill);
    });
  } else {
    dom.profileTopArtists.innerHTML = `<p class="muted-copy">Play a few songs to see your top artists here.</p>`;
  }

  const keyOk = isApiKeyConfigured();
  dom.settingsApiStatus.textContent = keyOk
    ? "API key configured in script.js"
    : "Add your YouTube API key in script.js";
  dom.settingsApiBadge.classList.toggle("is-ok", keyOk);

  let itunesCount = 0;
  let deezerCount = 0;
  let lookupCount = 0;
  let ytCount = 0;
  let lyricsCount = 0;
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (!k) continue;
      if (k.startsWith(ITUNES_CACHE_PREFIX)) itunesCount += 1;
      if (k.startsWith(DEEZER_CACHE_PREFIX)) deezerCount += 1;
      if (k.startsWith(LOOKUP_CACHE_PREFIX)) lookupCount += 1;
      if (k.startsWith(YT_VID_CACHE_PREFIX)) ytCount += 1;
      if (k.startsWith(LYRICS_CACHE_PREFIX)) lyricsCount += 1;
    }
  } catch {
    // Ignore
  }

  dom.settingsCacheSummary.textContent = `${itunesCount + deezerCount + lookupCount} catalog/lookup caches (6h) • ${ytCount} YouTube IDs • ${lyricsCount} lyrics`;
}

/* ---------- YouTube Playback + Instant Preview Handoff ---------- */

function isApiKeyConfigured() {
  return (
    typeof API_KEY === "string" &&
    API_KEY.trim().length > 0 &&
    API_KEY.trim() !== "PASTE_YOUR_KEY_HERE"
  );
}

window.onYouTubeIframeAPIReady = function onYouTubeIframeAPIReady() {
  initYouTubePlayer();
};

function initYouTubePlayer() {
  if (state.player) return;

  const playerVars = {
    autoplay: 1,
    playsinline: 1,
    rel: 0,
    modestbranding: 1,
  };

  if (window.location.protocol.startsWith("http")) {
    playerVars.origin = window.location.origin;
  }

  state.player = new YT.Player("yt-player", {
    width: "100%",
    height: "100%",
    playerVars,
    events: {
      onReady: () => {
        state.playerReady = true;
        if (state.pendingVideoId) {
          const vid = state.pendingVideoId;
          state.pendingVideoId = null;
          state.player.loadVideoById({ videoId: vid, startSeconds: 0 });
        }
      },
      onStateChange: handleYouTubeStateChange,
      onError: handleYouTubePlayerError,
    },
  });
}

function handleYouTubeStateChange(event) {
  const YTState = window.YT?.PlayerState;
  if (!YTState) return;

  if (event.data === YTState.CUED) {
    dom.ytCard.classList.remove("is-loading");
    setPlayButtonState("play");
  } else if (event.data === YTState.BUFFERING) {
    if (state.playbackSource !== "preview") {
      setPlayButtonState("buffering");
    }
  } else if (event.data === YTState.PLAYING) {
    dom.ytCard.classList.remove("is-loading");
    state.previewAudio.pause();
    state.previewAudio.currentTime = 0;
    state.playbackSource = "youtube";
    state.isPlaying = true;
    state.consecutiveErrors = 0;
    dom.npSourceBadge.textContent = "Full Track";
    setPlayButtonState("pause");
    startProgressPolling();

    // Re-evaluate lyrics duration check against actual YouTube video duration once known
    if (state.npMode === "lyrics" && state.currentSong) {
      if (state.lyrics.rawCandidates) {
        selectAndRenderLyrics(state.lyrics.rawCandidates, state.currentSong);
      } else if (state.lyrics.status === "synced") {
        startLyricsPolling();
      }
    }
  } else if (event.data === YTState.PAUSED) {
    if (state.playbackSource === "youtube") {
      state.isPlaying = false;
      setPlayButtonState("play");
      stopProgressPolling();
      stopLyricsPolling();
    }
  } else if (event.data === YTState.ENDED) {
    if (state.playbackSource === "youtube") {
      state.isPlaying = false;
      setPlayButtonState("play");
      stopProgressPolling();
      stopLyricsPolling();
      playNext(true);
    }
  }
}

function handleYouTubePlayerError() {
  dom.ytCard.classList.remove("is-loading");
  state.consecutiveErrors += 1;

  if (state.currentSong?.previewUrl && !state.previewFallbackUsed) {
    startPreviewFallback(state.currentSong, {
      title: "Playback Fallback",
      message: "YouTube playback unavailable for this track.",
    });
    return;
  }

  setPlayButtonState("play");
  if (state.queue.length > 1 && state.consecutiveErrors < state.queue.length) {
    showToast("Track unavailable on YouTube. Skipping...");
    setTimeout(() => playNext(true), 1200);
  } else {
    showToast("Could not play this track.");
  }
}

function startPreviewFallback(song, err) {
  state.previewFallbackUsed = true;
  if (err && err.message) {
    showError(err.title || "Playback Fallback", err.message);
  }

  if (song?.previewUrl) {
    state.playbackSource = "preview";
    dom.npSourceBadge.textContent = "Playing 30s preview";
    showToast("Playing 30s preview");
    state.previewAudio.src = song.previewUrl;
    state.previewAudio.play().catch(() => {
      setPlayButtonState("play");
    });
  } else {
    state.playbackSource = "idle";
    dom.npSourceBadge.textContent = "Unavailable";
    setPlayButtonState("play");
    showToast(err?.message || "Could not play this track.");
  }
}

function playFromList(songs, index) {
  if (!songs || index < 0 || index >= songs.length) return;
  state.queue = [...songs];
  state.consecutiveErrors = 0;
  playSongAtIndex(index);
}

async function playSongAtIndex(index) {
  const song = state.queue[index];
  if (!song) return;

  state.queueIndex = index;
  state.currentSong = song;
  state.previewFallbackUsed = false;
  state.playbackSource = "idle";

  // Stop any prior playback and reset UI immediately
  stopProgressPolling();
  stopLyricsPolling();
  state.isPlaying = false;
  setPlayButtonState("buffering");
  dom.ytCard.classList.add("is-loading");
  dom.npSourceBadge.textContent = "Loading...";
  state.previewAudio.pause();
  state.previewAudio.currentTime = 0;
  if (state.player && state.playerReady && typeof state.player.stopVideo === "function") {
    state.player.stopVideo();
  }

  updateNowPlayingUI(song);
  highlightPlayingCards(song.id);
  recordPlayHistory(song);

  resetLyricsState(song);
  if (state.npMode === "lyrics") {
    fetchLyricsForSong(song);
  }

  // Never play preview at start — resolve and start YouTube from 0:00
  try {
    const videoId = await resolveYouTubeVideoId(song);
    if (state.currentSong?.id !== song.id) return; // User switched songs while loading

    if (!videoId) {
      dom.ytCard.classList.remove("is-loading");
      startPreviewFallback(song, {
        title: "Track Not Found",
        message: `Could not find "${song.title}" on YouTube.`,
      });
      return;
    }

    if (state.player && state.playerReady) {
      state.player.loadVideoById({ videoId, startSeconds: 0 });
    } else {
      state.pendingVideoId = videoId;
    }
  } catch (err) {
    if (state.currentSong?.id !== song.id) return;
    dom.ytCard.classList.remove("is-loading");
    startPreviewFallback(song, err);
  }
}

async function resolveYouTubeVideoId(song) {
  if (song.isYouTubeDirect && song.youtubeVideoId) {
    state.currentCandidates = [song.youtubeVideoId];
    state.currentCandidateIndex = 0;
    return song.youtubeVideoId;
  }

  const cacheKey = `${YT_VID_CACHE_PREFIX}${song.id}`;
  const candsKey = `${YT_CANDIDATES_CACHE_PREFIX}${song.id}`;
  try {
    const cachedVid = localStorage.getItem(cacheKey);
    const cachedCands = JSON.parse(localStorage.getItem(candsKey) || "[]");
    if (cachedVid) {
      state.currentCandidates =
        Array.isArray(cachedCands) && cachedCands.length > 0
          ? cachedCands
          : [cachedVid];
      const idx = state.currentCandidates.indexOf(cachedVid);
      state.currentCandidateIndex = idx >= 0 ? idx : 0;
      return cachedVid;
    }
  } catch {
    // Ignore
  }

  if (!isApiKeyConfigured()) {
    throw {
      title: "YouTube API Key Needed",
      message: "Add your YouTube API key in script.js",
    };
  }

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw {
      title: "No Internet Connection",
      message: "You are offline. Reconnect to play full songs from YouTube.",
    };
  }

  const primaryRanked = await searchAndScoreYouTube(
    song,
    `${song.title} ${song.artist} topic`
  );

  let combinedRanked = [...primaryRanked];
  const topPrimaryScore = primaryRanked[0]?.score ?? -999;

  if (primaryRanked.length === 0 || topPrimaryScore < 3) {
    const fallbackRanked = await searchAndScoreYouTube(
      song,
      `${song.title} ${song.artist} official audio`
    );
    combinedRanked = mergeRankedCandidates(primaryRanked, fallbackRanked);
  }

  if (combinedRanked.length === 0) {
    throw {
      title: "Track Not Found",
      message: `Could not find "${song.title}" on YouTube.`,
    };
  }

  const candidateIds = combinedRanked.map((c) => c.videoId);
  const chosenId = candidateIds[0];
  state.currentCandidates = candidateIds;
  state.currentCandidateIndex = 0;

  try {
    localStorage.setItem(cacheKey, chosenId);
    localStorage.setItem(candsKey, JSON.stringify(candidateIds));
    updateProfileUI();
  } catch {
    // Ignore storage full
  }

  return chosenId;
}

function mergeRankedCandidates(listA, listB) {
  const byId = new Map();
  [...listA, ...listB].forEach((item) => {
    const existing = byId.get(item.videoId);
    if (!existing || item.score > existing.score) {
      byId.set(item.videoId, item);
    }
  });
  return [...byId.values()].sort((a, b) => b.score - a.score);
}

async function handleWrongSong() {
  const song = state.currentSong;
  if (!song) return;

  dom.wrongSongBtn.disabled = true;
  try {
    let candidates = state.currentCandidates;
    let nextIndex = state.currentCandidateIndex + 1;

    // If we have exhausted cached candidates (or had <=1), try fetching alternate audio search
    if (nextIndex >= candidates.length) {
      if (!isApiKeyConfigured()) {
        showToast("Add your YouTube API key in script.js");
        return;
      }
      const altRanked = await searchAndScoreYouTube(
        song,
        `${song.title} ${song.artist} official audio`
      );
      const existingSet = new Set(candidates);
      const newIds = altRanked.map((c) => c.videoId).filter((id) => !existingSet.has(id));
      if (newIds.length > 0) {
        candidates = [...candidates, ...newIds];
        state.currentCandidates = candidates;
      }
    }

    if (candidates.length <= 1) {
      showToast("No alternate matches found");
      return;
    }

    if (nextIndex >= candidates.length) {
      nextIndex = 0; // Wrap around if user keeps cycling
    }

    const nextVideoId = candidates[nextIndex];
    state.currentCandidateIndex = nextIndex;

    try {
      localStorage.setItem(`${YT_VID_CACHE_PREFIX}${song.id}`, nextVideoId);
      localStorage.setItem(
        `${YT_CANDIDATES_CACHE_PREFIX}${song.id}`,
        JSON.stringify(candidates)
      );
    } catch {
      // Ignore storage error
    }

    dom.ytCard.classList.add("is-loading");
    setPlayButtonState("buffering");
    dom.npSourceBadge.textContent = `Alt match ${nextIndex + 1}/${candidates.length}`;
    if (state.player && state.playerReady) {
      state.player.loadVideoById({ videoId: nextVideoId, startSeconds: 0 });
    } else {
      state.pendingVideoId = nextVideoId;
    }
    showToast(`Playing alternate match (${nextIndex + 1}/${candidates.length})`);
  } catch (err) {
    dom.ytCard.classList.remove("is-loading");
    setPlayButtonState("play");
    showToast(err.message || "Could not load alternate match");
  } finally {
    dom.wrongSongBtn.disabled = false;
  }
}

async function searchAndScoreYouTube(song, query) {
  const searchParams = new URLSearchParams({
    part: "snippet",
    q: query,
    type: "video",
    videoCategoryId: "10",
    maxResults: "5",
    key: API_KEY,
  });

  let searchRes;
  try {
    searchRes = await fetch(`${YT_SEARCH_URL}?${searchParams.toString()}`);
  } catch {
    throw {
      title: "No Internet Connection",
      message: "Could not reach YouTube to load the full track.",
    };
  }

  const searchData = await searchRes.json().catch(() => null);
  if (!searchRes.ok) {
    throw classifyYouTubeError(searchRes.status, searchData);
  }

  const videoIds = (searchData?.items || [])
    .map((item) => item?.id?.videoId)
    .filter(Boolean);

  if (videoIds.length === 0) return [];

  const videosParams = new URLSearchParams({
    part: "contentDetails,snippet",
    id: videoIds.join(","),
    key: API_KEY,
  });

  let videosRes;
  try {
    videosRes = await fetch(`${YT_VIDEOS_URL}?${videosParams.toString()}`);
  } catch {
    throw {
      title: "No Internet Connection",
      message: "Could not fetch track details from YouTube.",
    };
  }

  const videosData = await videosRes.json().catch(() => null);
  if (!videosRes.ok) {
    throw classifyYouTubeError(videosRes.status, videosData);
  }

  const items = videosData?.items || [];
  if (items.length === 0) {
    return videoIds.map((videoId) => ({ videoId, score: 0 }));
  }

  return items
    .map((videoItem, idx) => ({
      videoId: videoItem.id,
      score: scoreYouTubeCandidate(song, videoItem),
      order: idx,
    }))
    .sort((a, b) => b.score - a.score || a.order - b.order);
}

function scoreYouTubeCandidate(song, videoItem) {
  let score = 0;

  // +5 if YouTube duration is within 5 seconds of iTunes trackTimeMillis
  const itunesSeconds = Number(song.durationMs) > 0 ? Number(song.durationMs) / 1000 : 0;
  const ytSeconds = parseIsoDurationSeconds(videoItem?.contentDetails?.duration || "");
  if (itunesSeconds > 0 && ytSeconds > 0 && Math.abs(ytSeconds - itunesSeconds) <= 5) {
    score += 5;
  }

  // +3 if channel ends with "- Topic" or matches an official music label
  const channel = (videoItem?.snippet?.channelTitle || "").trim().toLowerCase();
  const isTopicChannel = channel.endsWith("- topic");
  const isOfficialLabel = OFFICIAL_LABELS.some((label) => channel.includes(label));
  if (isTopicChannel || isOfficialLabel) {
    score += 3;
  }

  // -10 if YouTube title contains unwanted keywords not present in the iTunes title
  const ytTitle = (videoItem?.snippet?.title || "").toLowerCase();
  const itunesTitle = (song.title || "").toLowerCase();
  const hasPenaltyWord = PENALTY_KEYWORDS.some((word) => {
    const regex = new RegExp(`\\b${word}\\b`, "i");
    return regex.test(ytTitle) && !regex.test(itunesTitle);
  });
  if (hasPenaltyWord) {
    score -= 10;
  }

  return score;
}

function parseIsoDurationSeconds(isoDuration) {
  if (!isoDuration) return 0;
  const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/i);
  if (!match) return 0;
  const hours = Number(match[1] || 0);
  const minutes = Number(match[2] || 0);
  const seconds = Number(match[3] || 0);
  return hours * 3600 + minutes * 60 + seconds;
}

function classifyYouTubeError(status, data) {
  const firstErr = data?.error?.errors?.[0] || {};
  const reason = (firstErr.reason || "").toLowerCase();
  const msg = (data?.error?.message || "").toLowerCase();

  if (
    reason === "quotaexceeded" ||
    reason === "dailylimitexceeded" ||
    reason === "ratelimitexceeded" ||
    msg.includes("quota")
  ) {
    return {
      title: "YouTube Quota Exceeded",
      message:
        "Daily YouTube Data API quota exceeded. Previously played songs and 30s previews still work.",
    };
  }

  if (
    reason === "keyinvalid" ||
    msg.includes("api key not valid") ||
    msg.includes("api_key_invalid") ||
    status === 400
  ) {
    return {
      title: "Invalid YouTube API Key",
      message:
        "Your API_KEY in script.js is invalid. Verify it in Google Cloud Console with YouTube Data API v3 enabled.",
    };
  }

  return {
    title: `YouTube Error (${status})`,
    message: data?.error?.message || "Unable to load track from YouTube.",
  };
}

function crossfadeBackgroundArtwork(artworkUrl) {
  const nextIsB = state.activeBgLayer === "a";
  const incoming = nextIsB ? dom.npBgB : dom.npBgA;
  const outgoing = nextIsB ? dom.npBgA : dom.npBgB;

  incoming.style.backgroundImage = artworkUrl ? `url("${artworkUrl}")` : "none";
  incoming.classList.add("is-visible");
  outgoing.classList.remove("is-visible");
  state.activeBgLayer = nextIsB ? "b" : "a";
}

function applyBlobPalette(colors) {
  if (!dom.lyricsBlobs || !Array.isArray(colors) || colors.length < 3) return;
  dom.lyricsBlobs.style.setProperty("--blob-1", colors[0]);
  dom.lyricsBlobs.style.setProperty("--blob-2", colors[1]);
  dom.lyricsBlobs.style.setProperty("--blob-3", colors[2]);
}

function extractPaletteFromArtwork(artworkUrl, songId) {
  const fallback = ["#f0508a", "#b83fc9", "#6d28d9"];
  applyBlobPalette(fallback);
  if (!artworkUrl) return;

  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    if (state.currentSong?.id !== songId) return;
    try {
      const canvas = document.createElement("canvas");
      const size = 24;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, size, size);
      const data = ctx.getImageData(0, 0, size, size).data;

      const buckets = new Map();
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        if (lum < 28 || lum > 235) continue;

        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const satWeight = 1 + (maxC - minC) / 64;

        // Quantize to 24-step buckets to find dominant color regions
        const qr = Math.round(r / 32) * 32;
        const qg = Math.round(g / 32) * 32;
        const qb = Math.round(b / 32) * 32;
        const key = `${qr},${qg},${qb}`;
        const prev = buckets.get(key) || { score: 0, rSum: 0, gSum: 0, bSum: 0, count: 0 };
        prev.score += satWeight;
        prev.rSum += r;
        prev.gSum += g;
        prev.bSum += b;
        prev.count += 1;
        buckets.set(key, prev);
      }

      const sorted = [...buckets.values()].sort((a, b) => b.score - a.score);
      const picked = [];
      for (const entry of sorted) {
        const r = Math.round(entry.rSum / entry.count);
        const g = Math.round(entry.gSum / entry.count);
        const b = Math.round(entry.bSum / entry.count);
        const tooClose = picked.some(
          (p) => Math.hypot(p.r - r, p.g - g, p.b - b) < 55
        );
        if (!tooClose) {
          picked.push({ r, g, b });
          if (picked.length === 3) break;
        }
      }

      if (picked.length > 0) {
        const cssColors = picked.map((c) => `rgb(${c.r}, ${c.g}, ${c.b})`);
        while (cssColors.length < 3) {
          cssColors.push(fallback[cssColors.length]);
        }
        applyBlobPalette(cssColors);
      }
    } catch {
      applyBlobPalette(fallback);
    }
  };
  img.onerror = () => applyBlobPalette(fallback);
  img.src = artworkUrl;
}

function updateNowPlayingUI(song) {
  dom.miniPlayer.classList.remove("is-hidden");
  bindCoverElement(dom.miniThumb, dom.miniThumbWrap, song);
  dom.miniTitle.textContent = song.title;
  dom.miniArtist.textContent = song.artist;

  const primaryCover = getPrimaryCoverUrl(song);
  crossfadeBackgroundArtwork(primaryCover);
  extractPaletteFromArtwork(primaryCover, song.id);
  bindCoverElement(dom.npCoverImg, dom.npCoverStage, song);
  dom.npTitle.textContent = song.title;
  dom.npArtist.textContent = song.artist;
  if (song.album) {
    dom.npAlbum.textContent = song.album;
    dom.npAlbum.hidden = false;
  } else {
    dom.npAlbum.textContent = "";
    dom.npAlbum.hidden = true;
  }

  const saved = isFavorited(song.id);
  dom.npFavBtn.classList.toggle("is-favorited", saved);
  dom.npFavBtn.setAttribute("aria-pressed", String(saved));

  dom.miniProgressFill.style.width = "0%";
  dom.npSeekFill.style.width = "0%";
  dom.npSeekBar.setAttribute("aria-valuenow", "0");
  dom.npCurrentTime.textContent = "0:00";
  dom.npTotalTime.textContent = "0:00";
}

function highlightPlayingCards(songId) {
  document.querySelectorAll("[data-song-id]").forEach((el) => {
    el.classList.toggle("is-playing", el.dataset.songId === songId);
  });
}

function openNowPlaying() {
  if (!state.currentSong || state.isNowPlayingOpen) return;
  state.isNowPlayingOpen = true;
  dom.nowPlayingScreen.classList.add("is-open");
  dom.nowPlayingScreen.setAttribute("aria-hidden", "false");
  try {
    window.history.pushState(
      { swaraDepth: state.screenStack.length, swaraNowPlaying: true },
      ""
    );
  } catch {
    // Ignore
  }
}

function closeNowPlaying({ fromPopState = false, silentHistory = false } = {}) {
  if (!state.isNowPlayingOpen) return;
  if (!fromPopState && !silentHistory && window.history.state?.swaraNowPlaying) {
    window.history.back();
    return;
  }
  state.isNowPlayingOpen = false;
  dom.nowPlayingScreen.classList.remove("is-open");
  dom.nowPlayingScreen.setAttribute("aria-hidden", "true");
}

function togglePlayPause() {
  if (!state.currentSong) return;

  if (state.playbackSource === "youtube" && state.player && state.playerReady) {
    if (state.isPlaying) {
      state.player.pauseVideo();
    } else {
      state.player.playVideo();
    }
  } else if (state.playbackSource === "preview") {
    if (state.previewAudio.paused) {
      state.previewAudio.play().catch(() => {});
    } else {
      state.previewAudio.pause();
    }
  }
}

function playNext(isAuto = false) {
  if (state.queue.length === 0) return;
  const nextIdx = (state.queueIndex + 1) % state.queue.length;
  if (isAuto && state.queue.length === 1) {
    playSongAtIndex(0);
    return;
  }
  playSongAtIndex(nextIdx);
}

function playPrevious() {
  if (state.queue.length === 0) return;
  const current = getActivePlaybackTimes().current;
  if (current > 4) {
    seekActivePlayer(0);
    return;
  }
  const prevIdx = (state.queueIndex - 1 + state.queue.length) % state.queue.length;
  playSongAtIndex(prevIdx);
}

function getActivePlaybackTimes() {
  if (state.playbackSource === "youtube" && state.player && state.playerReady) {
    return {
      current: Number(state.player.getCurrentTime?.() || 0),
      duration: Number(state.player.getDuration?.() || 0),
    };
  }
  if (state.playbackSource === "preview") {
    return {
      current: Number(state.previewAudio.currentTime || 0),
      duration: Number(state.previewAudio.duration || 0),
    };
  }
  return { current: 0, duration: 0 };
}

function seekActivePlayer(seconds) {
  if (state.playbackSource === "youtube" && state.player && state.playerReady) {
    state.player.seekTo(seconds, true);
  } else if (state.playbackSource === "preview") {
    state.previewAudio.currentTime = seconds;
  }
  updateProgress();
  syncLyricsToCurrentTime();
}

const PLAY_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.5 5.5v13l10.5-6.5L8.5 5.5z" /></svg>';
const PAUSE_ICON_SVG =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.2" /><rect x="13.5" y="5" width="4" height="14" rx="1.2" /></svg>';
const BUFFERING_SPINNER_HTML = '<span class="btn-spinner" aria-hidden="true"></span>';

function setPlayButtonState(mode) {
  state.playButtonState = mode;
  let markup = PLAY_ICON_SVG;
  let label = "Play";

  if (mode === "pause") {
    markup = PAUSE_ICON_SVG;
    label = "Pause";
  } else if (mode === "buffering") {
    markup = BUFFERING_SPINNER_HTML;
    label = "Buffering";
  }

  dom.npPlayBtn.innerHTML = markup;
  dom.npPlayBtn.setAttribute("aria-label", label);
  dom.miniPlayBtn.innerHTML = markup;
  dom.miniPlayBtn.setAttribute("aria-label", label);
}

function startProgressPolling() {
  stopProgressPolling();
  updateProgress();
  state.progressTimer = setInterval(updateProgress, 400);
}

function stopProgressPolling() {
  clearInterval(state.progressTimer);
  state.progressTimer = null;
}

function updateProgress() {
  const { current, duration } = getActivePlaybackTimes();
  if (duration > 0) {
    const pct = Math.min(100, Math.max(0, (current / duration) * 100));
    dom.miniProgressFill.style.width = `${pct}%`;
    dom.npSeekFill.style.width = `${pct}%`;
    dom.npSeekBar.setAttribute("aria-valuenow", String(Math.round(pct)));
  }
  dom.npCurrentTime.textContent = formatTime(current);
  dom.npTotalTime.textContent = formatTime(duration);
}

function handleSeekClick(event) {
  const { duration } = getActivePlaybackTimes();
  if (duration <= 0) return;
  const rect = dom.npSeekBar.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
  seekActivePlayer(duration * ratio);
}

function handleSeekKey(event) {
  const { current, duration } = getActivePlaybackTimes();
  if (duration <= 0) return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    seekActivePlayer(Math.min(duration, current + 5));
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    seekActivePlayer(Math.max(0, current - 5));
  }
}

/* ---------- Three Now Playing Modes & LRCLIB Synced Lyrics ---------- */

function loadNpMode() {
  try {
    const saved = localStorage.getItem(NP_MODE_KEY);
    if (saved === "cover" || saved === "video" || saved === "lyrics") {
      return saved;
    }
  } catch {
    // Ignore
  }
  return "cover";
}

function setNowPlayingMode(mode, { persist = true } = {}) {
  if (mode !== "cover" && mode !== "video" && mode !== "lyrics") {
    mode = "cover";
  }
  state.npMode = mode;

  if (persist) {
    try {
      localStorage.setItem(NP_MODE_KEY, mode);
    } catch {
      // Ignore
    }
  }

  dom.nowPlayingScreen.classList.remove("mode-cover", "mode-video", "mode-lyrics");
  dom.nowPlayingScreen.classList.add(`mode-${mode}`);

  dom.npModeButtons.forEach((btn) => {
    const active = btn.dataset.npMode === mode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  dom.npMain.hidden = mode === "video";
  dom.npCoverStage.hidden = mode !== "cover";
  dom.npLyricsView.hidden = mode !== "lyrics";

  if (mode === "lyrics" && state.currentSong) {
    if (state.lyrics.status === "idle") {
      fetchLyricsForSong(state.currentSong);
    } else if (state.lyrics.status === "synced") {
      startLyricsPolling();
      syncLyricsToCurrentTime();
    }
  } else {
    stopLyricsPolling();
  }
}

function extractMovieName(title, album) {
  const fromMatch = (title || "").match(
    /\(\s*from\s+["'“”]?([^)"'“”]+)["'“”]?\s*\)/i
  );
  if (fromMatch && fromMatch[1]) {
    return fromMatch[1].trim();
  }
  if (album) {
    const cleanedAlbum = album
      .replace(/\(\s*original\s+motion\s+picture\s+soundtrack\s*\)/gi, "")
      .replace(/\(\s*soundtrack\s*\)/gi, "")
      .trim();
    return cleanedAlbum;
  }
  return "";
}

function cleanTrackForLyrics(title, movieName = "") {
  let cleaned = (title || "")
    .replace(/\(\s*from\s+[^)]*\)/gi, " ")
    .replace(/\([^)]*\)/g, " ")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\{[^}]*\}/g, " ");

  if (movieName) {
    const escaped = movieName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    cleaned = cleaned.replace(new RegExp(`[-|:]?\\s*\\b${escaped}\\b`, "gi"), " ");
  }

  return cleaned.replace(/\s+/g, " ").trim();
}

function cleanArtistForLyrics(artist) {
  return (artist || "")
    .split(/,|&|\bfeat\.?\b|\bft\.?\b/i)[0]
    .replace(/\s+/g, " ")
    .trim();
}

function hasSavedSongOffset(songId) {
  try {
    return localStorage.getItem(`${LYRICS_OFFSET_PREFIX}${songId}`) !== null;
  } catch {
    return false;
  }
}

function loadSongOffset(songId) {
  try {
    const raw = localStorage.getItem(`${LYRICS_OFFSET_PREFIX}${songId}`);
    if (raw === null) return 0;
    const num = Number(raw);
    return Number.isFinite(num) ? num : 0;
  } catch {
    return 0;
  }
}

function saveSongOffset(songId, offset) {
  try {
    localStorage.setItem(`${LYRICS_OFFSET_PREFIX}${songId}`, String(offset));
  } catch {
    // Ignore
  }
}

function formatOffset(offset) {
  const rounded = Math.round(offset * 10) / 10;
  if (rounded > 0) return `+${rounded.toFixed(1)}s`;
  if (rounded < 0) return `${rounded.toFixed(1)}s`;
  return "0.0s";
}

function adjustLyricsOffset(delta) {
  if (!state.currentSong) return;
  const next = Math.round((state.lyrics.offsetSeconds + delta) * 10) / 10;
  state.lyrics.offsetSeconds = next;
  dom.offsetValueLabel.textContent = formatOffset(next);
  saveSongOffset(state.currentSong.id, next);
  syncLyricsToCurrentTime();
}

function resetLyricsState(song) {
  stopLyricsPolling();
  if (state.lyricsObserver) {
    state.lyricsObserver.disconnect();
    state.lyricsObserver = null;
  }
  const movieName = extractMovieName(song.title, song.album);
  const trackName = cleanTrackForLyrics(song.title, movieName);
  const artistName = cleanArtistForLyrics(song.artist);
  const savedOffset = loadSongOffset(song.id);

  state.lyrics = {
    status: "idle",
    lines: [],
    rawCandidates: null,
    activeLineIndex: -1,
    offsetSeconds: savedOffset,
    trackName,
    artistName,
  };

  dom.offsetValueLabel.textContent = formatOffset(savedOffset);
  dom.offsetControl.hidden = true;
  dom.lyricsTimingNote.hidden = true;
  dom.retryTrackInput.value = trackName;
  dom.retryArtistInput.value = artistName;
  dom.lyricsRetryForm.hidden = true;
  dom.lyricsStatusLabel.textContent = "Tap Lyrics to load";
  dom.lyricsContent.innerHTML = "";
}

function getTargetVideoDuration(song) {
  if (state.playbackSource === "youtube" && state.player && state.playerReady) {
    const ytDur = Number(state.player.getDuration?.() || 0);
    if (ytDur > 0) return ytDur;
  }
  return Number(song?.durationMs) > 0 ? Number(song.durationMs) / 1000 : 0;
}

async function queryLrclib(paramsObj) {
  const params = new URLSearchParams();
  Object.entries(paramsObj).forEach(([k, v]) => {
    if (v) params.set(k, v);
  });
  const res = await fetch(`${LRCLIB_SEARCH_URL}?${params.toString()}`);
  if (!res.ok) return [];
  const data = await res.json().catch(() => []);
  return Array.isArray(data) ? data : [];
}

function findClosestSyncedCandidate(candidates, targetDuration) {
  const syncedList = (candidates || []).filter((c) => Boolean(c?.syncedLyrics));
  if (syncedList.length === 0) return { best: null, diff: Infinity };

  if (targetDuration <= 0) {
    return { best: syncedList[0], diff: 0 };
  }

  let best = syncedList[0];
  let bestDiff =
    Number(best.duration) > 0
      ? Math.abs(Number(best.duration) - targetDuration)
      : Infinity;

  syncedList.forEach((item) => {
    const dur = Number(item.duration);
    if (dur > 0) {
      const diff = Math.abs(dur - targetDuration);
      if (diff < bestDiff) {
        best = item;
        bestDiff = diff;
      }
    }
  });

  return { best, diff: bestDiff };
}

async function fetchLyricsForSong(
  song,
  { overrideTrack = null, overrideArtist = null, bypassCache = false } = {}
) {
  const movieName = extractMovieName(song.title, song.album);
  const trackName =
    overrideTrack !== null
      ? overrideTrack
      : cleanTrackForLyrics(song.title, movieName);
  const artistName =
    overrideArtist !== null
      ? overrideArtist
      : cleanArtistForLyrics(song.artist);

  state.lyrics.trackName = trackName;
  state.lyrics.artistName = artistName;
  dom.retryTrackInput.value = trackName;
  dom.retryArtistInput.value = artistName;
  dom.lyricsTimingNote.hidden = true;

  const cacheKey = `${LYRICS_CACHE_PREFIX}${song.id}`;
  if (!bypassCache) {
    try {
      const cachedRaw = localStorage.getItem(cacheKey);
      if (cachedRaw) {
        const cachedCandidates = JSON.parse(cachedRaw);
        if (Array.isArray(cachedCandidates) && cachedCandidates.length > 0) {
          state.lyrics.rawCandidates = cachedCandidates;
          selectAndRenderLyrics(cachedCandidates, song);
          return;
        }
      }
    } catch {
      // Ignore
    }
  }

  state.lyrics.status = "loading";
  dom.lyricsStatusLabel.textContent = `Searching "${trackName}"...`;
  dom.lyricsContent.innerHTML = `<div class="lyrics-empty-msg">Fetching lyrics...</div>`;

  try {
    // Query in order: (a) track_name + artist_name, (b) q=clean title + movie, (c) q=clean title
    const resA = await queryLrclib({
      track_name: trackName,
      artist_name: artistName,
    });
    let candidates = [...resA];

    if (movieName && overrideTrack === null) {
      const resB = await queryLrclib({ q: `${trackName} ${movieName}` });
      candidates = mergeLrclibCandidates(candidates, resB);
    }

    if (overrideTrack === null) {
      const resC = await queryLrclib({ q: trackName });
      candidates = mergeLrclibCandidates(candidates, resC);
    } else if (candidates.length === 0 && artistName) {
      const resFallback = await queryLrclib({ q: `${trackName} ${artistName}` });
      candidates = mergeLrclibCandidates(candidates, resFallback);
    }

    if (state.currentSong?.id !== song.id) return;

    if (!candidates || candidates.length === 0) {
      showUnavailableLyrics();
      return;
    }

    const slimCandidates = candidates.slice(0, 15).map((c) => ({
      id: c.id,
      trackName: c.trackName || trackName,
      duration: Number(c.duration) || 0,
      syncedLyrics: c.syncedLyrics || "",
      plainLyrics: c.plainLyrics || "",
    }));

    state.lyrics.rawCandidates = slimCandidates;
    try {
      localStorage.setItem(cacheKey, JSON.stringify(slimCandidates));
      updateProfileUI();
    } catch {
      // Ignore
    }

    selectAndRenderLyrics(slimCandidates, song);
  } catch {
    if (state.currentSong?.id !== song.id) return;
    showUnavailableLyrics("Lyrics not available for this song");
  }
}

function mergeLrclibCandidates(listA, listB) {
  const byKey = new Map();
  [...(listA || []), ...(listB || [])].forEach((item, idx) => {
    const key = item.id || `${item.trackName}:${item.duration}:${idx}`;
    if (!byKey.has(key)) byKey.set(key, item);
  });
  return [...byKey.values()];
}

function buildEstimatedLinesFromPlain(plainText, totalDuration) {
  const textLines = (plainText || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (textLines.length === 0) return [];

  const effectiveDuration = totalDuration > 20 ? totalDuration : 180;
  const startTime = 8;
  const endTime = Math.max(startTime + textLines.length * 2, effectiveDuration - 8);
  const span = endTime - startTime;

  return textLines.map((text, i) => ({
    time: startTime + (i / textLines.length) * span,
    text,
  }));
}

function selectAndRenderLyrics(candidates, song) {
  if (state.currentSong?.id !== song.id) return;

  const targetDuration = getTargetVideoDuration(song);
  const { best: bestSynced, diff } = findClosestSyncedCandidate(candidates, targetDuration);

  // Accept synced result if duration difference is 8 seconds or less
  if (bestSynced && (targetDuration <= 0 || !bestSynced.duration || diff <= 8)) {
    const lines = parseLrcLyrics(bestSynced.syncedLyrics);
    if (lines.length > 0) {
      state.lyrics.status = "synced";
      state.lyrics.lines = lines;
      state.lyrics.activeLineIndex = -1;

      if (diff > 2 && !hasSavedSongOffset(song.id)) {
        state.lyrics.offsetSeconds = 0;
      } else {
        state.lyrics.offsetSeconds = loadSongOffset(song.id);
      }

      dom.offsetValueLabel.textContent = formatOffset(state.lyrics.offsetSeconds);
      dom.offsetControl.hidden = false;
      dom.lyricsTimingNote.hidden = true;
      dom.lyricsRetryForm.hidden = true;
      dom.lyricsStatusLabel.textContent = `Synced • ${bestSynced.trackName || state.lyrics.trackName}`;
      renderSyncedLyrics(lines);
      if (state.npMode === "lyrics") {
        startLyricsPolling();
        syncLyricsToCurrentTime();
      }
      return;
    }
  }

  // No acceptable synced result -> use plainLyrics with estimated timing (8s to duration-8s)
  const plainCandidate = candidates.find((c) => c.plainLyrics);
  if (plainCandidate?.plainLyrics) {
    const estLines = buildEstimatedLinesFromPlain(plainCandidate.plainLyrics, targetDuration);
    if (estLines.length > 0) {
      state.lyrics.status = "synced";
      state.lyrics.lines = estLines;
      state.lyrics.activeLineIndex = -1;
      state.lyrics.offsetSeconds = 0;
      dom.offsetControl.hidden = true;
      dom.lyricsTimingNote.hidden = false;
      dom.lyricsTimingNote.textContent = "Approximate timing";
      dom.lyricsRetryForm.hidden = true;
      dom.lyricsStatusLabel.textContent = `Estimated • ${plainCandidate.trackName || state.lyrics.trackName}`;
      renderSyncedLyrics(estLines);
      if (state.npMode === "lyrics") {
        startLyricsPolling();
        syncLyricsToCurrentTime();
      }
      return;
    }
  }

  showUnavailableLyrics();
}

function parseLrcLyrics(lrcText) {
  const lines = [];

  lrcText.split(/\r?\n/).forEach((rawLine) => {
    const tags = [...rawLine.matchAll(/\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g)];
    if (tags.length === 0) return;

    const text = rawLine.replace(/\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g, "").trim();
    if (!text) return;

    tags.forEach((m) => {
      const minutes = Number(m[1]);
      const secs = Number(m[2]);
      const fraction = m[3] || "0";
      const time = Math.max(0, minutes * 60 + secs + parseFloat("0." + fraction));
      lines.push({ time, text });
    });
  });

  return lines.sort((a, b) => a.time - b.time);
}

function renderSyncedLyrics(lines) {
  if (state.lyricsObserver) {
    state.lyricsObserver.disconnect();
    state.lyricsObserver = null;
  }

  dom.lyricsContent.innerHTML = "";
  const fragment = document.createDocumentFragment();

  const introDots = document.createElement("div");
  introDots.id = "instrumental-dots";
  introDots.className = "instrumental-dots";
  introDots.hidden = true;
  introDots.innerHTML = "<span></span><span></span><span></span>";
  fragment.appendChild(introDots);

  lines.forEach((line, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lyric-line is-d3";

    const inner = document.createElement("span");
    inner.className = "lyric-line-inner";
    inner.textContent = line.text;
    btn.appendChild(inner);

    btn.addEventListener("click", (event) => {
      spawnLyricRipple(btn, event);
      seekActivePlayer(line.time);
      if (!state.isPlaying) {
        togglePlayPause();
      }
      setActiveLyricLine(index);
    });
    fragment.appendChild(btn);
  });

  dom.lyricsContent.appendChild(fragment);
  observeLyricLines();
}

function observeLyricLines() {
  const nodes = dom.lyricsContent.querySelectorAll(".lyric-line");
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("in-view"));
    return;
  }

  state.lyricsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      });
    },
    { root: dom.lyricsScrollContainer, threshold: 0.08 }
  );

  nodes.forEach((node) => state.lyricsObserver.observe(node));
}

function spawnLyricRipple(btn, event) {
  const ripple = document.createElement("span");
  ripple.className = "lyric-ripple";
  const rect = btn.getBoundingClientRect();
  const x = (event.clientX || rect.left + rect.width / 2) - rect.left;
  const y = (event.clientY || rect.top + rect.height / 2) - rect.top;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 520);
}

function showUnavailableLyrics(message = "Lyrics not available for this song") {
  stopLyricsPolling();
  state.lyrics.status = "empty";
  dom.offsetControl.hidden = true;
  dom.lyricsTimingNote.hidden = true;
  dom.lyricsStatusLabel.textContent = "No lyrics found";
  dom.lyricsRetryForm.hidden = false;
  dom.lyricsContent.innerHTML = `<div class="lyrics-empty-msg">${message}</div>`;
}

function startLyricsPolling() {
  stopLyricsPolling();
  state.lyricsTimer = setInterval(syncLyricsToCurrentTime, 200);
  startSweepLoop();
}

function stopLyricsPolling() {
  clearInterval(state.lyricsTimer);
  state.lyricsTimer = null;
  stopSweepLoop();
}

function startSweepLoop() {
  stopSweepLoop();
  const tick = () => {
    updateKaraokeSweepAndDots();
    if (state.npMode === "lyrics" && state.lyrics.status === "synced" && state.isPlaying) {
      state.sweepRafId = requestAnimationFrame(tick);
    } else {
      state.sweepRafId = null;
    }
  };
  if (state.npMode === "lyrics" && state.lyrics.status === "synced" && state.isPlaying) {
    state.sweepRafId = requestAnimationFrame(tick);
  }
}

function stopSweepLoop() {
  if (state.sweepRafId !== null) {
    cancelAnimationFrame(state.sweepRafId);
    state.sweepRafId = null;
  }
}

function updateKaraokeSweepAndDots() {
  const lines = state.lyrics.lines;
  if (!lines || lines.length === 0) return;

  const current = getActivePlaybackTimes().current + state.lyrics.offsetSeconds;
  const idx = state.lyrics.activeLineIndex;
  const dots = document.getElementById("instrumental-dots");

  // Intro gap > 6s before first line
  if (idx < 0) {
    if (dots) {
      const showIntro = lines[0].time > 6 && current < lines[0].time;
      if (showIntro && dots.parentElement !== dom.lyricsContent) {
        dom.lyricsContent.prepend(dots);
      }
      dots.hidden = !showIntro;
    }
    return;
  }

  const line = lines[idx];
  const nextLine = lines[idx + 1];
  const duration = getActivePlaybackTimes().duration;
  const lineEnd = nextLine ? nextLine.time : Math.max(line.time + 4, duration || line.time + 5);
  const span = Math.max(0.4, lineEnd - line.time);
  const progressPct = Math.min(100, Math.max(0, ((current - line.time) / span) * 100));

  const activeInner = dom.lyricsContent.querySelector(".lyric-line.is-active .lyric-line-inner");
  if (activeInner) {
    activeInner.style.setProperty("--sweep", `${progressPct.toFixed(1)}%`);
  }

  // Instrumental gap > 6 seconds between current and next line
  if (dots) {
    const gap = nextLine ? nextLine.time - line.time : 0;
    const inGap = gap > 6 && current > line.time + 3.5 && current < nextLine.time - 0.5;
    if (inGap) {
      const activeBtn = dom.lyricsContent.querySelector(".lyric-line.is-active");
      if (activeBtn && activeBtn.nextElementSibling !== dots) {
        activeBtn.insertAdjacentElement("afterend", dots);
      }
      dots.hidden = false;
    } else {
      dots.hidden = true;
    }
  }
}

function findActiveLineIndex(lines, targetTime) {
  let lo = 0;
  let hi = lines.length - 1;
  let ans = -1;

  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (lines[mid].time <= targetTime) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return ans;
}

function syncLyricsToCurrentTime() {
  if (state.npMode !== "lyrics" || state.lyrics.status !== "synced") return;

  const currentTime = getActivePlaybackTimes().current;
  const activeIdx = findActiveLineIndex(
    state.lyrics.lines,
    currentTime + state.lyrics.offsetSeconds
  );

  if (activeIdx !== state.lyrics.activeLineIndex) {
    setActiveLyricLine(activeIdx);
  }
}

function smoothScrollToCenter(container, targetEl, durationMs = 500) {
  if (state.scrollRafId !== null) {
    cancelAnimationFrame(state.scrollRafId);
    state.scrollRafId = null;
  }

  const startTop = container.scrollTop;
  const targetTop = Math.max(
    0,
    targetEl.offsetTop - container.clientHeight / 2 + targetEl.clientHeight / 2
  );
  const delta = targetTop - startTop;
  if (Math.abs(delta) < 2) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    container.scrollTop = targetTop;
    return;
  }

  const startTime = performance.now();
  const step = (now) => {
    const elapsed = now - startTime;
    const t = Math.min(1, elapsed / durationMs);
    const eased = 1 - Math.pow(1 - t, 3); // ease-out
    container.scrollTop = startTop + delta * eased;
    if (t < 1) {
      state.scrollRafId = requestAnimationFrame(step);
    } else {
      state.scrollRafId = null;
    }
  };
  state.scrollRafId = requestAnimationFrame(step);
}

function setActiveLyricLine(index) {
  state.lyrics.activeLineIndex = index;
  const nodes = dom.lyricsContent.querySelectorAll(".lyric-line");
  nodes.forEach((node, idx) => {
    const dist = index >= 0 ? Math.abs(idx - index) : 99;
    node.classList.toggle("is-active", idx === index);
    node.classList.toggle("is-d1", dist === 1);
    node.classList.toggle("is-d2", dist === 2);
    node.classList.toggle("is-d3", dist >= 3);
    if (idx < index) {
      const inner = node.querySelector(".lyric-line-inner");
      if (inner) inner.style.setProperty("--sweep", "100%");
    } else if (idx > index) {
      const inner = node.querySelector(".lyric-line-inner");
      if (inner) inner.style.setProperty("--sweep", "0%");
    }
  });

  if (index >= 0 && nodes[index]) {
    smoothScrollToCenter(dom.lyricsScrollContainer, nodes[index], 500);
    pulseLyricsBlobs();
  }
  updateKaraokeSweepAndDots();
}

function pulseLyricsBlobs() {
  if (!dom.lyricsBlobs) return;
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  clearTimeout(state.blobPulseTimer);
  dom.lyricsBlobs.classList.add("is-pulsing");
  state.blobPulseTimer = setTimeout(() => {
    dom.lyricsBlobs.classList.remove("is-pulsing");
  }, 420);
}

/* ---------- UI Helpers ---------- */

function showError(title, message) {
  const cleanMessage = String(message || "").trim();
  if (!cleanMessage) {
    hideError();
    return;
  }
  dom.errorTitle.textContent = String(title || "Error").trim() || "Error";
  dom.errorMessage.textContent = cleanMessage;
  dom.errorBanner.hidden = false;
}

function hideError() {
  dom.errorTitle.textContent = "";
  dom.errorMessage.textContent = "";
  dom.errorBanner.hidden = true;
}

function showToast(message) {
  clearTimeout(state.toastTimer);
  dom.toast.textContent = message;
  dom.toast.hidden = false;
  state.toastTimer = setTimeout(() => {
    dom.toast.hidden = true;
  }, 2600);
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

init();
