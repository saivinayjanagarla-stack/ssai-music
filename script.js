const API_KEY = "AIzaSyCLSvVjeJkynT6AtI_6ozcceDCOSJQdbXk";
const ENABLE_LYRICS = true;
const GOOGLE_CLIENT_ID = "912116604015-o8215298qm8ghc9t6md1k5hvfhrmcmon.apps.googleusercontent.com";
const PLAYLIST_COVER_MODE = "single";
const RECENT_MIN_LISTEN = 0.9;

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
const ALBUM_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const PLAYLIST_COVER_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const YT_PLAYLIST_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const CLASSICS_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const TRENDING_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const YT_FALLBACK_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
const YT_META_MATCH_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const MAX_CONCURRENT_REQUESTS = 6;
const SEARCH_TIMEOUT_MS = 4500;
const DEEZER_TIMEOUT_MS = 6000;
const ITUNES_PLAYLIST_MIN_SONGS = 15;
const CUSTOM_PLAYLIST_MIN_SONGS = 10;
const MIN_HOME_ITEMS = 3;

const PREFERRED_CHANNELS = [
  "SVC Recording Company",
  "Aditya Music",
  "Lahari Music",
  "Amulya DJ Songs",
  "Saregama",
  "T-Series Telugu",
  "Sony Music South",
  "Think Music",
  "Zee Music",
];

const YT_LABEL_CHANNELS_BY_LANG = {
  Telugu: [
    "aditya music",
    "lahari music",
    "t-series telugu",
    "saregama telugu",
    "mango music",
    "sony music south",
  ],
  Tamil: ["think music", "sony music south", "saregama tamil", "lahari music"],
  Hindi: ["t-series", "zee music company", "tips official", "sony music india", "saregama music"],
};

const MELODY_SINGERS_BY_LANG = {
  Telugu: ["Sid Sriram", "Chinmayi", "Karthik", "Hariharan", "S. P. Balasubrahmanyam", "Sunitha", "Shreya Ghoshal"],
  Tamil: ["Hariharan", "Karthik", "Chinmayi", "Sid Sriram", "S. P. Balasubrahmanyam"],
  Hindi: ["Arijit Singh", "Shreya Ghoshal", "Atif Aslam", "Jubin Nautiyal"],
  English: ["Ed Sheeran", "Adele", "Sam Smith"],
};

const YT_EXCLUDED_TITLE_WORDS = [
  "nonstop",
  "non stop",
  "jukebox",
  "full album",
  "hour",
  "hours",
  "compilation",
  "status",
  "shorts",
  "reaction",
];

const ITUNES_CACHE_PREFIX = "swara_itunes_v6:";
const DEEZER_CACHE_PREFIX = "swara_deezer_v1:";
const SEARCH_CACHE_PREFIX = "swara_search_v1:";
const LOOKUP_CACHE_PREFIX = "swara_lookup_v1:";
const ALBUM_CACHE_PREFIX = "swara_album_24h_v1:";
const PLAYLIST_CACHE_PREFIX = "swara_playlist_v2:";
const YT_PLAYLIST_CACHE_PREFIX = "ssai_yt_playlist_7d_v1:";
const PLAYLIST_COVER_CACHE_PREFIX = "ssai_pl_cover_24h_v1:";
const CLASSICS_CACHE_KEY = "ssai_classics_7d_v1";
const APPLE_TRENDING_CACHE_KEY = "ssai_apple_trending_6h_v1";
const YT_TRENDING_CACHE_KEY = "ssai_yt_trending_6h_v1";
const HOME_SNAPSHOT_PREFIX = "swara_home_swr_v1:";
const ARTIST_META_CACHE_PREFIX = "swara_artist_meta_v1:";
const YT_FALLBACK_CACHE_PREFIX = "swara_yt_search_v1:";
const YT_META_MATCH_CACHE_PREFIX = "swara_yt_match_v1:";
const YT_VID_CACHE_PREFIX = "swara_yt_vid_v3:";
const YT_CANDIDATES_CACHE_PREFIX = "swara_yt_cands_v4:";
const YT_OAUTH_SCOPE = "https://www.googleapis.com/auth/youtube.readonly";
const YT_OAUTH_SESSION_KEY = "ssai_yt_oauth_session_v1";
const YT_IMPORTED_DATA_KEY = "ssai_yt_imported_data_v1";
const LYRICS_CACHE_PREFIX = "swara_lyrics_v5:";
const LYRICS_OFFSET_PREFIX = "swara_lyrics_offset_v1:";
const NP_MODE_KEY = "swara_np_mode_v1";
const HISTORY_KEY = "swara_history_v3";
const RECENTLY_PLAYED_KEY = "ssai-recent";
const PREFERRED_LANGUAGES_KEY = "ssai-languages";
const LANG_CONFIRMED_KEY = "ssai-languages-confirmed";
const HOME_LANG_CHIP_SESSION_KEY = "ssai_home_lang_chip_v1";
const FAVORITES_KEY = "swara_favorites_v3";
const SAVED_ALBUMS_KEY = "swara_saved_albums_v1";
const FOLLOWED_ARTISTS_KEY = "swara_followed_artists_v1";
const PICKED_ARTISTS_KEY = "swara_picked_artists_v3";
const MAX_HISTORY = 200;

const BROWSE_CATEGORIES = [
  { id: "trending", title: "Trending", sub: "Top hits now", gradient: "linear-gradient(135deg, rgba(245, 99, 16, 0.22), #121212)" },
  { id: "new", title: "New Releases", sub: "Fresh drops", gradient: "linear-gradient(135deg, rgba(255, 255, 255, 0.08), #121212)" },
  { id: "dj", title: "DJ and Remix", sub: "Club & bass", gradient: "linear-gradient(135deg, rgba(245, 99, 16, 0.16), #121212)" },
  { id: "folk", title: "Folk", sub: "Janapada & roots", gradient: "linear-gradient(135deg, rgba(245, 99, 16, 0.18), #121212)" },
  { id: "mass", title: "Mass Beats", sub: "High energy", gradient: "linear-gradient(135deg, rgba(245, 99, 16, 0.2), #121212)" },
  { id: "love", title: "Love Songs", sub: "Romantic hits", gradient: "linear-gradient(135deg, rgba(255, 255, 255, 0.08), #121212)" },
  { id: "melody", title: "Melody", sub: "Soothing tunes", gradient: "linear-gradient(135deg, rgba(255, 255, 255, 0.07), #121212)" },
  { id: "devotional", title: "Devotional", sub: "Bhakti & peace", gradient: "linear-gradient(135deg, rgba(245, 99, 16, 0.15), #121212)" },
  { id: "party", title: "Party", sub: "Dance floor", gradient: "linear-gradient(135deg, rgba(245, 99, 16, 0.19), #121212)" },
  { id: "sad", title: "Sad Songs", sub: "Heartbreak", gradient: "linear-gradient(135deg, rgba(255, 255, 255, 0.06), #121212)" },
  { id: "90s", title: "90s Hits", sub: "Golden classics", gradient: "linear-gradient(135deg, rgba(245, 99, 16, 0.14), #121212)" },
  { id: "2000s", title: "2000s Hits", sub: "Nostalgia", gradient: "linear-gradient(135deg, rgba(255, 255, 255, 0.08), #121212)" },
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

const memoryCatalogCache = new Map();
const itunesInFlight = new Map();
const deezerInFlight = new Map();
const urlInFlightRequests = new Map();
const searchPoolWaiters = [];
const bgPoolWaiters = [];
const searchIdleWaiters = [];
let activeNetworkRequests = 0;
let activeSearchOperations = 0;
let jsonpSeq = 0;

function isSearchDebugEnabled() {
  try {
    return (
      typeof location !== "undefined" &&
      new URLSearchParams(location.search || "").get("debug") === "1"
    );
  } catch {
    return false;
  }
}

function debugLogSearch(...args) {
  if (!isSearchDebugEnabled()) return;
  console.log("[SSAI Search Debug]", ...args);
}

function beginActiveSearch() {
  activeSearchOperations += 1;
}

function endActiveSearch() {
  activeSearchOperations = Math.max(0, activeSearchOperations - 1);
  if (activeSearchOperations === 0) {
    while (searchIdleWaiters.length > 0) {
      const resolve = searchIdleWaiters.shift();
      resolve();
    }
    flushRequestQueue();
  }
}

function waitForSearchIdleIfNeeded() {
  if (activeSearchOperations === 0) return Promise.resolve();
  return new Promise((resolve) => {
    searchIdleWaiters.push(resolve);
  });
}

function loadPreferredLanguagesState() {
  try {
    const confirmed = localStorage.getItem(LANG_CONFIRMED_KEY) === "1";
    const raw = localStorage.getItem(PREFERRED_LANGUAGES_KEY);
    if (raw === null) {
      return {
        needsOnboarding: true,
        onboardingLanguages: [],
        languages: [...STARTER_LANGUAGES],
      };
    }
    const parsed = JSON.parse(raw);
    const valid = Array.isArray(parsed)
      ? [...new Set(parsed.filter((l) => ALLOWED_LANGUAGES.has(l)))]
      : [];
    if (valid.length === 0) {
      return {
        needsOnboarding: true,
        onboardingLanguages: [],
        languages: [...STARTER_LANGUAGES],
      };
    }
    // Existing users who had all 4 saved by default: show first-time picker once more starting empty
    if (!confirmed && valid.length === STARTER_LANGUAGES.length) {
      return {
        needsOnboarding: true,
        onboardingLanguages: [],
        languages: [...STARTER_LANGUAGES],
      };
    }
    return {
      needsOnboarding: false,
      onboardingLanguages: [...valid],
      languages: valid,
    };
  } catch {
    return {
      needsOnboarding: true,
      onboardingLanguages: [],
      languages: [...STARTER_LANGUAGES],
    };
  }
}

function loadSessionHomeLanguage(preferredList) {
  try {
    const saved = sessionStorage.getItem(HOME_LANG_CHIP_SESSION_KEY);
    if (!saved || saved === "All") return "All";
    if (preferredList.includes(saved)) return saved;
  } catch {
    // Ignore
  }
  return "All";
}

const initialLangState = loadPreferredLanguagesState();

const state = {
  activeNav: "home", // "home" | "search" | "library" | "profile"
  libraryTab: "songs", // "songs" | "albums" | "artists"
  preferredLanguages: initialLangState.languages,
  onboardingLanguages: initialLangState.onboardingLanguages,
  profileLangDraft: [...initialLangState.languages],
  needsLangOnboarding: initialLangState.needsOnboarding,
  selectedLanguage: loadSessionHomeLanguage(initialLangState.languages),
  history: loadJsonArray(HISTORY_KEY),
  recentlyPlayed: loadJsonArray(RECENTLY_PLAYED_KEY),
  favorites: loadJsonArray(FAVORITES_KEY),
  savedAlbums: loadJsonArray(SAVED_ALBUMS_KEY),
  followedArtists: loadJsonArray(FOLLOWED_ARTISTS_KEY),
  pickedArtists: loadJsonArray(PICKED_ARTISTS_KEY),
  listenTracker: {
    songId: "",
    listenedSeconds: 0,
    lastTickMs: 0,
    thresholdRecordedForCurrentPlay: false,
    pollTimer: null,
  },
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
  searchDebounceTimer: null,
  searchAbortController: null,
  searchSkeletonTimer: null,
  isPressingSearch: false,
  pendingSearchSongs: null,
  lastSubmittedSearchKey: "",
  searchInFlight: false,
  searchHadError: false,
  artistsTab: {
    group: "All",
    language: initialLangState.languages.length === 1 ? initialLangState.languages[0] : "All",
    usePreferredDefault: true,
    query: "",
  },
  playlistPageState: {
    token: 0,
    recipe: null,
    language: "Telugu",
    songs: [],
    offset: 0,
    chosenCover: null,
    customPlaylist: null,
  },
  seedPlaylistsData: null,
  customPlaylistsData: null,
  hiddenMoodCards: [],
  homeRowObserver: null,
  artistGridObserver: null,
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
  ytOAuthToken: null,
  ytOAuthExpiresAt: 0,
  ytOAuthBusy: false,
  ytAuthStatus: null,
  ytTokenClient: null,
  ytImported: loadImportedYouTubeData(),
  ptrActiveRefresh: false,
  navPillTimer: null,
  navIconPopTimer: null,
  forwardStack: [],
  navBackStack: [],
  navForwardStack: [],
  desktopVolume: 100,
  rightPanelTab: "lyrics",
};

const dom = {
  splashScreen: document.getElementById("splash-screen"),
  splashLogoStage: document.getElementById("splash-logo-stage"),
  splashLogoWrap: document.getElementById("splash-logo-wrap"),
  logoHomeBtn: document.getElementById("logo-home-btn"),
  greetingHomeBtn: document.getElementById("greeting-home-btn"),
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
  viewArtists: document.getElementById("view-artists"),
  viewLibrary: document.getElementById("view-library"),
  viewProfile: document.getElementById("view-profile"),
  homeRows: document.getElementById("home-rows"),

  // Artists Directory
  artistsSearchForm: document.getElementById("artists-search-form"),
  artistsSearchInput: document.getElementById("artists-search-input"),
  artistsSearchClearBtn: document.getElementById("artists-search-clear-btn"),
  artistsGroupChips: document.getElementById("artists-group-chips"),
  artistsLangChips: document.getElementById("artists-lang-chips"),
  artistsGrid: document.getElementById("artists-grid"),
  artistsEmpty: document.getElementById("artists-empty"),

  // Search
  searchForm: document.getElementById("search-form"),
  searchInput: document.getElementById("search-input"),
  clearSearchBtn: document.getElementById("clear-search-btn"),
  searchSuggestions: document.getElementById("search-suggestions"),
  searchCategoriesWrap: document.getElementById("search-categories-wrap"),
  categoryTiles: document.getElementById("category-tiles"),
  searchResultsWrap: document.getElementById("search-results-wrap"),
  searchCorrectionBar: document.getElementById("search-correction-bar"),
  searchCorrectionText: document.getElementById("search-correction-text"),
  searchExactBtn: document.getElementById("search-exact-btn"),
  searchHeading: document.getElementById("search-heading"),
  searchFindingMore: document.getElementById("search-finding-more"),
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
  searchRetryBtn: document.getElementById("search-retry-btn"),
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
  profileLangChips: document.getElementById("profile-lang-chips"),
  profileLangWarning: document.getElementById("profile-lang-warning"),
  langOnboardingModal: document.getElementById("lang-onboarding-modal"),
  onboardingLangChips: document.getElementById("onboarding-lang-chips"),
  onboardingLangSummary: document.getElementById("onboarding-lang-summary"),
  onboardingLangWarning: document.getElementById("onboarding-lang-warning"),
  onboardingContinueBtn: document.getElementById("onboarding-continue-btn"),
  clearRecentBtn: document.getElementById("clear-recent-btn"),
  ytConnectCard: document.getElementById("yt-connect-card"),
  ytDisconnectedPanel: document.getElementById("yt-disconnected-panel"),
  ytConnectBtn: document.getElementById("yt-connect-btn"),
  ytConfigNote: document.getElementById("yt-config-note"),
  ytConnectedPanel: document.getElementById("yt-connected-panel"),
  ytUserName: document.getElementById("yt-user-name"),
  ytImportSummary: document.getElementById("yt-import-summary"),
  ytDisconnectBtn: document.getElementById("yt-disconnect-btn"),
  ytAuthStatus: document.getElementById("yt-auth-status"),
  openPrivacyBtn: document.getElementById("open-privacy-btn"),
  privacySheet: document.getElementById("privacy-sheet"),
  privacyBackBtn: document.getElementById("privacy-back-btn"),
  clearAllDataBtn: document.getElementById("clear-all-data-btn"),

  // Artist, Album & Category Sheets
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

  playlistSheet: document.getElementById("playlist-sheet"),
  playlistBackBtn: document.getElementById("playlist-back-btn"),
  playlistCollage: document.getElementById("playlist-collage"),
  playlistPageTitle: document.getElementById("playlist-page-title"),
  playlistPageSub: document.getElementById("playlist-page-sub"),
  playlistPlayBtn: document.getElementById("playlist-play-btn"),
  playlistShuffleBtn: document.getElementById("playlist-shuffle-btn"),
  playlistTracksList: document.getElementById("playlist-tracks-list"),
  playlistLoadMoreWrap: document.getElementById("playlist-load-more-wrap"),
  playlistLoadMoreBtn: document.getElementById("playlist-load-more-btn"),
  playlistEmpty: document.getElementById("playlist-empty"),

  // Nav, Pull-to-Refresh & Mini Player
  mainScroll: document.getElementById("main-scroll"),
  desktopTopbar: document.getElementById("desktop-topbar"),
  desktopLogoBtn: document.getElementById("desktop-logo-btn"),
  desktopHomeBtn: document.getElementById("desktop-home-btn"),
  desktopBackBtn: document.getElementById("desktop-back-btn"),
  desktopForwardBtn: document.getElementById("desktop-forward-btn"),
  desktopSearchForm: document.getElementById("desktop-search-form"),
  desktopSearchInput: document.getElementById("desktop-search-input"),
  desktopClearSearchBtn: document.getElementById("desktop-clear-search-btn"),
  desktopSearchSuggestions: document.getElementById("desktop-search-suggestions"),
  desktopProfileBtn: document.getElementById("desktop-profile-btn"),
  desktopSidebar: document.getElementById("desktop-sidebar"),
  sidebarNavItems: document.querySelectorAll(".sidebar-nav-item"),
  sidebarMoodsList: document.getElementById("sidebar-moods-list"),
  sidebarArtistsList: document.getElementById("sidebar-artists-list"),
  desktopChipsNav: document.getElementById("desktop-chips-nav"),
  desktopLanguageChips: document.getElementById("desktop-language-chips"),
  ptrIndicator: document.getElementById("ptr-indicator"),
  ptrRingFill: document.getElementById("ptr-ring-fill"),
  ptrLabel: document.getElementById("ptr-label"),
  ptrContent: document.getElementById("ptr-content"),
  bottomNav: document.getElementById("bottom-nav"),
  navPillSlider: document.getElementById("nav-pill-slider"),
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
  ytAttributionLink: document.getElementById("yt-attribution-link"),
  npLyricsView: document.getElementById("np-lyrics-view"),
  lyricsBlobs: document.getElementById("lyrics-blobs"),
  lyricsToolbar: document.getElementById("lyrics-toolbar"),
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
  lyricsPasteToggle: document.getElementById("lyrics-paste-toggle"),
  lyricsPasteForm: document.getElementById("lyrics-paste-form"),
  lyricsPasteInput: document.getElementById("lyrics-paste-input"),
  lyricsScrollContainer: document.getElementById("lyrics-scroll-container"),
  lyricsContent: document.getElementById("lyrics-content"),
  lyricsGoogleCard: document.getElementById("lyrics-google-card"),
  lyricsGoogleMsg: document.getElementById("lyrics-google-msg"),
  lyricsGoogleBtn: document.getElementById("lyrics-google-btn"),
  npTitle: document.getElementById("np-title"),
  npArtist: document.getElementById("np-artist"),
  npAlbum: document.getElementById("np-album"),
  npAppleLink: document.getElementById("np-apple-link"),
  npFavBtn: document.getElementById("np-fav-btn"),
  npSeekBar: document.getElementById("np-seek-bar"),
  npSeekFill: document.getElementById("np-seek-fill"),
  npCurrentTime: document.getElementById("np-current-time"),
  npTotalTime: document.getElementById("np-total-time"),
  npPrevBtn: document.getElementById("np-prev-btn"),
  npPlayBtn: document.getElementById("np-play-btn"),
  npNextBtn: document.getElementById("np-next-btn"),

  // Desktop Right Panel & Bottom Player Bar
  rpTitle: document.getElementById("rp-title"),
  rpArtist: document.getElementById("rp-artist"),
  rpTabLyrics: document.getElementById("rp-tab-lyrics"),
  rpTabQueue: document.getElementById("rp-tab-queue"),
  desktopQueuePanel: document.getElementById("desktop-queue-panel"),
  desktopQueueList: document.getElementById("desktop-queue-list"),
  desktopPlayerbar: document.getElementById("desktop-playerbar"),
  dpCoverWrap: document.getElementById("dp-cover-wrap"),
  dpCoverImg: document.getElementById("dp-cover-img"),
  dpTitle: document.getElementById("dp-title"),
  dpArtist: document.getElementById("dp-artist"),
  dpFavBtn: document.getElementById("dp-fav-btn"),
  dpPrevBtn: document.getElementById("dp-prev-btn"),
  dpPlayBtn: document.getElementById("dp-play-btn"),
  dpNextBtn: document.getElementById("dp-next-btn"),
  dpSeekBar: document.getElementById("dp-seek-bar"),
  dpSeekFill: document.getElementById("dp-seek-fill"),
  dpCurrentTime: document.getElementById("dp-current-time"),
  dpTotalTime: document.getElementById("dp-total-time"),
  dpVolumeSlider: document.getElementById("dp-volume-slider"),
  dpQueueBtn: document.getElementById("dp-queue-btn"),
  dpExpandBtn: document.getElementById("dp-expand-btn"),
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
    showLangOnboardingIfNeeded();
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
      showLangOnboardingIfNeeded();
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
  renderAllLanguagePickers();
  renderBrowseCategoryTiles();
  initSearchPlaceholdersTypewriter();
  setNowPlayingMode(state.npMode, { persist: false });
  setPlayButtonState("play");
  bindPreviewAudioEvents();
  bindEvents();
  initPullToRefresh();
  renderSidebarMoods();
  renderSidebarArtists();
  updateLibraryUI();
  updateProfileUI();
  updateDesktopHistoryButtons();
  updateBottomNavPill(state.activeNav, { animate: false });
  if (typeof document !== "undefined" && document.fonts?.ready) {
    document.fonts.ready.then(() => updateBottomNavPill(state.activeNav, { animate: false }));
  }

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
  window.addEventListener("resize", () => {
    updateBottomNavPill(state.activeNav, { animate: false });
    syncRightPanelView();
  });

  dom.logoHomeBtn?.addEventListener("click", handleLogoHomeClick);
  dom.greetingHomeBtn?.addEventListener("click", handleLogoHomeClick);
  dom.desktopLogoBtn?.addEventListener("click", handleLogoHomeClick);
  dom.desktopHomeBtn?.addEventListener("click", () => {
    if (state.isNowPlayingOpen) closeNowPlaying({ silentHistory: true });
    state.screenStack = [];
    switchNav("home");
    if (dom.mainScroll) dom.mainScroll.scrollTop = 0;
  });
  dom.desktopBackBtn?.addEventListener("click", navigateDesktopBack);
  dom.desktopForwardBtn?.addEventListener("click", navigateDesktopForward);
  dom.desktopProfileBtn?.addEventListener("click", () => switchNav("profile"));

  dom.sidebarNavItems?.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchNav(btn.dataset.nav);
    });
  });

  dom.navItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchNav(btn.dataset.nav);
    });
  });

  dom.headerRefreshBtn.addEventListener("click", () => {
    if (state.activeNav === "home") {
      triggerRefreshWithPtrAnimation("home");
    } else {
      triggerRefreshWithPtrAnimation(state.activeNav);
    }
  });

  dom.errorCloseBtn.addEventListener("click", hideError);

  dom.searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    submitSearchQuery(dom.searchInput.value);
  });

  dom.searchInput.addEventListener("input", () => {
    handleSearchInputChange(dom.searchInput.value, dom.searchInput, dom.clearSearchBtn, dom.searchSuggestions);
  });

  dom.searchInput.addEventListener("focus", () => {
    const trimmed = dom.searchInput.value.trim();
    if (trimmed.length >= 2) {
      renderSearchSuggestionsInto(trimmed, dom.searchSuggestions, dom.searchInput, dom.clearSearchBtn);
    }
  });

  dom.desktopSearchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    submitSearchQuery(dom.desktopSearchInput?.value || "");
  });

  dom.desktopSearchInput?.addEventListener("input", () => {
    handleSearchInputChange(
      dom.desktopSearchInput.value,
      dom.desktopSearchInput,
      dom.desktopClearSearchBtn,
      dom.desktopSearchSuggestions
    );
  });

  dom.desktopSearchInput?.addEventListener("focus", () => {
    const trimmed = dom.desktopSearchInput.value.trim();
    if (trimmed.length >= 2) {
      renderSearchSuggestionsInto(
        trimmed,
        dom.desktopSearchSuggestions,
        dom.desktopSearchInput,
        dom.desktopClearSearchBtn
      );
    }
  });

  dom.desktopClearSearchBtn?.addEventListener("click", () => {
    clearTimeout(state.searchDebounceTimer);
    if (dom.desktopSearchInput) dom.desktopSearchInput.value = "";
    if (dom.searchInput) dom.searchInput.value = "";
    if (dom.desktopClearSearchBtn) dom.desktopClearSearchBtn.hidden = true;
    if (dom.clearSearchBtn) dom.clearSearchBtn.hidden = true;
    hideSearchSuggestions();
    resetSearchToCategories();
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("#view-search") && !event.target.closest(".topbar-center")) {
      hideSearchSuggestions();
    }
  });

  document.addEventListener("keydown", handleGlobalKeyboardShortcut);

  dom.searchList.addEventListener("pointerdown", () => {
    state.isPressingSearch = true;
  });
  const releasePressLock = () => {
    if (!state.isPressingSearch) return;
    state.isPressingSearch = false;
    if (state.pendingSearchSongs) {
      const nextSongs = state.pendingSearchSongs;
      state.pendingSearchSongs = null;
      state.searchSongs = nextSongs;
      renderTrackList(dom.searchList, nextSongs);
    }
  };
  dom.searchList.addEventListener("pointerup", releasePressLock);
  dom.searchList.addEventListener("pointercancel", releasePressLock);
  dom.searchList.addEventListener("pointerleave", releasePressLock);

  dom.clearSearchBtn.addEventListener("click", () => {
    clearTimeout(state.searchDebounceTimer);
    dom.searchInput.value = "";
    dom.clearSearchBtn.hidden = true;
    if (dom.desktopSearchInput) dom.desktopSearchInput.value = "";
    if (dom.desktopClearSearchBtn) dom.desktopClearSearchBtn.hidden = true;
    state.lastSubmittedSearchKey = "";
    hideSearchSuggestions();
    resetSearchToCategories();
  });

  dom.searchRetryBtn?.addEventListener("click", () => {
    if (!state.searchQuery) return;
    runSearch(state.searchQuery, {
      exactMode: state.searchExactMode,
      forceRefresh: true,
    });
  });

  dom.searchExactBtn.addEventListener("click", () => {
    if (!state.searchQuery) return;
    hideSearchSuggestions();
    state.searchExactMode = true;
    runSearch(state.searchQuery, { exactMode: true });
  });

  dom.searchLoadMoreBtn.addEventListener("click", () => loadMoreSearchResults());
  dom.ytFallbackBtn.addEventListener("click", () => searchMoreOnYouTube());

  // Artists Directory filters
  dom.artistsSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.artistsTab.query = dom.artistsSearchInput.value.trim();
    renderArtistsDirectory();
  });
  dom.artistsSearchInput.addEventListener("input", () => {
    const val = dom.artistsSearchInput.value;
    dom.artistsSearchClearBtn.hidden = val.length === 0;
    state.artistsTab.query = val.trim();
    renderArtistsDirectory();
  });
  dom.artistsSearchClearBtn.addEventListener("click", () => {
    dom.artistsSearchInput.value = "";
    dom.artistsSearchClearBtn.hidden = true;
    state.artistsTab.query = "";
    renderArtistsDirectory();
  });

  // Artist, Album, Category & Playlist sheets
  dom.artistBackBtn.addEventListener("click", navigateBack);
  dom.albumBackBtn.addEventListener("click", navigateBack);
  dom.categoryBackBtn.addEventListener("click", navigateBack);
  dom.playlistBackBtn.addEventListener("click", navigateBack);
  dom.privacyBackBtn?.addEventListener("click", navigateBack);
  dom.openPrivacyBtn?.addEventListener("click", openPrivacyPolicySheet);
  dom.categoryLoadMoreBtn.addEventListener("click", () => loadMoreCategorySongs());
  dom.playlistLoadMoreBtn.addEventListener("click", () => loadMorePlaylistTracks());
  dom.playlistPlayBtn.addEventListener("click", () => {
    const tracks = state.playlistPageState.songs;
    if (tracks.length > 0) playFromList(tracks, 0);
  });
  dom.playlistShuffleBtn.addEventListener("click", () => {
    const tracks = shuffleArray(state.playlistPageState.songs);
    if (tracks.length > 0) playFromList(tracks, 0);
  });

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
  dom.onboardingContinueBtn?.addEventListener("click", () => {
    if (!state.onboardingLanguages || state.onboardingLanguages.length === 0) return;
    state.preferredLanguages = [...state.onboardingLanguages];
    state.profileLangDraft = [...state.preferredLanguages];
    saveJson(PREFERRED_LANGUAGES_KEY, state.preferredLanguages);
    try {
      localStorage.setItem(LANG_CONFIRMED_KEY, "1");
    } catch {
      // Ignore
    }
    state.needsLangOnboarding = false;
    if (dom.langOnboardingModal) dom.langOnboardingModal.hidden = true;
    syncArtistsDefaultLangFromPreferred();
    renderLanguageChips();
    renderAllLanguagePickers();
    clearStorageByPrefix(HOME_SNAPSHOT_PREFIX);
    renderHomeScreen({ forceRefresh: true });
  });
  dom.clearRecentBtn?.addEventListener("click", () => {
    state.recentlyPlayed = [];
    try {
      localStorage.removeItem(RECENTLY_PLAYED_KEY);
    } catch {
      // Ignore storage errors
    }
    updateLibraryUI();
    clearStorageByPrefix(HOME_SNAPSHOT_PREFIX);
    renderHomeScreen({ forceRefresh: false, preserveScroll: true });
    showToast("Recently played cleared");
  });
  dom.ytConnectBtn?.addEventListener("click", connectYouTubeAccount);
  dom.ytDisconnectBtn?.addEventListener("click", disconnectAndDeleteYouTubeData);
  dom.clearAllDataBtn.addEventListener("click", () => {
    state.history = [];
    saveJson(HISTORY_KEY, []);
    state.recentlyPlayed = [];
    try {
      localStorage.removeItem(RECENTLY_PLAYED_KEY);
    } catch {
      // Ignore storage errors
    }
    memoryCatalogCache.clear();
    clearStorageByPrefix(ITUNES_CACHE_PREFIX);
    clearStorageByPrefix(DEEZER_CACHE_PREFIX);
    clearStorageByPrefix(SEARCH_CACHE_PREFIX);
    clearStorageByPrefix(LOOKUP_CACHE_PREFIX);
    clearStorageByPrefix(ALBUM_CACHE_PREFIX);
    clearStorageByPrefix(PLAYLIST_CACHE_PREFIX);
    clearStorageByPrefix(YT_PLAYLIST_CACHE_PREFIX);
    clearStorageByPrefix(PLAYLIST_COVER_CACHE_PREFIX);
    clearStorageByPrefix(CLASSICS_CACHE_KEY);
    localStorage.removeItem(APPLE_TRENDING_CACHE_KEY);
    localStorage.removeItem(YT_TRENDING_CACHE_KEY);
    clearStorageByPrefix(HOME_SNAPSHOT_PREFIX);
    clearStorageByPrefix(LYRICS_CACHE_PREFIX);
    clearStorageByPrefix(YT_FALLBACK_CACHE_PREFIX);
    clearStorageByPrefix(YT_META_MATCH_CACHE_PREFIX);
    clearAllYouTubeAccountData({ silent: true });
    updateLibraryUI();
    updateProfileUI();
    renderHomeScreen({ forceRefresh: true });
    showToast("History and cache cleared");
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
  dom.dpPlayBtn?.addEventListener("click", togglePlayPause);
  dom.miniNextBtn.addEventListener("click", () => playNext(false));
  dom.npNextBtn.addEventListener("click", () => playNext(false));
  dom.dpNextBtn?.addEventListener("click", () => playNext(false));
  dom.npPrevBtn.addEventListener("click", playPrevious);
  dom.dpPrevBtn?.addEventListener("click", playPrevious);

  dom.npFavBtn.addEventListener("click", () => {
    if (state.currentSong) {
      toggleFavorite(state.currentSong);
    }
  });
  dom.dpFavBtn?.addEventListener("click", () => {
    if (state.currentSong) {
      toggleFavorite(state.currentSong);
    }
  });

  dom.rpArtist?.addEventListener("click", () => {
    const song = state.currentSong;
    if (!song?.artist) return;
    openArtistPage({
      name: cleanArtistForLyrics(song.artist) || song.artist,
      artistId: song.artistId || "",
      language: song.language,
    });
  });

  dom.dpArtist?.addEventListener("click", () => {
    const song = state.currentSong;
    if (!song?.artist) return;
    openArtistPage({
      name: cleanArtistForLyrics(song.artist) || song.artist,
      artistId: song.artistId || "",
      language: song.language,
    });
  });

  dom.rpTabLyrics?.addEventListener("click", () => switchRightPanelTab("lyrics"));
  dom.rpTabQueue?.addEventListener("click", () => switchRightPanelTab("queue"));
  dom.dpQueueBtn?.addEventListener("click", () => {
    if (!state.currentSong) return;
    const nextTab = state.rightPanelTab === "queue" ? "lyrics" : "queue";
    switchRightPanelTab(nextTab);
  });
  dom.dpExpandBtn?.addEventListener("click", openNowPlaying);
  dom.dpVolumeSlider?.addEventListener("input", () => {
    setPlayerVolume(Number(dom.dpVolumeSlider.value));
  });

  dom.wrongSongBtn.addEventListener("click", handleWrongSong);

  dom.npSeekBar.addEventListener("click", (e) => handleSeekClick(e, dom.npSeekBar));
  dom.npSeekBar.addEventListener("keydown", handleSeekKey);
  dom.dpSeekBar?.addEventListener("click", (e) => handleSeekClick(e, dom.dpSeekBar));
  dom.dpSeekBar?.addEventListener("keydown", handleSeekKey);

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
    if (!dom.lyricsRetryForm.hidden && dom.lyricsPasteForm) {
      dom.lyricsPasteForm.hidden = true;
    }
  });

  if (dom.lyricsPasteToggle && dom.lyricsPasteForm) {
    dom.lyricsPasteToggle.addEventListener("click", () => {
      dom.lyricsPasteForm.hidden = !dom.lyricsPasteForm.hidden;
      if (!dom.lyricsPasteForm.hidden) {
        dom.lyricsRetryForm.hidden = true;
        dom.lyricsPasteInput?.focus();
      }
    });

    dom.lyricsPasteForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const rawText = (dom.lyricsPasteInput?.value || "").trim();
      if (!rawText || !state.currentSong) return;
      applyPastedLyrics(state.currentSong, rawText);
    });
  }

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
      startListenTracker();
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
      stopListenTracker();
      stopLyricsPolling();
    }
  });

  audio.addEventListener("ended", () => {
    if (state.playbackSource === "preview") {
      finalizeListenTrackerOnNaturalEnd();
      state.isPlaying = false;
      setPlayButtonState("play");
      stopProgressPolling();
      stopListenTracker();
      stopLyricsPolling();
      refreshHomeRecommendationsQuietly();
      playNext(true);
    }
  });
}

/* ---------- Animated Search Bar & Listen Tracker Helpers ---------- */

const SEARCH_TYPEWRITER_PHRASES = [
  "Search songs",
  "Search artists",
  "Search albums",
  "Try Anirudh",
  "Try Arijit Singh",
];

function isSearchInputActiveOrFilled(inputEl) {
  if (!inputEl) return false;
  return document.activeElement === inputEl || inputEl.value.trim().length > 0;
}

function initSearchPlaceholdersTypewriter() {
  const inputs = [dom.searchInput, dom.desktopSearchInput, dom.artistsSearchInput].filter(Boolean);
  if (inputs.length === 0) return;

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    inputs.forEach((inp) => {
      inp.placeholder = "Search songs, artists, albums";
    });
    return;
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let timerId = null;

  const applyPlaceholderText = (text) => {
    inputs.forEach((inp) => {
      if (!isSearchInputActiveOrFilled(inp)) {
        inp.placeholder = text;
      }
    });
  };

  const step = () => {
    clearTimeout(timerId);
    const anyPaused = inputs.some((inp) => isSearchInputActiveOrFilled(inp));
    if (anyPaused) {
      timerId = setTimeout(step, 500);
      return;
    }

    const currentPhrase = SEARCH_TYPEWRITER_PHRASES[phraseIndex] || SEARCH_TYPEWRITER_PHRASES[0];
    if (!isDeleting) {
      charIndex = Math.min(currentPhrase.length, charIndex + 1);
      applyPlaceholderText(currentPhrase.slice(0, charIndex));
      if (charIndex >= currentPhrase.length) {
        isDeleting = true;
        timerId = setTimeout(step, 1400);
      } else {
        timerId = setTimeout(step, 60);
      }
    } else {
      charIndex = Math.max(0, charIndex - 1);
      applyPlaceholderText(currentPhrase.slice(0, charIndex));
      if (charIndex <= 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % SEARCH_TYPEWRITER_PHRASES.length;
        timerId = setTimeout(step, 260);
      } else {
        timerId = setTimeout(step, 34);
      }
    }
  };

  inputs.forEach((inp) => {
    const syncPauseState = () => {
      if (!isSearchInputActiveOrFilled(inp)) {
        clearTimeout(timerId);
        timerId = setTimeout(step, 220);
      }
    };
    inp.addEventListener("focus", () => {
      const idx = Math.max(0, phraseIndex);
      if (!inp.placeholder) {
        inp.placeholder = SEARCH_TYPEWRITER_PHRASES[idx];
      }
    });
    inp.addEventListener("blur", syncPauseState);
    inp.addEventListener("input", syncPauseState);
  });

  timerId = setTimeout(step, 400);
}

function setSearchLoadingState(isLoading) {
  [dom.searchForm, dom.desktopSearchForm].forEach((form) => {
    if (!form) return;
    form.classList.toggle("is-loading", Boolean(isLoading));
  });
}

function appendHighlightedMatch(containerEl, text, rawQuery) {
  const source = String(text || "");
  const query = String(rawQuery || "").trim();
  containerEl.textContent = "";
  if (!source) return;
  if (!query) {
    containerEl.textContent = source;
    return;
  }

  const tokens = query
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2)
    .slice(0, 4);
  const terms = tokens.length > 0 ? tokens : [query];
  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "ig");

  let lastIdx = 0;
  let match = regex.exec(source);
  while (match) {
    if (match.index > lastIdx) {
      containerEl.appendChild(document.createTextNode(source.slice(lastIdx, match.index)));
    }
    const mark = document.createElement("mark");
    mark.className = "match-hl";
    mark.textContent = match[0];
    containerEl.appendChild(mark);
    lastIdx = match.index + match[0].length;
    if (match[0].length === 0) break;
    match = regex.exec(source);
  }
  if (lastIdx < source.length) {
    containerEl.appendChild(document.createTextNode(source.slice(lastIdx)));
  }
}

function getEffectiveSongDurationSec(song) {
  if (
    state.playbackSource === "youtube" &&
    state.playerReady &&
    typeof state.player?.getDuration === "function"
  ) {
    const ytDur = Number(state.player.getDuration()) || 0;
    if (ytDur > 0) return ytDur;
  }
  if (state.playbackSource === "preview" && state.previewAudio && Number(state.previewAudio.duration) > 0) {
    return Number(state.previewAudio.duration);
  }
  return (Number(song?.durationMs) || 0) / 1000;
}

function stopListenTracker() {
  if (state.listenTracker.intervalId) {
    clearInterval(state.listenTracker.intervalId);
    state.listenTracker.intervalId = null;
  }
  state.listenTracker.lastTickMs = 0;
}

function resetListenTracker(song) {
  stopListenTracker();
  state.listenTracker.songId = song?.id || "";
  state.listenTracker.listenedSeconds = 0;
  state.listenTracker.lastTickMs = 0;
  state.listenTracker.completedCountedForPlay = false;
}

function recentEntryToPlayableSong(entry) {
  const durSec = Number(entry?.duration) || 0;
  const art = entry?.artwork || "";
  return {
    id: String(entry?.id || ""),
    title: entry?.title || "",
    artist: entry?.artist || "",
    album: "",
    language: entry?.language || "Telugu",
    artwork: art,
    itunesArtwork: art,
    durationMs: Math.round(durSec * 1000),
    playCount: Number(entry?.playCount) || 1,
    lastCompleted: Number(entry?.lastCompleted) || 0,
    source: "recent",
  };
}

function getRecentlyPlayedDisplaySongs(limit = 50) {
  return (state.recentlyPlayed || []).slice(0, limit).map(recentEntryToPlayableSong);
}

function normalizeRecentSongKey(title, artist) {
  return `${normalizeSearchText(title || "")}|${normalizeSearchText(artist || "")}`;
}

function recordCompletedRecentSong(song, durationSec) {
  if (!song || !song.id) return;
  const validLang = ALLOWED_LANGUAGES.has(song.language) ? song.language : "Telugu";
  const songNormKey = normalizeRecentSongKey(song.title, song.artist);
  const existingIdx = state.recentlyPlayed.findIndex(
    (item) => item.id === song.id || normalizeRecentSongKey(item.title, item.artist) === songNormKey
  );
  const prevCount = existingIdx >= 0 ? Number(state.recentlyPlayed[existingIdx]?.playCount) || 1 : 0;

  const entry = {
    id: String(song.id),
    title: song.title || "",
    artist: song.artist || "",
    language: validLang,
    artwork: getPrimaryCoverUrl(song, 600),
    duration: Math.round((Number(durationSec) || 0) * 10) / 10,
    playCount: prevCount + 1,
    lastCompleted: Date.now(),
  };

  const remaining = state.recentlyPlayed.filter(
    (item, idx) =>
      idx !== existingIdx &&
      item.id !== entry.id &&
      normalizeRecentSongKey(item.title, item.artist) !== songNormKey
  );
  state.recentlyPlayed = [entry, ...remaining].slice(0, 50);
  saveJson(RECENTLY_PLAYED_KEY, state.recentlyPlayed);
  // Also store classified song types on completed play history item
  const completedTypes = classifySongTypes({ ...song, language: validLang });
  const histIdx = state.history.findIndex((h) => h && h.id === entry.id);
  if (histIdx >= 0) {
    state.history[histIdx] = { ...state.history[histIdx], types: completedTypes, language: validLang };
    saveJson(HISTORY_KEY, state.history);
  }
  updateLibraryUI();
  clearStorageByPrefix(HOME_SNAPSHOT_PREFIX);
  if (state.activeNav === "home" && state.screenStack.length === 0) {
    renderHomeScreen({ forceRefresh: false, preserveScroll: true });
  }
}

function tickListenTracker(forceAllowWhileStopped = false) {
  const song = state.currentSong;
  if (!song || state.listenTracker.songId !== song.id) return;

  if (!forceAllowWhileStopped) {
    const ytPlayingCode = window.YT?.PlayerState?.PLAYING ?? 1;
    const isActivelyPlaying =
      state.playbackSource === "youtube"
        ? state.playerReady &&
          typeof state.player?.getPlayerState === "function" &&
          state.player.getPlayerState() === ytPlayingCode
        : state.playbackSource === "preview"
          ? Boolean(state.previewAudio && !state.previewAudio.paused && !state.previewAudio.ended)
          : false;

    if (!isActivelyPlaying) {
      state.listenTracker.lastTickMs = 0;
      return;
    }
  }

  const now = Date.now();
  if (!state.listenTracker.lastTickMs) {
    state.listenTracker.lastTickMs = now;
    return;
  }

  const deltaSec = (now - state.listenTracker.lastTickMs) / 1000;
  state.listenTracker.lastTickMs = now;

  // Guard against skips/seeks/tab freezes: only count real playback deltas <= 2 seconds
  if (deltaSec > 0 && deltaSec <= 2) {
    state.listenTracker.listenedSeconds += deltaSec;
  }

  const dur = getEffectiveSongDurationSec(song);
  if (dur > 0) {
    state.listenTracker.listenedSeconds = Math.min(dur, state.listenTracker.listenedSeconds);
    if (
      !state.listenTracker.completedCountedForPlay &&
      state.listenTracker.listenedSeconds >= RECENT_MIN_LISTEN * dur
    ) {
      state.listenTracker.completedCountedForPlay = true;
      recordCompletedRecentSong(song, dur);
    }
  }
}

function startListenTracker() {
  if (!state.currentSong) return;
  if (state.listenTracker.songId !== state.currentSong.id) {
    resetListenTracker(state.currentSong);
  }
  state.listenTracker.lastTickMs = Date.now();
  if (!state.listenTracker.intervalId) {
    state.listenTracker.intervalId = setInterval(() => tickListenTracker(false), 500);
  }
}

function finalizeListenTrackerOnNaturalEnd() {
  const song = state.currentSong;
  if (!song || state.listenTracker.songId !== song.id) return;
  if (state.listenTracker.lastTickMs > 0) {
    tickListenTracker(true);
  }
  const dur = getEffectiveSongDurationSec(song);
  if (
    dur > 0 &&
    !state.listenTracker.completedCountedForPlay &&
    state.listenTracker.listenedSeconds >= RECENT_MIN_LISTEN * dur
  ) {
    state.listenTracker.completedCountedForPlay = true;
    recordCompletedRecentSong(song, dur);
  }
}

function openRecentSeeAllSheet() {
  openCategorySheet("recent", "All", { showLangBar: false });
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

function loadImportedYouTubeData() {
  try {
    const raw = localStorage.getItem(YT_IMPORTED_DATA_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return parsed;
  } catch {
    return null;
  }
}

function loadSessionYouTubeToken() {
  try {
    const raw = sessionStorage.getItem(YT_OAUTH_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.accessToken || !parsed?.expiresAt || Date.now() >= parsed.expiresAt) {
      sessionStorage.removeItem(YT_OAUTH_SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function saveSessionYouTubeToken(accessToken, expiresInSec = 3600) {
  const expiresAt = Date.now() + Math.max(60, Number(expiresInSec) || 3600) * 1000 - 15000;
  state.ytOAuthToken = accessToken;
  state.ytOAuthExpiresAt = expiresAt;
  try {
    sessionStorage.setItem(
      YT_OAUTH_SESSION_KEY,
      JSON.stringify({ accessToken, expiresAt })
    );
  } catch {
    // Ignore sessionStorage errors
  }
}

function clearSessionYouTubeToken() {
  state.ytOAuthToken = null;
  state.ytOAuthExpiresAt = 0;
  try {
    sessionStorage.removeItem(YT_OAUTH_SESSION_KEY);
  } catch {
    // Ignore sessionStorage errors
  }
}

function syncOverlayVisibility() {
  const top = state.screenStack[state.screenStack.length - 1] || null;
  dom.artistSheet.hidden = top?.type !== "artist";
  dom.albumSheet.hidden = top?.type !== "album";
  dom.categorySheet.hidden = top?.type !== "category";
  dom.playlistSheet.hidden = top?.type !== "playlist";
  if (dom.privacySheet) dom.privacySheet.hidden = top?.type !== "privacy";

  if (top) {
    dom.viewHome.hidden = true;
    dom.viewSearch.hidden = true;
    dom.viewArtists.hidden = true;
    dom.viewLibrary.hidden = true;
    dom.viewProfile.hidden = true;
    dom.chipsNav.hidden = true;
    if (dom.desktopChipsNav) dom.desktopChipsNav.hidden = true;
    dom.headerRefreshBtn.hidden = true;
  } else {
    dom.viewHome.hidden = state.activeNav !== "home";
    dom.viewSearch.hidden = state.activeNav !== "search";
    dom.viewArtists.hidden = state.activeNav !== "artists";
    dom.viewLibrary.hidden = state.activeNav !== "library";
    dom.viewProfile.hidden = state.activeNav !== "profile";
    dom.chipsNav.hidden = state.activeNav !== "home";
    if (dom.desktopChipsNav) dom.desktopChipsNav.hidden = state.activeNav !== "home";
    dom.headerRefreshBtn.hidden = state.activeNav !== "home";
  }
  updateDesktopHistoryButtons();
}

function pushScreenToStack(entry) {
  state.forwardStack = [];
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
  } else if (entry.type === "playlist") {
    if (entry.params.ytPlaylistAlbum) {
      openYouTubePlaylistPage(entry.params.ytPlaylistAlbum, { fromRestore: true });
    } else {
      openMoodPlaylistPage(entry.params.recipeId, entry.params.language, {
        fromRestore: true,
        chosenCover: entry.params.chosenCover || null,
        customPlaylist: entry.params.customPlaylist || null,
      });
    }
  } else if (entry.type === "privacy") {
    syncOverlayVisibility();
  }
}

function openPrivacyPolicySheet() {
  const top = state.screenStack[state.screenStack.length - 1];
  if (top?.type === "privacy") return;
  pushScreenToStack({ type: "privacy", params: {} });
}

function popTopOverlay() {
  if (state.screenStack.length === 0) return;
  const popped = state.screenStack.pop();
  if (popped?.type === "artist") state.artistPageState.token += 1;
  if (popped?.type === "album") state.albumPageState.token += 1;
  if (popped?.type === "category") state.categoryState.token += 1;
  if (popped?.type === "playlist") state.playlistPageState.token += 1;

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

const PTR_MAX_PULL = 110;
const PTR_THRESHOLD = 70;
const PTR_SETTLE = 56;
const PTR_RING_CIRC = 87.96;

function isReducedMotionPreferred() {
  return Boolean(
    typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
  );
}

function updateBottomNavPill(navName, { animate = true } = {}) {
  const nav = dom.bottomNav;
  const slider = dom.navPillSlider;
  if (!nav || !slider) return;

  const items = Array.from(dom.navItems || []);
  const activeIdx = Math.max(
    0,
    items.findIndex((btn) => btn.dataset.nav === navName)
  );
  const activeBtn = items[activeIdx];
  if (!activeBtn) return;

  const reduced = isReducedMotionPreferred();
  if (!animate || reduced) {
    slider.classList.add("no-anim");
  } else {
    slider.classList.remove("no-anim");
  }

  const navWidth = nav.clientWidth || 336;
  const innerWidth = Math.max(260, navWidth - 12);
  const spanEl = activeBtn.querySelector("span");
  const labelTextLen = (spanEl?.textContent || "").trim().length || 5;
  const measuredSpan = spanEl?.scrollWidth || 0;
  const estLabelW = measuredSpan > 0 ? measuredSpan : Math.ceil(labelTextLen * 8.2);

  let activeWidth = Math.min(132, Math.max(88, 24 + 6 + estLabelW + 24));
  let inactiveWidth = 48;
  if (activeWidth + 4 * inactiveWidth + 16 > innerWidth) {
    inactiveWidth = Math.max(44, Math.floor((innerWidth - activeWidth - 16) / 4));
    activeWidth = Math.min(activeWidth, Math.max(78, innerWidth - 4 * inactiveWidth - 16));
  }

  items.forEach((btn, idx) => {
    const w = idx === activeIdx ? activeWidth : inactiveWidth;
    btn.style.width = `${w}px`;
  });

  const extraGap = Math.max(4, (innerWidth - activeWidth - 4 * inactiveWidth) / 4);
  const targetLeft = 6 + activeIdx * (inactiveWidth + extraGap);
  slider.style.width = `${activeWidth}px`;
  slider.style.transform = `translate3d(${targetLeft.toFixed(1)}px, 0, 0)`;

  if (!animate || reduced) {
    slider.classList.remove("is-squashing");
    items.forEach((btn) => btn.classList.remove("is-popping"));
    if (!animate) {
      requestAnimationFrame(() => slider.classList.remove("no-anim"));
    }
    return;
  }

  clearTimeout(state.navPillTimer);
  clearTimeout(state.navIconPopTimer);
  slider.classList.remove("is-squashing");
  items.forEach((btn) => btn.classList.remove("is-popping"));
  void slider.offsetWidth;
  slider.classList.add("is-squashing");
  activeBtn.classList.add("is-popping");

  state.navPillTimer = setTimeout(() => {
    slider.classList.remove("is-squashing");
  }, 430);
  state.navIconPopTimer = setTimeout(() => {
    activeBtn.classList.remove("is-popping");
  }, 380);
}

function setPtrVisual(pullPx, phase) {
  const indicator = dom.ptrIndicator;
  const content = dom.ptrContent;
  const ring = dom.ptrRingFill;
  const label = dom.ptrLabel;
  if (!indicator || !content) return;

  const reduced = isReducedMotionPreferred();
  if (phase === "idle") {
    indicator.classList.remove("is-ready", "is-refreshing", "is-done");
    indicator.classList.add("is-snapping");
    content.classList.add("is-snapping");
    indicator.style.opacity = "0";
    indicator.style.transform = "translate3d(0, -18px, 0)";
    content.style.transform = "translate3d(0, 0, 0)";
    if (ring) ring.style.strokeDashoffset = String(PTR_RING_CIRC);
    setTimeout(() => {
      if (!state.ptrActiveRefresh && dom.ptrIndicator?.style.opacity === "0") {
        indicator.hidden = true;
      }
    }, 280);
    return;
  }

  indicator.hidden = false;
  indicator.classList.toggle("is-snapping", phase === "refreshing" || phase === "done");
  content.classList.toggle("is-snapping", phase === "refreshing" || phase === "done");
  indicator.classList.toggle("is-ready", phase === "ready");
  indicator.classList.toggle("is-refreshing", phase === "refreshing");
  indicator.classList.toggle("is-done", phase === "done");

  const visualPull = reduced && (phase === "pulling" || phase === "ready") ? PTR_SETTLE : pullPx;
  const progress = Math.min(1, Math.max(0, pullPx / PTR_THRESHOLD));
  if (ring && (phase === "pulling" || phase === "ready")) {
    ring.style.strokeDashoffset = String((PTR_RING_CIRC * (1 - progress)).toFixed(2));
  }

  const indY = reduced ? 8 : Math.min(20, Math.max(-16, visualPull - 48));
  indicator.style.opacity = phase === "refreshing" || phase === "done" ? "1" : String(Math.min(1, progress * 1.15).toFixed(2));
  indicator.style.transform = `translate3d(0, ${indY.toFixed(1)}px, 0)`;
  content.style.transform = reduced ? "translate3d(0, 0, 0)" : `translate3d(0, ${visualPull.toFixed(1)}px, 0)`;

  if (label) {
    if (phase === "ready") label.textContent = "RELEASE TO REFRESH";
    else if (phase === "refreshing") label.textContent = "REFRESHING";
    else if (phase === "done") label.textContent = "REFRESHED";
    else label.textContent = "PULL TO REFRESH";
  }
}

async function reloadActiveScreenData(targetView = state.activeNav) {
  if (targetView === "home") {
    memoryCatalogCache.clear();
    clearStorageByPrefix(ITUNES_CACHE_PREFIX);
    clearStorageByPrefix(DEEZER_CACHE_PREFIX);
    clearStorageByPrefix(SEARCH_CACHE_PREFIX);
    clearStorageByPrefix(LOOKUP_CACHE_PREFIX);
    clearStorageByPrefix(HOME_SNAPSHOT_PREFIX);
    if (dom.homeRows) dom.homeRows.innerHTML = "";
    await renderHomeScreen({ forceRefresh: true });
    return;
  }
  if (targetView === "search") {
    clearStorageByPrefix(SEARCH_CACHE_PREFIX);
    if (state.searchQuery) {
      await runSearch(state.searchQuery, { forceRefresh: true });
    } else {
      renderBrowseCategoryTiles();
    }
    return;
  }
  if (targetView === "artists") {
    renderArtistsDirectory();
    await new Promise((resolve) => setTimeout(resolve, 260));
    return;
  }
  if (targetView === "library") {
    updateLibraryUI();
    await new Promise((resolve) => setTimeout(resolve, 260));
    return;
  }
  if (targetView === "profile") {
    const sess = loadSessionYouTubeToken();
    if (sess?.accessToken && isGoogleClientConfigured()) {
      await importYouTubeAccountSignals(sess.accessToken);
    } else {
      updateProfileUI();
      await new Promise((resolve) => setTimeout(resolve, 260));
    }
  }
}

async function triggerRefreshWithPtrAnimation(targetView = state.activeNav) {
  if (state.ptrActiveRefresh) return;
  state.ptrActiveRefresh = true;
  if (dom.mainScroll) dom.mainScroll.scrollTop = 0;

  setPtrVisual(PTR_SETTLE, "refreshing");
  try {
    await Promise.race([
      reloadActiveScreenData(targetView),
      new Promise((resolve) => setTimeout(resolve, 4500)),
    ]);
  } catch {
    // Keep UI resilient
  }

  setPtrVisual(PTR_SETTLE, "done");
  await new Promise((resolve) => setTimeout(resolve, 400));
  state.ptrActiveRefresh = false;
  setPtrVisual(0, "idle");
}

function isDesktopViewport() {
  return typeof window !== "undefined" && window.innerWidth >= 1024;
}

function updateDesktopHistoryButtons() {
  const canBack = state.screenStack.length > 0 || state.navBackStack.length > 0;
  const canFwd = state.forwardStack.length > 0 || state.navForwardStack.length > 0;
  if (dom.desktopBackBtn) dom.desktopBackBtn.disabled = !canBack;
  if (dom.desktopForwardBtn) dom.desktopForwardBtn.disabled = !canFwd;
}

function navigateDesktopBack() {
  if (state.screenStack.length > 0) {
    const popped = state.screenStack.pop();
    if (popped) state.forwardStack.push(popped);
    syncOverlayVisibility();
    const newTop = state.screenStack[state.screenStack.length - 1];
    if (newTop) restoreScreenEntry(newTop);
    updateDesktopHistoryButtons();
    return;
  }
  if (state.navBackStack.length > 0) {
    const prevNav = state.navBackStack.pop();
    state.navForwardStack.push(state.activeNav);
    switchNav(prevNav, { recordHistory: false });
  }
}

function navigateDesktopForward() {
  if (state.forwardStack.length > 0) {
    const nextEntry = state.forwardStack.pop();
    if (nextEntry) {
      state.screenStack.push(nextEntry);
      syncOverlayVisibility();
      restoreScreenEntry(nextEntry);
    }
    updateDesktopHistoryButtons();
    return;
  }
  if (state.navForwardStack.length > 0) {
    const nextNav = state.navForwardStack.pop();
    state.navBackStack.push(state.activeNav);
    switchNav(nextNav, { recordHistory: false });
  }
}

function switchRightPanelTab(tab) {
  state.rightPanelTab = tab === "queue" ? "queue" : "lyrics";
  dom.rpTabLyrics?.classList.toggle("is-active", state.rightPanelTab === "lyrics");
  dom.rpTabQueue?.classList.toggle("is-active", state.rightPanelTab === "queue");
  dom.rpTabLyrics?.setAttribute("aria-selected", String(state.rightPanelTab === "lyrics"));
  dom.rpTabQueue?.setAttribute("aria-selected", String(state.rightPanelTab === "queue"));
  dom.dpQueueBtn?.classList.toggle("is-active", state.rightPanelTab === "queue");
  syncRightPanelView();
}

function syncRightPanelView() {
  if (!isDesktopViewport() || state.isNowPlayingOpen) {
    if (dom.desktopQueuePanel) dom.desktopQueuePanel.hidden = true;
    return;
  }
  const showQueue = state.rightPanelTab === "queue";
  if (dom.npMain) dom.npMain.hidden = showQueue;
  if (dom.desktopQueuePanel) dom.desktopQueuePanel.hidden = !showQueue;
  if (dom.npLyricsView) dom.npLyricsView.hidden = showQueue;

  if (!showQueue && state.currentSong && ENABLE_LYRICS) {
    if (dom.lyricsToolbar) dom.lyricsToolbar.hidden = false;
    if (dom.lyricsScrollContainer) dom.lyricsScrollContainer.hidden = false;
    if (dom.lyricsGoogleCard) dom.lyricsGoogleCard.hidden = true;
    if (state.lyrics.status === "idle") {
      fetchLyricsForSong(state.currentSong);
    } else if (state.lyrics.status === "synced") {
      startLyricsPolling();
      syncLyricsToCurrentTime();
    }
  } else if (showQueue) {
    renderDesktopQueue();
  }
}

function renderDesktopQueue() {
  if (!dom.desktopQueueList) return;
  dom.desktopQueueList.innerHTML = "";
  const list = state.queue || [];
  if (list.length === 0) {
    dom.desktopQueueList.innerHTML = `<p class="muted-copy">Queue is empty.</p>`;
    return;
  }
  const fragment = document.createDocumentFragment();
  list.forEach((song, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `queue-item-btn${idx === state.queueIndex ? " is-current" : ""}`;
    const art = getPrimaryCoverUrl(song, 300);
    if (art) {
      const img = document.createElement("img");
      img.className = "queue-item-art";
      img.src = art;
      img.alt = "";
      img.loading = "lazy";
      btn.appendChild(img);
    }
    const meta = document.createElement("span");
    meta.className = "queue-item-meta";
    const t = document.createElement("span");
    t.className = "queue-item-title";
    t.textContent = song.title;
    const s = document.createElement("span");
    s.className = "queue-item-sub";
    s.textContent = song.artist;
    meta.append(t, s);
    btn.appendChild(meta);
    btn.addEventListener("click", () => playFromList(list, idx));
    fragment.appendChild(btn);
  });
  dom.desktopQueueList.appendChild(fragment);
}

function setPlayerVolume(val) {
  const clamped = Math.min(100, Math.max(0, Number(val) || 0));
  state.desktopVolume = clamped;
  if (dom.dpVolumeSlider && Number(dom.dpVolumeSlider.value) !== clamped) {
    dom.dpVolumeSlider.value = String(clamped);
  }
  if (state.player && state.playerReady && typeof state.player.setVolume === "function") {
    try {
      state.player.setVolume(clamped);
    } catch {
      // Ignore YT volume errors
    }
  }
  if (state.previewAudio) {
    state.previewAudio.volume = clamped / 100;
  }
}

function handleGlobalKeyboardShortcut(event) {
  if (!isDesktopViewport()) return;
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const target = event.target;
  const tag = target?.tagName || "";
  if (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target?.isContentEditable
  ) {
    return;
  }
  if (event.code === "Space") {
    if (tag === "BUTTON" && target !== document.body) return;
    event.preventDefault();
    togglePlayPause();
  } else if (event.code === "KeyN") {
    event.preventDefault();
    playNext(false);
  } else if (event.code === "KeyP") {
    event.preventDefault();
    playPrevious();
  }
}

function renderSidebarMoods() {
  if (!dom.sidebarMoodsList) return;
  dom.sidebarMoodsList.innerHTML = "";
  const fragment = document.createDocumentFragment();
  MOOD_RECIPES.forEach((recipe) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sidebar-mood-btn";
    btn.textContent = recipe.title;
    btn.addEventListener("click", () => {
      openMoodPlaylistPage(recipe.id, state.selectedLanguage || "All");
    });
    fragment.appendChild(btn);
  });
  dom.sidebarMoodsList.appendChild(fragment);
}

function renderSidebarArtists() {
  if (!dom.sidebarArtistsList) return;
  dom.sidebarArtistsList.innerHTML = "";
  if (!state.followedArtists || state.followedArtists.length === 0) {
    dom.sidebarArtistsList.innerHTML = `<p class="muted-copy" style="padding:0 6px;font-size:0.74rem;">Follow artists to pin them here</p>`;
    return;
  }
  const fragment = document.createDocumentFragment();
  state.followedArtists.slice(0, 10).forEach((artist) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sidebar-artist-chip";
    const av = document.createElement("span");
    av.className = "sidebar-artist-avatar";
    const meta = getCachedArtistMeta(artist.name);
    const photo = meta?.photo || (isValidArtistPhotoUrl(artist.image) ? artist.image : "");
    if (photo) {
      const img = document.createElement("img");
      img.src = photo;
      img.alt = artist.name;
      img.loading = "lazy";
      av.appendChild(img);
    } else {
      av.textContent = getInitials(artist.name);
    }
    const label = document.createElement("span");
    label.textContent = artist.name;
    btn.append(av, label);
    btn.addEventListener("click", () => openArtistPage(artist));
    fragment.appendChild(btn);
  });
  dom.sidebarArtistsList.appendChild(fragment);
}

function initPullToRefresh() {
  const scroller = dom.mainScroll;
  if (!scroller) return;

  let tracking = false;
  let engaged = false;
  let startX = 0;
  let startY = 0;
  let currentPull = 0;
  let crossedThreshold = false;
  let activePointerId = null;

  const canStartAtTarget = (target) => {
    if (
      isDesktopViewport() ||
      state.isNowPlayingOpen ||
      state.screenStack.length > 0 ||
      state.ptrActiveRefresh ||
      scroller.scrollTop > 0
    ) {
      return false;
    }
    if (
      target?.closest?.(
        'input, textarea, select, [role="slider"], .np-seek-bar, .now-playing-screen'
      )
    ) {
      return false;
    }
    return true;
  };

  const onMoveDelta = (dx, dy, event) => {
    if (!tracking || state.ptrActiveRefresh) return;

    if (!engaged) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (dy <= 0 || Math.abs(dy) <= Math.abs(dx) * 1.25 || scroller.scrollTop > 0) {
        tracking = false;
        return;
      }
      engaged = true;
    }

    if (event?.cancelable) {
      event.preventDefault();
    }
    currentPull = Math.min(PTR_MAX_PULL, Math.max(0, dy * 0.5));
    const isReady = currentPull >= PTR_THRESHOLD;
    if (isReady && !crossedThreshold) {
      crossedThreshold = true;
      try {
        navigator.vibrate?.(10);
      } catch {
        // Ignore vibrate failures
      }
    } else if (!isReady) {
      crossedThreshold = false;
    }
    setPtrVisual(currentPull, isReady ? "ready" : "pulling");
  };

  const finishPull = () => {
    if (!tracking) return;
    const wasEngaged = engaged;
    const reachedThreshold = currentPull >= PTR_THRESHOLD;
    tracking = false;
    engaged = false;
    crossedThreshold = false;
    activePointerId = null;

    if (!wasEngaged) return;
    if (reachedThreshold) {
      triggerRefreshWithPtrAnimation(state.activeNav);
    } else {
      currentPull = 0;
      setPtrVisual(0, "idle");
    }
  };

  // Touch events (passive:false on touchmove so overscroll never steals the gesture)
  scroller.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length !== 1) return;
      if (!canStartAtTarget(event.target)) return;
      const t = event.touches[0];
      tracking = true;
      engaged = false;
      currentPull = 0;
      crossedThreshold = false;
      startX = t.clientX;
      startY = t.clientY;
    },
    { passive: true }
  );

  scroller.addEventListener(
    "touchmove",
    (event) => {
      if (!tracking || event.touches.length !== 1) return;
      const t = event.touches[0];
      onMoveDelta(t.clientX - startX, t.clientY - startY, event);
    },
    { passive: false }
  );

  scroller.addEventListener("touchend", finishPull, { passive: true });
  scroller.addEventListener("touchcancel", finishPull, { passive: true });

  // Desktop mouse pointer drag fallback
  scroller.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    if (!canStartAtTarget(event.target)) return;
    tracking = true;
    engaged = false;
    currentPull = 0;
    crossedThreshold = false;
    activePointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
  });

  window.addEventListener("pointermove", (event) => {
    if (!tracking || activePointerId !== event.pointerId) return;
    onMoveDelta(event.clientX - startX, event.clientY - startY, null);
  });

  window.addEventListener("pointerup", (event) => {
    if (activePointerId === event.pointerId) finishPull();
  });

  window.addEventListener("pointercancel", (event) => {
    if (activePointerId === event.pointerId) finishPull();
  });
}

function handleLogoHomeClick() {
  const onPlainHome =
    state.activeNav === "home" &&
    state.screenStack.length === 0 &&
    !state.isNowPlayingOpen;

  if (!onPlainHome) {
    if (state.isNowPlayingOpen) {
      closeNowPlaying({ silentHistory: true });
    }
    state.screenStack = [];
    if (state.activeNav === "search") {
      resetSearchToCategories();
      if (dom.searchInput) dom.searchInput.value = "";
      if (dom.clearSearchBtn) dom.clearSearchBtn.hidden = true;
    }
    switchNav("home");
    if (dom.mainScroll) dom.mainScroll.scrollTop = 0;
    return;
  }

  if (dom.mainScroll) {
    dom.mainScroll.scrollTop = 0;
  }

  const isMusicPlaying = Boolean(
    state.currentSong && (state.isPlaying || state.playButtonState === "buffering")
  );
  if (isMusicPlaying) {
    triggerRefreshWithPtrAnimation("home");
  } else {
    window.location.reload();
  }
}

function switchNav(navName, { recordHistory = true } = {}) {
  const prevNav = state.activeNav;
  if (recordHistory && prevNav && prevNav !== navName) {
    state.navBackStack.push(prevNav);
    if (state.navBackStack.length > 30) state.navBackStack.shift();
    state.navForwardStack = [];
    state.forwardStack = [];
  }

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
  dom.sidebarNavItems?.forEach((btn) => {
    const active = btn.dataset.nav === navName;
    btn.classList.toggle("is-active", active);
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
  dom.desktopProfileBtn?.classList.toggle("is-active", navName === "profile");
  updateBottomNavPill(navName, { animate: true });

  syncOverlayVisibility();
  if (dom.mainScroll) dom.mainScroll.scrollTop = 0;

  if (navName === "artists") {
    renderArtistsDirectory();
  } else if (navName === "library") {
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

function getActiveHomeAllowedLanguages(chipLang = state.selectedLanguage) {
  if (chipLang && chipLang !== "All" && state.preferredLanguages.includes(chipLang)) {
    return [chipLang];
  }
  return state.preferredLanguages.length > 0 ? [...state.preferredLanguages] : [...STARTER_LANGUAGES];
}

function filterByLanguages(songs, selectedLanguages = getActiveHomeAllowedLanguages()) {
  const list =
    Array.isArray(selectedLanguages) && selectedLanguages.length > 0
      ? selectedLanguages
      : getActiveHomeAllowedLanguages();
  const allowedSet = new Set(list.filter((l) => ALLOWED_LANGUAGES.has(l)));
  return (songs || []).filter(
    (s) => s && s.language && ALLOWED_LANGUAGES.has(s.language) && allowedSet.has(s.language)
  );
}

function filterSongsForHome(songs, chipLang = state.selectedLanguage) {
  return filterByLanguages(songs, getActiveHomeAllowedLanguages(chipLang));
}

function syncArtistsDefaultLangFromPreferred() {
  if (state.preferredLanguages.length === 1) {
    state.artistsTab.language = state.preferredLanguages[0];
  } else {
    state.artistsTab.language = "All";
  }
  state.artistsTab.usePreferredDefault = true;
}

function updateOnboardingPickerControls() {
  const count = state.onboardingLanguages.length;
  if (dom.onboardingLangSummary) {
    dom.onboardingLangSummary.textContent =
      count > 0
        ? `Selected: ${state.onboardingLanguages.join(", ")}`
        : "Nothing selected yet";
  }
  if (dom.onboardingContinueBtn) {
    dom.onboardingContinueBtn.disabled = count === 0;
  }
  if (dom.onboardingLangWarning) {
    dom.onboardingLangWarning.hidden = true;
  }
}

function showLangOnboardingIfNeeded() {
  if (!state.needsLangOnboarding || !dom.langOnboardingModal) return;
  renderAllLanguagePickers();
  updateOnboardingPickerControls();
  dom.langOnboardingModal.hidden = false;
}

function createCheckmarkIconSpan() {
  const span = document.createElement("span");
  span.className = "lang-chip-check";
  span.setAttribute("aria-hidden", "true");
  span.innerHTML =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.2 8.5 6.6 11.8 12.8 4.4"/></svg>';
  return span;
}

function renderMultiLanguagePickerInto(containerEl, warningEl, { mode = "profile" } = {}) {
  if (!containerEl) return;
  const justToggledLang = containerEl.dataset.justToggledLang || "";
  if (justToggledLang) delete containerEl.dataset.justToggledLang;

  const selectedList =
    mode === "onboarding" ? state.onboardingLanguages : state.profileLangDraft;

  containerEl.innerHTML = "";
  STARTER_LANGUAGES.forEach((lang) => {
    const active = selectedList.includes(lang);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `lang-chip lang-picker-chip${active ? " is-active" : ""}${justToggledLang === lang ? " is-just-toggled" : ""}`;
    btn.setAttribute("aria-pressed", String(active));

    if (active) {
      btn.appendChild(createCheckmarkIconSpan());
    }
    const label = document.createElement("span");
    label.textContent = lang;
    btn.appendChild(label);

    btn.addEventListener("click", () => {
      containerEl.dataset.justToggledLang = lang;
      if (mode === "onboarding") {
        const isSel = state.onboardingLanguages.includes(lang);
        if (isSel) {
          state.onboardingLanguages = state.onboardingLanguages.filter((l) => l !== lang);
        } else {
          state.onboardingLanguages = STARTER_LANGUAGES.filter(
            (l) => l === lang || state.onboardingLanguages.includes(l)
          );
        }
        renderMultiLanguagePickerInto(containerEl, warningEl, { mode: "onboarding" });
        updateOnboardingPickerControls();
        return;
      }

      // Profile mode: allow deselecting down to empty; keep previous active selection until >= 1 picked
      const isSel = state.profileLangDraft.includes(lang);
      if (isSel) {
        state.profileLangDraft = state.profileLangDraft.filter((l) => l !== lang);
      } else {
        state.profileLangDraft = STARTER_LANGUAGES.filter(
          (l) => l === lang || state.profileLangDraft.includes(l)
        );
      }

      if (state.profileLangDraft.length === 0) {
        if (warningEl) {
          warningEl.textContent = "Choose at least one language";
          warningEl.hidden = false;
        }
        renderMultiLanguagePickerInto(containerEl, warningEl, { mode: "profile" });
        return;
      }

      if (warningEl) warningEl.hidden = true;
      state.preferredLanguages = [...state.profileLangDraft];
      saveJson(PREFERRED_LANGUAGES_KEY, state.preferredLanguages);
      try {
        localStorage.setItem(LANG_CONFIRMED_KEY, "1");
      } catch {
        // Ignore
      }

      if (
        state.selectedLanguage !== "All" &&
        !state.preferredLanguages.includes(state.selectedLanguage)
      ) {
        state.selectedLanguage = "All";
        try {
          sessionStorage.setItem(HOME_LANG_CHIP_SESSION_KEY, "All");
        } catch {
          // Ignore
        }
      }

      renderLanguageChips();
      renderMultiLanguagePickerInto(containerEl, warningEl, { mode: "profile" });
      clearStorageByPrefix(HOME_SNAPSHOT_PREFIX);
      if (state.activeNav === "home" && !isDesktopViewport()) {
        triggerRefreshWithPtrAnimation("home");
      } else {
        renderHomeScreen({ forceRefresh: true });
      }
    });
    containerEl.appendChild(btn);
  });
}

function renderAllLanguagePickers() {
  renderMultiLanguagePickerInto(dom.profileLangChips, dom.profileLangWarning, {
    mode: "profile",
  });
  renderMultiLanguagePickerInto(dom.onboardingLangChips, dom.onboardingLangWarning, {
    mode: "onboarding",
  });
  updateOnboardingPickerControls();
}

function renderLanguageChips() {
  const visibleChips = ["All", ...STARTER_LANGUAGES.filter((l) => state.preferredLanguages.includes(l))];
  if (state.selectedLanguage !== "All" && !state.preferredLanguages.includes(state.selectedLanguage)) {
    state.selectedLanguage = "All";
  }

  const containers = [dom.languageChips, dom.desktopLanguageChips].filter(Boolean);
  containers.forEach((container) => {
    container.innerHTML = "";
    visibleChips.forEach((lang) => {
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
        try {
          sessionStorage.setItem(HOME_LANG_CHIP_SESSION_KEY, lang);
        } catch {
          // Ignore
        }
        renderLanguageChips();
        if (state.activeNav === "home") {
          renderHomeScreen();
        }
      });

      container.appendChild(btn);
    });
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

/* ---------- iTunes Search API + Unified Language Tagging ---------- */

const SINGLE_LANGUAGE_ARTISTS = new Map();
if (Array.isArray(window.SSAI_ARTISTS_CATALOG)) {
  window.SSAI_ARTISTS_CATALOG.forEach((entry) => {
    if (!entry?.name) return;
    const langs = Array.isArray(entry.languages) ? entry.languages : [entry.language];
    // (d) ONLY artists that have a single language in artists.js (skip multi-language artists)
    if (langs.length === 1 && langs[0] && ALLOWED_LANGUAGES.has(langs[0])) {
      SINGLE_LANGUAGE_ARTISTS.set(entry.name.trim().toLowerCase(), langs[0]);
    }
  });
}

function mapGenreToLanguage(primaryGenreName, country = "IN") {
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

function isDubbedTeluguEntry(title, album, genre = "") {
  const titleAlb = `${title || ""} ${album || ""}`;
  const low = titleAlb.toLowerCase();
  const hasCue =
    low.includes("(telugu version)") ||
    low.includes("dubbed") ||
    /\btelugu\b/.test(low);
  const saysTelugu =
    String(genre || "").trim().toLowerCase() === "telugu" || /\btelugu\b/.test(low);
  return hasCue && saysTelugu && (low.includes("(telugu version)") || low.includes("dubbed"));
}

function detectItemLanguage({
  genre = "",
  title = "",
  album = "",
  artist = "",
  country = "IN",
} = {}) {
  // (a) iTunes primaryGenreName
  const genreLang = mapGenreToLanguage(genre, country);
  if (genreLang) return genreLang;

  // (b) Script in title / album / artist
  const combined = `${title || ""} ${album || ""} ${artist || ""}`;
  if (/[\u0C00-\u0C7F]/.test(combined)) return "Telugu";
  if (/[\u0B80-\u0BFF]/.test(combined)) return "Tamil";
  if (/[\u0900-\u097F]/.test(combined)) return "Hindi";

  // (c) Explicit language words in album or title
  const titleAlb = `${title || ""} ${album || ""}`.toLowerCase();
  if (/\btelugu\b/.test(titleAlb)) return "Telugu";
  if (/\btamil\b/.test(titleAlb)) return "Tamil";
  if (/\bhindi\b/.test(titleAlb)) return "Hindi";

  // (d) Single-language artist from artists.js (skip multi-language artists)
  const normArtist = String(artist || "").trim().toLowerCase();
  if (SINGLE_LANGUAGE_ARTISTS.has(normArtist)) {
    return SINGLE_LANGUAGE_ARTISTS.get(normArtist);
  }

  // Fallback for dubbed cue without genre
  if (isDubbedTeluguEntry(title, album, genre)) return "Telugu";

  // (e) Unknown
  return "Unknown";
}

function detectYouTubeChartLanguage(snippet) {
  const rawLang = (snippet?.defaultAudioLanguage || snippet?.defaultLanguage || "").toLowerCase();
  if (rawLang.startsWith("te")) return "Telugu";
  if (rawLang.startsWith("ta")) return "Tamil";
  if (rawLang.startsWith("hi")) return "Hindi";
  if (rawLang.startsWith("en")) return "English";

  const title = snippet?.title || "";
  if (/[\u0C00-\u0C7F]/.test(title) || /\btelugu\b/i.test(title)) return "Telugu";
  if (/[\u0B80-\u0BFF]/.test(title) || /\btamil\b/i.test(title)) return "Tamil";
  if (/[\u0900-\u097F]/.test(title) || /\bhindi\b/i.test(title)) return "Hindi";

  const ch = (snippet?.channelTitle || "").toLowerCase();
  for (const [lang, channels] of Object.entries(YT_LABEL_CHANNELS_BY_LANG)) {
    if (channels.some((c) => ch.includes(c))) return lang;
  }
  return "Unknown";
}

function shouldDropDubbedTrack(trackName, collectionName, targetLanguage) {
  const text = `${trackName || ""} ${collectionName || ""}`.toLowerCase();
  if (text.includes("malayalam") || text.includes("kannada")) {
    return true;
  }
  if ((text.includes("dubbed") || text.includes("telugu version")) && targetLanguage !== "Telugu") {
    return true;
  }
  if (text.includes("tamil version") && targetLanguage !== "Tamil") return true;
  if (text.includes("hindi version") && targetLanguage !== "Hindi") return true;
  return false;
}

function getCachedItunes(cacheKey) {
  return getMemoryOrStorageCache(cacheKey, ITUNES_CACHE_TTL_MS, true);
}

function setCachedItunes(cacheKey, items) {
  setMemoryAndStorageCache(cacheKey, items);
}

function getMemoryOrStorageCache(cacheKey, ttlMs, expectArray = false) {
  const mem = memoryCatalogCache.get(cacheKey);
  if (mem) {
    if (Date.now() - mem.cachedAt < ttlMs) {
      return mem.data;
    }
    memoryCatalogCache.delete(cacheKey);
  }
  try {
    const raw = localStorage.getItem(cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const payload = parsed?.items ?? parsed?.data;
    if (!parsed || typeof parsed.cachedAt !== "number" || (expectArray && !Array.isArray(payload))) {
      localStorage.removeItem(cacheKey);
      return null;
    }
    if (Date.now() - parsed.cachedAt >= ttlMs) {
      localStorage.removeItem(cacheKey);
      return null;
    }
    memoryCatalogCache.set(cacheKey, { cachedAt: parsed.cachedAt, data: payload });
    return payload;
  } catch {
    return null;
  }
}

function setMemoryAndStorageCache(cacheKey, payload) {
  const entry = { cachedAt: Date.now(), items: payload };
  memoryCatalogCache.set(cacheKey, { cachedAt: entry.cachedAt, data: payload });
  try {
    localStorage.setItem(cacheKey, JSON.stringify(entry));
  } catch {
    // Ignore storage quota errors
  }
}

function flushRequestQueue() {
  while (activeNetworkRequests < MAX_CONCURRENT_REQUESTS) {
    if (searchPoolWaiters.length > 0) {
      const nextSearch = searchPoolWaiters.shift();
      nextSearch();
      continue;
    }
    // Pause background Home/lazy requests while any search is running
    if (activeSearchOperations === 0 && bgPoolWaiters.length > 0) {
      const nextBg = bgPoolWaiters.shift();
      nextBg();
      continue;
    }
    break;
  }
}

function enqueuePooledRequest(fn, { priority = "background", dedupeKey = "" } = {}) {
  const key = dedupeKey ? `${priority === "search" ? "S" : "B"}:${dedupeKey}` : "";
  const globalUrlKey = dedupeKey ? String(dedupeKey) : "";
  if (globalUrlKey && urlInFlightRequests.has(globalUrlKey)) {
    return urlInFlightRequests.get(globalUrlKey);
  }

  const p = new Promise((resolve, reject) => {
    const run = async () => {
      activeNetworkRequests += 1;
      try {
        resolve(await fn());
      } catch (err) {
        reject(err);
      } finally {
        activeNetworkRequests -= 1;
        flushRequestQueue();
      }
    };

    const isSearch = priority === "search";
    const canRunNow =
      activeNetworkRequests < MAX_CONCURRENT_REQUESTS &&
      (isSearch || (activeSearchOperations === 0 && searchPoolWaiters.length === 0));

    if (canRunNow) {
      run();
    } else if (isSearch) {
      searchPoolWaiters.push(run);
    } else {
      bgPoolWaiters.push(run);
    }
  });

  if (globalUrlKey) {
    urlInFlightRequests.set(globalUrlKey, p);
    p.then(
      () => urlInFlightRequests.delete(globalUrlKey),
      () => urlInFlightRequests.delete(globalUrlKey)
    );
  }
  return p;
}

function delayWithSignal(ms, signal = null) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(Object.assign(new Error("Aborted"), { name: "AbortError" }));
      return;
    }
    const timer = setTimeout(() => {
      if (signal && onAbort) signal.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(Object.assign(new Error("Aborted"), { name: "AbortError" }));
    };
    if (signal) signal.addEventListener("abort", onAbort, { once: true });
  });
}

async function fetchWithTimeout(url, { signal = null, timeoutMs = SEARCH_TIMEOUT_MS } = {}) {
  const controller = new AbortController();
  let timedOut = false;
  let onParentAbort = null;

  if (signal) {
    if (signal.aborted) {
      controller.abort();
    } else {
      onParentAbort = () => controller.abort();
      signal.addEventListener("abort", onParentAbort, { once: true });
    }
  }

  const timerId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  try {
    const res = await fetch(url, { signal: controller.signal });
    return res;
  } catch (err) {
    if (timedOut) {
      const timeoutErr = new Error("Request timed out");
      timeoutErr.isTimeout = true;
      throw timeoutErr;
    }
    throw err;
  } finally {
    clearTimeout(timerId);
    if (signal && onParentAbort) {
      signal.removeEventListener("abort", onParentAbort);
    }
  }
}

/**
 * JSONP transport for CORS-restricted endpoints (such as Deezer public API).
 * Rejects after timeoutMs (default 6000ms) and always cleans up the injected script and global callback.
 */
function jsonp(url, timeoutMs = DEEZER_TIMEOUT_MS) {
  return new Promise((resolve, reject) => {
    const cbName = `ssaiJsonpCb_${Date.now()}_${++jsonpSeq}`;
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
      const timeoutErr = new Error("Deezer JSONP request timed out");
      timeoutErr.isTimeout = true;
      reject(timeoutErr);
    }, timeoutMs);

    script.onerror = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error("Deezer JSONP request failed"));
    };

    if (typeof URL === "function") {
      const parsed = new URL(url);
      parsed.searchParams.set("output", "jsonp");
      parsed.searchParams.set("callback", cbName);
      script.src = parsed.toString();
    } else {
      const sep = url.includes("?") ? "&" : "?";
      script.src = `${url}${sep}output=jsonp&callback=${encodeURIComponent(cbName)}`;
    }
    script.async = true;
    document.head.appendChild(script);
  });
}

function getCachedDeezer(cacheKey) {
  return getMemoryOrStorageCache(cacheKey, DEEZER_CACHE_TTL_MS, true);
}

function setCachedDeezer(cacheKey, items) {
  setMemoryAndStorageCache(cacheKey, items);
}

async function searchDeezer(
  term,
  {
    limit = 25,
    index = 0,
    forceRefresh = false,
    timeoutMs = DEEZER_TIMEOUT_MS,
    priority = "background",
    throwOnError = false,
    variantLabel = "",
  } = {}
) {
  const normalizedTerm = (term || "").trim();
  if (!normalizedTerm) return [];

  const cacheKey = `${DEEZER_CACHE_PREFIX}${limit}::${index}::${normalizedTerm.toLowerCase()}`;
  if (!forceRefresh) {
    const cached = getCachedDeezer(cacheKey);
    if (cached) {
      debugLogSearch({
        variant: variantLabel || normalizedTerm,
        source: "Deezer",
        status: "cache",
        resultCount: cached.length,
      });
      return cached;
    }
  }

  const params = new URLSearchParams({
    q: normalizedTerm,
    limit: String(limit),
  });
  if (index > 0) params.set("index", String(index));
  const fullUrl = `${DEEZER_API_URL}?${params.toString()}`;

  const inflightKey = `${priority}:${limit}::${index}::${normalizedTerm.toLowerCase()}`;
  if (!deezerInFlight.has(inflightKey)) {
    const promise = enqueuePooledRequest(
      async () => {
        if (typeof navigator !== "undefined" && navigator.onLine === false) {
          const offlineErr = Object.assign(new Error("Offline"), {
            isSourceError: true,
            source: "Deezer",
            status: "offline",
          });
          debugLogSearch({
            variant: variantLabel || normalizedTerm,
            source: "Deezer",
            status: "offline",
            resultCount: 0,
          });
          throw offlineErr;
        }

        let data;
        try {
          data = await jsonp(fullUrl, timeoutMs);
        } catch (err) {
          const st = err?.isTimeout ? "timeout" : "network-error";
          debugLogSearch({
            variant: variantLabel || normalizedTerm,
            source: "Deezer",
            status: st,
            resultCount: 0,
          });
          throw Object.assign(new Error(err?.message || "Deezer failed"), {
            isSourceError: true,
            source: "Deezer",
            status: st,
            isTimeout: Boolean(err?.isTimeout),
          });
        }

        if (data && data.error) {
          debugLogSearch({
            variant: variantLabel || normalizedTerm,
            source: "Deezer",
            status: data.error.code || "api-error",
            resultCount: 0,
          });
          throw Object.assign(new Error(data.error.message || "Deezer API error"), {
            isSourceError: true,
            source: "Deezer",
            status: data.error.code || "api-error",
          });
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
              language: detectItemLanguage({
                genre: "Deezer",
                title: track.title,
                album: track.album?.title || "",
                artist: track.artist.name,
              }),
              source: "deezer",
            };
          })
          .filter(Boolean);

        debugLogSearch({
          variant: variantLabel || normalizedTerm,
          source: "Deezer",
          status: 200,
          resultCount: items.length,
        });
        setCachedDeezer(cacheKey, items);
        return items;
      },
      { priority, dedupeKey: fullUrl }
    );

    deezerInFlight.set(inflightKey, promise);
    promise.then(
      () => deezerInFlight.delete(inflightKey),
      () => deezerInFlight.delete(inflightKey)
    );
  }

  try {
    return await deezerInFlight.get(inflightKey);
  } catch (err) {
    if (throwOnError) throw err;
    return [];
  }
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
    signal = null,
    timeoutMs = SEARCH_TIMEOUT_MS,
    priority = "background",
    throwOnError = false,
    variantLabel = "",
  } = {}
) {
  const normalizedTerm = term.trim();
  if (!normalizedTerm) return [];

  const modeTag = skipGenreFilter ? "raw" : "tagged";
  const cacheKey = `${ITUNES_CACHE_PREFIX}${modeTag}:${country}:${limit}:${offset}:${attribute || "any"}:${normalizedTerm.toLowerCase()}`;
  if (!forceRefresh) {
    const cached = getCachedItunes(cacheKey);
    if (cached) {
      debugLogSearch({
        variant: variantLabel || normalizedTerm,
        source: `iTunes ${country}`,
        status: "cache",
        resultCount: cached.length,
      });
      return skipGenreFilter ? cached : filterAndDedupeSongs(cached, filterLanguage);
    }
  }

  const params = new URLSearchParams({
    term: normalizedTerm,
    country,
    media: "music",
    entity: "song",
    limit: String(limit),
  });
  if (offset > 0) params.set("offset", String(offset));
  if (attribute) params.set("attribute", attribute);
  const fullUrl = `${ITUNES_API_URL}?${params.toString()}`;

  const inflightKey = `${priority}:${modeTag}::${country}::${limit}::${offset}::${attribute}::${normalizedTerm.toLowerCase()}`;
  if (!itunesInFlight.has(inflightKey)) {
    const promise = enqueuePooledRequest(
      async () => {
        if (signal?.aborted) return [];
        if (typeof navigator !== "undefined" && navigator.onLine === false) {
          throw {
            isSourceError: true,
            source: `iTunes ${country}`,
            status: "offline",
            title: "No Internet Connection",
            message: "You are offline. Connect to the internet to browse songs.",
          };
        }

        const attemptFetch = async () => {
          try {
            return await fetchWithTimeout(fullUrl, { signal, timeoutMs });
          } catch (err) {
            if (err?.name === "AbortError" && !err?.isTimeout) {
              throw err;
            }
            const st = err?.isTimeout ? "timeout" : "network-error";
            debugLogSearch({
              variant: variantLabel || normalizedTerm,
              source: `iTunes ${country}`,
              status: st,
              resultCount: 0,
            });
            throw {
              isSourceError: true,
              source: `iTunes ${country}`,
              status: st,
              isTimeout: Boolean(err?.isTimeout),
              title: "No Internet Connection",
              message: "Could not reach iTunes Search API. Check your connection and try again.",
            };
          }
        };

        let res = await attemptFetch();

        // If iTunes returns 403 or 429, wait 1.5s and retry once
        if (res.status === 403 || res.status === 429) {
          debugLogSearch({
            variant: variantLabel || normalizedTerm,
            source: `iTunes ${country}`,
            status: `${res.status} (retrying in 1.5s)`,
            resultCount: 0,
          });
          await delayWithSignal(1500, signal);
          res = await attemptFetch();
        }

        if (!res.ok) {
          debugLogSearch({
            variant: variantLabel || normalizedTerm,
            source: `iTunes ${country}`,
            status: res.status,
            resultCount: 0,
          });
          throw {
            isSourceError: true,
            source: `iTunes ${country}`,
            status: res.status,
            title: res.status === 403 || res.status === 429 ? "Rate Limited" : "Music Catalog Unavailable",
            message: `iTunes Search returned status ${res.status}.`,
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

          const detectedLang = detectItemLanguage({
            genre: track.primaryGenreName,
            title: track.trackName,
            album: track.collectionName,
            artist: track.artistName,
            country,
          });
          const mappedLang = ALLOWED_LANGUAGES.has(detectedLang) ? detectedLang : null;
          if (!skipGenreFilter && !mappedLang) return;
          seenIds.add(id);

          const dubbedFlag = isDubbedTeluguEntry(
            track.trackName,
            track.collectionName,
            track.primaryGenreName
          );
          const finalLang = dubbedFlag ? "Telugu" : mappedLang || "Unknown";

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
            trackViewUrl: track.trackViewUrl || "",
            durationMs: Number(track.trackTimeMillis) || 0,
            genre: track.primaryGenreName || "",
            language: finalLang,
            dubbed: dubbedFlag,
            source: "itunes",
          });
        });

        debugLogSearch({
          variant: variantLabel || normalizedTerm,
          source: `iTunes ${country}`,
          status: res.status,
          resultCount: items.length,
        });

        if (!skipGenreFilter) {
          console.log(
            `[SSAI Music][iTunes primaryGenreName][${logContext || `${country}:${normalizedTerm}`}]`,
            [...distinctGenres]
          );
        }

        setCachedItunes(cacheKey, items);
        return items;
      },
      { priority, dedupeKey: fullUrl }
    );

    itunesInFlight.set(inflightKey, promise);
    promise.then(
      () => itunesInFlight.delete(inflightKey),
      () => itunesInFlight.delete(inflightKey)
    );
  }

  let rawItems;
  try {
    rawItems = await itunesInFlight.get(inflightKey);
  } catch (err) {
    if (throwOnError || err?.title === "No Internet Connection") throw err;
    return [];
  }
  return skipGenreFilter ? rawItems : filterAndDedupeSongs(rawItems, filterLanguage);
}

/* ---------- Song Type Classification & Listening History ---------- */

const SONG_TYPE_LABELS = {
  melody: "Melody",
  mass: "Mass",
  dj: "DJ",
  folk: "Folk",
  devotional: "Devotional",
  sad: "Sad",
  love: "Love / Romantic",
};

function classifySongTypes(song) {
  if (!song) return [];
  const text = `${song.title || ""} ${song.album || ""} ${song.artist || ""} ${song.genre || ""}`.toLowerCase();
  const isDjOrRemix = /\b(dj|remix|club|bass)\b|dhol mix/.test(text) || song.kind === "dj";
  const found = [];

  if (isDjOrRemix) found.push("dj");
  if (/\b(mass|title song|theme|entry|intro|bgm)\b/.test(text) || song.kind === "mass") {
    found.push("mass");
  }
  if (/\b(folk|janapada|telangana|bonalu|dappu)\b/.test(text) || song.kind === "folk") {
    found.push("folk");
  }
  if (/\b(devotional|spiritual|bhakti|bhajan|aarti|stotram|stothram|suprabhatam|hanuman|ganesh|shiva|venkateswara|ayyappa|krishna)\b/.test(text)) {
    found.push("devotional");
  }
  if (/\b(sad|viraham|heartbreak|pain|broken|tears|judai|dard|bewafa|alvida|kanneeru|vidai)\b/.test(text)) {
    found.push("sad");
  }
  if (/\b(love|prema|ishq|pyar|kadhal|romantic|romance)\b/.test(text)) {
    found.push("love");
  }

  // Melody: melody singers for that language OR keywords, and NOT dj/remix
  const singers = MELODY_SINGERS_BY_LANG[song.language] || [];
  const hasMelodySinger = singers.some((s) =>
    normalizeSearchText(song.artist || "").includes(normalizeSearchText(s))
  );
  if (!isDjOrRemix && (hasMelodySinger || /\b(melody|acoustic|unplugged)\b/.test(text))) {
    found.push("melody");
  }

  return [...new Set(found)].slice(0, 2);
}

function computeTopSongType(selectedLanguages = getActiveHomeAllowedLanguages()) {
  const allowedSet = new Set(selectedLanguages);
  const pool = (state.history || [])
    .filter((item) => item && item.language && allowedSet.has(item.language))
    .slice(0, 50);

  if (pool.length === 0) return null;

  const scores = new Map();
  pool.forEach((item, ageRank) => {
    const types = Array.isArray(item.types) && item.types.length > 0 ? item.types : classifySongTypes(item);
    const weight = Math.pow(0.94, ageRank);
    types.forEach((typeId) => {
      scores.set(typeId, (scores.get(typeId) || 0) + weight);
    });
  });

  if (scores.size === 0) {
    return { id: "melody", label: SONG_TYPE_LABELS.melody, weight: 1 };
  }
  const top = [...scores.entries()].sort((a, b) => b[1] - a[1])[0];
  return { id: top[0], label: SONG_TYPE_LABELS[top[0]] || "Melody", weight: top[1] };
}

function recordPlayHistory(song) {
  const detected = ALLOWED_LANGUAGES.has(song.language)
    ? song.language
    : detectItemLanguage({
        genre: song.genre || "",
        title: song.title,
        album: song.album,
        artist: song.artist,
      });
  const validLang = ALLOWED_LANGUAGES.has(detected) ? detected : "Unknown";
  const songTypes = classifySongTypes({ ...song, language: validLang });
  const entry = {
    id: song.id,
    artistId: song.artistId || "",
    collectionId: song.collectionId || "",
    releaseDate: song.releaseDate || "",
    title: song.title,
    artist: song.artist,
    album: song.album || "",
    genre: song.genre || "",
    language: validLang,
    types: songTypes,
    dubbed: Boolean(song.dubbed),
    artwork: getPrimaryCoverUrl(song, 600),
    itunesArtwork: song.itunesArtwork || "",
    deezerArtwork: song.deezerArtwork || "",
    coverBig: song.coverBig || "",
    youtubeThumb: song.youtubeThumb || "",
    artworkResolution: Number(song.artworkResolution) || 0,
    previewUrl: song.previewUrl || "",
    trackViewUrl: song.trackViewUrl || "",
    durationMs: Number(song.durationMs) || 0,
    isYouTubeDirect: Boolean(song.isYouTubeDirect),
    youtubeVideoId: song.youtubeVideoId || "",
    rawYtTitle: song.rawYtTitle || "",
    rawYtChannel: song.rawYtChannel || "",
    showYtBadge: Boolean(song.showYtBadge),
    timestamp: Date.now(),
  };

  state.history = [entry, ...state.history].slice(0, MAX_HISTORY);
  saveJson(HISTORY_KEY, state.history);
  updateLibraryUI();
  updateProfileUI();
}

function getRecent20Ids() {
  return new Set(state.history.slice(0, 20).map((item) => item.id));
}

function filterOutRecent20(songs) {
  const recent = getRecent20Ids();
  return (songs || []).filter((s) => s && !recent.has(s.id));
}

function computeTasteProfile() {
  const now = Date.now();
  const artistScores = new Map();
  const langScores = new Map();
  let validPlays = 0;

  // Weight listening history (recent plays higher) + favorites + followed/picked artists
  state.history.forEach((item, index) => {
    if (item.language && !ALLOWED_LANGUAGES.has(item.language)) return;
    validPlays += 1;
    const ageDays = Math.max(0, (now - (item.timestamp || now)) / 86400000);
    const recencyBoost = index < 15 ? 1.35 : 1;
    const weight = (1 / (1 + ageDays * 0.25)) * recencyBoost;

    if (item.artist) {
      const primaryArtist = cleanArtistForLyrics(item.artist) || item.artist;
      artistScores.set(primaryArtist, (artistScores.get(primaryArtist) || 0) + weight);
    }
    if (item.language && ALLOWED_LANGUAGES.has(item.language)) {
      langScores.set(item.language, (langScores.get(item.language) || 0) + weight);
    }
  });

  state.favorites.forEach((fav) => {
    if (fav.artist) {
      const p = cleanArtistForLyrics(fav.artist) || fav.artist;
      artistScores.set(p, (artistScores.get(p) || 0) + 1.8);
    }
    if (fav.language && ALLOWED_LANGUAGES.has(fav.language)) {
      langScores.set(fav.language, (langScores.get(fav.language) || 0) + 1.5);
    }
  });

  state.followedArtists.forEach((fa) => {
    if (fa?.name) {
      artistScores.set(fa.name, (artistScores.get(fa.name) || 0) + 2.2);
      const aLang = guessArtistLanguage(fa.name);
      langScores.set(aLang, (langScores.get(aLang) || 0) + 1.2);
    }
  });

  state.pickedArtists.forEach((pa) => {
    artistScores.set(pa, (artistScores.get(pa) || 0) + 1.2);
  });

  if (state.ytImported) {
    (state.ytImported.tasteArtists || []).forEach((entry) => {
      if (entry?.name) {
        artistScores.set(entry.name, (artistScores.get(entry.name) || 0) + (entry.weight || 1.5));
      }
    });
    (state.ytImported.tasteLanguages || []).forEach((entry) => {
      if (entry?.language && ALLOWED_LANGUAGES.has(entry.language)) {
        langScores.set(entry.language, (langScores.get(entry.language) || 0) + (entry.weight || 1.5));
      }
    });
  }

  const topArtists = [...artistScores.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([name]) => name);

  const topLanguageEntry = [...langScores.entries()].sort((a, b) => b[1] - a[1])[0];
  const topLanguage = topLanguageEntry ? topLanguageEntry[0] : "Telugu";

  return {
    topArtists,
    topLanguage,
    totalPlays: validPlays,
    hasAnySignals:
      validPlays > 0 ||
      state.favorites.length > 0 ||
      state.followedArtists.length > 0 ||
      state.pickedArtists.length > 0 ||
      Boolean(state.ytImported?.likedSongs?.length || state.ytImported?.tasteArtists?.length),
  };
}

function getUniqueRecentSongs(limit = 15, languageFilter = "All") {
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

function detectDominantMoodFromHistory() {
  const combined = [...state.history.slice(0, 30), ...state.favorites.slice(0, 15)];
  let sadScore = 0;
  let melodyScore = 0;
  combined.forEach((item, idx) => {
    const text = `${item.title || ""} ${item.album || ""} ${item.genre || ""}`.toLowerCase();
    const weight = idx < 10 ? 1.5 : 1;
    if (/\b(sad|heartbreak|viraham|pain|broken|cry|alone)\b/.test(text)) sadScore += weight;
    if (/\b(melody|love|romantic|mellow|feel|breeze|rain)\b/.test(text)) melodyScore += weight;
  });
  if (sadScore >= 2 && sadScore >= melodyScore) return { id: "sad", label: "Your sad songs" };
  if (melodyScore >= 2) return { id: "melody", label: "Your melodies" };
  return null;
}

function detectPreferredEraDecade() {
  const counts = new Map();
  const combined = [...state.history.slice(0, 40), ...state.favorites.slice(0, 20)];
  combined.forEach((item, idx) => {
    const yr = item.releaseDate ? Number(String(item.releaseDate).slice(0, 4)) : 0;
    if (yr >= 1960 && yr <= 2029) {
      const decade = Math.floor(yr / 10) * 10;
      const weight = idx < 12 ? 1.5 : 1;
      counts.set(decade, (counts.get(decade) || 0) + weight);
    }
  });
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  return top ? top[0] : null;
}

/* ---------- Artists Catalog Helpers & Directory Tab ---------- */

const ARTIST_FILTER_GROUPS = [
  "All",
  "Singers",
  "Music Directors",
  "Folk",
  "Rap and Hip-Hop",
  "Female Voices",
  "Legends",
  "Local and Indie",
  "Pan-India",
];

function attachLazyFadeImg(imgEl, url, { alt = "", onError = null } = {}) {
  if (!imgEl || !url) return;
  imgEl.alt = alt;
  imgEl.loading = "lazy";
  imgEl.classList.add("lazy-fade-img");
  imgEl.classList.remove("is-loaded");
  imgEl.onload = () => imgEl.classList.add("is-loaded");
  imgEl.onerror = () => {
    if (typeof onError === "function") {
      onError();
    } else {
      imgEl.remove();
    }
  };
  imgEl.src = url;
  if (url.startsWith("data:image/svg") || (imgEl.complete && imgEl.naturalWidth > 0)) {
    imgEl.classList.add("is-loaded");
  }
}

function isValidArtistPhotoUrl(url) {
  const clean = (url || "").trim();
  if (!clean) return false;
  // Deezer returns /images/artist//500x500-... when an artist has no real photo
  if (/\/images\/artist\/\/\d+x\d+/i.test(clean)) return false;
  return true;
}

function isMatchingArtistName(expectedName, candidateName) {
  const a = normalizeSearchText(expectedName);
  const b = normalizeSearchText(candidateName);
  if (!a || !b) return false;
  if (a === b || a.includes(b) || b.includes(a)) return true;
  const compactA = a.replace(/\s+/g, "");
  const compactB = b.replace(/\s+/g, "");
  if (compactA === compactB || compactA.includes(compactB) || compactB.includes(compactA)) {
    return true;
  }
  const tokensA = a.split(" ").filter((w) => w.length >= 3);
  const tokensB = b.split(" ").filter((w) => w.length >= 3);
  return tokensA.some((ta) => tokensB.some((tb) => ta === tb || levenshteinSimilarity(ta, tb) >= 0.84));
}

function getCachedArtistMeta(artistName) {
  const key = `${ARTIST_META_CACHE_PREFIX}${normalizeSearchText(artistName)}`;
  if (memoryCatalogCache.has(key)) return memoryCatalogCache.get(key);
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    memoryCatalogCache.set(key, parsed);
    return parsed;
  } catch {
    return null;
  }
}

function setCachedArtistMeta(artistName, meta) {
  const key = `${ARTIST_META_CACHE_PREFIX}${normalizeSearchText(artistName)}`;
  memoryCatalogCache.set(key, meta);
  try {
    localStorage.setItem(key, JSON.stringify(meta));
  } catch {
    // Ignore storage quota errors
  }
}

async function checkItunesArtistAndSongs(artistName, country) {
  const clean = (artistName || "").trim();
  if (!clean) return { verifiedEmpty: false, artistId: "", hasSongs: false };

  const params = new URLSearchParams({
    term: clean,
    country,
    media: "music",
    entity: "song",
    limit: "5",
  });

  try {
    const res = await enqueuePooledRequest(() =>
      fetchWithTimeout(`${ITUNES_API_URL}?${params.toString()}`, {
        timeoutMs: SEARCH_TIMEOUT_MS,
      })
    );
    if (res.status === 403 || res.status === 429 || !res.ok) {
      return { verifiedEmpty: false, artistId: "", hasSongs: false };
    }
    const json = await res.json().catch(() => ({ results: [] }));
    const results = Array.isArray(json.results) ? json.results : [];
    const exactHit = results.find(
      (r) => r.artistName && isMatchingArtistName(clean, r.artistName)
    );
    if (exactHit) {
      return {
        verifiedEmpty: false,
        artistId: exactHit.artistId ? String(exactHit.artistId) : "",
        hasSongs: true,
      };
    }
    if (results.length > 0) {
      return {
        verifiedEmpty: false,
        artistId: "",
        hasSongs: true,
      };
    }
    return { verifiedEmpty: true, artistId: "", hasSongs: false };
  } catch {
    return { verifiedEmpty: false, artistId: "", hasSongs: false };
  }
}

async function hydrateDirectoryArtistCard(cardEl, artistObj, { hideIfNoSongs = true } = {}) {
  const cached = getCachedArtistMeta(artistObj.name);
  const applyMeta = (meta) => {
    if (!meta) return;
    if (hideIfNoSongs && meta.hasSongs === false) {
      cardEl.hidden = true;
      if (dom.artistsGrid && dom.artistsEmpty && cardEl.parentNode === dom.artistsGrid) {
        const visibleCount = dom.artistsGrid.querySelectorAll(".artist-dir-card:not([hidden])").length;
        dom.artistsEmpty.hidden = visibleCount > 0;
      }
      return;
    }
    const avatar = cardEl.querySelector(".round-avatar");
    if (avatar && isValidArtistPhotoUrl(meta.photo) && !avatar.querySelector("img")) {
      const img = document.createElement("img");
      attachLazyFadeImg(img, meta.photo, { alt: artistObj.name });
      avatar.appendChild(img);
    }
    cardEl.dataset.deezerArtistId = meta.deezerArtistId || "";
    cardEl.dataset.itunesArtistId = meta.artistId || "";
  };

  if (cached) {
    // Discard stale placeholder Deezer URLs if cached from an earlier version
    if (cached.photo && !isValidArtistPhotoUrl(cached.photo)) {
      cached.photo = "";
      setCachedArtistMeta(artistObj.name, cached);
    }
    applyMeta(cached);
    return;
  }

  let photo = artistObj.image && isValidArtistPhotoUrl(artistObj.image) ? artistObj.image : "";
  let deezerArtistId = artistObj.deezerArtistId || "";
  let artistId = artistObj.artistId || "";
  let hasSongs = Boolean(artistObj.hasSongs);
  let dzSucceeded = false;
  let itunesVerifiedEmpty = false;

  try {
    if (!photo || !deezerArtistId) {
      const dzRes = await deezerJsonpCached(
        `/search/artist?q=${encodeURIComponent(artistObj.name)}&limit=1`
      ).catch(() => null);
      if (dzRes && !dzRes.error) {
        dzSucceeded = true;
        const dzArtist = Array.isArray(dzRes.data) ? dzRes.data[0] : null;
        if (dzArtist && isMatchingArtistName(artistObj.name, dzArtist.name)) {
          deezerArtistId = dzArtist.id ? String(dzArtist.id) : "";
          const rawPhoto = dzArtist.picture_big || dzArtist.picture_xl || dzArtist.picture_medium || "";
          if (isValidArtistPhotoUrl(rawPhoto)) {
            photo = rawPhoto;
          }
          if ((Number(dzArtist.nb_album) || 0) > 0 || (Number(dzArtist.nb_fan) || 0) > 0) {
            hasSongs = true;
          }
        }
      }
    } else {
      dzSucceeded = true;
    }

    if (!hasSongs || !artistId) {
      const lang = artistObj.language || "Telugu";
      const country = getCountryForLanguage(lang);
      const itCheck = await checkItunesArtistAndSongs(artistObj.name, country);
      if (itCheck.hasSongs) {
        hasSongs = true;
        if (!artistId && itCheck.artistId) {
          artistId = itCheck.artistId;
        }
      } else if (itCheck.verifiedEmpty) {
        itunesVerifiedEmpty = true;
      }
    }
  } catch {
    dzSucceeded = false;
  }

  const meta = { photo, deezerArtistId, artistId, hasSongs };
  // Cache permanently in localStorage only when we either confirmed songs or verified iTunes returned empty (not 403/429)
  if (hasSongs || (dzSucceeded && itunesVerifiedEmpty)) {
    setCachedArtistMeta(artistObj.name, meta);
  }
  applyMeta(meta);
}

function renderArtistsFilterChips() {
  if (!dom.artistsGroupChips || !dom.artistsLangChips) return;

  dom.artistsGroupChips.innerHTML = "";
  ARTIST_FILTER_GROUPS.forEach((group) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `lang-chip${state.artistsTab.group === group ? " is-active" : ""}`;
    btn.textContent = group;
    btn.addEventListener("click", () => {
      state.artistsTab.group = group;
      renderArtistsDirectory();
    });
    dom.artistsGroupChips.appendChild(btn);
  });

  dom.artistsLangChips.innerHTML = "";
  CHIP_LANGUAGES.forEach((lang) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `lang-chip${state.artistsTab.language === lang ? " is-active" : ""}`;
    btn.textContent = lang;
    btn.addEventListener("click", () => {
      state.artistsTab.language = lang;
      state.artistsTab.usePreferredDefault = false;
      renderArtistsDirectory();
    });
    dom.artistsLangChips.appendChild(btn);
  });
}

function createArtistDirectoryCard(entry) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "artist-dir-card";

  const avatar = document.createElement("div");
  avatar.className = "round-avatar";
  avatar.textContent = getInitials(entry.name);

  if (isValidArtistPhotoUrl(entry.image)) {
    const img = document.createElement("img");
    attachLazyFadeImg(img, entry.image, { alt: entry.name });
    avatar.appendChild(img);
  }

  const nameEl = document.createElement("span");
  nameEl.className = "round-artist-name";
  nameEl.textContent = entry.name;

  btn.append(avatar, nameEl);
  btn.addEventListener("click", () => {
    const cached = getCachedArtistMeta(entry.name);
    openArtistPage({
      name: entry.name,
      language: entry.language,
      artistId: cached?.artistId || entry.artistId || "",
      deezerArtistId: cached?.deezerArtistId || entry.deezerArtistId || "",
      image: cached?.photo || entry.image || "",
    });
  });
  return btn;
}

let artistsLiveSearchTimer = null;
let artistsLiveSearchToken = 0;

async function searchLiveArtistsForDirectory(rawQuery, existingNamesSet, token) {
  const query = (rawQuery || "").trim();
  if (query.length < 2) return;

  const country = getCountryForLanguage(
    state.artistsTab.language !== "All" ? state.artistsTab.language : "Telugu"
  );

  const [dzRes, itRes] = await Promise.all([
    deezerJsonpCached(`/search/artist?q=${encodeURIComponent(query)}&limit=10`).catch(() => null),
    searchItunesEntityCached(query, country, "musicArtist", 8).catch(() => []),
  ]);

  if (token !== artistsLiveSearchToken || state.activeNav !== "artists") return;
  if (state.artistsTab.query !== query) return;

  const merged = mergeSearchArtists(dzRes?.data, itRes);
  const additions = merged.filter((a) => {
    const norm = normalizeSearchText(a.name);
    return norm && !existingNamesSet.has(norm);
  });

  if (additions.length === 0) return;

  const fragment = document.createDocumentFragment();
  const extraCards = [];
  additions.forEach((a) => {
    const photo = isValidArtistPhotoUrl(a.image) ? a.image : "";
    const entry = {
      name: a.name,
      language: state.artistsTab.language !== "All" ? state.artistsTab.language : "Telugu",
      artistId: a.artistId || "",
      deezerArtistId: a.deezerArtistId || "",
      image: photo,
      hasSongs: true,
    };
    const cardEl = createArtistDirectoryCard(entry);
    extraCards.push({ el: cardEl, entry });
    fragment.appendChild(cardEl);
  });

  dom.artistsGrid.appendChild(fragment);
  dom.artistsEmpty.hidden = false;
  const visibleCount = dom.artistsGrid.querySelectorAll(".artist-dir-card:not([hidden])").length;
  dom.artistsEmpty.hidden = visibleCount > 0;

  extraCards.forEach(({ el, entry }) => {
    if (state.artistGridObserver) {
      el.dataset.artistIdx = String(dom.artistsGrid.children.length);
      state.artistGridObserver.observe(el);
    } else {
      hydrateDirectoryArtistCard(el, entry);
    }
  });
}

function renderArtistsDirectory() {
  renderArtistsFilterChips();
  if (!dom.artistsGrid) return;

  if (state.artistGridObserver) {
    state.artistGridObserver.disconnect();
    state.artistGridObserver = null;
  }
  clearTimeout(artistsLiveSearchTimer);
  const liveToken = ++artistsLiveSearchToken;

  const catalog = Array.isArray(window.SSAI_ARTISTS_CATALOG)
    ? window.SSAI_ARTISTS_CATALOG
    : [];
  const { group, language, query, usePreferredDefault } = state.artistsTab;
  const normQ = normalizeSearchText(query);
  const preferredLangSet = new Set(
    state.preferredLanguages.length > 0 ? state.preferredLanguages : STARTER_LANGUAGES
  );

  const filtered = catalog.filter((entry) => {
    const langs = entry.languages || [entry.language];
    if (language !== "All") {
      if (!langs.includes(language)) return false;
    } else if (usePreferredDefault && !normQ) {
      if (!langs.some((l) => preferredLangSet.has(l))) return false;
    }
    if (group !== "All") {
      const groups = entry.groups || [entry.group];
      if (!groups.includes(group)) return false;
    }
    if (normQ && !normalizeSearchText(entry.name).includes(normQ)) return false;
    return true;
  });

  dom.artistsGrid.innerHTML = "";
  dom.artistsEmpty.hidden = filtered.length > 0 || query.length >= 2;

  const fragment = document.createDocumentFragment();
  const cards = [];
  const existingNamesSet = new Set();

  filtered.forEach((entry) => {
    existingNamesSet.add(normalizeSearchText(entry.name));
    const btn = createArtistDirectoryCard(entry);
    cards.push({ el: btn, entry });
    fragment.appendChild(btn);
  });

  dom.artistsGrid.appendChild(fragment);

  const cardByEl = new Map();
  cards.forEach(({ el, entry }) => cardByEl.set(el, entry));

  if (typeof IntersectionObserver === "function") {
    state.artistGridObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((ioEntry) => {
          if (!ioEntry.isIntersecting) return;
          obs.unobserve(ioEntry.target);
          const item = cardByEl.get(ioEntry.target);
          if (item) {
            hydrateDirectoryArtistCard(ioEntry.target, item);
          }
        });
      },
      { root: dom.mainScroll || null, rootMargin: "160px 0px" }
    );

    cards.forEach(({ el }) => {
      state.artistGridObserver.observe(el);
    });
  } else {
    cards.forEach(({ el, entry }) => hydrateDirectoryArtistCard(el, entry));
  }

  // Allow finding any artist by name when typing in the Artists search box
  if (query.trim().length >= 2) {
    artistsLiveSearchTimer = setTimeout(() => {
      searchLiveArtistsForDirectory(query, existingNamesSet, liveToken);
    }, 320);
  }
}

/* ---------- Mood & Theme Playlists (16 Recipes + Localized Home Titles) ---------- */

const YT_RELEVANCE_LANG = {
  Telugu: "te",
  Hindi: "hi",
  Tamil: "ta",
  English: "en",
};

const YT_PLAYLIST_QUERIES = {
  dj: {
    Telugu: [
      "telugu dj songs",
      "latest telugu dj songs 2026",
      "telangana dj songs",
      "telugu folk dj songs",
      "telugu mass dj songs",
    ],
    Hindi: ["hindi dj remix songs", "bollywood dj songs"],
    Tamil: ["tamil dj songs", "tamil kuthu songs", "tamil gaana songs"],
    English: ["english dj remix songs", "edm party songs"],
  },
  folk: {
    Telugu: [
      "telugu folk songs",
      "telangana folk songs",
      "janapada songs telugu",
      "telugu folk dj songs",
    ],
    Hindi: ["hindi folk songs", "bollywood folk songs"],
    Tamil: ["tamil folk songs", "tamil village folk songs"],
    English: ["english acoustic folk songs", "indie folk hits"],
  },
  mass: {
    Telugu: ["telugu mass songs", "telugu mass item songs"],
    Hindi: ["bollywood mass dance songs", "hindi item songs"],
    Tamil: ["tamil mass songs", "tamil mass kuthu hits"],
    English: ["english club banger songs", "bass boost edm dance hits"],
  },
};

const MOOD_RECIPES = [
  {
    id: "melody",
    group: "chill",
    sourceType: "itunes",
    title: "Melody",
    sub: "Soothing tunes",
    minSongs: ITUNES_PLAYLIST_MIN_SONGS,
    includeArtistsByLang: {
      Telugu: [
        "Sid Sriram",
        "Chinmayi",
        "Karthik",
        "Hariharan",
        "S. P. Balasubrahmanyam",
        "Sunitha",
        "Shreya Ghoshal",
      ],
      Tamil: [
        "Hariharan",
        "Karthik",
        "Chinmayi",
        "Sid Sriram",
        "S. P. Balasubrahmanyam",
      ],
      Hindi: [
        "Arijit Singh",
        "Shreya Ghoshal",
        "Atif Aslam",
        "Jubin Nautiyal",
      ],
      English: ["Ed Sheeran", "Adele", "Sam Smith"],
    },
    excludeKeywords: ["remix", "dj", "lofi"],
    terms: ["melody", "soft songs", "evergreen melody"],
  },
  {
    id: "rain",
    group: "chill",
    sourceType: "itunes",
    title: "Rain Songs",
    sub: "Monsoon magic",
    minSongs: ITUNES_PLAYLIST_MIN_SONGS,
    includeKeywords: [
      "rain",
      "vaana",
      "varsham",
      "baarish",
      "barsaat",
      "mazhai",
      "monsoon",
      "chinuku",
      "jallu",
      "megham",
      "saawan",
      "badal",
    ],
    termsByLang: {
      Telugu: ["varsham", "vaana", "rain songs", "chinuku", "megham", "monsoon"],
      Hindi: ["baarish", "barsaat", "saawan", "rain songs", "badal", "monsoon"],
      Tamil: ["mazhai", "rain songs", "monsoon", "megham"],
      English: ["rain", "monsoon", "rainy day"],
    },
    terms: ["rain", "varsham", "baarish", "mazhai", "monsoon"],
  },
  {
    id: "classics",
    group: "nostalgia",
    sourceType: "classics",
    title: "Classics",
    sub: "Timeless soundtracks",
    minSongs: 3,
    terms: ["classics", "evergreen"],
  },
  {
    id: "sad",
    group: "nostalgia",
    sourceType: "itunes",
    title: "Sad Songs",
    sub: "Viraham & heartbreak",
    minSongs: ITUNES_PLAYLIST_MIN_SONGS,
    includeKeywords: [
      "sad",
      "viraham",
      "heartbreak",
      "pain",
      "broken",
      "tears",
      "judai",
      "dard",
      "bewafa",
      "alvida",
      "kanneeru",
      "kanner",
      "vidai",
      "bhaavam",
    ],
    excludeKeywords: ["remix", "dj"],
    termsByLang: {
      Telugu: ["sad", "viraham", "heartbreak", "pain", "kanneeru", "broken"],
      Hindi: ["sad", "dard", "judai", "bewafa", "alvida", "heartbreak"],
      Tamil: ["sad", "pain", "broken", "heartbreak", "kanneer", "vidai"],
      English: ["sad", "heartbreak", "broken", "tears", "pain"],
    },
    terms: ["sad", "heartbreak", "pain", "viraham", "dard"],
  },
  {
    id: "devotional",
    group: "nostalgia",
    sourceType: "itunes",
    title: "Devotional",
    sub: "Peace & bhakti",
    minSongs: ITUNES_PLAYLIST_MIN_SONGS,
    includeGenres: ["devotional", "spiritual"],
    includeKeywords: [
      "bhakti",
      "bhajan",
      "aarti",
      "stotram",
      "suprabhatam",
      "ganesh",
      "hanuman",
      "shiva",
      "venkateswara",
      "ayyappa",
      "krishna",
      "rama",
    ],
    termsByLang: {
      Telugu: [
        "bhakti",
        "suprabhatam",
        "venkateswara",
        "hanuman",
        "stotram",
        "shiva",
      ],
      Hindi: ["bhajan", "aarti", "hanuman", "ganesh", "krishna", "bhakti"],
      Tamil: ["bhakti", "stotram", "ayyappa", "shiva", "ganesh", "krishna"],
      English: ["spiritual", "krishna", "shiva", "hanuman", "bhajan"],
    },
    terms: ["bhakti", "bhajan", "aarti", "hanuman", "stotram"],
  },
  {
    id: "dj",
    group: "energy",
    sourceType: "youtube",
    title: "DJ and Remix",
    sub: "Club & bass",
    minSongs: 5,
    terms: ["dj remix", "dj songs", "club mix"],
  },
  {
    id: "folk",
    group: "energy",
    sourceType: "youtube",
    title: "Folk and Janapada",
    sub: "Roots & beats",
    minSongs: 5,
    terms: ["folk songs", "janapada", "village folk"],
  },
  {
    id: "mass",
    group: "energy",
    sourceType: "youtube",
    title: "Mass Beats",
    sub: "High energy",
    minSongs: 5,
    terms: ["mass songs", "mass beats", "kuthu"],
  },
  {
    id: "party",
    group: "energy",
    sourceType: "itunes",
    title: "Party",
    sub: "Dance floor",
    minSongs: ITUNES_PLAYLIST_MIN_SONGS,
    includeKeywords: ["party", "dance", "dhamaka", "club", "item", "disco"],
    termsByLang: {
      Telugu: ["party", "dance", "dhamaka", "item", "club"],
      Hindi: ["party", "dance", "club", "disco", "dhamaka"],
      Tamil: ["party", "dance", "club", "dhamaka", "disco"],
      English: ["party", "dance", "club", "disco"],
    },
    terms: ["party", "dance", "club", "dhamaka", "disco"],
  },
];

const MOOD_ROW_TITLES = {
  Telugu: {
    chill: "Chill Cheddam!",
    nostalgia: "Nothing like Nostalgia",
    energy: "Mass Ra Mawa",
  },
  Hindi: {
    chill: "Dil Se Sukoon",
    nostalgia: "Nothing like Nostalgia",
    energy: "Bollywood Turn Up",
  },
  Tamil: {
    chill: "Vibe Mode",
    nostalgia: "Nothing like Nostalgia",
    energy: "Kuthu & Beats",
  },
  English: {
    chill: "Late Night Vibes",
    nostalgia: "Nothing like Nostalgia",
    energy: "Energy Boost",
  },
  All: {
    chill: "Chill Cheddam!",
    nostalgia: "Nothing like Nostalgia",
    energy: "Mass Ra Mawa",
  },
};

function hashSeedString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffleByKey(list, seedKey) {
  const arr = [...(list || [])];
  if (arr.length <= 1) return arr;
  let stateSeed = hashSeedString(String(seedKey || "ssai")) || 1;
  const nextRand = () => {
    stateSeed = (stateSeed + 0x6d2b79f5) | 0;
    let t = Math.imul(stateSeed ^ (stateSeed >>> 15), 1 | stateSeed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function isRemixSong(song) {
  const text = `${song?.title || ""} ${song?.album || ""}`.toLowerCase();
  return /\b(remix|dj\s+mix|mashup|club\s+mix|rework|slowed|reverb)\b/.test(text);
}

function songMatchesEraRecipe() {
  return true;
}

function getSeedArtistsForLanguageAndRecipe(recipe, effectiveLang) {
  const eraArtists = recipe.eraArtistsByLang?.[effectiveLang] || [];
  const catalog = Array.isArray(window.SSAI_ARTISTS_CATALOG) ? window.SSAI_ARTISTS_CATALOG : [];
  const catalogMatches = catalog
    .filter((entry) => {
      const langs = entry.languages || [entry.language];
      if (!langs.includes(effectiveLang)) return false;
      const groups = entry.groups || [entry.group];
      if (recipe.id === "folk") return groups.includes("Folk") || groups.includes("Singers");
      return groups.includes("Music Directors") || groups.includes("Singers");
    })
    .map((entry) => entry.name);

  return [...new Set([...eraArtists, ...catalogMatches])];
}

function scoreMoodPlaylistSong(song, recipe, seedArtistsLower) {
  let score = 0;
  const normArtist = normalizeSearchText(song.artist || "");
  const primaryArtist = normalizeSearchText(cleanArtistForLyrics(song.artist) || "");
  const text = `${song.title || ""} ${song.album || ""} ${song.genre || ""}`.toLowerCase();

  if (
    seedArtistsLower.some(
      (seed) => normArtist.includes(seed) || primaryArtist.includes(seed)
    )
  ) {
    score += 4;
  }

  for (const term of recipe.terms || []) {
    const words = term.toLowerCase().split(/\s+/).filter((w) => w.length >= 3 && w !== "songs" && w !== "hits");
    for (const w of words) {
      if (text.includes(w)) {
        score += 2;
        break;
      }
    }
  }

  if (song.source === "itunes") score += 0.5;
  return score;
}

function enforceMaxConsecutiveArtist(songs, maxRun = 3) {
  const pool = [...(songs || [])];
  const result = [];
  let lastArtist = "";
  let runCount = 0;

  while (pool.length > 0) {
    let pickIdx = 0;
    const firstArtist = normalizeSearchText(cleanArtistForLyrics(pool[0].artist) || pool[0].artist);
    if (firstArtist && firstArtist === lastArtist && runCount >= maxRun) {
      const altIdx = pool.findIndex((s) => {
        const a = normalizeSearchText(cleanArtistForLyrics(s.artist) || s.artist);
        return a !== lastArtist;
      });
      if (altIdx !== -1) {
        pickIdx = altIdx;
      }
    }
    const [picked] = pool.splice(pickIdx, 1);
    const pickedArtist = normalizeSearchText(cleanArtistForLyrics(picked.artist) || picked.artist);
    if (pickedArtist && pickedArtist === lastArtist) {
      runCount += 1;
    } else {
      lastArtist = pickedArtist;
      runCount = 1;
    }
    result.push(picked);
  }
  return result;
}

function parseIso8601DurationSec(iso) {
  const m = String(iso || "").match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return 0;
  return (Number(m[1]) || 0) * 3600 + (Number(m[2]) || 0) * 60 + (Number(m[3]) || 0);
}

function isYouTubeTitleExcluded(title) {
  const lower = String(title || "").toLowerCase();
  return YT_EXCLUDED_TITLE_WORDS.some((w) => lower.includes(w));
}

function isPreferredChannelName(channelTitle) {
  const lower = String(channelTitle || "").toLowerCase();
  return PREFERRED_CHANNELS.some((c) => lower.includes(c.toLowerCase()));
}

let seedPlaylistsPromise = null;
async function loadSeedPlaylistsJson() {
  if (state.seedPlaylistsData) return state.seedPlaylistsData;
  if (!seedPlaylistsPromise) {
    seedPlaylistsPromise = fetch("seed-playlists.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (
          data &&
          (Array.isArray(data.djPlaylists) ||
            Array.isArray(data.folkPlaylists) ||
            (data.playlists && typeof data.playlists === "object"))
        ) {
          state.seedPlaylistsData = data;
          return data;
        }
        return null;
      })
      .catch(() => null);
  }
  return seedPlaylistsPromise;
}

let trendingSeedPromise = null;
async function loadTrendingSeedJson() {
  if (!trendingSeedPromise) {
    trendingSeedPromise = fetch("trending-seed.json")
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null);
  }
  return trendingSeedPromise;
}

let trendingPicksPromise = null;
async function loadTrendingPicksJson() {
  if (!trendingPicksPromise) {
    trendingPicksPromise = fetch("trending-picks.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => (Array.isArray(data) ? data : []))
      .catch(() => []);
  }
  return trendingPicksPromise;
}

let classicsJsonPromise = null;
async function loadClassicsJson() {
  if (!classicsJsonPromise) {
    classicsJsonPromise = fetch("classics.json")
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => ({}));
  }
  return classicsJsonPromise;
}

let customPlaylistsPromise = null;
async function loadCustomPlaylistsJson() {
  if (state.customPlaylistsData) return state.customPlaylistsData;
  if (!customPlaylistsPromise) {
    customPlaylistsPromise = fetch("playlists.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        state.customPlaylistsData = list;
        return list;
      })
      .catch(() => []);
  }
  return customPlaylistsPromise;
}

function getYouTubePlaylistAlbumsFromSeed(kind, allowedLangs = []) {
  const data = state.seedPlaylistsData;
  if (!data) return [];
  const allowedSet = new Set(allowedLangs);
  const rawList = kind === "dj" ? data.djPlaylists : data.folkPlaylists;
  if (Array.isArray(rawList) && rawList.length > 0) {
    return rawList
      .filter((pl) => pl && (!allowedSet.size || allowedSet.has(pl.language)))
      .slice(0, 12);
  }
  // Backward-compatible fallback if old map schema is present
  const mapObj = data.playlists;
  if (mapObj && typeof mapObj === "object") {
    const fallbackPlaylists = [];
    Object.entries(mapObj).forEach(([key, tracks]) => {
      const [k, lang] = key.split(":");
      if (k === kind && Array.isArray(tracks) && tracks.length >= 8 && (!allowedSet.size || allowedSet.has(lang))) {
        fallbackPlaylists.push({
          id: `ytpl_${k}_${lang}`,
          playlistId: `${k}_${lang}`,
          kind: k,
          language: lang,
          title: `${lang} ${k === "dj" ? "DJ Hits" : "Folk Hits"}`,
          channelTitle: tracks[0]?.channelTitle || "YouTube",
          artwork: tracks[0]?.youtubeThumb || tracks[0]?.artwork || "",
          youtubeThumb: tracks[0]?.youtubeThumb || tracks[0]?.artwork || "",
          trackCount: tracks.length,
          source: "youtube-playlist",
          tracks,
        });
      }
    });
    return fallbackPlaylists.slice(0, 12);
  }
  return [];
}

function getYouTubePlaylistFromCacheOrSeed(recipeId, language) {
  const cacheKey = `${YT_PLAYLIST_CACHE_PREFIX}${recipeId}:${language}`;
  const cached = getMemoryOrStorageCache(cacheKey, YT_PLAYLIST_CACHE_TTL_MS, true);
  if (Array.isArray(cached) && cached.length > 0) {
    return cached;
  }
  const albums = getYouTubePlaylistAlbumsFromSeed(recipeId, [language]);
  if (albums.length > 0) {
    const merged = [];
    const seen = new Set();
    albums.forEach((alb) => {
      (alb.tracks || []).forEach((t) => {
        if (t && t.id && !seen.has(t.id)) {
          seen.add(t.id);
          merged.push(t);
        }
      });
    });
    return merged;
  }
  const seedList = state.seedPlaylistsData?.playlists?.[`${recipeId}:${language}`];
  if (Array.isArray(seedList) && seedList.length > 0) {
    return seedList;
  }
  return [];
}

async function resolveCustomPlaylistTracks(entry) {
  if (!entry || !entry.name || !Array.isArray(entry.songs) || entry.songs.length === 0) {
    return [];
  }
  const lang = ALLOWED_LANGUAGES.has(entry.language) ? entry.language : getFallbackPreferredLanguage();
  const cacheKey = `${PLAYLIST_CACHE_PREFIX}custom:${entry.name.toLowerCase()}:${lang}:${entry.songs.length}`;
  const cached = getMemoryOrStorageCache(cacheKey, ITUNES_CACHE_TTL_MS, true);
  if (Array.isArray(cached) && cached.length > 0) return cached;

  const country = getCountryForLanguage(lang);
  const matched = [];
  const seenIds = new Set();

  for (let i = 0; i < entry.songs.length; i += 6) {
    const batch = entry.songs.slice(i, i + 6);
    const results = await Promise.allSettled(
      batch.map(async (rawLine) => {
        const parts = String(rawLine || "").split(/\s*[-–—]\s*/);
        const targetTitle = (parts[0] || rawLine || "").trim();
        const targetArtist = parts.slice(1).join(" ").trim();
        const query = targetArtist ? `${targetTitle} ${targetArtist}` : targetTitle;
        const hits = await searchItunes(query, {
          country,
          filterLanguage: lang,
          limit: 5,
          timeoutMs: SEARCH_TIMEOUT_MS,
          logContext: `CustomPL-${entry.name}`,
        }).catch(() => []);
        if (hits.length === 0) return null;
        const normTitle = normalizeSearchText(targetTitle);
        const normArtist = normalizeSearchText(targetArtist);
        return (
          hits.find((h) => {
            const hT = normalizeSearchText(h.title);
            const hA = normalizeSearchText(h.artist);
            return hT.includes(normTitle) && (!normArtist || hA.includes(normArtist));
          }) || hits[0]
        );
      })
    );
    results.forEach((r) => {
      if (r.status === "fulfilled" && r.value && !seenIds.has(r.value.id)) {
        seenIds.add(r.value.id);
        matched.push(r.value);
      }
    });
  }

  if (matched.length > 0) {
    setMemoryAndStorageCache(cacheKey, matched);
  }
  return matched;
}

async function fetchYouTubePlaylistLive(recipeId, language) {
  const existing = getYouTubePlaylistFromCacheOrSeed(recipeId, language);
  if (existing.length > 0) return existing;

  if (!isApiKeyConfigured()) {
    throw {
      title: "YouTube API Key Needed",
      message: "Add your YouTube API key in script.js",
    };
  }

  const queries =
    YT_PLAYLIST_QUERIES[recipeId]?.[language] ||
    YT_PLAYLIST_QUERIES[recipeId]?.Telugu ||
    [];
  if (queries.length === 0) return [];

  const relevanceLanguage = YT_RELEVANCE_LANG[language] || "en";
  let quotaHit = false;
  const searchIds = [];
  const seenSearchIds = new Set();

  const searchSettled = await Promise.allSettled(
    queries.map(async (q) => {
      const params = new URLSearchParams({
        part: "snippet",
        type: "video",
        videoCategoryId: "10",
        maxResults: "50",
        relevanceLanguage,
        regionCode: "IN",
        q,
        key: API_KEY,
      });
      const res = await fetch(`${YT_SEARCH_URL}?${params.toString()}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const reason = data?.error?.errors?.[0]?.reason || "";
        if (reason === "quotaExceeded") quotaHit = true;
        throw { reason, message: data?.error?.message || `HTTP ${res.status}` };
      }
      return data;
    })
  );

  searchSettled.forEach((r) => {
    if (r.status !== "fulfilled") return;
    (r.value?.items || []).forEach((item) => {
      const vid = item?.id?.videoId;
      if (vid && !seenSearchIds.has(vid)) {
        seenSearchIds.add(vid);
        searchIds.push(vid);
      }
    });
  });

  if (searchIds.length === 0) {
    if (quotaHit) {
      showToast("Daily YouTube limit reached, try again tomorrow");
      return getYouTubePlaylistFromCacheOrSeed(recipeId, language);
    }
    return [];
  }

  const idBatches = [];
  for (let i = 0; i < searchIds.length; i += 50) {
    idBatches.push(searchIds.slice(i, i + 50));
  }

  const detailSettled = await Promise.allSettled(
    idBatches.map(async (ids) => {
      const params = new URLSearchParams({
        part: "contentDetails,snippet,statistics",
        id: ids.join(","),
        key: API_KEY,
      });
      const res = await fetch(`${YT_VIDEOS_URL}?${params.toString()}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const reason = data?.error?.errors?.[0]?.reason || "";
        if (reason === "quotaExceeded") quotaHit = true;
        throw { reason, message: data?.error?.message || `HTTP ${res.status}` };
      }
      return data;
    })
  );

  const seenIds = new Set();
  const seenNormTitles = new Set();
  const tracks = [];

  detailSettled.forEach((r) => {
    if (r.status !== "fulfilled") return;
    (r.value?.items || []).forEach((v) => {
      const videoId = v?.id;
      const snippet = v?.snippet;
      const durationSec = parseIso8601DurationSec(v?.contentDetails?.duration);
      const viewCount = Number(v?.statistics?.viewCount || 0);
      const title = snippet?.title || "";
      const channelTitle = snippet?.channelTitle || "";
      const liveBroadcastContent = snippet?.liveBroadcastContent || "none";

      if (!videoId || !title || seenIds.has(videoId)) return;
      if (liveBroadcastContent !== "none") return;
      if (durationSec < 120 || durationSec > 480) return;
      if (viewCount < 100000) return;
      if (isYouTubeTitleExcluded(title)) return;

      const normTitle = normalizeSearchText(cleanTrackForLyrics(title, "") || title);
      if (!normTitle || seenNormTitles.has(normTitle)) return;

      seenIds.add(videoId);
      seenNormTitles.add(normTitle);

      const score =
        Math.log10(Math.max(100000, viewCount)) +
        (isPreferredChannelName(channelTitle) ? 2 : 0);

      const thumb16x9 =
        snippet?.thumbnails?.maxres?.url ||
        snippet?.thumbnails?.medium?.url ||
        snippet?.thumbnails?.high?.url ||
        `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;

      tracks.push({
        id: `yt_${videoId}`,
        youtubeVideoId: videoId,
        isYouTubeDirect: true,
        showYtBadge: true,
        title,
        artist: channelTitle || "YouTube",
        channelTitle: channelTitle || "YouTube",
        rawYtTitle: title,
        rawYtChannel: channelTitle || "YouTube",
        language,
        artwork: thumb16x9,
        youtubeThumb: thumb16x9,
        durationMs: durationSec * 1000,
        viewCount,
        score,
        publishedAt: snippet?.publishedAt || "",
        source: "youtube",
      });
    });
  });

  if (quotaHit) {
    showToast("Daily YouTube limit reached, try again tomorrow");
  }

  tracks.sort((a, b) => b.score - a.score);
  const top100 = tracks.slice(0, 100);
  if (top100.length > 0) {
    setMemoryAndStorageCache(`${YT_PLAYLIST_CACHE_PREFIX}${recipeId}:${language}`, top100);
    return top100;
  }

  return getYouTubePlaylistFromCacheOrSeed(recipeId, language);
}

function matchesKeywordStrict(haystack, keyword) {
  const kw = String(keyword || "").toLowerCase().trim();
  if (!kw) return false;
  if (kw.length <= 3) {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`\\b${escaped}\\b`, "i").test(haystack);
  }
  return haystack.includes(kw);
}

function applyStrictMoodFilters(rawSongs, recipe, effectiveLang) {
  const seenIds = new Set();
  const seenMeta = new Set();
  const result = [];

  const allowRemix =
    !(recipe.excludeKeywords || []).some((k) => k.toLowerCase() === "remix") &&
    recipe.id === "dj";
  const includeArtists = recipe.includeArtistsByLang?.[effectiveLang] || null;
  const includeArtistNorms = includeArtists
    ? includeArtists.map((a) => normalizeSearchText(a)).filter(Boolean)
    : null;
  const includeGenres = Array.isArray(recipe.includeGenres)
    ? recipe.includeGenres.map((g) => g.toLowerCase())
    : null;
  const includeKeywords = Array.isArray(recipe.includeKeywords)
    ? recipe.includeKeywords.map((k) => k.toLowerCase())
    : null;
  const excludeKeywords = Array.isArray(recipe.excludeKeywords)
    ? recipe.excludeKeywords.map((k) => k.toLowerCase())
    : [];

  for (const song of rawSongs || []) {
    if (!song || !song.id || !song.title || !song.artist) continue;
    if (song.language !== effectiveLang) continue;
    if (shouldDropDubbedTrack(song.title, song.album, effectiveLang)) continue;
    if (!allowRemix && isRemixSong(song)) continue;

    const haystack = `${song.title || ""} ${song.album || ""} ${song.artist || ""} ${song.genre || ""}`.toLowerCase();
    const genreLower = (song.genre || "").toLowerCase();

    // 1. Exclude keywords (checked against title, album, artist, genre)
    if (excludeKeywords.some((kw) => matchesKeywordStrict(haystack, kw))) {
      continue;
    }

    // 2. Era check (strict original releaseDate year; never pass songs failing era)
    if (recipe.yearMin || recipe.yearMax) {
      const yr = song.releaseDate ? Number(String(song.releaseDate).slice(0, 4)) : 0;
      if (!yr || yr <= 0) continue;
      if (recipe.yearMin && yr < recipe.yearMin) continue;
      if (recipe.yearMax && yr > recipe.yearMax) continue;
    }

    // 3. Include check (artists, genre, or keywords)
    if (includeArtistNorms && includeArtistNorms.length > 0) {
      const normArtist = normalizeSearchText(song.artist || "");
      const primaryArtist = normalizeSearchText(cleanArtistForLyrics(song.artist) || "");
      const artistMatched = includeArtistNorms.some(
        (target) => normArtist.includes(target) || primaryArtist.includes(target)
      );
      if (!artistMatched) continue;
    } else if ((includeGenres && includeGenres.length > 0) || (includeKeywords && includeKeywords.length > 0)) {
      const genreHit = includeGenres
        ? includeGenres.some((g) => genreLower.includes(g))
        : false;
      const kwHit = includeKeywords
        ? includeKeywords.some((kw) => matchesKeywordStrict(haystack, kw))
        : false;
      if (!genreHit && !kwHit) continue;
    }

    const cleanTitle = normalizeSearchText(cleanTrackForLyrics(song.title, "") || song.title);
    const primaryArtist = normalizeSearchText(cleanArtistForLyrics(song.artist) || song.artist);
    const metaKey = `${cleanTitle}::${primaryArtist}`;
    if (seenIds.has(song.id) || (metaKey !== "::" && seenMeta.has(metaKey))) continue;

    seenIds.add(song.id);
    if (metaKey !== "::") seenMeta.add(metaKey);
    result.push(song);
  }

  return result;
}

function filterAndRankBigPlaylist(rawSongs, recipe, effectiveLang, seedArtists) {
  const filtered = applyStrictMoodFilters(rawSongs, recipe, effectiveLang);
  const seedArtistsLower = (seedArtists || []).map((a) => normalizeSearchText(a)).filter(Boolean);
  filtered.sort(
    (a, b) =>
      scoreMoodPlaylistSong(b, recipe, seedArtistsLower) -
      scoreMoodPlaylistSong(a, recipe, seedArtistsLower)
  );
  return enforceMaxConsecutiveArtist(filtered, 3);
}

function getFallbackPreferredLanguage() {
  const allowed =
    state.preferredLanguages.length > 0 ? state.preferredLanguages : STARTER_LANGUAGES;
  const topLang = computeTasteProfile().topLanguage;
  return allowed.includes(topLang) ? topLang : allowed[0];
}

async function fetchBigMoodPlaylist(
  recipe,
  language = "Telugu",
  { offset = 0, targetLimit = 100, onProgress = null } = {}
) {
  const effectiveLang =
    language !== "All" ? language : getFallbackPreferredLanguage();

  if (recipe.sourceType === "youtube") {
    const cachedOrSeed = getYouTubePlaylistFromCacheOrSeed(recipe.id, effectiveLang);
    if (cachedOrSeed.length > 0) {
      const slice = cachedOrSeed.slice(0, offset + 100);
      if (typeof onProgress === "function") onProgress(slice);
      return slice;
    }
    const live = await fetchYouTubePlaylistLive(recipe.id, effectiveLang);
    if (typeof onProgress === "function" && live.length > 0) onProgress(live);
    return live.slice(0, offset + 100);
  }

  if (recipe.sourceType === "classics") {
    const allowed = language !== "All" ? [language] : getActiveHomeAllowedLanguages("All");
    const tracks = await fetchClassicsAlbums(allowed);
    if (typeof onProgress === "function" && tracks.length > 0) onProgress(tracks);
    return tracks;
  }

  const cacheKey = `${PLAYLIST_CACHE_PREFIX}${recipe.id}:${effectiveLang}:${offset}:${targetLimit}`;
  const cached = getMemoryOrStorageCache(cacheKey, ITUNES_CACHE_TTL_MS, true);
  if (cached && cached.length > 0) {
    if (typeof onProgress === "function") onProgress(cached);
    return cached;
  }

  const countries = effectiveLang === "English" ? ["IN", "US"] : ["IN"];
  const seedArtists =
    recipe.includeArtistsByLang?.[effectiveLang] ||
    getSeedArtistsForLanguageAndRecipe(recipe, effectiveLang);
  const pageIdx = Math.floor(offset / 100);
  const rotatedArtists =
    seedArtists.length > 0
      ? seedArtists.slice(pageIdx * 6).concat(seedArtists.slice(0, pageIdx * 6))
      : [];

  const langTerms = recipe.termsByLang?.[effectiveLang] || recipe.terms || [recipe.title.toLowerCase()];
  const querySpecs = [];

  langTerms.slice(0, 6).forEach((term) => {
    countries.forEach((country) => {
      querySpecs.push({
        term: `${effectiveLang} ${term}`,
        country,
        limit: 50,
        offset: pageIdx * 25,
      });
      if (term.length >= 4 && effectiveLang !== "English") {
        querySpecs.push({
          term,
          country,
          limit: 50,
          offset: pageIdx * 25,
        });
      }
    });
  });

  const primaryShort = (langTerms[0] || "").split(/\s+/)[0] || "";
  rotatedArtists.slice(0, 12).forEach((artist) => {
    const primaryCountry = effectiveLang === "English" ? "US" : "IN";
    if (!recipe.includeArtistsByLang && !recipe.yearMin && !recipe.yearMax && primaryShort) {
      querySpecs.push({
        term: `${artist} ${primaryShort}`,
        country: primaryCountry,
        limit: 50,
        offset: pageIdx * 25,
      });
    }
    querySpecs.push({
      term: artist,
      country: primaryCountry,
      limit: 50,
      offset: pageIdx * 25,
    });
  });

  const seenSpecs = new Set();
  const dedupedSpecs = querySpecs.filter((s) => {
    const key = `${s.country}:${s.term.toLowerCase()}:${s.offset}`;
    if (seenSpecs.has(key)) return false;
    seenSpecs.add(key);
    return true;
  });

  const collected = [];
  for (let i = 0; i < dedupedSpecs.length; i += 6) {
    const batch = dedupedSpecs.slice(i, i + 6);
    const settled = await Promise.allSettled(
      batch.map((spec) =>
        searchItunes(spec.term, {
          country: spec.country,
          filterLanguage: effectiveLang,
          limit: spec.limit,
          offset: spec.offset,
          timeoutMs: SEARCH_TIMEOUT_MS,
          logContext: `BigMood-${recipe.id}-${effectiveLang}`,
        }).catch(() => [])
      )
    );

    let batchAdded = 0;
    settled.forEach((r) => {
      if (r.status === "fulfilled" && Array.isArray(r.value) && r.value.length > 0) {
        collected.push(...r.value);
        batchAdded += r.value.length;
      }
    });

    if (batchAdded > 0) {
      const rankedSoFar = filterAndRankBigPlaylist(collected, recipe, effectiveLang, seedArtists).slice(
        0,
        targetLimit
      );
      if (rankedSoFar.length > 0 && typeof onProgress === "function") {
        onProgress(rankedSoFar);
      }
      if (rankedSoFar.length >= targetLimit) {
        setMemoryAndStorageCache(cacheKey, rankedSoFar);
        return rankedSoFar;
      }
    }
  }

  const finalSongs = filterAndRankBigPlaylist(collected, recipe, effectiveLang, seedArtists).slice(
    0,
    targetLimit
  );
  if (finalSongs.length > 0) {
    setMemoryAndStorageCache(cacheKey, finalSongs);
  }
  return finalSongs;
}

async function fetchMoodPlaylistTracks(
  recipe,
  language = "Telugu",
  { limit = 15, offset = 0, allowedLanguages = null } = {}
) {
  const activeAllowed =
    Array.isArray(allowedLanguages) && allowedLanguages.length > 0
      ? allowedLanguages
      : getActiveHomeAllowedLanguages(language);
  const effectiveLang = language !== "All" ? language : getFallbackPreferredLanguage();

  // YouTube playlists NEVER trigger live YouTube API calls when Home loads — read seed or 7d cache ONLY
  if (recipe.sourceType === "youtube") {
    await loadSeedPlaylistsJson();
    if (language === "All" && activeAllowed.length > 1) {
      const lists = activeAllowed.map((l) => getYouTubePlaylistFromCacheOrSeed(recipe.id, l));
      return interleaveSongs(lists).slice(0, limit);
    }
    return getYouTubePlaylistFromCacheOrSeed(recipe.id, effectiveLang).slice(0, limit);
  }

  // Custom playlists loaded from playlists.json
  if (recipe.sourceType === "custom" && recipe.customEntry) {
    return resolveCustomPlaylistTracks(recipe.customEntry);
  }

  if (recipe.sourceType === "classics") {
    const classicsList = await fetchClassicsAlbums(activeAllowed);
    return classicsList;
  }

  // When "All" mixes multiple selected Profile languages
  if (language === "All" && activeAllowed.length > 1) {
    const perLangLists = await Promise.all(
      activeAllowed.slice(0, 4).map((l) =>
        fetchMoodPlaylistTracks(recipe, l, { limit: 25, offset, allowedLanguages: [l] }).catch(
          () => []
        )
      )
    );
    const allowedSet = new Set(activeAllowed);
    const mixed = interleaveSongs(perLangLists).filter((s) => s && allowedSet.has(s.language));
    return seededShuffleByKey(mixed, `${recipe.id}:${recipe.title}:${activeAllowed.join(",")}`);
  }

  // Reuse big playlist cache if already built for this mood + language
  const bigCached = getMemoryOrStorageCache(
    `${PLAYLIST_CACHE_PREFIX}${recipe.id}:${effectiveLang}:0:100`,
    ITUNES_CACHE_TTL_MS,
    true
  );
  if (bigCached && bigCached.length >= (recipe.minSongs || ITUNES_PLAYLIST_MIN_SONGS)) {
    const strictCached = applyStrictMoodFilters(bigCached, recipe, effectiveLang);
    if (strictCached.length >= (recipe.minSongs || ITUNES_PLAYLIST_MIN_SONGS)) {
      return strictCached;
    }
  }

  // Run enough searches so strict iTunes filters (>= 15 qualifying songs) have strong coverage
  const country = getCountryForLanguage(effectiveLang);
  const queryTerms = [];
  const eraOrIncludeArtists =
    recipe.includeArtistsByLang?.[effectiveLang] ||
    recipe.eraArtistsByLang?.[effectiveLang] ||
    [];

  if (eraOrIncludeArtists.length > 0) {
    eraOrIncludeArtists.slice(0, 4).forEach((artist) => queryTerms.push(artist));
  } else {
    const langTerms = recipe.termsByLang?.[effectiveLang] || recipe.terms || [recipe.title.toLowerCase()];
    langTerms.slice(0, 3).forEach((t) => {
      if (effectiveLang !== "English" && !t.includes(" ") && t.length >= 4) {
        queryTerms.push(t);
      } else {
        queryTerms.push(effectiveLang === "English" ? t : `${effectiveLang} ${t}`);
      }
    });
  }

  const itunesReqs = [...new Set(queryTerms)].slice(0, 4).map((q) =>
    searchItunes(q, {
      country,
      filterLanguage: effectiveLang,
      limit: 50,
      offset,
      timeoutMs: SEARCH_TIMEOUT_MS,
      logContext: `MoodStrict-${recipe.id}-${effectiveLang}`,
    }).catch(() => [])
  );

  const settled = await Promise.allSettled(itunesReqs);
  const rawCombined = interleaveSongs(
    settled.filter((r) => r.status === "fulfilled").map((r) => r.value || [])
  );
  const seedArtists =
    recipe.includeArtistsByLang?.[effectiveLang] ||
    getSeedArtistsForLanguageAndRecipe(recipe, effectiveLang);
  return filterAndRankBigPlaylist(rawCombined, recipe, effectiveLang, seedArtists);
}

const BANNED_COVER_WORDS_RE = /\b(version|dubbed|mix|hits|compilation|various)\b/i;

function normalizeCoverKey(url) {
  return String(url || "").trim().replace(/\/\d+x\d+(bb)?/i, "");
}

function getUsedMoodCoverUrlsOnScreen(excludeSection = null) {
  const used = new Set();
  document.querySelectorAll(".mood-card[data-cover-url]").forEach((el) => {
    if (excludeSection && excludeSection.contains(el)) return;
    const norm = normalizeCoverKey(el.dataset.coverUrl);
    if (norm) used.add(norm);
  });
  return used;
}

function escapeXmlForSvg(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function createGeneratedPlaylistSvgUrl(title) {
  const words = String(title || "Playlist").trim().split(/\s+/);
  const lines = [];
  let current = "";
  for (const w of words) {
    if ((current + " " + w).trim().length <= 13) {
      current = (current + " " + w).trim();
    } else {
      if (current) lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  const displayLines = lines.slice(0, 3);
  const baseY = 205 - (displayLines.length - 1) * 32;
  const textEls = displayLines
    .map(
      (line, idx) =>
        `<text x="24" y="${baseY + idx * 34}" fill="#ffffff" font-family="Plus Jakarta Sans,system-ui,sans-serif" font-size="28" font-weight="800">${escapeXmlForSvg(line)}</text>`
    )
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#050505"/><stop offset="65%" stop-color="#2c1205"/><stop offset="100%" stop-color="#F56310"/></linearGradient></defs><rect width="300" height="300" fill="url(#bg)"/><g stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"><path d="M44 92V44l42-8v48"/><circle cx="36" cy="92" r="10"/><circle cx="78" cy="84" r="10"/></g>${textEls}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function selectPlaylistSingleCover(recipe, songs, language, usedUrlsSet, size = 300) {
  const validSongs = Array.isArray(songs) ? songs : [];

  // (a) YouTube playlist: first item's 16:9 thumbnail inside square glass box
  if (recipe.sourceType === "youtube") {
    const firstYt = validSongs.find((s) => s && (s.youtubeThumb || s.artwork));
    const ytThumb = firstYt?.youtubeThumb || firstYt?.artwork || "";
    if (ytThumb) {
      return { url: ytThumb, isYt: true };
    }
    return { url: createGeneratedPlaylistSvgUrl(recipe.title), isYt: false };
  }

  // (b) iTunes / custom playlist: best-ranked song that PASSED filters, unique per card
  const allowedLangs = getActiveHomeAllowedLanguages(language);
  const allowedSet = new Set(allowedLangs);
  const filteredSongs = applyStrictMoodFilters
    ? validSongs.filter((s) => s && (!s.language || allowedSet.has(s.language)))
    : validSongs;

  for (const s of filteredSongs) {
    if (!s) continue;
    if (BANNED_COVER_WORDS_RE.test(s.album || "")) continue;

    const rawUrl = getPrimaryCoverUrl(s, size);
    if (!rawUrl) continue;
    const norm = normalizeCoverKey(rawUrl);
    if (!norm || usedUrlsSet.has(norm)) continue;

    return { url: rawUrl, isYt: false };
  }

  // (c) Generated black-to-orange SVG cover fallback (no blank text tiles)
  return { url: createGeneratedPlaylistSvgUrl(recipe.title), isYt: false };
}

function renderPlaylistSingleCoverInto(containerEl, titleText, coverSpec) {
  containerEl.innerHTML = "";
  const coverObj =
    typeof coverSpec === "string"
      ? { url: coverSpec || createGeneratedPlaylistSvgUrl(titleText), isYt: false }
      : coverSpec || { url: createGeneratedPlaylistSvgUrl(titleText), isYt: false };

  containerEl.classList.toggle("is-yt-cover", Boolean(coverObj.isYt));
  const img = document.createElement("img");
  attachLazyFadeImg(img, coverObj.url, { alt: titleText });
  containerEl.appendChild(img);
}

function buildHomeItemRowContent(row, items, { chipLang = state.selectedLanguage } = {}) {
  row.innerHTML = "";
  const fragment = document.createDocumentFragment();
  const playableSongs = items.filter((it) => it && !it.isAlbum && it.source !== "youtube-playlist");

  items.forEach((item) => {
    if (!item) return;
    if (item.source === "youtube-playlist") {
      fragment.appendChild(buildYouTubePlaylistAlbumCard(item));
    } else if (item.isAlbum) {
      fragment.appendChild(buildAlbumCardElement(item));
    } else {
      const sIdx = playableSongs.indexOf(item);
      fragment.appendChild(buildSongCardElement(item, playableSongs, Math.max(0, sIdx)));
    }
  });

  row.appendChild(fragment);
}

const EXCLUDED_ALBUM_NAME_WORDS = ["various", "compilation", "karaoke", "jukebox", "hits of"];

function isAlbumTitleExcluded(title, allowRemix = false) {
  const low = String(title || "").toLowerCase();
  if (EXCLUDED_ALBUM_NAME_WORDS.some((w) => low.includes(w))) return true;
  if (!allowRemix && /\bremix\b/i.test(low)) return true;
  return false;
}

function normalizeAlbumResultFromItunes(raw, country = "IN", { allowRemix = false } = {}) {
  if (!raw || !raw.collectionId) return null;
  const trackCount = Number(raw.trackCount) || 0;
  if (trackCount < 4) return null;
  const title = raw.collectionName || raw.trackName || "";
  if (!title || isAlbumTitleExcluded(title, allowRemix)) return null;

  const lang = detectItemLanguage({
    genre: raw.primaryGenreName || "",
    title,
    album: title,
    artist: raw.artistName || "",
    country,
  });
  const dubbedFlag = isDubbedTeluguEntry(title, title, raw.primaryGenreName || "");
  const finalLang = dubbedFlag ? "Telugu" : lang;
  const artSmall = raw.artworkUrl100 || "";
  const artwork = artSmall ? artSmall.replace("100x100", "600x600") : "";

  return {
    id: `col_${raw.collectionId}`,
    collectionId: String(raw.collectionId),
    deezerAlbumId: "",
    artistId: raw.artistId ? String(raw.artistId) : "",
    title,
    artist: raw.artistName || "Unknown Artist",
    album: title,
    artwork,
    itunesArtwork: artwork,
    deezerArtwork: "",
    coverBig: "",
    artworkResolution: artwork ? 600 : 0,
    releaseDate: raw.releaseDate || "",
    year: raw.releaseDate ? String(raw.releaseDate).slice(0, 4) : "",
    trackCount,
    genre: raw.primaryGenreName || "",
    language: finalLang,
    dubbed: dubbedFlag,
    isAlbum: true,
    source: "itunes",
  };
}

function filterValidAlbums(albums, { allowRemix = false, allowedLangs = null } = {}) {
  const allowedSet = allowedLangs ? new Set(allowedLangs) : null;
  const seenCols = new Set();
  const seenNames = new Set();
  const out = [];
  for (const alb of albums || []) {
    if (!alb) continue;
    const tc = Number(alb.trackCount) || 0;
    if (tc < 4) continue;
    if (isAlbumTitleExcluded(alb.title, allowRemix)) continue;
    if (!alb.language || alb.language === "Unknown" || !ALLOWED_LANGUAGES.has(alb.language)) continue;
    if (allowedSet && !allowedSet.has(alb.language)) continue;
    const key = alb.collectionId || alb.id;
    const norm = `${normalizeSearchText(alb.title)}::${normalizeSearchText(alb.artist)}`;
    if ((key && seenCols.has(key)) || (norm !== "::" && seenNames.has(norm))) continue;
    if (key) seenCols.add(key);
    if (norm !== "::") seenNames.add(norm);
    out.push({ ...alb, isAlbum: true });
  }
  return out;
}

async function searchValidItunesAlbums(term, { country = "IN", limit = 15, allowedLangs = null, allowRemix = false } = {}) {
  const raw = await searchItunesEntityCached(term, country, "album", limit).catch(() => []);
  const mapped = (raw || [])
    .map((r) => normalizeAlbumResultFromItunes(r, country, { allowRemix }))
    .filter(Boolean);
  return filterValidAlbums(mapped, { allowRemix, allowedLangs });
}

async function fetchClassicsAlbums(allowedLangs = getActiveHomeAllowedLanguages()) {
  const validLangs = (allowedLangs || []).filter((l) => ALLOWED_LANGUAGES.has(l));
  if (validLangs.length === 0) return [];
  const cacheKey = `${CLASSICS_CACHE_KEY}:${validLangs.slice().sort().join("+")}`;
  const cached = getMemoryOrStorageCache(cacheKey, CLASSICS_CACHE_TTL_MS, true);
  if (Array.isArray(cached) && cached.length > 0) return cached;

  const classicsData = await loadClassicsJson();
  if (!classicsData || typeof classicsData !== "object") return [];

  const matchedAlbums = [];
  const seenCols = new Set();

  for (const lang of validLangs) {
    const titles = Array.isArray(classicsData[lang]) ? classicsData[lang] : [];
    for (let i = 0; i < titles.length; i += 4) {
      const batch = titles.slice(i, i + 4);
      const resList = await Promise.allSettled(
        batch.map(async (targetTitle) => {
          const normTarget = normalizeSearchText(targetTitle);
          if (!normTarget) return null;

          for (const country of ["IN", "US"]) {
            const raw = await searchItunesEntityCached(targetTitle, country, "album", 8).catch(() => []);
            for (const item of raw || []) {
              const alb = normalizeAlbumResultFromItunes(item, country, { allowRemix: false });
              if (!alb) continue;
              const normAlb = normalizeSearchText(alb.title);
              const sim = Math.max(
                trigramSimilarity(normTarget, normAlb),
                levenshteinSimilarity(normTarget, normAlb)
              );
              const substringOk =
                normTarget.length >= 5 && (normAlb.includes(normTarget) || normTarget.includes(normAlb));
              if (sim >= 0.6 || substringOk) {
                return { ...alb, language: lang, isAlbum: true };
              }
            }
          }
          return null;
        })
      );

      resList.forEach((r) => {
        if (r.status === "fulfilled" && r.value && !seenCols.has(r.value.collectionId)) {
          seenCols.add(r.value.collectionId);
          matchedAlbums.push(r.value);
        }
      });
    }
  }

  if (matchedAlbums.length > 0) {
    setMemoryAndStorageCache(cacheKey, matchedAlbums);
  }
  return matchedAlbums;
}

async function fetchAppleTrendingItems(allowedLangs) {
  const allowedSet = new Set(allowedLangs);
  const cached = getMemoryOrStorageCache(APPLE_TRENDING_CACHE_KEY, TRENDING_CACHE_TTL_MS, false);
  if (cached && Array.isArray(cached.songs) && Array.isArray(cached.albums)) {
    return {
      songs: cached.songs.filter((s) => s && allowedSet.has(s.language)),
      albums: filterValidAlbums(cached.albums, { allowedLangs }),
    };
  }

  try {
    const [songsRes, albumsRes] = await Promise.all([
      fetchWithTimeout(
        "https://rss.marketingtools.apple.com/api/v2/in/music/most-played/50/songs.json",
        { timeoutMs: SEARCH_TIMEOUT_MS }
      ).then((r) => (r.ok ? r.json() : null)),
      fetchWithTimeout(
        "https://rss.marketingtools.apple.com/api/v2/in/music/most-played/50/albums.json",
        { timeoutMs: SEARCH_TIMEOUT_MS }
      ).then((r) => (r.ok ? r.json() : null)),
    ]);

    const songIds = (songsRes?.feed?.results || []).map((r) => r.id).filter(Boolean);
    const albumIds = (albumsRes?.feed?.results || []).map((r) => r.id).filter(Boolean);
    if (songIds.length === 0 && albumIds.length === 0) throw new Error("Empty RSS");

    const rankSong = new Map(songIds.map((id, idx) => [String(id), idx + 1]));
    const rankAlb = new Map(albumIds.map((id, idx) => [String(id), idx + 1]));

    const lookupSongsRaw = songIds.length
      ? await lookupItunesCached({ id: songIds.slice(0, 50).join(","), country: "IN" }).catch(() => [])
      : [];
    const lookupAlbsRaw = albumIds.length
      ? await lookupItunesCached({ id: albumIds.slice(0, 50).join(","), country: "IN" }).catch(() => [])
      : [];

    const songs = [];
    for (const item of lookupSongsRaw) {
      if (!item?.trackId) continue;
      const lang = detectItemLanguage({
        genre: item.primaryGenreName,
        title: item.trackName,
        album: item.collectionName,
        artist: item.artistName,
        country: "IN",
      });
      const art = (item.artworkUrl100 || "").replace("100x100", "600x600");
      const dubbed = isDubbedTeluguEntry(item.trackName, item.collectionName, item.primaryGenreName);
      songs.push({
        id: String(item.trackId),
        artistId: item.artistId ? String(item.artistId) : "",
        collectionId: item.collectionId ? String(item.collectionId) : "",
        title: item.trackName,
        artist: item.artistName,
        album: item.collectionName || "",
        releaseDate: item.releaseDate || "",
        genre: item.primaryGenreName || "",
        language: dubbed ? "Telugu" : lang,
        dubbed,
        artwork: art,
        itunesArtwork: art,
        previewUrl: item.previewUrl || "",
        trackViewUrl: item.trackViewUrl || "",
        durationMs: Number(item.trackTimeMillis) || 0,
        chartRank: rankSong.get(String(item.trackId)) || 99,
        source: "apple-rss",
      });
    }

    const albums = [];
    for (const item of lookupAlbsRaw) {
      const mapped = normalizeAlbumResultFromItunes(item, "IN");
      if (!mapped) continue;
      mapped.chartRank = rankAlb.get(String(item.collectionId)) || 99;
      mapped.source = "apple-rss";
      albums.push(mapped);
    }

    if (songs.length > 0 || albums.length > 0) {
      setMemoryAndStorageCache(APPLE_TRENDING_CACHE_KEY, { songs, albums });
      return {
        songs: songs.filter((s) => s && allowedSet.has(s.language)),
        albums: filterValidAlbums(albums, { allowedLangs }),
      };
    }
  } catch {
    // Fall back silently to trending-seed.json (CORS or offline)
  }

  const seed = await loadTrendingSeedJson();
  const seedSongs = (seed?.appleSongs || []).filter((s) => s && allowedSet.has(s.language));
  const seedAlbs = filterValidAlbums(seed?.appleAlbums || [], { allowedLangs });
  return { songs: seedSongs, albums: seedAlbs };
}

async function fetchYouTubeTrendingRaw() {
  const cached = getMemoryOrStorageCache(YT_TRENDING_CACHE_KEY, TRENDING_CACHE_TTL_MS, true);
  if (Array.isArray(cached) && cached.length > 0) return cached;

  const seed = await loadTrendingSeedJson();
  if (!isApiKeyConfigured() || (typeof navigator !== "undefined" && navigator.onLine === false)) {
    return Array.isArray(seed?.youtubeVideos) ? seed.youtubeVideos : [];
  }

  try {
    const videos = [];
    let pageToken = "";
    let rankCounter = 0;
    // Fetch pages 1 to 3 (max 3 quota units per 6 hours)
    for (let p = 0; p < 3; p += 1) {
      const params = new URLSearchParams({
        part: "snippet,contentDetails,statistics",
        chart: "mostPopular",
        regionCode: "IN",
        videoCategoryId: "10",
        maxResults: "50",
        key: API_KEY,
      });
      if (pageToken) params.set("pageToken", pageToken);
      const res = await fetchWithTimeout(`${YT_VIDEOS_URL}?${params.toString()}`, { timeoutMs: 4500 });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        const reason = data?.error?.errors?.[0]?.reason || "";
        if (reason === "quotaExceeded") {
          showToast("Daily YouTube limit reached, try again tomorrow");
        }
        throw new Error(data?.error?.message || `HTTP ${res.status}`);
      }
      (data?.items || []).forEach((v) => {
        rankCounter += 1;
        const vid = v?.id;
        const snippet = v?.snippet;
        if (!vid || !snippet?.title) return;
        const lang = detectYouTubeChartLanguage(snippet);
        const durSec = parseIso8601DurationSec(v?.contentDetails?.duration);
        const thumb16x9 =
          snippet?.thumbnails?.maxres?.url ||
          snippet?.thumbnails?.medium?.url ||
          `https://i.ytimg.com/vi/${vid}/mqdefault.jpg`;
        videos.push({
          id: `yt_${vid}`,
          youtubeVideoId: vid,
          isYouTubeDirect: true,
          showYtBadge: true,
          title: snippet.title,
          artist: snippet.channelTitle || "YouTube",
          channelTitle: snippet.channelTitle || "YouTube",
          rawYtTitle: snippet.title,
          rawYtChannel: snippet.channelTitle || "YouTube",
          language: lang,
          artwork: thumb16x9,
          youtubeThumb: thumb16x9,
          durationMs: durSec * 1000,
          viewCount: Number(v?.statistics?.viewCount || 0),
          chartRank: rankCounter,
          source: "youtube-chart",
        });
      });
      pageToken = data?.nextPageToken || "";
      if (!pageToken) break;
    }

    if (videos.length > 0) {
      setMemoryAndStorageCache(YT_TRENDING_CACHE_KEY, videos);
      return videos;
    }
  } catch {
    // Fall back quietly to trending-seed.json
  }

  return Array.isArray(seed?.youtubeVideos) ? seed.youtubeVideos : [];
}

async function resolveEditorTrendingPicks(allowedLangs) {
  const allowedSet = new Set(allowedLangs);
  const picks = await loadTrendingPicksJson();
  const matching = (picks || []).filter((p) => p && p.title && allowedSet.has(p.language));
  if (matching.length === 0) return [];

  const resolved = [];
  const resList = await Promise.allSettled(
    matching.slice(0, 10).map(async (pick) => {
      const q = `${pick.title} ${pick.artist || ""}`.trim();
      const hits = await searchItunes(q, {
        country: getCountryForLanguage(pick.language),
        filterLanguage: pick.language,
        limit: 5,
        timeoutMs: SEARCH_TIMEOUT_MS,
        logContext: "TrendingPick",
      }).catch(() => []);
      if (hits.length > 0) {
        return { ...hits[0], editorsPick: true, chartRank: 0 };
      }
      return null;
    })
  );
  resList.forEach((r) => {
    if (r.status === "fulfilled" && r.value) resolved.push(r.value);
  });
  return resolved;
}

async function fetchUnifiedTrending(allowedLangs = getActiveHomeAllowedLanguages()) {
  const allowedSet = new Set(allowedLangs);
  const [picks, appleRes, ytRaw] = await Promise.all([
    resolveEditorTrendingPicks(allowedLangs),
    fetchAppleTrendingItems(allowedLangs),
    fetchYouTubeTrendingRaw(),
  ]);

  const ytFiltered = (ytRaw || []).filter((v) => v && allowedSet.has(v.language));
  const ytMatched = [];
  const ytUnmatched = [];

  // Match each YouTube item to iTunes ("<cleaned title> <movie>"): similarity >= 0.7 and duration within 8s
  for (let i = 0; i < Math.min(ytFiltered.length, 15); i += 5) {
    const batch = ytFiltered.slice(i, i + 5);
    const resList = await Promise.allSettled(
      batch.map(async (ytItem) => {
        const cleaned = cleanYouTubeSongTitle(ytItem.title) || ytItem.title;
        const movieHint = extractMovieName(ytItem.title, "");
        const q = `${cleaned} ${movieHint}`.trim();
        const durSec = (Number(ytItem.durationMs) || 0) / 1000;
        const cands = await searchItunes(q, {
          country: "IN",
          filterLanguage: "All",
          limit: 6,
          skipGenreFilter: true,
          timeoutMs: SEARCH_TIMEOUT_MS,
          logContext: "YTChartMatch",
        }).catch(() => []);

        const normTarget = normalizeSearchText(cleaned);
        let best = null;
        let bestSim = 0;
        for (const cand of cands) {
          const candDur = (Number(cand.durationMs) || 0) / 1000;
          if (durSec > 0 && candDur > 0 && Math.abs(durSec - candDur) > 8) continue;
          const normCand = normalizeSearchText(cleanTrackForLyrics(cand.title, "") || cand.title);
          const sim = Math.max(
            trigramSimilarity(normTarget, normCand),
            levenshteinSimilarity(normTarget, normCand)
          );
          if (sim >= 0.7 && sim > bestSim) {
            bestSim = sim;
            best = cand;
          }
        }
        if (best) {
          saveCachedYouTubeVideo(best.id, {
            videoId: ytItem.youtubeVideoId,
            title: ytItem.rawYtTitle || ytItem.title,
            channelTitle: ytItem.rawYtChannel || ytItem.artist,
          });
          return {
            matched: {
              ...best,
              language: allowedSet.has(best.language) ? best.language : ytItem.language,
              youtubeVideoId: ytItem.youtubeVideoId,
              rawYtTitle: ytItem.rawYtTitle || ytItem.title,
              rawYtChannel: ytItem.rawYtChannel || ytItem.artist,
              trendingOnYouTube: true,
              chartRank: ytItem.chartRank,
            },
            ytItem,
          };
        }
        return { matched: null, ytItem };
      })
    );

    resList.forEach((r) => {
      if (r.status !== "fulfilled") return;
      if (r.value.matched) ytMatched.push(r.value.matched);
      else ytUnmatched.push(r.value.ytItem);
    });
  }

  // Merge Apple songs/albums + matched YT items; dual-chart overlap gets rank bonus
  const appleAll = [...(appleRes.songs || []), ...(appleRes.albums || [])];
  const ytMatchKeys = new Set(
    ytMatched.map((s) => `${normalizeSearchText(s.title)}::${normalizeSearchText(cleanArtistForLyrics(s.artist))}`)
  );
  const scoredPool = [];
  const seenKeys = new Set();

  picks.forEach((p, idx) => {
    const k = `${normalizeSearchText(p.title)}::${normalizeSearchText(cleanArtistForLyrics(p.artist))}`;
    seenKeys.add(k);
    scoredPool.push({ item: p, rankScore: -1000 + idx });
  });

  appleAll.forEach((a) => {
    const k = `${normalizeSearchText(a.title)}::${normalizeSearchText(cleanArtistForLyrics(a.artist))}`;
    if (seenKeys.has(k)) return;
    seenKeys.add(k);
    const inBothBonus = ytMatchKeys.has(k) ? -25 : 0;
    const matchedYt = ytMatchKeys.has(k) ? ytMatched.find((y) => `${normalizeSearchText(y.title)}::${normalizeSearchText(cleanArtistForLyrics(y.artist))}` === k) : null;
    scoredPool.push({
      item: matchedYt
        ? { ...a, youtubeVideoId: matchedYt.youtubeVideoId, trendingOnYouTube: true }
        : a,
      rankScore: (Number(a.chartRank) || 50) + inBothBonus,
    });
  });

  ytMatched.forEach((y) => {
    const k = `${normalizeSearchText(y.title)}::${normalizeSearchText(cleanArtistForLyrics(y.artist))}`;
    if (seenKeys.has(k)) return;
    seenKeys.add(k);
    scoredPool.push({ item: y, rankScore: Number(y.chartRank) || 50 });
  });

  scoredPool.sort((a, b) => a.rankScore - b.rankScore);

  return {
    mergedTop20: scoredPool.map((x) => x.item).slice(0, 20),
    ytUnmatched: ytUnmatched.slice(0, 20),
  };
}

async function fetchBecauseYouPlayedAlbums(lastPlay, allowedLangs) {
  if (!lastPlay) return [];
  const albums = [];
  if (lastPlay.artistId) {
    const raw = await lookupItunesCached({
      id: lastPlay.artistId,
      entity: "album",
      country: "IN",
      limit: "25",
    }).catch(() => []);
    (raw || []).forEach((r) => {
      if (r.wrapperType === "collection" && String(r.collectionId) !== String(lastPlay.collectionId || "")) {
        const mapped = normalizeAlbumResultFromItunes(r, "IN");
        if (mapped) albums.push(mapped);
      }
    });
  }

  const artistName = cleanArtistForLyrics(lastPlay.artist) || lastPlay.artist;
  const dz = await deezerJsonpCached(`/search/artist?q=${encodeURIComponent(artistName)}&limit=1`).catch(() => null);
  const dzId = dz?.data?.[0]?.id;
  if (dzId) {
    const rel = await deezerJsonpCached(`/artist/${dzId}/related`).catch(() => null);
    const relArtists = (rel?.data || []).slice(0, 4);
    const relRes = await Promise.allSettled(
      relArtists.map((ra) =>
        searchValidItunesAlbums(ra.name, { country: "IN", limit: 6, allowedLangs })
      )
    );
    relRes.forEach((r) => {
      if (r.status === "fulfilled") albums.push(...r.value);
    });
  }

  if (albums.length < 3 && artistName) {
    const fallback = await searchValidItunesAlbums(artistName, { country: "IN", limit: 10, allowedLangs });
    albums.push(...fallback);
  }

  return filterValidAlbums(albums, { allowedLangs }).slice(0, 15);
}

async function fetchNewAlbumsForHome(allowedLangs) {
  const lists = await Promise.all(
    allowedLangs.slice(0, 3).map(async (lang) => {
      const country = getCountryForLanguage(lang);
      const [a1, a2] = await Promise.all([
        searchValidItunesAlbums(`${lang} movie 2026`, { country, limit: 12, allowedLangs: [lang] }),
        searchValidItunesAlbums(`${lang} album 2026`, { country, limit: 12, allowedLangs: [lang] }),
      ]);
      return [...a1, ...a2];
    })
  );
  const combined = filterValidAlbums(lists.flat(), { allowedLangs });
  combined.sort((a, b) => {
    const ta = a.releaseDate ? Date.parse(a.releaseDate) || 0 : 0;
    const tb = b.releaseDate ? Date.parse(b.releaseDate) || 0 : 0;
    return tb - ta;
  });
  return combined.slice(0, 15);
}

async function fetchTeluguDubbedHits() {
  const [alb1, alb2, tracks] = await Promise.all([
    searchValidItunesAlbums("Telugu Version", { country: "IN", limit: 12, allowedLangs: ["Telugu"] }),
    searchValidItunesAlbums("Telugu Dubbed", { country: "IN", limit: 12, allowedLangs: ["Telugu"] }),
    searchItunes("Telugu Version", {
      country: "IN",
      filterLanguage: "Telugu",
      limit: 15,
      timeoutMs: SEARCH_TIMEOUT_MS,
      logContext: "TeluguDubbed",
    }).catch(() => []),
  ]);

  const dubbedAlbs = [...alb1, ...alb2].filter((a) => a.dubbed);
  const dubbedSongs = (tracks || []).filter((s) => s.dubbed);
  const merged = [...dubbedAlbs, ...dubbedSongs];
  if (merged.length >= MIN_HOME_ITEMS) return merged.slice(0, 15);
  return filterValidAlbums([...alb1, ...alb2], { allowedLangs: ["Telugu"] }).map((a) => ({
    ...a,
    dubbed: true,
  })).slice(0, 15);
}

async function fetchMadeForYouItems(topType, allowedLangs) {
  const topArtists = (computeTasteProfile().topArtists || []).filter((a) =>
    isArtistInSelectedLanguages(a, new Set(allowedLangs))
  );
  const typeKw =
    topType.id === "love" ? "love romantic" : topType.id === "mass" ? "mass beats" : topType.label.toLowerCase();

  const seedPools = [...topArtists.slice(0, 2)];
  allowedLangs.slice(0, 2).forEach((l) => {
    const pool = topType.id === "melody" ? MELODY_SINGERS_BY_LANG[l] : SEED_ARTISTS_BY_LANG[l];
    if (pool && pool[0]) seedPools.push(pool[0]);
  });

  const albs = [];
  const songs = [];
  await Promise.allSettled(
    [...new Set(seedPools)].slice(0, 3).map(async (artist) => {
      const langGuess = getArtistLanguages(artist).find((l) => allowedLangs.includes(l)) || allowedLangs[0];
      const c = getCountryForLanguage(langGuess);
      const [aRes, sRes] = await Promise.all([
        searchValidItunesAlbums(`${artist} ${typeKw}`, {
          country: c,
          limit: 6,
          allowRemix: topType.id === "dj",
          allowedLangs,
        }),
        searchItunes(`${artist} ${typeKw}`, {
          country: c,
          filterLanguage: langGuess,
          limit: 10,
          timeoutMs: SEARCH_TIMEOUT_MS,
          logContext: `MadeForYou-${topType.id}`,
        }).catch(() => []),
      ]);
      albs.push(...aRes);
      songs.push(...filterByLanguages(sRes, allowedLangs));
    })
  );

  return interleaveSongs([albs.slice(0, 8), songs.slice(0, 12)]).slice(0, 18);
}

function buildAlbumCardElement(album) {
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
  bindCoverElement(img, artWrap, album, { size: 600 });

  const titleEl = document.createElement("h3");
  titleEl.className = "card-title";
  titleEl.textContent = album.title;

  const metaEl = document.createElement("p");
  metaEl.className = "card-artist";
  const parts = [album.artist, album.year].filter(Boolean);
  metaEl.textContent = parts.join(" • ");

  trigger.append(artWrap, titleEl, metaEl);
  card.appendChild(trigger);

  if (album.dubbed || album.editorsPick) {
    const badges = document.createElement("div");
    badges.className = "card-badges-row";
    if (album.editorsPick) {
      const ep = document.createElement("span");
      ep.className = "editors-pick-badge";
      ep.textContent = "Editor's pick";
      badges.appendChild(ep);
    }
    if (album.dubbed) {
      const db = document.createElement("span");
      db.className = "dubbed-badge";
      db.textContent = "Dubbed";
      badges.appendChild(db);
    }
    card.appendChild(badges);
  }
  return card;
}

function buildYouTubePlaylistAlbumCard(pl) {
  const card = document.createElement("article");
  card.className = "album-card is-yt-playlist-card";

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "album-card-trigger";
  trigger.addEventListener("click", () => openYouTubePlaylistPage(pl));

  const thumbWrap = document.createElement("div");
  thumbWrap.className = "yt-album-thumb-wrap";
  const img = document.createElement("img");
  attachLazyFadeImg(img, pl.youtubeThumb || pl.artwork, { alt: pl.title });
  thumbWrap.appendChild(img);

  const titleEl = document.createElement("h3");
  titleEl.className = "card-title";
  titleEl.textContent = pl.title;

  const metaEl = document.createElement("p");
  metaEl.className = "card-artist";
  metaEl.textContent = `${pl.channelTitle || "YouTube"} • ${pl.trackCount || (pl.tracks || []).length} songs`;

  const badges = document.createElement("div");
  badges.className = "card-badges-row";
  const ytBadge = document.createElement("span");
  ytBadge.className = "yt-badge";
  ytBadge.textContent = "YouTube";
  badges.appendChild(ytBadge);

  trigger.append(thumbWrap, titleEl, metaEl, badges);
  card.appendChild(trigger);
  return card;
}

async function openYouTubePlaylistPage(pl, { fromRestore = false } = {}) {
  if (!pl) return;
  const tracks = Array.isArray(pl.tracks) ? pl.tracks : [];
  const token = ++state.playlistPageState.token;
  const recipe = {
    id: pl.id || `ytpl_${pl.playlistId}`,
    sourceType: "youtube-playlist",
    title: pl.title || "YouTube Playlist",
    sub: `${pl.channelTitle || "YouTube"} • ${tracks.length} songs`,
  };
  const headerCover = { url: pl.youtubeThumb || pl.artwork || "", isYt: true };
  state.playlistPageState.recipe = recipe;
  state.playlistPageState.language = pl.language || "Telugu";
  state.playlistPageState.songs = tracks;
  state.playlistPageState.offset = 0;
  state.playlistPageState.chosenCover = headerCover;
  state.playlistPageState.customPlaylist = pl;

  if (!fromRestore) {
    pushScreenToStack({
      type: "playlist",
      params: { recipeId: recipe.id, language: recipe.language, chosenCover: headerCover, ytPlaylistAlbum: pl },
    });
  } else {
    syncOverlayVisibility();
  }

  if (token !== state.playlistPageState.token) return;
  dom.playlistPageTitle.textContent = recipe.title;
  dom.playlistPageSub.textContent = `${pl.channelTitle || "YouTube"} • ${tracks.length} songs • YouTube`;
  renderPlaylistSingleCoverInto(dom.playlistCollage, recipe.title, headerCover);
  dom.playlistLoadMoreWrap.hidden = true;
  dom.playlistEmpty.hidden = tracks.length > 0;
  renderAlbumTrackList(dom.playlistTracksList, tracks, { sequentialNumbers: true });
}

async function openMoodPlaylistPage(
  recipeId,
  language = "Telugu",
  { fromRestore = false, chosenCover = null, customPlaylist = null, initialSongs = null } = {}
) {
  let recipe = MOOD_RECIPES.find((r) => r.id === recipeId);
  if (!recipe && customPlaylist) {
    recipe = {
      id: recipeId,
      group: "chill",
      sourceType: "custom",
      title: customPlaylist.name,
      sub: `${customPlaylist.language} • Hand-picked`,
      minSongs: CUSTOM_PLAYLIST_MIN_SONGS,
      customEntry: customPlaylist,
    };
  }
  if (!recipe) recipe = MOOD_RECIPES[0];

  const token = ++state.playlistPageState.token;
  state.playlistPageState.recipe = recipe;
  state.playlistPageState.language = language;
  state.playlistPageState.songs = [];
  state.playlistPageState.offset = 0;
  state.playlistPageState.chosenCover = chosenCover;
  state.playlistPageState.customPlaylist = customPlaylist;

  if (!fromRestore) {
    pushScreenToStack({
      type: "playlist",
      params: { recipeId: recipe.id, language, chosenCover, customPlaylist },
    });
  } else {
    syncOverlayVisibility();
  }

  dom.playlistPageTitle.textContent = recipe.title;
  dom.playlistPageSub.textContent = `${language} • ${recipe.sub}`;
  const headerCover =
    chosenCover ||
    selectPlaylistSingleCover(recipe, initialSongs || [], language, new Set(), 600);
  renderPlaylistSingleCoverInto(dom.playlistCollage, recipe.title, headerCover);
  dom.playlistEmpty.hidden = true;
  dom.playlistLoadMoreWrap.hidden = true;
  dom.playlistTracksList.innerHTML = createTrackSkeletonsMarkup(6);

  await loadPlaylistPageBatch(token, { append: false });
}

async function loadMorePlaylistTracks() {
  if (!state.playlistPageState.recipe) return;
  state.playlistPageState.offset += 100;
  dom.playlistLoadMoreBtn.disabled = true;
  dom.playlistLoadMoreBtn.textContent = "Loading...";
  try {
    await loadPlaylistPageBatch(state.playlistPageState.token, { append: true });
  } finally {
    dom.playlistLoadMoreBtn.disabled = false;
    dom.playlistLoadMoreBtn.textContent = "Load more";
  }
}

async function loadPlaylistPageBatch(token, { append = false } = {}) {
  const { recipe, language, offset, chosenCover } = state.playlistPageState;
  const effectiveLang =
    language !== "All" ? language : getFallbackPreferredLanguage();

  const applySongs = (batch) => {
    if (token !== state.playlistPageState.token) return;
    const merged = append
      ? interleaveSongs([state.playlistPageState.songs, batch])
      : batch;
    state.playlistPageState.songs = merged;
    dom.playlistPageSub.textContent = `${effectiveLang} • ${recipe.sub} • ${merged.length} songs`;
    const headerCover =
      chosenCover ||
      selectPlaylistSingleCover(recipe, merged, effectiveLang, new Set(), 600);
    renderPlaylistSingleCoverInto(dom.playlistCollage, recipe.title, headerCover);
    renderAlbumTrackList(dom.playlistTracksList, merged, { sequentialNumbers: true });
    dom.playlistEmpty.hidden = merged.length > 0;
  };

  try {
    await loadSeedPlaylistsJson();
    const prevLen = state.playlistPageState.songs.length;
    const batch =
      recipe.sourceType === "custom"
        ? await resolveCustomPlaylistTracks(recipe.customEntry)
        : await fetchBigMoodPlaylist(recipe, language, {
            offset,
            targetLimit: 100,
            onProgress: (partialBatch) => {
              if (!append || partialBatch.length > 0) {
                applySongs(partialBatch);
              }
            },
          });
    if (token !== state.playlistPageState.token) return;

    applySongs(batch);
    const added = state.playlistPageState.songs.length - prevLen;
    dom.playlistLoadMoreWrap.hidden =
      recipe.sourceType === "custom" || batch.length === 0 || (append && added === 0);
  } catch (err) {
    if (token !== state.playlistPageState.token) return;
    if (!append && state.playlistPageState.songs.length === 0) {
      dom.playlistTracksList.innerHTML = "";
      dom.playlistEmpty.hidden = false;
    }
    showError("Playlist Error", err?.message || "Could not load playlist songs.");
  }
}

/* ---------- Fast Home Screen + SWR + IntersectionObserver + Recommendations ---------- */

function getCountryForLanguage(lang) {
  return lang === "English" ? "US" : "IN";
}

function getArtistLanguages(artist) {
  const target = (artist || "").trim().toLowerCase();
  if (!target) return [];
  const langs = new Set();

  if (Array.isArray(window.SSAI_ARTISTS_CATALOG)) {
    const catalogHit = window.SSAI_ARTISTS_CATALOG.find(
      (a) => a.name.toLowerCase() === target
    );
    if (catalogHit) {
      const list = Array.isArray(catalogHit.languages)
        ? catalogHit.languages
        : catalogHit.language
          ? [catalogHit.language]
          : [];
      list.forEach((l) => {
        if (ALLOWED_LANGUAGES.has(l)) langs.add(l);
      });
    }
  }

  for (const [lang, artists] of Object.entries(SEED_ARTISTS_BY_LANG)) {
    if (
      ALLOWED_LANGUAGES.has(lang) &&
      artists.some((a) => a.toLowerCase() === target)
    ) {
      langs.add(lang);
    }
  }

  if (langs.size === 0) {
    const historyHit = state.history.find(
      (h) =>
        ALLOWED_LANGUAGES.has(h.language) &&
        h.artist.toLowerCase().includes(target)
    );
    if (historyHit) langs.add(historyHit.language);
  }

  return [...langs];
}

function isArtistInSelectedLanguages(artistName, allowedSet) {
  const langs = getArtistLanguages(artistName);
  return langs.some((l) => allowedSet.has(l));
}

function guessArtistLanguage(artist) {
  return getArtistLanguages(artist)[0] || "";
}

function createPlaceholderSection(
  rowKey,
  title,
  onSeeAll,
  kind = "songs",
  subtitleLabel = ""
) {
  const section = document.createElement("section");
  section.className = "row-section";
  section.dataset.homeRowKey = rowKey;

  const head = buildRowSectionHeader(title, onSeeAll, subtitleLabel);
  const shelfWrap = document.createElement("div");
  shelfWrap.className = "row-shelf-wrap";

  const prevArrow = document.createElement("button");
  prevArrow.type = "button";
  prevArrow.className = "row-scroll-arrow is-prev";
  prevArrow.setAttribute("aria-label", `Scroll ${title} left`);
  prevArrow.innerHTML =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m15 18-6-6 6-6"/></svg>';

  const nextArrow = document.createElement("button");
  nextArrow.type = "button";
  nextArrow.className = "row-scroll-arrow is-next";
  nextArrow.setAttribute("aria-label", `Scroll ${title} right`);
  nextArrow.innerHTML =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m9 18 6-6-6-6"/></svg>';

  const row = document.createElement("div");
  row.className = "horiz-row";

  prevArrow.addEventListener("click", () => {
    row.scrollBy({ left: -380, behavior: "smooth" });
  });
  nextArrow.addEventListener("click", () => {
    row.scrollBy({ left: 380, behavior: "smooth" });
  });

  if (kind === "songs") {
    row.innerHTML = Array.from({ length: 4 })
      .map(
        () =>
          `<div class="skeleton-card skeleton"><img class="skeleton-mini-logo" src="assets/ssai-logo-symbol.png" alt="" aria-hidden="true" /></div>`
      )
      .join("");
  } else if (kind === "artists") {
    row.innerHTML = Array.from({ length: 5 })
      .map(
        () =>
          `<div class="round-artist-card skeleton-artist-card"><div class="round-avatar skeleton"></div><span class="skeleton-artist-line skeleton"></span></div>`
      )
      .join("");
  }

  shelfWrap.append(prevArrow, row, nextArrow);
  section.append(head, shelfWrap);
  dom.homeRows.appendChild(section);
  return section;
}

function createArtistsDisplayRow(section, title, artistItems, chipLang = state.selectedLanguage) {
  const h2 = section.querySelector(".section-head h2");
  if (h2 && title) h2.textContent = title;
  const row = section.querySelector(".horiz-row");
  if (!row) return;
  row.innerHTML = "";

  const allowedSet = new Set(getActiveHomeAllowedLanguages(chipLang));
  const filteredArtists = (artistItems || []).filter((rel) => {
    if (!rel?.name) return false;
    const explicitLangs = Array.isArray(rel.languages)
      ? rel.languages
      : rel.language
        ? [rel.language]
        : getArtistLanguages(rel.name);
    return explicitLangs.some((l) => allowedSet.has(l));
  });

  if (filteredArtists.length === 0) {
    section.hidden = true;
    return;
  }

  section.hidden = false;
  section.dataset.hasRenderedContent = "1";
  const fragment = document.createDocumentFragment();
  filteredArtists.forEach((rel) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "round-artist-card";
    card.dataset.artistName = rel.name;

    const avatar = document.createElement("div");
    avatar.className = "round-avatar";
    avatar.textContent = getInitials(rel.name);

    const photo = isValidArtistPhotoUrl(rel.image) ? rel.image : "";
    if (photo) {
      const img = document.createElement("img");
      attachLazyFadeImg(img, photo, { alt: rel.name });
      avatar.appendChild(img);
    }

    const nameEl = document.createElement("span");
    nameEl.className = "round-artist-name";
    nameEl.textContent = rel.name;

    card.append(avatar, nameEl);
    card.addEventListener("click", () =>
      openArtistPage({
        name: rel.name,
        deezerArtistId: rel.deezerArtistId || "",
        artistId: rel.artistId || "",
        image: photo,
      })
    );
    fragment.appendChild(card);
  });

  row.appendChild(fragment);
}

function renderMoodCardsRowInto(section, recipes, lang, songsMap = null) {
  const row = section.querySelector(".horiz-row");
  if (!row) return;
  row.innerHTML = "";

  const allowedLangs = getActiveHomeAllowedLanguages(lang);
  const isLoadedMap = songsMap !== null && typeof songsMap === "object";
  const usedCoverUrls = getUsedMoodCoverUrlsOnScreen(section);
  const fragment = document.createDocumentFragment();
  let visibleCount = 0;

  recipes.forEach((recipe) => {
    const rawList = isLoadedMap ? songsMap[recipe.id] : null;
    const songsForCard = Array.isArray(rawList)
      ? recipe.sourceType === "youtube"
        ? rawList
        : filterByLanguages(rawList, allowedLangs)
      : [];

    if (isLoadedMap && recipe.sourceType !== "youtube") {
      const minRequired =
        recipe.sourceType === "classics"
          ? MIN_HOME_ITEMS
          : recipe.sourceType === "custom"
            ? CUSTOM_PLAYLIST_MIN_SONGS
            : recipe.minSongs || ITUNES_PLAYLIST_MIN_SONGS;
      if (songsForCard.length < minRequired) {
        state.hiddenMoodCards.push({
          id: recipe.id,
          title: recipe.title,
          language: lang,
          surviving: songsForCard.length,
          required: minRequired,
        });
        return;
      }
    }

    const coverObj = selectPlaylistSingleCover(recipe, songsForCard, lang, usedCoverUrls, 300);
    if (coverObj.url && !coverObj.url.startsWith("data:image/svg")) {
      usedCoverUrls.add(normalizeCoverKey(coverObj.url));
    }

    const card = document.createElement("button");
    card.type = "button";
    card.className = "mood-card";
    card.dataset.moodId = recipe.id;
    if (coverObj.url && !coverObj.url.startsWith("data:image/svg")) {
      card.dataset.coverUrl = coverObj.url;
    }

    const coverBox = document.createElement("div");
    coverBox.className = "mood-cover-box";
    renderPlaylistSingleCoverInto(coverBox, recipe.title, coverObj);

    const meta = document.createElement("div");
    meta.className = "mood-card-meta";
    const title = document.createElement("h3");
    title.className = "mood-card-title";
    title.textContent = recipe.title;
    const sub = document.createElement("p");
    sub.className = "mood-card-sub";
    sub.textContent = recipe.sub;

    meta.append(title, sub);
    card.append(coverBox, meta);
    card.addEventListener("click", () =>
      openMoodPlaylistPage(recipe.id, lang, {
        chosenCover: coverObj,
        customPlaylist: recipe.customEntry || null,
        initialSongs: songsForCard,
      })
    );
    fragment.appendChild(card);
    visibleCount += 1;
  });

  // Group rows (like Chill Cheddam!) need at least 3 cards, otherwise remove the whole group
  if (isLoadedMap && visibleCount < MIN_HOME_ITEMS) {
    section.remove();
    return;
  }

  section.hidden = false;
  row.appendChild(fragment);
  section.dataset.hasRenderedContent = "1";
}

function buildHomeDescriptors(chipLang) {
  const taste = computeTasteProfile();
  const allowedLangs = getActiveHomeAllowedLanguages(chipLang);
  const allowedSet = new Set(allowedLangs);
  const effectiveLang =
    chipLang !== "All" && allowedSet.has(chipLang)
      ? chipLang
      : allowedSet.has(taste.topLanguage)
        ? taste.topLanguage
        : allowedLangs[0];
  const langLabel = chipLang === "All" ? allowedLangs.join(" • ") : chipLang;
  const lastPlay = filterByLanguages(state.history, allowedLangs)[0] || null;
  const topType = computeTopSongType(allowedLangs);
  const titles = MOOD_ROW_TITLES[chipLang] || MOOD_ROW_TITLES.All;

  let sharedTrendingPromise = null;
  const getSharedTrending = () => {
    if (!sharedTrendingPromise) {
      sharedTrendingPromise = fetchUnifiedTrending(allowedLangs);
    }
    return sharedTrendingPromise;
  };

  const descriptors = [];

  // 1. Recently played (songs, existing rules — always all languages unfiltered)
  const recentSongs = getRecentlyPlayedDisplaySongs(15);
  if (recentSongs.length > 0) {
    descriptors.push({
      key: "recently-played",
      title: "Recently played",
      kind: "static-songs",
      minItems: 1,
      skipLangFilter: true,
      items: recentSongs,
      songs: recentSongs,
      onSeeAll: () => openRecentSeeAllSheet(),
    });
  } else if (!taste.hasAnySignals) {
    descriptors.push({
      key: "pick-artists",
      title: "Pick your favorite artists",
      kind: "pick-artists",
      minItems: 1,
      skipLangFilter: true,
    });
  }

  // 2. "Made for you: <top type>" (only when history exists in selected languages)
  if (topType) {
    descriptors.push({
      key: `made-for-you:${topType.id}:${chipLang}:${allowedLangs.join("+")}`,
      title: `Made for you: ${topType.label}`,
      kind: "lazy-mixed",
      minItems: MIN_HOME_ITEMS,
      loader: async () => fetchMadeForYouItems(topType, allowedLangs),
    });
  }

  // 3. "Trending <language>" (Editor's picks + merged Apple RSS + matched YT top 20)
  descriptors.push({
    key: `trending:${chipLang}:${allowedLangs.join("+")}`,
    title: `Trending ${langLabel}`,
    kind: "lazy-mixed",
    minItems: MIN_HOME_ITEMS,
    onSeeAll: () => openCategorySheet("trending", chipLang),
    loader: async () => {
      const res = await getSharedTrending();
      return res.mergedTop20 || [];
    },
  });

  // Unmatched YouTube chart items -> separate "Trending on YouTube" row
  descriptors.push({
    key: `trending-yt:${chipLang}:${allowedLangs.join("+")}`,
    title: "Trending on YouTube",
    subtitleLabel: "YouTube IN chart",
    kind: "lazy-songs",
    minItems: MIN_HOME_ITEMS,
    loader: async () => {
      const res = await getSharedTrending();
      return res.ytUnmatched || [];
    },
  });

  // 4. "Because you played <last played album>" (artistId albums + related artists' albums)
  if (lastPlay) {
    const albumOrTitle = lastPlay.album || cleanTrackForLyrics(lastPlay.title, "") || lastPlay.title;
    descriptors.push({
      key: `because-album:${lastPlay.id}:${chipLang}`,
      title: `Because you played ${albumOrTitle}`,
      kind: "lazy-albums",
      minItems: MIN_HOME_ITEMS,
      loader: async () => fetchBecauseYouPlayedAlbums(lastPlay, allowedLangs),
    });
  }

  // 5. "New <language> albums"
  descriptors.push({
    key: `new-albums:${chipLang}:${allowedLangs.join("+")}`,
    title: `New ${langLabel} albums`,
    kind: "lazy-albums",
    minItems: MIN_HOME_ITEMS,
    onSeeAll: () => openCategorySheet("new", chipLang),
    loader: async () => fetchNewAlbumsForHome(allowedLangs),
  });

  // 6. "Telugu dubbed hits" (when Telugu is selected)
  if (allowedSet.has("Telugu")) {
    descriptors.push({
      key: `telugu-dubbed:${chipLang}`,
      title: "Telugu dubbed hits",
      kind: "lazy-mixed",
      minItems: MIN_HOME_ITEMS,
      loader: async () => fetchTeluguDubbedHits(),
    });
  }

  // 7. "DJ albums" and "Folk albums" (YouTube playlists up to 12 each from seed-playlists.json)
  descriptors.push({
    key: `dj-albums:${chipLang}:${allowedLangs.join("+")}`,
    title: "DJ albums",
    subtitleLabel: "YouTube Playlists",
    kind: "lazy-yt-playlists",
    skipLangFilter: false,
    minItems: MIN_HOME_ITEMS,
    loader: async () => {
      await loadSeedPlaylistsJson();
      return getYouTubePlaylistAlbumsFromSeed("dj", allowedLangs);
    },
  });

  descriptors.push({
    key: `folk-albums:${chipLang}:${allowedLangs.join("+")}`,
    title: "Folk albums",
    subtitleLabel: "YouTube Playlists",
    kind: "lazy-yt-playlists",
    skipLangFilter: false,
    minItems: MIN_HOME_ITEMS,
    loader: async () => {
      await loadSeedPlaylistsJson();
      return getYouTubePlaylistAlbumsFromSeed("folk", allowedLangs);
    },
  });

  // 8. "Classics" (from classics.json, 7d cache, hidden under 3)
  descriptors.push({
    key: `classics:${chipLang}:${allowedLangs.join("+")}`,
    title: "Classics",
    kind: "lazy-albums",
    minItems: MIN_HOME_ITEMS,
    loader: async () => fetchClassicsAlbums(allowedLangs),
  });

  // 9. Mood cards (strict rules, Classics replaces old era cards, min 3 cards per group)
  ["chill", "nostalgia", "energy"].forEach((groupKey) => {
    const groupRecipes = MOOD_RECIPES.filter((r) => r.group === groupKey);
    const sectionObj = {
      key: `mood-cards:${groupKey}:${chipLang}:${allowedLangs.join("+")}`,
      title: titles[groupKey],
      kind: "lazy-mood-cards",
      minItems: MIN_HOME_ITEMS,
      recipes: groupRecipes,
      lang: chipLang,
      loader: async () => {
        let activeRecipes = [...groupRecipes];
        if (groupKey === "chill") {
          const customList = await loadCustomPlaylistsJson();
          const matchingCustom = (customList || []).filter(
            (c) =>
              c &&
              c.name &&
              Array.isArray(c.songs) &&
              c.songs.length >= CUSTOM_PLAYLIST_MIN_SONGS &&
              allowedSet.has(c.language)
          );
          matchingCustom.forEach((entry, idx) => {
            activeRecipes.push({
              id: `custom:${idx}:${normalizeSearchText(entry.name)}`,
              group: "chill",
              sourceType: "custom",
              title: entry.name,
              sub: `${entry.language} • Hand-picked`,
              minSongs: CUSTOM_PLAYLIST_MIN_SONGS,
              customEntry: entry,
            });
          });
          sectionObj.recipes = activeRecipes;
        }

        const entries = await Promise.all(
          activeRecipes.map(async (recipe) => {
            const songs = await fetchMoodPlaylistTracks(recipe, chipLang, {
              limit: 25,
              allowedLanguages: allowedLangs,
            }).catch(() => []);
            const filtered =
              recipe.sourceType === "youtube" || recipe.sourceType === "classics"
                ? songs
                : filterByLanguages(songs, allowedLangs);
            return [recipe.id, filtered];
          })
        );
        return Object.fromEntries(entries);
      },
    };
    descriptors.push(sectionObj);
  });

  return descriptors;
}

function saveHomeSnapshot(chipLang, rowsData) {
  setMemoryAndStorageCache(`${HOME_SNAPSHOT_PREFIX}${chipLang}`, rowsData);
}

function loadHomeSnapshot(chipLang) {
  const cacheKey = `${HOME_SNAPSHOT_PREFIX}${chipLang}`;
  const mem = memoryCatalogCache.get(cacheKey);
  if (mem && Array.isArray(mem.data)) return mem.data;
  try {
    const raw = localStorage.getItem(cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const payload = parsed?.items ?? parsed?.data;
    return Array.isArray(payload) ? payload : null;
  } catch {
    return null;
  }
}

function updateSectionWithoutScrollJump(section, updateFn) {
  const scrollEl = dom.mainScroll;
  const rowEl = section.querySelector(".horiz-row");
  const prevRowScroll = rowEl ? rowEl.scrollLeft : 0;
  const prevTop = section.offsetTop;
  const prevHeight = section.offsetHeight;
  const scrollBefore = scrollEl ? scrollEl.scrollTop : 0;

  updateFn();

  if (rowEl && prevRowScroll > 0) {
    rowEl.scrollLeft = prevRowScroll;
  }
  if (scrollEl && prevTop < scrollBefore + 20) {
    const delta = section.offsetHeight - prevHeight;
    if (delta !== 0) {
      scrollEl.scrollTop = Math.max(0, scrollBefore + delta);
    }
  }
}

function getRowRenderSignature(kind, payload) {
  if (
    kind === "songs" ||
    kind === "lazy-songs" ||
    kind === "lazy-mixed" ||
    kind === "lazy-albums" ||
    kind === "lazy-yt-playlists"
  ) {
    return (payload || []).map((s) => s.id).join(",");
  }
  if (kind === "artists" || kind === "lazy-artists") {
    return (payload || []).map((a) => `${a.name}:${a.image || ""}`).join(",");
  }
  if (kind === "moods" || kind === "lazy-mood-cards") {
    return Object.entries(payload || {})
      .map(([k, list]) => `${k}=${(list || []).slice(0, 4).map((s) => s.id).join("+")}`)
      .join("|");
  }
  return "";
}

/**
 * Unified row renderer: fetches, filters, ranks, and renders heading ONLY when at least
 * spec.minItems (default 3) survive; otherwise removes heading, skeleton, and section completely.
 */
async function renderRow(
  spec,
  {
    section = null,
    token = state.homeRenderToken,
    snapshotStore = new Map(),
    chipLang = state.selectedLanguage,
    onRemoved = null,
  } = {}
) {
  const sec =
    section ||
    createPlaceholderSection(
      spec.key,
      spec.title,
      spec.onSeeAll,
      spec.kind === "lazy-mood-cards"
        ? "custom"
        : spec.kind === "lazy-artists"
          ? "artists"
          : "songs",
      spec.subtitleLabel || ""
    );

  const minRequired = typeof spec.minItems === "number" ? spec.minItems : MIN_HOME_ITEMS;
  const allowedLangs = getActiveHomeAllowedLanguages(chipLang);

  const removeEmptySection = () => {
    sec.remove();
    if (typeof onRemoved === "function") onRemoved();
  };

  if (spec.kind === "pick-artists") {
    return sec;
  }

  if (spec.kind === "static-songs") {
    const raw = spec.items || spec.songs || [];
    const items = spec.skipLangFilter ? raw : filterByLanguages(raw, allowedLangs);
    if (items.length < minRequired) {
      removeEmptySection();
      return null;
    }
    fillAlbumRowSection(sec, items, { chipLang, skipLangFilter: spec.skipLangFilter, minItems: minRequired });
    snapshotStore.set(spec.key, { key: spec.key, title: spec.title, kind: "songs", items });
    return sec;
  }

  if (!spec.loader) return sec;

  try {
    await waitForSearchIdleIfNeeded();
    if (token !== state.homeRenderToken) return sec;
    const rawPayload = await spec.loader();
    if (token !== state.homeRenderToken) return sec;

    if (spec.kind === "lazy-mood-cards") {
      renderMoodCardsRowInto(sec, spec.recipes, spec.lang, rawPayload || {});
      if (!sec.isConnected || sec.hidden) {
        if (typeof onRemoved === "function") onRemoved();
        return null;
      }
      snapshotStore.set(spec.key, {
        key: spec.key,
        title: spec.title,
        kind: "moods",
        lang: spec.lang,
        recipeIds: spec.recipes.map((r) => r.id),
        songsMap: rawPayload || {},
      });
      sec.dataset.renderSig = getRowRenderSignature(spec.kind, rawPayload);
      saveHomeSnapshot(chipLang, [...snapshotStore.values()]);
      return sec;
    }

    let items = Array.isArray(rawPayload) ? rawPayload : [];
    if (!spec.skipLangFilter) {
      const allowedSet = new Set(allowedLangs);
      items = items.filter((it) => it && it.language && allowedSet.has(it.language));
    }

    if (items.length < minRequired) {
      removeEmptySection();
      return null;
    }

    const nextSig = getRowRenderSignature(spec.kind, items);
    const hadCached = sec.dataset.hasRenderedContent === "1";
    if (hadCached && nextSig && sec.dataset.renderSig === nextSig) {
      return sec;
    }

    updateSectionWithoutScrollJump(sec, () => {
      if (spec.kind === "lazy-artists") {
        createArtistsDisplayRow(sec, spec.title, items, chipLang);
      } else {
        fillAlbumRowSection(sec, items, {
          chipLang,
          skipLangFilter: spec.skipLangFilter,
          minItems: minRequired,
        });
      }
      sec.dataset.renderSig = nextSig;
    });

    snapshotStore.set(spec.key, {
      key: spec.key,
      title: spec.title,
      kind: spec.kind === "lazy-artists" ? "artists" : "songs",
      items,
    });
    saveHomeSnapshot(chipLang, [...snapshotStore.values()]);
    return sec;
  } catch {
    if (sec.dataset.hasRenderedContent !== "1") {
      removeEmptySection();
      return null;
    }
    return sec;
  }
}

async function renderSeedFallbackRows(chipLang, allowedLangs) {
  const seed = await loadTrendingSeedJson();
  const allowedSet = new Set(allowedLangs);
  const seedSongs = (seed?.appleSongs || []).filter((s) => s && allowedSet.has(s.language));
  const seedAlbums = filterValidAlbums(seed?.appleAlbums || [], { allowedLangs });
  const combinedTrending = [...seedSongs.slice(0, 10), ...seedAlbums.slice(0, 10)];

  let renderedCount = 0;
  if (combinedTrending.length >= MIN_HOME_ITEMS) {
    const s = await renderRow(
      {
        key: `seed-trending-fallback:${chipLang}`,
        title: "Trending",
        kind: "static-songs",
        minItems: MIN_HOME_ITEMS,
        items: combinedTrending,
      },
      { chipLang }
    );
    if (s) renderedCount += 1;
  }
  if (seedAlbums.length >= MIN_HOME_ITEMS) {
    const s = await renderRow(
      {
        key: `seed-albums-fallback:${chipLang}`,
        title: "New albums",
        kind: "static-songs",
        minItems: MIN_HOME_ITEMS,
        items: seedAlbums,
      },
      { chipLang }
    );
    if (s) renderedCount += 1;
  }

  if (renderedCount === 0 && dom.homeRows.querySelectorAll(".row-section").length === 0) {
    dom.homeRows.innerHTML = `<div class="home-empty-state"><p class="muted-copy">Pull down to refresh</p></div>`;
  }
}

async function renderHomeScreen({ forceRefresh = false, preserveScroll = false } = {}) {
  const token = ++state.homeRenderToken;
  const chipLang = state.selectedLanguage;
  const taste = computeTasteProfile();
  const allowedLangs = getActiveHomeAllowedLanguages(chipLang);
  const savedScroll = preserveScroll && dom.mainScroll ? dom.mainScroll.scrollTop : 0;

  if (state.homeRowObserver) {
    state.homeRowObserver.disconnect();
    state.homeRowObserver = null;
  }

  hideError();
  dom.headerSubtitle.textContent = taste.totalPlays > 0
    ? chipLang === "All"
      ? `SSAI Music • Top: ${taste.topLanguage}`
      : `SSAI Music • ${chipLang} mix`
    : "SSAI Music • Albums, Trending & Mixes";

  const descriptors = buildHomeDescriptors(chipLang);
  const snapshotRows = !forceRefresh ? loadHomeSnapshot(chipLang) : null;
  const snapshotMap = new Map();
  if (Array.isArray(snapshotRows)) {
    snapshotRows.forEach((r) => {
      if (r && r.key) snapshotMap.set(r.key, r);
    });
  }

  const existingSections = new Map();
  if (preserveScroll && dom.homeRows.children.length > 0) {
    dom.homeRows.querySelectorAll("[data-home-row-key]").forEach((el) => {
      existingSections.set(el.dataset.homeRowKey, el);
    });
  }

  if (!preserveScroll || existingSections.size === 0) {
    dom.homeRows.innerHTML = "";
  } else {
    const activeKeys = new Set(descriptors.map((d) => d.key));
    existingSections.forEach((el, k) => {
      if (!activeKeys.has(k)) {
        el.remove();
        existingSections.delete(k);
      }
    });
  }

  const sectionsByKey = new Map();
  descriptors.forEach((desc, idx) => {
    let section = existingSections.get(desc.key);
    if (!section) {
      if (desc.kind === "pick-artists") {
        section = renderPickFavoriteArtistsRow();
        section.dataset.homeRowKey = desc.key;
      } else {
        const placeholderKind =
          desc.kind === "lazy-mood-cards"
            ? "custom"
            : desc.kind === "lazy-artists"
              ? "artists"
              : "songs";
        section = createPlaceholderSection(
          desc.key,
          desc.title,
          desc.onSeeAll,
          placeholderKind,
          desc.subtitleLabel || ""
        );
      }
      section.style.setProperty("--row-stagger", `${Math.min(idx, 7) * 40}ms`);
      section.classList.add("is-entering");
    }

    if (preserveScroll) {
      const currentAtIdx = dom.homeRows.children[idx] || null;
      if (currentAtIdx !== section) {
        dom.homeRows.insertBefore(section, currentAtIdx);
      }
    }

    if (desc.kind === "static-songs") {
      renderRow(desc, { section, token, snapshotStore: snapshotMap, chipLang });
    } else if (snapshotMap.has(desc.key) && section.dataset.hasRenderedContent !== "1") {
      const cached = snapshotMap.get(desc.key);
      if (cached.kind === "songs" && Array.isArray(cached.items) && cached.items.length >= (desc.minItems ?? MIN_HOME_ITEMS)) {
        fillAlbumRowSection(section, cached.items, { chipLang, skipLangFilter: desc.skipLangFilter });
        section.dataset.renderSig = getRowRenderSignature("songs", cached.items);
      } else if (cached.kind === "moods" && desc.recipes) {
        renderMoodCardsRowInto(section, desc.recipes, desc.lang, cached.songsMap || {});
        section.dataset.renderSig = getRowRenderSignature("moods", cached.songsMap || {});
      }
    }

    sectionsByKey.set(desc.key, section);
  });

  if (preserveScroll && dom.mainScroll) {
    dom.mainScroll.scrollTop = savedScroll;
  }

  const lazyDescriptors = descriptors.filter((d) => typeof d.loader === "function");
  const immediateRows = lazyDescriptors.slice(0, 3);
  const deferredRows = lazyDescriptors.slice(3);
  const startedKeys = new Set(immediateRows.map((d) => d.key));

  const triggerNextDeferredRow = () => {
    const nextDesc = deferredRows.find((d) => !startedKeys.has(d.key));
    if (!nextDesc) return;
    startedKeys.add(nextDesc.key);
    const nextSec = sectionsByKey.get(nextDesc.key);
    if (nextSec && nextSec.isConnected) {
      if (state.homeRowObserver) state.homeRowObserver.unobserve(nextSec);
      renderRow(nextDesc, {
        section: nextSec,
        token,
        snapshotStore: snapshotMap,
        chipLang,
        onRemoved: triggerNextDeferredRow,
      });
    }
  };

  const immediatePromises = immediateRows.map((desc) => {
    const sec = sectionsByKey.get(desc.key);
    return sec
      ? renderRow(desc, {
          section: sec,
          token,
          snapshotStore: snapshotMap,
          chipLang,
          onRemoved: triggerNextDeferredRow,
        })
      : Promise.resolve();
  });

  const deferredPromises = [];
  if (deferredRows.length > 0) {
    if (snapshotMap.size >= 3 || typeof IntersectionObserver !== "function") {
      deferredRows.forEach((desc) => {
        if (startedKeys.has(desc.key)) return;
        startedKeys.add(desc.key);
        const sec = sectionsByKey.get(desc.key);
        if (sec) {
          deferredPromises.push(
            renderRow(desc, {
              section: sec,
              token,
              snapshotStore: snapshotMap,
              chipLang,
              onRemoved: triggerNextDeferredRow,
            })
          );
        }
      });
    } else {
      const descByKey = new Map(deferredRows.map((d) => [d.key, d]));
      state.homeRowObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((ioEntry) => {
            if (!ioEntry.isIntersecting) return;
            obs.unobserve(ioEntry.target);
            const key = ioEntry.target.dataset.homeRowKey;
            const d = descByKey.get(key);
            if (d && !startedKeys.has(d.key)) {
              startedKeys.add(d.key);
              renderRow(d, {
                section: ioEntry.target,
                token,
                snapshotStore: snapshotMap,
                chipLang,
                onRemoved: triggerNextDeferredRow,
              });
            }
          });
        },
        { root: dom.mainScroll || null, rootMargin: "260px 0px" }
      );

      deferredRows.forEach((desc) => {
        const sec = sectionsByKey.get(desc.key);
        if (sec && !startedKeys.has(desc.key)) state.homeRowObserver.observe(sec);
      });
    }
  }

  await Promise.allSettled([...immediatePromises, ...deferredPromises]);
  if (token === state.homeRenderToken && dom.homeRows.querySelectorAll(".row-section").length === 0) {
    await renderSeedFallbackRows(chipLang, allowedLangs);
  }
}

function refreshHomeRecommendationsQuietly() {
  renderHomeScreen({ forceRefresh: false, preserveScroll: true });
}

function interleaveSongs(lists) {
  const seenIds = new Set();
  const seenMeta = new Set();
  const output = [];
  const maxLen = Math.max(0, ...lists.map((l) => l.length));

  for (let i = 0; i < maxLen; i += 1) {
    for (const list of lists) {
      const song = list[i];
      if (!song) continue;
      const metaKey = `${normalizeSearchText(cleanTrackForLyrics(song.title, "") || song.title)}::${normalizeSearchText(cleanArtistForLyrics(song.artist) || song.artist)}`;
      if (seenIds.has(song.id) || (metaKey !== "::" && seenMeta.has(metaKey))) continue;
      seenIds.add(song.id);
      if (metaKey !== "::") seenMeta.add(metaKey);
      output.push(song);
    }
  }
  return output;
}

function buildRowSectionHeader(title, onSeeAll, subtitleLabel = "") {
  const head = document.createElement("div");
  head.className = "section-head";
  const h2 = document.createElement("h2");
  h2.textContent = title;

  if (subtitleLabel) {
    const stack = document.createElement("div");
    stack.className = "section-head-stack";
    const badge = document.createElement("span");
    badge.className = "row-source-badge";
    badge.textContent = subtitleLabel;
    stack.append(h2, badge);
    head.appendChild(stack);
  } else {
    head.appendChild(h2);
  }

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
 * Cover priority: iTunes -> Deezer cover_xl -> cover_big -> artwork -> YouTube thumbnail.
 * Lists use 300x300 iTunes / 500x500 Deezer; Now Playing & Album pages use 600x600 iTunes / 1000x1000 Deezer.
 */
function sizeItunesUrl(url, size = 300) {
  const clean = (url || "").trim();
  if (!clean) return "";
  if (size <= 300 && /\/(?:600|100)x(?:600|100)(bb)?/i.test(clean)) {
    return clean.replace(/\/(?:600|100)x(?:600|100)(bb)?/i, "/300x300$1");
  }
  if (size > 300 && /\/(?:300|100)x(?:300|100)(bb)?/i.test(clean)) {
    return clean.replace(/\/(?:300|100)x(?:300|100)(bb)?/i, "/600x600$1");
  }
  return clean;
}

function getSongCoverChain(song, size = 300) {
  if (!song) return [];
  const rawGeneric =
    song.isYouTubeDirect && song.showYtBadge !== false ? "" : song.artwork;
  const preferList = size <= 300;
  const itunesUrl = sizeItunesUrl(song.itunesArtwork || "", size);
  const urls = preferList
    ? [
      itunesUrl,
      song.coverBig,
      song.deezerArtwork,
      sizeItunesUrl(rawGeneric, size),
      song.youtubeThumb,
      sizeItunesUrl(song.artwork, size),
      song.youtubeVideoId
        ? `https://i.ytimg.com/vi/${song.youtubeVideoId}/hqdefault.jpg`
        : "",
    ]
    : [
      itunesUrl,
      song.deezerArtwork,
      song.coverBig,
      sizeItunesUrl(rawGeneric, size),
      song.youtubeThumb,
      sizeItunesUrl(song.artwork, size),
      song.youtubeVideoId
        ? `https://i.ytimg.com/vi/${song.youtubeVideoId}/hqdefault.jpg`
        : "",
    ];
  return [...new Set(urls.map((u) => (u || "").trim()).filter(Boolean))];
}

function getPrimaryCoverUrl(song, size = 600) {
  return getSongCoverChain(song, size)[0] || "";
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
function bindCoverElement(imgEl, wrapEl, song, { size = 300 } = {}) {
  if (!imgEl || !wrapEl) return;
  const token = String((Number(imgEl.dataset.artToken || 0) || 0) + 1);
  imgEl.dataset.artToken = token;

  wrapEl.querySelectorAll(".art-fallback-tile").forEach((el) => el.remove());
  wrapEl.classList.remove("is-art-fallback");
  wrapEl.classList.add("art-loading");

  const sources = getSongCoverChain(song, size);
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
  imgEl.classList.add("lazy-fade-img");
  imgEl.classList.remove("is-loaded");

  imgEl.onload = () => {
    if (imgEl.dataset.artToken !== token) return;
    wrapEl.classList.remove("art-loading", "is-art-fallback");
    imgEl.classList.add("is-loaded");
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
    imgEl.classList.add("is-loaded");
  }
}

function buildSongCardElement(song, list, index) {
  const isYtDirect = Boolean(song.isYouTubeDirect && song.showYtBadge !== false);
  const card = document.createElement("article");
  card.className = `album-card${isYtDirect ? " is-yt-card" : ""}`;
  card.dataset.songId = song.id;
  if (state.currentSong?.id === song.id) {
    card.classList.add("is-playing");
  }

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "album-card-trigger";
  trigger.addEventListener("click", () => playFromList(list, index));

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
  if (isYtDirect || song.dubbed || song.editorsPick || song.trendingOnYouTube) {
    const artistRow = document.createElement("div");
    artistRow.className = "card-artist-row";
    artistRow.appendChild(artistBtn);
    card.append(trigger, artistRow);

    const badges = document.createElement("div");
    badges.className = "card-badges-row";
    if (song.editorsPick) {
      const ep = document.createElement("span");
      ep.className = "editors-pick-badge";
      ep.textContent = "Editor's pick";
      badges.appendChild(ep);
    }
    if (song.dubbed) {
      const db = document.createElement("span");
      db.className = "dubbed-badge";
      db.textContent = "Dubbed";
      badges.appendChild(db);
    }
    if (song.trendingOnYouTube) {
      const ty = document.createElement("span");
      ty.className = "yt-badge";
      ty.textContent = "Trending on YouTube";
      badges.appendChild(ty);
    }
    if (isYtDirect) {
      const ytBadge = document.createElement("span");
      ytBadge.className = "yt-badge";
      ytBadge.textContent = "YouTube";
      badges.appendChild(ytBadge);
    }
    card.append(badges, favBtn);
  } else {
    card.append(trigger, artistBtn, favBtn);
  }
  return card;
}

function fillAlbumRowSection(
  section,
  items,
  { chipLang = state.selectedLanguage, skipLangFilter = false, minItems = MIN_HOME_ITEMS } = {}
) {
  const row = section.querySelector(".horiz-row");
  if (!row) return;
  row.innerHTML = "";

  const rowKey = section.dataset?.homeRowKey || "";
  const isRecentException = rowKey === "recently-played" || skipLangFilter;
  const allowedLangs = getActiveHomeAllowedLanguages(chipLang);
  const sourceItems = isRecentException
    ? items || []
    : filterByLanguages(items || [], allowedLangs);
  const minRequired = rowKey === "recently-played" ? 1 : minItems;

  const displayItems = sourceItems.slice(0, 25);
  if (displayItems.length < minRequired) {
    section.remove();
    return;
  }

  section.hidden = false;
  section.dataset.hasRenderedContent = "1";
  buildHomeItemRowContent(row, displayItems, { chipLang });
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

  const allowedSet = new Set(getActiveHomeAllowedLanguages(state.selectedLanguage));
  const filteredCurated = CURATED_ARTISTS.filter((artist) =>
    isArtistInSelectedLanguages(artist, allowedSet)
  );
  const artistsToShow = filteredCurated.length > 0 ? filteredCurated : CURATED_ARTISTS;

  const pickCards = [];
  artistsToShow.forEach((artist) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "round-artist-card";
    const picked = state.pickedArtists.includes(artist);
    btn.classList.toggle("is-picked", picked);

    const avatar = document.createElement("div");
    avatar.className = "round-avatar";
    avatar.textContent = getInitials(artist);

    const cached = getCachedArtistMeta(artist);
    if (cached && isValidArtistPhotoUrl(cached.photo)) {
      const img = document.createElement("img");
      attachLazyFadeImg(img, cached.photo, { alt: artist });
      avatar.appendChild(img);
    } else {
      pickCards.push({ el: btn, entry: { name: artist, language: guessArtistLanguage(artist) } });
    }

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
      refreshHomeRecommendationsQuietly();
    });

    row.appendChild(btn);
  });

  section.append(head, row);
  dom.homeRows.appendChild(section);
  // Hydrate missing artist photos quietly without blocking initial render
  pickCards.forEach(({ el, entry }) => {
    hydrateDirectoryArtistCard(el, entry, { hideIfNoSongs: false });
  });
  return section;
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

  const allowedLangs = getActiveHomeAllowedLanguages(chipLang);
  const allowedSet = new Set(allowedLangs);
  const langPool =
    chipLang && chipLang !== "All"
      ? SEED_ARTISTS_BY_LANG[chipLang] || []
      : [...topArtists, ...state.pickedArtists, ...CURATED_ARTISTS].filter((a) =>
          isArtistInSelectedLanguages(a, allowedSet)
        );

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
        attachLazyFadeImg(img, artUrl, { alt: artist });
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
  return getMemoryOrStorageCache(`${LOOKUP_CACHE_PREFIX}${cacheKey}`, LOOKUP_CACHE_TTL_MS, false);
}

function setCachedLookup(cacheKey, data) {
  setMemoryAndStorageCache(`${LOOKUP_CACHE_PREFIX}${cacheKey}`, data);
}

async function lookupItunesCached(paramsObj) {
  const params = new URLSearchParams(paramsObj);
  const cacheKey = `it_lookup:${params.toString()}`;
  const cached = getCachedLookup(cacheKey);
  if (cached) return cached;

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new Error("You are offline. Connect to load catalog details.");
  }

  return enqueuePooledRequest(async () => {
    const res = await fetchWithTimeout(`${ITUNES_LOOKUP_URL}?${params.toString()}`, {
      timeoutMs: SEARCH_TIMEOUT_MS,
    });
    if (res.status === 403 || res.status === 429) return [];
    if (!res.ok) {
      throw new Error(`iTunes lookup returned status ${res.status}`);
    }
    const json = await res.json().catch(() => ({ results: [] }));
    const results = Array.isArray(json.results) ? json.results : [];
    setCachedLookup(cacheKey, results);
    return results;
  }).catch((err) => {
    if (err?.isTimeout) return [];
    throw err;
  });
}

async function searchItunesEntityCached(
  term,
  country,
  entity,
  limit = 15,
  signal = null,
  { priority = "background" } = {}
) {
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

  const fullUrl = `${ITUNES_API_URL}?${params.toString()}`;
  return enqueuePooledRequest(
    async () => {
      let res = await fetchWithTimeout(fullUrl, {
        signal,
        timeoutMs: SEARCH_TIMEOUT_MS,
      });
      if (res.status === 403 || res.status === 429) {
        await delayWithSignal(1500, signal);
        res = await fetchWithTimeout(fullUrl, {
          signal,
          timeoutMs: SEARCH_TIMEOUT_MS,
        });
      }
      if (!res.ok) return [];
      const json = await res.json().catch(() => ({ results: [] }));
      const results = Array.isArray(json.results) ? json.results : [];
      setCachedLookup(cacheKey, results);
      return results;
    },
    { priority, dedupeKey: fullUrl }
  ).catch(() => []);
}

async function deezerJsonpCached(pathAndQuery, { priority = "background" } = {}) {
  const cacheKey = `dz:${pathAndQuery}`;
  const cached = getCachedLookup(cacheKey);
  if (cached) return cached;

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new Error("Offline");
  }

  const fullUrl = `${DEEZER_BASE_URL}${pathAndQuery}`;
  return enqueuePooledRequest(
    async () => {
      const data = await jsonp(fullUrl, DEEZER_TIMEOUT_MS);
      if (data && data.error) {
        throw new Error(data.error.message || "Deezer lookup error");
      }
      setCachedLookup(cacheKey, data);
      return data;
    },
    { priority, dedupeKey: fullUrl }
  );
}

function mapItunesRawTrack(item, defaultLang = "") {
  const artSmall = item.artworkUrl100 || "";
  const artwork = artSmall ? artSmall.replace("100x100", "600x600") : "";
  const genreLower = (item.primaryGenreName || "").trim().toLowerCase();
  const mappedLang =
    mapGenreToLanguage(item.primaryGenreName, "IN") ||
    (ENGLISH_GENRES.has(genreLower) ? "English" : "");
  return {
    id: String(item.trackId),
    artistId: item.artistId ? String(item.artistId) : "",
    collectionId: item.collectionId ? String(item.collectionId) : "",
    discNumber: Number(item.discNumber) || 1,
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
    trackViewUrl: item.trackViewUrl || "",
    durationMs: Number(item.trackTimeMillis) || 0,
    language: mappedLang || (ALLOWED_LANGUAGES.has(defaultLang) ? defaultLang : ""),
    source: "itunes",
  };
}

function mapDeezerRawTrack(track, fallbackAlbum = null, defaultLang = "") {
  const coverXl = track.album?.cover_xl || fallbackAlbum?.deezerArtwork || "";
  const coverBig = track.album?.cover_big || fallbackAlbum?.coverBig || "";
  const itunesArt = fallbackAlbum?.itunesArtwork || "";
  const artwork = itunesArt || coverXl || coverBig || fallbackAlbum?.artwork || "";
  const safeLang = ALLOWED_LANGUAGES.has(defaultLang)
    ? defaultLang
    : ALLOWED_LANGUAGES.has(fallbackAlbum?.language)
      ? fallbackAlbum.language
      : "";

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
    language: safeLang,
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
  renderSidebarArtists();
  refreshHomeRecommendationsQuietly();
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

  if (!isValidArtistPhotoUrl(imageUrl)) {
    showInitialFallback();
    return;
  }

  dom.artistHeroImg.hidden = false;
  dom.artistHeroImg.classList.add("lazy-fade-img");
  dom.artistHeroImg.classList.remove("is-loaded");
  dom.artistHeroImg.alt = artistName;
  dom.artistHeroImg.onerror = showInitialFallback;
  dom.artistHeroImg.onload = () => {
    dom.artistHeroImg.classList.add("is-loaded");
    dom.artistHeroMedia.querySelectorAll(".artist-initial-fallback").forEach((el) => el.remove());
  };
  dom.artistHeroImg.src = imageUrl;
  if (dom.artistHeroImg.complete && dom.artistHeroImg.naturalWidth > 0) {
    dom.artistHeroImg.classList.add("is-loaded");
    dom.artistHeroMedia.querySelectorAll(".artist-initial-fallback").forEach((el) => el.remove());
  }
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

    const rawPhoto = rel.image || rel.picture_xl || rel.picture_big || rel.picture_medium || "";
    const photo = isValidArtistPhotoUrl(rawPhoto) ? rawPhoto : "";
    if (photo) {
      const img = document.createElement("img");
      attachLazyFadeImg(img, photo, { alt: rel.name });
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
      dzList.find((a) => normalizeSearchText(a.name) === normTarget) ||
      dzList.find((a) => isMatchingArtistName(artistName, a.name)) ||
      null;

    if (!deezerArtistId && dzMatch?.id) {
      deezerArtistId = String(dzMatch.id);
    }
    const rawHeroPhoto =
      dzMatch?.picture_xl || dzMatch?.picture_big || dzMatch?.picture_medium || initialImage || "";
    const heroPhoto = isValidArtistPhotoUrl(rawHeroPhoto) ? rawHeroPhoto : "";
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
    const [itSongsRes, itAlbumsResIn, itAlbumsResFallback, dzTopRes, dzAlbumsRes, dzRelatedRes] = await Promise.all([
      artistId ? lookupItunesCached({ id: artistId, entity: "song", country, limit: 25 }).catch(() => []) : Promise.resolve([]),
      artistId ? lookupItunesCached({ id: artistId, entity: "album", country, limit: 50 }).catch(() => []) : Promise.resolve([]),
      artistId && country !== "US" ? lookupItunesCached({ id: artistId, entity: "album", limit: 50 }).catch(() => []) : Promise.resolve([]),
      deezerArtistId ? deezerJsonpCached(`/artist/${deezerArtistId}/top?limit=10`).catch(() => null) : Promise.resolve(null),
      deezerArtistId ? deezerJsonpCached(`/artist/${deezerArtistId}/albums?limit=50`).catch(() => null) : Promise.resolve(null),
      deezerArtistId ? deezerJsonpCached(`/artist/${deezerArtistId}/related`).catch(() => null) : Promise.resolve(null),
    ]);
    const itAlbumsRes = itAlbumsResIn.filter((r) => r.wrapperType === "collection").length > 0
      ? itAlbumsResIn
      : itAlbumsResFallback;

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

function getCachedAlbumTracklist(cacheKey) {
  return getMemoryOrStorageCache(`${ALBUM_CACHE_PREFIX}${cacheKey}`, ALBUM_CACHE_TTL_MS, false);
}

function setCachedAlbumTracklist(cacheKey, data) {
  setMemoryAndStorageCache(`${ALBUM_CACHE_PREFIX}${cacheKey}`, data);
}

async function lookupItunesAlbumFull(collectionId) {
  const attempts = [
    { id: collectionId, entity: "song", country: "IN", limit: "200" },
    { id: collectionId, entity: "song", country: "US", limit: "200" },
    { id: collectionId, entity: "song", limit: "200" },
  ];

  let bestResults = [];
  for (const paramsObj of attempts) {
    const res = await lookupItunesCached(paramsObj).catch(() => []);
    const trackCount = res.filter((r) => r.wrapperType === "track" && r.trackId).length;
    if (trackCount > bestResults.filter((r) => r.wrapperType === "track" && r.trackId).length) {
      bestResults = res;
    }
    if (trackCount >= 2) {
      return res;
    }
  }
  return bestResults;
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
  bindCoverElement(dom.albumCoverImg, dom.albumCoverWrap, baseAlbum, { size: 600 });
  updateAlbumSaveButton();

  const cacheKey = collectionId
    ? `col:${collectionId}`
    : deezerAlbumId
      ? `dz:${deezerAlbumId}`
      : `q:${normalizeSearchText(`${albumTitle}::${artistName}`)}`;

  const cachedAlbum = getCachedAlbumTracklist(cacheKey);
  if (cachedAlbum && Array.isArray(cachedAlbum.tracks) && cachedAlbum.tracks.length > 0) {
    const resolvedMeta = { ...baseAlbum, ...cachedAlbum.meta };
    const tracks = cachedAlbum.tracks;
    resolvedMeta.trackCount = tracks.length;
    state.albumPageState.album = resolvedMeta;
    state.albumPageState.tracks = tracks;
    dom.albumPageTitle.textContent = resolvedMeta.title;
    dom.albumArtistBtn.textContent = resolvedMeta.artist;
    const metaParts = [resolvedMeta.year, `${tracks.length} songs`].filter(Boolean);
    dom.albumPageMeta.textContent = metaParts.join(" • ");
    bindCoverElement(dom.albumCoverImg, dom.albumCoverWrap, resolvedMeta, { size: 600 });
    updateAlbumSaveButton();
    renderAlbumTrackList(dom.albumTracksList, tracks);
    return;
  }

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
    const langGuess = guessArtistLanguage(resolvedMeta.artist);

    if (collectionId) {
      const results = await lookupItunesAlbumFull(collectionId);
      if (token !== state.albumPageState.token) return;

      if (results.length > 0) {
        const albumHeader =
          results.find((r) => r.wrapperType === "collection") ||
          (results[0]?.wrapperType !== "track" ? results[0] : null);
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

        // Keep only tracks belonging to this exact album (matching collectionId or album title)
        const targetAlbNorm = normalizeSearchText(resolvedMeta.title || baseAlbum.title);
        tracks = results
          .filter((r) => {
            if (r.wrapperType !== "track" || !r.trackId) return false;
            if (collectionId && r.collectionId && String(r.collectionId) !== String(collectionId)) {
              return false;
            }
            if (!collectionId && targetAlbNorm && r.collectionName) {
              return normalizeSearchText(r.collectionName) === targetAlbNorm;
            }
            return true;
          })
          .sort(
            (a, b) =>
              (Number(a.discNumber) || 1) - (Number(b.discNumber) || 1) ||
              (Number(a.trackNumber) || 0) - (Number(b.trackNumber) || 0)
          )
          .map((r) => mapItunesRawTrack(r, langGuess));
      }
    }

    // If iTunes returned fewer than 2 tracks, search Deezer /search/album and fetch /album/<id>/tracks?limit=100
    if (tracks.length < 2) {
      if (!deezerAlbumId) {
        const dzQuery = `${resolvedMeta.title} ${resolvedMeta.artist}`.trim();
        const dzAlbSearch = await deezerJsonpCached(
          `/search/album?q=${encodeURIComponent(dzQuery)}&limit=5`
        ).catch(() => null);
        if (token !== state.albumPageState.token) return;
        const firstDz = Array.isArray(dzAlbSearch?.data) ? dzAlbSearch.data[0] : null;
        if (firstDz?.id) {
          deezerAlbumId = String(firstDz.id);
        }
      }

      if (deezerAlbumId) {
        const [dzAlbumObj, dzTracksRes] = await Promise.all([
          deezerJsonpCached(`/album/${deezerAlbumId}`).catch(() => null),
          deezerJsonpCached(`/album/${deezerAlbumId}/tracks?limit=100`).catch(() => null),
        ]);
        if (token !== state.albumPageState.token) return;

        if (dzAlbumObj) {
          const coverXl = dzAlbumObj.cover_xl || "";
          const coverBig = dzAlbumObj.cover_big || "";
          resolvedMeta = {
            ...resolvedMeta,
            deezerAlbumId,
            title: resolvedMeta.title || dzAlbumObj.title,
            artist: resolvedMeta.artist || dzAlbumObj.artist?.name,
            deezerArtwork: coverXl || resolvedMeta.deezerArtwork,
            coverBig: coverBig || resolvedMeta.coverBig,
            artwork: resolvedMeta.itunesArtwork || coverXl || coverBig || resolvedMeta.artwork,
            year: resolvedMeta.year || (dzAlbumObj.release_date ? String(dzAlbumObj.release_date).slice(0, 4) : ""),
            trackCount: Number(dzAlbumObj.nb_tracks) || resolvedMeta.trackCount,
          };
        }

        const rawDzTracks = Array.isArray(dzTracksRes?.data)
          ? dzTracksRes.data
          : Array.isArray(dzAlbumObj?.tracks?.data)
            ? dzAlbumObj.tracks.data
            : [];
        const dzTracks = rawDzTracks.map((t) => mapDeezerRawTrack(t, resolvedMeta, langGuess));
        if (dzTracks.length > tracks.length) {
          tracks = dzTracks;
        }
      }
    }

    resolvedMeta.trackCount = tracks.length || resolvedMeta.trackCount;
    state.albumPageState.album = resolvedMeta;
    state.albumPageState.tracks = tracks;

    if (tracks.length > 0) {
      setCachedAlbumTracklist(cacheKey, { meta: resolvedMeta, tracks });
    }

    dom.albumPageTitle.textContent = resolvedMeta.title;
    dom.albumArtistBtn.textContent = resolvedMeta.artist;
    const metaParts = [
      resolvedMeta.year,
      tracks.length > 0 ? `${tracks.length} songs` : "",
    ].filter(Boolean);
    dom.albumPageMeta.textContent = metaParts.join(" • ") || "Album";
    bindCoverElement(dom.albumCoverImg, dom.albumCoverWrap, resolvedMeta, { size: 600 });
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

function renderAlbumTrackList(container, tracks, { sequentialNumbers = false } = {}) {
  container.innerHTML = "";
  const fragment = document.createDocumentFragment();

  tracks.forEach((song, index) => {
    const isYtDirect = Boolean(song.isYouTubeDirect && song.showYtBadge !== false);
    const row = document.createElement("article");
    row.className = `track-row${isYtDirect ? " has-art is-yt-row" : ""}`;
    row.dataset.songId = song.id;
    if (state.currentSong?.id === song.id) {
      row.classList.add("is-playing");
    }

    let leadingEl;
    if (isYtDirect) {
      const artWrap = document.createElement("span");
      artWrap.className = "track-row-art-wrap";
      artWrap.addEventListener("click", () => playFromList(tracks, index));
      const img = document.createElement("img");
      img.className = "track-row-art";
      artWrap.appendChild(img);
      bindCoverElement(img, artWrap, song);
      leadingEl = artWrap;
    } else {
      const numEl = document.createElement("span");
      numEl.className = "album-track-num";
      numEl.textContent = String(sequentialNumbers ? index + 1 : song.trackNumber || index + 1);
      leadingEl = numEl;
    }

    const meta = document.createElement("div");
    meta.className = "track-row-meta";

    const titleBtn = document.createElement("button");
    titleBtn.type = "button";
    titleBtn.className = "track-row-title-btn";
    titleBtn.textContent = song.title;
    titleBtn.addEventListener("click", () => playFromList(tracks, index));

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
    meta.append(titleBtn, sub);

    const endWrap = document.createElement("div");
    endWrap.className = "track-row-end";
    if (isYtDirect) {
      const badge = document.createElement("span");
      badge.className = "yt-badge";
      badge.textContent = "YouTube";
      endWrap.appendChild(badge);
    }
    endWrap.appendChild(createEqualizerElement());

    const durEl = document.createElement("span");
    durEl.className = "album-track-duration";
    durEl.textContent = song.durationMs > 0 ? formatTime(song.durationMs / 1000) : "";
    endWrap.appendChild(durEl);

    row.addEventListener("click", (event) => {
      if (event.target.closest("button")) return;
      playFromList(tracks, index);
    });

    const favBtn = createCardFavButton(song, "list-fav-btn");
    row.append(leadingEl, meta, endWrap, favBtn);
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
      if (cat.id === "dj" || cat.id === "folk" || cat.id === "mass") {
        openMoodPlaylistPage(cat.id, getFallbackPreferredLanguage());
      } else {
        openCategorySheet(cat.id, "All", { showLangBar: true });
      }
    });
    fragment.appendChild(btn);
  });

  dom.categoryTiles.appendChild(fragment);
}

function resetSearchToCategories() {
  clearTimeout(state.searchDebounceTimer);
  clearTimeout(state.searchSkeletonTimer);
  if (state.searchAbortController) {
    state.searchAbortController.abort();
    state.searchAbortController = null;
  }
  state.searchToken += 1;
  state.searchQuery = "";
  state.searchSongs = [];
  state.searchAlbums = [];
  state.searchArtists = [];
  state.searchYtSongs = [];
  state.searchOffset = 0;
  state.searchExactMode = false;
  state.pendingSearchSongs = null;

  hideSearchSuggestions();
  dom.searchCategoriesWrap.hidden = false;
  dom.searchResultsWrap.hidden = true;
  dom.searchCorrectionBar.hidden = true;
  dom.searchFindingMore.hidden = true;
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
  if (categoryId === "recent") {
    const token = ++state.categoryState.token;
    const recentAll = getRecentlyPlayedDisplaySongs(50);
    state.categoryState.category = { id: "recent", title: "Recently played", sub: "Fully listened songs" };
    state.categoryState.language = "All";
    state.categoryState.songs = recentAll;
    state.categoryState.offset = 0;
    state.categoryState.showLangBar = false;

    if (!fromRestore) {
      const top = state.screenStack[state.screenStack.length - 1];
      if (top && top.type === "category") {
        top.params = { categoryId: "recent", language: "All", showLangBar: false };
        syncOverlayVisibility();
      } else {
        pushScreenToStack({
          type: "category",
          params: { categoryId: "recent", language: "All", showLangBar: false },
        });
      }
    } else {
      syncOverlayVisibility();
    }

    dom.categorySheetTitle.textContent = "Recently played";
    dom.categorySheetSub.textContent = `${recentAll.length} song${recentAll.length === 1 ? "" : "s"} • All languages`;
    dom.categoryLangBar.hidden = true;
    dom.categoryLoadMoreWrap.hidden = true;
    dom.categoryEmpty.hidden = recentAll.length > 0;
    if (token === state.categoryState.token) {
      renderTrackList(dom.categorySongsList, recentAll);
    }
    return;
  }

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

    dom.categorySongsList.classList.toggle("desktop-seeall-grid", isDesktopViewport());
    if (isDesktopViewport()) {
      dom.categorySongsList.innerHTML = "";
      const frag = document.createDocumentFragment();
      merged.forEach((song, idx) => frag.appendChild(buildSongCardElement(song, merged, idx)));
      dom.categorySongsList.appendChild(frag);
    } else {
      renderTrackList(dom.categorySongsList, merged);
    }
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

function cleanSearchPiece(text) {
  let s = String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  while (/([\p{L}\p{N}])\.([\p{L}\p{N}])/u.test(s)) {
    s = s.replace(/([\p{L}\p{N}])\.([\p{L}\p{N}])/gu, "$1$2");
  }
  return s
    .replace(/["'“”‘’`«»()[\]{}:.\-–—_/\\|,!?]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function parseSearchQuery(rawQuery) {
  const original = String(rawQuery || "").trim();
  const fromMatch = original.match(/[\(\[]\s*from\b\s*(.+?)\s*[\)\]]/i);
  const rawMovie = fromMatch ? fromMatch[1] : "";
  const rawTitle = fromMatch
    ? original.replace(fromMatch[0], " ").replace(/\s+/g, " ").trim()
    : original;

  const title = cleanSearchPiece(rawTitle);
  const movie = cleanSearchPiece(rawMovie);
  const cleanedFull = cleanSearchPiece(`${rawTitle} ${rawMovie}`) || cleanSearchPiece(original);

  return {
    original,
    title: title || cleanedFull,
    movie,
    cleanedFull,
  };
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

function swapSearchConsonants(norm) {
  const base = String(norm || "").toLowerCase();
  const toSimple = base
    .replace(/th/g, "t")
    .replace(/w/g, "v")
    .replace(/c(?!h)/g, "k")
    .replace(/z/g, "j");
  if (toSimple !== base) {
    return toSimple;
  }
  return base
    .replace(/t(?!h)/g, "th")
    .replace(/v/g, "w")
    .replace(/k/g, "c")
    .replace(/j/g, "z");
}

function buildQueryVariants(rawQuery, exactMode = false) {
  const parsed = parseSearchQuery(rawQuery);
  if (!parsed.cleanedFull && !parsed.original) return [];
  if (exactMode) return [parsed.original];

  const variants = [];
  const addVariant = (v) => {
    const clean = String(v || "").replace(/\s+/g, " ").trim();
    if (clean && !variants.includes(clean)) {
      variants.push(clean);
    }
  };

  // a) cleaned title + movie
  if (parsed.title && parsed.movie) {
    addVariant(`${parsed.title} ${parsed.movie}`);
  }
  // b) cleaned title only
  if (parsed.title) {
    addVariant(parsed.title);
  }
  // c) movie only
  if (parsed.movie) {
    addVariant(parsed.movie);
  }

  const titleWords = parsed.title.split(" ").filter(Boolean);
  // d) first two words of the title
  if (titleWords.length >= 2) {
    addVariant(titleWords.slice(0, 2).join(" "));
  }
  // e) longest word
  if (titleWords.length >= 2) {
    const longest = titleWords.reduce((a, b) => (b.length > a.length ? b : a), "");
    if (longest.length >= 3) {
      addVariant(longest);
    }
  }

  // f) vowel-collapsed and th/t, v/w, k/c, z/j swaps of the title
  if (parsed.title) {
    addVariant(collapseSearchVowels(parsed.title));
    addVariant(swapSearchConsonants(parsed.title));
  }

  // g) the original text
  if (parsed.original) {
    addVariant(parsed.original);
  }

  return variants;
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
  const parsed = parseSearchQuery(rawQuery);
  const normQ = parsed.cleanedFull || normalizeSearchText(rawQuery);
  const titleTarget = parsed.title || normQ;
  const movieTarget = parsed.movie || "";
  if (!normQ && !titleTarget) return [];

  const titleForms = [...new Set([
    titleTarget,
    collapseSearchVowels(titleTarget),
    swapSearchConsonants(titleTarget),
    swapIndianSpelling(titleTarget),
  ].filter(Boolean))];
  const movieForms = movieTarget
    ? [...new Set([movieTarget, collapseSearchVowels(movieTarget), swapSearchConsonants(movieTarget)].filter(Boolean))]
    : [];
  const fullForms = [...new Set([normQ, ...titleForms, ...movieForms].filter(Boolean))];

  const queryTokens = normQ.split(" ").filter((w) => w.length >= 2);
  const threshold = exactMode ? 0.16 : 0.22;

  const scored = [];

  for (const song of songs) {
    const cleanTitleRaw = cleanTrackForLyrics(song.title, "") || song.title;
    const cleanTitlePiece = cleanSearchPiece(cleanTitleRaw);
    const fullTitlePiece = cleanSearchPiece(song.title);

    const rawTitleScore = scoreFieldSimilarity(titleTarget, titleForms, song.title);
    const cleanTitleScore = scoreFieldSimilarity(titleTarget, titleForms, cleanTitleRaw);
    const fullQueryTitleScore =
      normQ !== titleTarget
        ? Math.max(
            scoreFieldSimilarity(normQ, fullForms, song.title),
            scoreFieldSimilarity(normQ, fullForms, cleanTitleRaw)
          )
        : 0;
    const titleScore = Math.max(rawTitleScore, cleanTitleScore, fullQueryTitleScore);

    const artistScore = scoreFieldSimilarity(titleTarget, fullForms, song.artist) * 0.9;
    const albumScoreDirect = scoreFieldSimilarity(normQ, fullForms, song.album) * 0.8;
    const movieAlbumScore = movieTarget
      ? scoreFieldSimilarity(movieTarget, movieForms, song.album)
      : 0;
    const albumScore = Math.max(albumScoreDirect, movieAlbumScore * 0.92);
    const combinedScore =
      scoreFieldSimilarity(normQ, fullForms, `${cleanTitleRaw} ${song.artist} ${song.album}`) * 0.95;

    let total = Math.max(titleScore, artistScore, albumScore, combinedScore);

    if (movieTarget && movieAlbumScore >= 0.45) {
      total += movieAlbumScore * 0.45;
    }

    // Strict tier priority:
    // Tier 3: exact title match
    // Tier 2: title starts with the query
    // Tier 1: fuzzy / artist / album match
    const isExactTitle =
      Boolean(titleTarget) &&
      (cleanTitlePiece === titleTarget ||
        fullTitlePiece === titleTarget ||
        cleanTitlePiece === normQ ||
        fullTitlePiece === normQ);
    const isStartsWithTitle =
      !isExactTitle &&
      Boolean(titleTarget) &&
      (cleanTitlePiece.startsWith(titleTarget) ||
        fullTitlePiece.startsWith(titleTarget) ||
        cleanTitlePiece.startsWith(normQ) ||
        fullTitlePiece.startsWith(normQ));
    const matchTier = isExactTitle ? 3 : isStartsWithTitle ? 2 : 1;

    if (isStartsWithTitle) {
      total += 0.25;
    } else if (isExactTitle) {
      total += 0.5;
    }

    // Token coverage bonus across combined metadata
    if (queryTokens.length > 0) {
      const metaNorm = normalizeSearchText(`${cleanTitleRaw} ${song.artist} ${song.album}`);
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
      const exactSub = titleTarget || normQ;
      const hay = cleanSearchPiece(`${song.title} ${song.artist} ${song.album}`);
      if (!hay.includes(exactSub) && total < 0.45) {
        continue;
      }
    }

    if (matchTier > 1 || total >= threshold) {
      scored.push({
        song,
        tier: matchTier,
        score: total,
        matchedField:
          artistScore > titleScore && artistScore >= albumScore
            ? song.artist
            : cleanTitleRaw,
      });
    }
  }

  scored.sort((a, b) => b.tier - a.tier || b.score - a.score);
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
      trackViewUrl: winner.trackViewUrl || existing.trackViewUrl || track.trackViewUrl || "",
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

    if (isValidArtistPhotoUrl(artist.image)) {
      const img = document.createElement("img");
      attachLazyFadeImg(img, artist.image, { alt: artist.name });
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

function hideSearchSuggestions() {
  [dom.searchSuggestions, dom.desktopSearchSuggestions].forEach((box) => {
    if (!box) return;
    box.hidden = true;
    box.innerHTML = "";
  });
}

function getLocalSearchSuggestions(rawQuery, maxItems = 5) {
  const normQ = normalizeSearchText(rawQuery);
  if (normQ.length < 2) return [];

  const pool = [...state.favorites, ...state.history];

  // Pull cached songs from memory cache first
  for (const [, entry] of memoryCatalogCache.entries()) {
    const items = entry?.data?.songs || entry?.data;
    if (Array.isArray(items)) {
      for (const item of items) {
        if (item && item.title && item.artist) pool.push(item);
      }
    }
  }

  // Pull cached iTunes/Deezer entries from localStorage (no network)
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (!k || (!k.startsWith(ITUNES_CACHE_PREFIX) && !k.startsWith(DEEZER_CACHE_PREFIX))) {
        continue;
      }
      const parsed = JSON.parse(localStorage.getItem(k) || "null");
      const items = parsed?.items;
      if (Array.isArray(items)) {
        for (const item of items) {
          if (item && item.title && item.artist) pool.push(item);
        }
      }
      if (pool.length > 400) break;
    }
  } catch {
    // Ignore storage read errors
  }

  const seen = new Set();
  const scored = [];

  for (const item of pool) {
    const normTitle = normalizeSearchText(item.title);
    const normArtist = normalizeSearchText(item.artist);
    const key = `${normTitle}::${normArtist}`;
    if (!normTitle || seen.has(key)) continue;

    let matchScore = 0;
    if (normTitle.startsWith(normQ)) matchScore = 3;
    else if (normArtist.startsWith(normQ)) matchScore = 2.5;
    else if (normTitle.includes(normQ)) matchScore = 2;
    else if (normArtist.includes(normQ)) matchScore = 1.5;

    if (matchScore > 0) {
      seen.add(key);
      scored.push({ item, matchScore });
    }
  }

  scored.sort((a, b) => b.matchScore - a.matchScore);
  return scored.slice(0, maxItems).map((entry) => entry.item);
}

function normalizeSearchDedupKey(rawVal, exactMode = false) {
  const cleaned = cleanSearchPiece(rawVal) || String(rawVal || "").trim().toLowerCase();
  return `${exactMode ? "exact" : "fuzzy"}::${cleaned}`;
}

function submitSearchQuery(rawVal, { force = false } = {}) {
  clearTimeout(state.searchDebounceTimer);
  hideSearchSuggestions();
  const q = String(rawVal || "").trim();
  if (dom.searchInput && dom.searchInput.value !== rawVal) dom.searchInput.value = rawVal;
  if (dom.desktopSearchInput && dom.desktopSearchInput.value !== rawVal) {
    dom.desktopSearchInput.value = rawVal;
  }
  if (dom.clearSearchBtn) dom.clearSearchBtn.hidden = !rawVal;
  if (dom.desktopClearSearchBtn) dom.desktopClearSearchBtn.hidden = !rawVal;
  if (!q) {
    state.lastSubmittedSearchKey = "";
    resetSearchToCategories();
    return;
  }
  if (state.activeNav !== "search" || state.screenStack.length > 0) {
    switchNav("search");
  }
  const dedupKey = normalizeSearchDedupKey(q, false);
  if (
    !force &&
    state.lastSubmittedSearchKey === dedupKey &&
    (state.searchInFlight || (!state.searchHadError && state.searchSongs.length > 0))
  ) {
    debugLogSearch("DEDUPED_SUBMIT", q);
    return;
  }
  state.lastSubmittedSearchKey = dedupKey;
  state.searchQuery = q;
  state.searchExactMode = false;
  runSearch(q, { forceRefresh: force });
}

function handleSearchInputChange(val, inputEl, clearBtn, suggestionsEl) {
  const trimmed = String(val || "").trim();
  if (dom.searchInput && dom.searchInput !== inputEl) dom.searchInput.value = val;
  if (dom.desktopSearchInput && dom.desktopSearchInput !== inputEl) {
    dom.desktopSearchInput.value = val;
  }
  if (dom.clearSearchBtn) dom.clearSearchBtn.hidden = val.length === 0;
  if (dom.desktopClearSearchBtn) dom.desktopClearSearchBtn.hidden = val.length === 0;
  clearTimeout(state.searchDebounceTimer);

  if (trimmed.length === 0) {
    state.lastSubmittedSearchKey = "";
    hideSearchSuggestions();
    resetSearchToCategories();
    return;
  }

  if (trimmed.length >= 2) {
    renderSearchSuggestionsInto(trimmed, suggestionsEl, inputEl, clearBtn);
  } else {
    hideSearchSuggestions();
  }

  state.searchDebounceTimer = setTimeout(() => {
    const dedupKey = normalizeSearchDedupKey(trimmed, false);
    if (
      state.lastSubmittedSearchKey === dedupKey &&
      (state.searchInFlight || (state.activeNav === "search" && !state.searchHadError && state.searchSongs.length > 0))
    ) {
      debugLogSearch("DEDUPED_DEBOUNCE", trimmed);
      return;
    }
    if (state.activeNav !== "search" || state.screenStack.length > 0) {
      switchNav("search");
    }
    state.lastSubmittedSearchKey = dedupKey;
    state.searchQuery = trimmed;
    state.searchExactMode = false;
    runSearch(trimmed);
  }, 300);
}

function renderSearchSuggestionsInto(rawQuery, container = dom.searchSuggestions, inputEl = dom.searchInput, clearBtn = dom.clearSearchBtn) {
  if (!container) return;
  const matches = getLocalSearchSuggestions(rawQuery, 5);
  if (matches.length === 0) {
    container.hidden = true;
    container.innerHTML = "";
    return;
  }

  container.innerHTML = "";
  const fragment = document.createDocumentFragment();

  matches.forEach((song, sugIndex) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "suggestion-item";
    btn.role = "option";
    btn.style.setProperty("--sug-i", String(sugIndex));

    const thumbUrl = getPrimaryCoverUrl(song, 300);
    if (thumbUrl) {
      const img = document.createElement("img");
      img.className = "suggestion-thumb";
      attachLazyFadeImg(img, thumbUrl, { alt: "" });
      btn.appendChild(img);
    }

    const meta = document.createElement("span");
    meta.className = "suggestion-meta";

    const title = document.createElement("span");
    title.className = "suggestion-title";
    appendHighlightedMatch(title, song.title, rawQuery);

    const sub = document.createElement("span");
    sub.className = "suggestion-sub";
    appendHighlightedMatch(sub, song.artist, rawQuery);

    meta.append(title, sub);
    btn.appendChild(meta);

    btn.addEventListener("click", () => {
      if (clearBtn) clearBtn.hidden = false;
      submitSearchQuery(song.title);
    });

    fragment.appendChild(btn);
  });

  container.appendChild(fragment);
  container.hidden = false;
}

function applySearchSongsToList(rankedSongs) {
  if (state.isPressingSearch) {
    state.pendingSearchSongs = rankedSongs;
    return;
  }
  state.searchSongs = rankedSongs;
  renderTrackList(dom.searchList, rankedSongs);
}

function updateSearchCorrectionUI(query, rankedEntries, exactMode) {
  const normTyped = normalizeSearchText(query);
  if (!exactMode && rankedEntries.length > 0) {
    const topEntry = rankedEntries[0];
    const bestLabel = topEntry.matchedField;
    const bestNorm = normalizeSearchText(bestLabel);
    if (bestNorm && bestNorm !== normTyped && !bestNorm.includes(normTyped)) {
      dom.searchCorrectionBar.hidden = false;
      dom.searchCorrectionText.textContent = `Showing results for ${bestLabel}`;
      dom.searchExactBtn.textContent = `Search exactly: ${query}`;
      return;
    }
  }
  dom.searchCorrectionBar.hidden = true;
}

async function runSearch(
  query,
  { offset = 0, append = false, exactMode = false, forceRefresh = false } = {}
) {
  clearTimeout(state.searchSkeletonTimer);
  if (!append && state.searchAbortController) {
    state.searchAbortController.abort();
  }

  const controller = new AbortController();
  state.searchAbortController = controller;
  const signal = controller.signal;
  const token = append ? state.searchToken : ++state.searchToken;
  const parsedQuery = parseSearchQuery(query);
  const normQuery = parsedQuery.cleanedFull || normalizeSearchText(query);
  const searchCacheKey = `${SEARCH_CACHE_PREFIX}${exactMode ? "exact" : "fuzzy"}:${offset}:${normQuery}`;

  if (!append) {
    state.searchQuery = String(query || "").trim();
    setSearchLoadingState(true);
    state.searchOffset = 0;
    state.pendingSearchSongs = null;
    state.searchYtSongs = [];
    state.searchHadError = false;
  }
  state.searchInFlight = true;
  state.lastSubmittedSearchKey = normalizeSearchDedupKey(query, exactMode);

  dom.searchCategoriesWrap.hidden = true;
  dom.searchResultsWrap.hidden = false;
  dom.searchHeading.textContent = exactMode ? `Exact: "${query}"` : "Songs";
  dom.searchScopePill.textContent = "iTunes + Deezer";
  dom.searchFindingMore.hidden = true;

  // Instant cache display first (localStorage + memory Map), then quiet refresh
  let showedCachedFirst = false;
  if (!append) {
    dom.searchEmpty.hidden = true;
    if (dom.searchRetryBtn) dom.searchRetryBtn.hidden = true;
    dom.searchCorrectionBar.hidden = true;
    dom.searchLoadMoreWrap.hidden = true;
    dom.ytFallbackPrompt.hidden = true;
    dom.ytResultsSection.hidden = true;
    dom.ytResultsList.innerHTML = "";

    const cachedSnapshot = !forceRefresh
      ? getMemoryOrStorageCache(searchCacheKey, ITUNES_CACHE_TTL_MS, false)
      : null;

    if (cachedSnapshot && Array.isArray(cachedSnapshot.songs) && cachedSnapshot.songs.length > 0) {
      showedCachedFirst = true;
      state.searchSongs = cachedSnapshot.songs;
      state.searchArtists = cachedSnapshot.artists || [];
      state.searchAlbums = cachedSnapshot.albums || [];
      renderSearchArtistsGroup(state.searchArtists);
      renderSearchAlbumsGroup(state.searchAlbums);
      renderTrackList(dom.searchList, state.searchSongs);
      dom.ytFallbackPrompt.hidden = state.searchSongs.length >= 5;
      dom.searchLoadMoreWrap.hidden = state.searchSongs.length === 0;
    } else {
      state.searchSongs = [];
      state.searchAlbums = [];
      state.searchArtists = [];
      dom.searchArtistsSection.hidden = true;
      dom.searchArtistsRow.innerHTML = "";
      dom.searchAlbumsSection.hidden = true;
      dom.searchAlbumsRow.innerHTML = "";
      dom.searchList.innerHTML = createTrackSkeletonsMarkup(6);

      // Show skeletons only for the first 400ms, then keep the list area visible
      state.searchSkeletonTimer = setTimeout(() => {
        if (token !== state.searchToken || state.searchSongs.length > 0) return;
        dom.searchList.querySelectorAll(".track-skeleton-row").forEach((el) => el.remove());
        dom.searchFindingMore.hidden = false;
      }, 400);
    }
  }

  beginActiveSearch();
  try {
    const workingTracks = append ? [...state.searchSongs] : showedCachedFirst ? [...state.searchSongs] : [];
    const deezerIndex = Math.floor(offset / 50) * 50;
    let firstRealRendered = showedCachedFirst;
    let totalRawFetched = 0;

    const handleBatchArrival = (batch) => {
      if (token !== state.searchToken || signal.aborted) return;
      if (!Array.isArray(batch)) return;
      totalRawFetched += batch.length;
      if (batch.length === 0) return;

      workingTracks.push(...batch);
      const deduped = mergeSearchTracks(workingTracks);
      const ranked = rankSearchResults(query, deduped, exactMode);
      const nextSongs = ranked.map((e) => e.song);

      if (!firstRealRendered && nextSongs.length > 0) {
        firstRealRendered = true;
        clearTimeout(state.searchSkeletonTimer);
        dom.searchEmpty.hidden = true;
        if (dom.searchRetryBtn) dom.searchRetryBtn.hidden = true;
      }

      if (nextSongs.length > 0) {
        applySearchSongsToList(nextSongs);
        updateSearchCorrectionUI(query, ranked, exactMode);
        dom.ytFallbackPrompt.hidden = nextSongs.length >= 5;
        dom.searchLoadMoreWrap.hidden = false;
      }
    };

    const variants = buildQueryVariants(query, exactMode);
    const activeVariants = variants.length > 0 ? variants : [query.trim()];
    debugLogSearch("VARIANTS", query, {
      parsed: parsedQuery,
      variants: activeVariants,
      exactMode,
    });

    // Build tasks across all variants in parallel (queue caps concurrency at 6 and deduplicates URLs)
    const searchTasks = [];
    activeVariants.forEach((variant) => {
      searchTasks.push(
        searchItunes(variant, {
          country: "IN",
          filterLanguage: "All",
          limit: 50,
          offset,
          skipGenreFilter: true,
          forceRefresh,
          signal,
          timeoutMs: SEARCH_TIMEOUT_MS,
          priority: "search",
          throwOnError: true,
          variantLabel: variant,
          logContext: "Search-IN",
        }).then((res) => {
          handleBatchArrival(res);
          return { source: "itunes-in", variant, count: res.length };
        }),
        searchItunes(variant, {
          country: "US",
          filterLanguage: "All",
          limit: 50,
          offset,
          skipGenreFilter: true,
          forceRefresh,
          signal,
          timeoutMs: SEARCH_TIMEOUT_MS,
          priority: "search",
          throwOnError: true,
          variantLabel: variant,
          logContext: "Search-US",
        }).then((res) => {
          handleBatchArrival(res);
          return { source: "itunes-us", variant, count: res.length };
        }),
        searchDeezer(variant, {
          limit: 50,
          index: deezerIndex,
          forceRefresh,
          timeoutMs: DEEZER_TIMEOUT_MS,
          priority: "search",
          throwOnError: true,
          variantLabel: variant,
        }).then((res) => {
          handleBatchArrival(res);
          return { source: "deezer", variant, count: res.length };
        })
      );
    });

    const groupVariant = parsedQuery.title || query;
    const groupPromise =
      offset === 0
        ? Promise.allSettled([
          deezerJsonpCached(`/search/artist?q=${encodeURIComponent(groupVariant)}&limit=10`, { priority: "search" }),
          searchItunesEntityCached(groupVariant, "IN", "musicArtist", 6, signal, { priority: "search" }),
          searchItunesEntityCached(parsedQuery.movie || groupVariant, "IN", "album", 12, signal, { priority: "search" }),
          deezerJsonpCached(`/search/album?q=${encodeURIComponent(parsedQuery.movie || groupVariant)}&limit=10`, { priority: "search" }),
        ])
        : Promise.resolve(null);

    const settledSources = await Promise.allSettled(searchTasks);
    if (token !== state.searchToken || signal.aborted) return;

    clearTimeout(state.searchSkeletonTimer);
    dom.searchFindingMore.hidden = true;
    hideError();

    let failedSourceCount = 0;
    settledSources.forEach((outcome) => {
      if (outcome.status === "rejected" && outcome.reason?.name !== "AbortError") {
        failedSourceCount += 1;
      }
    });

    const groupResults = await groupPromise;
    if (token !== state.searchToken || signal.aborted) return;

    if (groupResults) {
      const valOrNull = (entry) => (entry?.status === "fulfilled" ? entry.value : null);
      const dzArtistRes = valOrNull(groupResults[0]);
      const itArtistHits = valOrNull(groupResults[1]) || [];
      const itAlbumsIn = valOrNull(groupResults[2]) || [];
      const dzAlbumsRes = valOrNull(groupResults[3]);

      const mergedArtists = mergeSearchArtists(dzArtistRes?.data, itArtistHits);
      const itAlbums = itAlbumsIn.map((a) => normalizeAlbumEntry(a, "itunes"));
      const dzAlbums = Array.isArray(dzAlbumsRes?.data)
        ? dzAlbumsRes.data.map((a) => normalizeAlbumEntry(a, "deezer"))
        : [];
      const mergedAlbums = dedupeAndSortAlbums([...itAlbums, ...dzAlbums]).slice(0, 15);

      state.searchArtists = mergedArtists;
      state.searchAlbums = mergedAlbums;
      renderSearchArtistsGroup(mergedArtists);
      renderSearchAlbumsGroup(mergedAlbums);
    }

    const finalDeduped = mergeSearchTracks(workingTracks);
    const finalRanked = rankSearchResults(query, finalDeduped, exactMode);
    const finalSongs = finalRanked.map((entry) => entry.song);

    applySearchSongsToList(finalSongs);
    updateSearchCorrectionUI(query, finalRanked, exactMode);

    if (finalSongs.length === 0 && !showedCachedFirst) {
      dom.searchList.innerHTML = "";
    }

    state.searchHadError = failedSourceCount > 0;

    if (failedSourceCount > 0) {
      dom.searchEmpty.hidden = false;
      dom.searchEmptyText.textContent = "Couldn't reach iTunes or Deezer. Try again";
      if (dom.searchRetryBtn) dom.searchRetryBtn.hidden = false;
    } else if (finalSongs.length === 0) {
      dom.searchEmpty.hidden = false;
      dom.searchEmptyText.textContent = "No songs found";
      if (dom.searchRetryBtn) dom.searchRetryBtn.hidden = true;
    } else {
      dom.searchEmpty.hidden = true;
      if (dom.searchRetryBtn) dom.searchRetryBtn.hidden = true;
    }

    dom.ytFallbackPrompt.hidden = finalSongs.length >= 5;
    dom.searchLoadMoreWrap.hidden = finalSongs.length === 0 || totalRawFetched === 0;

    if (!append && failedSourceCount === 0 && (finalSongs.length > 0 || state.searchAlbums.length > 0 || state.searchArtists.length > 0)) {
      setMemoryAndStorageCache(searchCacheKey, {
        songs: finalSongs,
        albums: state.searchAlbums,
        artists: state.searchArtists,
      });
    }
    if (token === state.searchToken) {
      state.searchInFlight = false;
      setSearchLoadingState(false);
    }

    if (!append && finalSongs.length < 3 && token === state.searchToken && !signal.aborted) {
      state.searchYtPromise = searchMoreOnYouTube({ autoTriggered: true });
    } else if (!append) {
      state.searchYtPromise = null;
    }
  } catch (err) {
    if (token !== state.searchToken || signal.aborted) return;
    state.searchInFlight = false;
    state.searchHadError = true;
    setSearchLoadingState(false);
    clearTimeout(state.searchSkeletonTimer);
    dom.searchFindingMore.hidden = true;
    if (!append && !showedCachedFirst) {
      dom.searchList.innerHTML = "";
      dom.searchEmpty.hidden = false;
      dom.searchEmptyText.textContent = "Couldn't reach iTunes or Deezer. Try again";
      if (dom.searchRetryBtn) dom.searchRetryBtn.hidden = false;
      dom.ytFallbackPrompt.hidden = false;
    }
    if (err?.title || err?.message) {
      showError(err.title || "Search Error", err.message);
    }
  } finally {
    if (token === state.searchToken) {
      state.searchInFlight = false;
    }
    endActiveSearch();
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
    trackViewUrl: data.trackViewUrl || ytSong.trackViewUrl || "",
    durationMs: Number(data.durationMs) || ytSong.durationMs,
    isYouTubeDirect: true,
    youtubeVideoId: ytSong.youtubeVideoId,
    rawYtTitle: ytSong.rawYtTitle || "",
    rawYtChannel: ytSong.rawYtChannel || "",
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
      trackViewUrl: match.trackViewUrl || "",
      durationMs: match.durationMs || ytSong.durationMs,
    };
    setCachedYouTubeMatch(videoId, payload);
    return applyMatchedCatalogData(ytSong, payload);
  }

  setCachedYouTubeMatch(videoId, { matched: false });
  return { ...ytSong, showYtBadge: true };
}

async function searchMoreOnYouTube({ autoTriggered = false } = {}) {
  const query = state.searchQuery.trim();
  if (!query) return;

  if (!isApiKeyConfigured()) {
    if (!autoTriggered) {
      showError("YouTube API Key Needed", "Add your YouTube API key in script.js");
    }
    return;
  }

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    if (!autoTriggered) {
      showError("No Internet Connection", "You are offline. Connect to search on YouTube.");
    }
    return;
  }

  const parsed = parseSearchQuery(query);
  const ytQuery = parsed.cleanedFull || query;
  const normKey = normalizeSearchText(ytQuery);
  const searchToken = state.searchToken;
  const cached = getCachedYouTubeSearch(normKey);

  const renderAndEnrichYouTube = async (baseSongs, { skipNetworkEnrich = false } = {}) => {
    const preMatched = baseSongs.map((s) => {
      const cachedMatch = s.youtubeVideoId ? getCachedYouTubeMatch(s.youtubeVideoId) : null;
      return cachedMatch ? applyMatchedCatalogData(s, cachedMatch) : { ...s, showYtBadge: true };
    });

    if (searchToken !== state.searchToken) return;
    state.searchYtSongs = preMatched;
    dom.ytResultsSection.hidden = preMatched.length === 0;
    renderTrackList(dom.ytResultsList, preMatched);

    if (preMatched.length === 0) {
      if (!autoTriggered) showToast("No YouTube song results found");
      return;
    }

    if (skipNetworkEnrich) {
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
    debugLogSearch("youtube-fallback-cache", ytQuery, { count: cached.length, autoTriggered });
    await renderAndEnrichYouTube(cached, { skipNetworkEnrich: autoTriggered });
    return;
  }

  dom.ytFallbackBtn.disabled = true;
  dom.ytFallbackBtn.textContent = "Searching YouTube...";

  let songs = null;
  beginActiveSearch();
  try {
    const searchUrl = new URL("https://www.googleapis.com/youtube/v3/search");
    searchUrl.searchParams.set("part", "snippet");
    searchUrl.searchParams.set("q", `${ytQuery} song`);
    searchUrl.searchParams.set("type", "video");
    searchUrl.searchParams.set("videoCategoryId", "10");
    searchUrl.searchParams.set("maxResults", "15");
    searchUrl.searchParams.set("key", API_KEY);

    const searchData = await enqueuePooledRequest(
      async () => {
        const searchRes = await fetch(searchUrl.toString());
        const data = await searchRes.json().catch(() => ({}));
        debugLogSearch("youtube-search", ytQuery, {
          status: searchRes.status,
          count: Array.isArray(data.items) ? data.items.length : 0,
          autoTriggered,
        });
        if (!searchRes.ok) {
          throw classifyYouTubeError(searchRes.status, data);
        }
        return data;
      },
      { priority: "search", dedupeKey: searchUrl.toString() }
    );

    const searchItems = searchData.items || [];
    const videoIds = searchItems.map((it) => it?.id?.videoId).filter(Boolean);
    if (videoIds.length === 0) {
      setCachedYouTubeSearch(normKey, []);
      dom.ytResultsSection.hidden = true;
      if (!autoTriggered) showToast("No YouTube song results found");
      return;
    }

    const videosUrl = new URL("https://www.googleapis.com/youtube/v3/videos");
    videosUrl.searchParams.set("part", "contentDetails,snippet");
    videosUrl.searchParams.set("id", videoIds.join(","));
    videosUrl.searchParams.set("key", API_KEY);

    const videosData = await enqueuePooledRequest(
      async () => {
        const videosRes = await fetch(videosUrl.toString());
        const data = await videosRes.json().catch(() => ({}));
        debugLogSearch("youtube-videos", ytQuery, {
          status: videosRes.status,
          count: Array.isArray(data.items) ? data.items.length : 0,
        });
        if (!videosRes.ok) {
          throw classifyYouTubeError(videosRes.status, data);
        }
        return data;
      },
      { priority: "search", dedupeKey: videosUrl.toString() }
    );

    const durationById = new Map();
    const detailById = new Map();
    (videosData.items || []).forEach((vid) => {
      durationById.set(vid.id, parseIsoDurationSeconds(vid.contentDetails?.duration));
      detailById.set(vid.id, vid);
    });

    songs = searchItems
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
          rawYtTitle: snippet.title || "",
          rawYtChannel: snippet.channelTitle || "",
          showYtBadge: true,
        };
      })
      .filter(Boolean);

    setCachedYouTubeSearch(normKey, songs);
    hideError();
  } catch (err) {
    if (!autoTriggered) {
      showError(err.title || "YouTube Search Error", err.message || "Could not search YouTube.");
    }
    songs = null;
  } finally {
    endActiveSearch();
    dom.ytFallbackBtn.disabled = false;
    dom.ytFallbackBtn.textContent = "Search more on YouTube";
  }

  if (Array.isArray(songs)) {
    await renderAndEnrichYouTube(songs, { skipNetworkEnrich: autoTriggered });
  }
}

function renderTrackList(container, songs) {
  container.innerHTML = "";
  const fragment = document.createDocumentFragment();

  songs.forEach((song, index) => {
    const isYtDirect = Boolean(song.isYouTubeDirect && song.showYtBadge !== false);
    const row = document.createElement("article");
    row.className = `track-row has-art${isYtDirect ? " is-yt-row" : ""}`;
    if (container === dom.searchList) {
      row.classList.add("is-search-stagger");
      row.style.setProperty("--row-i", String(Math.min(index, 7)));
    }
    row.dataset.songId = song.id;
    if (state.currentSong?.id === song.id) {
      row.classList.add("is-playing");
    }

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

    const endWrap = document.createElement("div");
    endWrap.className = "track-row-end";

    if (song.editorsPick) {
      const ep = document.createElement("span");
      ep.className = "editors-pick-badge";
      ep.textContent = "Editor's pick";
      endWrap.appendChild(ep);
    }

    if (song.dubbed) {
      const db = document.createElement("span");
      db.className = "dubbed-badge";
      db.textContent = "Dubbed";
      endWrap.appendChild(db);
    }

    if (song.trendingOnYouTube) {
      const ty = document.createElement("span");
      ty.className = "yt-badge";
      ty.textContent = "Trending on YouTube";
      endWrap.appendChild(ty);
    }

    if (song.isYouTubeDirect && song.showYtBadge !== false) {
      const badge = document.createElement("span");
      badge.className = "yt-badge";
      badge.textContent = "YouTube";
      endWrap.appendChild(badge);
    }

    endWrap.appendChild(createEqualizerElement());

    const durEl = document.createElement("span");
    durEl.className = "album-track-duration";
    durEl.textContent = song.durationMs > 0 ? formatTime(song.durationMs / 1000) : "";
    endWrap.appendChild(durEl);

    row.addEventListener("click", (event) => {
      if (event.target.closest("button")) return;
      playFromList(songs, index);
    });

    const favBtn = createCardFavButton(song, "list-fav-btn");
    row.append(artWrap, meta, endWrap, favBtn);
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
  if (state.currentSong && state.currentSong.id === song.id) {
    const saved = isFavorited(song.id);
    dom.npFavBtn?.classList.toggle("is-favorited", saved);
    dom.npFavBtn?.setAttribute("aria-pressed", String(saved));
    dom.dpFavBtn?.classList.toggle("is-favorited", saved);
    dom.dpFavBtn?.setAttribute("aria-pressed", String(saved));
  }
  refreshHomeRecommendationsQuietly();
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

    if (isValidArtistPhotoUrl(artist.image)) {
      const img = document.createElement("img");
      attachLazyFadeImg(img, artist.image, { alt: artist.name });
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
  const recentSongs = getRecentlyPlayedDisplaySongs(50);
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

function isGoogleClientConfigured() {
  return (
    typeof GOOGLE_CLIENT_ID === "string" &&
    GOOGLE_CLIENT_ID.trim().length > 0 &&
    GOOGLE_CLIENT_ID.trim() !== "PASTE_CLIENT_ID_HERE"
  );
}

function classifyGoogleOrYouTubeError(err) {
  const code = String(err?.type || err?.error || err?.code || "").toLowerCase();
  const reason = String(err?.reason || "").toLowerCase();
  const msg = String(err?.message || err?.error_description || "").toLowerCase();
  const combined = `${code} ${reason} ${msg}`;

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return "You are offline. Connect to the internet to connect your YouTube account.";
  }
  if (combined.includes("access_denied")) {
    return "YouTube permission was cancelled or denied. No account data was read.";
  }
  if (
    combined.includes("popup_failed_to_open") ||
    combined.includes("popup_closed") ||
    combined.includes("popup")
  ) {
    return "The Google sign-in window could not open or was closed before completing. Please allow popups and try again.";
  }
  if (
    combined.includes("quotaexceeded") ||
    combined.includes("dailylimit") ||
    combined.includes("userratelimit") ||
    combined.includes("quota")
  ) {
    return "YouTube Data API daily quota limit was reached. Please try again later.";
  }
  if (
    combined.includes("unverified") ||
    combined.includes("access_not_configured") ||
    combined.includes("admin_policy") ||
    combined.includes("org_internal") ||
    combined.includes("invalid_client") ||
    combined.includes("redirect_uri")
  ) {
    return "Google blocked sign-in (unverified app or OAuth test-user restriction). If you are the developer, add your account under OAuth Test Users in Google Cloud Console.";
  }
  if (Number(err?.status) === 401 || combined.includes("invalid_token") || combined.includes("autherror")) {
    return "Your temporary YouTube session expired. Tap Connect YouTube to sign in again.";
  }
  if (err?.message && err.message.length < 180) {
    return err.message;
  }
  return "Could not connect to YouTube right now. Please try again in a moment.";
}

function setYouTubeAuthStatus(text = "", isError = false) {
  state.ytAuthStatus = text ? { text, isError } : null;
  if (!dom.ytAuthStatus) return;
  if (!text) {
    dom.ytAuthStatus.hidden = true;
    dom.ytAuthStatus.textContent = "";
    dom.ytAuthStatus.classList.remove("is-error");
    return;
  }
  dom.ytAuthStatus.hidden = false;
  dom.ytAuthStatus.textContent = text;
  dom.ytAuthStatus.classList.toggle("is-error", Boolean(isError));
}

function cleanYouTubeChannelArtist(rawChannel) {
  return String(rawChannel || "")
    .replace(/\s*-\s*topic$/i, "")
    .replace(/\bvevo$/i, "")
    .replace(/\b(official\s*channel|official\s*music|official)\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

const GENERIC_YT_LABELS_RE =
  /\b(t-?series|sony\s*music|zee\s*music|aditya\s*music|lahari\s*music|saregama|tips\s*official|speed\s*records|junglee\s*music|think\s*music|sun\s*nxt|mango\s*music|volga\s*video|yrf|eros\s*now)\b/i;

function parseYouTubeTitleAndArtist(rawTitle, channelTitle = "") {
  let cleaned = cleanYouTubeSongTitle(rawTitle)
    .replace(/#\S+/g, " ")
    .replace(
      /\b(full\s+song|video\s+song|audio\s+song|jukebox|teaser|promo|slowed|reverb|status|lofi|lo-fi|cover\s+song|ft\.?|feat\.?)\b/gi,
      " "
    )
    .replace(/\s+/g, " ")
    .trim();

  const channelArtist = cleanYouTubeChannelArtist(channelTitle);
  let songTitle = cleaned;
  let artistHint = channelArtist && !GENERIC_YT_LABELS_RE.test(channelArtist) ? channelArtist : "";

  const parts = cleaned.split(/\s+[-–—]\s+/).map((p) => p.trim()).filter(Boolean);
  if (parts.length >= 2) {
    const left = parts[0];
    const right = parts.slice(1).join(" - ").trim();
    const knownArtists = Array.isArray(window.SSAI_ARTISTS_CATALOG)
      ? window.SSAI_ARTISTS_CATALOG
      : [];
    const leftIsArtist =
      knownArtists.some((a) => normalizeSearchText(a.name) === normalizeSearchText(left)) ||
      (channelArtist && normalizeSearchText(left).includes(normalizeSearchText(channelArtist)));
    const rightIsArtist = knownArtists.some(
      (a) => normalizeSearchText(a.name) === normalizeSearchText(right)
    );

    if (leftIsArtist || (!rightIsArtist && !GENERIC_YT_LABELS_RE.test(left) && left.length <= 32)) {
      artistHint = left;
      songTitle = right;
    } else if (rightIsArtist) {
      songTitle = left;
      artistHint = right;
    } else {
      songTitle = left;
    }
  }

  return {
    songTitle: songTitle || cleaned || String(rawTitle || "").trim(),
    altTitle: cleaned,
    artistHint,
  };
}

function scoreYouTubeToItunesMatch(parsed, cand) {
  if (!cand?.title) return 0;
  const candTitle = normalizeSearchText(cleanTrackForLyrics(cand.title, "") || cand.title);
  const queryTitle = normalizeSearchText(parsed.songTitle);
  const altTitle = normalizeSearchText(parsed.altTitle);
  if (!candTitle || !queryTitle) return 0;

  let titleSim = Math.max(
    trigramSimilarity(queryTitle, candTitle),
    levenshteinSimilarity(queryTitle, candTitle),
    trigramSimilarity(altTitle, candTitle)
  );
  if (candTitle === queryTitle || (queryTitle.length >= 4 && candTitle.includes(queryTitle))) {
    titleSim = Math.max(titleSim, 0.85);
  }

  let artistBoost = 0;
  if (parsed.artistHint && cand.artist) {
    const normHint = normalizeSearchText(parsed.artistHint);
    const normCandArtist = normalizeSearchText(cand.artist);
    if (normCandArtist.includes(normHint) || normHint.includes(normCandArtist)) {
      artistBoost = 0.2;
    }
  }
  return Math.min(1, titleSim + artistBoost);
}

async function fetchYouTubeAuthedJson(pathWithQuery, accessToken) {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw { code: "offline", message: "You are offline." };
  }
  const res = await fetchWithTimeout(
    `https://www.googleapis.com/youtube/v3/${pathWithQuery}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    },
    6000
  );
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errItem = json?.error?.errors?.[0] || {};
    throw {
      status: res.status,
      reason: errItem.reason || "",
      code: errItem.reason || String(res.status),
      message: json?.error?.message || `YouTube API error (${res.status})`,
    };
  }
  return json;
}

function detectLanguageKeywordFromText(text) {
  const lower = String(text || "").toLowerCase();
  if (/\b(telugu|tollywood|janapada)\b/.test(lower)) return "Telugu";
  if (/\b(hindi|bollywood|desh|punjabi)\b/.test(lower)) return "Hindi";
  if (/\b(tamil|kollywood)\b/.test(lower)) return "Tamil";
  if (/\b(english|pop|rap|rock|billboard)\b/.test(lower)) return "English";
  return "";
}

async function matchYouTubeLikedVideosToItunes(likedItems) {
  // Prioritize YouTube Music category (10) first, then other items that appear musical
  const sortedItems = [...(likedItems || [])].sort((a, b) => {
    const aMusic = a?.snippet?.categoryId === "10" ? 1 : 0;
    const bMusic = b?.snippet?.categoryId === "10" ? 1 : 0;
    return bMusic - aMusic;
  });

  const matchedSongs = [];
  const seenTrackIds = new Set();
  const candidatesToQuery = sortedItems.slice(0, 32);

  for (let i = 0; i < candidatesToQuery.length; i += 2) {
    const batch = candidatesToQuery.slice(i, i + 2);
    let rateLimited = false;

    const batchResults = await Promise.all(
      batch.map(async (item) => {
        const snippet = item?.snippet;
        if (!snippet?.title || snippet.title === "Deleted video" || snippet.title === "Private video") {
          return null;
        }
        const parsed = parseYouTubeTitleAndArtist(snippet.title, snippet.channelTitle || "");
        if (!parsed.songTitle || parsed.songTitle.length < 2) return null;

        const searchQuery = parsed.artistHint
          ? `${parsed.songTitle} ${parsed.artistHint}`.trim()
          : parsed.songTitle;
        const hits = await searchItunes(searchQuery, {
          country: "IN",
          filterLanguage: "All",
          limit: 8,
          skipGenreFilter: true,
          timeoutMs: SEARCH_TIMEOUT_MS,
        }).catch((err) => {
          if (err?.title === "Rate Limited" || err?.title === "No Internet Connection") {
            rateLimited = true;
          }
          return [];
        });

        let pool = hits;
        if (pool.length === 0 && !rateLimited && parsed.altTitle && parsed.altTitle !== searchQuery) {
          pool = await searchItunes(parsed.songTitle, {
            country: "IN",
            filterLanguage: "All",
            limit: 6,
            skipGenreFilter: true,
            timeoutMs: SEARCH_TIMEOUT_MS,
          }).catch(() => []);
        }

        let best = null;
        let bestScore = 0;
        for (const cand of pool) {
          const score = scoreYouTubeToItunesMatch(parsed, cand);
          if (score > bestScore) {
            bestScore = score;
            best = cand;
          }
        }
        if (best && bestScore >= 0.56) {
          return {
            ...best,
            importedFromYouTube: true,
            youtubeLikedVideoId: item.id,
          };
        }
        return null;
      })
    );

    batchResults.forEach((song) => {
      if (song && !seenTrackIds.has(song.id)) {
        seenTrackIds.add(song.id);
        matchedSongs.push(song);
      }
    });

    if (rateLimited) break;
    if (i + 2 < candidatesToQuery.length) {
      await new Promise((resolve) => setTimeout(resolve, 90));
    }
  }

  return matchedSongs;
}

async function importYouTubeAccountSignals(accessToken) {
  state.ytOAuthBusy = true;
  setYouTubeAuthStatus("Reading your YouTube likes, playlists & subscriptions (read-only)...", false);
  updateProfileUI();

  try {
    const [channelRes, likesRes, playlistsRes, subsRes] = await Promise.all([
      fetchYouTubeAuthedJson("channels?part=snippet&mine=true&maxResults=1", accessToken),
      fetchYouTubeAuthedJson("videos?part=snippet&myRating=like&maxResults=50", accessToken),
      fetchYouTubeAuthedJson("playlists?part=snippet&mine=true&maxResults=25", accessToken).catch(
        () => ({ items: [] })
      ),
      fetchYouTubeAuthedJson("subscriptions?part=snippet&mine=true&maxResults=50", accessToken).catch(
        () => ({ items: [] })
      ),
    ]);

    const userName = channelRes?.items?.[0]?.snippet?.title || "YouTube Listener";
    const likedRawItems = Array.isArray(likesRes?.items) ? likesRes.items : [];
    const playlistTitles = (playlistsRes?.items || [])
      .map((p) => p?.snippet?.title)
      .filter(Boolean);
    const subNames = (subsRes?.items || [])
      .map((s) => cleanYouTubeChannelArtist(s?.snippet?.title))
      .filter((name) => name && !GENERIC_YT_LABELS_RE.test(name));

    setYouTubeAuthStatus(
      `Signed in as ${userName}. Matching ${likedRawItems.length} liked videos to catalog...`,
      false
    );

    const matchedSongs = await matchYouTubeLikedVideosToItunes(likedRawItems);

    const artistMap = new Map();
    const langMap = new Map();
    const addArtistWeight = (name, weight) => {
      const clean = cleanArtistForLyrics(name) || name;
      if (!clean) return;
      artistMap.set(clean, (artistMap.get(clean) || 0) + weight);
    };
    const addLangWeight = (lang, weight) => {
      if (lang && ALLOWED_LANGUAGES.has(lang)) {
        langMap.set(lang, (langMap.get(lang) || 0) + weight);
      }
    };

    matchedSongs.forEach((song) => {
      addArtistWeight(song.artist, 2.2);
      addLangWeight(song.language, 2.0);
    });

    const catalogArtists = Array.isArray(window.SSAI_ARTISTS_CATALOG)
      ? window.SSAI_ARTISTS_CATALOG
      : [];
    const knownSubArtists = [];
    subNames.forEach((sub) => {
      const known = catalogArtists.find(
        (a) => normalizeSearchText(a.name) === normalizeSearchText(sub)
      );
      if (known) {
        knownSubArtists.push(known.name);
        addArtistWeight(known.name, 2.6);
        addLangWeight(known.language || known.languages?.[0], 1.5);
      }
    });

    playlistTitles.forEach((title) => {
      addLangWeight(detectLanguageKeywordFromText(title), 1.8);
    });

    const importedPayload = {
      userName,
      importedAt: Date.now(),
      likedRawCount: likedRawItems.length,
      likedSongs: matchedSongs,
      playlistTitles: playlistTitles.slice(0, 25),
      subscriptionArtists: [...new Set(knownSubArtists)].slice(0, 25),
      tasteArtists: [...artistMap.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 20)
        .map(([name, weight]) => ({ name, weight })),
      tasteLanguages: [...langMap.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([language, weight]) => ({ language, weight })),
    };

    state.ytImported = importedPayload;
    saveJson(YT_IMPORTED_DATA_KEY, importedPayload);
    clearStorageByPrefix(HOME_SNAPSHOT_PREFIX);
    setYouTubeAuthStatus(
      `Imported ${matchedSongs.length} matched songs from your YouTube account.`,
      false
    );

    updateProfileUI();
    renderHomeScreen({ forceRefresh: false, preserveScroll: false });
    showToast(`YouTube connected: ${matchedSongs.length} songs matched`);
  } catch (err) {
    if (Number(err?.status) === 401) {
      clearSessionYouTubeToken();
    }
    setYouTubeAuthStatus(classifyGoogleOrYouTubeError(err), true);
  } finally {
    state.ytOAuthBusy = false;
    updateProfileUI();
  }
}

function getOrInitGoogleTokenClient() {
  if (!isGoogleClientConfigured()) return null;
  const oauth2 = window.google?.accounts?.oauth2;
  if (!oauth2 || typeof oauth2.initTokenClient !== "function") return null;

  if (!state.ytTokenClient) {
    state.ytTokenClient = oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID.trim(),
      scope: YT_OAUTH_SCOPE,
      callback: (tokenResponse) => {
        if (!tokenResponse || tokenResponse.error) {
          setYouTubeAuthStatus(classifyGoogleOrYouTubeError(tokenResponse || {}), true);
          return;
        }
        if (!tokenResponse.access_token) {
          setYouTubeAuthStatus("No access token returned by Google. Please try again.", true);
          return;
        }
        saveSessionYouTubeToken(tokenResponse.access_token, tokenResponse.expires_in);
        importYouTubeAccountSignals(tokenResponse.access_token);
      },
      error_callback: (err) => {
        setYouTubeAuthStatus(classifyGoogleOrYouTubeError(err || {}), true);
      },
    });
  }
  return state.ytTokenClient;
}

function connectYouTubeAccount() {
  if (!isGoogleClientConfigured()) {
    updateProfileUI();
    return;
  }
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    setYouTubeAuthStatus(classifyGoogleOrYouTubeError({ code: "offline" }), true);
    return;
  }
  const existing = loadSessionYouTubeToken();
  if (existing?.accessToken) {
    state.ytOAuthToken = existing.accessToken;
    state.ytOAuthExpiresAt = existing.expiresAt;
    importYouTubeAccountSignals(existing.accessToken);
    return;
  }

  const client = getOrInitGoogleTokenClient();
  if (!client) {
    setYouTubeAuthStatus(
      "Google Sign-In library is still loading or blocked by your browser. Please retry in a moment.",
      true
    );
    return;
  }
  setYouTubeAuthStatus("", false);
  try {
    client.requestAccessToken({ prompt: "consent" });
  } catch (err) {
    setYouTubeAuthStatus(classifyGoogleOrYouTubeError(err), true);
  }
}

function clearAllYouTubeAccountData({ silent = false } = {}) {
  const tokenToRevoke = state.ytOAuthToken || loadSessionYouTubeToken()?.accessToken || "";
  clearSessionYouTubeToken();
  state.ytTokenClient = null;
  state.ytImported = null;
  try {
    localStorage.removeItem(YT_IMPORTED_DATA_KEY);
  } catch {
    // Ignore storage errors
  }
  clearStorageByPrefix(HOME_SNAPSHOT_PREFIX);

  const revokeFn = window.google?.accounts?.oauth2?.revoke;
  if (tokenToRevoke && typeof revokeFn === "function") {
    try {
      revokeFn(tokenToRevoke, () => { });
    } catch {
      // Ignore revoke errors
    }
  }
  if (!silent) {
    setYouTubeAuthStatus("", false);
  }
}

function disconnectAndDeleteYouTubeData() {
  clearAllYouTubeAccountData({ silent: false });
  updateProfileUI();
  renderHomeScreen({ forceRefresh: false, preserveScroll: false });
  showToast("Signed out and deleted YouTube data");
}

function updateProfileUI() {
  const taste = computeTasteProfile();
  dom.profileTotalPlays.textContent = String(taste.totalPlays);
  dom.profileTopLang.textContent =
    taste.hasAnySignals ? taste.topLanguage : "No plays yet";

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

  const configured = isGoogleClientConfigured();
  const imported = state.ytImported;
  const isConnected = Boolean(imported && imported.userName);

  if (dom.ytConnectBtn) {
    dom.ytConnectBtn.hidden = !configured || isConnected;
    dom.ytConnectBtn.disabled = state.ytOAuthBusy;
    dom.ytConnectBtn.textContent = state.ytOAuthBusy ? "Connecting..." : "Connect YouTube";
  }
  if (dom.ytConfigNote) {
    dom.ytConfigNote.hidden = configured || isConnected;
  }
  if (dom.ytDisconnectedPanel) {
    dom.ytDisconnectedPanel.hidden = isConnected;
  }
  if (dom.ytConnectedPanel) {
    dom.ytConnectedPanel.hidden = !isConnected;
  }
  if (isConnected) {
    if (dom.ytUserName) dom.ytUserName.textContent = imported.userName || "YouTube Listener";
    if (dom.ytImportSummary) {
      const matchedCount = Array.isArray(imported.likedSongs) ? imported.likedSongs.length : 0;
      const subCount = Array.isArray(imported.subscriptionArtists)
        ? imported.subscriptionArtists.length
        : 0;
      const plCount = Array.isArray(imported.playlistTitles) ? imported.playlistTitles.length : 0;
      dom.ytImportSummary.textContent =
        `${matchedCount} matched songs • ${subCount} artists from subscriptions • ${plCount} playlists`;
    }
  }
  if (state.ytAuthStatus && !state.ytAuthStatus.text) {
    setYouTubeAuthStatus("", false);
  }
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
        try {
          state.player.setVolume(state.desktopVolume);
        } catch {
          // Ignore
        }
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
    stopListenTracker();
  } else if (event.data === YTState.BUFFERING) {
    stopListenTracker();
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
    startListenTracker();

    // Re-evaluate lyrics duration check against actual YouTube video duration once known
    const lyricsActiveOnScreen =
      state.npMode === "lyrics" ||
      (isDesktopViewport() && !state.isNowPlayingOpen && state.rightPanelTab === "lyrics");
    if (ENABLE_LYRICS && lyricsActiveOnScreen && state.currentSong) {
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
      stopListenTracker();
      stopLyricsPolling();
    }
  } else if (event.data === YTState.ENDED) {
    if (state.playbackSource === "youtube") {
      finalizeListenTrackerOnNaturalEnd();
      state.isPlaying = false;
      setPlayButtonState("play");
      stopProgressPolling();
      stopListenTracker();
      stopLyricsPolling();
      refreshHomeRecommendationsQuietly();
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
  updateYouTubeAttribution("", "", "");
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
  resetListenTracker(song);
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
  const lyricsVisibleRightNow =
    state.npMode === "lyrics" ||
    (isDesktopViewport() && !state.isNowPlayingOpen && state.rightPanelTab === "lyrics");
  if (ENABLE_LYRICS && lyricsVisibleRightNow) {
    fetchLyricsForSong(song);
  }

  // Never play preview at start — resolve and start YouTube from 0:00
  try {
    const resolved = await resolveYouTubeVideoId(song);
    if (state.currentSong?.id !== song.id) return; // User switched songs while loading

    const videoId = typeof resolved === "string" ? resolved : resolved?.videoId || "";
    const ytTitle = typeof resolved === "object" ? resolved?.title || "" : "";
    const ytChannel = typeof resolved === "object" ? resolved?.channelTitle || "" : "";

    if (!videoId) {
      dom.ytCard.classList.remove("is-loading");
      updateYouTubeAttribution("", "", "");
      startPreviewFallback(song, {
        title: "Track Not Found",
        message: `Could not find "${song.title}" on YouTube.`,
      });
      return;
    }

    updateYouTubeAttribution(videoId, ytTitle, ytChannel);
    if (!ytTitle && isApiKeyConfigured()) {
      ensureYouTubeSnippetForVideoId(song, videoId);
    }

    if (state.player && state.playerReady) {
      state.player.loadVideoById({ videoId, startSeconds: 0 });
    } else {
      state.pendingVideoId = videoId;
    }
  } catch (err) {
    if (state.currentSong?.id !== song.id) return;
    dom.ytCard.classList.remove("is-loading");
    updateYouTubeAttribution("", "", "");
    startPreviewFallback(song, err);
  }
}

function parseCachedYouTubeVideo(raw) {
  if (!raw) return null;
  if (raw.startsWith("{")) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.videoId) {
        return {
          videoId: String(parsed.videoId),
          title: typeof parsed.title === "string" ? parsed.title : "",
          channelTitle: typeof parsed.channelTitle === "string" ? parsed.channelTitle : "",
        };
      }
    } catch {
      return null;
    }
  }
  return { videoId: raw, title: "", channelTitle: "" };
}

function saveCachedYouTubeVideo(songId, videoObj) {
  if (!songId || !videoObj?.videoId) return;
  try {
    localStorage.setItem(
      `${YT_VID_CACHE_PREFIX}${songId}`,
      JSON.stringify({
        videoId: videoObj.videoId,
        title: videoObj.title || "",
        channelTitle: videoObj.channelTitle || "",
      })
    );
  } catch {
    // Ignore storage full
  }
}

function normalizeCandidateEntry(entry) {
  if (!entry) return null;
  if (typeof entry === "string") {
    return { videoId: entry, title: "", channelTitle: "" };
  }
  if (entry.videoId) {
    return {
      videoId: String(entry.videoId),
      title: typeof entry.title === "string" ? entry.title : "",
      channelTitle: typeof entry.channelTitle === "string" ? entry.channelTitle : "",
    };
  }
  return null;
}

function updateYouTubeAttribution(videoId, ytTitle = "", ytChannel = "") {
  const link = dom.ytAttributionLink;
  if (!link) return;
  if (!videoId) {
    link.hidden = true;
    link.textContent = "";
    link.removeAttribute("href");
    return;
  }

  link.href = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
  if (ytTitle && ytChannel) {
    link.textContent = `Playing from YouTube: ${ytTitle} — ${ytChannel}`;
  } else if (ytTitle) {
    link.textContent = `Playing from YouTube: ${ytTitle}`;
  } else {
    link.textContent = "Playing from YouTube";
  }
  link.hidden = false;
}

async function ensureYouTubeSnippetForVideoId(song, videoId) {
  if (!song?.id || !videoId || !isApiKeyConfigured()) return;
  try {
    const params = new URLSearchParams({
      part: "snippet",
      id: videoId,
      key: API_KEY,
    });
    const res = await fetch(`${YT_VIDEOS_URL}?${params.toString()}`);
    if (!res.ok) return;
    const data = await res.json().catch(() => null);
    const snippet = data?.items?.[0]?.snippet;
    if (!snippet) return;
    const title = snippet.title || "";
    const channelTitle = snippet.channelTitle || "";
    saveCachedYouTubeVideo(song.id, { videoId, title, channelTitle });
    if (state.currentSong?.id === song.id) {
      updateYouTubeAttribution(videoId, title, channelTitle);
    }
  } catch {
    // Ignore optional backfill errors
  }
}

async function resolveYouTubeVideoId(song) {
  if (song.isYouTubeDirect && song.youtubeVideoId) {
    const entry = {
      videoId: song.youtubeVideoId,
      title: song.rawYtTitle || "",
      channelTitle: song.rawYtChannel || "",
    };
    state.currentCandidates = [entry];
    state.currentCandidateIndex = 0;
    return entry;
  }

  const cacheKey = `${YT_VID_CACHE_PREFIX}${song.id}`;
  const candsKey = `${YT_CANDIDATES_CACHE_PREFIX}${song.id}`;
  try {
    const cachedVid = parseCachedYouTubeVideo(localStorage.getItem(cacheKey));
    const rawCands = JSON.parse(localStorage.getItem(candsKey) || "[]");
    const parsedCands = Array.isArray(rawCands)
      ? rawCands.map(normalizeCandidateEntry).filter(Boolean)
      : [];
    if (cachedVid?.videoId) {
      state.currentCandidates = parsedCands.length > 0 ? parsedCands : [cachedVid];
      const idx = state.currentCandidates.findIndex((c) => c.videoId === cachedVid.videoId);
      state.currentCandidateIndex = idx >= 0 ? idx : 0;
      const matchedCand = state.currentCandidates[state.currentCandidateIndex];
      return {
        videoId: cachedVid.videoId,
        title: cachedVid.title || matchedCand?.title || "",
        channelTitle: cachedVid.channelTitle || matchedCand?.channelTitle || "",
      };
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

  const candidateObjs = combinedRanked.map((c) => ({
    videoId: c.videoId,
    title: c.title || "",
    channelTitle: c.channelTitle || "",
  }));
  const chosen = candidateObjs[0];
  state.currentCandidates = candidateObjs;
  state.currentCandidateIndex = 0;

  try {
    saveCachedYouTubeVideo(song.id, chosen);
    localStorage.setItem(candsKey, JSON.stringify(candidateObjs));
    updateProfileUI();
  } catch {
    // Ignore storage full
  }

  return chosen;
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
    let candidates = state.currentCandidates.map(normalizeCandidateEntry).filter(Boolean);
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
      const existingSet = new Set(candidates.map((c) => c.videoId));
      const newEntries = altRanked
        .filter((c) => !existingSet.has(c.videoId))
        .map((c) => ({
          videoId: c.videoId,
          title: c.title || "",
          channelTitle: c.channelTitle || "",
        }));
      if (newEntries.length > 0) {
        candidates = [...candidates, ...newEntries];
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

    const nextCandidate = candidates[nextIndex];
    const nextVideoId = nextCandidate.videoId;
    state.currentCandidateIndex = nextIndex;

    try {
      saveCachedYouTubeVideo(song.id, nextCandidate);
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
    updateYouTubeAttribution(
      nextVideoId,
      nextCandidate.title || "",
      nextCandidate.channelTitle || ""
    );
    if (!nextCandidate.title && isApiKeyConfigured()) {
      ensureYouTubeSnippetForVideoId(song, nextVideoId);
    }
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

  const searchSnippetMap = new Map();
  const videoIds = (searchData?.items || [])
    .map((item) => {
      const vid = item?.id?.videoId;
      if (vid && item?.snippet) {
        searchSnippetMap.set(vid, item.snippet);
      }
      return vid;
    })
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
    return videoIds.map((videoId) => {
      const snip = searchSnippetMap.get(videoId);
      return {
        videoId,
        title: snip?.title || "",
        channelTitle: snip?.channelTitle || "",
        score: 0,
      };
    });
  }

  return items
    .map((videoItem, idx) => ({
      videoId: videoItem.id,
      title: videoItem?.snippet?.title || "",
      channelTitle: videoItem?.snippet?.channelTitle || "",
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

function isLowEndDevice() {
  if (typeof window === "undefined") return false;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const lowCores =
    typeof navigator?.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4;
  const lowMem = typeof navigator?.deviceMemory === "number" && navigator.deviceMemory <= 4;
  return Boolean(reduced || lowCores || lowMem);
}

function createEqualizerElement() {
  const eq = document.createElement("span");
  eq.className = "eq-bars";
  eq.setAttribute("aria-hidden", "true");
  eq.innerHTML = "<span></span><span></span><span></span><span></span>";
  return eq;
}

function syncPlaybackVisualState() {
  if (typeof document === "undefined" || !document.body) return;
  const hasSong = Boolean(state.currentSong);
  const bgActive = hasSong && (state.isPlaying || state.playButtonState === "buffering");
  document.body.classList.toggle("is-song-loaded", hasSong);
  document.body.classList.toggle("is-audio-playing", Boolean(hasSong && state.isPlaying));
  document.body.classList.toggle("is-bg-active", bgActive);
  document.body.classList.toggle("is-np-open", Boolean(state.isNowPlayingOpen));
}

function crossfadeBackgroundArtwork(artworkUrl) {
  if (!dom.npBgA) return;
  if (!artworkUrl) {
    dom.npBgA.classList.remove("is-visible");
    if (dom.npBgB) dom.npBgB.classList.remove("is-visible");
    return;
  }

  if (isLowEndDevice() || !dom.npBgB) {
    dom.npBgA.style.backgroundImage = `url("${artworkUrl}")`;
    dom.npBgA.classList.add("is-visible");
    if (dom.npBgB) {
      dom.npBgB.classList.remove("is-visible");
      dom.npBgB.style.backgroundImage = "none";
    }
    state.activeBgLayer = "a";
    return;
  }

  const nextIsB = state.activeBgLayer === "a";
  const incoming = nextIsB ? dom.npBgB : dom.npBgA;
  const outgoing = nextIsB ? dom.npBgA : dom.npBgB;

  incoming.style.backgroundImage = `url("${artworkUrl}")`;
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
  const fallback = ["#F56310", "#D95500", "#FF8C42"];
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

function updateGoogleLyricsLink(song) {
  if (!dom.lyricsGoogleBtn || !song) return;
  const query = `${song.title || ""} ${song.artist || ""} lyrics`.replace(/\s+/g, " ").trim();
  dom.lyricsGoogleBtn.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

function updateAppleMusicLink(song) {
  if (!dom.npAppleLink) return;
  if (song?.trackViewUrl) {
    dom.npAppleLink.href = song.trackViewUrl;
    dom.npAppleLink.hidden = false;
    return;
  }
  dom.npAppleLink.hidden = true;
  dom.npAppleLink.removeAttribute("href");

  if (song?.source === "itunes" && /^\d+$/.test(String(song.id || ""))) {
    const songId = song.id;
    lookupItunesCached({ id: songId, entity: "song" })
      .then((results) => {
        const hit = (results || []).find(
          (r) => String(r.trackId) === String(songId) && r.trackViewUrl
        );
        if (hit?.trackViewUrl && state.currentSong?.id === songId) {
          song.trackViewUrl = hit.trackViewUrl;
          dom.npAppleLink.href = hit.trackViewUrl;
          dom.npAppleLink.hidden = false;
        }
      })
      .catch(() => { });
  }
}

function updateNowPlayingUI(song) {
  dom.miniPlayer.classList.remove("is-hidden");
  bindCoverElement(dom.miniThumb, dom.miniThumbWrap, song, { size: 300 });
  dom.miniTitle.textContent = song.title;
  dom.miniArtist.textContent = song.artist;

  if (dom.dpCoverImg && dom.dpCoverWrap) {
    bindCoverElement(dom.dpCoverImg, dom.dpCoverWrap, song, { size: 300 });
  }
  if (dom.dpTitle) dom.dpTitle.textContent = song.title;
  if (dom.dpArtist) dom.dpArtist.textContent = song.artist;
  if (dom.rpTitle) dom.rpTitle.textContent = song.title;
  if (dom.rpArtist) dom.rpArtist.textContent = song.artist;

  const bgCoverSize = isLowEndDevice() ? 300 : 600;
  const bgCover = getPrimaryCoverUrl(song, bgCoverSize);
  const primaryCover = getPrimaryCoverUrl(song, 600);
  crossfadeBackgroundArtwork(bgCover);
  extractPaletteFromArtwork(primaryCover, song.id);
  syncPlaybackVisualState();
  bindCoverElement(dom.npCoverImg, dom.npCoverStage, song, { size: 600 });
  dom.npTitle.textContent = song.title;
  dom.npArtist.textContent = song.artist;
  if (song.album) {
    dom.npAlbum.textContent = song.album;
    dom.npAlbum.hidden = false;
  } else {
    dom.npAlbum.textContent = "";
    dom.npAlbum.hidden = true;
  }

  updateAppleMusicLink(song);
  updateGoogleLyricsLink(song);
  updateYouTubeAttribution("", "", "");

  const saved = isFavorited(song.id);
  dom.npFavBtn.classList.toggle("is-favorited", saved);
  dom.npFavBtn.setAttribute("aria-pressed", String(saved));
  dom.dpFavBtn?.classList.toggle("is-favorited", saved);
  dom.dpFavBtn?.setAttribute("aria-pressed", String(saved));

  dom.miniProgressFill.style.width = "0%";
  dom.npSeekFill.style.width = "0%";
  dom.npSeekBar.setAttribute("aria-valuenow", "0");
  dom.npCurrentTime.textContent = "0:00";
  dom.npTotalTime.textContent = "0:00";
  if (dom.dpSeekFill) dom.dpSeekFill.style.width = "0%";
  dom.dpSeekBar?.setAttribute("aria-valuenow", "0");
  if (dom.dpCurrentTime) dom.dpCurrentTime.textContent = "0:00";
  if (dom.dpTotalTime) dom.dpTotalTime.textContent = "0:00";

  renderDesktopQueue();
  syncRightPanelView();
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
  syncPlaybackVisualState();
  setNowPlayingMode(state.npMode, { persist: false });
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
  syncPlaybackVisualState();
  syncRightPanelView();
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
      state.previewAudio.play().catch(() => { });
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
  if (dom.dpPlayBtn) {
    dom.dpPlayBtn.innerHTML = markup;
    dom.dpPlayBtn.setAttribute("aria-label", label);
  }
  syncPlaybackVisualState();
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
    if (dom.dpSeekFill) dom.dpSeekFill.style.width = `${pct}%`;
    dom.dpSeekBar?.setAttribute("aria-valuenow", String(Math.round(pct)));
  }
  const curStr = formatTime(current);
  const totStr = formatTime(duration);
  dom.npCurrentTime.textContent = curStr;
  dom.npTotalTime.textContent = totStr;
  if (dom.dpCurrentTime) dom.dpCurrentTime.textContent = curStr;
  if (dom.dpTotalTime) dom.dpTotalTime.textContent = totStr;
}

function handleSeekClick(event, barEl = dom.npSeekBar) {
  const { duration } = getActivePlaybackTimes();
  if (duration <= 0 || !barEl) return;
  const rect = barEl.getBoundingClientRect();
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

  if (dom.lyricsToolbar) dom.lyricsToolbar.hidden = !ENABLE_LYRICS;
  if (dom.lyricsScrollContainer) dom.lyricsScrollContainer.hidden = !ENABLE_LYRICS;
  if (dom.lyricsGoogleCard) dom.lyricsGoogleCard.hidden = ENABLE_LYRICS;
  if (!ENABLE_LYRICS) {
    if (dom.lyricsRetryForm) dom.lyricsRetryForm.hidden = true;
    if (dom.lyricsPasteForm) dom.lyricsPasteForm.hidden = true;
  }

  if (!ENABLE_LYRICS) {
    stopLyricsPolling();
    if (mode === "lyrics" && state.currentSong) {
      updateGoogleLyricsLink(state.currentSong);
    }
    return;
  }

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
  if (!ENABLE_LYRICS) return;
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
  if (dom.lyricsPasteForm) dom.lyricsPasteForm.hidden = true;
  if (dom.lyricsPasteInput) dom.lyricsPasteInput.value = "";
  if (song?.isYouTubeDirect && song?.showYtBadge !== false) {
    showUnavailableLyrics("Lyrics search for YouTube songs");
    return;
  }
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
  if (!ENABLE_LYRICS) return;
  if (song?.isYouTubeDirect && song?.showYtBadge !== false && overrideTrack === null) {
    showUnavailableLyrics("Lyrics search for YouTube songs");
    return;
  }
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

function applyPastedLyrics(song, rawText) {
  if (!song || !rawText) return;
  const parsed = parseLrcLyrics(rawText);
  const candidate =
    parsed.length > 0
      ? {
        id: `paste_${Date.now()}`,
        trackName: song.title,
        duration: getTargetVideoDuration(song) || 0,
        syncedLyrics: rawText,
        plainLyrics: "",
      }
      : {
        id: `paste_${Date.now()}`,
        trackName: song.title,
        duration: getTargetVideoDuration(song) || 0,
        syncedLyrics: "",
        plainLyrics: rawText,
      };

  const list = [candidate];
  state.lyrics.rawCandidates = list;
  try {
    localStorage.setItem(`${LYRICS_CACHE_PREFIX}${song.id}`, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
  if (dom.lyricsPasteForm) dom.lyricsPasteForm.hidden = true;
  selectAndRenderLyrics(list, song);
  showToast("Lyrics applied");
}

function showUnavailableLyrics(message = "Lyrics not available for this song") {
  stopLyricsPolling();
  state.lyrics.status = "empty";
  dom.offsetControl.hidden = true;
  dom.lyricsTimingNote.hidden = true;
  dom.lyricsStatusLabel.textContent = "No lyrics found";
  dom.lyricsRetryForm.hidden = false;
  if (dom.lyricsPasteForm) dom.lyricsPasteForm.hidden = true;

  const song = state.currentSong;
  const googleQuery = song
    ? `${song.title || ""} ${song.artist || ""} lyrics`.replace(/\s+/g, " ").trim()
    : "lyrics";
  const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(googleQuery)}`;

  dom.lyricsContent.innerHTML = "";
  const box = document.createElement("div");
  box.className = "lyrics-empty-msg";
  const text = document.createElement("p");
  text.className = "muted-copy";
  text.textContent = message;
  const btn = document.createElement("a");
  btn.className = "accent-pill-btn";
  btn.href = googleUrl;
  btn.target = "_blank";
  btn.rel = "noopener";
  btn.textContent = "Search lyrics on Google";
  box.append(text, btn);
  dom.lyricsContent.appendChild(box);
}

function startLyricsPolling() {
  stopLyricsPolling();
  if (!ENABLE_LYRICS) return;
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
  if (!ENABLE_LYRICS || state.npMode !== "lyrics" || state.lyrics.status !== "synced") return;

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
