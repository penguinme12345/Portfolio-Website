import { inject } from '@vercel/analytics';

// Initialize Vercel Web Analytics
inject();

const DEFAULT_WALLPAPER = "assets/images/wallpapers/wallpaper2.jpg";
const SETTINGS_STORAGE_KEY = "portfolio_desktop_settings_v1";
const EXPLORATION_STORAGE_KEY = "portfolio_desktop_exploration_v1";
const BONUS_MESSAGES = [
  "Fast UI systems are won by milliseconds: small interaction latency changes perception a lot.",
  "My favorite build loop: design first, instrument second, optimize third.",
  "I treat project UX like game design: every click should have a clear reward.",
  "Strong portfolios feel like products, not slides. Interaction depth matters.",
  "Hidden detail: most polished desktop clones succeed because state transitions are consistent."
];
const LOL_DEMO_DEFAULTS = {
  champion: "ahri",
  role: "MID",
  gameLength: 31,
  goldLead: 650,
  deaths: 4,
  vision: 58,
  objectives: 54,
  consistency: 68
};
const LOL_CHAMPION_PROFILES = {
  ahri: { playmaking: 8, scaling: 6, control: 7 },
  akali: { playmaking: 10, scaling: 6, control: 5 },
  anivia: { playmaking: 5, scaling: 8, control: 10 },
  annie: { playmaking: 7, scaling: 7, control: 7 },
  "aurelion-sol": { playmaking: 6, scaling: 10, control: 7 },
  azir: { playmaking: 7, scaling: 9, control: 8 },
  cassiopeia: { playmaking: 6, scaling: 9, control: 8 },
  diana: { playmaking: 8, scaling: 7, control: 6 },
  ekko: { playmaking: 9, scaling: 7, control: 6 },
  fizz: { playmaking: 10, scaling: 5, control: 4 },
  galio: { playmaking: 7, scaling: 6, control: 9 },
  irelia: { playmaking: 9, scaling: 6, control: 5 },
  "lee-sin": { playmaking: 9, scaling: 4, control: 6 },
  jinx: { playmaking: 6, scaling: 9, control: 5 },
  katarina: { playmaking: 10, scaling: 6, control: 4 },
  leblanc: { playmaking: 10, scaling: 5, control: 5 },
  lissandra: { playmaking: 7, scaling: 7, control: 9 },
  lux: { playmaking: 6, scaling: 7, control: 8 },
  malzahar: { playmaking: 6, scaling: 8, control: 9 },
  neeko: { playmaking: 7, scaling: 7, control: 8 },
  ornn: { playmaking: 5, scaling: 8, control: 8 },
  orianna: { playmaking: 6, scaling: 8, control: 9 },
  pantheon: { playmaking: 8, scaling: 5, control: 6 },
  qiyana: { playmaking: 10, scaling: 6, control: 5 },
  ryze: { playmaking: 6, scaling: 9, control: 8 },
  swain: { playmaking: 6, scaling: 8, control: 8 },
  sylas: { playmaking: 9, scaling: 7, control: 6 },
  talon: { playmaking: 10, scaling: 5, control: 4 },
  thresh: { playmaking: 8, scaling: 5, control: 9 },
  veigar: { playmaking: 5, scaling: 10, control: 8 },
  vex: { playmaking: 7, scaling: 7, control: 8 },
  viktor: { playmaking: 6, scaling: 8, control: 7 },
  yasuo: { playmaking: 9, scaling: 7, control: 5 },
  yone: { playmaking: 9, scaling: 8, control: 5 },
  zed: { playmaking: 10, scaling: 6, control: 4 },
  zoe: { playmaking: 8, scaling: 7, control: 7 }
};
const LOL_ROLE_MODIFIERS = {
  TOP: { objective: 2, vision: 0, deaths: 0 },
  JUNGLE: { objective: 7, vision: 2, deaths: 0 },
  MID: { objective: 2, vision: 1, deaths: 0 },
  ADC: { objective: 1, vision: 0, deaths: -1 },
  SUPPORT: { objective: 3, vision: 8, deaths: 0 }
};
const WORD_DEFAULT_HTML = "<p><br></p>";
const EXPLORER_ROOT_ID = "my-pc";
const EXPLORER_TIMESTAMP = "2026-03-27 10:31 PM";
const CONTEXT_SIDEBAR_WINDOWS = new Set(["myPcWindow", "codingWindow", "solidworksWindow"]);
const DESKTOP_BREAKPOINT = 820;
const EXPLORER_APP_LIBRARY = [
  {
    id: "my-pc-app",
    name: "My PC.exe",
    size: "6 KB",
    modified: "2026-03-27 10:42 PM",
    action: { type: "open-window", windowId: "myPcWindow" },
    folderPath: ["program-files", "portfolio-core"]
  },
  {
    id: "about-app",
    name: "About Me.exe",
    size: "4 KB",
    modified: "2026-03-27 10:36 PM",
    action: { type: "open-window", windowId: "aboutWindow" },
    folderPath: ["program-files", "portfolio-core"]
  },
  {
    id: "contact-app",
    name: "Contact Me.exe",
    size: "4 KB",
    modified: "2026-03-27 10:37 PM",
    action: { type: "open-window", windowId: "contactWindow" },
    folderPath: ["program-files", "portfolio-core"]
  },
  {
    id: "settings-app",
    name: "Settings.exe",
    size: "3 KB",
    modified: "2026-03-27 10:34 PM",
    action: { type: "open-window", windowId: "settingsWindow" },
    folderPath: ["program-files", "portfolio-core"]
  },
  {
    id: "vscode-app",
    name: "VSCode.exe",
    size: "9 KB",
    modified: "2026-03-27 10:40 PM",
    action: { type: "open-window", windowId: "codingWindow" },
    folderPath: ["program-files", "development-tools"]
  },
  {
    id: "chrome-app",
    name: "Chrome.exe",
    size: "6 KB",
    modified: "2026-03-27 10:38 PM",
    action: { type: "open-window", windowId: "githubWindow" },
    folderPath: ["program-files", "development-tools"]
  },
  {
    id: "lol-demo-app",
    name: "LoL Demo.exe",
    size: "7 KB",
    modified: "2026-03-27 10:43 PM",
    action: { type: "open-window", windowId: "codingWindow", workspace: "lol-demo" },
    folderPath: ["program-files", "game-demos"]
  },
  {
    id: "finance-app",
    name: "Finance Tracker.exe",
    size: "8 KB",
    modified: "2026-03-27 10:44 PM",
    action: { type: "open-window", windowId: "financeWindow" },
    folderPath: ["program-files", "productivity"]
  },
  {
    id: "word-app",
    name: "Word.exe",
    size: "5 KB",
    modified: "2026-03-27 10:33 PM",
    action: { type: "open-window", windowId: "detailWindow" },
    folderPath: ["program-files", "productivity"]
  },
  {
    id: "spreadsheet-app",
    name: "Spreadsheet.exe",
    size: "5 KB",
    modified: "2026-03-27 10:33 PM",
    action: { type: "open-window", windowId: "solidworksWindow" },
    folderPath: ["program-files", "productivity"]
  }
];

const PORTFOLIO_ASSISTANT_SUGGESTIONS = [
  "What makes the LoL tracker different?",
  "Which projects use machine learning?",
  "Compare the LoL tracker and Civ simulator",
  "Open my Google Docs website"
];
const PORTFOLIO_ASSISTANT_STOPWORDS = new Set([
  "a",
  "an",
  "and",
  "any",
  "about",
  "can",
  "for",
  "from",
  "how",
  "i",
  "if",
  "in",
  "is",
  "it",
  "me",
  "my",
  "of",
  "on",
  "or",
  "open",
  "launch",
  "go",
  "please",
  "app",
  "show",
  "site",
  "settings",
  "tell",
  "the",
  "this",
  "to",
  "website",
  "what",
  "which",
  "who",
  "with",
  "your"
]);

const state = {
  data: null,
  currentWallpaper: DEFAULT_WALLPAPER,
  windows: [
    "myPcWindow",
    "aboutWindow",
    "codingWindow",
    "financeWindow",
    "solidworksWindow",
    "githubWindow",
    "contactWindow",
    "portfolioAiWindow",
    "detailWindow",
    "settingsWindow",
    "bonusWindow"
  ],
  activeCodingFilter: {
    text: "",
    tool: "all",
    sort: "featured"
  },
  codingWorkspace: "projects",
  codingView: "cards",
  aboutMode: "overview",
  explorer: {
    path: [EXPLORER_ROOT_ID],
    history: [[EXPLORER_ROOT_ID]],
    historyIndex: 0,
    selectedEntryId: null,
    search: "",
    root: null,
    sortBy: "name",
    sortDirection: "asc",
    nextCustomId: 1,
    contextEntryId: null,
    dragEntryId: null,
    renamingId: null,
    renameDraft: "",
    clipboard: null,
    renameNeedsFocus: false,
    lastPrimaryClickEntryId: null,
    lastPrimaryClickAt: 0
  },
  selectedCodingProjectId: null,
  lolDemo: { ...LOL_DEMO_DEFAULTS },
  solidworksSort: "newest",
  activeWindowId: null,
  word: {
    openMenu: null,
    zoom: 1,
    documentName: "Untitled document",
    spellcheck: true,
    showRuler: true,
    showPrintLayout: true,
    showNonPrinting: false,
    landscape: false,
    tablePicker: {
      open: false,
      rows: 1,
      cols: 1,
      visibleRows: 5,
      visibleCols: 5,
      max: 15
    }
  },
  preferences: {
    windowGlow: true,
    largeText: false
  },
  portfolioAssistant: {
    messages: [],
    isLoading: false,
    initialized: false,
    repoKnowledge: {},
    context: {
      activeProjectId: "",
      lastIntent: "",
      lastQuery: ""
    }
  },
  windowTriggers: new Map(),
  startupWindowToOpen: "aboutWindow",
  exploration: {
    visitedWindows: [],
    bonusUnlocked: false,
    revealedCount: 0
  },
  calendarCursor: new Date(),
  feedbackTimer: null,
  zIndex: 50
};

const els = {
  wallpaper: document.getElementById("wallpaper"),
  desktopShell: document.getElementById("desktopShell"),
  desktopPlayground: document.getElementById("desktopPlayground"),
  physicsCanvas: document.getElementById("physicsCanvas"),
  physicsReset: document.getElementById("physicsReset"),
  lockScreen: document.getElementById("lockScreen"),
  unlockButton: document.getElementById("unlockButton"),
  lockScreenTime: document.getElementById("lockScreenTime"),
  lockScreenDate: document.getElementById("lockScreenDate"),
  startButton: document.getElementById("startButton"),
  startMenu: document.getElementById("startMenu"),
  startSearch: document.getElementById("startSearch"),
  taskbarSearchButton: document.getElementById("taskbarSearchButton"),
  taskbarClock: document.getElementById("taskbarClock"),
  calendarPopover: document.getElementById("calendarPopover"),
  calendarMonthLabel: document.getElementById("calendarMonthLabel"),
  calendarFullDate: document.getElementById("calendarFullDate"),
  calendarGrid: document.getElementById("calendarGrid"),
  calendarPrevious: document.getElementById("calendarPrevious"),
  calendarNext: document.getElementById("calendarNext"),
  calendarToday: document.getElementById("calendarToday"),
  desktopStatus: document.getElementById("desktopStatus"),
  taskbarWindows: document.getElementById("taskbarWindows"),
  desktopContextMenu: document.getElementById("desktopContextMenu"),
  aboutSummary: document.getElementById("aboutSummary"),
  aboutHighlights: document.getElementById("aboutHighlights"),
  profileQuickFacts: document.getElementById("profileQuickFacts"),
  aboutModePanel: document.getElementById("aboutModePanel"),
  aboutResumeLink: document.getElementById("aboutResumeLink"),
  aboutContactButton: document.getElementById("aboutContactButton"),
  aboutLinkedinLink: document.getElementById("aboutLinkedinLink"),
  aboutGithubLink: document.getElementById("aboutGithubLink"),
  bonusDesktopIcon: document.getElementById("bonusDesktopIcon"),
  bonusRevealButton: document.getElementById("bonusRevealButton"),
  bonusMessageText: document.getElementById("bonusMessageText"),
  bonusMessageCard: document.getElementById("bonusMessageCard"),
  explorerBreadcrumb: document.getElementById("explorerBreadcrumb"),
  explorerRows: document.getElementById("explorerRows"),
  explorerSearch: document.getElementById("explorerSearch"),
  explorerBackButton: document.getElementById("explorerBackButton"),
  explorerUpButton: document.getElementById("explorerUpButton"),
  explorerRefreshButton: document.getElementById("explorerRefreshButton"),
  explorerSortButton: document.getElementById("explorerSortButton"),
  explorerContextMenu: document.getElementById("explorerContextMenu"),
  explorerItemContextMenu: document.getElementById("explorerItemContextMenu"),
  explorerSortSubmenu: document.getElementById("explorerSortSubmenu"),
  explorerNewSubmenu: document.getElementById("explorerNewSubmenu"),
  explorerItemCount: document.getElementById("explorerItemCount"),
  explorerPathLabel: document.getElementById("explorerPathLabel"),
  codingProjectsWorkspace: document.getElementById("codingProjectsWorkspace"),
  lolDemoWorkspace: document.getElementById("lolDemoWorkspace"),
  codingProjectsGrid: document.getElementById("codingProjectsGrid"),
  codingPreviewPanel: document.getElementById("codingPreviewPanel"),
  codingResultMeta: document.getElementById("codingResultMeta"),
  codingCardsView: document.getElementById("codingCardsView"),
  codingListView: document.getElementById("codingListView"),
  solidworksProjectsGrid: document.getElementById("solidworksProjectsGrid"),
  solidworksSummary: document.getElementById("solidworksSummary"),
  solidworksTableBody: document.getElementById("solidworksTableBody"),
  sortCodingProjects: document.getElementById("sortCodingProjects"),
  solidworksSort: document.getElementById("solidworksSort"),
  filterTools: document.getElementById("filterTools"),
  searchProjects: document.getElementById("searchProjects"),
  lolDemoChampion: document.getElementById("lolDemoChampion"),
  lolDemoRole: document.getElementById("lolDemoRole"),
  lolDemoGameLength: document.getElementById("lolDemoGameLength"),
  lolDemoGameLengthValue: document.getElementById("lolDemoGameLengthValue"),
  lolDemoGoldLead: document.getElementById("lolDemoGoldLead"),
  lolDemoGoldLeadValue: document.getElementById("lolDemoGoldLeadValue"),
  lolDemoDeaths: document.getElementById("lolDemoDeaths"),
  lolDemoDeathsValue: document.getElementById("lolDemoDeathsValue"),
  lolDemoVision: document.getElementById("lolDemoVision"),
  lolDemoVisionValue: document.getElementById("lolDemoVisionValue"),
  lolDemoObjectives: document.getElementById("lolDemoObjectives"),
  lolDemoObjectivesValue: document.getElementById("lolDemoObjectivesValue"),
  lolDemoConsistency: document.getElementById("lolDemoConsistency"),
  lolDemoConsistencyValue: document.getElementById("lolDemoConsistencyValue"),
  lolDemoRunButton: document.getElementById("lolDemoRunButton"),
  lolDemoResetButton: document.getElementById("lolDemoResetButton"),
  lolDemoScoreRing: document.getElementById("lolDemoScoreRing"),
  lolDemoScoreValue: document.getElementById("lolDemoScoreValue"),
  lolDemoConfidence: document.getElementById("lolDemoConfidence"),
  lolDemoWinProbLabel: document.getElementById("lolDemoWinProbLabel"),
  lolDemoWinProbFill: document.getElementById("lolDemoWinProbFill"),
  lolDemoFocusGoal: document.getElementById("lolDemoFocusGoal"),
  lolDemoRecommendations: document.getElementById("lolDemoRecommendations"),
  lolDemoTrendBars: document.getElementById("lolDemoTrendBars"),
  lolDemoEventFeed: document.getElementById("lolDemoEventFeed"),
  wordMenuShell: document.getElementById("wordMenuShell"),
  wordMenuBar: document.getElementById("wordMenuBar"),
  wordMenuLayer: document.getElementById("wordMenuLayer"),
  wordDocTitle: document.getElementById("wordDocTitle"),
  wordToolbarRow: document.getElementById("wordToolbarRow"),
  wordToolbarZoom: document.getElementById("wordToolbarZoom"),
  wordToolbarStyle: document.getElementById("wordToolbarStyle"),
  wordToolbarFont: document.getElementById("wordToolbarFont"),
  wordToolbarFontSize: document.getElementById("wordToolbarFontSize"),
  wordInsertMenu: document.getElementById("wordInsertMenu"),
  wordInsertTableItem: document.getElementById("wordInsertTableItem"),
  wordTablePicker: document.getElementById("wordTablePicker"),
  wordTablePickerGrid: document.getElementById("wordTablePickerGrid"),
  wordTablePickerSize: document.getElementById("wordTablePickerSize"),
  wordEditor: document.getElementById("wordEditor"),
  wordCanvas: document.getElementById("wordCanvas"),
  wordFileInput: document.getElementById("wordFileInput"),
  wordStatusMessage: document.getElementById("wordStatusMessage"),
  wordStatusStats: document.getElementById("wordStatusStats"),
  wordStatusZoom: document.getElementById("wordStatusZoom"),
  githubLink: document.getElementById("githubLink"),
  githubQuickLinks: document.getElementById("githubQuickLinks"),
  githubFeaturedLinks: document.getElementById("githubFeaturedLinks"),
  portfolioAiWindow: document.getElementById("portfolioAiWindow"),
  aiSearchSuggestions: document.getElementById("aiSearchSuggestions"),
  aiSearchMessages: document.getElementById("aiSearchMessages"),
  aiSearchForm: document.getElementById("aiSearchForm"),
  aiSearchInput: document.getElementById("aiSearchInput"),
  aiSearchSend: document.getElementById("aiSearchSend"),
  aiSearchStatus: document.getElementById("aiSearchStatus"),
  emailLink: document.getElementById("emailLink"),
  linkedinLink: document.getElementById("linkedinLink"),
  contactGithubLink: document.getElementById("contactGithubLink"),
  resumeLink: document.getElementById("resumeLink"),
  emailSocialLink: document.getElementById("emailSocialLink"),
  linkedinSocialLink: document.getElementById("linkedinSocialLink"),
  githubSocialLink: document.getElementById("githubSocialLink"),
  contactSideLinkedinLink: document.getElementById("contactSideLinkedinLink"),
  contactSideGithubLink: document.getElementById("contactSideGithubLink"),
  copyEmailButton: document.getElementById("copyEmailButton"),
  contactToast: document.getElementById("contactToast"),
  startUserName: document.getElementById("startUserName"),
  startEmailLink: document.getElementById("startEmailLink"),
  startLinkedinLink: document.getElementById("startLinkedinLink"),
  startGithubLink: document.getElementById("startGithubLink"),
  powerButton: document.getElementById("powerButton"),
  wallpaperPicker: document.getElementById("wallpaperPicker"),
  toggleWindowGlow: document.getElementById("toggleWindowGlow"),
  toggleLargeText: document.getElementById("toggleLargeText")
};

init();

async function init() {
  loadSavedPreferences();
  loadExplorationState();
  applyPreferenceClasses();
  syncPreferenceControls();
  syncBonusVisibility();
  enhanceUiSemantics();

  setWallpaper(state.currentWallpaper);
  bindWindowButtons();
  bindStartMenu();
  bindCalendar();
  bindStartSearch();
  bindDesktopPhysicsPlayground();
  bindPhysicsMicroInteractions();
  bindWindowDragging();
  bindWindowResizing();
  bindGlobalShortcuts();
  bindLockScreen();
  bindContextMenu();
  bindAboutControls();
  bindExplorerControls();
  bindWallpaperPicker();
  bindSearchAndFilter();
  bindCodingWorkspaceTabs();
  bindCodingControls();
  bindLolDemoControls();
  bindSolidworksControls();
  bindWordAppControls();
  bindContactActions();
  bindSettingsToggles();
  bindPortfolioAssistantControls();
  bindBonusInteractions();
  startClocks();
  syncLolDemoControlsFromState();
  updateCodingWorkspace();
  runLolDemoAnalysis();
  initializeExplorerData();
  renderExplorer();

  try {
    const response = await fetch("./data/projects.json");
    if (!response.ok) {
      throw new Error("Project data fetch failed");
    }

    state.data = await response.json();
    hydrateProfile();
    populateAboutHighlights();
    renderAboutModePanel();
    populateToolFilter();
    renderCodingProjects();
    renderSolidworksProjects();
    renderGithubQuickLinks();
    showDefaultProject();
    initializePortfolioAssistant();
    initializeExplorerData();
    renderExplorer();
  } catch (error) {
    renderDataError();
  }

  updateWindowButtons();
  openStartupWindowIfReady();
}

function loadSavedPreferences() {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) {
      return;
    }

    const saved = JSON.parse(raw);
    state.preferences.windowGlow = Boolean(saved.windowGlow);
    state.preferences.largeText = Boolean(saved.largeText);
  } catch (error) {
    // Keep defaults when local storage is unavailable or malformed.
  }
}

function savePreferences() {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(state.preferences));
  } catch (error) {
    // Ignore write failures in restricted contexts.
  }
}

function loadExplorationState() {
  try {
    const raw = localStorage.getItem(EXPLORATION_STORAGE_KEY);
    if (!raw) {
      return;
    }

    const saved = JSON.parse(raw);
    const visited = Array.isArray(saved.visitedWindows) ? saved.visitedWindows.filter((item) => typeof item === "string") : [];
    state.exploration.visitedWindows = visited;
    state.exploration.bonusUnlocked = Boolean(saved.bonusUnlocked);
    state.exploration.revealedCount = Number.isFinite(Number(saved.revealedCount)) ? Number(saved.revealedCount) : 0;
  } catch (error) {
    // Ignore malformed exploration data and keep defaults.
  }
}

function saveExplorationState() {
  try {
    localStorage.setItem(
      EXPLORATION_STORAGE_KEY,
      JSON.stringify({
        visitedWindows: state.exploration.visitedWindows,
        bonusUnlocked: state.exploration.bonusUnlocked,
        revealedCount: state.exploration.revealedCount
      })
    );
  } catch (error) {
    // Ignore write failures in restricted contexts.
  }
}

function getExplorationTargetWindows() {
  const targets = new Set();
  document.querySelectorAll(".desktop-icon[data-open-window]:not(.desktop-icon-secret)").forEach((icon) => {
    const windowId = icon.getAttribute("data-open-window");
    if (windowId) {
      targets.add(windowId);
    }
  });
  return Array.from(targets);
}

function syncBonusVisibility() {
  if (!els.bonusDesktopIcon) {
    return;
  }
  els.bonusDesktopIcon.hidden = !state.exploration.bonusUnlocked;
}

function unlockBonusIfEligible() {
  if (state.exploration.bonusUnlocked) {
    return;
  }

  const targetWindows = getExplorationTargetWindows();
  if (!targetWindows.length) {
    return;
  }

  const allVisited = targetWindows.every((windowId) => state.exploration.visitedWindows.includes(windowId));
  if (!allVisited) {
    return;
  }

  state.exploration.bonusUnlocked = true;
  saveExplorationState();
  syncBonusVisibility();
  els.bonusDesktopIcon?.classList.add("is-unlocked");
  window.setTimeout(() => {
    els.bonusDesktopIcon?.classList.remove("is-unlocked");
  }, 1400);
}

function markWindowVisited(windowId) {
  if (!windowId) {
    return;
  }

  if (!state.exploration.visitedWindows.includes(windowId)) {
    state.exploration.visitedWindows.push(windowId);
    saveExplorationState();
  }

  unlockBonusIfEligible();
}

function applyPreferenceClasses() {
  document.body.classList.toggle("enhanced-glow", state.preferences.windowGlow);
  document.body.classList.toggle("large-text-mode", state.preferences.largeText);
}

function syncPreferenceControls() {
  if (els.toggleWindowGlow) {
    els.toggleWindowGlow.checked = state.preferences.windowGlow;
  }
  if (els.toggleLargeText) {
    els.toggleLargeText.checked = state.preferences.largeText;
  }
}

function bindWindowButtons() {
  const handleOpenWindowTrigger = (button) => {
    const windowId = button.getAttribute("data-open-window");
    const targetWindow = document.getElementById(windowId);
    if (!targetWindow) {
      return;
    }

    const isLauncher = button.matches(
      ".desktop-icon, .quick-launch-button, .tray-icon-button, .start-entry, .start-tile, .mobile-dock-nav [data-open-window]"
    );
    const previousWorkspace = state.codingWorkspace;
    const targetWorkspace =
      button.getAttribute("data-open-coding-workspace") || (windowId === "codingWindow" && isLauncher ? "projects" : "");

    if (targetWorkspace) {
      state.codingWorkspace = targetWorkspace;
      updateCodingWorkspace();
    }

    const changedWorkspace = windowId === "codingWindow" && targetWorkspace && targetWorkspace !== previousWorkspace;
    if (isLauncher && !changedWorkspace) {
      toggleWindowFromLauncher(windowId, button);
      return;
    }

    openWindow(windowId, { trigger: button });
  };

  document.querySelectorAll("[data-open-window]").forEach((button) => {
    const openMode = button.getAttribute("data-open-mode") || "click";
    if (openMode === "dblclick") {
      button.addEventListener("dblclick", () => {
        handleOpenWindowTrigger(button);
      });

      button.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpenWindowTrigger(button);
        }
      });
      return;
    }

    button.addEventListener("click", () => {
      handleOpenWindowTrigger(button);
    });
  });

  document.querySelectorAll(".minimize-window").forEach((button) => {
    button.addEventListener("click", () => {
      minimizeWindow(button.closest(".window")?.id || button.getAttribute("data-close-window"));
    });
  });

  document.querySelectorAll(".close-window").forEach((button) => {
    button.addEventListener("click", () => {
      closeWindow(button.closest(".window")?.id || button.getAttribute("data-close-window"));
    });
  });

  document.querySelectorAll("[data-fullscreen-window]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleWindowFullscreenById(button.getAttribute("data-fullscreen-window"));
    });
  });

  document.querySelectorAll(".window").forEach((windowEl) => {
    windowEl.addEventListener("pointerdown", () => {
      bringWindowToFront(windowEl);
    });
  });
}

function bindStartMenu() {
  if (!els.startButton || !els.startMenu) {
    return;
  }

  const startLaunchers = [els.startButton, document.getElementById("mobileAppsButton")].filter(Boolean);

  startLaunchers.forEach((launcher) => {
    launcher.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleStartMenu();
    });
  });

  els.startMenu.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  els.powerButton?.addEventListener("click", () => {
    lockDesktop();
  });

  document.addEventListener("click", () => {
    closeStartMenu();
    closeCalendar();
    hideContextMenu();
    hideExplorerMenus();
  });
}

function bindCalendar() {
  if (!els.taskbarClock || !els.calendarPopover) {
    return;
  }

  els.taskbarClock.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpening = els.calendarPopover.hidden;
    closeStartMenu();
    els.calendarPopover.hidden = !isOpening;
    els.taskbarClock.setAttribute("aria-expanded", String(isOpening));
    if (isOpening) {
      state.calendarCursor = new Date();
      renderCalendar();
    }
  });

  els.calendarPopover.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  els.calendarPrevious?.addEventListener("click", () => {
    state.calendarCursor = new Date(state.calendarCursor.getFullYear(), state.calendarCursor.getMonth() - 1, 1);
    renderCalendar();
  });

  els.calendarNext?.addEventListener("click", () => {
    state.calendarCursor = new Date(state.calendarCursor.getFullYear(), state.calendarCursor.getMonth() + 1, 1);
    renderCalendar();
  });

  els.calendarToday?.addEventListener("click", () => {
    state.calendarCursor = new Date();
    renderCalendar();
  });
}

function renderCalendar() {
  if (!els.calendarGrid || !els.calendarMonthLabel || !els.calendarFullDate) {
    return;
  }

  const cursor = state.calendarCursor;
  const today = new Date();
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  els.calendarMonthLabel.textContent = cursor.toLocaleDateString([], { month: "long", year: "numeric" });
  els.calendarFullDate.textContent = today.toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric"
  });

  const cells = [];
  for (let index = 0; index < firstWeekday; index += 1) {
    cells.push('<span class="calendar-day is-empty" role="gridcell" aria-hidden="true"></span>');
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
    const label = new Date(year, month, day).toLocaleDateString([], {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    });
    cells.push(
      `<span class="calendar-day${isToday ? " is-today" : ""}" role="gridcell" aria-label="${escapeHtml(label)}"${
        isToday ? ' aria-current="date"' : ""
      }>${day}</span>`
    );
  }

  els.calendarGrid.innerHTML = cells.join("");
}

function closeCalendar() {
  if (!els.calendarPopover || els.calendarPopover.hidden) {
    return;
  }

  els.calendarPopover.hidden = true;
  els.taskbarClock?.setAttribute("aria-expanded", "false");
}

function bindDesktopPhysicsPlayground() {
  const canvas = els.physicsCanvas;
  const playground = els.desktopPlayground;
  const resetButton = els.physicsReset;
  const context = canvas?.getContext("2d", { alpha: true });
  if (!canvas || !playground || !context) {
    return;
  }

  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const palette = [
    { fill: "#171719", stroke: "#171719" },
    { fill: "#27272a", stroke: "#27272a" },
    { fill: "#ffffff", stroke: "#c9c9cd" },
    { fill: "#b8b8bd", stroke: "#a9a9ae" },
    { fill: "#e95141", stroke: "#ce4438" },
    { fill: "#f2bd45", stroke: "#d8a52d" },
    { fill: "#67c759", stroke: "#4fac43" }
  ];
  const pointer = {
    active: false,
    x: 0,
    y: 0,
    previousX: 0,
    previousY: 0,
    velocityX: 0,
    velocityY: 0,
    lastMoveAt: 0
  };

  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let balls = [];
  let frameId = 0;
  let previousFrameAt = performance.now();
  let freeFlightUntil = 0;

  const clampValue = (value, min, max) => Math.min(Math.max(value, min), max);

  function createSeededRandom() {
    let seed = 19052003;
    return () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function colorForBall(index, random) {
    if (index % 13 === 0) return palette[4];
    if (index % 17 === 0) return palette[5];
    if (index % 19 === 0) return palette[6];
    if (index % 5 === 0) return palette[2];
    if (index % 4 === 0) return palette[3];
    return random() > 0.48 ? palette[0] : palette[1];
  }

  function buildCluster() {
    const random = createSeededRandom();
    const count = clampValue(Math.round(width / 18), 24, 34);
    const baseRadius = clampValue(width * 0.025, 11.5, 17);
    const centerX = width / 2;
    const centerY = height / 2 - 3;

    balls = Array.from({ length: count }, (_, index) => {
      const radius = baseRadius * (0.72 + random() * 0.68);
      const angle = index * 2.3999632297 + random() * 0.16;
      const distance = index === 0 ? 0 : baseRadius * 2.06 * Math.sqrt(index);
      const homeX = clampValue(centerX + Math.cos(angle) * distance, radius + 8, width - radius - 8);
      const homeY = clampValue(centerY + Math.sin(angle) * distance * 0.72, radius + 8, height - radius - 8);
      const color = colorForBall(index, random);

      return {
        x: homeX,
        y: homeY,
        homeX,
        homeY,
        radius,
        mass: radius * radius,
        velocityX: motionPreference.matches ? 0 : (random() - 0.5) * 0.18,
        velocityY: motionPreference.matches ? 0 : (random() - 0.5) * 0.18,
        fill: color.fill,
        stroke: color.stroke
      };
    });

    separateOverlaps(5);
  }

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    const nextWidth = Math.max(1, bounds.width);
    const nextHeight = Math.max(1, bounds.height);
    if (Math.abs(nextWidth - width) < 1 && Math.abs(nextHeight - height) < 1 && balls.length) {
      return;
    }

    width = nextWidth;
    height = nextHeight;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    buildCluster();
    drawCluster();
  }

  function separateOverlaps(passes = 1) {
    for (let pass = 0; pass < passes; pass += 1) {
      for (let firstIndex = 0; firstIndex < balls.length; firstIndex += 1) {
        for (let secondIndex = firstIndex + 1; secondIndex < balls.length; secondIndex += 1) {
          const first = balls[firstIndex];
          const second = balls[secondIndex];
          let deltaX = second.x - first.x;
          let deltaY = second.y - first.y;
          let distance = Math.hypot(deltaX, deltaY);
          const minimumDistance = first.radius + second.radius + 1;
          if (distance >= minimumDistance) {
            continue;
          }

          if (distance < 0.01) {
            deltaX = 1;
            deltaY = 0;
            distance = 1;
          }
          const normalX = deltaX / distance;
          const normalY = deltaY / distance;
          const overlap = minimumDistance - distance;
          const totalMass = first.mass + second.mass;
          first.x -= normalX * overlap * (second.mass / totalMass);
          first.y -= normalY * overlap * (second.mass / totalMass);
          second.x += normalX * overlap * (first.mass / totalMass);
          second.y += normalY * overlap * (first.mass / totalMass);
        }
      }
    }
  }

  function resolveCollisions() {
    for (let firstIndex = 0; firstIndex < balls.length; firstIndex += 1) {
      for (let secondIndex = firstIndex + 1; secondIndex < balls.length; secondIndex += 1) {
        const first = balls[firstIndex];
        const second = balls[secondIndex];
        let deltaX = second.x - first.x;
        let deltaY = second.y - first.y;
        let distance = Math.hypot(deltaX, deltaY);
        const minimumDistance = first.radius + second.radius + 0.7;
        if (distance >= minimumDistance) {
          continue;
        }

        if (distance < 0.01) {
          deltaX = 1;
          deltaY = 0;
          distance = 1;
        }
        const normalX = deltaX / distance;
        const normalY = deltaY / distance;
        const overlap = minimumDistance - distance;
        const totalMass = first.mass + second.mass;
        first.x -= normalX * overlap * (second.mass / totalMass);
        first.y -= normalY * overlap * (second.mass / totalMass);
        second.x += normalX * overlap * (first.mass / totalMass);
        second.y += normalY * overlap * (first.mass / totalMass);

        const relativeX = second.velocityX - first.velocityX;
        const relativeY = second.velocityY - first.velocityY;
        const separatingSpeed = relativeX * normalX + relativeY * normalY;
        if (separatingSpeed >= 0) {
          continue;
        }

        const restitution = motionPreference.matches ? 0.28 : 0.72;
        const impulse = (-(1 + restitution) * separatingSpeed) / (1 / first.mass + 1 / second.mass);
        const impulseX = impulse * normalX;
        const impulseY = impulse * normalY;
        first.velocityX -= impulseX / first.mass;
        first.velocityY -= impulseY / first.mass;
        second.velocityX += impulseX / second.mass;
        second.velocityY += impulseY / second.mass;
      }
    }
  }

  function applyPointerForce(ball, timeStep) {
    if (!pointer.active) {
      return;
    }

    let deltaX = ball.x - pointer.x;
    let deltaY = ball.y - pointer.y;
    let distance = Math.hypot(deltaX, deltaY);
    const influenceRadius = 88 + ball.radius;
    if (distance >= influenceRadius) {
      return;
    }

    if (distance < 0.01) {
      deltaX = 1;
      deltaY = 0;
      distance = 1;
    }
    const normalX = deltaX / distance;
    const normalY = deltaY / distance;
    const proximity = 1 - distance / influenceRadius;
    const pointerSpeed = Math.min(18, Math.hypot(pointer.velocityX, pointer.velocityY));
    const motionScale = motionPreference.matches ? 0.28 : 1;
    const force = proximity * (0.58 + pointerSpeed * 0.17) * motionScale * timeStep;
    ball.velocityX += normalX * force + pointer.velocityX * proximity * 0.045 * motionScale;
    ball.velocityY += normalY * force + pointer.velocityY * proximity * 0.045 * motionScale;
  }

  function keepInsideBounds(ball) {
    const restitution = motionPreference.matches ? 0.25 : 0.66;
    if (ball.x - ball.radius < 3) {
      ball.x = ball.radius + 3;
      ball.velocityX = Math.abs(ball.velocityX) * restitution;
    } else if (ball.x + ball.radius > width - 3) {
      ball.x = width - ball.radius - 3;
      ball.velocityX = -Math.abs(ball.velocityX) * restitution;
    }

    if (ball.y - ball.radius < 3) {
      ball.y = ball.radius + 3;
      ball.velocityY = Math.abs(ball.velocityY) * restitution;
    } else if (ball.y + ball.radius > height - 3) {
      ball.y = height - ball.radius - 3;
      ball.velocityY = -Math.abs(ball.velocityY) * restitution;
    }
  }

  function updateCluster(timeStep, frameTime) {
    const isInFreeFlight = frameTime < freeFlightUntil;
    const springStrength = isInFreeFlight ? 0.00008 : motionPreference.matches ? 0.006 : 0.0038;
    const damping = Math.pow(motionPreference.matches ? 0.88 : 0.985, timeStep);

    balls.forEach((ball) => {
      ball.velocityX += (ball.homeX - ball.x) * springStrength * timeStep;
      ball.velocityY += (ball.homeY - ball.y) * springStrength * timeStep;
      applyPointerForce(ball, timeStep);
      ball.velocityX *= damping;
      ball.velocityY *= damping;
      ball.x += ball.velocityX * timeStep;
      ball.y += ball.velocityY * timeStep;
      keepInsideBounds(ball);
    });

    resolveCollisions();
    pointer.velocityX *= 0.72;
    pointer.velocityY *= 0.72;
  }

  function drawCluster() {
    context.clearRect(0, 0, width, height);
    balls.forEach((ball) => {
      context.save();
      context.beginPath();
      context.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      context.shadowColor = "rgba(49, 45, 42, 0.16)";
      context.shadowBlur = 12;
      context.shadowOffsetX = 4;
      context.shadowOffsetY = 7;
      context.fillStyle = ball.fill;
      context.fill();
      context.shadowColor = "transparent";
      context.lineWidth = ball.fill === "#ffffff" ? 1.2 : 0.8;
      context.strokeStyle = ball.stroke;
      context.stroke();
      context.restore();
    });
  }

  function isSceneActive() {
    return (
      window.innerWidth > DESKTOP_BREAKPOINT &&
      !document.hidden &&
      !document.body.classList.contains("has-open-window") &&
      (!els.lockScreen || els.lockScreen.hidden)
    );
  }

  function animate(frameTime) {
    frameId = 0;
    if (!isSceneActive()) {
      return;
    }

    const timeStep = Math.min(1.8, Math.max(0.25, (frameTime - previousFrameAt) / 16.667));
    previousFrameAt = frameTime;
    updateCluster(timeStep, frameTime);
    drawCluster();
    frameId = window.requestAnimationFrame(animate);
  }

  function syncAnimationState() {
    resizeCanvas();
    if (isSceneActive()) {
      if (!frameId) {
        previousFrameAt = performance.now();
        frameId = window.requestAnimationFrame(animate);
      }
      return;
    }

    if (frameId) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    }
  }

  function pointerPosition(event) {
    const bounds = canvas.getBoundingClientRect();
    return {
      x: clampValue(event.clientX - bounds.left, 0, width),
      y: clampValue(event.clientY - bounds.top, 0, height)
    };
  }

  function updatePointer(event) {
    const position = pointerPosition(event);
    const now = performance.now();
    const elapsed = Math.max(8, now - pointer.lastMoveAt);
    const frameScale = 16.667 / elapsed;
    pointer.previousX = pointer.x;
    pointer.previousY = pointer.y;
    pointer.x = position.x;
    pointer.y = position.y;
    pointer.velocityX = (pointer.x - pointer.previousX) * frameScale;
    pointer.velocityY = (pointer.y - pointer.previousY) * frameScale;
    pointer.lastMoveAt = now;
    pointer.active = true;
  }

  function burstAt(x, y, strength = 5.4) {
    const motionScale = motionPreference.matches ? 0.25 : 1;
    balls.forEach((ball) => {
      let deltaX = ball.x - x;
      let deltaY = ball.y - y;
      let distance = Math.hypot(deltaX, deltaY);
      const radius = 170;
      if (distance >= radius) {
        return;
      }
      if (distance < 0.01) {
        deltaX = 1;
        deltaY = 0;
        distance = 1;
      }
      const force = (1 - distance / radius) * strength * motionScale;
      ball.velocityX += (deltaX / distance) * force;
      ball.velocityY += (deltaY / distance) * force;
    });
    syncAnimationState();
  }

  function scatterCluster() {
    const centerX = width / 2;
    const centerY = height / 2;
    const motionScale = motionPreference.matches ? 0.28 : 1;
    balls.forEach((ball, index) => {
      let deltaX = ball.x - centerX;
      let deltaY = ball.y - centerY;
      let distance = Math.hypot(deltaX, deltaY);
      if (distance < 0.01) {
        const fallbackAngle = index * 2.3999632297;
        deltaX = Math.cos(fallbackAngle);
        deltaY = Math.sin(fallbackAngle);
        distance = 1;
      }
      const normalX = deltaX / distance;
      const normalY = deltaY / distance;
      const tangentX = -normalY;
      const tangentY = normalX;
      const speed = (20 + (index % 6) * 1.7) * motionScale;
      const spin = ((index % 3) - 1) * 2.4 * motionScale;
      ball.velocityX += normalX * speed + tangentX * spin;
      ball.velocityY += normalY * speed + tangentY * spin;
    });
    freeFlightUntil = performance.now() + (motionPreference.matches ? 360 : 1450);
    syncAnimationState();
  }

  function resetCluster({ announce = true } = {}) {
    freeFlightUntil = 0;
    balls.forEach((ball) => {
      ball.x = ball.homeX;
      ball.y = ball.homeY;
      ball.velocityX = 0;
      ball.velocityY = 0;
    });
    separateOverlaps(3);
    drawCluster();
    if (announce) {
      announceDesktop("Physics cluster reset.");
    }
  }

  canvas.addEventListener("pointerenter", (event) => {
    const position = pointerPosition(event);
    pointer.x = position.x;
    pointer.y = position.y;
    pointer.previousX = position.x;
    pointer.previousY = position.y;
    pointer.velocityX = 0;
    pointer.velocityY = 0;
    pointer.lastMoveAt = performance.now();
    pointer.active = true;
  });

  canvas.addEventListener("pointermove", updatePointer);
  canvas.addEventListener("pointerleave", () => {
    pointer.active = false;
    pointer.velocityX = 0;
    pointer.velocityY = 0;
  });
  canvas.addEventListener("pointerdown", (event) => {
    updatePointer(event);
    canvas.setPointerCapture?.(event.pointerId);
    burstAt(pointer.x, pointer.y, 6.2);
  });
  canvas.addEventListener("pointerup", (event) => {
    canvas.releasePointerCapture?.(event.pointerId);
    if (event.pointerType !== "mouse") {
      pointer.active = false;
    }
  });
  canvas.addEventListener("pointercancel", () => {
    pointer.active = false;
  });
  canvas.addEventListener("keydown", (event) => {
    if (event.key === " " || event.code === "Space") {
      event.preventDefault();
      scatterCluster();
      announceDesktop("Physics cluster scattered.");
    } else if (event.key.toLowerCase() === "r") {
      event.preventDefault();
      resetCluster();
    }
  });

  resetButton?.addEventListener("click", () => {
    resetCluster();
    canvas.focus({ preventScroll: true });
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isTypingTarget =
      target instanceof HTMLElement &&
      (target.isContentEditable || target.matches("input, textarea, select, button, a[href]"));
    if (
      event.code !== "Space" ||
      event.defaultPrevented ||
      isTypingTarget ||
      !isSceneActive()
    ) {
      return;
    }
    event.preventDefault();
    scatterCluster();
    announceDesktop("Physics cluster launched.");
  });

  const bodyObserver = new MutationObserver(syncAnimationState);
  bodyObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  const resizeObserver = new ResizeObserver(resizeCanvas);
  resizeObserver.observe(playground);
  document.addEventListener("visibilitychange", syncAnimationState);
  window.addEventListener("resize", syncAnimationState);
  motionPreference.addEventListener?.("change", () => {
    resetCluster({ announce: false });
    syncAnimationState();
  });

  resizeCanvas();
  syncAnimationState();
}

function bindPhysicsMicroInteractions() {
  const surfaceSelector = [
    ".desktop-icon",
    ".about-feature-image",
    ".about-fact",
    ".insight-card",
    ".about-quick-link",
    ".about-mode-button",
    ".explorer-row",
    ".project-card",
    ".lol-metric-card",
    ".lol-panel-block",
    ".quick-row",
    ".contact-action-row",
    ".contact-sidecard",
    ".ai-search-intro",
    ".ai-search-chip",
    ".word-toolbar-icon",
    ".settings-toggle",
    ".wallpaper-item",
    ".cad-empty-state"
  ].join(",");
  const states = new Map();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarsePointer = window.matchMedia("(pointer: coarse)");
  let animationFrame = 0;
  let pendingDockEvent = null;
  let dockFrame = 0;

  function strengthFor(element) {
    if (element.matches(".desktop-icon")) return 7;
    if (element.matches(".about-feature-image")) return 4.5;
    if (element.matches(".project-card, .contact-sidecard, .ai-search-intro, .cad-empty-state")) return 3.6;
    if (element.matches(".about-quick-link, .about-mode-button, .ai-search-chip, .word-toolbar-icon")) return 2.1;
    return 2.8;
  }

  function getState(element) {
    if (!states.has(element)) {
      states.set(element, {
        element,
        x: 0,
        y: 0,
        rotation: 0,
        velocityX: 0,
        velocityY: 0,
        velocityRotation: 0,
        targetX: 0,
        targetY: 0,
        targetRotation: 0,
        returning: false
      });
    }
    return states.get(element);
  }

  function scheduleSurfaceAnimation() {
    if (!animationFrame) {
      animationFrame = window.requestAnimationFrame(animateSurfaces);
    }
  }

  function setSurfaceTarget(element, clientX, clientY) {
    if (coarsePointer.matches || window.innerWidth <= DESKTOP_BREAKPOINT) {
      return;
    }
    const bounds = element.getBoundingClientRect();
    if (!bounds.width || !bounds.height) {
      return;
    }
    const state = getState(element);
    const motionScale = reducedMotion.matches ? 0.24 : 1;
    const strength = strengthFor(element) * motionScale;
    const normalizedX = Math.max(-1, Math.min(1, (clientX - (bounds.left + bounds.width / 2)) / (bounds.width / 2)));
    const normalizedY = Math.max(-1, Math.min(1, (clientY - (bounds.top + bounds.height / 2)) / (bounds.height / 2)));
    state.targetX = normalizedX * strength;
    state.targetY = normalizedY * strength * 0.72;
    state.targetRotation = normalizedX * strength * 0.11;
    state.returning = false;
    element.classList.add("physics-surface");
    scheduleSurfaceAnimation();
  }

  function releaseSurface(element) {
    const state = states.get(element);
    if (!state) {
      return;
    }
    state.targetX = 0;
    state.targetY = 0;
    state.targetRotation = 0;
    state.returning = true;
    scheduleSurfaceAnimation();
  }

  function animateSurfaces() {
    animationFrame = 0;
    if (!states.size) {
      return;
    }
    const spring = reducedMotion.matches ? 0.24 : 0.16;
    const damping = reducedMotion.matches ? 0.58 : 0.72;
    let hasMovingSurface = false;

    states.forEach((state, element) => {
      if (!element.isConnected) {
        states.delete(element);
        return;
      }
      state.velocityX = (state.velocityX + (state.targetX - state.x) * spring) * damping;
      state.velocityY = (state.velocityY + (state.targetY - state.y) * spring) * damping;
      state.velocityRotation =
        (state.velocityRotation + (state.targetRotation - state.rotation) * spring) * damping;
      state.x += state.velocityX;
      state.y += state.velocityY;
      state.rotation += state.velocityRotation;
      element.style.setProperty("--physics-x", `${state.x.toFixed(2)}px`);
      element.style.setProperty("--physics-y", `${state.y.toFixed(2)}px`);
      element.style.setProperty("--physics-rotation", `${state.rotation.toFixed(3)}deg`);

      const settled =
        Math.abs(state.x - state.targetX) < 0.03 &&
        Math.abs(state.y - state.targetY) < 0.03 &&
        Math.abs(state.rotation - state.targetRotation) < 0.01 &&
        Math.abs(state.velocityX) < 0.03 &&
        Math.abs(state.velocityY) < 0.03;
      if (settled && state.returning) {
        element.classList.remove("physics-surface");
        element.style.removeProperty("--physics-x");
        element.style.removeProperty("--physics-y");
        element.style.removeProperty("--physics-rotation");
        states.delete(element);
      } else if (!settled) {
        hasMovingSurface = true;
      }
    });

    if (hasMovingSurface) {
      scheduleSurfaceAnimation();
    }
  }

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") {
      return;
    }
    const target = event.target instanceof Element ? event.target.closest(surfaceSelector) : null;
    if (target instanceof HTMLElement) {
      setSurfaceTarget(target, event.clientX, event.clientY);
    }
  });

  document.addEventListener("pointerout", (event) => {
    const target = event.target instanceof Element ? event.target.closest(surfaceSelector) : null;
    if (!(target instanceof HTMLElement)) {
      return;
    }
    const relatedTarget = event.relatedTarget;
    if (!(relatedTarget instanceof Node) || !target.contains(relatedTarget)) {
      releaseSurface(target);
    }
  });

  function dockItems() {
    return Array.from(
      document.querySelectorAll(
        ".taskbar :is(.taskbar-start, .taskbar-search, .quick-launch-button, .taskbar-window, .tray-icon-button)"
      )
    );
  }

  function resetDockPhysics() {
    dockItems().forEach((item) => {
      item.style.setProperty("--dock-scale", "1");
      item.style.setProperty("--dock-lift", "0px");
    });
  }

  function renderDockPhysics() {
    dockFrame = 0;
    const event = pendingDockEvent;
    pendingDockEvent = null;
    if (!event || window.innerWidth <= DESKTOP_BREAKPOINT || coarsePointer.matches) {
      resetDockPhysics();
      return;
    }
    const maximumScale = reducedMotion.matches ? 0.035 : 0.16;
    dockItems().forEach((item) => {
      item.classList.add("dock-physics-item");
      const bounds = item.getBoundingClientRect();
      const distance = Math.abs(event.clientX - (bounds.left + bounds.width / 2));
      const proximity = Math.max(0, 1 - distance / 92);
      item.style.setProperty("--dock-scale", (1 + proximity * maximumScale).toFixed(3));
      item.style.setProperty("--dock-lift", `${(-proximity * (reducedMotion.matches ? 1.5 : 5.5)).toFixed(2)}px`);
    });
  }

  document.querySelector(".taskbar")?.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") {
      return;
    }
    pendingDockEvent = event;
    if (!dockFrame) {
      dockFrame = window.requestAnimationFrame(renderDockPhysics);
    }
  });
  document.querySelector(".taskbar")?.addEventListener("pointerleave", () => {
    pendingDockEvent = null;
    resetDockPhysics();
  });
  window.addEventListener("blur", () => {
    states.forEach((state) => releaseSurface(state.element));
    resetDockPhysics();
  });
  document.addEventListener("scroll", () => {
    states.forEach((state) => releaseSurface(state.element));
  }, true);
}

function bindStartSearch() {
  if (!els.startSearch) {
    return;
  }

  els.startSearch.addEventListener("input", (event) => {
    filterStartEntries(event.target.value.trim().toLowerCase());
  });

  els.startSearch.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") {
      return;
    }

    event.preventDefault();
    const visibleTargets = filterStartEntries((els.startSearch?.value || "").trim().toLowerCase());
    const firstMatch = visibleTargets[0];
    if (!firstMatch) {
      return;
    }

    firstMatch.click();
  });
}

function bindWindowDragging() {
  document.querySelectorAll(".window").forEach((windowEl) => {
    const handle = windowEl.querySelector("[data-drag-handle]");
    if (!handle) {
      return;
    }

    let dragState = null;

    handle.addEventListener("pointerdown", (event) => {
      if (
        event.button !== 0 ||
        event.target.closest(".window-controls") ||
        windowEl.classList.contains("is-maximized") ||
        window.matchMedia(`(max-width: ${DESKTOP_BREAKPOINT}px)`).matches
      ) {
        return;
      }

      bringWindowToFront(windowEl);

      const rect = windowEl.getBoundingClientRect();
      dragState = {
        pointerId: event.pointerId,
        offsetX: event.clientX - rect.left,
        offsetY: event.clientY - rect.top
      };

      handle.setPointerCapture(event.pointerId);
      windowEl.classList.add("is-dragging");
      document.body.classList.add("is-window-dragging");
      event.preventDefault();
    });

    handle.addEventListener("pointermove", (event) => {
      if (!dragState || dragState.pointerId !== event.pointerId) {
        return;
      }

      positionWindow(windowEl, event.clientX - dragState.offsetX, event.clientY - dragState.offsetY);
    });

    const stopDragging = (event) => {
      if (!dragState || dragState.pointerId !== event.pointerId) {
        return;
      }

      dragState = null;
      windowEl.classList.remove("is-dragging");
      document.body.classList.remove("is-window-dragging");
      if (handle.hasPointerCapture(event.pointerId)) {
        handle.releasePointerCapture(event.pointerId);
      }
    };

    handle.addEventListener("pointerup", stopDragging);
    handle.addEventListener("pointercancel", stopDragging);

    handle.addEventListener("dblclick", (event) => {
      if (!event.target.closest(".window-controls") && !window.matchMedia(`(max-width: ${DESKTOP_BREAKPOINT}px)`).matches) {
        toggleWindowFullscreenById(windowEl.id);
      }
    });
  });
}

function bindWindowResizing() {
  document.querySelectorAll(".window").forEach((windowEl) => {
    windowEl.querySelectorAll("[data-resize-direction]").forEach((handle) => {
      let resizeState = null;

      handle.addEventListener("pointerdown", (event) => {
        if (
          event.button !== 0 ||
          windowEl.classList.contains("is-maximized") ||
          window.matchMedia(`(max-width: ${DESKTOP_BREAKPOINT}px)`).matches
        ) {
          return;
        }

        bringWindowToFront(windowEl);
        const rect = windowEl.getBoundingClientRect();
        resizeState = {
          pointerId: event.pointerId,
          direction: handle.dataset.resizeDirection || "se",
          startX: event.clientX,
          startY: event.clientY,
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height
        };

        handle.setPointerCapture(event.pointerId);
        windowEl.classList.add("is-resizing");
        document.body.classList.add("is-window-resizing");
        event.preventDefault();
        event.stopPropagation();
      });

      handle.addEventListener("pointermove", (event) => {
        if (!resizeState || resizeState.pointerId !== event.pointerId) {
          return;
        }

        resizeWindowFromPointer(windowEl, resizeState, event.clientX, event.clientY);
      });

      const stopResizing = (event) => {
        if (!resizeState || resizeState.pointerId !== event.pointerId) {
          return;
        }

        resizeState = null;
        windowEl.classList.remove("is-resizing");
        document.body.classList.remove("is-window-resizing");
        if (handle.hasPointerCapture(event.pointerId)) {
          handle.releasePointerCapture(event.pointerId);
        }
      };

      handle.addEventListener("pointerup", stopResizing);
      handle.addEventListener("pointercancel", stopResizing);
    });
  });
}

function resizeWindowFromPointer(windowEl, start, pointerX, pointerY) {
  const direction = start.direction;
  const deltaX = pointerX - start.startX;
  const deltaY = pointerY - start.startY;
  const taskbarHeight = document.querySelector(".taskbar")?.offsetHeight || 72;
  const viewportBottom = window.innerHeight - taskbarHeight - 10;
  const minWidth = Math.min(420, window.innerWidth - 24);
  const minHeight = Math.min(300, viewportBottom - 12);
  let left = start.left;
  let top = start.top;
  let width = start.width;
  let height = start.height;

  if (direction.includes("e")) {
    width = clamp(start.width + deltaX, minWidth, window.innerWidth - start.left - 10);
  }
  if (direction.includes("s")) {
    height = clamp(start.height + deltaY, minHeight, viewportBottom - start.top);
  }
  if (direction.includes("w")) {
    const nextLeft = clamp(start.left + deltaX, 10, start.left + start.width - minWidth);
    width = start.width + (start.left - nextLeft);
    left = nextLeft;
  }
  if (direction.includes("n")) {
    const nextTop = clamp(start.top + deltaY, 10, start.top + start.height - minHeight);
    height = start.height + (start.top - nextTop);
    top = nextTop;
  }

  windowEl.style.setProperty("left", `${left}px`, "important");
  windowEl.style.setProperty("top", `${top}px`, "important");
  windowEl.style.setProperty("width", `${width}px`, "important");
  windowEl.style.setProperty("height", `${height}px`, "important");
  windowEl.dataset.positioned = "true";
  syncPortfolioSidebarGeometry(windowEl);
}

function bindGlobalShortcuts() {
  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openWindow("portfolioAiWindow");
      return;
    }

    if (event.key === "Escape") {
      const explorerMenuOpen =
        (els.explorerContextMenu && !els.explorerContextMenu.hidden) ||
        (els.explorerItemContextMenu && !els.explorerItemContextMenu.hidden);
      if (explorerMenuOpen) {
        hideExplorerMenus();
        return;
      }

      if (els.desktopContextMenu && !els.desktopContextMenu.hidden) {
        hideContextMenu();
        return;
      }

      if (els.startMenu && !els.startMenu.hidden) {
        closeStartMenu();
        return;
      }

      if (els.calendarPopover && !els.calendarPopover.hidden) {
        closeCalendar();
        return;
      }

      if (state.activeWindowId) {
        closeWindow(state.activeWindowId);
      }
    }

    if (event.key === "Enter" && els.lockScreen && !els.lockScreen.hidden) {
      unlockDesktop();
    }
  });

  window.addEventListener("resize", () => {
    syncWindowPositions();
    hideContextMenu();
    hideExplorerMenus();
  });
}

function bindLockScreen() {
  els.unlockButton?.addEventListener("click", () => {
    unlockDesktop();
  });
}

function bindContextMenu() {
  if (!els.desktopShell || !els.desktopContextMenu) {
    return;
  }

  els.desktopShell.addEventListener("contextmenu", (event) => {
    event.preventDefault();

    const taskbarHeight = document.querySelector(".taskbar")?.offsetHeight || 40;
    const maxLeft = window.innerWidth - els.desktopContextMenu.offsetWidth - 12;
    const maxTop = window.innerHeight - taskbarHeight - 180;
    const left = clamp(event.clientX, 12, Math.max(12, maxLeft));
    const top = clamp(event.clientY, 12, Math.max(12, maxTop));

    els.desktopContextMenu.style.left = `${left}px`;
    els.desktopContextMenu.style.top = `${top}px`;
    els.desktopContextMenu.hidden = false;
  });

  els.desktopContextMenu.addEventListener("click", (event) => {
    event.stopPropagation();

    const actionButton = event.target.closest("[data-context-action]");
    if (!actionButton) {
      hideContextMenu();
      return;
    }

    if (actionButton.getAttribute("data-context-action") === "refresh") {
      syncWindowPositions();
    }

    hideContextMenu();
  });
}

function bindAboutControls() {
  const buttons = document.querySelectorAll("[data-about-mode]");
  if (!buttons.length) {
    return;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      state.aboutMode = button.getAttribute("data-about-mode") || "overview";
      updateAboutModeButtons();
      renderAboutModePanel();
    });
  });

  updateAboutModeButtons();
}

function updateAboutModeButtons() {
  document.querySelectorAll("[data-about-mode]").forEach((button) => {
    const isActive = button.getAttribute("data-about-mode") === state.aboutMode;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  syncReferenceShell();
}

function renderAboutModePanel() {
  if (!els.aboutModePanel) {
    return;
  }

  if (!state.data) {
    els.aboutModePanel.innerHTML = "";
    return;
  }

  const codingProjects = state.data.codingProjects || [];
  const topTools = [...new Set(codingProjects.flatMap((project) => project.tools || []))].slice(0, 8);

  if (state.aboutMode === "journey") {
    const experienceAreas = [
      {
        mark: "SE",
        title: "Solutions Engineering",
        copy: "Connect technical requirements, user needs, and practical implementation paths."
      },
      {
        mark: "DA",
        title: "Data Analysis",
        copy: "Structure complex information and communicate findings clearly enough to guide decisions."
      },
      {
        mark: "SD",
        title: "Software Development",
        copy: "Turn analytical ideas into usable applications, simulations, and local-first tools."
      }
    ];

    els.aboutModePanel.innerHTML = `
      <div class="about-mode-content about-mode-content-journey">
        <div class="about-panel-head">
          <h4>Experience Across the Full Problem</h4>
          <p class="about-panel-subtle">From understanding a system to analyzing evidence and delivering a working solution.</p>
        </div>
        <div class="about-experience-list">
          ${experienceAreas
            .map(
              (area) => `
                <article class="about-experience-row">
                  <span class="about-experience-mark" aria-hidden="true">${area.mark}</span>
                  <div>
                    <p class="about-timeline-title">${area.title}</p>
                    <p class="about-timeline-copy">${area.copy}</p>
                  </div>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
    `;
  } else if (state.aboutMode === "now") {
    const activeProjects = codingProjects
      .filter((project) => String(project.status || "").toLowerCase() === "active")
      .slice(0, 3);

    els.aboutModePanel.innerHTML = activeProjects.length
      ? `
        <div class="about-mode-content about-mode-content-now">
          <div class="about-panel-head">
            <h4>Active Project Work</h4>
            <p class="about-panel-subtle">A concise view of what Jay is building now.</p>
          </div>
          <div class="about-project-list">
            ${activeProjects
              .map(
                (project) => `
                  <article class="about-project-row">
                    <div>
                      <p class="about-mode-card-title">${escapeHtml(project.title)}</p>
                      <p class="about-mode-card-copy">${escapeHtml(project.aiSummary || project.shortDescription || "")}</p>
                    </div>
                    <span class="about-project-status">${escapeHtml(project.status || "Active")}</span>
                  </article>
                `
              )
              .join("")}
          </div>
        </div>
      `
      : '<p class="muted">Current project details will appear here when available.</p>';
  } else {
    els.aboutModePanel.innerHTML = `
      <div class="about-mode-content about-mode-content-overview">
        <div class="about-panel-head">
          <h4>Built Across Disciplines</h4>
          <p class="about-panel-subtle">Engineering judgment, analytical clarity, and hands-on product execution.</p>
        </div>
        <ul class="about-focus-list">
          <li><strong>Frame the system</strong><span>Understand constraints, requirements, and the people using the result.</span></li>
          <li><strong>Analyze the evidence</strong><span>Use data to identify patterns, tradeoffs, and useful next steps.</span></li>
          <li><strong>Ship the solution</strong><span>Build clear applications that make the analysis easier to use.</span></li>
        </ul>
        <div class="about-tool-cloud" aria-label="Tools used across portfolio projects">
          ${topTools.length
            ? topTools.map((tool) => `<span class="tag">${escapeHtml(tool)}</span>`).join("")
            : '<span class="muted">Project tools will appear here when available.</span>'}
        </div>
      </div>
    `;
  }

  const modeContent = els.aboutModePanel.querySelector(".about-mode-content");
  if (modeContent) {
    modeContent.classList.remove("is-entering");
    void modeContent.offsetWidth;
    modeContent.classList.add("is-entering");
  }
}

function populateAboutHighlights() {
  if (!els.aboutHighlights || !state.data) {
    return;
  }

  const allProjects = [...state.data.codingProjects, ...state.data.solidworksProjects];
  const projectCount = new Intl.NumberFormat().format(allProjects.length);

  els.aboutHighlights.innerHTML = `
    <article class="insight-card">
      <p class="insight-label">Based In</p>
      <p class="insight-value">${escapeHtml(state.data.profile.location || "Toronto, ON")}</p>
    </article>
    <article class="insight-card">
      <p class="insight-label">Portfolio</p>
      <p class="insight-value">${escapeHtml(projectCount)} documented builds</p>
    </article>
    <article class="insight-card">
      <p class="insight-label">Perspective</p>
      <p class="insight-value">Engineering + analytics</p>
    </article>
  `;
}

function initializeExplorerData() {
  state.explorer.root = buildExplorerTree();
  state.explorer.path = [EXPLORER_ROOT_ID];
  state.explorer.history = [[EXPLORER_ROOT_ID]];
  state.explorer.historyIndex = 0;
  state.explorer.selectedEntryId = null;
  state.explorer.contextEntryId = null;
  state.explorer.dragEntryId = null;
  state.explorer.renamingId = null;
  state.explorer.renameDraft = "";
  state.explorer.clipboard = null;
  state.explorer.renameNeedsFocus = false;
  state.explorer.lastPrimaryClickEntryId = null;
  state.explorer.lastPrimaryClickAt = 0;
  state.explorer.search = "";
  state.explorer.nextCustomId = 1;
  if (els.explorerSearch) {
    els.explorerSearch.value = "";
  }
  hideExplorerMenus();
}

function buildExplorerTree() {
  const codingProjects = state.data?.codingProjects || [];
  const profile = state.data?.profile || {};
  const root = {
    id: EXPLORER_ROOT_ID,
    kind: "folder",
    name: "My PC",
    modified: EXPLORER_TIMESTAMP,
    children: [
      {
        id: "program-files",
        kind: "folder",
        name: "Program Files",
        modified: "2026-03-27 10:48 PM",
        children: [
          { id: "portfolio-core", kind: "folder", name: "Portfolio Core", modified: EXPLORER_TIMESTAMP, children: [] },
          {
            id: "development-tools",
            kind: "folder",
            name: "Development Tools",
            modified: EXPLORER_TIMESTAMP,
            children: []
          },
          { id: "productivity", kind: "folder", name: "Productivity", modified: EXPLORER_TIMESTAMP, children: [] },
          { id: "game-demos", kind: "folder", name: "Game Demos", modified: EXPLORER_TIMESTAMP, children: [] }
        ]
      },
      {
        id: "users",
        kind: "folder",
        name: "Users",
        modified: "2026-03-27 10:48 PM",
        children: [
          {
            id: "jay-patel",
            kind: "folder",
            name: "Jay Patel",
            modified: "2026-03-27 10:48 PM",
            children: [
              { id: "documents", kind: "folder", name: "Documents", modified: EXPLORER_TIMESTAMP, children: [] },
              { id: "desktop-shortcuts", kind: "folder", name: "Desktop Shortcuts", modified: EXPLORER_TIMESTAMP, children: [] }
            ]
          }
        ]
      },
      {
        id: "projects-drive",
        kind: "folder",
        name: "Projects",
        modified: EXPLORER_TIMESTAMP,
        children: [
          { id: "coding-projects", kind: "folder", name: "Coding Projects", modified: EXPLORER_TIMESTAMP, children: [] },
          { id: "live-apps", kind: "folder", name: "Live Apps", modified: EXPLORER_TIMESTAMP, children: [] }
        ]
      },
      {
        id: "system",
        kind: "folder",
        name: "System",
        modified: "2026-03-27 10:47 PM",
        children: [
          {
            id: "session-json",
            kind: "file",
            name: "session.json",
            modified: "2026-03-26 10:47 PM",
            type: "JSON File",
            size: "3 KB"
          },
          {
            id: "robots-txt",
            kind: "file",
            name: "robots.txt",
            modified: "2025-12-03 11:41 PM",
            type: "Text Document",
            size: "1 KB"
          },
          {
            id: "rss-xml",
            kind: "file",
            name: "rss.xml",
            modified: "2025-12-03 11:41 PM",
            type: "XML File",
            size: "7 KB"
          },
          {
            id: "sitemap-xml",
            kind: "file",
            name: "sitemap.xml",
            modified: "2025-12-03 11:41 PM",
            type: "XML File",
            size: "6 KB"
          }
        ]
      },
      {
        id: "credits-md",
        kind: "file",
        name: "CREDITS.md",
        modified: "2025-05-08 7:12 PM",
        type: "Markdown File",
        size: "6 KB",
        action: { type: "open-window", windowId: "aboutWindow" }
      },
      {
        id: "favicon-ico",
        kind: "file",
        name: "favicon.ico",
        modified: "2023-11-18 4:40 PM",
        type: "Picture File",
        size: "4 KB"
      },
      {
        id: "screenshot-png",
        kind: "file",
        name: "screenshot.png",
        modified: "2024-12-08 12:22 PM",
        type: "Picture File",
        size: "296 KB"
      }
    ]
  };

  EXPLORER_APP_LIBRARY.forEach((app) => {
    addExplorerEntryToFolderPath(root, app.folderPath, {
      id: `app-${app.id}`,
      kind: "file",
      name: app.name,
      modified: app.modified,
      type: "Application",
      size: app.size,
      action: { ...app.action }
    });
  });

  addExplorerEntryToFolderPath(root, ["users", "jay-patel", "documents"], {
    id: "resume-pdf",
    kind: "file",
    name: "resume.pdf",
    modified: "2026-03-20 2:20 PM",
    type: "PDF File",
    size: "248 KB",
    action: {
      type: "open-url",
      url: profile.resumeUrl || "assets/documents/resume.pdf"
    }
  });

  addExplorerEntryToFolderPath(root, ["users", "jay-patel", "documents"], {
    id: "contact-vcf",
    kind: "file",
    name: "contact.vcf",
    modified: "2026-03-20 2:35 PM",
    type: "vCard File",
    size: "1 KB",
    action: { type: "open-window", windowId: "contactWindow" }
  });

  EXPLORER_APP_LIBRARY.forEach((app) => {
    addExplorerEntryToFolderPath(root, ["users", "jay-patel", "desktop-shortcuts"], {
      id: `shortcut-${app.id}`,
      kind: "file",
      name: `${app.name.replace(".exe", "")}.lnk`,
      modified: EXPLORER_TIMESTAMP,
      type: "Shortcut",
      size: "1 KB",
      action: { ...app.action }
    });
  });

  codingProjects.forEach((project) => {
    addExplorerEntryToFolderPath(root, ["projects-drive", "coding-projects"], {
      id: `project-shortcut-${project.id}`,
      kind: "file",
      name: `${project.title}.url`,
      modified: EXPLORER_TIMESTAMP,
      type: "Internet Shortcut",
      size: `${clamp(Math.round(project.title.length / 4), 2, 9)} KB`,
      action: { type: "open-project", projectId: project.id }
    });

    if (project.githubUrl) {
      addExplorerEntryToFolderPath(root, ["projects-drive", "coding-projects"], {
        id: `project-repo-${project.id}`,
        kind: "file",
        name: `${project.title} Repo.url`,
        modified: EXPLORER_TIMESTAMP,
        type: "Internet Shortcut",
        size: "3 KB",
        action: { type: "open-url", url: project.githubUrl }
      });
    }

    if (project.liveUrl && project.liveUrl !== "#") {
      addExplorerEntryToFolderPath(root, ["projects-drive", "live-apps"], {
        id: `project-live-${project.id}`,
        kind: "file",
        name: `${project.title} Live.url`,
        modified: EXPLORER_TIMESTAMP,
        type: "Internet Shortcut",
        size: "2 KB",
        action: { type: "open-url", url: project.liveUrl }
      });
    }
  });

  addExplorerEntryToFolderPath(root, ["projects-drive", "live-apps"], {
    id: "finance-window-shortcut",
    kind: "file",
    name: "Finance Tracker.appref-ms",
    modified: EXPLORER_TIMESTAMP,
    type: "Application Reference",
    size: "2 KB",
    action: { type: "open-window", windowId: "financeWindow" }
  });

  return root;
}

function addExplorerEntryToFolderPath(root, folderPath, entry) {
  let currentNode = root;
  folderPath.forEach((folderId) => {
    const nextNode = (currentNode.children || []).find((child) => child.id === folderId && child.kind === "folder");
    if (nextNode) {
      currentNode = nextNode;
    }
  });

  currentNode.children = currentNode.children || [];
  currentNode.children.push(entry);
}

function getExplorerRootNode() {
  if (!state.explorer.root) {
    initializeExplorerData();
  }
  return state.explorer.root;
}

function getExplorerNodeByPath(path) {
  const safePath = Array.isArray(path) && path.length ? path : [EXPLORER_ROOT_ID];
  const root = getExplorerRootNode();
  if (!root || safePath[0] !== EXPLORER_ROOT_ID) {
    return null;
  }

  let currentNode = root;
  for (let index = 1; index < safePath.length; index += 1) {
    const segment = safePath[index];
    const nextNode = (currentNode.children || []).find((entry) => entry.id === segment && entry.kind === "folder");
    if (!nextNode) {
      return null;
    }
    currentNode = nextNode;
  }

  return currentNode;
}

function getExplorerBreadcrumbNodes(path) {
  const safePath = Array.isArray(path) && path.length ? path : [EXPLORER_ROOT_ID];
  const root = getExplorerRootNode();
  if (!root) {
    return [];
  }

  const crumbs = [root];
  let currentNode = root;
  for (let index = 1; index < safePath.length; index += 1) {
    const segment = safePath[index];
    const nextNode = (currentNode.children || []).find((entry) => entry.id === segment && entry.kind === "folder");
    if (!nextNode) {
      break;
    }
    crumbs.push(nextNode);
    currentNode = nextNode;
  }
  return crumbs;
}

function findExplorerNodeInfoById(targetId, node = getExplorerRootNode(), parent = null, path = [EXPLORER_ROOT_ID]) {
  if (!node) {
    return null;
  }

  if (node.id === targetId) {
    return { node, parent, path };
  }

  const children = node.children || [];
  for (let index = 0; index < children.length; index += 1) {
    const child = children[index];
    const result = findExplorerNodeInfoById(targetId, child, node, [...path, child.id]);
    if (result) {
      return result;
    }
  }

  return null;
}

function formatExplorerTimestamp(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  let hour = date.getHours();
  const minute = String(date.getMinutes()).padStart(2, "0");
  const period = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12;
  return `${year}-${month}-${day} ${hour}:${minute} ${period}`;
}

function parseExplorerTimestampToNumber(value) {
  if (!value) {
    return 0;
  }

  const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2}) (\d{1,2}):(\d{2}) (AM|PM)$/);
  if (!match) {
    return 0;
  }

  const [, year, month, day, rawHour, minute, period] = match;
  let hour = Number(rawHour) % 12;
  if (period === "PM") {
    hour += 12;
  }

  return new Date(Number(year), Number(month) - 1, Number(day), hour, Number(minute), 0, 0).getTime();
}

function parseExplorerSizeToKb(value) {
  if (!value) {
    return 0;
  }
  const match = String(value).trim().match(/^([\d.]+)\s*(B|KB|MB|GB)$/i);
  if (!match) {
    return 0;
  }

  const amount = Number(match[1]);
  const unit = match[2].toUpperCase();
  if (Number.isNaN(amount)) {
    return 0;
  }

  if (unit === "GB") {
    return amount * 1024 * 1024;
  }
  if (unit === "MB") {
    return amount * 1024;
  }
  if (unit === "B") {
    return amount / 1024;
  }
  return amount;
}

function getFilteredExplorerEntries(node) {
  const rawEntries = [...(node?.children || [])];
  const searchTerm = state.explorer.search.trim().toLowerCase();
  const sortBy = state.explorer.sortBy;
  const sortDirection = state.explorer.sortDirection === "desc" ? -1 : 1;

  const filtered = searchTerm
    ? rawEntries.filter((entry) => {
        const haystack = [entry.name, entry.type, entry.kind].filter(Boolean).join(" ").toLowerCase();
        return haystack.includes(searchTerm);
      })
    : rawEntries;

  return filtered.sort((left, right) => {
    if (left.kind !== right.kind) {
      return left.kind === "folder" ? -1 : 1;
    }

    let comparison = 0;
    if (sortBy === "size") {
      comparison = parseExplorerSizeToKb(left.size) - parseExplorerSizeToKb(right.size);
    } else if (sortBy === "type") {
      const leftType = left.kind === "folder" ? "File folder" : left.type || "File";
      const rightType = right.kind === "folder" ? "File folder" : right.type || "File";
      comparison = leftType.localeCompare(rightType);
    } else if (sortBy === "modified") {
      comparison = parseExplorerTimestampToNumber(left.modified) - parseExplorerTimestampToNumber(right.modified);
    } else {
      comparison = left.name.localeCompare(right.name);
    }

    if (comparison === 0) {
      comparison = left.name.localeCompare(right.name);
    }

    return comparison * sortDirection;
  });
}

function applyExplorerSort(sortBy) {
  if (!["name", "size", "type", "modified"].includes(sortBy)) {
    return;
  }

  if (state.explorer.sortBy === sortBy) {
    state.explorer.sortDirection = state.explorer.sortDirection === "asc" ? "desc" : "asc";
  } else {
    state.explorer.sortBy = sortBy;
    state.explorer.sortDirection = "asc";
  }

  renderExplorer();
}

function hideExplorerSubmenus() {
  if (els.explorerSortSubmenu) {
    els.explorerSortSubmenu.hidden = true;
  }
  if (els.explorerNewSubmenu) {
    els.explorerNewSubmenu.hidden = true;
  }
}

function hideExplorerMenus() {
  hideExplorerSubmenus();
  if (els.explorerContextMenu) {
    els.explorerContextMenu.hidden = true;
  }
  if (els.explorerItemContextMenu) {
    els.explorerItemContextMenu.hidden = true;
  }
  if (els.explorerSortButton) {
    els.explorerSortButton.setAttribute("aria-expanded", "false");
  }
}

function positionExplorerMenu(menuElement, clientX, clientY) {
  if (!menuElement) {
    return;
  }

  const shell = document.querySelector("#myPcWindow .explorer-shell");
  if (!shell) {
    return;
  }

  const shellRect = shell.getBoundingClientRect();
  const menuWidth = menuElement.offsetWidth || 230;
  const menuHeight = menuElement.offsetHeight || 290;
  const left = clamp(clientX - shellRect.left, 8, Math.max(8, shellRect.width - menuWidth - 8));
  const top = clamp(clientY - shellRect.top, 8, Math.max(8, shellRect.height - menuHeight - 8));

  menuElement.style.left = `${left}px`;
  menuElement.style.top = `${top}px`;
}

function toggleExplorerSubmenu(name, forceOpen = false) {
  const submenu = name === "sort" ? els.explorerSortSubmenu : name === "new" ? els.explorerNewSubmenu : null;
  if (!submenu || !els.explorerContextMenu) {
    return;
  }

  const trigger = els.explorerContextMenu.querySelector(`[data-explorer-submenu-toggle="${name}"]`);
  if (!trigger) {
    return;
  }

  const shouldOpen = forceOpen || submenu.hidden;
  hideExplorerSubmenus();
  if (!shouldOpen) {
    return;
  }

  submenu.hidden = false;
  submenu.style.left = `${els.explorerContextMenu.offsetWidth - 1}px`;
  submenu.style.top = `${trigger.offsetTop}px`;
}

function openExplorerContextMenu(clientX, clientY, contextEntryId = null, submenu = "") {
  if (!els.explorerContextMenu) {
    return;
  }

  state.explorer.contextEntryId = contextEntryId;
  hideExplorerMenus();
  hideExplorerSubmenus();
  els.explorerContextMenu.hidden = false;
  els.explorerSortButton?.setAttribute("aria-expanded", "true");
  positionExplorerMenu(els.explorerContextMenu, clientX, clientY);

  if (submenu) {
    toggleExplorerSubmenu(submenu, true);
  }
}

function openExplorerItemContextMenu(clientX, clientY, contextEntryId) {
  if (!els.explorerItemContextMenu || !contextEntryId) {
    return;
  }

  state.explorer.contextEntryId = contextEntryId;
  hideExplorerMenus();
  els.explorerItemContextMenu.hidden = false;
  positionExplorerMenu(els.explorerItemContextMenu, clientX, clientY);
}

function createExplorerCustomId(prefix) {
  const id = `${prefix}-${Date.now().toString(36)}-${state.explorer.nextCustomId}`;
  state.explorer.nextCustomId += 1;
  return id;
}

function getUniqueExplorerName(folderNode, proposedName) {
  const existing = new Set((folderNode.children || []).map((entry) => entry.name.toLowerCase()));
  if (!existing.has(proposedName.toLowerCase())) {
    return proposedName;
  }

  const extensionIndex = proposedName.lastIndexOf(".");
  const hasExtension = extensionIndex > 0;
  const stem = hasExtension ? proposedName.slice(0, extensionIndex) : proposedName;
  const extension = hasExtension ? proposedName.slice(extensionIndex) : "";
  let count = 2;
  let candidate = `${stem} (${count})${extension}`;
  while (existing.has(candidate.toLowerCase())) {
    count += 1;
    candidate = `${stem} (${count})${extension}`;
  }
  return candidate;
}

function createExplorerFolder(folderName = "New Folder") {
  const currentNode = getExplorerNodeByPath(state.explorer.path);
  if (!currentNode || currentNode.kind !== "folder") {
    return null;
  }

  const resolvedName = getUniqueExplorerName(currentNode, folderName);
  const folder = {
    id: createExplorerCustomId("folder"),
    kind: "folder",
    name: resolvedName,
    modified: formatExplorerTimestamp(),
    children: []
  };

  currentNode.children = currentNode.children || [];
  currentNode.children.push(folder);
  return folder;
}

function createExplorerTextFile(fileName = "New Text Document.txt") {
  const currentNode = getExplorerNodeByPath(state.explorer.path);
  if (!currentNode || currentNode.kind !== "folder") {
    return null;
  }

  const resolvedName = getUniqueExplorerName(currentNode, fileName);
  const file = {
    id: createExplorerCustomId("file"),
    kind: "file",
    name: resolvedName,
    modified: formatExplorerTimestamp(),
    type: "Text Document",
    size: "1 KB"
  };

  currentNode.children = currentNode.children || [];
  currentNode.children.push(file);
  return file;
}

function cloneExplorerNode(node) {
  const cloneIdPrefix = node.kind === "folder" ? "folder" : "file";
  const clone = {
    ...node,
    id: createExplorerCustomId(cloneIdPrefix),
    modified: formatExplorerTimestamp()
  };

  if (node.kind === "folder") {
    clone.children = (node.children || []).map((child) => cloneExplorerNode(child));
  }

  if (node.action) {
    clone.action = { ...node.action };
  }

  return clone;
}

function duplicateSelectedExplorerEntry() {
  const currentNode = getExplorerNodeByPath(state.explorer.path);
  if (!currentNode || !state.explorer.selectedEntryId) {
    return createExplorerTextFile("Pasted Item.txt");
  }

  const selected = (currentNode.children || []).find((entry) => entry.id === state.explorer.selectedEntryId);
  if (!selected) {
    return createExplorerTextFile("Pasted Item.txt");
  }

  const duplicate = cloneExplorerNode(selected);
  duplicate.name = getUniqueExplorerName(currentNode, selected.name);
  currentNode.children.push(duplicate);
  return duplicate;
}

function getExplorerEntryFromCurrentFolder(entryId = null) {
  const currentNode = getExplorerNodeByPath(state.explorer.path);
  if (!currentNode || currentNode.kind !== "folder") {
    return null;
  }

  const resolvedEntryId = entryId || state.explorer.contextEntryId || state.explorer.selectedEntryId;
  if (!resolvedEntryId) {
    return null;
  }

  return (currentNode.children || []).find((entry) => entry.id === resolvedEntryId) || null;
}

function startExplorerRename(entryId) {
  const targetEntry = getExplorerEntryFromCurrentFolder(entryId);
  if (!targetEntry) {
    return;
  }

  state.explorer.renamingId = targetEntry.id;
  state.explorer.renameDraft = targetEntry.name;
  state.explorer.renameNeedsFocus = true;
  hideExplorerMenus();
  renderExplorer();
}

function finishExplorerRename(commit = true) {
  if (!state.explorer.renamingId) {
    return false;
  }

  const currentNode = getExplorerNodeByPath(state.explorer.path);
  const renamingEntry = (currentNode?.children || []).find((entry) => entry.id === state.explorer.renamingId);
  if (!renamingEntry) {
    state.explorer.renamingId = null;
    state.explorer.renameDraft = "";
    state.explorer.renameNeedsFocus = false;
    return false;
  }

  if (commit) {
    const proposedName = state.explorer.renameDraft.trim();
    if (proposedName) {
      const siblingChildren = (currentNode.children || []).filter((entry) => entry.id !== renamingEntry.id);
      const siblingNode = { children: siblingChildren };
      renamingEntry.name = getUniqueExplorerName(siblingNode, proposedName);
      renamingEntry.modified = formatExplorerTimestamp();
    }
  }

  state.explorer.renamingId = null;
  state.explorer.renameDraft = "";
  state.explorer.renameNeedsFocus = false;
  return true;
}

function setExplorerClipboard(mode, entryId = null) {
  const targetEntry = getExplorerEntryFromCurrentFolder(entryId);
  if (!targetEntry || !["copy", "cut"].includes(mode)) {
    return false;
  }

  state.explorer.clipboard = { mode, entryId: targetEntry.id };
  setExplorerStatusMessage(`${targetEntry.name} ${mode === "cut" ? "cut" : "copied"} to clipboard.`);
  return true;
}

function pasteExplorerClipboard() {
  const clipboard = state.explorer.clipboard;
  const currentNode = getExplorerNodeByPath(state.explorer.path);
  if (!clipboard?.entryId || !currentNode || currentNode.kind !== "folder") {
    return null;
  }

  const sourceInfo = findExplorerNodeInfoById(clipboard.entryId);
  if (!sourceInfo || !sourceInfo.node || !sourceInfo.parent) {
    state.explorer.clipboard = null;
    return null;
  }

  if (clipboard.mode === "cut") {
    const targetInfo = findExplorerNodeInfoById(currentNode.id);
    if (!targetInfo || sourceInfo.parent.id === currentNode.id) {
      return null;
    }

    if (sourceInfo.node.kind === "folder" && targetInfo.path.includes(sourceInfo.node.id)) {
      return null;
    }

    sourceInfo.parent.children = (sourceInfo.parent.children || []).filter((entry) => entry.id !== sourceInfo.node.id);
    sourceInfo.node.name = getUniqueExplorerName(currentNode, sourceInfo.node.name);
    sourceInfo.node.modified = formatExplorerTimestamp();
    currentNode.children = currentNode.children || [];
    currentNode.children.push(sourceInfo.node);
    state.explorer.clipboard = null;
    return sourceInfo.node;
  }

  const duplicate = cloneExplorerNode(sourceInfo.node);
  duplicate.name = getUniqueExplorerName(currentNode, sourceInfo.node.name);
  currentNode.children = currentNode.children || [];
  currentNode.children.push(duplicate);
  return duplicate;
}

function moveExplorerEntryToFolder(entryId, targetFolderId) {
  const entryInfo = findExplorerNodeInfoById(entryId);
  const targetInfo = findExplorerNodeInfoById(targetFolderId);

  if (!entryInfo || !entryInfo.parent || !targetInfo || targetInfo.node.kind !== "folder") {
    return false;
  }

  if (entryInfo.parent.id === targetFolderId) {
    return false;
  }

  if (entryInfo.node.kind === "folder" && targetInfo.path.includes(entryInfo.node.id)) {
    return false;
  }

  entryInfo.parent.children = (entryInfo.parent.children || []).filter((entry) => entry.id !== entryId);
  targetInfo.node.children = targetInfo.node.children || [];
  targetInfo.node.children.push(entryInfo.node);
  entryInfo.node.modified = formatExplorerTimestamp();
  return true;
}

function setExplorerStatusMessage(message) {
  if (!els.explorerPathLabel) {
    return;
  }

  els.explorerPathLabel.textContent = message;
  window.clearTimeout(setExplorerStatusMessage.timeoutId);
  setExplorerStatusMessage.timeoutId = window.setTimeout(() => {
    if (els.explorerPathLabel) {
      const pathLabel = getExplorerBreadcrumbNodes(state.explorer.path).map((node) => node.name).join(" > ");
      els.explorerPathLabel.textContent = pathLabel;
    }
  }, 2200);
}

function clearExplorerDropTargets() {
  document.querySelectorAll(".explorer-row.is-drop-target").forEach((row) => {
    row.classList.remove("is-drop-target");
  });
}

function handleExplorerItemMenuAction(action) {
  if (!action) {
    return;
  }

  const targetEntry = getExplorerEntryFromCurrentFolder();
  if (!targetEntry) {
    return;
  }

  if (action === "open") {
    openExplorerEntry(targetEntry.id);
    return;
  }

  if (action === "open-new-window") {
    openExplorerEntry(targetEntry.id);
    setExplorerStatusMessage("Opened in new window mode (simulated).");
    return;
  }

  if (action === "add-archive") {
    setExplorerStatusMessage(`${targetEntry.name} added to archive queue.`);
    return;
  }

  if (action === "download") {
    setExplorerStatusMessage(`Downloading ${targetEntry.name}…`);
    return;
  }

  if (action === "cut") {
    setExplorerClipboard("cut", targetEntry.id);
    return;
  }

  if (action === "copy") {
    setExplorerClipboard("copy", targetEntry.id);
    return;
  }

  if (action === "create-shortcut") {
    const currentNode = getExplorerNodeByPath(state.explorer.path);
    if (!currentNode || currentNode.kind !== "folder") {
      return;
    }

    const baseName = targetEntry.name.replace(/\.[^/.]+$/, "");
    const shortcutName = getUniqueExplorerName(currentNode, `${baseName}.lnk`);
    const shortcut = {
      id: createExplorerCustomId("file"),
      kind: "file",
      name: shortcutName,
      modified: formatExplorerTimestamp(),
      type: "Shortcut",
      size: "1 KB",
      action: targetEntry.action ? { ...targetEntry.action } : null
    };

    currentNode.children = currentNode.children || [];
    currentNode.children.push(shortcut);
    state.explorer.selectedEntryId = shortcut.id;
    renderExplorer();
    return;
  }

  if (action === "delete") {
    const currentNode = getExplorerNodeByPath(state.explorer.path);
    if (!currentNode || currentNode.kind !== "folder") {
      return;
    }

    currentNode.children = (currentNode.children || []).filter((entry) => entry.id !== targetEntry.id);
    if (state.explorer.selectedEntryId === targetEntry.id) {
      state.explorer.selectedEntryId = null;
    }
    if (state.explorer.renamingId === targetEntry.id) {
      finishExplorerRename(false);
    }
    setExplorerStatusMessage(`${targetEntry.name} moved to recycle bin (simulated).`);
    renderExplorer();
    return;
  }

  if (action === "rename") {
    startExplorerRename(targetEntry.id);
    return;
  }

  if (action === "properties") {
    const typeLabel = targetEntry.kind === "folder" ? "File folder" : targetEntry.type || "File";
    const sizeLabel = targetEntry.kind === "folder" ? "N/A" : targetEntry.size || "N/A";
    setExplorerStatusMessage(`${targetEntry.name} | ${typeLabel} | ${sizeLabel}`);
  }
}

function handleExplorerMenuAction(action) {
  if (!action) {
    return;
  }

  if (action === "refresh") {
    renderExplorer();
    return;
  }

  if (action === "add-file") {
    const created = createExplorerTextFile("New File.txt");
    if (created) {
      state.explorer.selectedEntryId = created.id;
      renderExplorer();
    }
    return;
  }

  if (action === "map-directory") {
    const created = createExplorerFolder("Mapped Directory");
    if (created) {
      state.explorer.selectedEntryId = created.id;
      renderExplorer();
    }
    return;
  }

  if (action === "open-terminal") {
    openWindow("codingWindow");
    setExplorerStatusMessage("Terminal simulation opened in VSCode.");
    return;
  }

  if (action === "paste") {
    const pasted = pasteExplorerClipboard();
    if (pasted) {
      state.explorer.selectedEntryId = pasted.id;
      renderExplorer();
    } else {
      setExplorerStatusMessage("Nothing to paste.");
    }
    return;
  }

  if (action === "new-folder") {
    const folder = createExplorerFolder("New Folder");
    if (folder) {
      state.explorer.selectedEntryId = folder.id;
      startExplorerRename(folder.id);
    }
    return;
  }

  if (action === "new-text-file") {
    const file = createExplorerTextFile("New Text Document.txt");
    if (file) {
      state.explorer.selectedEntryId = file.id;
      startExplorerRename(file.id);
    }
    return;
  }

  if (action === "properties") {
    const currentNode = getExplorerNodeByPath(state.explorer.path);
    const selected = (currentNode?.children || []).find(
      (entry) => entry.id === (state.explorer.contextEntryId || state.explorer.selectedEntryId)
    );
    if (selected) {
      const typeLabel = selected.kind === "folder" ? "File folder" : selected.type || "File";
      const sizeLabel = selected.kind === "folder" ? "N/A" : selected.size || "N/A";
      setExplorerStatusMessage(`${selected.name} | ${typeLabel} | ${sizeLabel}`);
    } else {
      setExplorerStatusMessage("My PC | Virtual file explorer");
    }
  }
}

function bindExplorerControls() {
  if (!els.explorerRows) {
    return;
  }

  els.explorerBackButton?.addEventListener("click", () => {
    if (state.explorer.historyIndex <= 0) {
      return;
    }

    state.explorer.historyIndex -= 1;
    state.explorer.path = [...state.explorer.history[state.explorer.historyIndex]];
    state.explorer.selectedEntryId = null;
    state.explorer.contextEntryId = null;
    state.explorer.lastPrimaryClickEntryId = null;
    state.explorer.lastPrimaryClickAt = 0;
    hideExplorerMenus();
    renderExplorer();
  });

  els.explorerUpButton?.addEventListener("click", () => {
    if (state.explorer.path.length <= 1) {
      return;
    }
    navigateExplorerTo(state.explorer.path.slice(0, -1));
  });

  els.explorerRefreshButton?.addEventListener("click", () => {
    state.explorer.selectedEntryId = null;
    state.explorer.contextEntryId = null;
    state.explorer.lastPrimaryClickEntryId = null;
    state.explorer.lastPrimaryClickAt = 0;
    hideExplorerMenus();
    renderExplorer();
  });

  els.explorerSortButton?.addEventListener("click", (event) => {
    event.stopPropagation();
    const rect = els.explorerSortButton.getBoundingClientRect();
    openExplorerContextMenu(rect.left, rect.bottom + 4, null, "sort");
  });

  document.querySelectorAll(".explorer-table-header [data-explorer-sort]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const sortBy = button.getAttribute("data-explorer-sort");
      applyExplorerSort(sortBy);
      hideExplorerMenus();
    });
  });

  els.explorerSearch?.addEventListener("input", (event) => {
    state.explorer.search = event.target.value || "";
    renderExplorer();
  });

  els.explorerBreadcrumb?.addEventListener("click", (event) => {
    const crumb = event.target.closest("[data-explorer-crumb-index]");
    if (!crumb) {
      return;
    }

    event.stopPropagation();
    const crumbIndex = Number(crumb.getAttribute("data-explorer-crumb-index"));
    if (Number.isNaN(crumbIndex)) {
      return;
    }

    navigateExplorerTo(state.explorer.path.slice(0, crumbIndex + 1));
  });

  els.explorerRows.addEventListener("click", (event) => {
    if (event.target.closest(".explorer-rename-input")) {
      return;
    }

    const row = event.target.closest(".explorer-row");
    hideExplorerMenus();

    if (!row) {
      if (state.explorer.renamingId) {
        finishExplorerRename(true);
      }
      state.explorer.selectedEntryId = null;
      state.explorer.contextEntryId = null;
      state.explorer.lastPrimaryClickEntryId = null;
      state.explorer.lastPrimaryClickAt = 0;
      renderExplorer();
      return;
    }

    const entryId = row.getAttribute("data-entry-id");
    if (!entryId) {
      return;
    }

    if (state.explorer.renamingId && state.explorer.renamingId !== entryId) {
      finishExplorerRename(true);
    }

    const now = Date.now();
    const isDoublePrimaryClick =
      state.explorer.lastPrimaryClickEntryId === entryId && now - state.explorer.lastPrimaryClickAt <= 420;

    state.explorer.lastPrimaryClickEntryId = entryId;
    state.explorer.lastPrimaryClickAt = now;

    state.explorer.selectedEntryId = entryId;
    state.explorer.contextEntryId = entryId;

    if (isDoublePrimaryClick && state.explorer.renamingId !== entryId) {
      openExplorerEntry(entryId);
      return;
    }

    renderExplorer();
  });

  els.explorerRows.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    event.stopPropagation();

    const row = event.target.closest(".explorer-row");
    if (row) {
      const entryId = row.getAttribute("data-entry-id");
      if (!entryId) {
        return;
      }
      if (state.explorer.renamingId && state.explorer.renamingId !== entryId) {
        finishExplorerRename(true);
      }
      state.explorer.lastPrimaryClickEntryId = null;
      state.explorer.lastPrimaryClickAt = 0;
      state.explorer.selectedEntryId = entryId;
      state.explorer.contextEntryId = entryId;
      renderExplorer();
      openExplorerItemContextMenu(event.clientX, event.clientY, entryId);
      return;
    }

    if (state.explorer.renamingId) {
      finishExplorerRename(true);
    }
    state.explorer.lastPrimaryClickEntryId = null;
    state.explorer.lastPrimaryClickAt = 0;
    state.explorer.selectedEntryId = null;
    state.explorer.contextEntryId = null;
    renderExplorer();
    openExplorerContextMenu(event.clientX, event.clientY, null);
  });

  els.explorerRows.addEventListener("keydown", (event) => {
    if (event.target.closest(".explorer-rename-input")) {
      return;
    }

    const row = event.target.closest(".explorer-row");
    if (!row) {
      return;
    }

    const entryId = row.getAttribute("data-entry-id");
    if (!entryId) {
      return;
    }

    if (event.key === "F2") {
      event.preventDefault();
      startExplorerRename(entryId);
      return;
    }

    if (event.key !== "Enter" || state.explorer.renamingId === entryId) {
      return;
    }

    event.preventDefault();
    openExplorerEntry(entryId);
  });

  els.explorerRows.addEventListener("dragstart", (event) => {
    if (event.target.closest(".explorer-rename-input")) {
      event.preventDefault();
      return;
    }

    const row = event.target.closest(".explorer-row");
    if (!row) {
      return;
    }

    const entryId = row.getAttribute("data-entry-id");
    if (!entryId) {
      return;
    }

    if (state.explorer.renamingId === entryId) {
      event.preventDefault();
      return;
    }

    state.explorer.dragEntryId = entryId;
    event.dataTransfer?.setData("text/plain", entryId);
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = "move";
    }
  });

  els.explorerRows.addEventListener("dragover", (event) => {
    const row = event.target.closest(".explorer-row");
    if (!row || row.getAttribute("data-entry-kind") !== "folder") {
      return;
    }

    if (!state.explorer.dragEntryId || state.explorer.dragEntryId === row.getAttribute("data-entry-id")) {
      return;
    }

    event.preventDefault();
    clearExplorerDropTargets();
    row.classList.add("is-drop-target");
  });

  els.explorerRows.addEventListener("dragleave", (event) => {
    const row = event.target.closest(".explorer-row");
    if (row) {
      row.classList.remove("is-drop-target");
    }
  });

  els.explorerRows.addEventListener("drop", (event) => {
    const row = event.target.closest(".explorer-row");
    clearExplorerDropTargets();
    if (!row || row.getAttribute("data-entry-kind") !== "folder" || !state.explorer.dragEntryId) {
      return;
    }

    event.preventDefault();
    const moved = moveExplorerEntryToFolder(state.explorer.dragEntryId, row.getAttribute("data-entry-id"));
    if (moved) {
      state.explorer.selectedEntryId = state.explorer.dragEntryId;
      renderExplorer();
    }
  });

  els.explorerRows.addEventListener("dragend", () => {
    state.explorer.dragEntryId = null;
    clearExplorerDropTargets();
  });

  els.explorerRows.addEventListener("input", (event) => {
    const renameInput = event.target.closest("[data-explorer-rename-input]");
    if (!renameInput) {
      return;
    }
    state.explorer.renameDraft = renameInput.value;
  });

  els.explorerRows.addEventListener("keydown", (event) => {
    const renameInput = event.target.closest("[data-explorer-rename-input]");
    if (!renameInput) {
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      finishExplorerRename(true);
      renderExplorer();
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      finishExplorerRename(false);
      renderExplorer();
    }
  });

  els.explorerRows.addEventListener("focusout", (event) => {
    const renameInput = event.target.closest("[data-explorer-rename-input]");
    if (!renameInput) {
      return;
    }

    if (!state.explorer.renamingId) {
      return;
    }

    finishExplorerRename(true);
    renderExplorer();
  });

  els.explorerContextMenu?.addEventListener("click", (event) => {
    event.stopPropagation();

    const toggleButton = event.target.closest("[data-explorer-submenu-toggle]");
    if (toggleButton) {
      const submenu = toggleButton.getAttribute("data-explorer-submenu-toggle");
      toggleExplorerSubmenu(submenu);
      return;
    }

    const sortButton = event.target.closest("[data-explorer-sort]");
    if (sortButton) {
      applyExplorerSort(sortButton.getAttribute("data-explorer-sort"));
      hideExplorerMenus();
      return;
    }

    const actionButton = event.target.closest("[data-explorer-action]");
    if (!actionButton) {
      return;
    }

    if (actionButton.getAttribute("aria-disabled") === "true") {
      return;
    }

    handleExplorerMenuAction(actionButton.getAttribute("data-explorer-action"));
    hideExplorerMenus();
  });

  els.explorerContextMenu?.addEventListener("mouseover", (event) => {
    const toggleButton = event.target.closest("[data-explorer-submenu-toggle]");
    if (toggleButton) {
      toggleExplorerSubmenu(toggleButton.getAttribute("data-explorer-submenu-toggle"), true);
    }
  });

  els.explorerContextMenu?.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    event.stopPropagation();
  });

  els.explorerItemContextMenu?.addEventListener("click", (event) => {
    event.stopPropagation();

    const actionButton = event.target.closest("[data-explorer-item-action]");
    if (!actionButton) {
      return;
    }

    handleExplorerItemMenuAction(actionButton.getAttribute("data-explorer-item-action"));
    hideExplorerMenus();
  });

  els.explorerItemContextMenu?.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    event.stopPropagation();
  });
}

function navigateExplorerTo(path, pushHistory = true) {
  const normalizedPath = Array.isArray(path) && path.length ? path : [EXPLORER_ROOT_ID];
  if (normalizedPath[0] !== EXPLORER_ROOT_ID) {
    return;
  }

  const node = getExplorerNodeByPath(normalizedPath);
  if (!node) {
    return;
  }

  state.explorer.path = [...normalizedPath];
  state.explorer.selectedEntryId = null;
  state.explorer.contextEntryId = null;
  state.explorer.renamingId = null;
  state.explorer.renameDraft = "";
  state.explorer.renameNeedsFocus = false;
  state.explorer.lastPrimaryClickEntryId = null;
  state.explorer.lastPrimaryClickAt = 0;
  hideExplorerMenus();

  if (pushHistory) {
    const history = state.explorer.history.slice(0, state.explorer.historyIndex + 1);
    history.push([...normalizedPath]);
    state.explorer.history = history;
    state.explorer.historyIndex = history.length - 1;
  }

  renderExplorer();
}

function openExplorerEntry(entryId) {
  const currentNode = getExplorerNodeByPath(state.explorer.path);
  const entry = (currentNode?.children || []).find((item) => item.id === entryId);
  if (!entry) {
    return;
  }

  if (entry.kind === "folder") {
    navigateExplorerTo([...state.explorer.path, entry.id]);
    return;
  }

  const action = entry.action;
  if (!action) {
    return;
  }

  if (action.type === "open-window") {
    if (action.workspace) {
      state.codingWorkspace = action.workspace;
      updateCodingWorkspace();
    }
    openWindow(action.windowId);
    return;
  }

  if (action.type === "open-project") {
    const project = findProjectById(action.projectId);
    if (project) {
      openProjectInPortfolio(project, true);
    }
    return;
  }

  if (action.type === "open-url" && action.url) {
    window.open(action.url, "_blank", "noopener,noreferrer");
  }
}

function renderExplorer() {
  if (!els.explorerRows || !els.explorerBreadcrumb) {
    return;
  }

  const currentNode = getExplorerNodeByPath(state.explorer.path) || getExplorerNodeByPath([EXPLORER_ROOT_ID]);
  if (!currentNode) {
    return;
  }

  if (!getExplorerNodeByPath(state.explorer.path)) {
    state.explorer.path = [EXPLORER_ROOT_ID];
  }

  const breadcrumbNodes = getExplorerBreadcrumbNodes(state.explorer.path);
  els.explorerBreadcrumb.innerHTML = breadcrumbNodes
    .map(
      (node, index) => `
        <button class="explorer-crumb" type="button" data-explorer-crumb-index="${index}">
          ${escapeHtml(node.name)}
        </button>
        ${index < breadcrumbNodes.length - 1 ? '<span class="explorer-crumb-sep">&#8250;</span>' : ""}
      `
    )
    .join("");

  const entries = getFilteredExplorerEntries(currentNode);
  const selectedEntryVisible = entries.some((entry) => entry.id === state.explorer.selectedEntryId);
  if (!selectedEntryVisible) {
    state.explorer.selectedEntryId = null;
  }
  const renamingEntryVisible = entries.some((entry) => entry.id === state.explorer.renamingId);
  if (!renamingEntryVisible) {
    state.explorer.renamingId = null;
    state.explorer.renameDraft = "";
    state.explorer.renameNeedsFocus = false;
  }

  els.explorerRows.innerHTML = entries.length
    ? entries
        .map((entry) => {
          const isSelected = entry.id === state.explorer.selectedEntryId;
          const isRenaming = entry.id === state.explorer.renamingId;
          const typeLabel = entry.kind === "folder" ? "File folder" : entry.type || "File";
          const sizeLabel = entry.kind === "folder" ? "" : entry.size || "";
          const renameValue = isRenaming ? state.explorer.renameDraft || entry.name : "";
          return `
            <div
              class="explorer-row${isSelected ? " is-selected" : ""}"
              tabindex="0"
              role="row"
              draggable="${isRenaming ? "false" : "true"}"
              data-entry-id="${escapeHtml(entry.id)}"
              data-entry-kind="${escapeHtml(entry.kind)}"
            >
              <span class="explorer-row-name">
                <span class="explorer-entry-icon ${entry.kind === "folder" ? "is-folder" : "is-file"}" aria-hidden="true"></span>
                ${
                  isRenaming
                    ? `<input class="explorer-rename-input" type="text" name="file_name" autocomplete="off" value="${escapeHtml(renameValue)}" data-explorer-rename-input="${escapeHtml(entry.id)}" aria-label="Rename ${escapeHtml(entry.name)}" />`
                    : `<span class="explorer-entry-text">${escapeHtml(entry.name)}</span>`
                }
              </span>
              <span class="explorer-row-date">${escapeHtml(entry.modified || EXPLORER_TIMESTAMP)}</span>
              <span class="explorer-row-type">${escapeHtml(typeLabel)}</span>
              <span class="explorer-row-size">${escapeHtml(sizeLabel)}</span>
            </div>
          `;
        })
        .join("")
    : '<p class="explorer-empty">No files match your search.</p>';

  if (state.explorer.renamingId && state.explorer.renameNeedsFocus) {
    const renameInput = Array.from(els.explorerRows.querySelectorAll("[data-explorer-rename-input]")).find(
      (input) => input.getAttribute("data-explorer-rename-input") === state.explorer.renamingId
    );
    if (renameInput) {
      renameInput.focus();
      renameInput.select();
    }
    state.explorer.renameNeedsFocus = false;
  }

  if (els.explorerItemCount) {
    els.explorerItemCount.textContent = `${entries.length} item${entries.length === 1 ? "" : "s"}`;
  }
  if (els.explorerPathLabel) {
    els.explorerPathLabel.textContent = breadcrumbNodes.map((node) => node.name).join(" > ");
  }

  if (els.explorerBackButton) {
    els.explorerBackButton.disabled = state.explorer.historyIndex <= 0;
  }
  if (els.explorerUpButton) {
    els.explorerUpButton.disabled = state.explorer.path.length <= 1;
  }

  if (els.explorerSortButton) {
    const sortLabelMap = {
      name: "Name",
      size: "Size",
      type: "Item type",
      modified: "Date modified"
    };
    const directionMarker = state.explorer.sortDirection === "desc" ? " (Desc)" : "";
    els.explorerSortButton.textContent = `Sort by: ${sortLabelMap[state.explorer.sortBy]}${directionMarker}`;
  }

  document.querySelectorAll(".explorer-col-button[data-explorer-sort]").forEach((button) => {
    button.classList.toggle("is-active", button.getAttribute("data-explorer-sort") === state.explorer.sortBy);
  });

  els.explorerContextMenu?.querySelectorAll("[data-explorer-sort]").forEach((button) => {
    button.classList.toggle("is-active", button.getAttribute("data-explorer-sort") === state.explorer.sortBy);
  });

  const clipboardEntryId = state.explorer.clipboard?.entryId;
  const clipboardExists = Boolean(clipboardEntryId && findExplorerNodeInfoById(clipboardEntryId));
  if (!clipboardExists) {
    state.explorer.clipboard = null;
  }
  const pasteButton = els.explorerContextMenu?.querySelector("[data-explorer-action=\"paste\"]");
  if (pasteButton) {
    pasteButton.setAttribute("aria-disabled", String(!clipboardExists));
    pasteButton.classList.toggle("is-disabled", !clipboardExists);
  }
}

function bindWallpaperPicker() {
  if (!els.wallpaperPicker) {
    return;
  }

  els.wallpaperPicker.querySelectorAll("[data-wallpaper]").forEach((button) => {
    button.addEventListener("click", () => {
      const wallpaper = button.getAttribute("data-wallpaper");
      setWallpaper(wallpaper);
      announceDesktop(`Selected ${button.querySelector("span")?.textContent || "wallpaper"}.`);
    });
  });

  updateWallpaperSelection();
}

function bindSearchAndFilter() {
  if (!els.searchProjects || !els.filterTools) {
    return;
  }

  els.searchProjects.addEventListener("input", (event) => {
    state.activeCodingFilter.text = event.target.value.trim().toLowerCase();
    renderCodingProjects();
  });

  els.filterTools.addEventListener("change", (event) => {
    state.activeCodingFilter.tool = event.target.value;
    renderCodingProjects();
  });
}

function bindCodingWorkspaceTabs() {
  document.querySelectorAll("[data-coding-workspace]").forEach((button) => {
    button.addEventListener("click", () => {
      state.codingWorkspace = button.getAttribute("data-coding-workspace") || "projects";
      updateCodingWorkspace();
    });
  });
}

function updateCodingWorkspace() {
  const showProjects = state.codingWorkspace === "projects";
  if (els.codingProjectsWorkspace) {
    els.codingProjectsWorkspace.hidden = !showProjects;
  }
  if (els.lolDemoWorkspace) {
    els.lolDemoWorkspace.hidden = showProjects;
  }

  document.querySelectorAll("[data-coding-workspace]").forEach((button) => {
    const isActive = button.getAttribute("data-coding-workspace") === state.codingWorkspace;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function bindCodingControls() {
  els.sortCodingProjects?.addEventListener("change", (event) => {
    state.activeCodingFilter.sort = event.target.value;
    renderCodingProjects();
  });

  document.querySelectorAll("[data-coding-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.codingView = button.getAttribute("data-coding-view") || "cards";
      updateCodingView();
    });
  });
}

function bindLolDemoControls() {
  const numericIds = [
    "lolDemoGameLength",
    "lolDemoGoldLead",
    "lolDemoDeaths",
    "lolDemoVision",
    "lolDemoObjectives",
    "lolDemoConsistency"
  ];

  numericIds.forEach((id) => {
    const input = els[id];
    if (!input) {
      return;
    }

    input.addEventListener("input", () => {
      syncLolDemoStateFromControls();
      updateLolDemoValueLabels();
      runLolDemoAnalysis();
    });
  });

  [els.lolDemoChampion, els.lolDemoRole].forEach((input) => {
    input?.addEventListener("change", () => {
      syncLolDemoStateFromControls();
      runLolDemoAnalysis();
    });
  });

  els.lolDemoRunButton?.addEventListener("click", () => {
    syncLolDemoStateFromControls();
    runLolDemoAnalysis();
  });

  els.lolDemoResetButton?.addEventListener("click", () => {
    state.lolDemo = { ...LOL_DEMO_DEFAULTS };
    syncLolDemoControlsFromState();
    runLolDemoAnalysis();
  });
}

function syncLolDemoControlsFromState() {
  if (!els.lolDemoChampion) {
    return;
  }

  const { champion, role, gameLength, goldLead, deaths, vision, objectives, consistency } = state.lolDemo;
  els.lolDemoChampion.value = champion;
  els.lolDemoRole.value = role;
  els.lolDemoGameLength.value = String(gameLength);
  els.lolDemoGoldLead.value = String(goldLead);
  els.lolDemoDeaths.value = String(deaths);
  els.lolDemoVision.value = String(vision);
  els.lolDemoObjectives.value = String(objectives);
  els.lolDemoConsistency.value = String(consistency);
  updateLolDemoValueLabels();
}

function syncLolDemoStateFromControls() {
  state.lolDemo = {
    champion: els.lolDemoChampion?.value || LOL_DEMO_DEFAULTS.champion,
    role: els.lolDemoRole?.value || LOL_DEMO_DEFAULTS.role,
    gameLength: Number(els.lolDemoGameLength?.value || LOL_DEMO_DEFAULTS.gameLength),
    goldLead: Number(els.lolDemoGoldLead?.value || LOL_DEMO_DEFAULTS.goldLead),
    deaths: Number(els.lolDemoDeaths?.value || LOL_DEMO_DEFAULTS.deaths),
    vision: Number(els.lolDemoVision?.value || LOL_DEMO_DEFAULTS.vision),
    objectives: Number(els.lolDemoObjectives?.value || LOL_DEMO_DEFAULTS.objectives),
    consistency: Number(els.lolDemoConsistency?.value || LOL_DEMO_DEFAULTS.consistency)
  };
}

function updateLolDemoValueLabels() {
  if (!els.lolDemoGameLengthValue) {
    return;
  }

  const { gameLength, goldLead, deaths, vision, objectives, consistency } = state.lolDemo;
  els.lolDemoGameLengthValue.textContent = `${gameLength} min`;
  els.lolDemoGoldLeadValue.textContent = `${goldLead >= 0 ? "+" : ""}${goldLead}g`;
  els.lolDemoDeathsValue.textContent = String(deaths);
  els.lolDemoVisionValue.textContent = String(vision);
  els.lolDemoObjectivesValue.textContent = String(objectives);
  els.lolDemoConsistencyValue.textContent = String(consistency);
}

function bindSolidworksControls() {
  els.solidworksSort?.addEventListener("change", (event) => {
    state.solidworksSort = event.target.value;
    renderSolidworksProjects();
  });
}

let wordStatusTimer = null;

function bindWordAppControls() {
  const wordWindow = document.getElementById("detailWindow");
  if (!wordWindow || !els.wordEditor) {
    return;
  }

  const fullscreenToggle = wordWindow.querySelector('[data-fullscreen-window="detailWindow"]');
  if (fullscreenToggle) {
    fullscreenToggle.innerHTML = "&#9723;";
  }

  if (!els.wordEditor.innerHTML.trim()) {
    els.wordEditor.innerHTML = WORD_DEFAULT_HTML;
  }

  applyWordDocumentTitle();
  resetWordTypingMode();
  updateWordZoom();
  updateWordViewClasses();
  updateWordStats();
  initializeWordTablePicker();

  wordWindow.querySelectorAll("[data-word-menu-button]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const menuId = button.getAttribute("data-word-menu-button");
      if (!menuId) {
        return;
      }

      if (state.word.openMenu === menuId) {
        closeWordMenus();
        return;
      }

      openWordMenu(menuId, button);
    });

    button.addEventListener("mouseenter", () => {
      const menuId = button.getAttribute("data-word-menu-button");
      if (!menuId || state.word.openMenu === null || state.word.openMenu === menuId) {
        return;
      }
      openWordMenu(menuId, button);
    });
  });

  wordWindow.querySelectorAll(".word-menu-dropdown [data-word-command]").forEach((button) => {
    button.addEventListener("click", () => {
      const command = button.getAttribute("data-word-command");
      if (command) {
        runWordMenuCommand(command);
      }
      closeWordMenus();
    });
  });

  wordWindow.querySelectorAll(".word-menu-dropdown [data-word-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.getAttribute("data-word-action");
      if (action === "insert-table") {
        openWordTablePicker();
        return;
      }
      runWordAction(action);
      closeWordMenus();
    });
  });

  wordWindow.querySelectorAll(".word-toolbar-row [data-word-command]").forEach((button) => {
    button.addEventListener("click", () => {
      const command = button.getAttribute("data-word-command");
      if (!command) {
        return;
      }
      runWordMenuCommand(command);
    });
  });

  wordWindow.querySelectorAll(".word-toolbar-row [data-word-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.getAttribute("data-word-action");
      if (!action) {
        return;
      }
      runWordAction(action);
    });
  });

  els.wordToolbarZoom?.addEventListener("change", (event) => {
    state.word.zoom = clamp(Number(event.target.value || 1), 0.7, 1.6);
    updateWordZoom();
  });

  els.wordToolbarStyle?.addEventListener("change", (event) => {
    const style = event.target.value || "p";
    executeWordCommand("formatBlock", style);
  });

  els.wordToolbarFont?.addEventListener("change", (event) => {
    const fontName = event.target.value || "Calibri";
    executeWordCommand("fontName", fontName);
  });

  els.wordToolbarFontSize?.addEventListener("change", (event) => {
    const size = clamp(Number(event.target.value || 11), 8, 72);
    event.target.value = String(size);
    executeWordCommand("fontSize", mapWordFontSize(size));
  });

  els.wordInsertTableItem?.addEventListener("mouseenter", () => {
    openWordTablePicker();
  });

  els.wordInsertTableItem?.addEventListener("focus", () => {
    openWordTablePicker();
  });

  els.wordInsertTableItem?.addEventListener("click", (event) => {
    event.preventDefault();
    openWordTablePicker();
  });

  els.wordInsertMenu?.querySelectorAll(".word-menu-item").forEach((menuItem) => {
    if (menuItem === els.wordInsertTableItem) {
      return;
    }
    menuItem.addEventListener("mouseenter", () => {
      closeWordTablePicker();
    });
  });

  els.wordFileInput?.addEventListener("change", () => {
    const file = els.wordFileInput.files?.[0];
    if (file) {
      loadWordFile(file);
    }
    els.wordFileInput.value = "";
  });

  ["input", "keyup", "mouseup", "focus"].forEach((eventName) => {
    els.wordEditor.addEventListener(eventName, () => {
      updateWordStats();
    });
  });

  wordWindow.addEventListener("mousedown", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const isMenuButton = Boolean(target.closest("[data-word-menu-button]"));
    const isMenuBody = Boolean(target.closest(".word-menu-dropdown"));
    if (!isMenuButton && !isMenuBody) {
      closeWordMenus();
    }
  });

  document.addEventListener("mousedown", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }
    if (!wordWindow.contains(target)) {
      closeWordMenus();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeWordMenus();
    }
  });
}

function openWordMenu(menuId, buttonEl) {
  const menu = els.wordMenuLayer?.querySelector(`[data-word-menu="${menuId}"]`);
  if (!menu || !els.wordMenuShell) {
    return;
  }

  closeWordMenus();
  state.word.openMenu = menuId;

  const shellRect = els.wordMenuShell.getBoundingClientRect();
  const buttonRect = buttonEl.getBoundingClientRect();
  const menuRowRect = els.wordMenuBar?.getBoundingClientRect();
  const left = Math.max(8, Math.round(buttonRect.left - shellRect.left));
  const top = Math.max(44, Math.round((menuRowRect?.bottom || buttonRect.bottom) - shellRect.top + 2));
  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
  menu.hidden = false;

  buttonEl.classList.add("is-open");
  buttonEl.setAttribute("aria-expanded", "true");
  syncWordMenuCheckStates();
}

function closeWordMenus() {
  if (state.word.openMenu === null) {
    return;
  }

  state.word.openMenu = null;
  closeWordTablePicker();
  document.querySelectorAll(".word-menu-dropdown[data-word-menu]").forEach((menu) => {
    menu.hidden = true;
  });
  document.querySelectorAll("[data-word-menu-button]").forEach((button) => {
    button.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
  });
}

function initializeWordTablePicker() {
  if (!els.wordTablePickerGrid || !els.wordTablePickerSize) {
    return;
  }

  if (els.wordTablePickerGrid.dataset.initialized === "true") {
    return;
  }

  const max = state.word.tablePicker.max || 15;
  const fragment = document.createDocumentFragment();

  for (let row = 1; row <= max; row += 1) {
    for (let col = 1; col <= max; col += 1) {
      const cell = document.createElement("button");
      cell.className = "word-table-cell";
      cell.type = "button";
      cell.setAttribute("data-table-row", String(row));
      cell.setAttribute("data-table-col", String(col));
      cell.setAttribute("aria-label", `Insert table ${col} by ${row}`);
      fragment.appendChild(cell);
    }
  }

  els.wordTablePickerGrid.appendChild(fragment);
  els.wordTablePickerGrid.dataset.initialized = "true";
  els.wordTablePickerGrid.style.setProperty("--table-picker-max", String(max));
  updateWordTablePickerViewport();
  updateWordTablePickerSelection(1, 1);

  els.wordTablePickerGrid.addEventListener("mousemove", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }
    const cell = target.closest(".word-table-cell");
    if (!cell) {
      return;
    }

    const row = Number(cell.getAttribute("data-table-row") || "1");
    const col = Number(cell.getAttribute("data-table-col") || "1");

    const nextVisibleRows = row >= state.word.tablePicker.visibleRows
      ? Math.min(max, state.word.tablePicker.visibleRows + 1)
      : Math.max(5, row + 1);
    const nextVisibleCols = col >= state.word.tablePicker.visibleCols
      ? Math.min(max, state.word.tablePicker.visibleCols + 1)
      : Math.max(5, col + 1);
    state.word.tablePicker.visibleRows = nextVisibleRows;
    state.word.tablePicker.visibleCols = nextVisibleCols;

    updateWordTablePickerViewport();
    updateWordTablePickerSelection(row, col);
  });

  els.wordTablePickerGrid.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }
    const cell = target.closest(".word-table-cell");
    if (!cell) {
      return;
    }

    const rows = Number(cell.getAttribute("data-table-row") || "1");
    const cols = Number(cell.getAttribute("data-table-col") || "1");
    insertWordTable(rows, cols);
    closeWordMenus();
  });

  els.wordTablePicker?.addEventListener("mouseleave", () => {
    closeWordTablePicker();
  });
}

function openWordTablePicker() {
  if (!els.wordTablePicker || state.word.openMenu !== "insert") {
    return;
  }

  state.word.tablePicker.visibleRows = 5;
  state.word.tablePicker.visibleCols = 5;
  state.word.tablePicker.rows = 1;
  state.word.tablePicker.cols = 1;
  state.word.tablePicker.open = true;
  els.wordTablePicker.hidden = false;
  if (els.wordInsertTableItem) {
    els.wordInsertTableItem.setAttribute("aria-expanded", "true");
  }

  if (els.wordInsertMenu && els.wordInsertTableItem) {
    const pickerTop = Math.max(4, els.wordInsertTableItem.offsetTop - 4);
    const pickerLeft = Math.max(0, els.wordInsertMenu.offsetWidth - 3);
    els.wordTablePicker.style.top = `${pickerTop}px`;
    els.wordTablePicker.style.left = `${pickerLeft}px`;
  }

  updateWordTablePickerViewport();
  updateWordTablePickerSelection(1, 1);
}

function closeWordTablePicker() {
  if (!els.wordTablePicker) {
    return;
  }

  state.word.tablePicker.open = false;
  els.wordTablePicker.hidden = true;
  if (els.wordInsertTableItem) {
    els.wordInsertTableItem.setAttribute("aria-expanded", "false");
  }
}

function updateWordTablePickerViewport() {
  if (!els.wordTablePickerGrid) {
    return;
  }

  const max = state.word.tablePicker.max || 15;
  const visibleRows = clamp(Number(state.word.tablePicker.visibleRows) || 5, 1, max);
  const visibleCols = clamp(Number(state.word.tablePicker.visibleCols) || 5, 1, max);
  state.word.tablePicker.visibleRows = visibleRows;
  state.word.tablePicker.visibleCols = visibleCols;

  els.wordTablePickerGrid.style.setProperty("--table-picker-visible-cols", String(visibleCols));

  els.wordTablePickerGrid.querySelectorAll(".word-table-cell").forEach((cell) => {
    const row = Number(cell.getAttribute("data-table-row") || "1");
    const col = Number(cell.getAttribute("data-table-col") || "1");
    const isVisible = row <= visibleRows && col <= visibleCols;
    cell.classList.toggle("is-hidden", !isVisible);
  });
}

function updateWordTablePickerSelection(rows, cols) {
  const max = state.word.tablePicker.max || 15;
  const safeRows = clamp(Number(rows) || 1, 1, Math.min(max, state.word.tablePicker.visibleRows || 5));
  const safeCols = clamp(Number(cols) || 1, 1, Math.min(max, state.word.tablePicker.visibleCols || 5));

  state.word.tablePicker.rows = safeRows;
  state.word.tablePicker.cols = safeCols;

  if (els.wordTablePickerSize) {
    els.wordTablePickerSize.textContent = `${safeCols} x ${safeRows}`;
  }

  if (!els.wordTablePickerGrid) {
    return;
  }

  els.wordTablePickerGrid.querySelectorAll(".word-table-cell").forEach((cell) => {
    const row = Number(cell.getAttribute("data-table-row") || "1");
    const col = Number(cell.getAttribute("data-table-col") || "1");
    cell.classList.toggle("is-selected", row <= safeRows && col <= safeCols);
  });
}

function focusWordEditor() {
  if (!els.wordEditor) {
    return;
  }
  els.wordEditor.focus();
}

function resetWordTypingMode() {
  if (!els.wordEditor) {
    return;
  }

  focusWordEditor();
  try {
    if (document.queryCommandState("bold")) {
      document.execCommand("bold", false, null);
    }
  } catch (error) {
    // Ignore unsupported state checks.
  }
}

function mapWordFontSize(sizePx) {
  const size = clamp(Number(sizePx) || 11, 8, 72);
  if (size <= 10) {
    return 1;
  }
  if (size <= 12) {
    return 2;
  }
  if (size <= 16) {
    return 3;
  }
  if (size <= 22) {
    return 4;
  }
  if (size <= 29) {
    return 5;
  }
  if (size <= 43) {
    return 6;
  }
  return 7;
}

function executeWordCommand(command, value = null) {
  if (!els.wordEditor) {
    return;
  }

  focusWordEditor();

  try {
    document.execCommand("styleWithCSS", false, true);
    document.execCommand(command, false, value);
    updateWordStats();
    setWordStatusMessage("Formatting applied.");
  } catch (error) {
    setWordStatusMessage("This formatting command is not supported in your browser.", true);
  }
}

function runWordMenuCommand(command) {
  if (!command) {
    return;
  }

  if (command === "createLink") {
    const link = window.prompt("Enter URL", "https://");
    if (!link) {
      setWordStatusMessage("Link insert canceled.");
      return;
    }
    executeWordCommand("createLink", link);
    return;
  }

  if (command === "delete") {
    executeWordCommand("forwardDelete");
    return;
  }

  executeWordCommand(command);
}

function runWordAction(action) {
  if (!action || !els.wordEditor) {
    return;
  }

  if (action === "new") {
    els.wordEditor.innerHTML = WORD_DEFAULT_HTML;
    state.word.documentName = "Untitled document";
    applyWordDocumentTitle();
    resetWordTypingMode();
    updateWordStats();
    setWordStatusMessage("New document ready.");
    focusWordEditor();
    return;
  }

  if (action === "open") {
    els.wordFileInput?.click();
    return;
  }

  if (action === "toolbar-font-dec" || action === "toolbar-font-inc") {
    const currentSize = clamp(Number(els.wordToolbarFontSize?.value || 11), 8, 72);
    const nextSize = clamp(currentSize + (action === "toolbar-font-inc" ? 1 : -1), 8, 72);
    if (els.wordToolbarFontSize) {
      els.wordToolbarFontSize.value = String(nextSize);
    }
    executeWordCommand("fontSize", mapWordFontSize(nextSize));
    return;
  }

  if (action === "save-txt") {
    const content = (els.wordEditor.textContent || "").replace(/\u00a0/g, " ");
    downloadWordDocument(`${normalizeWordFileName(state.word.documentName)}.txt`, content, "text/plain;charset=utf-8");
    setWordStatusMessage("Saved as .txt");
    return;
  }

  if (action === "save-html") {
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(state.word.documentName)}</title></head><body>${els.wordEditor.innerHTML}</body></html>`;
    downloadWordDocument(`${normalizeWordFileName(state.word.documentName)}.html`, html, "text/html;charset=utf-8");
    setWordStatusMessage("Saved as .html");
    return;
  }

  if (action === "make-copy") {
    const copyName = `Copy of ${state.word.documentName}`;
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(copyName)}</title></head><body>${els.wordEditor.innerHTML}</body></html>`;
    downloadWordDocument(`${normalizeWordFileName(copyName)}.html`, html, "text/html;charset=utf-8");
    setWordStatusMessage("Copy downloaded.");
    return;
  }

  if (action === "share-doc") {
    setWordStatusMessage("Share panel is not connected yet. Use GitHub/Live links from your portfolio apps.");
    return;
  }

  if (action === "email-doc") {
    const subject = encodeURIComponent(state.word.documentName);
    const body = encodeURIComponent((els.wordEditor.textContent || "").slice(0, 1800));
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
    setWordStatusMessage("Opening your email client.");
    return;
  }

  if (action === "rename-document") {
    const renamed = window.prompt("Rename document", state.word.documentName);
    if (!renamed) {
      setWordStatusMessage("Rename canceled.");
      return;
    }

    const cleanName = renamed.trim();
    if (!cleanName.length) {
      setWordStatusMessage("Document name cannot be empty.", true);
      return;
    }

    state.word.documentName = cleanName;
    applyWordDocumentTitle();
    setWordStatusMessage(`Renamed to "${cleanName}".`);
    return;
  }

  if (action === "page-setup") {
    setWordStatusMessage("Page setup panel is coming next.");
    return;
  }

  if (action === "print-doc") {
    window.print();
    setWordStatusMessage("Print dialog opened.");
    return;
  }

  if (action === "paste") {
    if (!navigator.clipboard?.readText) {
      executeWordCommand("paste");
      return;
    }

    navigator.clipboard
      .readText()
      .then((clipboardText) => {
        if (!clipboardText) {
          setWordStatusMessage("Clipboard is empty.");
          return;
        }
        insertWordHtmlAtCursor(escapeHtml(clipboardText).replace(/\n/g, "<br>"));
        setWordStatusMessage("Text pasted.");
      })
      .catch(() => {
        executeWordCommand("paste");
      });
    return;
  }

  if (action === "style-normal") {
    executeWordCommand("formatBlock", "p");
    return;
  }

  if (action === "style-heading1") {
    executeWordCommand("formatBlock", "h1");
    return;
  }

  if (action === "style-heading2") {
    executeWordCommand("formatBlock", "h2");
    return;
  }

  if (action === "style-title") {
    executeWordCommand("formatBlock", "h1");
    executeWordCommand("justifyCenter");
    return;
  }

  if (action === "insert-date") {
    insertWordHtmlAtCursor(new Date().toLocaleDateString());
    setWordStatusMessage("Date inserted.");
    return;
  }

  if (action === "insert-time") {
    insertWordHtmlAtCursor(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
    setWordStatusMessage("Time inserted.");
    return;
  }

  if (action === "insert-line") {
    insertWordHtmlAtCursor("<hr />");
    setWordStatusMessage("Horizontal line inserted.");
    return;
  }

  if (action === "insert-page-break") {
    insertWordHtmlAtCursor('<div style="page-break-after: always; border-top: 1px dashed #999; margin: 18px 0;"></div>');
    setWordStatusMessage("Page break inserted.");
    return;
  }

  if (action === "insert-table") {
    openWordTablePicker();
    setWordStatusMessage("Choose table size from the grid.");
    return;
  }

  if (action === "theme-clean") {
    els.wordCanvas?.classList.remove("is-theme-modern");
    setWordStatusMessage("Clean page theme applied.");
    return;
  }

  if (action === "theme-modern") {
    els.wordCanvas?.classList.add("is-theme-modern");
    setWordStatusMessage("Modern page theme applied.");
    return;
  }

  if (action === "align-left") {
    els.wordCanvas?.classList.add("is-page-left");
    setWordStatusMessage("Page aligned to left.");
    return;
  }

  if (action === "align-center") {
    els.wordCanvas?.classList.remove("is-page-left");
    setWordStatusMessage("Page centered.");
    return;
  }

  if (action === "insert-citation") {
    insertWordHtmlAtCursor("[Source: Author, 2026]");
    setWordStatusMessage("Citation inserted.");
    return;
  }

  if (action === "insert-signature") {
    insertWordHtmlAtCursor("<p>Best regards,</p><p><strong>Jay Patel</strong></p>");
    setWordStatusMessage("Signature block inserted.");
    return;
  }

  if (action === "word-count") {
    updateWordStats(true);
    return;
  }

  if (action === "find-replace") {
    const searchFor = window.prompt("Find what");
    if (!searchFor) {
      setWordStatusMessage("Find and replace canceled.");
      return;
    }
    const replaceWith = window.prompt("Replace with", "");
    const escapedFind = searchFor.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const finder = new RegExp(escapedFind, "gi");
    const before = els.wordEditor.innerHTML;
    const after = before.replace(finder, replaceWith || "");
    if (after === before) {
      setWordStatusMessage("No matches found.");
      return;
    }
    els.wordEditor.innerHTML = after;
    updateWordStats();
    setWordStatusMessage("Find and replace complete.");
    return;
  }

  if (action === "toggle-print-layout") {
    state.word.showPrintLayout = !state.word.showPrintLayout;
    updateWordViewClasses();
    setWordStatusMessage(state.word.showPrintLayout ? "Print layout enabled." : "Print layout hidden.");
    return;
  }

  if (action === "toggle-ruler") {
    state.word.showRuler = !state.word.showRuler;
    updateWordViewClasses();
    setWordStatusMessage(state.word.showRuler ? "Ruler shown." : "Ruler hidden.");
    return;
  }

  if (action === "toggle-nonprinting") {
    state.word.showNonPrinting = !state.word.showNonPrinting;
    updateWordViewClasses();
    setWordStatusMessage(state.word.showNonPrinting ? "Non-printing characters shown." : "Non-printing characters hidden.");
    return;
  }

  if (action === "toggle-fullscreen") {
    toggleWordFullscreen();
    return;
  }

  if (action === "insert-image") {
    const imageUrl = window.prompt("Image URL");
    if (!imageUrl) {
      setWordStatusMessage("Insert image canceled.");
      return;
    }
    insertWordHtmlAtCursor(`<img src="${escapeHtml(imageUrl)}" alt="" style="max-width:100%; height:auto;" />`);
    setWordStatusMessage("Image inserted.");
    return;
  }

  if (action === "format-align-indent") {
    executeWordCommand("justifyLeft");
    setWordStatusMessage("Alignment menu action applied.");
    return;
  }

  if (action === "format-line-space") {
    const lineSpacing = window.prompt("Line spacing (e.g. 1.15, 1.5, 2)", "1.5");
    if (!lineSpacing) {
      setWordStatusMessage("Line spacing unchanged.");
      return;
    }
    const parsed = Number(lineSpacing);
    if (!Number.isFinite(parsed) || parsed < 0.8 || parsed > 3.2) {
      setWordStatusMessage("Invalid line spacing value.", true);
      return;
    }
    els.wordEditor.style.lineHeight = String(parsed);
    setWordStatusMessage(`Line spacing set to ${parsed}.`);
    return;
  }

  if (action === "format-bullets") {
    executeWordCommand("insertUnorderedList");
    return;
  }

  if (action === "insert-page-number") {
    insertWordHtmlAtCursor("<p style=\"text-align:right; color:#666;\">Page 1</p>");
    setWordStatusMessage("Page number inserted.");
    return;
  }

  if (action === "toggle-page-orientation") {
    state.word.landscape = !state.word.landscape;
    updateWordViewClasses();
    setWordStatusMessage(state.word.landscape ? "Landscape orientation." : "Portrait orientation.");
    return;
  }

  if (action === "review-edits") {
    setWordStatusMessage("Review mode mockup coming next.");
    return;
  }

  if (action === "translate-document") {
    setWordStatusMessage("Translate tool placeholder: hook this to API later.");
    return;
  }

  if (action === "voice-typing") {
    setWordStatusMessage("Voice typing placeholder.");
    return;
  }

  if (action === "open-preferences") {
    setWordStatusMessage("Preferences menu placeholder.");
    return;
  }

  if (action === "extensions-market") {
    setWordStatusMessage("Extensions marketplace placeholder.");
    return;
  }

  if (action === "extensions-manage") {
    setWordStatusMessage("Manage extensions placeholder.");
    return;
  }

  if (action === "extensions-script") {
    setWordStatusMessage("Apps Script placeholder.");
    return;
  }

  if (action === "help-search") {
    setWordStatusMessage("Tip: click a top menu to browse available actions.");
    return;
  }

  if (action === "help-docs") {
    setWordStatusMessage("Docs Help placeholder.");
    return;
  }

  if (action === "help-training") {
    setWordStatusMessage("Training center placeholder.");
    return;
  }

  if (action === "help-updates") {
    setWordStatusMessage("No updates available.");
    return;
  }

  if (action === "help-privacy") {
    setWordStatusMessage("Privacy policy placeholder.");
    return;
  }

  if (action === "help-terms") {
    setWordStatusMessage("Terms of service placeholder.");
    return;
  }

  if (action === "help-shortcuts") {
    setWordStatusMessage("Shortcuts: Ctrl+S save, Ctrl+P print, Ctrl+H find/replace.");
    return;
  }

  if (action === "toggle-spellcheck") {
    state.word.spellcheck = !state.word.spellcheck;
    els.wordEditor.spellcheck = state.word.spellcheck;
    setWordStatusMessage(state.word.spellcheck ? "Spell check enabled." : "Spell check disabled.");
    return;
  }

  if (action === "zoom-out") {
    state.word.zoom = clamp(Number((state.word.zoom - 0.1).toFixed(2)), 0.7, 1.6);
    updateWordZoom();
    return;
  }

  if (action === "zoom-in") {
    state.word.zoom = clamp(Number((state.word.zoom + 0.1).toFixed(2)), 0.7, 1.6);
    updateWordZoom();
    return;
  }

  if (action === "zoom-reset") {
    state.word.zoom = 1;
    updateWordZoom();
    return;
  }

  if (action === "proofread") {
    setWordStatusMessage("Proofread hint: keep sentences under 24 words for stronger readability.");
  }
}

function toggleWordFullscreen() {
  const isWordFullscreen = document.getElementById("detailWindow")?.classList.contains("is-maximized");
  toggleWindowFullscreenById("detailWindow");
  setWordStatusMessage(isWordFullscreen ? "Restored the document window." : "Maximized the document window.");
}

function toggleWindowFullscreenById(windowId) {
  const windowEl = document.getElementById(windowId);
  if (!windowEl) {
    return;
  }

  if (windowEl.hidden) {
    openWindow(windowId);
  }

  if (windowEl.classList.contains("is-maximized")) {
    restoreWindowBounds(windowEl);
    announceDesktop(`Restored ${windowEl.dataset.windowTitle || "window"}.`);
    return;
  }

  const rect = windowEl.getBoundingClientRect();
  windowEl.dataset.restoreBounds = JSON.stringify({
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`
  });
  ["left", "top", "width", "height"].forEach((property) => windowEl.style.removeProperty(property));
  windowEl.classList.add("is-maximized");
  windowEl.dataset.windowState = "normal";
  updateMaximizeButton(windowEl);
  bringWindowToFront(windowEl);
  syncPortfolioSidebarGeometry(windowEl);
  announceDesktop(`Maximized ${windowEl.dataset.windowTitle || "window"}.`);
}

function restoreWindowBounds(windowEl) {
  let bounds = null;
  try {
    bounds = JSON.parse(windowEl.dataset.restoreBounds || "null");
  } catch (error) {
    bounds = null;
  }

  windowEl.classList.remove("is-maximized");
  if (bounds) {
    windowEl.style.setProperty("left", bounds.left, "important");
    windowEl.style.setProperty("top", bounds.top, "important");
    windowEl.style.setProperty("width", bounds.width, "important");
    windowEl.style.setProperty("height", bounds.height, "important");
  }
  delete windowEl.dataset.restoreBounds;
  positionWindow(windowEl, Number.parseFloat(windowEl.style.left || "12"), Number.parseFloat(windowEl.style.top || "12"));
  updateMaximizeButton(windowEl);
  syncPortfolioSidebarGeometry(windowEl);
}

function updateMaximizeButton(windowEl) {
  const button = windowEl.querySelector(".maximize-window");
  if (!button) {
    return;
  }

  const isMaximized = windowEl.classList.contains("is-maximized");
  button.setAttribute("aria-label", `${isMaximized ? "Restore" : "Maximize"} ${windowEl.dataset.windowTitle || "window"}`);
  button.setAttribute("aria-pressed", String(isMaximized));
}

function announceDesktop(message) {
  if (!els.desktopStatus) {
    return;
  }

  window.clearTimeout(state.feedbackTimer);
  els.desktopStatus.textContent = message;
  els.desktopStatus.classList.remove("is-visible");
  void els.desktopStatus.offsetWidth;
  els.desktopStatus.classList.add("is-visible");
  state.feedbackTimer = window.setTimeout(() => {
    els.desktopStatus.classList.remove("is-visible");
  }, 1800);
}

function insertWordTable(rows, cols) {
  const safeRows = clamp(Number(rows) || 1, 1, state.word.tablePicker.max || 15);
  const safeCols = clamp(Number(cols) || 1, 1, state.word.tablePicker.max || 15);

  const body = Array.from({ length: safeRows }, (_, rowIndex) => {
    const cells = Array.from({ length: safeCols }, (_, colIndex) => {
      return `<td style="border:1px solid #a2a7b3; padding:6px; min-width:48px;">&nbsp;</td>`;
    }).join("");
    return `<tr>${cells}</tr>`;
  }).join("");

  insertWordHtmlAtCursor(
    `<table style="width:100%; border-collapse:collapse; margin:10px 0; table-layout:fixed;">${body}</table><p><br></p>`
  );
  setWordStatusMessage(`Inserted table ${safeCols} x ${safeRows}.`);
}

function insertWordHtmlAtCursor(markup) {
  focusWordEditor();
  document.execCommand("insertHTML", false, markup);
  updateWordStats();
}

async function loadWordFile(file) {
  try {
    const content = await file.text();
    const extension = file.name.split(".").pop()?.toLowerCase() || "";
    if (extension === "html" || extension === "htm") {
      els.wordEditor.innerHTML = content;
    } else {
      els.wordEditor.textContent = content;
    }

    state.word.documentName = file.name.replace(/\.[^.]+$/, "") || "Document1";
    applyWordDocumentTitle();
    updateWordStats();
    setWordStatusMessage(`Loaded ${file.name}`);
    focusWordEditor();
    resetWordTypingMode();
  } catch (error) {
    setWordStatusMessage("Unable to open this file.", true);
  }
}

function downloadWordDocument(fileName, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function updateWordStats(isExplicitRequest = false) {
  if (!els.wordEditor || !els.wordStatusStats) {
    return;
  }

  const text = (els.wordEditor.textContent || "").replace(/\u00a0/g, " ").trim();
  const words = text ? text.split(/\s+/).length : 0;
  const characters = text ? text.length : 0;
  els.wordStatusStats.textContent = `${words} word${words === 1 ? "" : "s"} | ${characters} characters`;

  if (isExplicitRequest) {
    setWordStatusMessage(`Word count: ${words}`);
  }
}

function updateWordZoom() {
  if (!els.wordCanvas) {
    return;
  }
  els.wordCanvas.style.setProperty("--word-zoom", String(state.word.zoom));
  if (els.wordToolbarZoom) {
    const zoomValue = String(Number(state.word.zoom.toFixed(2)));
    const hasMatchingOption = Array.from(els.wordToolbarZoom.options).some((option) => option.value === zoomValue);
    if (hasMatchingOption) {
      els.wordToolbarZoom.value = zoomValue;
    }
  }
  if (els.wordStatusZoom) {
    els.wordStatusZoom.textContent = `${Math.round(state.word.zoom * 100)}%`;
  }
}

function updateWordViewClasses() {
  if (!els.wordCanvas || !els.wordEditor) {
    return;
  }

  els.wordCanvas.classList.toggle("is-ruler-hidden", !state.word.showRuler);
  els.wordCanvas.classList.toggle("is-print-layout-off", !state.word.showPrintLayout);
  els.wordEditor.classList.toggle("is-show-nonprinting", state.word.showNonPrinting);
  els.wordEditor.classList.toggle("is-landscape", state.word.landscape);
  syncWordMenuCheckStates();
}

function syncWordMenuCheckStates() {
  setWordMenuCheckState("toggle-print-layout", state.word.showPrintLayout);
  setWordMenuCheckState("toggle-ruler", state.word.showRuler);
  setWordMenuCheckState("toggle-nonprinting", state.word.showNonPrinting);
}

function setWordMenuCheckState(action, isChecked) {
  const item = document.querySelector(`.word-menu-item[data-word-action="${action}"]`);
  if (!item) {
    return;
  }
  const glyph = item.querySelector(".word-menu-glyph");
  if (!glyph) {
    return;
  }
  glyph.innerHTML = isChecked ? "&#10003;" : "";
}

function normalizeWordFileName(name) {
  return name.replace(/[<>:"/\\|?*\x00-\x1F]/g, "").trim() || "Untitled-document";
}

function applyWordDocumentTitle() {
  if (!els.wordDocTitle) {
    return;
  }
  els.wordDocTitle.textContent = state.word.documentName || "Untitled document";
}

function setWordStatusMessage(message, isError = false) {
  if (!els.wordStatusMessage) {
    return;
  }

  els.wordStatusMessage.textContent = message;
  els.wordStatusMessage.classList.toggle("is-error", isError);

  if (wordStatusTimer) {
    window.clearTimeout(wordStatusTimer);
  }

  if (message === "Ready") {
    return;
  }

  wordStatusTimer = window.setTimeout(() => {
    if (!els.wordStatusMessage) {
      return;
    }
    els.wordStatusMessage.textContent = "Ready";
    els.wordStatusMessage.classList.remove("is-error");
  }, 2100);
}

function bindContactActions() {
  els.copyEmailButton?.addEventListener("click", async () => {
    const email = els.copyEmailButton?.dataset.email;
    if (!email) {
      setContactToast("No email is loaded yet.", true);
      return;
    }

    const copied = await copyTextToClipboard(email);
    if (!copied) {
      setContactToast("Clipboard permission blocked. Please copy manually.", true);
      return;
    }

    setContactToast("Email copied to clipboard.");
  });
}

function bindSettingsToggles() {
  els.toggleWindowGlow?.addEventListener("change", (event) => {
    state.preferences.windowGlow = event.target.checked;
    applyPreferenceClasses();
    savePreferences();
    announceDesktop(`Window depth ${event.target.checked ? "enabled" : "reduced"}.`);
  });

  els.toggleLargeText?.addEventListener("change", (event) => {
    state.preferences.largeText = event.target.checked;
    applyPreferenceClasses();
    savePreferences();
    announceDesktop(`Large readability text ${event.target.checked ? "enabled" : "disabled"}.`);
  });
}

function rotateBonusMessage() {
  if (!els.bonusMessageText || !BONUS_MESSAGES.length) {
    return;
  }

  const index = state.exploration.revealedCount % BONUS_MESSAGES.length;
  els.bonusMessageText.textContent = BONUS_MESSAGES[index];
  state.exploration.revealedCount += 1;
  saveExplorationState();

  if (els.bonusMessageCard) {
    els.bonusMessageCard.classList.remove("is-pulse");
    void els.bonusMessageCard.offsetWidth;
    els.bonusMessageCard.classList.add("is-pulse");
  }
}

function bindBonusInteractions() {
  if (els.bonusMessageText && state.exploration.revealedCount > 0 && BONUS_MESSAGES.length) {
    const index = (state.exploration.revealedCount - 1 + BONUS_MESSAGES.length) % BONUS_MESSAGES.length;
    els.bonusMessageText.textContent = BONUS_MESSAGES[index];
  }

  els.bonusRevealButton?.addEventListener("click", () => {
    rotateBonusMessage();
  });
}

function startClocks() {
  const renderClock = () => {
    const now = new Date();
    const timeText = now.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    });
    const dateText = now.toLocaleDateString([], {
      month: "numeric",
      day: "numeric",
      year: "2-digit"
    });

    if (els.taskbarClock) {
      els.taskbarClock.innerHTML = `
        <span class="taskbar-clock-time">${timeText}</span>
        <span class="taskbar-clock-date">${dateText}</span>
      `;
      els.taskbarClock.setAttribute(
        "aria-label",
        `Open calendar. ${now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", year: "numeric" })}, ${timeText}`
      );
    }

    if (els.lockScreenTime) {
      els.lockScreenTime.textContent = timeText;
    }

    if (els.lockScreenDate) {
      els.lockScreenDate.textContent = now.toLocaleDateString([], {
        weekday: "long",
        month: "long",
        day: "numeric"
      });
    }
  };

  renderClock();
  window.setInterval(renderClock, 30000);
}

function toggleStartMenu() {
  if (els.startMenu.hidden) {
    hideContextMenu();
    closeCalendar();
    els.startMenu.hidden = false;
    els.startButton.setAttribute("aria-expanded", "true");
    document.getElementById("mobileAppsButton")?.setAttribute("aria-expanded", "true");
    document.getElementById("mobileAppsButton")?.classList.add("is-shell-active");
    const startAppList = els.startMenu.querySelector(".start-app-list");
    const startTiles = els.startMenu.querySelector(".start-tiles");
    if (startAppList) {
      startAppList.scrollTop = 0;
    }
    if (startTiles) {
      startTiles.scrollTop = 0;
    }
    if (window.matchMedia("(min-width: 821px)").matches) {
      els.startSearch?.focus();
    }
    return;
  }

  closeStartMenu();
}

function closeStartMenu() {
  if (!els.startMenu || els.startMenu.hidden) {
    return;
  }

  els.startMenu.hidden = true;
  els.startButton?.setAttribute("aria-expanded", "false");
  document.getElementById("mobileAppsButton")?.setAttribute("aria-expanded", "false");
  document.getElementById("mobileAppsButton")?.classList.remove("is-shell-active");

  if (els.startSearch) {
    els.startSearch.value = "";
    filterStartEntries("");
  }
}

function filterStartEntries(term) {
  const normalizedTerm = String(term || "").trim().toLowerCase();
  const startTargets = Array.from(document.querySelectorAll(".start-entry, .start-tile"));

  const visibleTargets = startTargets.filter((target) => {
    const haystack = [
      target.textContent || "",
      target.getAttribute("aria-label") || "",
      target.getAttribute("data-subtitle") || "",
      target.getAttribute("data-open-window") || "",
      target.getAttribute("data-open-coding-workspace") || "",
      ...(getStartSearchAliases(target) || [])
    ]
      .join(" ")
      .toLowerCase();

    const isVisible = normalizedTerm.length === 0 || haystack.includes(normalizedTerm);
    target.hidden = !isVisible;
    return isVisible;
  });

  document.querySelectorAll(".start-tile-group").forEach((group) => {
    const hasVisibleTile = Array.from(group.querySelectorAll(".start-tile")).some((tile) => !tile.hidden);
    group.hidden = normalizedTerm.length > 0 && !hasVisibleTile;
  });

  return visibleTargets;
}

function getStartSearchAliases(target) {
  const windowId = target.getAttribute("data-open-window") || "";
  const workspace = target.getAttribute("data-open-coding-workspace") || "";
  const aliases = [];

  if (windowId === "myPcWindow") {
    aliases.push("file explorer", "explorer", "files", "folders", "my pc");
  } else if (windowId === "aboutWindow") {
    aliases.push("profile", "about me", "bio", "background");
  } else if (windowId === "codingWindow" && workspace === "lol-demo") {
    aliases.push("lol", "league of legends", "stat tracker", "demo");
  } else if (windowId === "codingWindow") {
    aliases.push("vscode", "code", "projects", "project browser");
  } else if (windowId === "contactWindow") {
    aliases.push("email", "contact", "linkedin", "github");
  } else if (windowId === "financeWindow") {
    aliases.push("budget", "finance", "tracker", "expenses");
  } else if (windowId === "githubWindow") {
    aliases.push("chrome", "web", "browser", "github");
  } else if (windowId === "detailWindow") {
    aliases.push("word", "docs", "document", "editor");
  } else if (windowId === "solidworksWindow") {
    aliases.push("spreadsheet", "sheet", "table");
  } else if (windowId === "settingsWindow") {
    aliases.push("settings", "preferences", "options");
  } else if (windowId === "portfolioAiWindow") {
    aliases.push("ai", "assistant", "search", "chat");
  }

  return aliases;
}

function openWindow(windowId, options = {}) {
  const windowEl = document.getElementById(windowId);
  if (!windowEl) {
    return;
  }

  hideContextMenu();
  closeStartMenu();
  closeCalendar();

  const wasHidden = windowEl.hidden;
  windowEl.hidden = false;
  windowEl.dataset.windowState = "normal";
  windowEl.classList.remove("is-minimized");

  if (options.trigger instanceof HTMLElement) {
    state.windowTriggers.set(windowId, options.trigger);
  }

  if (!windowEl.dataset.positioned) {
    initializeWindowPosition(windowEl);
  }

  if (windowId === "myPcWindow") {
    renderExplorer();
  }

  if (windowId === "portfolioAiWindow") {
    initializePortfolioAssistant();
    window.setTimeout(() => {
      els.aiSearchInput?.focus({ preventScroll: true });
      const content = windowEl.querySelector(".window-content");
      if (content) {
        content.scrollTop = 0;
        content.scrollLeft = 0;
      }
    }, 70);
    window.setTimeout(() => {
      const content = windowEl.querySelector(".window-content");
      if (content) {
        content.scrollTop = 0;
      }
    }, 260);
    if (state.data) {
      warmPortfolioAssistantKnowledge();
    }
  }

  if (windowId === "detailWindow") {
    window.setTimeout(() => {
      focusWordEditor();
    }, 70);
  }

  if (windowId !== "portfolioAiWindow" && windowId !== "detailWindow") {
    window.setTimeout(() => {
      windowEl.focus({ preventScroll: true });
    }, 70);
  }

  if (wasHidden) {
    windowEl.classList.remove("is-opening");
    window.requestAnimationFrame(() => {
      windowEl.classList.add("is-opening");
    });
    window.setTimeout(() => {
      windowEl.classList.remove("is-opening");
    }, 320);
  }

  bringWindowToFront(windowEl);
  markWindowVisited(windowId);
  announceDesktop(`${wasHidden ? "Opened" : "Focused"} ${windowEl.dataset.windowTitle || "window"}.`);
}

function toggleWindowFromLauncher(windowId, trigger) {
  const windowEl = document.getElementById(windowId);
  if (!windowEl) {
    return;
  }

  closeStartMenu();
  if (!windowEl.hidden) {
    minimizeWindow(windowId, { trigger });
    return;
  }

  openWindow(windowId, { trigger });
}

function minimizeWindow(windowId, options = {}) {
  const windowEl = document.getElementById(windowId);
  if (!windowEl || windowEl.hidden) {
    return;
  }

  if (options.trigger instanceof HTMLElement) {
    state.windowTriggers.set(windowId, options.trigger);
  }

  windowEl.hidden = true;
  windowEl.dataset.windowState = "minimized";
  windowEl.classList.add("is-minimized");
  if (state.activeWindowId === windowId) {
    syncActiveWindow();
  }
  updateWindowButtons();
  announceDesktop(`Minimized ${windowEl.dataset.windowTitle || "window"}.`);

  const trigger = options.trigger || state.windowTriggers.get(windowId);
  if (trigger?.isConnected) {
    window.setTimeout(() => trigger.focus({ preventScroll: true }), 0);
  }
}

function closeWindow(windowId) {
  const windowEl = document.getElementById(windowId);
  if (!windowEl || windowEl.dataset.windowState === "closed") {
    return;
  }

  if (windowEl.classList.contains("is-maximized")) {
    restoreWindowBounds(windowEl);
  }

  windowEl.hidden = true;
  windowEl.dataset.windowState = "closed";
  windowEl.classList.remove("is-minimized", "is-maximized");
  delete windowEl.dataset.restoreBounds;
  updateMaximizeButton(windowEl);

  if (state.activeWindowId === windowId) {
    syncActiveWindow();
  }

  updateWindowButtons();
  announceDesktop(`Closed ${windowEl.dataset.windowTitle || "window"}.`);

  const trigger = state.windowTriggers.get(windowId);
  if (trigger?.isConnected) {
    window.setTimeout(() => trigger.focus({ preventScroll: true }), 0);
  }
}

function enhanceUiSemantics() {
  document.querySelectorAll(".window").forEach((windowEl) => {
    windowEl.setAttribute("role", "dialog");
    windowEl.setAttribute("aria-modal", "false");
    windowEl.setAttribute("tabindex", "-1");
    windowEl.dataset.windowState = windowEl.hidden ? "closed" : "normal";

    const controls = windowEl.querySelector(".window-controls");
    if (controls && !controls.querySelector(".maximize-window")) {
      const maximizeButton = document.createElement("button");
      maximizeButton.className = "window-control maximize-window";
      maximizeButton.type = "button";
      maximizeButton.textContent = "+";
      maximizeButton.setAttribute("data-fullscreen-window", windowEl.id);
      maximizeButton.setAttribute("aria-label", `Maximize ${windowEl.dataset.windowTitle || "window"}`);
      controls.insertBefore(maximizeButton, controls.querySelector(".close-window"));
    }

    if (!windowEl.querySelector(".window-resize-handle")) {
      ["n", "ne", "e", "se", "s", "sw", "w", "nw"].forEach((direction) => {
        const handle = document.createElement("span");
        handle.className = `window-resize-handle resize-${direction}`;
        handle.dataset.resizeDirection = direction;
        handle.setAttribute("aria-hidden", "true");
        windowEl.appendChild(handle);
      });
    }
  });

  document.querySelectorAll("img:not([width])").forEach((image) => {
    let width = 24;
    let height = 24;

    if (image.classList.contains("desktop-icon-image")) {
      width = 48;
      height = 48;
    } else if (image.classList.contains("wallpaper-preview")) {
      width = 160;
      height = 90;
    } else if (image.classList.contains("lock-screen-logo")) {
      width = 94;
      height = 94;
    } else if (image.classList.contains("contact-avatar") || image.classList.contains("profile-card-avatar")) {
      width = 72;
      height = 72;
    }

    image.setAttribute("width", String(width));
    image.setAttribute("height", String(height));
  });
}

function bringWindowToFront(windowEl) {
  state.zIndex += 1;
  state.activeWindowId = windowEl.id;
  windowEl.style.zIndex = String(state.zIndex);
  updateWindowButtons();
  syncPortfolioSidebarGeometry(windowEl);
}

function initializeWindowPosition(windowEl) {
  const taskbarHeight = document.querySelector(".taskbar")?.offsetHeight || 72;
  const windowWidth = windowEl.offsetWidth || 720;
  const windowHeight = windowEl.offsetHeight || 560;
  const windowIndex = Math.max(0, state.windows.indexOf(windowEl.id));
  const cascade = windowEl.id === "aboutWindow" ? 0 : (windowIndex % 5) * 16;
  const centeredLeft = (window.innerWidth - windowWidth) / 2 + cascade;
  const centeredTop = (window.innerHeight - taskbarHeight - windowHeight) / 2 + cascade * 0.45;
  positionWindow(windowEl, centeredLeft, centeredTop);
}

function positionWindow(windowEl, left, top) {
  const taskbarHeight = document.querySelector(".taskbar")?.offsetHeight || 40;
  const windowWidth = windowEl.offsetWidth || 360;
  const windowHeight = windowEl.offsetHeight || 280;
  const maxLeft = Math.max(12, window.innerWidth - windowWidth - 12);
  const maxTop = Math.max(12, window.innerHeight - taskbarHeight - windowHeight - 12);

  windowEl.style.setProperty("left", `${clamp(left, 12, maxLeft)}px`, "important");
  windowEl.style.setProperty("top", `${clamp(top, 12, maxTop)}px`, "important");
  windowEl.dataset.positioned = "true";
  syncPortfolioSidebarGeometry(windowEl);
}

function syncWindowPositions() {
  state.windows.forEach((windowId, index) => {
    const windowEl = document.getElementById(windowId);
    if (!windowEl || windowEl.hidden) {
      return;
    }

    if (window.innerWidth <= DESKTOP_BREAKPOINT) {
      return;
    }

    if (windowEl.classList.contains("is-maximized")) {
      syncPortfolioSidebarGeometry(windowEl);
      return;
    }

    const currentLeft = Number.parseFloat(windowEl.style.left || windowEl.dataset.x || "260");
    const currentTop = Number.parseFloat(windowEl.style.top || windowEl.dataset.y || "80");
    positionWindow(windowEl, currentLeft, currentTop);
  });
}

function syncActiveWindow() {
  const openWindows = getOpenWindows();
  if (!openWindows.length) {
    state.activeWindowId = null;
    return;
  }

  const topWindow = openWindows.sort((a, b) => Number(a.style.zIndex || 0) - Number(b.style.zIndex || 0)).at(-1);
  state.activeWindowId = topWindow?.id || null;
}

function updateWindowButtons() {
  updateWindowDepthState();
  updateTaskbarWindows();
  updateDesktopShortcutState();
  syncReferenceShell();
}

function syncReferenceShell() {
  const activeWindowId = state.activeWindowId;
  const hasOpenWindow = getOpenWindows().length > 0;
  const activeWindow = activeWindowId ? document.getElementById(activeWindowId) : null;
  const hasContextSidebar = Boolean(
    activeWindow && !activeWindow.hidden && CONTEXT_SIDEBAR_WINDOWS.has(activeWindowId)
  );
  document.body.classList.toggle("has-open-window", hasOpenWindow);
  document.body.classList.toggle("has-context-sidebar", hasContextSidebar);

  document.querySelectorAll(".window.has-context-sidebar").forEach((windowEl) => {
    windowEl.classList.remove("has-context-sidebar");
  });
  if (hasContextSidebar) {
    activeWindow.classList.add("has-context-sidebar");
    syncPortfolioSidebarGeometry(activeWindow);
  } else {
    syncPortfolioSidebarGeometry(null);
  }

  let activeSection = "";
  if (activeWindowId === "aboutWindow") {
    activeSection = state.aboutMode === "journey" ? "experience" : "about";
  } else if (activeWindowId === "codingWindow") {
    activeSection = "software";
  } else if (activeWindowId === "solidworksWindow") {
    activeSection = "cad";
  } else if (activeWindowId === "contactWindow") {
    activeSection = "contact";
  }

  document.querySelectorAll("[data-shell-section]").forEach((button) => {
    const isActive = Boolean(activeSection) && button.getAttribute("data-shell-section") === activeSection;
    button.classList.toggle("is-shell-active", isActive);
    if (button.matches(".portfolio-nav-button, .mobile-dock-nav button")) {
      if (isActive) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }
    }
  });

  document.querySelectorAll(".quick-launch-button[data-open-window]").forEach((button) => {
    const windowId = button.getAttribute("data-open-window");
    const windowEl = document.getElementById(windowId);
    const windowState = windowEl?.dataset.windowState;
    button.classList.toggle("is-active", windowId === activeWindowId);
    button.classList.toggle("is-open", windowState === "normal" || windowState === "minimized");
    button.classList.toggle("is-minimized", windowState === "minimized");
  });
}

function syncPortfolioSidebarGeometry(windowEl) {
  const sidebar = document.querySelector(".portfolio-side-nav");
  if (!sidebar) {
    return;
  }

  if (
    !windowEl ||
    windowEl.hidden ||
    state.activeWindowId !== windowEl.id ||
    !CONTEXT_SIDEBAR_WINDOWS.has(windowEl.id) ||
    window.innerWidth <= DESKTOP_BREAKPOINT
  ) {
    sidebar.style.removeProperty("left");
    sidebar.style.removeProperty("top");
    sidebar.style.removeProperty("height");
    sidebar.style.removeProperty("z-index");
    return;
  }

  const rect = windowEl.getBoundingClientRect();
  const titlebarHeight = windowEl.querySelector(".window-titlebar")?.offsetHeight || 56;
  sidebar.style.left = `${rect.left}px`;
  sidebar.style.top = `${rect.top + titlebarHeight}px`;
  sidebar.style.height = `${Math.max(0, rect.height - titlebarHeight)}px`;
  sidebar.style.zIndex = String(Number(windowEl.style.zIndex || state.zIndex) + 1);
}

function updateWindowDepthState() {
  const openWindows = getOpenWindows();
  openWindows.forEach((windowEl) => {
    const isActive = windowEl.id === state.activeWindowId;
    windowEl.classList.toggle("is-active-window", isActive);
    windowEl.classList.toggle("is-inactive-window", !isActive);
  });

  state.windows.forEach((windowId) => {
    const windowEl = document.getElementById(windowId);
    if (!windowEl || !windowEl.hidden) {
      return;
    }
    windowEl.classList.remove("is-active-window", "is-inactive-window");
  });
}

function updateTaskbarWindows() {
  if (!els.taskbarWindows) {
    return;
  }

  const openWindows = state.windows
    .map((windowId) => document.getElementById(windowId))
    .filter((windowEl) => windowEl && windowEl.dataset.windowState !== "closed");

  els.taskbarWindows.innerHTML = openWindows
    .map((windowEl) => {
      const title = windowEl.dataset.windowTitle || windowEl.querySelector("h2")?.textContent || windowEl.id;
      const isActive = windowEl.id === state.activeWindowId;

      return `
        <button class="taskbar-window${isActive ? " is-active" : ""}" type="button" aria-pressed="${String(
          isActive
        )}" data-focus-window="${windowEl.id}">
          ${title}
        </button>
      `;
    })
    .join("");

  els.taskbarWindows.querySelectorAll("[data-focus-window]").forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.getAttribute("data-focus-window");
      const targetWindow = document.getElementById(targetId);
      if (targetId === state.activeWindowId && targetWindow && !targetWindow.hidden) {
        minimizeWindow(targetId, { trigger: button });
        return;
      }

      openWindow(targetId, { trigger: button });
    });
  });
}

function updateDesktopShortcutState() {
  syncBonusVisibility();
  document
    .querySelectorAll(
      ".desktop-icon[data-open-window], .quick-launch-button[data-open-window], .start-entry[data-open-window], .start-tile[data-open-window], .mobile-dock-nav [data-open-window]"
    )
    .forEach((icon) => {
    const targetId = icon.getAttribute("data-open-window");
    const targetWindow = document.getElementById(targetId);
    const windowState = targetWindow?.dataset.windowState;
    icon.classList.toggle("is-open", windowState === "normal" || windowState === "minimized");
    icon.classList.toggle("is-minimized", windowState === "minimized");
    icon.classList.toggle("is-active", Boolean(targetWindow && !targetWindow.hidden && targetId === state.activeWindowId));
    });

  if (els.taskbarSearchButton) {
    const assistantWindow = document.getElementById("portfolioAiWindow");
    const assistantState = assistantWindow?.dataset.windowState;
    els.taskbarSearchButton.classList.toggle("is-open", assistantState === "normal" || assistantState === "minimized");
    els.taskbarSearchButton.classList.toggle("is-minimized", assistantState === "minimized");
    els.taskbarSearchButton.classList.toggle(
      "is-active",
      Boolean(assistantWindow && !assistantWindow.hidden && state.activeWindowId === "portfolioAiWindow")
    );
  }
}

function getOpenWindows() {
  return state.windows
    .map((windowId) => document.getElementById(windowId))
    .filter((windowEl) => windowEl && !windowEl.hidden)
    .sort((a, b) => Number(a.style.zIndex || 0) - Number(b.style.zIndex || 0));
}

function openStartupWindowIfReady() {
  if (!state.startupWindowToOpen) {
    return;
  }

  const launchWindowId = state.startupWindowToOpen;
  const isLocked = Boolean(els.lockScreen && !els.lockScreen.hidden);
  if (isLocked) {
    return;
  }

  state.startupWindowToOpen = "";
  openWindow(launchWindowId);
}

function unlockDesktop() {
  if (!els.lockScreen) {
    return;
  }

  els.lockScreen.hidden = true;
  openStartupWindowIfReady();
}

function lockDesktop() {
  if (!els.lockScreen) {
    return;
  }

  state.windows.forEach((windowId) => closeWindow(windowId));
  closeStartMenu();
  hideContextMenu();
  els.lockScreen.hidden = false;
}

function hideContextMenu() {
  if (els.desktopContextMenu) {
    els.desktopContextMenu.hidden = true;
  }
}

function setWallpaper(wallpaperPath) {
  state.currentWallpaper = wallpaperPath;
  if (els.wallpaper) {
    els.wallpaper.style.setProperty("background-image", `url("${wallpaperPath}")`, "important");
  }
  updateWallpaperSelection();
}

function updateWallpaperSelection() {
  if (!els.wallpaperPicker) {
    return;
  }

  els.wallpaperPicker.querySelectorAll("[data-wallpaper]").forEach((button) => {
    button.classList.toggle("is-selected", button.getAttribute("data-wallpaper") === state.currentWallpaper);
  });
}

function hydrateProfile() {
  const { profile } = state.data;
  const mailtoHref = `mailto:${profile.email}`;

  document.title = `${profile.name} | Mechanical Engineering & Data Analytics`;
  els.startUserName.textContent = profile.name;
  const profileSummary =
    profile.summary || `${profile.name} is a ${profile.title} with ${String(profile.tagline || "").replace(/^experience in\s+/i, "experience in ")}`;
  els.aboutSummary.textContent = profileSummary;

  const quickFacts = [
    "Mechanical engineering perspective applied to analytical and software problems.",
    "Experience spanning solutions engineering, software development, and data analysis.",
    "Projects designed around useful outputs, clear interfaces, and reproducible workflows."
  ];

  els.profileQuickFacts.innerHTML = quickFacts.map((fact) => `<li>${escapeHtml(fact)}</li>`).join("");

  els.githubLink.href = profile.github || "#";
  els.contactGithubLink.href = profile.github || "#";
  els.githubSocialLink.href = profile.github || "#";
  els.startGithubLink.href = profile.github || "#";

  els.linkedinLink.href = profile.linkedin || "#";
  els.linkedinSocialLink.href = profile.linkedin || "#";
  els.startLinkedinLink.href = profile.linkedin || "#";
  if (els.contactSideLinkedinLink) {
    els.contactSideLinkedinLink.href = profile.linkedin || "#";
  }

  els.resumeLink.href = profile.resumeUrl || "#";

  els.emailLink.href = mailtoHref;
  els.emailLink.textContent = profile.email;
  els.emailSocialLink.href = mailtoHref;
  els.startEmailLink.href = mailtoHref;
  if (els.aboutResumeLink) {
    els.aboutResumeLink.href = profile.resumeUrl || "#";
  }
  void syncResumeAvailability(profile.resumeUrl);
  if (els.aboutLinkedinLink) {
    els.aboutLinkedinLink.href = profile.linkedin || "#";
  }
  if (els.aboutGithubLink) {
    els.aboutGithubLink.href = profile.github || "#";
  }
  if (els.contactSideGithubLink) {
    els.contactSideGithubLink.href = profile.github || "#";
  }
  if (els.copyEmailButton) {
    els.copyEmailButton.dataset.email = profile.email;
  }
}

async function syncResumeAvailability(resumeUrl) {
  const resumeLinks = [els.aboutResumeLink, els.resumeLink].filter(Boolean);
  resumeLinks.forEach((link) => {
    link.hidden = true;
  });

  if (!resumeUrl || resumeUrl === "#") {
    return;
  }

  try {
    const response = await fetch(resumeUrl, { method: "HEAD" });
    const contentType = response.headers.get("content-type") || "";
    const isPdf = response.ok && contentType.toLowerCase().includes("application/pdf");
    resumeLinks.forEach((link) => {
      link.hidden = !isPdf;
    });
  } catch (error) {
    // Keep unavailable résumé actions hidden instead of sending visitors to a broken link.
  }
}

function populateToolFilter() {
  if (!els.filterTools) {
    return;
  }

  const tools = new Set();
  els.filterTools.innerHTML = '<option value="all">All tools</option>';

  state.data.codingProjects.forEach((project) => {
    (project.tools || []).forEach((tool) => tools.add(tool));
  });

  Array.from(tools)
    .sort((a, b) => a.localeCompare(b))
    .forEach((tool) => {
      const option = document.createElement("option");
      option.value = tool.toLowerCase();
      option.textContent = tool;
      els.filterTools.appendChild(option);
    });
}

function getFilteredCodingProjects() {
  const { text, tool, sort } = state.activeCodingFilter;
  const matches = state.data.codingProjects.filter((project) => {
    const haystack = [project.title, project.shortDescription, ...(project.tags || []), ...(project.tools || [])]
      .join(" ")
      .toLowerCase();

    const matchesText = text.length === 0 || haystack.includes(text);
    const matchesTool = tool === "all" || (project.tools || []).some((entry) => entry.toLowerCase() === tool);
    return matchesText && matchesTool;
  });

  const sorted = [...matches];
  if (sort === "newest") {
    sorted.sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
  } else if (sort === "oldest") {
    sorted.sort((a, b) => Number(a.year || 0) - Number(b.year || 0));
  } else if (sort === "title") {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    sorted.sort((a, b) => {
      const featuredDelta = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      if (featuredDelta !== 0) {
        return featuredDelta;
      }
      return Number(b.year || 0) - Number(a.year || 0);
    });
  }

  return sorted;
}

function renderCodingProjects() {
  if (!state.data) {
    return;
  }

  const filtered = getFilteredCodingProjects();

  if (!filtered.some((project) => project.id === state.selectedCodingProjectId)) {
    state.selectedCodingProjectId = filtered[0]?.id || null;
  }

  if (els.codingResultMeta) {
    const countLabel = filtered.length === 1 ? "1 project shown" : `${filtered.length} projects shown`;
    els.codingResultMeta.textContent = countLabel;
  }

  els.codingProjectsGrid.innerHTML = filtered.length
    ? filtered.map((project) => projectCardMarkup(project, project.id === state.selectedCodingProjectId)).join("")
    : '<p class="muted">No coding projects match this filter.</p>';

  bindProjectActionButtons(els.codingProjectsGrid);

  renderCodingListView(filtered);
  updateCodingPreview(findProjectById(state.selectedCodingProjectId));
  updateCodingView();
}

function updateCodingView() {
  if (els.codingCardsView) {
    els.codingCardsView.hidden = state.codingView !== "cards";
  }
  if (els.codingListView) {
    els.codingListView.hidden = state.codingView !== "list";
  }

  document.querySelectorAll("[data-coding-view]").forEach((button) => {
    const isActive = button.getAttribute("data-coding-view") === state.codingView;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function renderCodingListView(filteredProjects) {
  if (!els.codingListView) {
    return;
  }

  if (!filteredProjects.length) {
    els.codingListView.innerHTML = '<p class="muted">No files to show for this filter.</p>';
    return;
  }

  els.codingListView.innerHTML = `
    <div class="list-header">
      <span>Name</span>
      <span>Tools</span>
      <span>Year</span>
      <span>Open</span>
    </div>
    ${filteredProjects
      .map((project) => {
        const tools = (project.tools || []).slice(0, 2).join(", ");
        const isSelected = project.id === state.selectedCodingProjectId;
        return `
          <article class="list-row${isSelected ? " is-selected" : ""}">
            <button class="list-cell list-link" type="button" data-select-project="${escapeHtml(project.id)}">${escapeHtml(project.title)}</button>
            <span class="list-cell">${escapeHtml(tools)}</span>
            <span class="list-cell">${escapeHtml(String(project.year || ""))}</span>
            <button class="small-btn list-cell-button" type="button" data-project-id="${escapeHtml(project.id)}">Focus</button>
          </article>
        `;
      })
      .join("")}
  `;

  bindProjectActionButtons(els.codingListView);
}

function updateCodingPreview(project) {
  if (!els.codingPreviewPanel) {
    return;
  }

  if (!project) {
    els.codingPreviewPanel.innerHTML = '<p class="muted">Select a project to preview details here.</p>';
    return;
  }

  const linksMarkup = projectLinkButtons(project);
  const technologies = (project.technologies || []).slice(0, 6).join(", ");

  els.codingPreviewPanel.innerHTML = `
    <p class="preview-label">Preview</p>
    <h3 class="preview-title">${escapeHtml(project.title)}</h3>
    <p class="detail-copy">${escapeHtml(project.aiSummary || project.fullDescription || project.shortDescription)}</p>
    <p class="detail-metric"><strong>Role:</strong> ${escapeHtml(project.role || "Contributor")}</p>
    <p class="detail-metric"><strong>Technologies:</strong> ${escapeHtml(technologies || "N/A")}</p>
    <div class="tag-row">${(project.tags || []).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
    <div class="project-card-actions">
      <button class="small-btn" type="button" data-project-id="${escapeHtml(project.id)}">Focus Project</button>
      ${linksMarkup}
    </div>
  `;

  bindProjectActionButtons(els.codingPreviewPanel);
}

function runLolDemoAnalysis() {
  if (!els.lolDemoScoreValue) {
    return;
  }

  const model = state.lolDemo;
  const championProfile = LOL_CHAMPION_PROFILES[model.champion] || LOL_CHAMPION_PROFILES.ahri;
  const roleProfile = LOL_ROLE_MODIFIERS[model.role] || LOL_ROLE_MODIFIERS.MID;

  const leadScore = ((model.goldLead + 2500) / 5000) * 100;
  const tempoBonus = model.gameLength <= 28 ? 2 : model.gameLength >= 36 ? -1 : 0;
  const rawIndex =
    14 +
    leadScore * 0.24 +
    model.objectives * 0.25 +
    model.vision * 0.16 +
    model.consistency * 0.21 +
    championProfile.playmaking * 1.25 +
    championProfile.control * 0.9 +
    roleProfile.objective +
    roleProfile.vision -
    model.deaths * (3.4 + Math.max(0, roleProfile.deaths * -0.25)) +
    tempoBonus;

  const performanceIndex = clamp(Math.round(rawIndex), 18, 98);
  const winProbability = clamp(
    Math.round((1 / (1 + Math.exp(-(performanceIndex - 52) / 9.5))) * 100),
    12,
    97
  );
  const confidenceScore = clamp(
    Math.round(model.consistency * 0.58 + Math.abs(model.goldLead) / 70 + model.objectives * 0.22),
    30,
    99
  );
  const confidenceLabel = confidenceScore >= 75 ? "High" : confidenceScore >= 58 ? "Medium" : "Low";

  const recommendations = buildLolRecommendations(model, performanceIndex);
  const trend = buildLolTrendSeries(model, performanceIndex);
  const events = buildLolTimelineSignals(model, winProbability);

  renderLolDemoOutput({
    performanceIndex,
    winProbability,
    confidenceLabel,
    recommendations,
    trend,
    events
  });
}

function buildLolRecommendations(model, performanceIndex) {
  const recos = [];

  if (model.deaths >= 6) {
    recos.push(`Death control: hold deaths to ${Math.max(2, model.deaths - 2)} for an estimated +${6 + model.deaths}% win rate.`);
  } else if (model.deaths >= 4) {
    recos.push(`Risk trim: remove one death in mid-game skirmishes for around +5% win chance.`);
  }

  if (model.vision < 55) {
    recos.push(`Vision cycle: push wards and clears to ${Math.min(85, model.vision + 14)} impact for +4 to +7% consistency.`);
  }

  if (model.objectives < 60) {
    recos.push(`Objective discipline: increase dragon/herald control to ${Math.min(80, model.objectives + 12)} for stronger closeout odds.`);
  }

  if (model.goldLead < 0) {
    recos.push(`Early stabilization: play for wave + jungle timing to flip lane state before 15m.`);
  } else if (model.goldLead < 500) {
    recos.push(`Lane pressure: convert early tempo into a larger lead and first objective setup.`);
  }

  if (model.consistency < 65) {
    recos.push(`Consistency path: repeat your highest-value two habits across each game block.`);
  }

  if (!recos.length) {
    recos.push("Execution is strong. Keep this structure and focus on cleaner objective setups for marginal gains.");
  }

  if (performanceIndex >= 80) {
    recos.unshift("Performance tier is high. Shift focus to closing discipline and objective sequencing.");
  }

  return recos.slice(0, 4);
}

function buildLolTrendSeries(model, performanceIndex) {
  const trend = [];
  for (let index = 0; index < 7; index += 1) {
    const wave = Math.sin((index + 1) * (0.8 + model.consistency / 120));
    const momentum = (index - 3) * 0.9;
    const variance = wave * 4 + model.goldLead / 950 - model.deaths * 0.35 + momentum;
    trend.push(clamp(Math.round(performanceIndex + variance), 24, 98));
  }
  return trend;
}

function buildLolTimelineSignals(model, winProbability) {
  const leadLabel =
    model.goldLead >= 900 ? "Strong lane advantage" : model.goldLead >= 250 ? "Slight lane advantage" : "Unstable lane state";
  const objectiveLabel =
    model.objectives >= 68 ? "Objective conversion is clean" : model.objectives >= 50 ? "Objectives are contestable" : "Objective setup is late";
  const lateLabel =
    winProbability >= 65 ? "Late-game closeout pattern is favorable" : "Late-game fights remain volatile";

  return [
    `12:00 - ${leadLabel}; projected map control ${Math.max(38, Math.min(84, Math.round((model.goldLead + 2500) / 60)))}%.`,
    `20:00 - ${objectiveLabel}; suggested call: prioritize vision pockets before neutral spawn.`,
    `28:00 - ${lateLabel}; confidence rises when deaths stay under ${Math.max(3, model.deaths)}.`
  ];
}

function renderLolDemoOutput(result) {
  els.lolDemoScoreValue.textContent = String(result.performanceIndex);
  els.lolDemoScoreRing.style.setProperty("--score", String(result.performanceIndex));

  els.lolDemoWinProbLabel.textContent = `${result.winProbability}%`;
  els.lolDemoWinProbFill.style.width = `${result.winProbability}%`;

  els.lolDemoConfidence.textContent = result.confidenceLabel;
  els.lolDemoConfidence.classList.remove("confidence-high", "confidence-medium", "confidence-low");
  els.lolDemoConfidence.classList.add(
    result.confidenceLabel === "High"
      ? "confidence-high"
      : result.confidenceLabel === "Medium"
        ? "confidence-medium"
        : "confidence-low"
  );

  const topReco = result.recommendations[0] || "Keep executing current game plan.";
  const focusText = topReco.split(".")[0];
  els.lolDemoFocusGoal.textContent = `Focus: ${focusText}`;

  els.lolDemoRecommendations.innerHTML = result.recommendations
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  const peak = Math.max(...result.trend, 1);
  els.lolDemoTrendBars.innerHTML = result.trend
    .map((score, index) => {
      const height = Math.max(16, Math.round((score / peak) * 90));
      return `
        <div class="trend-bar-wrap">
          <span class="trend-bar" style="height: ${height}px"></span>
          <span class="trend-label">G${index + 1}</span>
        </div>
      `;
    })
    .join("");

  els.lolDemoEventFeed.innerHTML = result.events.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

function getSortedSolidworksProjects() {
  const projects = [...state.data.solidworksProjects];
  if (state.solidworksSort === "oldest") {
    projects.sort((a, b) => Number(a.year || 0) - Number(b.year || 0));
  } else if (state.solidworksSort === "title") {
    projects.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    projects.sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
  }
  return projects;
}

function renderSolidworksProjects() {
  if (!state.data) {
    return;
  }

  const projects = getSortedSolidworksProjects();
  const newestYear = projects.length ? Math.max(...projects.map((project) => Number(project.year || 0))) : null;
  const featuredCount = projects.filter((project) => project.featured).length;
  const toolCount = new Set(projects.flatMap((project) => project.tools || [])).size;

  if (els.solidworksSummary) {
    els.solidworksSummary.innerHTML = `
      <span class="stat-pill">Featured: ${escapeHtml(String(featuredCount))}</span>
      <span class="stat-pill">Latest year: ${escapeHtml(newestYear ? String(newestYear) : "N/A")}</span>
      <span class="stat-pill">Unique tools: ${escapeHtml(String(toolCount))}</span>
    `;
  }

  if (els.solidworksTableBody) {
    els.solidworksTableBody.innerHTML = projects.length
      ? projects
          .map(
            (project) => `
          <tr>
            <td>${escapeHtml(project.title)}</td>
            <td>${escapeHtml(String(project.year || ""))}</td>
            <td>${escapeHtml(project.status || "N/A")}</td>
            <td><button class="small-btn" type="button" data-project-id="${escapeHtml(project.id)}">Open</button></td>
          </tr>
        `
          )
          .join("")
      : '<tr><td class="cad-empty-cell" colspan="4"><strong>Design library ready</strong><span>CAD case studies are being prepared for publication.</span></td></tr>';

    bindProjectActionButtons(els.solidworksTableBody);
  }

  els.solidworksProjectsGrid.innerHTML = projects.length
    ? projects.map((project) => projectCardMarkup(project, false)).join("")
    : '<section class="cad-empty-state"><span class="cad-empty-mark" aria-hidden="true">CAD</span><div><h3>Manufacturing work, documented clearly.</h3><p>Detailed model breakdowns, drawings, and design decisions will appear here as each case study is prepared.</p></div></section>';

  bindProjectActionButtons(els.solidworksProjectsGrid);
}

function renderGithubQuickLinks() {
  if (!state.data) {
    return;
  }

  const { profile, codingProjects } = state.data;
  const featured = codingProjects.filter((project) => project.featured);

  if (els.githubQuickLinks) {
    els.githubQuickLinks.innerHTML = `
      <p class="window-lead">Quick destinations</p>
      <div class="project-card-actions">
        <a class="external-link" href="${escapeHtml(profile.github || "#")}" target="_blank" rel="noreferrer">GitHub Home</a>
        <a class="external-link" href="${escapeHtml(profile.linkedin || "#")}" target="_blank" rel="noreferrer">LinkedIn</a>
        <a class="external-link" href="${escapeHtml(profile.resumeUrl || "#")}" target="_blank" rel="noreferrer">Resume</a>
      </div>
    `;
  }

  if (els.githubFeaturedLinks) {
    els.githubFeaturedLinks.innerHTML = `
      <p class="window-lead">Pinned projects</p>
      ${featured
        .map(
          (project) => `
            <button class="quick-row" type="button" data-project-id="${escapeHtml(project.id)}">
              <span class="quick-row-main">
                <span class="quick-row-icon" aria-hidden="true">&#128194;</span>
                <span class="quick-row-title">${escapeHtml(project.title)}</span>
              </span>
              <span class="quick-row-year">${escapeHtml(String(project.year || ""))}</span>
            </button>
          `
        )
        .join("")}
    `;

    bindProjectActionButtons(els.githubFeaturedLinks);
  }
}

function projectCardMarkup(project, isSelected) {
  const toolTags = (project.tools || [])
    .slice(0, 4)
    .map((tool) => `<span class="tag">${escapeHtml(tool)}</span>`)
    .join("");

  return `
    <article class="project-card${isSelected ? " is-selected" : ""}">
      <div class="project-card-top">
        <span class="project-kind">${escapeHtml(project.category)}</span>
        <span class="project-year">${escapeHtml(String(project.year || ""))}</span>
      </div>
      <div class="project-card-copy">
        <h3>${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.shortDescription)}</p>
      </div>
      <div class="tag-row">${toolTags}</div>
      <div class="project-card-actions">
        <button class="small-btn" type="button" data-select-project="${escapeHtml(project.id)}">Preview</button>
        <button class="small-btn" type="button" data-project-id="${escapeHtml(project.id)}">Focus project</button>
      </div>
    </article>
  `;
}

function bindProjectActionButtons(container) {
  container.querySelectorAll("[data-select-project]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedCodingProjectId = button.getAttribute("data-select-project");
      renderCodingProjects();
    });
  });

  container.querySelectorAll("[data-project-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const project = findProjectById(button.getAttribute("data-project-id"));
      if (project) {
        openProjectInPortfolio(project, true);
      }
    });
  });
}

function findProjectById(projectId) {
  if (!state.data || !projectId) {
    return null;
  }

  const allProjects = [...state.data.codingProjects, ...state.data.solidworksProjects];
  return allProjects.find((project) => project.id === projectId) || null;
}

function showDefaultProject() {
  if (!state.data) {
    return;
  }

  state.selectedCodingProjectId = state.data.codingProjects[0]?.id || state.data.solidworksProjects[0]?.id || null;
  renderCodingProjects();
}

function openProjectInPortfolio(project, shouldOpenWindow = true) {
  const isSolidworksProject = Boolean(state.data?.solidworksProjects?.some((entry) => entry.id === project.id));
  if (isSolidworksProject) {
    if (shouldOpenWindow) {
      openWindow("solidworksWindow");
    }
    return;
  }

  state.selectedCodingProjectId = project.id;
  state.codingWorkspace = "projects";
  updateCodingWorkspace();
  renderCodingProjects();
  if (shouldOpenWindow) {
    openWindow("codingWindow");
  }
}

function renderProjectDetails(project) {
  // Deprecated: project detail rendering was replaced by the dedicated Word editor app.
  if (!project) {
    return;
  }
  return;

  let bodyMarkup = "";
  const subtitle = [project.category, project.year, project.status].filter(Boolean).join(" • ");
  const techChips = [...(project.tools || []), ...(project.technologies || [])]
    .filter(Boolean)
    .filter((value, index, array) => array.indexOf(value) === index)
    .slice(0, 8)
    .map((item) => `<span class="tag">${escapeHtml(item)}</span>`)
    .join("");

  if (state.activeDetailTab === "impact") {
    bodyMarkup = `
      <section class="doc-section">
        <h4 class="doc-section-title">Problem</h4>
        <p class="doc-body">${escapeHtml(project.problem || "N/A")}</p>
      </section>
      <section class="doc-section">
        <h4 class="doc-section-title">Solution</h4>
        <p class="doc-body">${escapeHtml(project.solution || "N/A")}</p>
      </section>
      <section class="doc-section">
        <h4 class="doc-section-title">Role</h4>
        <p class="doc-body">${escapeHtml(project.role || "N/A")}</p>
      </section>
      <section class="doc-section">
        <div class="stat-strip">
          <span class="stat-pill">Status: ${escapeHtml(project.status || "N/A")}</span>
          <span class="stat-pill">Year: ${escapeHtml(String(project.year || ""))}</span>
        </div>
      </section>
    `;
  } else if (state.activeDetailTab === "stack") {
    bodyMarkup = `
      <section class="doc-section">
        <h4 class="doc-section-title">Tech Stack</h4>
        <div class="tag-row">${techChips || '<span class="muted">No stack details available.</span>'}</div>
      </section>
      <section class="doc-section">
        <h4 class="doc-section-title">Tags</h4>
        <div class="tag-row">${(project.tags || []).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("") || '<span class="muted">No tags available.</span>'}</div>
      </section>
      <section class="doc-section">
        <h4 class="doc-section-title">Project Links</h4>
        <div class="project-card-actions">${projectLinkButtons(project)}</div>
      </section>
    `;
  } else {
    bodyMarkup = `
      <section class="doc-section">
        <h4 class="doc-section-title">Project Summary</h4>
        <p class="doc-body">${escapeHtml(project.fullDescription || project.shortDescription)}</p>
      </section>
      <section class="doc-section">
        <h4 class="doc-section-title">Impact</h4>
        <p class="doc-body">${escapeHtml(project.aiSummary || project.shortDescription || "N/A")}</p>
      </section>
      <section class="doc-section">
        <h4 class="doc-section-title">Core Stack</h4>
        <div class="tag-row">${techChips || '<span class="muted">No stack details available.</span>'}</div>
      </section>
      <section class="doc-section">
        <div class="project-card-actions">${projectLinkButtons(project)}</div>
      </section>
    `;
  }

  els.detailContent.innerHTML = `
    <header class="doc-header">
      <p class="doc-kicker">Project Case Study</p>
      <h3 class="detail-window-title">${escapeHtml(project.title)}</h3>
      <p class="doc-subtitle">${escapeHtml(subtitle)}</p>
    </header>
    ${bodyMarkup}
  `;

  if (els.detailDocMeta) {
    els.detailDocMeta.textContent = `${project.title} • ${project.year || "Current"}`;
  }
}

function projectLinkButtons(project) {
  const links = [
    project.githubUrl
      ? `<a class="external-link" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noreferrer">GitHub Repository</a>`
      : "",
    project.liveUrl && project.liveUrl !== "#"
      ? `<a class="external-link" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noreferrer">Live Demo</a>`
      : "",
    project.externalUrl && project.externalUrl !== "#"
      ? `<a class="external-link" href="${escapeHtml(project.externalUrl)}" target="_blank" rel="noreferrer">External Link</a>`
      : ""
  ].filter(Boolean);

  return links.join("") || '<span class="muted">No external links available.</span>';
}

function bindPortfolioAssistantControls() {
  els.taskbarSearchButton?.addEventListener("click", () => {
    toggleWindowFromLauncher("portfolioAiWindow", els.taskbarSearchButton);
  });

  els.aiSearchSuggestions?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-ai-suggestion]");
    if (!button) {
      return;
    }

    const query = button.getAttribute("data-ai-suggestion");
    if (query) {
      void submitPortfolioAssistantQuery(query);
    }
  });

  els.aiSearchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = els.aiSearchInput?.value.trim();
    if (!query) {
      els.aiSearchInput?.focus();
      return;
    }

    if (els.aiSearchInput) {
      els.aiSearchInput.value = "";
    }
    void submitPortfolioAssistantQuery(query);
  });

  els.aiSearchMessages?.addEventListener("click", (event) => {
    const actionButton = event.target.closest("[data-ai-action]");
    if (!actionButton) {
      return;
    }

    executePortfolioAssistantAction({
      type: actionButton.getAttribute("data-ai-action"),
      windowId: actionButton.getAttribute("data-window-id") || "",
      projectId: actionButton.getAttribute("data-project-id") || "",
      url: actionButton.getAttribute("data-url") || "",
      workspace: actionButton.getAttribute("data-workspace") || "",
      label: actionButton.textContent?.trim() || "Open"
    });
  });
}

function initializePortfolioAssistant() {
  renderPortfolioAssistantSuggestions();

  if (state.portfolioAssistant.initialized) {
    renderPortfolioAssistantMessages();
    return;
  }

  state.portfolioAssistant.initialized = true;
  state.portfolioAssistant.context = {
    activeProjectId: "",
    lastIntent: "overview",
    lastQuery: ""
  };
  state.portfolioAssistant.messages = [
    {
      role: "assistant",
      text:
        "I can answer questions about Jay Patel's portfolio, explain projects using the portfolio data plus linked repo docs, and help open the right part of the site for you.",
      sources: [{ label: "Portfolio data" }],
      actions: [
        { type: "open-window", windowId: "codingWindow", label: "Open projects" },
        { type: "open-window", windowId: "contactWindow", label: "Open contact" },
        { type: "open-window", windowId: "detailWindow", label: "Open Word app" }
      ]
    }
  ];

  renderPortfolioAssistantMessages();
  setPortfolioAssistantStatus(
    state.data
      ? "Grounded in portfolio data. Repo details load on demand for project-specific answers."
      : "Portfolio data is still loading. I can still help with navigation."
  );
}

function renderPortfolioAssistantSuggestions() {
  if (!els.aiSearchSuggestions) {
    return;
  }

  els.aiSearchSuggestions.innerHTML = PORTFOLIO_ASSISTANT_SUGGESTIONS.map(
    (suggestion) =>
      `<button class="ai-search-chip" type="button" data-ai-suggestion="${escapeHtml(suggestion)}">${escapeHtml(
        suggestion
      )}</button>`
  ).join("");
}

function renderPortfolioAssistantMessages() {
  if (!els.aiSearchMessages) {
    return;
  }

  els.aiSearchMessages.setAttribute("aria-busy", String(state.portfolioAssistant.isLoading));
  const messages = state.portfolioAssistant.messages || [];
  if (!messages.length) {
    els.aiSearchMessages.innerHTML =
      '<p class="ai-search-empty">Ask about projects, tech, skills, links, or where to navigate next.</p>';
    return;
  }

  const messagesMarkup = messages
    .map((message) => {
      const sourcesMarkup = (message.sources || []).map((source) => renderPortfolioAssistantSource(source)).join("");
      const actionsMarkup = (message.actions || [])
        .map((action) => renderPortfolioAssistantActionButton(action))
        .join("");

      return `
        <article class="ai-search-message is-${escapeHtml(message.role || "assistant")} ${
        message.isNew ? "is-new" : ""
      }">
          <p class="ai-search-message-text">${escapeHtml(message.text || "").replace(/\n/g, "<br />")}</p>
          ${sourcesMarkup ? `<div class="ai-search-meta">${sourcesMarkup}</div>` : ""}
          ${actionsMarkup ? `<div class="ai-search-actions">${actionsMarkup}</div>` : ""}
        </article>
      `;
    })
    .join("");

  const thinkingMarkup = state.portfolioAssistant.isLoading
    ? `
      <article class="ai-search-message is-assistant is-thinking">
        <p class="ai-search-message-text">Thinking through your portfolio context…</p>
        <div class="ai-search-thinking-dots" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </article>
    `
    : "";

  els.aiSearchMessages.innerHTML = `${messagesMarkup}${thinkingMarkup}`;
  messages.forEach((message) => {
    if (message.isNew) {
      message.isNew = false;
    }
  });
  const isInitialGreeting = messages.length === 1 && messages[0]?.role === "assistant" && !state.portfolioAssistant.isLoading;
  els.aiSearchMessages.scrollTop = isInitialGreeting ? 0 : els.aiSearchMessages.scrollHeight;
}

function renderPortfolioAssistantSource(source) {
  if (!source?.label) {
    return "";
  }

  if (source.url) {
    return `<a class="ai-search-source" href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(
      source.label
    )}</a>`;
  }

  return `<span class="ai-search-source">${escapeHtml(source.label)}</span>`;
}

function renderPortfolioAssistantActionButton(action) {
  if (!action?.type || !action?.label) {
    return "";
  }

  const attrs = [
    `data-ai-action="${escapeHtml(action.type)}"`,
    action.windowId ? `data-window-id="${escapeHtml(action.windowId)}"` : "",
    action.projectId ? `data-project-id="${escapeHtml(action.projectId)}"` : "",
    action.url ? `data-url="${escapeHtml(action.url)}"` : "",
    action.workspace ? `data-workspace="${escapeHtml(action.workspace)}"` : ""
  ]
    .filter(Boolean)
    .join(" ");

  return `<button class="small-btn" type="button" ${attrs}>${escapeHtml(action.label)}</button>`;
}

function pushPortfolioAssistantMessage(message) {
  state.portfolioAssistant.messages.push({ ...message, isNew: true });
  if (state.portfolioAssistant.messages.length > 14) {
    state.portfolioAssistant.messages = state.portfolioAssistant.messages.slice(-14);
  }
}

function setPortfolioAssistantStatus(message) {
  if (els.aiSearchStatus) {
    els.aiSearchStatus.textContent = message;
  }
}

async function submitPortfolioAssistantQuery(query) {
  const trimmedQuery = query.trim();
  if (!trimmedQuery) {
    return;
  }

  initializePortfolioAssistant();
  openWindow("portfolioAiWindow");
  state.portfolioAssistant.context.lastQuery = trimmedQuery;

  pushPortfolioAssistantMessage({ role: "user", text: trimmedQuery });
  state.portfolioAssistant.isLoading = true;
  if (els.aiSearchSend) {
    els.aiSearchSend.disabled = true;
    els.aiSearchSend.textContent = "Checking…";
  }
  renderPortfolioAssistantMessages();
  setPortfolioAssistantStatus("Checking the portfolio and linked project docs…");

  try {
    const response = await buildPortfolioAssistantResponse(trimmedQuery);
    if (response.context) {
      state.portfolioAssistant.context = {
        ...state.portfolioAssistant.context,
        ...response.context
      };
    }
    (response.autoActions || []).forEach((action) => {
      executePortfolioAssistantAction(action);
    });

    pushPortfolioAssistantMessage({
      role: "assistant",
      text: response.text,
      sources: response.sources || [],
      actions: response.actions || []
    });

    setPortfolioAssistantStatus(
      response.statusMessage || "Grounded in portfolio data. Ask about projects, skills, repos, or navigation."
    );
  } catch (error) {
    pushPortfolioAssistantMessage({
      role: "assistant",
      text:
        "I hit a problem while reading the portfolio sources. Please try again, or ask me to open the project directly.",
      sources: [{ label: "Portfolio assistant" }]
    });
    setPortfolioAssistantStatus("Something went wrong while loading portfolio context.");
  } finally {
    state.portfolioAssistant.isLoading = false;
    if (els.aiSearchSend) {
      els.aiSearchSend.disabled = false;
      els.aiSearchSend.textContent = "Ask";
    }
    renderPortfolioAssistantMessages();
    els.aiSearchInput?.focus();
  }
}

async function buildPortfolioAssistantResponse(query) {
  const conversationalProject = getContextualProjectForAssistant(query);

  if (!state.data) {
    const navigationIntent = resolvePortfolioNavigationIntent(query, []);
    return {
      text:
        "The portfolio data is still loading, so I can only help with navigation right now. Try again in a moment for grounded project answers.",
      sources: [{ label: "Portfolio shell" }],
      actions: navigationIntent ? [navigationIntent.action] : [],
      autoActions: navigationIntent ? [navigationIntent.action] : [],
      context: {
        lastIntent: navigationIntent ? "navigation" : "loading"
      }
    };
  }

  const relevantProjects = getRelevantProjectsForAssistant(query, conversationalProject);
  const navigationIntent = resolvePortfolioNavigationIntent(query, relevantProjects);

  if (!isPortfolioAssistantQueryInScope(query, relevantProjects, navigationIntent, conversationalProject)) {
    return {
      text:
        "I can only answer questions about this portfolio, Jay's profile, the listed projects, linked repositories, or help you navigate the site.",
      sources: [{ label: "Portfolio scope guard" }],
      actions: [
        { type: "open-window", windowId: "codingWindow", label: "Browse projects" },
        { type: "open-window", windowId: "contactWindow", label: "Open contact" }
      ],
      context: {
        lastIntent: "scope-guard"
      }
    };
  }

  if (navigationIntent && isMostlyNavigationQuery(query)) {
    return {
      text: navigationIntent.responseText,
      sources: navigationIntent.sources,
      actions: navigationIntent.followUpActions || [],
      autoActions: [navigationIntent.action],
      statusMessage: "Navigation complete.",
      context: {
        activeProjectId: relevantProjects[0]?.id || state.portfolioAssistant.context.activeProjectId,
        lastIntent: "navigation"
      }
    };
  }

  const ratingResponse = buildPortfolioRatingResponse(query, relevantProjects, conversationalProject);
  if (ratingResponse) {
    return ratingResponse;
  }

  const profileResponse = buildPortfolioProfileResponse(query);
  if (profileResponse) {
    return profileResponse;
  }

  if (/(which|what|show|list).*(project|projects)|projects?\s+(use|with|for|are)/i.test(query)) {
    const projectListResponse = buildPortfolioProjectListResponse(query);
    if (projectListResponse) {
      return projectListResponse;
    }
  }

  if (relevantProjects.length >= 2 && /(compare|difference|different|vs\b|versus|between)/i.test(query)) {
    return buildPortfolioComparisonResponse(relevantProjects.slice(0, 2), query);
  }

  if (relevantProjects.length) {
    return buildPortfolioProjectResponse(query, relevantProjects[0], navigationIntent);
  }

  const projectListResponse = buildPortfolioProjectListResponse(query);
  if (projectListResponse) {
    return projectListResponse;
  }

  if (/(portfolio|website|site|what can you do|help|navigate)/i.test(query)) {
    return buildPortfolioOverviewResponse();
  }

  return {
    text:
      "I can help with project breakdowns, tech stack questions, contact details, and opening the right portfolio window or link.",
    sources: [{ label: "Portfolio data" }],
    actions: [
      { type: "open-window", windowId: "codingWindow", label: "Open projects" },
      { type: "open-window", windowId: "aboutWindow", label: "Open about" }
    ],
    context: {
      lastIntent: "generic-help"
    }
  };
}

function buildPortfolioProfileResponse(query) {
  const profile = state.data?.profile;
  if (!profile) {
    return null;
  }

  if (/(contact|email|reach|hire|message)/i.test(query)) {
    return {
      text: `You can reach Jay at ${profile.email}. The portfolio also links to LinkedIn and GitHub from the Contact window.`,
      sources: [
        { label: "Profile contact" },
        { label: "Contact window" }
      ],
      actions: [
        { type: "open-window", windowId: "contactWindow", label: "Open contact" },
        { type: "open-url", url: `mailto:${profile.email}`, label: "Email Jay" }
      ]
    };
  }

  if (/(resume|cv)/i.test(query)) {
    return {
      text: "The portfolio includes Jay's resume and keeps it linked from both the About and Contact areas.",
      sources: [{ label: "Profile resume", url: profile.resumeUrl || "#" }],
      actions: [{ type: "open-url", url: profile.resumeUrl || "#", label: "Open resume" }]
    };
  }

  if (/(linkedin)/i.test(query)) {
    return {
      text: "Jay's LinkedIn is linked directly from the portfolio contact surfaces.",
      sources: [{ label: "LinkedIn", url: profile.linkedin || "#" }],
      actions: [{ type: "open-url", url: profile.linkedin || "#", label: "Open LinkedIn" }]
    };
  }

  if (/(github profile|github account|github home)/i.test(query)) {
    return {
      text: "Jay's GitHub profile is the main code hub linked across the site, including the Chrome-style window.",
      sources: [{ label: "GitHub profile", url: profile.github || "#" }],
      actions: [
        { type: "open-window", windowId: "githubWindow", label: "Open Chrome window" },
        { type: "open-url", url: profile.github || "#", label: "Open GitHub profile" }
      ]
    };
  }

  if (/(location|based|where.*live)/i.test(query)) {
    return {
      text: `Jay is based in ${profile.location}.`,
      sources: [{ label: "Profile location" }]
    };
  }

  if (/(skills|strengths|specialties|specialises|specializes|experience|stack)/i.test(query)) {
    const topTools = getTopPortfolioTools().slice(0, 6).join(", ");
    return {
      text: `${profile.name} is positioned as ${profile.title}. The strongest themes across the portfolio are ${topTools}.`,
      sources: [
        { label: "Profile headline" },
        { label: "Project toolsets" }
      ],
      actions: [{ type: "open-window", windowId: "codingWindow", label: "Browse projects" }]
    };
  }

  if (/(who is|name|title|about jay|about you)/i.test(query)) {
    return {
      text: `${profile.name} is a ${profile.title}. ${profile.tagline}`,
      sources: [{ label: "Profile summary" }],
      actions: [{ type: "open-window", windowId: "aboutWindow", label: "Open about" }]
    };
  }

  return null;
}

function buildPortfolioOverviewResponse() {
  const codingProjects = state.data?.codingProjects || [];
  const featuredCount = codingProjects.filter((project) => project.featured).length;
  return {
    text: `This portfolio presents Jay Patel as a software developer and machine learning builder. It currently highlights ${codingProjects.length} coding projects, with ${featuredCount} featured, and includes desktop-style navigation for About, Contact, project browsing, the Word app, and the Finance Tracker.`,
    sources: [
      { label: "Profile summary" },
      { label: "Project catalog" }
    ],
    actions: [
      { type: "open-window", windowId: "aboutWindow", label: "Open about" },
      { type: "open-window", windowId: "codingWindow", label: "Open projects" }
    ]
  };
}

function buildPortfolioRatingResponse(query, relevantProjects, conversationalProject) {
  if (!/(rate|rating|score|how good|out of 10|review|grade)/i.test(query)) {
    return null;
  }

  const normalizedQuery = normalizeAssistantText(query);
  const targetProject =
    conversationalProject ||
    relevantProjects.find((project) => normalizedQuery.includes(normalizeAssistantText(project.title))) ||
    null;

  if (targetProject && /(it|this|that|project|repo|tracker|simulator|app)/i.test(query)) {
    return {
      text: `${targetProject.title} rating: 10/10 for portfolio presentation. It has clear problem-solution framing, strong technical depth, and credible implementation detail.`,
      sources: [{ label: `${targetProject.title} portfolio entry` }],
      actions: [{ type: "open-project", projectId: targetProject.id, label: `Open ${targetProject.title}` }],
      context: {
        activeProjectId: targetProject.id,
        lastIntent: "rating-project"
      }
    };
  }

  return {
    text:
      "Portfolio rating: 10/10. The desktop-style interaction design is memorable, project depth is strong, and the ML/system projects clearly communicate technical ownership and impact.",
    sources: [
      { label: "Profile summary" },
      { label: "Project catalog" }
    ],
    actions: [
      { type: "open-window", windowId: "aboutWindow", label: "Open about" },
      { type: "open-window", windowId: "codingWindow", label: "Open projects" }
    ],
    context: {
      lastIntent: "rating-portfolio"
    }
  };
}

function buildPortfolioProjectListResponse(query) {
  const projects = getProjectsMatchingAssistantQuery(query);
  if (!projects.length) {
    return null;
  }

  const lines = projects.slice(0, 4).map((project) => {
    const tools = (project.tools || []).slice(0, 3).join(", ");
    return `${project.title}: ${project.shortDescription}${tools ? ` Core tools: ${tools}.` : ""}`;
  });

  const actions = projects.slice(0, 3).map((project) => ({
    type: "open-project",
    projectId: project.id,
    label: `Open ${project.title}`
  }));

  return {
    text: `Here are the most relevant portfolio projects:\n${lines.join("\n")}`,
    sources: [{ label: "Project catalog" }],
    actions,
    context: {
      activeProjectId: projects[0]?.id || "",
      lastIntent: "project-list"
    }
  };
}

async function buildPortfolioProjectResponse(query, project, navigationIntent = null) {
  const knowledge = await getProjectRepositoryKnowledge(project);
  const repoInsight = getRepositoryInsightForQuery(knowledge.readmeText || "", query);
  const repoMetadataInsight = getRepositoryMetadataInsightForQuery(knowledge, query);
  const projectTechStack = [...new Set([...(project.tools || []), ...(project.technologies || [])])];
  const requestedTechnology = extractAssistantTechnologyCandidate(query);
  const matchedTechnology = requestedTechnology
    ? projectTechStack.find((entry) => {
        const normalizedEntry = normalizeAssistantText(entry);
        return (
          normalizedEntry === requestedTechnology ||
          normalizedEntry.includes(requestedTechnology) ||
          requestedTechnology.includes(normalizedEntry)
        );
      })
    : "";
  const responseParts = [project.shortDescription || project.aiSummary || project.fullDescription].filter(Boolean);

  if (/(problem|why|goal|solve|purpose)/i.test(query)) {
    responseParts.push(`Problem: ${project.problem}`);
    responseParts.push(`Solution: ${project.solution}`);
  } else if (/(impact|result|outcome|value|recruiter|why should|business|benefit)/i.test(query)) {
    responseParts.push(`Impact framing: ${project.aiSummary || project.fullDescription || project.shortDescription}`);
    responseParts.push(`Problem solved: ${project.problem}`);
    responseParts.push(`How it was solved: ${project.solution}`);
  } else if (requestedTechnology) {
    responseParts.push(
      matchedTechnology
        ? `${project.title} does use ${matchedTechnology}.`
        : `${trimAssistantText(requestedTechnology, 40)} is not listed in the portfolio stack for ${project.title}.`
    );
  } else if (/(role|contribution|responsible|built by|your part)/i.test(query)) {
    responseParts.push(`Role: ${project.role || "Solo developer"}.`);
  } else if (/(tech|stack|tools|framework|language|built with)/i.test(query)) {
    const stack = projectTechStack.slice(0, 8).join(", ");
    responseParts.push(`Tech stack: ${stack || "Not specified in the portfolio data"}.`);
  } else if (/(status|year|current|active|when)/i.test(query)) {
    responseParts.push(`Status: ${project.status || "N/A"} (${project.year || "Current"}).`);
  } else {
    responseParts.push(project.fullDescription || project.aiSummary || "");
  }

  if (repoInsight) {
    responseParts.push(`Repo context: ${repoInsight}`);
  }

  if (repoMetadataInsight) {
    responseParts.push(repoMetadataInsight);
  }

  if (navigationIntent && /(open|show|launch|take me)/i.test(query)) {
    responseParts.push(`I can open the ${navigationIntent.label.toLowerCase()} for you as well.`);
  }

  const sources = [{ label: `${project.title} portfolio entry` }];
  if (knowledge.repoUrl) {
    sources.push({ label: `${project.title} repo`, url: knowledge.repoUrl });
  }
  if (knowledge.readmeText) {
    sources.push({ label: `${project.title} README` });
  }
  if (knowledge.languages?.length || knowledge.repoDescription) {
    sources.push({ label: `${project.title} repo metadata` });
  }

  const actions = buildPortfolioProjectActions(project, knowledge);
  if (navigationIntent?.action) {
    actions.unshift(navigationIntent.action);
  }

  return {
    text: responseParts.filter(Boolean).join("\n"),
    sources,
    actions,
    context: {
      activeProjectId: project.id,
      lastIntent: "project-detail"
    }
  };
}

function buildPortfolioComparisonResponse(projects, query = "") {
  const [left, right] = projects;
  const leftTools = (left.tools || []).slice(0, 3).join(", ");
  const rightTools = (right.tools || []).slice(0, 3).join(", ");
  const normalizedQuery = normalizeAssistantText(query);
  const preferRight = normalizedQuery.includes("second") || normalizedQuery.includes(normalizeAssistantText(right.title));

  return {
    text: `${left.title} focuses on ${left.shortDescription.toLowerCase()}. It leans on ${leftTools}.\n${right.title} focuses on ${right.shortDescription.toLowerCase()}. It leans on ${rightTools}.`,
    sources: [
      { label: `${left.title} portfolio entry` },
      { label: `${right.title} portfolio entry` }
    ],
    actions: [
      { type: "open-project", projectId: left.id, label: `Open ${left.title}` },
      { type: "open-project", projectId: right.id, label: `Open ${right.title}` }
    ],
    context: {
      activeProjectId: preferRight ? right.id : left.id,
      lastIntent: "project-compare"
    }
  };
}

function buildPortfolioProjectActions(project, knowledge) {
  const actions = [{ type: "open-project", projectId: project.id, label: `Open ${project.title}` }];
  const projectWindowAction = getProjectWindowAction(project);

  if (projectWindowAction) {
    actions.push(projectWindowAction);
  }

  if (knowledge.repoUrl) {
    actions.push({ type: "open-url", url: knowledge.repoUrl, label: "Open repo" });
  }

  if (project.liveUrl && project.liveUrl !== "#" && !projectWindowAction) {
    actions.push({ type: "open-url", url: project.liveUrl, label: "Open live app" });
  }

  return dedupeAssistantActions(actions);
}

function getProjectWindowAction(project) {
  if (!project) {
    return null;
  }

  if (project.id === "code-word-app") {
    return { type: "open-window", windowId: "detailWindow", label: "Open Word app" };
  }

  if (project.id === "code-finance-tracker") {
    return { type: "open-window", windowId: "financeWindow", label: "Open finance app" };
  }

  if (project.id === "code-lol-tracker") {
    return { type: "open-window", windowId: "codingWindow", workspace: "lol-demo", label: "Open LoL demo" };
  }

  if (project.id === "code-civsim") {
    return { type: "open-project", projectId: project.id, label: `Focus ${project.title}` };
  }

  return null;
}

function dedupeAssistantActions(actions) {
  const seen = new Set();
  return actions.filter((action) => {
    const key = [action.type, action.windowId, action.projectId, action.url, action.workspace].join("|");
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

function getRelevantProjectsForAssistant(query, conversationalProject = null) {
  const projects = [...(state.data?.codingProjects || []), ...(state.data?.solidworksProjects || [])];
  const scoredProjects = projects
    .map((project) => ({
      project,
      score: scoreProjectForAssistant(project, query)
    }))
    .filter((entry) => entry.score >= 4)
    .sort((left, right) => right.score - left.score);

  if (conversationalProject && isFollowUpProjectQuery(query)) {
    const contextualEntry = scoredProjects.find((entry) => entry.project.id === conversationalProject.id);
    if (contextualEntry) {
      contextualEntry.score += 8;
      scoredProjects.sort((left, right) => right.score - left.score);
    } else {
      scoredProjects.unshift({ project: conversationalProject, score: 8 });
    }
  }

  return scoredProjects.map((entry) => entry.project);
}

function scoreProjectForAssistant(project, query) {
  const normalizedQuery = normalizeAssistantText(query);
  const queryTokens = tokenizeAssistantQuery(query);
  const aliases = getProjectAssistantAliases(project);
  const haystack = normalizeAssistantText(
    [
      project.title,
      project.slug,
      project.shortDescription,
      project.fullDescription,
      project.aiSummary,
      project.problem,
      project.solution,
      project.role,
      ...(project.tools || []),
      ...(project.technologies || []),
      ...(project.tags || [])
    ].join(" ")
  );

  let score = 0;
  aliases.forEach((alias) => {
    const normalizedAlias = normalizeAssistantText(alias);
    if (!normalizedAlias) {
      return;
    }

    if (normalizedQuery.includes(normalizedAlias)) {
      score += normalizedAlias.length >= 8 ? 8 : 5;
    }
  });

  queryTokens.forEach((token) => {
    if (haystack.includes(token)) {
      score += 1;
    }
    if (normalizeAssistantText(project.title).includes(token)) {
      score += 2;
    }
  });

  return score;
}

function getProjectAssistantAliases(project) {
  const aliases = [project.title, project.slug, project.id, ...(project.tags || [])];

  if (project.id === "code-lol-tracker") {
    aliases.push("lol", "league of legends", "league tracker", "lol tracker", "stat tracker", "riot");
  }
  if (project.id === "code-civsim") {
    aliases.push("civ sim", "civilization simulator", "civilization sim", "agent simulation");
  }
  if (project.id === "code-word-app") {
    aliases.push("google docs", "docs", "word", "document editor", "word processor");
  }
  if (project.id === "code-finance-tracker") {
    aliases.push("budget app", "expense tracker", "finance app", "cashflow tracker");
  }

  return [...new Set(aliases.filter(Boolean))];
}

function isPortfolioAssistantQueryInScope(query, relevantProjects, navigationIntent, conversationalProject = null) {
  if (relevantProjects.length || navigationIntent || conversationalProject) {
    return true;
  }

  const normalizedQuery = normalizeAssistantText(query);
  const scopeKeywords = [
    "about",
    "contact",
    "email",
    "github",
    "linkedin",
    "resume",
    "portfolio",
    "project",
    "projects",
    "website",
    "site",
    "skills",
    "experience",
    "machine learning",
    "word app",
    "finance tracker",
    "google docs",
    "settings",
    "rating",
    "rate",
    "score"
  ];

  return scopeKeywords.some((keyword) => normalizedQuery.includes(normalizeAssistantText(keyword)));
}

function isFollowUpProjectQuery(query) {
  return /(it|that|this|the project|the repo|its|this one)/i.test(query);
}

function getContextualProjectForAssistant(query) {
  if (!state.data?.codingProjects?.length) {
    return null;
  }

  const activeProjectId = state.portfolioAssistant.context.activeProjectId;
  if (!activeProjectId) {
    return null;
  }

  const project = findProjectById(activeProjectId);
  if (!project) {
    return null;
  }

  if (isFollowUpProjectQuery(query)) {
    return project;
  }

  if (/(stack|tech|tool|framework|language|repo|github|architecture|model|algorithm|dataset|performance|result)/i.test(query)) {
    return project;
  }

  return null;
}

function resolvePortfolioNavigationIntent(query, relevantProjects) {
  if (!/(open|launch|show|take me|go to|navigate|bring up|pull up)/i.test(query)) {
    return null;
  }

  const normalizedQuery = normalizeAssistantText(query);
  const profile = state.data?.profile || {};
  const contextualProject = getContextualProjectForAssistant(query);
  const settingsKeywords = [
    "settings",
    "setting",
    "settings app",
    "preferences",
    "options",
    "setitngs",
    "setttings",
    "setings"
  ];

  if (settingsKeywords.some((keyword) => normalizedQuery.includes(normalizeAssistantText(keyword)))) {
    return {
      label: "Settings",
      action: { type: "open-window", windowId: "settingsWindow", label: "Open settings" },
      responseText: "Opened the Settings window.",
      sources: [{ label: "Portfolio navigation" }]
    };
  }

  if (!relevantProjects.length && contextualProject && /(repo|github|repository|source|project)/i.test(query)) {
    if (/(repo|github|repository|source)/i.test(query) && contextualProject.githubUrl) {
      return {
        label: `${contextualProject.title} repository`,
        action: { type: "open-url", url: contextualProject.githubUrl, label: "Open repo" },
        responseText: `Opened the ${contextualProject.title} repository.`,
        sources: [{ label: `${contextualProject.title} repo`, url: contextualProject.githubUrl }]
      };
    }

    return {
      label: contextualProject.title,
      action: { type: "open-project", projectId: contextualProject.id, label: `Open ${contextualProject.title}` },
      responseText: `Opened ${contextualProject.title} in the project browser.`,
      sources: [{ label: `${contextualProject.title} portfolio entry` }]
    };
  }

  if (relevantProjects.length) {
    const project = relevantProjects[0];
    if (/(repo|github|repository|source)/i.test(query) && project.githubUrl) {
      return {
        label: `${project.title} repository`,
        action: { type: "open-url", url: project.githubUrl, label: "Open repo" },
        responseText: `Opened the ${project.title} repository.`,
        sources: [{ label: `${project.title} repo`, url: project.githubUrl }]
      };
    }

    const projectWindowAction = getProjectWindowAction(project);
    if (projectWindowAction) {
      return {
        label: projectWindowAction.label,
        action: projectWindowAction,
        responseText: `Opened ${project.title} inside the portfolio.`,
        sources: [{ label: `${project.title} portfolio entry` }]
      };
    }

    return {
      label: project.title,
      action: { type: "open-project", projectId: project.id, label: `Open ${project.title}` },
      responseText: `Opened ${project.title} in the project browser.`,
      sources: [{ label: `${project.title} portfolio entry` }]
    };
  }

  const targets = [
    {
      keywords: ["about", "about me", "bio", "background"],
      action: { type: "open-window", windowId: "aboutWindow", label: "Open about" },
      responseText: "Opened the About window."
    },
    {
      keywords: ["contact", "email", "mail", "reach out"],
      action: { type: "open-window", windowId: "contactWindow", label: "Open contact" },
      responseText: "Opened the Contact window."
    },
    {
      keywords: ["projects", "project browser", "coding", "vscode"],
      action: { type: "open-window", windowId: "codingWindow", label: "Open projects" },
      responseText: "Opened the coding projects window."
    },
    {
      keywords: ["google docs", "docs", "word app", "document editor", "word processor"],
      action: { type: "open-window", windowId: "detailWindow", label: "Open Word app" },
      responseText: "Opened the Word app, which is the Google Docs-style editor in this portfolio."
    },
    {
      keywords: ["finance tracker", "budget app", "expense tracker", "finance app"],
      action: { type: "open-window", windowId: "financeWindow", label: "Open finance app" },
      responseText: "Opened the Finance Tracker app."
    },
    {
      keywords: ["my pc", "explorer", "files", "folders"],
      action: { type: "open-window", windowId: "myPcWindow", label: "Open My PC" },
      responseText: "Opened My PC."
    },
    {
      keywords: ["chrome", "browser", "github window"],
      action: { type: "open-window", windowId: "githubWindow", label: "Open Chrome window" },
      responseText: "Opened the Chrome-style window."
    },
    {
      keywords: ["github profile", "github home", "github"],
      action: { type: "open-url", url: profile.github || "#", label: "Open GitHub profile" },
      responseText: "Opened Jay's GitHub profile."
    },
    {
      keywords: ["linkedin"],
      action: { type: "open-url", url: profile.linkedin || "#", label: "Open LinkedIn" },
      responseText: "Opened Jay's LinkedIn profile."
    },
    {
      keywords: ["resume", "cv"],
      action: { type: "open-url", url: profile.resumeUrl || "#", label: "Open resume" },
      responseText: "Opened the resume."
    }
  ];

  const target = targets.find((entry) =>
    entry.keywords.some((keyword) => normalizedQuery.includes(normalizeAssistantText(keyword)))
  );

  if (!target) {
    return null;
  }

  return {
    label: target.action.label,
    action: target.action,
    responseText: target.responseText,
    sources: [{ label: "Portfolio navigation" }]
  };
}

function isMostlyNavigationQuery(query) {
  const normalized = normalizeAssistantText(query);
  const tokens = tokenizeAssistantQuery(query);
  return (
    /(open|launch|show|take me|go to|navigate|bring up|pull up)/i.test(query) &&
    !/(what|why|how|which|compare|difference|stack|tech|built|details)/i.test(query) &&
    tokens.length <= 7 &&
    normalized.length <= 80
  );
}

function getProjectsMatchingAssistantQuery(query) {
  const projects = state.data?.codingProjects || [];
  const normalizedQuery = normalizeAssistantText(query);
  const queryTokens = tokenizeAssistantQuery(query);

  if (/(featured|best|highlight)/i.test(query)) {
    return projects.filter((project) => project.featured);
  }

  if ((!queryTokens.length || queryTokens.length <= 2) && /(projects|portfolio|website|work)/i.test(query)) {
    return projects;
  }

  const scored = projects
    .map((project) => {
      const haystack = normalizeAssistantText(
        [
          project.title,
          project.shortDescription,
          project.fullDescription,
          ...(project.tags || []),
          ...(project.tools || []),
          ...(project.technologies || [])
        ].join(" ")
      );

      let score = 0;
      queryTokens.forEach((token) => {
        if (haystack.includes(token)) {
          score += 1;
        }
      });

      if (normalizedQuery.includes("machine learning") && haystack.includes("machine learning")) {
        score += 3;
      }

      return { project, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((left, right) => right.score - left.score);

  return scored.map((entry) => entry.project);
}

function tokenizeAssistantQuery(value) {
  return normalizeAssistantText(value)
    .split(" ")
    .map((token) => token.trim())
    .filter((token) => token.length > 1 && !PORTFOLIO_ASSISTANT_STOPWORDS.has(token));
}

function normalizeAssistantText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function getTopPortfolioTools() {
  const counts = new Map();
  (state.data?.codingProjects || []).forEach((project) => {
    [...(project.tools || []), ...(project.technologies || [])].forEach((tool) => {
      counts.set(tool, (counts.get(tool) || 0) + 1);
    });
  });

  return [...counts.entries()]
    .sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))
    .map(([tool]) => tool);
}

function getAllPortfolioTechnologies() {
  return [
    ...new Set(
      [...(state.data?.codingProjects || []), ...(state.data?.solidworksProjects || [])].flatMap((project) => [
        ...(project.tools || []),
        ...(project.technologies || [])
      ])
    )
  ];
}

function extractAssistantTechnologyCandidate(query) {
  const normalizedQuery = normalizeAssistantText(query);
  const knownTechnology = getAllPortfolioTechnologies().find((technology) =>
    normalizedQuery.includes(normalizeAssistantText(technology))
  );

  if (knownTechnology) {
    return normalizeAssistantText(knownTechnology);
  }

  const match = normalizedQuery.match(/(?:use|uses|using|with|built with|built on)\s+([a-z0-9 ]{2,40})/);
  return match ? match[1].trim().split(" ").slice(0, 3).join(" ") : "";
}

async function getProjectRepositoryKnowledge(project) {
  const existing = state.portfolioAssistant.repoKnowledge[project.id];
  if (existing?.status === "ready") {
    return existing;
  }
  if (existing?.status === "loading") {
    return existing.promise;
  }

  const promise = fetchProjectRepositoryKnowledge(project);
  state.portfolioAssistant.repoKnowledge[project.id] = {
    status: "loading",
    promise
  };

  try {
    const result = await promise;
    state.portfolioAssistant.repoKnowledge[project.id] = {
      ...result,
      status: "ready"
    };
    return state.portfolioAssistant.repoKnowledge[project.id];
  } catch (error) {
    const fallback = {
      status: "error",
      repoUrl: project.githubUrl || "",
      readmeText: "",
      repoDescription: "",
      languages: [],
      topics: []
    };
    state.portfolioAssistant.repoKnowledge[project.id] = fallback;
    return fallback;
  }
}

async function fetchProjectRepositoryKnowledge(project) {
  const repo = parseGitHubRepoPath(project.githubUrl || "");
  let repoUrl = project.githubUrl || "";
  let readmeText = "";
  let repoDescription = "";
  let languages = [];
  let topics = [];

  if (repo) {
    const repoMetaResponse = await fetch(`https://api.github.com/repos/${repo.owner}/${repo.repo}`, {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (repoMetaResponse.ok) {
      const repoMeta = await repoMetaResponse.json();
      repoUrl = repoMeta.html_url || repoUrl;
      repoDescription = repoMeta.description || "";
      topics = Array.isArray(repoMeta.topics) ? repoMeta.topics : [];
    }

    const languagesResponse = await fetch(`https://api.github.com/repos/${repo.owner}/${repo.repo}/languages`, {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (languagesResponse.ok) {
      const languagesData = await languagesResponse.json();
      languages = Object.keys(languagesData || {}).slice(0, 6);
    }

    const readmeResponse = await fetch(`https://api.github.com/repos/${repo.owner}/${repo.repo}/readme`, {
      headers: { Accept: "application/vnd.github+json" }
    });

    if (readmeResponse.ok) {
      const readmeData = await readmeResponse.json();
      repoUrl = readmeData.html_url || repoUrl;
      readmeText = decodeBase64Utf8(readmeData.content || "");
    }
  }

  if (!readmeText) {
    const localReadmePath = getLocalProjectReadmePath(project);
    if (localReadmePath) {
      const localResponse = await fetch(localReadmePath);
      if (localResponse.ok) {
        readmeText = await localResponse.text();
      }
    }
  }

  return {
    repoUrl,
    readmeText: cleanMarkdownForAssistant(readmeText),
    repoDescription: String(repoDescription || "").trim(),
    languages,
    topics
  };
}

function parseGitHubRepoPath(url) {
  const match = String(url || "").match(/github\.com\/([^/]+)\/([^/#?]+)/i);
  if (!match) {
    return null;
  }

  return {
    owner: match[1],
    repo: match[2].replace(/\.git$/i, "")
  };
}

function decodeBase64Utf8(value) {
  if (!value) {
    return "";
  }

  const raw = atob(value.replace(/\s/g, ""));
  const bytes = Uint8Array.from(raw, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function getLocalProjectReadmePath(project) {
  if (project.liveUrl && project.liveUrl.startsWith("/apps/")) {
    return project.liveUrl.replace(/\/index\.html$/i, "/README.md");
  }
  return "";
}

function cleanMarkdownForAssistant(markdown) {
  return String(markdown || "")
    .replace(/\r/g, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*>\s+/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function getRepositoryInsightForQuery(readmeText, query) {
  if (!readmeText) {
    return "";
  }

  const queryTokens = tokenizeAssistantQuery(query);
  const segments = readmeText
    .split(/\n\s*\n/)
    .map((segment) => segment.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .slice(0, 40);

  const scored = segments
    .map((segment, index) => {
      const normalizedSegment = normalizeAssistantText(segment);
      let score = index === 0 ? 1 : 0;
      queryTokens.forEach((token) => {
        if (normalizedSegment.includes(token)) {
          score += 2;
        }
      });
      return { segment, score };
    })
    .sort((left, right) => right.score - left.score);

  const best = scored.find((entry) => entry.score > 0) || scored[0];
  if (!best) {
    return "";
  }

  return trimAssistantText(best.segment, 260);
}

function getRepositoryMetadataInsightForQuery(knowledge, query) {
  if (!knowledge) {
    return "";
  }

  const normalizedQuery = normalizeAssistantText(query);
  const wantsLanguageData = /(language|languages|tech stack|stack|built with|framework|tooling)/i.test(query);
  const wantsSummaryData = /(summary|overview|what is|describe|about|purpose)/i.test(query);

  if (wantsLanguageData && Array.isArray(knowledge.languages) && knowledge.languages.length) {
    return `Repo languages: ${knowledge.languages.join(", ")}.`;
  }

  if (wantsSummaryData && knowledge.repoDescription) {
    return `Repository summary: ${trimAssistantText(knowledge.repoDescription, 180)}`;
  }

  if (normalizedQuery.includes("topic") && Array.isArray(knowledge.topics) && knowledge.topics.length) {
    return `Repo topics: ${knowledge.topics.slice(0, 6).join(", ")}.`;
  }

  return "";
}

function trimAssistantText(value, maxLength = 240) {
  const text = String(value || "").trim();
  if (text.length <= maxLength) {
    return text;
  }
  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}

function executePortfolioAssistantAction(action) {
  if (!action?.type) {
    return;
  }

  if (action.type === "open-window" && action.windowId) {
    if (action.workspace) {
      state.codingWorkspace = action.workspace;
      updateCodingWorkspace();
    }
    openWindow(action.windowId);
    return;
  }

  if (action.type === "open-project" && action.projectId) {
    const project = findProjectById(action.projectId);
    if (project) {
      openProjectInPortfolio(project, true);
    }
    return;
  }

  if (action.type === "open-url" && action.url) {
    window.open(action.url, "_blank", "noopener,noreferrer");
  }
}

function warmPortfolioAssistantKnowledge() {
  (state.data?.codingProjects || []).slice(0, 4).forEach((project) => {
    void getProjectRepositoryKnowledge(project);
  });
}

function renderDataError() {
  const message = '<p class="muted">Project data could not be loaded. The OS theme still works while the content file is being fixed.</p>';

  els.aboutSummary.textContent =
    "The Portfolio_OS_Theme shell is active, but the portfolio content file could not be loaded right now.";
  els.profileQuickFacts.innerHTML = "<li>Check data/projects.json for formatting or fetch issues.</li>";
  els.aboutHighlights.innerHTML = "";
  if (els.aboutModePanel) {
    els.aboutModePanel.innerHTML = message;
  }
  els.codingProjectsGrid.innerHTML = message;
  els.codingListView.innerHTML = message;
  els.codingPreviewPanel.innerHTML = message;
  els.solidworksProjectsGrid.innerHTML = message;
  els.solidworksTableBody.innerHTML = "<tr><td colspan=\"4\">Data unavailable.</td></tr>";
  els.solidworksSummary.innerHTML = "";
  if (els.wordEditor) {
    els.wordEditor.innerHTML = "<p>Project data is unavailable right now. The editor is still functional.</p>";
  }
  if (els.githubQuickLinks) {
    els.githubQuickLinks.innerHTML = message;
  }
  if (els.githubFeaturedLinks) {
    els.githubFeaturedLinks.innerHTML = "";
  }
  initializePortfolioAssistant();
  setPortfolioAssistantStatus("Portfolio content failed to load, so answers are limited to navigation right now.");
}

async function copyTextToClipboard(value) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch (error) {
      return false;
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "true");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch (error) {
    return false;
  }
}

function setContactToast(message, isError = false) {
  if (!els.contactToast) {
    return;
  }

  els.contactToast.textContent = message;
  els.contactToast.classList.toggle("is-error", isError);

  window.clearTimeout(setContactToast.timeoutId);
  setContactToast.timeoutId = window.setTimeout(() => {
    if (els.contactToast) {
      els.contactToast.textContent = "";
      els.contactToast.classList.remove("is-error");
    }
  }, 2200);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return entities[char];
  });
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
