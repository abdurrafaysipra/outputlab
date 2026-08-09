import React, { useState, useEffect, useMemo, useRef, useCallback, createContext, useContext } from "react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, ComposedChart, PieChart, Pie, Cell,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, RadialBarChart, RadialBar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import {
  Moon, Sun, Sunrise, Sunset, Star, BookOpen, Flame, Timer, Clock, Calendar, CalendarDays,
  CheckCircle2, Circle, Check, X, Plus, Minus, Trash2, Pencil, Lock, Unlock, Settings as SettingsIcon,
  LogOut, User, Mail, KeyRound, Eye, EyeOff, ChevronLeft, ChevronRight, TrendingUp, BarChart3,
  Activity, Bed, Heart, Bell, BellRing, Sparkles, Target, Zap, Play, Pause, RotateCcw,
  History, LayoutDashboard, ListChecks, Palette, ShieldCheck, AlertTriangle, ArrowLeft, Trophy,
  Coffee, Brain, Leaf, Waves, Mountain, Info, Image as ImageIcon, MapPin, Droplet,
  Dumbbell, Music, PenLine, Hourglass, LayoutGrid, Search, Cloud,
  Bold, Italic, Underline, Strikethrough, Highlighter, List, ListOrdered, Quote,
  AlignLeft, Eraser, Camera, Maximize2, Minimize2, Tag, Undo2
} from "lucide-react";

/* ------------------------------------------------------------------ *
 *  AR — a self-development companion
 *  Salah & Quran · Habits & Sleep · Diary · Focus · Schedule
 * ------------------------------------------------------------------ */

/* ============================ THEMES ============================== */

const CORE_THEMES = [
  { id: "obsidian", name: "Obsidian", dark: true, bg: "#0A0C10", surface: "#12161C", surface2: "#1A202A", border: "#242C38", text: "#E9EEF5", muted: "#8593A5", accent: "#6D8BFF", accent2: "#2DD4A7" },
  { id: "meridian", name: "Meridian", dark: true, bg: "#0C0A14", surface: "#151122", surface2: "#1E182F", border: "#2A2340", text: "#ECE8F8", muted: "#968CB4", accent: "#A78BFA", accent2: "#F0ABFC" },
  { id: "verdant", name: "Verdant", dark: true, bg: "#06110C", surface: "#0E1B15", surface2: "#15261E", border: "#1E3329", text: "#E2F0E9", muted: "#7FA294", accent: "#34D399", accent2: "#A3E635" },
  { id: "deepsea", name: "Deep Sea", dark: true, bg: "#03111A", surface: "#0A1D28", surface2: "#102937", border: "#1A3B4C", text: "#DDF0F8", muted: "#7BA3B5", accent: "#38BDF8", accent2: "#2DD4BF" },
  { id: "ember", name: "Ember", dark: true, bg: "#110B09", surface: "#1B1310", surface2: "#251A15", border: "#33241D", text: "#F5E9E3", muted: "#A78B7F", accent: "#FB7185", accent2: "#FBBF24" },
  { id: "graphite", name: "Graphite", dark: true, bg: "#0D0D0E", surface: "#161617", surface2: "#1E1E20", border: "#2A2A2D", text: "#ECECEE", muted: "#8B8B90", accent: "#D4D4D8", accent2: "#F59E0B" },
  { id: "porcelain", name: "Porcelain", dark: false, bg: "#F6F8FB", surface: "#FFFFFF", surface2: "#EFF3F8", border: "#E1E7F0", text: "#111820", muted: "#66748A", accent: "#2563EB", accent2: "#0EA5E9" },
  { id: "sandstone", name: "Sandstone", dark: false, bg: "#FAF6F0", surface: "#FFFDFA", surface2: "#F3ECE1", border: "#E7DCCC", text: "#231C13", muted: "#7A6A56", accent: "#C2703D", accent2: "#7E8F53" },
  { id: "sage", name: "Sage", dark: false, bg: "#F2F7F3", surface: "#FFFFFF", surface2: "#E8F1E9", border: "#D6E3D8", text: "#141F18", muted: "#5C7364", accent: "#2F855A", accent2: "#0891B2" },
  { id: "linen", name: "Linen", dark: false, bg: "#FBF9F6", surface: "#FFFFFF", surface2: "#F2EEE7", border: "#E4DDD2", text: "#1C1A16", muted: "#70695E", accent: "#6D28D9", accent2: "#DB2777" },
  { id: "harbour", name: "Harbour", dark: true, bg: "#07101A", surface: "#0F1B26", surface2: "#162532", border: "#20323F", text: "#E4EEF5", muted: "#7D95A6", accent: "#22D3EE", accent2: "#6EE7B7" },
  { id: "almond", name: "Almond", dark: false, bg: "#FAF7F2", surface: "#FFFFFF", surface2: "#F0EAE0", border: "#E2D8C9", text: "#1F1B15", muted: "#786E60", accent: "#B45309", accent2: "#0F766E" },
];

const mkPanelThemes = (rows) =>
  rows.map(([id, name, from, to, accent, light]) => ({
    id, name, from, to, accent,
    light: !!light,
    ink: light ? "#1A1A1A" : "#F3F6F9",
    sub: light ? "#5C5C5C" : "#B6C1CD",
    line: light ? "rgba(0,0,0,.10)" : "rgba(255,255,255,.12)",
  }));

const DIARY_THEMES = mkPanelThemes([
  ["forest", "Forest", "#0E2417", "#1C3A26", "#4ADE80"],
  ["evening", "Evening", "#2A1B3D", "#44318D", "#F4A261"],
  ["midnight", "Midnight", "#04070F", "#101935", "#7DD3FC"],
  ["morning", "Morning", "#FFF3E8", "#FFDFC6", "#EA580C", true],
  ["ocean", "Ocean", "#042638", "#075E8D", "#38BDF8"],
  ["desert", "Desert", "#3A2412", "#7A4A21", "#FBBF24"],
  ["lavender", "Lavender", "#F4F0FF", "#E2D7FF", "#6D28D9", true],
  ["rose", "Rose", "#3B0F22", "#7A1F3D", "#FB7185"],
  ["sage", "Sage", "#EAF2EA", "#D2E4D5", "#2F7A52", true],
  ["ember", "Ember", "#2A0F0A", "#6B2414", "#FB923C"],
  ["glacier", "Glacier", "#E9F4F9", "#CDE5F0", "#0E7490", true],
  ["plum", "Plum", "#1E0B26", "#4A1259", "#E879F9"],
  ["meadow", "Meadow", "#12240F", "#2A4A1E", "#A3E635"],
  ["dusk", "Dusk", "#191330", "#3A2A55", "#C4B5FD"],
  ["parchment", "Parchment", "#FBF3E0", "#EFE1C2", "#92400E", true],
]);

const STUDY_THEMES = mkPanelThemes([
  ["deepwork", "Deep Work", "#080B12", "#131A28", "#60A5FA"],
  ["matcha", "Matcha", "#0D1A11", "#1B3320", "#86EFAC"],
  ["crimson", "Crimson", "#1A0709", "#3B0D14", "#F87171"],
  ["mono", "Mono", "#0E0E0E", "#1C1C1C", "#E5E5E5"],
  ["neon", "Neon", "#0A0716", "#1B1038", "#C084FC"],
  ["basalt", "Basalt", "#0B0E10", "#1A2126", "#94A3B8"],
  ["arctic", "Arctic", "#EFF6FB", "#D8E9F4", "#0369A1", true],
  ["pine", "Pine", "#071410", "#0F2A20", "#2DD4BF"],
  ["sunset", "Sunset", "#220E14", "#5A1C2A", "#FDBA74"],
  ["cosmos", "Cosmos", "#05060F", "#111436", "#818CF8"],
  ["mint", "Mint", "#EDF7F3", "#D3EDE3", "#0F766E", true],
  ["slate", "Slate", "#0C1014", "#182028", "#94A3B8"],
  ["amber", "Amber", "#171006", "#33230C", "#FBBF24"],
  ["tide", "Tide", "#03131A", "#0A2F3D", "#22D3EE"],
  ["blossom", "Blossom", "#FDF2F6", "#F8DCE8", "#BE185D", true],
]);

/* ---- turn a gradient panel theme into a full app palette ---- */

const hex2rgb = (h) => { const n = parseInt(h.replace("#", ""), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const rgb2hex = (a) => "#" + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const mix = (a, b, t) => { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex(A.map((v, i) => v + (B[i] - v) * t)); };
const shiftHue = (hex, deg) => {
  const [r, g, b] = hex2rgb(hex).map((v) => v / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  let h = 0, sat = 0;
  if (d) {
    sat = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = (max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
  }
  h = (h + deg + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * sat, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  const seg = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][Math.floor(h / 60) % 6];
  return rgb2hex(seg.map((v) => (v + m) * 255));
};

function panelToApp(t) {
  const bg = t.from;
  const surface = t.light ? mix(t.from, "#FFFFFF", 0.74) : mix(t.from, t.to, 0.40);
  const surface2 = t.light ? mix(t.from, t.to, 0.55) : mix(t.from, t.to, 0.74);
  const border = t.light ? mix(t.to, "#000000", 0.14) : mix(surface2, "#FFFFFF", 0.13);
  const text = t.light ? "#191C1F" : "#F1F5F9";
  return {
    id: t.id, name: t.name, dark: !t.light,
    bg, surface, surface2, border, text,
    muted: mix(text, bg, t.light ? 0.40 : 0.46),
    accent: t.accent, accent2: shiftHue(t.accent, 30),
  };
}

const CORE_IDS = new Set(CORE_THEMES.map((t) => t.id));
const APP_THEMES = [
  ...CORE_THEMES,
  ...[...DIARY_THEMES, ...STUDY_THEMES].filter((t) => !CORE_IDS.has(t.id)).map(panelToApp),
];
const DEFAULT_THEME_ID = "glacier";

/* =========================== CONSTANTS ============================ */

const PRAYERS = [
  { id: "fajr", name: "Fajr", Icon: Sunrise },
  { id: "dhuhr", name: "Dhuhr", Icon: Sun },
  { id: "asr", name: "Asr", Icon: Sunset },
  { id: "maghrib", name: "Maghrib", Icon: Moon },
  { id: "isha", name: "Isha", Icon: Star },
];

const PRAYER_STATES = [
  { id: "jamaat", label: "Jamaat", short: "J", color: "#22C55E", score: 4 },
  { id: "solo", label: "Solo", short: "S", color: "#3B82F6", score: 3 },
  { id: "qaza", label: "Qaza", short: "Q", color: "#F59E0B", score: 1.5 },
  { id: "missed", label: "Missed", short: "M", color: "#EF4444", score: 0 },
];
const PSTATE = Object.fromEntries(PRAYER_STATES.map((s) => [s.id, s]));
const QURAN_COLORS = { pages: "#3B82F6", ruku: "#A78BFA", juz: "#F59E0B" };

const MOODS = [
  { v: 1, label: "Low",    color: "#EF4444" },   // red
  { v: 2, label: "Down",   color: "#94A3B8" },   // grey
  { v: 3, label: "Steady", color: "#A78BFA" },   // purple
  { v: 4, label: "Good",   color: "#3B82F6" },   // blue
  { v: 5, label: "Bright", color: "#22C55E" },   // green
];

const EVENT_KINDS = [
  { id: "event", label: "Event", color: "#6D8BFF" },
  { id: "meeting", label: "Meeting", color: "#F59E0B" },
  { id: "function", label: "Function", color: "#EC4899" },
  { id: "deadline", label: "Deadline", color: "#EF4444" },
  { id: "personal", label: "Personal", color: "#22C55E" },
  { id: "study", label: "Study", color: "#8B5CF6" },
];
const EVENT_COLORS = ["#6D8BFF", "#F59E0B", "#EC4899", "#EF4444", "#22C55E", "#8B5CF6", "#22D3EE", "#84CC16", "#F97316", "#94A3B8"];

const HABIT_ICONS = {
  target: Target, book: BookOpen, dumbbell: Dumbbell, droplet: Droplet, leaf: Leaf,
  brain: Brain, coffee: Coffee, heart: Heart, music: Music, waves: Waves,
  mountain: Mountain, zap: Zap, sun: Sun, moon: Moon, pen: PenLine,
};
const HABIT_COLORS = ["#6D8BFF", "#2DD4A7", "#F59E0B", "#EC4899", "#8B5CF6", "#22D3EE", "#84CC16", "#F97316", "#EF4444", "#94A3B8"];

/* ============================ HELPERS ============================= */

const pad = (n) => String(n).padStart(2, "0");
const iso = (d) => { const x = new Date(d); return `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`; };
const today = () => iso(new Date());
const parseISO = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parseISO(s); d.setDate(d.getDate() + n); return iso(d); };
const dayDiff = (a, b) => Math.round((parseISO(a) - parseISO(b)) / 86400000);
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const fmtShort = (s) => { const d = parseISO(s); return `${MON[d.getMonth()]} ${d.getDate()}`; };
const fmtLong = (s) => { const d = parseISO(s); return `${DOW[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`; };
const lastDays = (n, end = today()) => Array.from({ length: n }, (_, i) => addDays(end, -(n - 1 - i)));
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

// Monday-start week key
const weekStart = (s) => { const d = parseISO(s); const off = (d.getDay() + 6) % 7; return addDays(s, -off); };
const fmtTime = (t) => {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${pad(m)} ${ap}`;
};
const minutesBetween = (from, to) => {
  if (!from || !to) return 0;
  const [fh, fm] = from.split(":").map(Number);
  const [th, tm] = to.split(":").map(Number);
  let mins = th * 60 + tm - (fh * 60 + fm);
  if (mins <= 0) mins += 1440; // overnight
  return mins;
};
const hoursLabel = (mins) => `${Math.floor(mins / 60)}h ${pad(Math.round(mins % 60))}m`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);

// a night can hold several stretches of sleep; older saves held a single object
const sleepList = (sleep, d) => { const v = sleep?.[d]; return Array.isArray(v) ? v : v ? [{ id: `${d}-0`, ...v }] : []; };
const sleepMins = (sleep, d) => sleepList(sleep, d).reduce((a, b) => a + (b.minutes || 0), 0);

// deliberately lightweight — obfuscation for a personal offline app, not real crypto
const makeCode = () => Array.from({ length: 3 }, () => Math.random().toString(36).slice(2, 6).toUpperCase()).join("-");

function downloadBackup(state) {
  const safe = { ...state, session: false };
  const blob = new Blob([JSON.stringify(safe, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `outputlab-backup-${today()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

// Codes are stored hashed. Old builds saved them in plain text, so a match
// against the raw value is still accepted once — and upgraded on the spot.
const pinHash = (p) => scramble("lock:" + p);
const pinMatches = (stored, entered) =>
  !!stored && (stored === pinHash(entered) || stored === entered);
const pinIsLegacy = (stored, entered) => stored === entered && stored !== pinHash(entered);

const scramble = (s) => { try { return btoa(unescape(encodeURIComponent("ar$" + s))); } catch { return "ar$" + s; } };

/* ============================ STORAGE ============================= */

/* ======================= CLOUD ACCOUNTS (Supabase) =====================
 * Plain HTTP only — no SDK, no native plugin, nothing that can crash the
 * app. If the two constants below are left blank the app runs exactly as
 * before, storing everything on the device.
 *
 * Fill these in from your Supabase project: Settings -> API
 * -------------------------------------------------------------------- */

const SUPABASE_URL = "https://ztbsavzpkdelaxjfehxe.supabase.co";      // e.g. https://abcdefgh.supabase.co
const SUPABASE_ANON_KEY = "sb_publishable_GnbkZFDnRN1W3MkA2DYnlQ_9w5_dRJ1"; // the long "anon public" key — safe to ship

const cloudOn = () => !!(SUPABASE_URL && SUPABASE_ANON_KEY);

// "Failed to fetch" means the request never left the browser. Inside a preview
// pane that's the sandbox blocking it, not a real connection problem — worth
// saying so, or people chase an internet fault that isn't there.
const inSandbox = () =>
  typeof window !== "undefined" &&
  !window.Capacitor?.isNativePlatform?.() &&
  (window.location.protocol === "blob:" ||
   window.location.hostname.endsWith("claudeusercontent.com") ||
   window.self !== window.top);

function friendlyAuthError(e) {
  const m = String(e?.message || e || "");
  if (/invalid login|invalid_grant/i.test(m)) return "That email and password don't match an account.";
  if (/already registered|already been registered|User already/i.test(m))
    return "Couldn't create that account. If it's already yours, sign in instead.";
  if (/rate limit|too many/i.test(m))
    return "The server is limiting new sign-ups for a few minutes. Wait, then try again.";
  if (/signups? not allowed|signup is disabled/i.test(m))
    return "New sign-ups are switched off in the project settings.";
  if (/weak.?password|password should/i.test(m))
    return "That password is too weak — try a longer one.";
  if (/took too long/i.test(m)) return m;
  if (/Failed to fetch|NetworkError|network|load failed/i.test(m))
    return inSandbox()
      ? "Accounts can't work in this preview — it blocks outside connections. Try it in the installed app."
      : "No connection. Check your internet and try again.";
  return m;
}

const SESSION_KEY = "ar_companion_session";

const authHeaders = (token) => ({
  "Content-Type": "application/json",
  apikey: SUPABASE_ANON_KEY,
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

async function cloudCall(path, opts = {}, token, attempt = 0) {
  // Sign-up can be slow when the server also sends a confirmation email, so
  // give it room rather than letting the webview cut the request short.
  const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), 25000) : null;

  let res;
  try {
    res = await fetch(`${SUPABASE_URL}${path}`, {
      ...opts,
      signal: ctrl?.signal,
      headers: { ...authHeaders(token), ...(opts.headers || {}) },
    });
  } catch (e) {
    if (timer) clearTimeout(timer);
    const aborted = e?.name === "AbortError";
    // one quiet retry — mobile networks drop the first request often enough
    if (!aborted && attempt < 1) {
      await new Promise((r) => setTimeout(r, 900));
      return cloudCall(path, opts, token, attempt + 1);
    }
    throw new Error(aborted
      ? "The server took too long to answer. Try again in a moment."
      : `Failed to fetch (${path.split("?")[0]})`);
  }
  if (timer) clearTimeout(timer);

  const text = await res.text();
  let body = null;
  try { body = text ? JSON.parse(text) : null; } catch { body = { raw: text }; }
  if (!res.ok) {
    const msg = body?.msg || body?.message || body?.error_description || body?.error
      || (body?.raw ? String(body.raw).slice(0, 120) : "") || "Request failed";
    throw new Error(`${msg} (${res.status})`);
  }
  return body;
}

/* ---- auth ---- */

async function cloudSignUp(email, password, name) {
  const body = await cloudCall("/auth/v1/signup", {
    method: "POST",
    body: JSON.stringify({ email, password, data: { name } }),
  });
  // With email confirmation switched on, Supabase returns a user but no session.
  if (!body?.access_token) return { needsConfirm: true, user: body?.user || body };
  return { session: body };
}

async function cloudSignIn(email, password) {
  return cloudCall("/auth/v1/token?grant_type=password", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

async function cloudRefresh(refresh_token) {
  return cloudCall("/auth/v1/token?grant_type=refresh_token", {
    method: "POST",
    body: JSON.stringify({ refresh_token }),
  });
}

async function cloudResetEmail(email) {
  return cloudCall("/auth/v1/recover", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

async function cloudVerifyRecovery(email, code) {
  // Supabase emails a six-digit token alongside the link; verifying it here
  // means the whole reset happens in the app, with no website to land on.
  return cloudCall("/auth/v1/verify", {
    method: "POST",
    body: JSON.stringify({ type: "recovery", email, token: code }),
  });
}

async function cloudUpdatePassword(token, password) {
  return cloudCall("/auth/v1/user", {
    method: "PUT",
    body: JSON.stringify({ password }),
  }, token);
}

/* ---- the user's row ---- */

async function cloudPull(token, userId) {
  const rows = await cloudCall(
    `/rest/v1/app_state?user_id=eq.${userId}&select=data,updated_at`, {}, token);
  return rows?.[0] || null;
}

// A rough measure of how much a state holds, used to refuse a write that
// would replace a full account with an empty one.
function stateWeight(st) {
  if (!st) return 0;
  return Object.keys(st.prayers || {}).length
    + Object.keys(st.quran || {}).length
    + (st.habits || []).length
    + Object.keys(st.sleep || {}).length
    + (st.diary || []).length
    + (st.study || []).length
    + (st.events || []).length;
}

async function cloudPush(token, userId, state) {
  const payload = { ...state, session: false, drive: undefined, cachedFor: undefined };
  await cloudCall("/rest/v1/app_state", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ user_id: userId, data: payload, updated_at: new Date().toISOString() }),
  }, token);
}

/* ---- session kept on the device so the app opens signed in ---- */

async function saveSession(sess) {
  try { await rawSet(SESSION_KEY, JSON.stringify(sess)); } catch { /* memory only */ }
}
async function loadSession() {
  const v = await rawGet(SESSION_KEY);
  try { return v ? JSON.parse(v) : null; } catch { return null; }
}
async function clearSession() { await rawDel(SESSION_KEY); }

const APP_NAME = "OutputLab";
const KEY = "ar_companion_v1";

const BLANK_STATE = {
  account: null,
  session: false,
  theme: DEFAULT_THEME_ID,
  prayers: {},
  quran: {},
  quranGoal: { unit: "pages", amount: 4 },
  habits: [],
  habitLogs: {},
  sleep: {},
  sleepGoal: 8,
  diary: [],
  diaryTheme: "midnight",
  diaryLock: { enabled: false, pin: "" },
  appLock: { enabled: false, pin: "" },
  tourDone: false,
  study: [],
  studyTheme: "deepwork",
  studyGoal: 120,
  timerLength: 25,
  events: [],
  drive: { email: "", lastBackup: 0, auto: true },
};

// a shallow spread would hand out the *same* nested objects every time,
// so one account's data could bleed into the next. Always deep-copy.
const freshState = () => JSON.parse(JSON.stringify(BLANK_STATE));

const TRASH_KEY = "ar_companion_trash";     // soft-deleted account, kept for a grace period
const SNAP_PREFIX = "ar_companion_snap_";   // automatic daily restore points
const TRASH_DAYS = 30;
const SNAP_KEEP = 10;

const memFallback = {};

async function rawGet(k) {
  try {
    if (typeof window !== "undefined" && window.storage) {
      const r = await window.storage.get(k, false);
      if (r && r.value) return r.value;
    }
  } catch { /* key has never been written */ }
  return memFallback[k] || null;
}
async function rawSet(k, v) {
  memFallback[k] = v;
  try { if (typeof window !== "undefined" && window.storage) await window.storage.set(k, v, false); } catch { /* memory only */ }
}
async function rawDel(k) {
  delete memFallback[k];
  try { if (typeof window !== "undefined" && window.storage) await window.storage.delete(k, false); } catch { /* nothing there */ }
}
async function rawList(prefix) {
  try {
    if (typeof window !== "undefined" && window.storage) {
      const r = await window.storage.list(prefix, false);
      if (r && r.keys) return r.keys;
    }
  } catch { /* listing unsupported */ }
  return Object.keys(memFallback).filter((k) => k.startsWith(prefix));
}

function lighten(state) { return state; }

const store = {
  async get() {
    const v = await rawGet(KEY);
    try { return v ? JSON.parse(v) : null; } catch { return null; }
  },
  async set(obj) { await rawSet(KEY, JSON.stringify(obj)); },
  async wipe() { await rawDel(KEY); },

  /* ---- soft delete: nothing is really gone until the grace period ends ---- */
  async trash(state) {
    await rawSet(TRASH_KEY, JSON.stringify({ deletedAt: Date.now(), state }));
  },
  async peekTrash() {
    const v = await rawGet(TRASH_KEY);
    if (!v) return null;
    try {
      const t = JSON.parse(v);
      const age = (Date.now() - t.deletedAt) / 86400000;
      if (age > TRASH_DAYS) { await rawDel(TRASH_KEY); return null; }
      return { ...t, daysLeft: Math.max(0, Math.ceil(TRASH_DAYS - age)) };
    } catch { return null; }
  },
  async emptyTrash() { await rawDel(TRASH_KEY); },

  /* ---- automatic restore points, one per day ---- */
  async snapshot(state) {
    if (!state?.account) return;
    const key = SNAP_PREFIX + today();
    try {
      await rawSet(key, JSON.stringify({ at: Date.now(), state: lighten(state) }));
    } catch { return; }               // over quota: skip rather than break saving
    const keys = (await rawList(SNAP_PREFIX)).sort();
    for (const old of keys.slice(0, Math.max(0, keys.length - SNAP_KEEP))) await rawDel(old);
  },
  async listSnapshots() {
    const keys = (await rawList(SNAP_PREFIX)).sort().reverse();
    const out = [];
    for (const k of keys) {
      const v = await rawGet(k);
      if (!v) continue;
      try {
        const snap = JSON.parse(v);
        const st = snap.state || {};
        out.push({
          key: k,
          date: k.slice(SNAP_PREFIX.length),
          at: snap.at,
          counts: {
            prayers: Object.keys(st.prayers || {}).length,
            diary: (st.diary || []).length,
            habits: (st.habits || []).length,
            focus: (st.study || []).length,
            events: (st.events || []).length,
          },
        });
      } catch { /* skip an unreadable snapshot */ }
    }
    return out;
  },
  async readSnapshot(k) {
    const v = await rawGet(k);
    if (!v) return null;
    try { return JSON.parse(v).state; } catch { return null; }
  },
};

/* ==================== GOOGLE DRIVE BACKUP (optional) ====================
 * The backup lands in the user's OWN Drive, in the hidden appDataFolder that
 * only this app can see. We never hold a copy, and no server is involved.
 * Everything here degrades quietly: if the plugin isn't installed, or the user
 * never signs in, the rest of the app carries on exactly as before.
 * ---------------------------------------------------------------------- */

const DRIVE_FILE = "outputlab-backup.json";
const DRIVE_API = "https://www.googleapis.com/drive/v3";
const DRIVE_UPLOAD = "https://www.googleapis.com/upload/drive/v3";

// main.jsx imports the plugin and parks it here. The plugin only registers
// itself with Capacitor when its JS module is imported — registering it in
// MainActivity.java alone is not enough, which is easy to miss.
const googleAuth = () => {
  if (typeof window === "undefined") return null;
  return window.__googleAuth || window.Capacitor?.Plugins?.GoogleAuth || null;
};

const isNative = () =>
  typeof window !== "undefined" && window.Capacitor?.isNativePlatform?.() === true;

const driveAvailable = () => !!googleAuth();

// A short, specific reason the button can't work — better than a dead button
function driveBlockedReason() {
  if (typeof window === "undefined") return "Not available here.";
  if (!window.Capacitor) return "Drive backup works in the installed Android app, not in a browser.";
  if (!isNative()) return "Drive backup works in the installed Android app, not in a browser.";
  if (!googleAuth()) return "The Google sign-in plugin didn't load. Rebuild the app and try again.";
  return "";
}

let driveToken = null;

async function driveSignIn() {
  const g = googleAuth();
  if (!g) throw new Error(driveBlockedReason() || "Google sign-in isn't available.");
  let user;
  try {
    user = await g.signIn();
  } catch (e) {
    const code = e?.code ?? e?.message ?? "";
    if (String(code).includes("10") || /DEVELOPER_ERROR/i.test(String(code)))
      throw new Error("Google rejected the app's signature. Make sure you installed the signed release build.");
    if (/12501|cancel/i.test(String(code))) throw new Error("Sign-in cancelled.");
    throw new Error(`Google sign-in failed: ${code || "unknown error"}`);
  }
  driveToken = user?.authentication?.accessToken || null;
  if (!driveToken) throw new Error("Google didn't return an access token.");
  return user?.email || "your Google account";
}

async function driveRefresh() {
  const g = googleAuth();
  if (!g) return null;
  try {
    const r = await g.refresh();
    driveToken = r?.accessToken || driveToken;
  } catch { /* the existing token may still be valid */ }
  return driveToken;
}

async function driveSignOut() {
  driveToken = null;
  try { await googleAuth()?.signOut(); } catch { /* already signed out */ }
}

async function driveFetch(url, opts = {}) {
  if (!driveToken) await driveRefresh();
  if (!driveToken) throw new Error("Sign in to Google Drive first.");
  const res = await fetch(url, {
    ...opts,
    headers: { Authorization: `Bearer ${driveToken}`, ...(opts.headers || {}) },
  });
  if (res.status === 401) {
    await driveRefresh();
    return fetch(url, {
      ...opts,
      headers: { Authorization: `Bearer ${driveToken}`, ...(opts.headers || {}) },
    });
  }
  return res;
}

async function driveFindFile() {
  const q = encodeURIComponent(`name='${DRIVE_FILE}'`);
  const res = await driveFetch(
    `${DRIVE_API}/files?spaces=appDataFolder&q=${q}&fields=files(id,modifiedTime,size)`);
  if (!res.ok) throw new Error(`Drive returned ${res.status}`);
  const data = await res.json();
  return data.files?.[0] || null;
}

async function driveUpload(state) {
  const body = JSON.stringify({ ...state, session: false }, null, 2);
  const existing = await driveFindFile();
  const meta = existing
    ? { name: DRIVE_FILE }
    : { name: DRIVE_FILE, parents: ["appDataFolder"] };

  const boundary = "outputlab" + Date.now();
  const payload =
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${JSON.stringify(meta)}\r\n` +
    `--${boundary}\r\nContent-Type: application/json\r\n\r\n` +
    `${body}\r\n--${boundary}--`;

  const url = existing
    ? `${DRIVE_UPLOAD}/files/${existing.id}?uploadType=multipart`
    : `${DRIVE_UPLOAD}/files?uploadType=multipart`;

  const res = await driveFetch(url, {
    method: existing ? "PATCH" : "POST",
    headers: { "Content-Type": `multipart/related; boundary=${boundary}` },
    body: payload,
  });
  if (!res.ok) throw new Error(`Upload failed (${res.status})`);
  return true;
}

async function driveDownload() {
  const f = await driveFindFile();
  if (!f) return null;
  const res = await driveFetch(`${DRIVE_API}/files/${f.id}?alt=media`);
  if (!res.ok) throw new Error(`Download failed (${res.status})`);
  return { data: await res.json(), modifiedTime: f.modifiedTime };
}

/* ============================ CONTEXT ============================= */

const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);

/* ---------------------- viewport awareness ----------------------- */

function useIsMobile(bp = 768) {
  const q = `(max-width:${bp}px)`;
  const [m, setM] = useState(() => (typeof window !== "undefined" && window.matchMedia ? window.matchMedia(q).matches : false));
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia(q);
    const h = (e) => setM(e.matches);
    setM(mq.matches);
    if (mq.addEventListener) { mq.addEventListener("change", h); return () => mq.removeEventListener("change", h); }
    mq.addListener(h); return () => mq.removeListener(h);
  }, [q]);
  return m;
}

/* ========================== UI PRIMITIVES ========================= */

const LEAF_LONG = "M16 5.4c2.7 3.1 3.6 6.7 2.5 10-.5 1.5-1.4 2.8-2.5 3.9-1.1-1.1-2-2.4-2.5-3.9-1.1-3.3-.2-6.9 2.5-10Z";
const LEAF_SHORT = "M16 8.8c2.2 2.5 2.9 5.4 2 8.1-.4 1.2-1.2 2.3-2 3.1-.8-.8-1.6-1.9-2-3.1-.9-2.7-.2-5.6 2-8.1Z";

function Mark({ size = 22 }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} fill="none" aria-hidden="true" focusable="false">
      <g fill="currentColor" opacity=".58">
        <path d={LEAF_LONG} transform="rotate(-38 16 21)" />
        <path d={LEAF_LONG} transform="rotate(38 16 21)" />
        <path d={LEAF_SHORT} transform="rotate(-70 16 21)" />
        <path d={LEAF_SHORT} transform="rotate(70 16 21)" />
      </g>
      <path d="M16 3.8 21.3 11.6h-3.2V27.2h-4.2V11.6h-3.2L16 3.8Z" fill="currentColor" />
    </svg>
  );
}

function Card({ children, className = "", pad = true, ...rest }) {
  return <div className={`card ${pad ? "card-pad" : ""} ${className}`} {...rest}>{children}</div>;
}

function SectionTitle({ icon: Icon, title, sub, right }) {
  return (
    <div className="sec-head">
      <div className="sec-head-l">
        {Icon && <span className="sec-ico"><Icon size={17} strokeWidth={2} /></span>}
        <div>
          <h3 className="sec-title">{title}</h3>
          {sub && <p className="sec-sub">{sub}</p>}
        </div>
      </div>
      {right && <div className="sec-head-r">{right}</div>}
    </div>
  );
}

function Btn({ children, variant = "ghost", size = "md", icon: Icon, ...rest }) {
  return (
    <button className={`btn btn-${variant} btn-${size}`} {...rest}>
      {Icon && <Icon size={size === "sm" ? 14 : 16} strokeWidth={2.2} />}
      {children}
    </button>
  );
}

function IconBtn({ icon: Icon, label, ...rest }) {
  return <button className="icon-btn" aria-label={label} title={label} {...rest}><Icon size={16} strokeWidth={2.1} /></button>;
}

function Field({ label, hint, children }) {
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </div>
  );
}

function Modal({ open, onClose, title, children, width = 560 }) {
  useEffect(() => {
    if (!open) return;
    const h = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="modal-wrap" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: width }}>
        <div className="modal-head">
          <h3>{title}</h3>
          <IconBtn icon={X} label="Close" onClick={onClose} />
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

function Stat({ label, value, unit, icon: Icon, tone }) {
  return (
    <div className="stat">
      {Icon && <span className="stat-ico" style={tone ? { color: tone } : undefined}><Icon size={15} strokeWidth={2.2} /></span>}
      <div className="stat-v"><span className="num">{value}</span>{unit && <em>{unit}</em>}</div>
      <div className="stat-l">{label}</div>
    </div>
  );
}

function Empty({ icon: Icon, title, body, action }) {
  return (
    <div className="empty">
      <span className="empty-ico"><Icon size={22} strokeWidth={1.7} /></span>
      <p className="empty-t">{title}</p>
      <p className="empty-b">{body}</p>
      {action}
    </div>
  );
}

function Chip({ active, color, children, ...rest }) {
  return (
    <button
      className={`chip ${active ? "chip-on" : ""}`}
      style={active && color ? { background: color, borderColor: color, color: "var(--onAccent)" } : undefined}
      {...rest}
    >{children}</button>
  );
}

function ThemeGrid({ themes, value, onChange, gradient }) {
  return (
    <div className="theme-grid">
      {themes.map((t) => (
        <button
          key={t.id}
          className={`theme-sw ${value === t.id ? "on" : ""}`}
          onClick={() => onChange(t.id)}
          title={t.name}
        >
          <span
            className="theme-chip"
            style={gradient
              ? { background: `linear-gradient(140deg, ${t.from}, ${t.to})`, boxShadow: `inset 0 0 0 1px ${t.line}` }
              : { background: t.surface, boxShadow: `inset 0 0 0 1px ${t.border}` }}
          >
            <i style={{ background: t.accent }} />
            {!gradient && <i style={{ background: t.accent2 }} />}
          </span>
          <span className="theme-name">{t.name}</span>
          {value === t.id && <span className="theme-tick"><Check size={11} strokeWidth={3} /></span>}
        </button>
      ))}
    </div>
  );
}

/* ---------------------------- charts ----------------------------- */

// Recharts shows tooltips on hover, and a finger never hovers — so on touch
// devices the same tooltips are triggered by a tap instead.
const IS_TOUCH = typeof window !== "undefined" &&
  ("ontouchstart" in window || (navigator.maxTouchPoints || 0) > 0);
const TIP_TRIGGER = IS_TOUCH ? "click" : "hover";

function useChartTheme() {
  const { theme } = useApp();
  return useMemo(() => ({
    grid: theme.dark ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.07)",
    axis: theme.muted,
    tip: { background: theme.surface2, border: `1px solid ${theme.border}`, borderRadius: 12, color: theme.text, fontSize: 12, padding: "8px 10px", boxShadow: "0 12px 32px rgba(0,0,0,.28)" },
  }), [theme]);
}

function Heatmap({ weeks = 16, colorOf, labelOf, onCell }) {
  const end = today();
  const start = addDays(weekStart(end), -(weeks - 1) * 7);
  const cells = Array.from({ length: weeks * 7 }, (_, i) => addDays(start, i));
  return (
    <div className="hm">
      {cells.map((d) => {
        const future = d > end;
        const c = future ? null : colorOf(d);
        return (
          <button key={d} className={`hm-c ${future ? "future" : ""}`} disabled={future || !onCell}
            title={future ? "" : labelOf(d)} style={c ? { background: c } : undefined}
            onClick={onCell ? () => onCell(d) : undefined} />
        );
      })}
    </div>
  );
}

function ChartFrame({ height = 210, children }) {
  const isMobile = useIsMobile();
  const h = isMobile ? Math.max(168, Math.round(height * 0.78)) : height;
  return <div className="chart" style={{ height: h }}><ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer></div>;
}

/* ============================== AUTH ============================== */

function AuthScreen({ account, onSignup, onLogin, justDeleted, onRestore, trash, onUndelete, onCloudAuth, onGuest }) {
  const { update, toast } = useApp();
  const [mode, setMode] = useState(account || cloudOn() ? "login" : "signup");
  const [f, setF] = useState({ name: "", email: account?.email || "", password: "", confirm: "" });
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [rf, setRf] = useState({ email: "", code: "", next: "", confirm: "" });
  const [rErr, setRErr] = useState("");
  const fileRef = useRef(null);
  const set = (k) => (e) => { setF((p) => ({ ...p, [k]: e.target.value })); setErr(""); setNote(""); };
  const setR = (k) => (e) => { setRf((p) => ({ ...p, [k]: e.target.value })); setRErr(""); };

  const submit = async () => {
    const email = f.email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setErr("That email address isn't valid.");
    if (f.password.length < 6) return setErr("Passwords need at least 6 characters.");

    /* ---------- cloud accounts ---------- */
    if (cloudOn()) {
      setBusy(true); setErr(""); setNote("");
      try {
        if (mode === "signup") {
          if (f.name.trim().length < 2) throw new Error("Enter a name with at least 2 characters.");
          if (f.password !== f.confirm) throw new Error("The two passwords don't match.");
          const r = await cloudSignUp(email, f.password, f.name.trim());
          if (r.needsConfirm) {
            setNote(`Almost there — check ${email} for a confirmation link, then sign in.`);
            setMode("login");
            return;
          }
          await onCloudAuth(r.session, f.name.trim());
        } else {
          const sess = await cloudSignIn(email, f.password);
          await onCloudAuth(sess, null);
        }
      } catch (e) {
        setErr(friendlyAuthError(e));
      } finally { setBusy(false); }
      return;
    }

    /* ---------- device-only fallback ---------- */
    if (mode === "signup") {
      if (f.name.trim().length < 2) return setErr("Enter a name with at least 2 characters.");
      if (f.password !== f.confirm) return setErr("The two passwords don't match.");
      setPending({ name: f.name.trim(), email, pass: scramble(f.password), created: today(), recovery: makeCode() });
    } else {
      if (!account) return setErr(trash
        ? "That account was deleted — use \u201cBring it all back\u201d above to recover it."
        : "There's no account on this device yet — create one first.");
      if (email !== account.email) return setErr("No account found for that email.");
      if (scramble(f.password) !== account.pass) return setErr("That password is incorrect.");
      onLogin();
    }
  };

  const sendReset = async () => {
    const email = f.email.trim().toLowerCase();
    if (!email) return setErr("Enter your email above first, then tap this again.");
    setBusy(true);
    try {
      await cloudResetEmail(email);
      setNote(`If an account exists for ${email}, a reset link is on its way.`);
      setErr("");
    } catch (e) { setErr(friendlyAuthError(e)); }
    finally { setBusy(false); }
  };

  const doLocalReset = () => {
    if (!account) return setRErr("There's no account on this device to reset.");
    if (rf.email.trim().toLowerCase() !== account.email) return setRErr("No account found for that email.");
    if (rf.code.trim().toUpperCase() !== (account.recovery || "")) return setRErr("That recovery code doesn't match.");
    if (rf.next.length < 6) return setRErr("New passwords need at least 6 characters.");
    if (rf.next !== rf.confirm) return setRErr("The two passwords don't match.");
    update((s) => ({ ...s, account: { ...s.account, pass: scramble(rf.next) } }));
    setResetOpen(false);
    setRf({ email: "", code: "", next: "", confirm: "" });
    setF((p) => ({ ...p, password: "" }));
    toast("Password reset. Sign in with the new one.");
  };

  return (
    <div className="auth">
      <div className="auth-art" aria-hidden="true">
        <div className="auth-rings"><span /><span /><span /></div>
        <div className="auth-brand">
          <div className="logo"><Mark size={23} /></div>
          <h1 className="auth-h1">Keep the quiet<br />things consistent.</h1>
          <p className="auth-p">Prayer, recitation, habits, sleep, reflection, focus, and everything on the calendar — held in one place.</p>
          <ul className="auth-list">
            <li><Sunrise size={14} /> Five prayers, four ways to record each</li>
            <li><ListChecks size={14} /> Habits with streaks and per-habit history</li>
            <li><PenLine size={14} /> A diary that locks, with fifteen moods of paper</li>
            <li><Hourglass size={14} /> A focus timer that keeps your weekly total</li>
          </ul>
        </div>
      </div>

      <div className="auth-form-wrap">
        <div className="auth-form">
          <div className="auth-tabs">
            <button className={mode === "login" ? "on" : ""} onClick={() => { setMode("login"); setErr(""); setNote(""); }}>Sign in</button>
            <button className={mode === "signup" ? "on" : ""} onClick={() => { setMode("signup"); setErr(""); setNote(""); }}>Create account</button>
          </div>

          {mode === "signup" && (
            <Field label="Name">
              <div className="input-wrap"><User size={15} className="input-ico" />
                <input className="input" value={f.name} onChange={set("name")} placeholder="What should I call you?" /></div>
            </Field>
          )}
          <Field label="Email">
            <div className="input-wrap"><Mail size={15} className="input-ico" />
              <input className="input" type="email" autoCapitalize="none" autoCorrect="off"
                value={f.email} onChange={set("email")} placeholder="you@example.com" /></div>
          </Field>
          <Field label="Password">
            <div className="input-wrap"><KeyRound size={15} className="input-ico" />
              <input className="input" type={show ? "text" : "password"} value={f.password} onChange={set("password")}
                onKeyDown={(e) => e.key === "Enter" && mode === "login" && submit()} placeholder="At least 6 characters" />
              <button className="input-eye" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"}>
                {show ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </Field>
          {mode === "signup" && (
            <Field label="Confirm password">
              <div className="input-wrap"><ShieldCheck size={15} className="input-ico" />
                <input className="input" type={show ? "text" : "password"} value={f.confirm} onChange={set("confirm")}
                  onKeyDown={(e) => e.key === "Enter" && submit()} placeholder="Type it once more" /></div>
            </Field>
          )}

          {err && <div className="alert"><AlertTriangle size={14} />{err}</div>}
          {note && <div className="notice notice-save"><ShieldCheck size={15} /><div><p style={{ margin: 0 }}>{note}</p></div></div>}

          {trash && !account && (
            <div className="notice notice-save">
              <ShieldCheck size={15} />
              <div>
                <b>Your deleted account is still recoverable.</b>
                <p>Kept on this phone for <b>{trash.daysLeft} more day{trash.daysLeft === 1 ? "" : "s"}</b>, then erased for good.</p>
                <div className="row-gap">
                  <Btn variant="primary" size="sm" icon={Undo2} onClick={onUndelete}>Bring it all back</Btn>
                  <button className="link" onClick={() => fileRef.current?.click()}>Or load a backup file</button>
                </div>
              </div>
            </div>
          )}
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={async (ev) => {
            const file = ev.target.files?.[0];
            ev.target.value = "";
            if (!file) return;
            try {
              const parsed = JSON.parse(await file.text());
              if (!parsed || typeof parsed !== "object" || !parsed.account)
                return setErr("That file doesn't look like an OutputLab backup.");
              onRestore?.(parsed);
            } catch { setErr("That file couldn't be read."); }
          }} />

          <Btn variant="primary" size="lg" onClick={submit} disabled={busy}>
            {busy ? "Just a moment…" : mode === "signup" ? "Create account" : "Sign in"}
          </Btn>

          <div className="guest-row">
            <span className="guest-line" />
            <span>or</span>
            <span className="guest-line" />
          </div>
          <Btn variant="soft" size="lg" icon={Eye} onClick={onGuest}>Look around first</Btn>
          <p className="auth-fine" style={{ marginTop: 8 }}>
            Try everything without an account. Anything you write stays on this phone and isn't backed up —
            you can create an account later and keep it.
          </p>

          {mode === "login" && (
            <p className="auth-fine">
              <button className="link" onClick={() => {
                if (cloudOn()) return sendReset();
                setRf({ email: account?.email || "", code: "", next: "", confirm: "" });
                setRErr(""); setResetOpen(true);
              }}>Forgot your password?</button>
              {" · "}
              No account yet? <button className="link" onClick={() => { setMode("signup"); setErr(""); }}>Create one</button>.
            </p>
          )}

          <p className="auth-fine">
            {cloudOn()
              ? `${APP_NAME} keeps your records with your account, so they're waiting for you on any phone you sign in on.`
              : `${APP_NAME} keeps everything in this app's storage on your device. Nothing is uploaded, so your recovery code is the only way back into a forgotten account.`}
          </p>
        </div>
      </div>

      {/* recovery code, device-only mode */}
      <Modal open={!!pending} onClose={() => pending && onSignup(pending)} title="Save your recovery code" width={460}>
        <p className="modal-note">
          There's no server behind {APP_NAME} in this mode, so no reset email can be sent. This code proves the
          account is yours if you forget the password. Write it down — it's shown once here.
        </p>
        <div className="code-box mono">{pending?.recovery}</div>
        <div className="modal-actions">
          <span className="spacer" />
          <Btn variant="primary" icon={Check} onClick={() => onSignup(pending)}>I've saved it — continue</Btn>
        </div>
      </Modal>

      {/* device-only password reset */}
      <Modal open={resetOpen} onClose={() => setResetOpen(false)} title="Reset your password" width={480}>
        <p className="modal-note">Enter the email on the account and the recovery code you saved when you signed up.</p>
        <Field label="Email"><input className="input" value={rf.email} onChange={setR("email")} /></Field>
        <Field label="Recovery code"><input className="input mono" value={rf.code} onChange={setR("code")} placeholder="XXXX-XXXX-XXXX" /></Field>
        <div className="two-col">
          <Field label="New password"><input className="input" type="password" value={rf.next} onChange={setR("next")} /></Field>
          <Field label="Confirm new"><input className="input" type="password" value={rf.confirm} onChange={setR("confirm")} /></Field>
        </div>
        {rErr && <div className="alert"><AlertTriangle size={14} />{rErr}</div>}
        <div className="modal-actions">
          <span className="spacer" />
          <Btn variant="soft" onClick={() => setResetOpen(false)}>Cancel</Btn>
          <Btn variant="primary" icon={KeyRound} onClick={doLocalReset}>Reset password</Btn>
        </div>
      </Modal>
    </div>
  );
}

function AppLockGate({ onUnlock }) {
  const { state, update } = useApp();
  const [pin, setPin] = useState("");
  const [err, setErr] = useState("");

  const attempt = (v) => {
    if (!pinMatches(state.appLock.pin, v)) { setErr("That code doesn't match."); setPin(""); return; }
    if (pinIsLegacy(state.appLock.pin, v))          // quietly upgrade an old plain-text code
      update((s) => ({ ...s, appLock: { ...s.appLock, pin: pinHash(v) } }));
    setPin("");
    onUnlock();
  };

  return (
    <div className="applock">
      <h2>{APP_NAME} is locked</h2>
      <p>Enter your four-digit code to carry on.</p>
      <input className="pin-input mono" type="password" inputMode="numeric" maxLength={4} autoFocus
        value={pin}
        onChange={(e) => {
          const v = e.target.value.replace(/\D/g, "");
          setPin(v); setErr("");
          if (v.length === 4) setTimeout(() => attempt(v), 120);
        }}
        onKeyDown={(e) => e.key === "Enter" && attempt(pin)} placeholder="••••" />
      {err && <div className="alert"><AlertTriangle size={14} />{err}</div>}
      <Btn variant="primary" icon={Unlock} onClick={() => attempt(pin)}>Unlock</Btn>
    </div>
  );
}

/* ============================ DASHBOARD =========================== */

function Dashboard({ go }) {
  const { state, theme } = useApp();
  const ct = useChartTheme();
  const t = today();

  const prayerScore = (date) => {
    const rec = state.prayers[date] || {};
    const s = PRAYERS.reduce((sum, p) => sum + (rec[p.id] ? PSTATE[rec[p.id]].score : 0), 0);
    return Math.round((s / 20) * 100);
  };
  const habitPct = (date) => {
    const live = habitsOnDay(state.habits.filter((h) => !h.archived), state.habitLogs, date);
    if (!live.length) return 0;
    const done = live.filter((h) => state.habitLogs[h.id]?.[date]).length;
    return Math.round((done / live.length) * 100);
  };
  const studyMins = (date) => state.study.filter((s) => s.date === date).reduce((a, b) => a + b.minutes, 0);
  const sleepH = (date) => sleepMins(state.sleep, date) / 60;

  const days = lastDays(7);
  const trend = days.map((d) => ({
    day: DOW[parseISO(d).getDay()].slice(0, 2),
    salah: prayerScore(d),
    habits: habitPct(d),
    focus: Math.round(studyMins(d)),
  }));

  const balance = [
    { area: "Salah", v: prayerScore(t) },
    { area: "Quran", v: clamp(Math.round((quranPagesDone(state.quran[t]) / ((state.quranGoal.amount || 1) * QURAN_IN_PAGES[state.quranGoal.unit])) * 100), 0, 100) },
    { area: "Habits", v: habitPct(t) },
    { area: "Focus", v: clamp(Math.round((studyMins(t) / (state.studyGoal || 60)) * 100), 0, 100) },
    { area: "Sleep", v: clamp(Math.round((sleepH(t) / (state.sleepGoal || 8)) * 100), 0, 100) },
    { area: "Diary", v: state.diary.some((e) => e.date === t) ? 100 : 0 },
  ];
  const overall = Math.round(avg(balance.map((b) => b.v)));

  const studyStreak = useMemo(() => {
    const set = new Set(state.study.map((s) => s.date));
    let n = 0, cur = set.has(t) ? t : addDays(t, -1);
    while (set.has(cur)) { n++; cur = addDays(cur, -1); }
    return n;
  }, [state.study, t]);

  const weekMins = state.study.filter((s) => dayDiff(t, s.date) < 7 && dayDiff(t, s.date) >= 0).reduce((a, b) => a + b.minutes, 0);

  return (
    <div className="stack">
      <Upcoming go={go} />

      <div className="dash-hero">
        <div className="dash-ring">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart innerRadius="66%" outerRadius="100%" data={[{ v: overall, fill: theme.accent }]} startAngle={90} endAngle={90 - (overall / 100) * 360}>
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar dataKey="v" cornerRadius={20} background={{ fill: theme.dark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.06)" }} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="dash-ring-c"><span className="num">{overall}</span><em>%</em><small>today</small></div>
        </div>
        <div className="dash-hero-txt">
          <p className="eyebrow">{fmtLong(t)}</p>
          <h2 className="dash-h2">Your day, at a glance</h2>
          <p className="dash-p">
            {overall >= 80 ? "A strong day so far. Keep it gentle and steady."
              : overall >= 40 ? "Halfway there. Pick the smallest next thing."
              : "Fresh page. One small action counts as a start."}
          </p>
          <div className="dash-quick">
            <button className="qbtn" onClick={() => go("salah")}><Sunrise size={15} /> Log a prayer</button>
            <button className="qbtn" onClick={() => go("habits")}><ListChecks size={15} /> Tick a habit</button>
            <button className="qbtn" onClick={() => go("focus")}><Timer size={15} /> Start focus</button>
            <button className="qbtn" onClick={() => go("diary")}><PenLine size={15} /> Write a reflection</button>
          </div>
        </div>
      </div>

      <div className="grid-4">
        <Card><Stat icon={Sunrise} label="Salah today" value={prayerScore(t)} unit="%" tone="#22C55E" /></Card>
        <Card><Stat icon={ListChecks} label="Habits today" value={habitPct(t)} unit="%" tone={theme.accent} /></Card>
        <Card><Stat icon={Hourglass} label="Focus this week" value={(weekMins / 60).toFixed(1)} unit="h" tone={theme.accent2} /></Card>
        <Card><Stat icon={Flame} label="Focus streak" value={studyStreak} unit={studyStreak === 1 ? "day" : "days"} tone="#F97316" /></Card>
      </div>

      <div className="grid-2">
        <Card>
          <SectionTitle icon={Activity} title="Balance across the week" sub="How today sits across every module" />
          <ChartFrame height={260}>
            <RadarChart data={balance} outerRadius="72%">
              <PolarGrid stroke={ct.grid} />
              <PolarAngleAxis dataKey="area" tick={{ fill: ct.axis, fontSize: 11 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar dataKey="v" stroke={theme.accent} fill={theme.accent} fillOpacity={0.28} strokeWidth={2} />
              <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} formatter={(v) => [`${v}%`, "Completed"]} />
            </RadarChart>
          </ChartFrame>
        </Card>
        <Card>
          <SectionTitle icon={TrendingUp} title="Last seven days" sub="Salah and habit completion, focus minutes" />
          <ChartFrame height={260}>
            <ComposedChart data={trend} margin={{ top: 6, right: 6, left: -18, bottom: 0 }}>
              <CartesianGrid stroke={ct.grid} vertical={false} />
              <XAxis dataKey="day" tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="l" tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="r" orientation="right" tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} />
              <Legend wrapperStyle={{ fontSize: 11, color: ct.axis }} />
              <Bar yAxisId="r" dataKey="focus" name="Focus (min)" fill={theme.accent2} radius={[5, 5, 0, 0]} barSize={16} opacity={0.55} />
              <Line yAxisId="l" dataKey="salah" name="Salah %" stroke="#22C55E" strokeWidth={2.4} dot={false} />
              <Line yAxisId="l" dataKey="habits" name="Habits %" stroke={theme.accent} strokeWidth={2.4} dot={false} strokeDasharray="5 4" />
            </ComposedChart>
          </ChartFrame>
        </Card>
      </div>
    </div>
  );
}

/* ====================== MODULE 1 · SALAH & QURAN =================== */

// A day keeps the streak only if all five were offered in jamaat or solo.
// Any qaza or missed prayer ends it.
function salahDayKept(rec) {
  if (!rec) return false;
  return PRAYERS.every((p) => rec[p.id] === "jamaat" || rec[p.id] === "solo");
}

function prayerScoreOf(rec) {
  return PRAYERS.reduce((s, p) => s + (rec?.[p.id] ? PSTATE[rec[p.id]].score : 0), 0);
}

function SalahModule() {
  const { state, update, theme, toast } = useApp();
  const [date, setDate] = useState(today());
  const [view, setView] = useState("track");
  const ct = useChartTheme();

  const rec = state.prayers[date] || {};
  const setPrayer = (pid, val) =>
    update((s) => {
      const cur = { ...(s.prayers[date] || {}) };
      if (cur[pid] === val) delete cur[pid]; else cur[pid] = val;
      const next = { ...s.prayers };
      if (Object.keys(cur).length) next[date] = cur; else delete next[date];
      return { ...s, prayers: next };
    });

  const scorePct = Math.round((prayerScoreOf(rec) / 20) * 100);
  const logged = PRAYERS.filter((p) => rec[p.id]).length;

  const days = lastDays(14);
  const daily = days.map((d) => {
    const r = state.prayers[d] || {};
    const counts = { jamaat: 0, solo: 0, qaza: 0, missed: 0 };
    PRAYERS.forEach((p) => { if (r[p.id]) counts[r[p.id]]++; });
    return { d, label: fmtShort(d), ...counts, score: Math.round((prayerScoreOf(r) / 20) * 100) };
  });

  const streak = useMemo(() => {
    let n = 0, cur = today();
    // today only counts once it's complete, so a day in progress doesn't end the run
    if (!salahDayKept(state.prayers[cur])) cur = addDays(cur, -1);
    while (salahDayKept(state.prayers[cur])) { n++; cur = addDays(cur, -1); }
    return n;
  }, [state.prayers]);

  if (view === "history") return <SalahHistory onBack={() => setView("track")} />;
  if (view === "quran") return <QuranHistory onBack={() => setView("track")} />;

  return (
    <div className="stack">
      <Card>
        <SectionTitle
          icon={Sunrise} title="Salah tracker" sub="Tap how each prayer was offered. Tap again to clear it."
          right={
            <div className="row-gap">
              <span className="pill pill-mono"><Flame size={13} /> {streak} day streak</span>
              <Btn variant="soft" size="sm" icon={History} onClick={() => setView("history")}>View all history</Btn>
            </div>
          }
        />

        <div className="datebar">
          <IconBtn icon={ChevronLeft} label="Previous day" onClick={() => setDate((d) => addDays(d, -1))} />
          <div className="datebar-c">
            <span className="datebar-d">{fmtLong(date)}</span>
            {date !== today() && <button className="link" onClick={() => setDate(today())}>Back to today</button>}
          </div>
          <IconBtn icon={ChevronRight} label="Next day" onClick={() => setDate((d) => (d < today() ? addDays(d, 1) : d))} />
        </div>

        <div className="prayer-list">
          {PRAYERS.map(({ id, name, Icon }) => {
            const cur = rec[id];
            return (
              <div className="prayer-row" key={id}>
                <div className="prayer-name">
                  <span className="prayer-ico" style={cur ? { color: PSTATE[cur].color, borderColor: PSTATE[cur].color } : undefined}>
                    <Icon size={16} strokeWidth={2} />
                  </span>
                  <span>{name}</span>
                </div>
                <div className="seg">
                  {PRAYER_STATES.map((s) => (
                    <button
                      key={s.id}
                      className={`seg-btn ${cur === s.id ? "on" : ""}`}
                      style={cur === s.id ? { background: s.color, borderColor: s.color, color: "var(--onAccent)" } : undefined}
                      onClick={() => setPrayer(id, s.id)}
                    >{s.label}</button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="prayer-summary">
          <div className="bar-track"><div className="bar-fill" style={{ width: `${scorePct}%`, background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})` }} /></div>
          <span className="mono">{logged}/5 recorded · {scorePct}% quality</span>
        </div>
      </Card>

      <div className="grid-2">
        <Card>
          <SectionTitle icon={BarChart3} title="How prayers were offered" sub="Last 14 days, five prayers per day" />
          <ChartFrame height={230}>
            <BarChart data={daily} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
              <CartesianGrid stroke={ct.grid} vertical={false} />
              <XAxis dataKey="label" tick={{ fill: ct.axis, fontSize: 10 }} axisLine={false} tickLine={false} interval={1} />
              <YAxis domain={[0, 5]} tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              {PRAYER_STATES.map((s, i) => (
                <Bar key={s.id} dataKey={s.id} name={s.label} stackId="p" fill={s.color}
                  radius={0} barSize={14} />
              ))}
            </BarChart>
          </ChartFrame>
        </Card>
        <Card>
          <SectionTitle icon={TrendingUp} title="Daily quality" sub="Jamaat counts fullest, qaza counts partly" />
          <ChartFrame height={230}>
            <AreaChart data={daily} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
              <defs>
                <linearGradient id="salahGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={theme.accent} stopOpacity={0.55} />
                  <stop offset="100%" stopColor={theme.accent} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={ct.grid} vertical={false} />
              <XAxis dataKey="label" tick={{ fill: ct.axis, fontSize: 10 }} axisLine={false} tickLine={false} interval={1} />
              <YAxis domain={[0, 100]} tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} formatter={(v) => [`${v}%`, "Quality"]} />
              <Area dataKey="score" stroke={theme.accent} strokeWidth={2.4} fill="url(#salahGrad)" />
            </AreaChart>
          </ChartFrame>
        </Card>
      </div>

      <QuranTracker date={date} onHistory={() => setView("quran")} />
    </div>
  );
}

function SalahHistory({ onBack }) {
  const { state, theme } = useApp();
  const ct = useChartTheme();
  const [range, setRange] = useState(30);

  const dates = Object.keys(state.prayers).sort((a, b) => b.localeCompare(a));
  const shown = dates.slice(0, range);

  const weeks = useMemo(() => {
    const map = {};
    dates.forEach((d) => {
      const ws = weekStart(d);
      if (!map[ws]) map[ws] = { ws, days: 0, jamaat: 0, solo: 0, qaza: 0, missed: 0, score: 0 };
      const r = state.prayers[d];
      map[ws].days++;
      PRAYERS.forEach((p) => { if (r[p.id]) map[ws][r[p.id]]++; });
      map[ws].score += prayerScoreOf(r);
    });
    return Object.values(map)
      .sort((a, b) => a.ws.localeCompare(b.ws))
      .slice(-12)
      .map((w, i, arr) => ({
        ...w,
        label: `W${i + 1}`,
        range: `${fmtShort(w.ws)} – ${fmtShort(addDays(w.ws, 6))}`,
        pct: Math.round((w.score / (w.days * 20)) * 100),
        perDay: +(w.score / w.days / 4).toFixed(2),
      }));
  }, [state.prayers, dates.length]);

  const totals = PRAYER_STATES.map((s) => ({
    name: s.label, color: s.color,
    value: dates.reduce((n, d) => n + PRAYERS.filter((p) => state.prayers[d][p.id] === s.id).length, 0),
  })).filter((x) => x.value > 0);

  return (
    <div className="stack">
      <div className="row-gap">
        <Btn variant="soft" size="sm" icon={ArrowLeft} onClick={onBack}>Back to tracker</Btn>
      </div>

      <Card>
        <SectionTitle icon={History} title="Full prayer history" sub={`${dates.length} day${dates.length === 1 ? "" : "s"} recorded`}
          right={
            <div className="seg seg-sm">
              {[7, 30, 90, 9999].map((r) => (
                <button key={r} className={`seg-btn ${range === r ? "on" : ""}`}
                  style={range === r ? { background: theme.accent, borderColor: theme.accent, color: "var(--onAccent)" } : undefined}
                  onClick={() => setRange(r)}>{r === 9999 ? "All" : `${r}d`}</button>
              ))}
            </div>
          } />
        {!shown.length ? (
          <Empty icon={Sunrise} title="Nothing recorded yet" body="Record a prayer on the tracker and it will show up here." />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  {PRAYERS.map((p) => <th key={p.id}>{p.name}</th>)}
                  <th>Quality</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((d) => {
                  const r = state.prayers[d];
                  const pct = Math.round((prayerScoreOf(r) / 20) * 100);
                  return (
                    <tr key={d}>
                      <td className="mono nowrap">{fmtShort(d)} <span className="dim">{DOW[parseISO(d).getDay()]}</span></td>
                      {PRAYERS.map((p) => (
                        <td key={p.id}>
                          {r[p.id]
                            ? <span className="tag" style={{ background: `${PSTATE[r[p.id]].color}22`, color: PSTATE[r[p.id]].color }}>{PSTATE[r[p.id]].label}</span>
                            : <span className="dim">—</span>}
                        </td>
                      ))}
                      <td>
                        <div className="mini-bar"><i style={{ width: `${pct}%`, background: pct >= 75 ? "#22C55E" : pct >= 40 ? "#F59E0B" : "#EF4444" }} /></div>
                        <span className="mono dim">{pct}%</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <div className="grid-2">
        <Card>
          <SectionTitle icon={BarChart3} title="Weekly progress" sub="Week 1 is the earliest week on record" />
          <ChartFrame height={250}>
            <ComposedChart data={weeks} margin={{ top: 6, right: 6, left: -20, bottom: 0 }}>
              <CartesianGrid stroke={ct.grid} vertical={false} />
              <XAxis dataKey="label" tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip}
                labelFormatter={(l, p) => (p?.[0]?.payload ? `${l} · ${p[0].payload.range}` : l)}
                formatter={(v, n) => [n === "Quality" ? `${v}%` : v, n]} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="jamaat" name="Jamaat" fill={PSTATE.jamaat.color} radius={[4, 4, 0, 0]} barSize={18} />
              <Line dataKey="pct" name="Quality" stroke={theme.accent2} strokeWidth={2.6} dot={{ r: 3 }} />
            </ComposedChart>
          </ChartFrame>
        </Card>
        <Card>
          <SectionTitle icon={Activity} title="All-time split" sub="Every prayer you've recorded" />
          {!totals.length ? <Empty icon={Activity} title="No split yet" body="Record a few prayers to see the breakdown." /> : (
            <ChartFrame height={250}>
              <PieChart>
                <Pie data={totals} dataKey="value" nameKey="name" innerRadius="52%" outerRadius="80%" paddingAngle={3} stroke="none">
                  {totals.map((t) => <Cell key={t.name} fill={t.color} />)}
                </Pie>
                <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ChartFrame>
          )}
        </Card>
      </div>
    </div>
  );
}

// The Quran is 604 pages / 30 juz / 540 ruku, so these convert cleanly.
// Without this, counting in ruku left a pages-based goal sitting at 0%.
const QURAN_IN_PAGES = { pages: 1, juz: 604 / 30, ruku: 604 / 540 };
const quranPagesDone = (rec) =>
  (rec?.pages || 0) * QURAN_IN_PAGES.pages +
  (rec?.juz || 0) * QURAN_IN_PAGES.juz +
  (rec?.ruku || 0) * QURAN_IN_PAGES.ruku;

const QURAN_UNITS = [
  { id: "pages", label: "Pages", step: 1 },
  { id: "ruku", label: "Ruku", step: 1 },
  { id: "juz", label: "Juz", step: 0.25 },
];

function QuranTracker({ date, onHistory }) {
  const { state, update, theme } = useApp();
  const ct = useChartTheme();
  const rec = state.quran[date] || { pages: 0, ruku: 0, juz: 0 };

  const bump = (u, delta) =>
    update((s) => {
      const cur = { pages: 0, ruku: 0, juz: 0, ...(s.quran[date] || {}) };
      cur[u] = Math.max(0, +(cur[u] + delta).toFixed(2));
      const q = { ...s.quran };
      if (cur.pages || cur.ruku || cur.juz) q[date] = cur; else delete q[date];
      return { ...s, quran: q };
    });

  const setGoal = (patch) => update((s) => ({ ...s, quranGoal: { ...s.quranGoal, ...patch } }));

  const days = lastDays(14);
  const data = days.map((d) => ({
    label: fmtShort(d),
    pages: state.quran[d]?.pages || 0,
    ruku: state.quran[d]?.ruku || 0,
    juz: state.quran[d]?.juz || 0,
  }));
  // goal expressed in pages, so pages, ruku and juz all move the ring
  const goalPages = (state.quranGoal.amount || 1) * QURAN_IN_PAGES[state.quranGoal.unit];
  const goalPct = clamp(Math.round((quranPagesDone(rec) / goalPages) * 100), 0, 100);
  const total = Object.values(state.quran).reduce((a, b) => ({
    pages: a.pages + (b.pages || 0), ruku: a.ruku + (b.ruku || 0), juz: +(a.juz + (b.juz || 0)).toFixed(2),
  }), { pages: 0, ruku: 0, juz: 0 });

  return (
    <>
      <Card>
        <SectionTitle icon={BookOpen} title="Quran recitation" sub={`Recorded for ${fmtShort(date)} — count in ruku, pages, or juz.`}
          right={
            <div className="row-gap">
              <span className="pill">Daily goal</span>
              <input className="input input-xs mono" type="number" min="0" step="0.25" value={state.quranGoal.amount}
                onChange={(e) => setGoal({ amount: Math.max(0, +e.target.value) })} />
              <select className="input input-xs" value={state.quranGoal.unit} onChange={(e) => setGoal({ unit: e.target.value })}>
                {QURAN_UNITS.map((u) => <option key={u.id} value={u.id}>{u.label}</option>)}
              </select>
              <Btn variant="soft" size="sm" icon={History} onClick={onHistory}>View all history</Btn>
            </div>
          } />

        <div className="quran-grid">
          {QURAN_UNITS.map((u) => (
            <div className="counter" key={u.id}>
              <div className="counter-l">{u.label}</div>
              <div className="counter-row">
                <IconBtn icon={Minus} label={`Remove ${u.label}`} onClick={() => bump(u.id, -u.step)} />
                <input className="counter-v mono" type="number" min="0" step={u.step} value={rec[u.id] || 0}
                  onChange={(e) => update((s) => {
                    const cur = { pages: 0, ruku: 0, juz: 0, ...(s.quran[date] || {}) };
                    cur[u.id] = Math.max(0, +e.target.value || 0);
                    return { ...s, quran: { ...s.quran, [date]: cur } };
                  })} />
                <IconBtn icon={Plus} label={`Add ${u.label}`} onClick={() => bump(u.id, u.step)} />
              </div>
            </div>
          ))}
          <div className="counter counter-goal">
            <div className="counter-l">Goal today</div>
            <div className="ring-sm">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart innerRadius="64%" outerRadius="100%" data={[{ v: goalPct, fill: theme.accent2 }]} startAngle={90} endAngle={90 - (goalPct / 100) * 360}>
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar dataKey="v" cornerRadius={14} background={{ fill: theme.dark ? "rgba(255,255,255,.06)" : "rgba(0,0,0,.06)" }} />
                </RadialBarChart>
              </ResponsiveContainer>
              <span className="ring-sm-c mono">{goalPct}%</span>
            </div>
          </div>
        </div>

        <div className="totals-row mono">
          <span>All time: {total.pages} pages</span><i />
          <span>{total.ruku} ruku</span><i />
          <span>{total.juz} juz</span>
        </div>
      </Card>

      <Card>
        <SectionTitle icon={TrendingUp} title="Recitation progress" sub="Last 14 days — pages and ruku on the left, juz on the right" />
        <ChartFrame height={230}>
          <LineChart data={data} margin={{ top: 6, right: 2, left: -22, bottom: 0 }}>
            <CartesianGrid stroke={ct.grid} vertical={false} />
            <XAxis dataKey="label" tick={{ fill: ct.axis, fontSize: 10 }} axisLine={false} tickLine={false} interval={1} />
            <YAxis yAxisId="l" tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="r" orientation="right" width={34} tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line yAxisId="l" type="monotone" dataKey="pages" name="Pages" stroke={QURAN_COLORS.pages} strokeWidth={2.6} dot={{ r: 2.5 }} activeDot={{ r: 5 }} />
            <Line yAxisId="l" type="monotone" dataKey="ruku" name="Ruku" stroke={QURAN_COLORS.ruku} strokeWidth={2.6} dot={{ r: 2.5 }} activeDot={{ r: 5 }} />
            <Line yAxisId="r" type="monotone" dataKey="juz" name="Juz" stroke={QURAN_COLORS.juz} strokeWidth={2.6} dot={{ r: 2.5 }} activeDot={{ r: 5 }} />
          </LineChart>
        </ChartFrame>
      </Card>
    </>
  );
}

function QuranHistory({ onBack }) {
  const { state, theme } = useApp();
  const ct = useChartTheme();
  const dates = Object.keys(state.quran).filter((d) => {
    const r = state.quran[d]; return r && (r.pages || r.ruku || r.juz);
  }).sort((a, b) => b.localeCompare(a));

  const weeks = useMemo(() => {
    const map = {};
    [...dates].sort().forEach((d) => {
      const ws = weekStart(d);
      map[ws] = map[ws] || { ws, pages: 0, ruku: 0, juz: 0, days: 0 };
      const r = state.quran[d];
      map[ws].pages += r.pages || 0;
      map[ws].ruku += r.ruku || 0;
      map[ws].juz = +(map[ws].juz + (r.juz || 0)).toFixed(2);
      map[ws].days++;
    });
    return Object.values(map).sort((a, b) => a.ws.localeCompare(b.ws)).slice(-12)
      .map((w, i) => ({ ...w, label: `W${i + 1}`, range: `${fmtShort(w.ws)} – ${fmtShort(addDays(w.ws, 6))}` }));
  }, [state.quran, dates.length]);

  const total = dates.reduce((a, d) => {
    const r = state.quran[d];
    return { pages: a.pages + (r.pages || 0), ruku: a.ruku + (r.ruku || 0), juz: +(a.juz + (r.juz || 0)).toFixed(2) };
  }, { pages: 0, ruku: 0, juz: 0 });

  return (
    <div className="stack">
      <Btn variant="soft" size="sm" icon={ArrowLeft} onClick={onBack}>Back to tracker</Btn>

      <div className="grid-4">
        <Card><Stat icon={BookOpen} label="Total pages" value={total.pages} tone={QURAN_COLORS.pages} /></Card>
        <Card><Stat icon={BookOpen} label="Total ruku" value={total.ruku} tone={QURAN_COLORS.ruku} /></Card>
        <Card><Stat icon={BookOpen} label="Total juz" value={total.juz} tone={QURAN_COLORS.juz} /></Card>
        <Card><Stat icon={CalendarDays} label="Days recited" value={dates.length} tone={theme.accent} /></Card>
      </div>

      <Card>
        <SectionTitle icon={LayoutGrid} title="Last 16 weeks" sub="Each square is a day. Colour deepens with how much you read." />
        <Heatmap weeks={16}
          colorOf={(d) => {
            const r = state.quran[d];
            if (!r) return null;
            const unit = state.quranGoal.unit, goal = state.quranGoal.amount || 1;
            const v = r[unit] || 0;
            if (!v) return null;
            const p = clamp(v / goal, 0.18, 1);
            return `${QURAN_COLORS.pages}${Math.round(45 + p * 210).toString(16).padStart(2, "0")}`;
          }}
          labelOf={(d) => {
            const r = state.quran[d];
            return r ? `${fmtShort(d)} — ${r.pages || 0}p · ${r.ruku || 0}r · ${r.juz || 0}j` : `${fmtShort(d)} — nothing recorded`;
          }} />
      </Card>

      <Card>
        <SectionTitle icon={TrendingUp} title="Weekly progress" sub="Week 1 is the earliest week on record" />
        <ChartFrame height={250}>
          <LineChart data={weeks} margin={{ top: 6, right: 2, left: -20, bottom: 0 }}>
            <CartesianGrid stroke={ct.grid} vertical={false} />
            <XAxis dataKey="label" tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="l" tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="r" orientation="right" width={34} tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} labelFormatter={(l, pl) => (pl?.[0]?.payload ? `${l} · ${pl[0].payload.range}` : l)} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line yAxisId="l" type="monotone" dataKey="pages" name="Pages" stroke={QURAN_COLORS.pages} strokeWidth={2.6} dot={{ r: 3 }} />
            <Line yAxisId="l" type="monotone" dataKey="ruku" name="Ruku" stroke={QURAN_COLORS.ruku} strokeWidth={2.6} dot={{ r: 3 }} />
            <Line yAxisId="r" type="monotone" dataKey="juz" name="Juz" stroke={QURAN_COLORS.juz} strokeWidth={2.6} dot={{ r: 3 }} />
          </LineChart>
        </ChartFrame>
      </Card>

      <Card>
        <SectionTitle icon={History} title="Every day recorded" sub={`${dates.length} day${dates.length === 1 ? "" : "s"} with recitation`} />
        {!dates.length ? (
          <Empty icon={BookOpen} title="Nothing recorded yet" body="Count a few pages on the tracker and they'll be listed here." />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Date</th><th>Pages</th><th>Ruku</th><th>Juz</th><th>Against goal</th></tr></thead>
              <tbody>
                {dates.map((d) => {
                  const r = state.quran[d];
                  const pct = clamp(Math.round(((r[state.quranGoal.unit] || 0) / (state.quranGoal.amount || 1)) * 100), 0, 100);
                  return (
                    <tr key={d}>
                      <td className="mono nowrap">{fmtShort(d)} <span className="dim">{DOW[parseISO(d).getDay()]}</span></td>
                      <td className="mono">{r.pages || 0}</td>
                      <td className="mono">{r.ruku || 0}</td>
                      <td className="mono">{r.juz || 0}</td>
                      <td>
                        <div className="mini-bar"><i style={{ width: `${pct}%`, background: pct >= 100 ? PSTATE.jamaat.color : QURAN_COLORS.pages }} /></div>
                        <span className="mono dim">{pct}%</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

/* ====================== MODULE 2 · HABITS & SLEEP ================== */

// A habit belongs to a day if it existed by then, or if it was ticked on that
// day. Without the second half, back-filling an older date changes nothing —
// the habit "didn't exist yet", so the charts ignored the tick.
const habitsOnDay = (habits, habitLogs, d) =>
  habits.filter((h) => h.created <= d || habitLogs?.[h.id]?.[d]);

function streakFor(logs, from = today()) {
  let n = 0, cur = logs?.[from] ? from : addDays(from, -1);
  while (logs?.[cur]) { n++; cur = addDays(cur, -1); }
  return n;
}
function bestStreak(logs) {
  const days = Object.keys(logs || {}).filter((d) => logs[d]).sort();
  let best = 0, run = 0, prev = null;
  days.forEach((d) => { run = prev && dayDiff(d, prev) === 1 ? run + 1 : 1; prev = d; best = Math.max(best, run); });
  return best;
}

function HabitsModule() {
  const { state, update, theme, toast } = useApp();
  const ct = useChartTheme();
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState(null);
  const [draft, setDraft] = useState({ name: "", icon: "target", color: HABIT_COLORS[0], note: "" });
  const t = today();

  const live = state.habits.filter((h) => !h.archived);
  const toggle = (id, date = t) =>
    update((s) => {
      const logs = { ...(s.habitLogs[id] || {}) };
      if (logs[date]) delete logs[date]; else logs[date] = true;
      return { ...s, habitLogs: { ...s.habitLogs, [id]: logs } };
    });

  const addHabit = () => {
    if (draft.name.trim().length < 2) return toast("Give the habit a name first.");
    update((s) => ({ ...s, habits: [...s.habits, { id: uid(), ...draft, name: draft.name.trim(), created: t, archived: false }] }));
    setDraft({ name: "", icon: "target", color: HABIT_COLORS[state.habits.length % HABIT_COLORS.length], note: "" });
    setOpen(false);
    toast("Habit added.");
  };

  const removeHabit = (id) =>
    update((s) => {
      const logs = { ...s.habitLogs }; delete logs[id];
      return { ...s, habits: s.habits.filter((h) => h.id !== id), habitLogs: logs };
    });

  const doneToday = live.filter((h) => state.habitLogs[h.id]?.[t]).length;
  const pctToday = live.length ? Math.round((doneToday / live.length) * 100) : 0;

  const trend = lastDays(21).map((d) => {
    const pool = habitsOnDay(live, state.habitLogs, d);
    const done = pool.filter((h) => state.habitLogs[h.id]?.[d]).length;
    return { label: fmtShort(d), pct: pool.length ? Math.round((done / pool.length) * 100) : 0, done };
  });

  const perHabit = live.map((h) => ({
    name: h.name.length > 14 ? h.name.slice(0, 13) + "…" : h.name,
    color: h.color,
    days: lastDays(30).filter((d) => state.habitLogs[h.id]?.[d]).length,
  }));

  if (detail) {
    const h = state.habits.find((x) => x.id === detail);
    if (h) return <HabitDetail habit={h} onBack={() => setDetail(null)} onToggle={toggle}
      onRename={(id, name) => update((s) => ({ ...s, habits: s.habits.map((x) => (x.id === id ? { ...x, name } : x)) }))}
      onDelete={(id) => { removeHabit(id); setDetail(null); toast("Habit removed."); }} />;
  }

  return (
    <div className="stack">
      <Card>
        <SectionTitle icon={ListChecks} title="Habit tracker" sub={`${doneToday} of ${live.length || 0} done today`}
          right={<Btn variant="primary" size="sm" icon={Plus} onClick={() => setOpen(true)}>New habit</Btn>} />

        {!live.length ? (
          <Empty icon={Target} title="No habits yet" body="Add the first one — something small enough to do on a bad day."
            action={<Btn variant="primary" size="sm" icon={Plus} onClick={() => setOpen(true)}>New habit</Btn>} />
        ) : (
          <>
            <div className="prayer-summary" style={{ marginTop: 0, marginBottom: 14 }}>
              <div className="bar-track"><div className="bar-fill" style={{ width: `${pctToday}%`, background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})` }} /></div>
              <span className="mono">{pctToday}% today</span>
            </div>
            <div className="habit-grid">
              {live.map((h) => {
                const logs = state.habitLogs[h.id] || {};
                const done = !!logs[t];
                const st = streakFor(logs);
                const Icon = HABIT_ICONS[h.icon] || Target;
                return (
                  <div key={h.id} className={`habit-card ${done ? "done" : ""}`} style={done ? { borderColor: h.color } : undefined}>
                    <button className="habit-main" onClick={() => setDetail(h.id)}>
                      <span className="habit-ico" style={{ background: `${h.color}1F`, color: h.color }}><Icon size={17} strokeWidth={2} /></span>
                      <span className="habit-txt">
                        <span className="habit-name">{h.name}</span>
                        <span className="habit-meta mono"><Flame size={11} /> {st} day{st === 1 ? "" : "s"} · {lastDays(7).filter((d) => logs[d]).length}/7 this week</span>
                      </span>
                    </button>
                    <button className={`habit-check ${done ? "on" : ""}`} style={done ? { background: h.color, borderColor: h.color } : undefined}
                      onClick={() => toggle(h.id)} aria-label={done ? `Undo ${h.name}` : `Mark ${h.name} done`}>
                      {done ? <Check size={16} strokeWidth={3} color="#07090C" /> : <Circle size={16} strokeWidth={2} />}
                    </button>
                    <div className="habit-week">
                      {lastDays(7).map((d) => (
                        <button key={d} className={`dot ${logs[d] ? "on" : ""}`} title={`${fmtShort(d)} — ${logs[d] ? "done" : "not done"}`}
                          style={logs[d] ? { background: h.color, borderColor: h.color } : undefined} onClick={() => toggle(h.id, d)} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </Card>

      <div className="grid-2">
        <Card>
          <SectionTitle icon={TrendingUp} title="Completion trend" sub="Share of habits ticked, last 21 days" />
          <ChartFrame height={230}>
            <AreaChart data={trend} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
              <defs>
                <linearGradient id="habGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={theme.accent2} stopOpacity={0.5} />
                  <stop offset="100%" stopColor={theme.accent2} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={ct.grid} vertical={false} />
              <XAxis dataKey="label" tick={{ fill: ct.axis, fontSize: 10 }} axisLine={false} tickLine={false} interval={2} />
              <YAxis domain={[0, 100]} tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} formatter={(v) => [`${v}%`, "Completed"]} />
              <Area dataKey="pct" stroke={theme.accent2} strokeWidth={2.4} fill="url(#habGrad)" type="monotone" />
            </AreaChart>
          </ChartFrame>
        </Card>
        <Card>
          <SectionTitle icon={BarChart3} title="Days kept" sub="Per habit, last 30 days" />
          {!perHabit.length ? <Empty icon={BarChart3} title="Nothing to compare yet" body="Add a habit and tick it for a few days." /> : (
            <ChartFrame height={Math.max(230, perHabit.length * 42 + 40)}>
              <BarChart data={perHabit} layout="vertical" margin={{ top: 6, right: 12, left: 8, bottom: 0 }}>
                <CartesianGrid stroke={ct.grid} horizontal={false} />
                <XAxis type="number" domain={[0, 30]} tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={104} interval={0} tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} formatter={(v) => [`${v} days`, "Kept"]} cursor={{ fill: ct.grid }} />
                <Bar dataKey="days" radius={[0, 6, 6, 0]} barSize={16}>
                  {perHabit.map((p, i) => <Cell key={i} fill={p.color} />)}
                </Bar>
              </BarChart>
            </ChartFrame>
          )}
        </Card>
      </div>

      <Card>
        <SectionTitle icon={LayoutGrid} title="Last 16 weeks" sub="Each square is a day. Colour deepens as more habits are kept." />
        <Heatmap weeks={16}
          colorOf={(d) => {
            const pool = habitsOnDay(live, state.habitLogs, d);
            if (!pool.length) return null;
            const done = pool.filter((h) => state.habitLogs[h.id]?.[d]).length;
            if (!done) return null;
            const p = done / pool.length;
            return `${theme.accent}${Math.round(50 + p * 205).toString(16).padStart(2, "0")}`;
          }}
          labelOf={(d) => {
            const pool = habitsOnDay(live, state.habitLogs, d);
            const done = pool.filter((h) => state.habitLogs[h.id]?.[d]).length;
            return `${fmtShort(d)} — ${done}/${pool.length} kept`;
          }} />
      </Card>

      <SleepTracker />

      <Modal open={open} onClose={() => setOpen(false)} title="New habit">
        <Field label="Name"><input className="input" value={draft.name} autoFocus
          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          onKeyDown={(e) => e.key === "Enter" && addHabit()} placeholder="Read ten pages" /></Field>
        <Field label="Note" hint="Optional — why this one matters">
          <input className="input" value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} placeholder="Right after Fajr" />
        </Field>
        <Field label="Icon">
          <div className="pick-row">
            {Object.entries(HABIT_ICONS).map(([k, Ico]) => (
              <button key={k} className={`pick ${draft.icon === k ? "on" : ""}`} onClick={() => setDraft({ ...draft, icon: k })}
                style={draft.icon === k ? { borderColor: draft.color, color: draft.color } : undefined}><Ico size={16} /></button>
            ))}
          </div>
        </Field>
        <Field label="Colour">
          <div className="pick-row">
            {HABIT_COLORS.map((c) => (
              <button key={c} className={`swatch ${draft.color === c ? "on" : ""}`} style={{ background: c }} onClick={() => setDraft({ ...draft, color: c })} />
            ))}
          </div>
        </Field>
        <div className="modal-actions">
          <Btn variant="soft" onClick={() => setOpen(false)}>Cancel</Btn>
          <Btn variant="primary" icon={Plus} onClick={addHabit}>Add habit</Btn>
        </div>
      </Modal>
    </div>
  );
}

function HabitDetail({ habit, onBack, onToggle, onDelete, onRename }) {
  const { state, theme, toast } = useApp();
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(habit.name);
  const saveName = () => {
    const n = draftName.trim();
    if (n.length < 2) return toast("Give the habit a name with at least 2 characters.");
    onRename(habit.id, n);
    setEditingName(false);
    toast("Habit renamed.");
  };
  const ct = useChartTheme();
  const logs = state.habitLogs[habit.id] || {};
  const Icon = HABIT_ICONS[habit.icon] || Target;
  const t = today();

  const cur = streakFor(logs);
  const best = bestStreak(logs);
  const totalDone = Object.keys(logs).filter((d) => logs[d]).length;
  const since = Math.max(1, dayDiff(t, habit.created) + 1);
  const rate = Math.round((totalDone / since) * 100);

  const last30 = lastDays(30).map((d) => ({ label: fmtShort(d), v: logs[d] ? 1 : 0, d }));
  const weekly = useMemo(() => {
    const map = {};
    lastDays(56).forEach((d) => {
      const ws = weekStart(d);
      map[ws] = map[ws] || { ws, done: 0, total: 0 };
      map[ws].total++; if (logs[d]) map[ws].done++;
    });
    return Object.values(map).map((w, i) => ({ label: `W${i + 1}`, range: `${fmtShort(w.ws)} – ${fmtShort(addDays(w.ws, 6))}`, pct: Math.round((w.done / w.total) * 100), done: w.done }));
  }, [logs]);

  const dowData = DOW.map((name, i) => {
    const all = lastDays(56).filter((d) => parseISO(d).getDay() === i);
    return { name: name.slice(0, 2), pct: all.length ? Math.round((all.filter((d) => logs[d]).length / all.length) * 100) : 0 };
  });

  const grid = lastDays(84);

  return (
    <div className="stack">
      <div className="row-between">
        <Btn variant="soft" size="sm" icon={ArrowLeft} onClick={onBack}>All habits</Btn>
        <Btn variant="danger" size="sm" icon={Trash2} onClick={() => onDelete(habit.id)}>Delete habit</Btn>
      </div>

      <Card>
        <div className="detail-head">
          <span className="detail-ico" style={{ background: `${habit.color}1F`, color: habit.color }}><Icon size={26} strokeWidth={1.9} /></span>
          <div style={{ minWidth: 0, flex: 1 }}>
            {editingName ? (
              <div className="rename-row">
                <input className="input" autoFocus value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") saveName(); if (e.key === "Escape") setEditingName(false); }} />
                <Btn variant="primary" size="sm" icon={Check} onClick={saveName}>Save</Btn>
                <Btn variant="soft" size="sm" onClick={() => setEditingName(false)}>Cancel</Btn>
              </div>
            ) : (
              <h2 className="detail-name">
                {habit.name}
                <button className="rename-btn" aria-label="Rename habit"
                  onClick={() => { setDraftName(habit.name); setEditingName(true); }}>
                  <Pencil size={15} />
                </button>
              </h2>
            )}
            <p className="detail-note">{habit.note || `Kept since ${fmtShort(habit.created)}`}</p>
          </div>
          <button className={`habit-check big ${logs[t] ? "on" : ""}`} style={logs[t] ? { background: habit.color, borderColor: habit.color } : undefined}
            onClick={() => onToggle(habit.id)}>
            {logs[t] ? <Check size={20} strokeWidth={3} color="#07090C" /> : <Circle size={20} />}
          </button>
        </div>

        <div className="grid-4" style={{ marginTop: 18 }}>
          <div className="stat-box"><Stat icon={Flame} label="Current streak" value={cur} unit="d" tone="#F97316" /></div>
          <div className="stat-box"><Stat icon={Trophy} label="Best streak" value={best} unit="d" tone="#FBBF24" /></div>
          <div className="stat-box"><Stat icon={CheckCircle2} label="Days kept" value={totalDone} tone={habit.color} /></div>
          <div className="stat-box"><Stat icon={Target} label="Keep rate" value={rate} unit="%" tone={theme.accent} /></div>
        </div>
      </Card>

      <Card>
        <SectionTitle icon={LayoutGrid} title="Twelve weeks" sub="Tap any square to correct a day" />
        <div className="heat">
          {grid.map((d) => (
            <button key={d} className={`heat-c ${logs[d] ? "on" : ""}`} title={`${fmtShort(d)} — ${logs[d] ? "kept" : "missed"}`}
              style={logs[d] ? { background: habit.color } : undefined}
              onClick={() => onToggle(habit.id, d)} />
          ))}
        </div>
      </Card>

      <div className="grid-2">
        <Card>
          <SectionTitle icon={BarChart3} title="Last 30 days" sub="One bar per day" />
          <ChartFrame height={210}>
            <BarChart data={last30} margin={{ top: 6, right: 6, left: -30, bottom: 0 }}>
              <CartesianGrid stroke={ct.grid} vertical={false} />
              <XAxis dataKey="label" tick={{ fill: ct.axis, fontSize: 10 }} axisLine={false} tickLine={false} interval={4} />
              <YAxis domain={[0, 1]} ticks={[0, 1]} tickFormatter={(v) => (v ? "Kept" : "")} tick={{ fill: ct.axis, fontSize: 10 }} axisLine={false} tickLine={false} width={54} />
              <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} formatter={(v) => [v ? "Kept" : "Missed", habit.name]} cursor={{ fill: ct.grid }} />
              <Bar dataKey="v" radius={[4, 4, 0, 0]} barSize={9} fill={habit.color} />
            </BarChart>
          </ChartFrame>
        </Card>
        <Card>
          <SectionTitle icon={Activity} title="By day of week" sub="Which days you tend to keep it" />
          <ChartFrame height={210}>
            <RadarChart data={dowData} outerRadius="74%">
              <PolarGrid stroke={ct.grid} />
              <PolarAngleAxis dataKey="name" tick={{ fill: ct.axis, fontSize: 11 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar dataKey="pct" stroke={habit.color} fill={habit.color} fillOpacity={0.3} strokeWidth={2} />
              <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} formatter={(v) => [`${v}%`, "Kept"]} />
            </RadarChart>
          </ChartFrame>
        </Card>
      </div>

      <Card>
        <SectionTitle icon={TrendingUp} title="Weekly progress" sub="Last eight weeks" />
        <ChartFrame height={220}>
          <ComposedChart data={weekly} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
            <CartesianGrid stroke={ct.grid} vertical={false} />
            <XAxis dataKey="label" tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} labelFormatter={(l, p) => (p?.[0]?.payload ? `${l} · ${p[0].payload.range}` : l)} formatter={(v, n) => [n === "Kept %" ? `${v}%` : `${v} days`, n]} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="done" name="Days" fill={`${habit.color}66`} radius={[5, 5, 0, 0]} barSize={20} />
            <Line dataKey="pct" name="Kept %" stroke={habit.color} strokeWidth={2.6} dot={{ r: 3 }} type="monotone" />
          </ComposedChart>
        </ChartFrame>
      </Card>
    </div>
  );
}

/* ----------------------------- sleep ------------------------------ */

function SleepTracker() {
  const { state, update, theme, toast } = useApp();
  const ct = useChartTheme();
  const [mode, setMode] = useState("range");
  const [date, setDate] = useState(today());
  const [from, setFrom] = useState("23:00");
  const [to, setTo] = useState("06:30");
  const [hrs, setHrs] = useState(7.5);
  const [quality, setQuality] = useState(3);
  const [editingId, setEditingId] = useState(null);

  const preview = mode === "range" ? minutesBetween(from, to) : Math.round(hrs * 60);
  const entries = sleepList(state.sleep, date);
  const nightTotal = sleepMins(state.sleep, date);

  const reset = () => { setEditingId(null); setMode("range"); setFrom("23:00"); setTo("06:30"); setHrs(7.5); setQuality(3); };

  const save = () => {
    if (preview <= 0) return toast("That gives zero hours — check the times.");
    const entry = {
      id: editingId || uid(), minutes: preview,
      from: mode === "range" ? from : "", to: mode === "range" ? to : "", quality,
    };
    update((s) => {
      const cur = sleepList(s.sleep, date);
      const next = editingId ? cur.map((x) => (x.id === editingId ? entry : x)) : [...cur, entry];
      return { ...s, sleep: { ...s.sleep, [date]: next } };
    });
    toast(editingId ? "Stretch updated." : `Added ${hoursLabel(preview)} — ${hoursLabel(nightTotal + preview)} for this night.`);
    reset();
  };

  const editEntry = (e) => {
    setEditingId(e.id);
    if (e.from && e.to) { setMode("range"); setFrom(e.from); setTo(e.to); }
    else { setMode("hours"); setHrs(+(e.minutes / 60).toFixed(2)); }
    setQuality(e.quality || 3);
  };

  const delEntry = (id) => {
    update((s) => {
      const next = sleepList(s.sleep, date).filter((x) => x.id !== id);
      const sleep = { ...s.sleep };
      if (next.length) sleep[date] = next; else delete sleep[date];
      return { ...s, sleep };
    });
    if (editingId === id) reset();
    toast("Stretch removed.");
  };

  const days = lastDays(14);
  const data = days.map((d) => {
    const list = sleepList(state.sleep, d);
    const mins = list.reduce((a, b) => a + (b.minutes || 0), 0);
    return {
      label: fmtShort(d),
      hours: mins ? +(mins / 60).toFixed(2) : null,
      parts: list.length,
      goal: state.sleepGoal,
    };
  });
  const logged = data.filter((d) => d.hours);
  const avgH = avg(logged.map((d) => d.hours));
  const debt = +(logged.reduce((a, d) => a + (state.sleepGoal - d.hours), 0)).toFixed(1);

  return (
    <>
      <Card>
        <SectionTitle icon={Bed} title="Sleep tracker" sub="Enter hours directly, or give the times. Add as many stretches per night as you like — they add up."
          right={
            <div className="row-gap">
              <span className="pill">Goal</span>
              <input className="input input-xs mono" type="number" min="4" max="12" step="0.5" value={state.sleepGoal}
                onChange={(e) => update((s) => ({ ...s, sleepGoal: clamp(+e.target.value || 8, 4, 12) }))} />
              <span className="pill">h</span>
            </div>
          } />

        <div className="seg seg-sm" style={{ maxWidth: 260, marginBottom: 14 }}>
          {[["range", "From / to"], ["hours", "Total hours"]].map(([id, l]) => (
            <button key={id} className={`seg-btn ${mode === id ? "on" : ""}`}
              style={mode === id ? { background: theme.accent, borderColor: theme.accent, color: "var(--onAccent)" } : undefined}
              onClick={() => setMode(id)}>{l}</button>
          ))}
        </div>

        <div className="sleep-form">
          <Field label="Night of"><input className="input" type="date" max={today()} value={date}
            onChange={(e) => { setDate(e.target.value || today()); setEditingId(null); }} /></Field>
          {mode === "range" ? (
            <>
              <Field label="Slept at"><input className="input" type="time" value={from} onChange={(e) => setFrom(e.target.value)} /></Field>
              <Field label="Woke at"><input className="input" type="time" value={to} onChange={(e) => setTo(e.target.value)} /></Field>
            </>
          ) : (
            <Field label="Hours"><input className="input mono" type="number" min="0" max="16" step="0.25" value={hrs} onChange={(e) => setHrs(clamp(+e.target.value || 0, 0, 16))} /></Field>
          )}
          <Field label="How it felt">
            <div className="seg seg-sm">
              {[1, 2, 3, 4, 5].map((q) => (
                <button key={q} className={`seg-btn ${quality === q ? "on" : ""}`}
                  style={quality === q ? { background: theme.accent2, borderColor: theme.accent2, color: "var(--onAccent)" } : undefined}
                  onClick={() => setQuality(q)}>{q}</button>
              ))}
            </div>
          </Field>
          <div className="sleep-save">
            <span className="mono sleep-prev">{hoursLabel(preview)}</span>
            <Btn variant="primary" icon={Check} onClick={save}>{editingId ? "Update" : "Add sleep"}</Btn>
            {editingId && <Btn variant="soft" onClick={reset}>Cancel</Btn>}
          </div>
        </div>

        {!!entries.length && (
          <div className="sleep-entries">
            <div className="sleep-entries-h">
              <span>{fmtLong(date)}</span>
              <b className="mono">{hoursLabel(nightTotal)} total</b>
            </div>
            {entries.map((e) => (
              <div className={`sleep-entry ${editingId === e.id ? "on" : ""}`} key={e.id}>
                <Moon size={14} className="dim" />
                <span className="mono">{e.from && e.to ? `${fmtTime(e.from)} → ${fmtTime(e.to)}` : "Entered as hours"}</span>
                <span className="mono sleep-entry-h">{hoursLabel(e.minutes)}</span>
                <span className="dim">felt {e.quality}/5</span>
                <span className="spacer" />
                <IconBtn icon={Pencil} label="Edit this stretch" onClick={() => editEntry(e)} />
                <IconBtn icon={Trash2} label="Delete this stretch" onClick={() => delEntry(e.id)} />
              </div>
            ))}
          </div>
        )}

        <div className="grid-3" style={{ marginTop: 16 }}>
          <div className="stat-box"><Stat icon={Clock} label="Average, 14 nights" value={avgH.toFixed(1)} unit="h" tone={theme.accent} /></div>
          <div className="stat-box"><Stat icon={Moon} label="Nights recorded" value={logged.length} tone={theme.accent2} /></div>
          <div className="stat-box"><Stat icon={Activity} label="Against goal" value={debt > 0 ? `-${debt}` : `+${Math.abs(debt)}`} unit="h" tone={debt > 0 ? "#F97316" : PSTATE.jamaat.color} /></div>
        </div>
      </Card>

      <Card>
        <SectionTitle icon={TrendingUp} title="Sleep pattern" sub="The curve is hours slept each night; the dashed line is your goal" />
        <ChartFrame height={230}>
          <ComposedChart data={data} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
            <defs>
              <linearGradient id="sleepGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={theme.accent} stopOpacity={0.45} />
                <stop offset="100%" stopColor={theme.accent} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={ct.grid} vertical={false} />
            <XAxis dataKey="label" tick={{ fill: ct.axis, fontSize: 10 }} axisLine={false} tickLine={false} interval={1} />
            <YAxis domain={[0, 12]} tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip}
              formatter={(v, n, pl) => (n === "Hours"
                ? [`${v} h${pl?.payload?.parts > 1 ? ` over ${pl.payload.parts} stretches` : ""}`, n]
                : [`${v} h`, n])} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Area type="monotone" dataKey="hours" name="Hours" stroke={theme.accent} strokeWidth={2.8}
              fill="url(#sleepGrad)" dot={{ r: 3, fill: theme.accent }} activeDot={{ r: 5 }} connectNulls />
            <Line type="monotone" dataKey="goal" name="Goal" stroke={theme.muted} strokeWidth={1.6} strokeDasharray="4 4" dot={false} />
          </ComposedChart>
        </ChartFrame>
      </Card>

      <Card>
        <SectionTitle icon={LayoutGrid} title="Last 16 weeks" sub="Each square is a night. Colour shows how it compared to your goal." />
        <Heatmap weeks={16}
          colorOf={(d) => {
            const mins = sleepMins(state.sleep, d);
            if (!mins) return null;
            const h = mins / 60, goal = state.sleepGoal || 8;
            return h >= goal ? PSTATE.jamaat.color : h >= goal - 1.5 ? theme.accent : "#F97316";
          }}
          labelOf={(d) => {
            const list = sleepList(state.sleep, d);
            if (!list.length) return `${fmtShort(d)} — not recorded`;
            return `${fmtShort(d)} — ${hoursLabel(sleepMins(state.sleep, d))}${list.length > 1 ? ` over ${list.length} stretches` : ""}`;
          }}
          onCell={(d) => { setDate(d); setEditingId(null); }} />
      </Card>
    </>
  );
}

/* ========================= MODULE 3 · DIARY ======================= */

const WRITING_PROMPTS = [
  "What are you avoiding, and what's the first small step?",
  "What went better than you expected today?",
  "Who did you appreciate, and did you tell them?",
  "What drained you, and was it worth it?",
  "What would you do differently if today repeated?",
  "What are you carrying that isn't yours to carry?",
  "Where did you notice yourself being kind?",
  "What's one thing you learned, however small?",
  "What are you looking forward to tomorrow?",
  "What did your body need today that you gave it — or didn't?",
  "Where did the day surprise you?",
  "What's taking up the most room in your head right now?",
  "What did you say no to, and how did it feel?",
  "What small thing brought you comfort?",
  "If today had a title, what would it be?",
];
const promptFor = (dateStr) => {
  // deterministic, so the prompt is stable through a session but changes daily
  const n = dateStr.split("-").reduce((a, b) => a + Number(b), 0);
  return WRITING_PROMPTS[n % WRITING_PROMPTS.length];
};

const HIGHLIGHTS = ["#FDE68A", "#BBF7D0", "#BFDBFE", "#FBCFE8", "#DDD6FE", "#FED7AA"];

// entries used to be plain text; anything without a tag is treated as such
const toHtml = (v) => {
  if (!v) return "";
  if (/<[a-z][\s\S]*>/i.test(v)) return v;
  return v.split("\n").map((l) => l || "<br>").join("<br>");
};
// Chrome litters contentEditable with transparent-background spans; they make
// text look wrong and serve no purpose, so drop them on the way out.
// Diary bodies are HTML written back with innerHTML, so a hostile backup file
// could otherwise smuggle in a script. Keep the formatting tags, drop the rest.
const SAFE_TAGS = /^(P|BR|DIV|SPAN|B|STRONG|I|EM|U|S|STRIKE|UL|OL|LI|BLOCKQUOTE|MARK|FONT)$/;
function sanitizeHtml(v) {
  if (!v) return "";
  if (typeof document === "undefined") return String(v).replace(/<[^>]*>/g, "");
  const d = document.createElement("div");
  d.innerHTML = v;
  // these carry no readable content worth keeping — remove them outright
  d.querySelectorAll("script,style,iframe,object,embed,link,meta").forEach((el) => el.remove());
  d.querySelectorAll("*").forEach((el) => {
    if (!SAFE_TAGS.test(el.tagName)) { el.replaceWith(...el.childNodes); return; }
    [...el.attributes].forEach((a) => {
      const keep = a.name === "style" && /^\s*(background-color|color)\s*:/i.test(a.value);
      if (!keep) el.removeAttribute(a.name);
    });
  });
  return d.innerHTML;
}

const cleanHtml = (v) => (v || "").replace(/\s*background-color:\s*transparent;?/gi, "");

const stripHtml = (v) => {
  if (!v) return "";
  if (typeof document === "undefined") return v.replace(/<[^>]*>/g, " ");
  const d = document.createElement("div");
  d.innerHTML = v;
  return (d.textContent || "").replace(/\s+/g, " ").trim();
};

async function shrinkImage(file, max = 820, quality = 0.62) {
  const dataUrl = await new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = () => rej(new Error("read"));
    r.readAsDataURL(file);
  });
  return new Promise((res) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      res(c.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => res(dataUrl);
    img.src = dataUrl;
  });
}

function RichEditor({ initialHtml, onChange, placeholder, dt, big }) {
  const ref = useRef(null);
  const [active, setActive] = useState({});
  const [showHi, setShowHi] = useState(false);

  // set once on mount only — writing to innerHTML on every render would
  // collapse the caret to the start of the box on every keystroke
  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== (initialHtml || "")) {
      ref.current.innerHTML = sanitizeHtml(initialHtml || "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const refreshActive = useCallback(() => {
    if (typeof document === "undefined") return;
    try {
      setActive({
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        underline: document.queryCommandState("underline"),
        strikeThrough: document.queryCommandState("strikeThrough"),
        insertUnorderedList: document.queryCommandState("insertUnorderedList"),
        insertOrderedList: document.queryCommandState("insertOrderedList"),
      });
    } catch { /* queryCommandState is unsupported in some engines */ }
  }, []);

  const exec = (cmd, val) => {
    ref.current?.focus();
    try { document.execCommand(cmd, false, val); } catch { /* nothing to do */ }
    onChange(sanitizeHtml(cleanHtml(ref.current?.innerHTML || "")));
    refreshActive();
  };

  const Tool = ({ cmd, icon: Icon, label, val }) => (
    <button type="button" className={`rt-btn ${active[cmd] ? "on" : ""}`} title={label} aria-label={label}
      onMouseDown={(e) => e.preventDefault()} onClick={() => exec(cmd, val)}>
      <Icon size={15} strokeWidth={2.1} />
    </button>
  );

  return (
    <div className="rt">
      <div className="rt-bar" style={{ borderColor: dt?.line }}>
        <Tool cmd="bold" icon={Bold} label="Bold" />
        <Tool cmd="italic" icon={Italic} label="Italic" />
        <Tool cmd="underline" icon={Underline} label="Underline" />
        <Tool cmd="strikeThrough" icon={Strikethrough} label="Strikethrough" />
        <span className="rt-sep" />
        <div className="rt-hi">
          <button type="button" className="rt-btn" title="Highlight" aria-label="Highlight"
            onMouseDown={(e) => e.preventDefault()} onClick={() => setShowHi((v) => !v)}>
            <Highlighter size={15} strokeWidth={2.1} />
          </button>
          {showHi && (
            <div className="rt-hi-pop">
              {HIGHLIGHTS.map((c) => (
                <button key={c} type="button" style={{ background: c }} title={`Highlight`}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => { exec("hiliteColor", c); setShowHi(false); }} />
              ))}
              <button type="button" className="rt-hi-none" title="Remove highlight"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => { exec("hiliteColor", "transparent"); setShowHi(false); }}>
                <Undo2 size={12} />
              </button>
            </div>
          )}
        </div>
        <span className="rt-sep" />
        <Tool cmd="insertUnorderedList" icon={List} label="Bulleted list" />
        <Tool cmd="insertOrderedList" icon={ListOrdered} label="Numbered list" />
        <Tool cmd="formatBlock" val="blockquote" icon={Quote} label="Quote" />
        <Tool cmd="justifyLeft" icon={AlignLeft} label="Align left" />
        <span className="rt-sep" />
        <Tool cmd="removeFormat" icon={Eraser} label="Clear formatting" />
      </div>
      <div
        ref={ref}
        className={`rt-body ${big ? "big" : ""}`}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label="Reflection"
        data-placeholder={placeholder}
        style={{ borderColor: dt?.line }}
        onInput={() => onChange(sanitizeHtml(cleanHtml(ref.current?.innerHTML || "")))}
        onKeyUp={refreshActive}
        onMouseUp={refreshActive}
        onFocus={refreshActive}
        onBlur={() => { setShowHi(false); onChange(sanitizeHtml(cleanHtml(ref.current?.innerHTML || ""))); }}
      />
    </div>
  );
}

function DiaryModule() {
  const { state, update, theme, toast } = useApp();
  const ct = useChartTheme();
  const dt = DIARY_THEMES.find((x) => x.id === state.diaryTheme) || DIARY_THEMES[0];
  const [unlocked, setUnlocked] = useState(!state.diaryLock.enabled);
  const [pin, setPin] = useState("");
  const [pinErr, setPinErr] = useState("");
  const [editor, setEditor] = useState(null);
  const [lockModal, setLockModal] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [tagDraft, setTagDraft] = useState("");
  const fileRef = useRef(null);
  const bodyRef = useRef(null); // held outside state so typing never re-renders the editor

  useEffect(() => { if (!state.diaryLock.enabled) setUnlocked(true); }, [state.diaryLock.enabled]);

  useEffect(() => {
    bodyRef.current = editor ? toHtml(editor.body) : null;
    setTagDraft("");
  }, [editor?.id, editor === null]);

  const entries = useMemo(
    () => [...state.diary].sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id))
      .filter((e) => !query || (e.title + " " + stripHtml(e.body) + " " + (e.tags || []).join(" ")).toLowerCase().includes(query.toLowerCase())),
    [state.diary, query]
  );

  const moodSeries = useMemo(() => {
    const byDate = {};
    state.diary.forEach((e) => { (byDate[e.date] = byDate[e.date] || []).push(e.mood); });
    return lastDays(30).map((d) => ({ label: fmtShort(d), mood: byDate[d] ? +avg(byDate[d]).toFixed(2) : null }));
  }, [state.diary]);

  const moodSplit = MOODS.map((m) => ({ name: m.label, color: m.color, value: state.diary.filter((e) => e.mood === m.v).length })).filter((x) => x.value);

  const blank = () => ({ id: null, date: today(), title: "", body: "", mood: 3, tags: [], gratitude: ["", "", ""] });

  const saveEntry = (e) => {
    const hasBody = stripHtml(e.body).length > 0;
    const hasGratitude = (e.gratitude || []).some((g) => g.trim());
    if (!hasBody && !e.title.trim() && !hasGratitude)
      return toast("Write something first.");
    update((s) => {
      if (e.id) return { ...s, diary: s.diary.map((x) => (x.id === e.id ? e : x)) };
      return { ...s, diary: [...s.diary, { ...e, id: uid() }] };
    });
    setEditor(null);
    toast(e.id ? "Reflection updated." : "Reflection saved.");
  };
  const delEntry = (id) => { update((s) => ({ ...s, diary: s.diary.filter((x) => x.id !== id) })); setEditor(null); toast("Reflection deleted."); };

  if (!unlocked) {
    return (
      <div className="lock-screen" style={{ background: `linear-gradient(150deg, ${dt.from}, ${dt.to})`, color: dt.ink }}>
        <Lock size={30} strokeWidth={1.6} />
        <h2>The diary is locked</h2>
        <p style={{ color: dt.sub }}>Enter your four-digit code to read and write.</p>
        <input className="pin-input mono" type="password" inputMode="numeric" maxLength={4} value={pin} autoFocus
          onChange={(e) => { setPin(e.target.value.replace(/\D/g, "")); setPinErr(""); }}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            if (pinMatches(state.diaryLock.pin, pin)) { setUnlocked(true); setPin(""); } else setPinErr("That code doesn't match. Try again.");
          }} placeholder="••••" />
        {pinErr && <div className="alert"><AlertTriangle size={14} />{pinErr}</div>}
        <Btn variant="primary" icon={Unlock} onClick={() => {
          if (pinMatches(state.diaryLock.pin, pin)) { setUnlocked(true); setPin(""); } else setPinErr("That code doesn't match. Try again.");
        }}>Unlock</Btn>
      </div>
    );
  }

  return (
    <div className="stack">
      <div className="diary-shell" style={{ background: `linear-gradient(150deg, ${dt.from}, ${dt.to})`, color: dt.ink, borderColor: dt.line }}>
        <div className="diary-head">
          <div>
            <p className="eyebrow" style={{ color: dt.sub }}>{dt.name}</p>
            <h2 className="diary-title">Reflections</h2>
            <p className="diary-sub" style={{ color: dt.sub }}>{state.diary.length} entr{state.diary.length === 1 ? "y" : "ies"} · a private record, kept on this device</p>
          </div>
          <div className="diary-actions">
            <button className="dbtn" style={{ borderColor: dt.line, color: dt.ink }} onClick={() => setThemeOpen(true)}><Palette size={15} /> Theme</button>
            <button className="dbtn" style={{ borderColor: dt.line, color: dt.ink }} onClick={() => setLockModal(true)}>
              {state.diaryLock.enabled ? <Lock size={15} /> : <Unlock size={15} />} {state.diaryLock.enabled ? "Locked" : "Lock diary"}
            </button>
            <button className="dbtn solid" style={{ background: dt.accent, color: dt.light ? "#FFF" : "#0A0C10" }} onClick={() => setEditor(blank())}>
              <Plus size={15} /> New reflection
            </button>
          </div>
        </div>

        <div className="diary-search" style={{ borderColor: dt.line }}>
          <Search size={14} style={{ color: dt.sub }} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search your reflections" style={{ color: dt.ink }} />
        </div>

        {!entries.length ? (
          <div className="diary-empty" style={{ borderColor: dt.line, color: dt.sub }}>
            <PenLine size={22} />
            <p>{query ? "Nothing matches that search." : "The page is blank. Start with how today actually went."}</p>
          </div>
        ) : (
          <div className="diary-list">
            {entries.map((e) => {
              const m = MOODS.find((x) => x.v === e.mood) || MOODS[2];
              return (
                <button key={e.id} className="diary-card" style={{ borderColor: dt.line, background: dt.light ? "rgba(255,255,255,.62)" : "rgba(0,0,0,.26)" }} onClick={() => setEditor(e)}>
                  <div className="diary-card-top">
                    <span className="mono" style={{ color: dt.sub }}>{fmtShort(e.date)}</span>
                    <span className="mood-dot" style={{ background: m.color }} title={m.label} />
                  </div>
                  <h4 style={{ color: dt.ink }}>{e.title || "Untitled"}</h4>
                  <p style={{ color: dt.sub }}>{stripHtml(e.body).slice(0, 400)}{stripHtml(e.body).length > 400 ? "…" : ""}</p>
                  {!!(e.tags || []).length && (
                    <div className="card-tags">
                      {(e.tags || []).slice(0, 3).map((t) => (
                        <span key={t} className="ctag" style={{ borderColor: dt.line, color: dt.sub }}>#{t}</span>
                      ))}
                      {(e.tags || []).length > 3 && (
                        <span className="ctag" style={{ borderColor: dt.line, color: dt.sub }}>+{e.tags.length - 3}</span>
                      )}
                    </div>
                  )}
                  {!!(e.gratitude || []).filter((g) => g && g.trim()).length && (
                    <span className="card-grat" style={{ color: dt.sub }}>
                      <Heart size={11} /> {(e.gratitude || []).filter((g) => g && g.trim()).length} good thing{(e.gratitude || []).filter((g) => g && g.trim()).length === 1 ? "" : "s"}
                    </span>
                  )}
                  {!!(e.tags || []).length && (
                    <div className="card-tags">
                      {(e.tags || []).slice(0, 3).map((t) => (
                        <span key={t} className="ctag" style={{ borderColor: dt.line, color: dt.sub }}>#{t}</span>
                      ))}
                      {(e.tags || []).length > 3 && (
                        <span className="ctag" style={{ borderColor: dt.line, color: dt.sub }}>+{e.tags.length - 3}</span>
                      )}
                    </div>
                  )}
                  {!!(e.gratitude || []).filter((g) => g && g.trim()).length && (
                    <span className="card-grat" style={{ color: dt.sub }}>
                      <Heart size={11} /> {(e.gratitude || []).filter((g) => g && g.trim()).length} good thing{(e.gratitude || []).filter((g) => g && g.trim()).length === 1 ? "" : "s"}
                    </span>
                  )}
                  <span className="diary-mood mono" style={{ color: m.color }}>{m.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="diary-count mono" style={{ color: dt.sub }}>
        <CalendarDays size={13} />
        {new Set(state.diary.map((e) => e.date)).size} day{new Set(state.diary.map((e) => e.date)).size === 1 ? "" : "s"} written
      </div>

      <div className="grid-2">
        <Card>
          <SectionTitle icon={Heart} title="Mood over time" sub="Average per day, last 30 days" />
          <ChartFrame height={230}>
            <LineChart data={moodSeries} margin={{ top: 6, right: 6, left: -24, bottom: 0 }}>
              <CartesianGrid stroke={ct.grid} vertical={false} />
              <XAxis dataKey="label" tick={{ fill: ct.axis, fontSize: 10 }} axisLine={false} tickLine={false} interval={4} />
              <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tickFormatter={(v) => MOODS[v - 1].label} width={58} tick={{ fill: ct.axis, fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} formatter={(v) => [v, "Mood"]} />
              <Line dataKey="mood" stroke={dt.accent} strokeWidth={2.6} dot={{ r: 3, fill: dt.accent }} connectNulls type="monotone" />
            </LineChart>
          </ChartFrame>
        </Card>
        <Card>
          <SectionTitle icon={Activity} title="Mood split" sub="Across every reflection" />
          {!moodSplit.length ? <Empty icon={Heart} title="No moods yet" body="Each reflection records how you felt." /> : (
            <ChartFrame height={230}>
              <PieChart>
                <Pie data={moodSplit} dataKey="value" nameKey="name" outerRadius="78%" innerRadius="46%" paddingAngle={3} stroke="none">
                  {moodSplit.map((m) => <Cell key={m.name} fill={m.color} />)}
                </Pie>
                <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ChartFrame>
          )}
        </Card>
      </div>

      <Card>
        <SectionTitle icon={LayoutGrid} title="Last 16 weeks" sub="Each square is a day. Colour follows your mood." />
        <Heatmap weeks={16}
          colorOf={(d) => {
            const day = state.diary.filter((e) => e.date === d);
            if (!day.length) return null;
            const m = Math.round(avg(day.map((e) => e.mood)));
            return (MOODS.find((x) => x.v === clamp(m, 1, 5)) || MOODS[2]).color;
          }}
          labelOf={(d) => {
            const day = state.diary.filter((e) => e.date === d);
            if (!day.length) return `${fmtShort(d)} — nothing written`;
            const m = Math.round(avg(day.map((e) => e.mood)));
            return `${fmtShort(d)} — ${day.length} entr${day.length === 1 ? "y" : "ies"}, ${(MOODS.find((x) => x.v === clamp(m, 1, 5)) || MOODS[2]).label}`;
          }} />
      </Card>

      {/* editor */}
      <Modal open={!!editor} onClose={() => setEditor(null)}
        title={editor?.id ? "Edit reflection" : "New reflection"} width={expanded ? 980 : 720}>
        {editor && (
          <>
            <div className="ed-top">
              <input className="ed-title" value={editor.title} placeholder="Give today a title…"
                onChange={(e) => setEditor({ ...editor, title: e.target.value })} />
              <IconBtn icon={expanded ? Minimize2 : Maximize2}
                label={expanded ? "Shrink the editor" : "Expand the editor"}
                onClick={() => setExpanded((v) => !v)} />
            </div>

            <div className="two-col">
              <Field label="Date">
                <input className="input" type="date" value={editor.date}
                  onChange={(e) => setEditor({ ...editor, date: e.target.value || today() })} />
              </Field>
              <Field label="How did it feel?">
                <div className="seg seg-sm">
                  {MOODS.map((m) => (
                    <button key={m.v} className={`seg-btn ${editor.mood === m.v ? "on" : ""}`}
                      style={editor.mood === m.v ? { background: m.color, borderColor: m.color, color: "var(--onAccent)" } : undefined}
                      onClick={() => setEditor({ ...editor, mood: m.v })}>{m.label}</button>
                  ))}
                </div>
              </Field>
            </div>

            <Field label="Reflection">
              <RichEditor
                key={editor.id || "new"}
                initialHtml={toHtml(editor.body)}
                big={expanded}
                placeholder="Start where you are…"
                onChange={(html) => { bodyRef.current = html; }}
              />
            </Field>

            <div className="ed-meta">
              <div className="ed-tags">
                <Tag size={13} className="dim" />
                {(editor.tags || []).map((t) => (
                  <span key={t} className="tag-pill">
                    #{t}
                    <button onClick={() => setEditor({ ...editor, tags: editor.tags.filter((x) => x !== t) })}
                      aria-label={`Remove tag ${t}`}><X size={10} strokeWidth={3} /></button>
                  </span>
                ))}
                <input className="tag-input" value={tagDraft} placeholder="Tags: work, family, gratitude"
                  onChange={(e) => setTagDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key !== "Enter" && e.key !== ",") return;
                    e.preventDefault();
                    const t = tagDraft.trim().replace(/^#/, "").toLowerCase();
                    if (!t) return;
                    if (!(editor.tags || []).includes(t))
                      setEditor((cur) => ({ ...cur, tags: [...(cur.tags || []), t] }));
                    setTagDraft("");
                  }} />
              </div>
              <span className="ed-count mono dim">{stripHtml(bodyRef.current || editor.body).split(" ").filter(Boolean).length} words</span>
            </div>

            <Field label="Three good things" hint="Small ones count — they're the point">
              <div className="tgt">
                {[0, 1, 2].map((i) => (
                  <div className="tgt-row" key={i}>
                    <span className="tgt-n mono">{i + 1}</span>
                    <input className="input" value={(editor.gratitude || ["", "", ""])[i] || ""}
                      placeholder={["Something small that helped", "Someone you appreciated", "A moment worth keeping"][i]}
                      onChange={(e) => {
                        const g = [...(editor.gratitude || ["", "", ""])];
                        g[i] = e.target.value;
                        setEditor({ ...editor, gratitude: g });
                      }} />
                  </div>
                ))}
              </div>
            </Field>

            <div className="modal-actions">
              {editor.id && <Btn variant="danger" icon={Trash2} onClick={() => delEntry(editor.id)}>Delete</Btn>}
              <span className="spacer" />
              <Btn variant="soft" onClick={() => setEditor(null)}>Cancel</Btn>
              <Btn variant="primary" icon={Check}
                onClick={() => saveEntry({ ...editor, body: bodyRef.current ?? editor.body })}>
                {editor.id ? "Save changes" : "Save reflection"}
              </Btn>
            </div>
          </>
        )}
      </Modal>

      {/* diary theme */}
      <Modal open={themeOpen} onClose={() => setThemeOpen(false)} title="Diary theme" width={640}>
        <p className="modal-note">Fifteen papers to write on. This only changes the diary.</p>
        <ThemeGrid themes={DIARY_THEMES} value={state.diaryTheme} gradient onChange={(id) => update((s) => ({ ...s, diaryTheme: id }))} />
      </Modal>

      <DiaryLockModal open={lockModal} onClose={() => setLockModal(false)} />
    </div>
  );
}

function DiaryLockModal({ open, onClose }) {
  const { state, update, toast } = useApp();
  const [pin, setPin] = useState("");
  const [confirm, setConfirm] = useState("");
  const [err, setErr] = useState("");
  useEffect(() => { if (open) { setPin(""); setConfirm(""); setErr(""); } }, [open]);

  const enable = () => {
    if (!/^\d{4}$/.test(pin)) return setErr("The code has to be four digits.");
    if (pin !== confirm) return setErr("The two codes don't match.");
    update((s) => ({ ...s, diaryLock: { enabled: true, pin: pinHash(pin) } }));
    toast("Diary locked. You'll need the code next time.");
    onClose();
  };
  const disable = () => {
    if (!pinMatches(state.diaryLock.pin, pin)) return setErr("That code is wrong.");
    update((s) => ({ ...s, diaryLock: { enabled: false, pin: "" } }));
    toast("Lock removed.");
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={state.diaryLock.enabled ? "Remove the diary lock" : "Lock the diary"}>
      {state.diaryLock.enabled ? (
        <>
          <p className="modal-note">Enter the current code to stop asking for it.</p>
          <Field label="Current code"><input className="input mono" type="password" inputMode="numeric" maxLength={4} value={pin} onChange={(e) => { setPin(e.target.value.replace(/\D/g, "")); setErr(""); }} /></Field>
          {err && <div className="alert"><AlertTriangle size={14} />{err}</div>}
          <div className="modal-actions"><span className="spacer" /><Btn variant="soft" onClick={onClose}>Cancel</Btn><Btn variant="danger" icon={Unlock} onClick={disable}>Remove lock</Btn></div>
        </>
      ) : (
        <>
          <p className="modal-note">Pick a four-digit code. The diary asks for it every time this module opens.</p>
          <div className="two-col">
            <Field label="Code"><input className="input mono" type="password" inputMode="numeric" maxLength={4} value={pin} onChange={(e) => { setPin(e.target.value.replace(/\D/g, "")); setErr(""); }} /></Field>
            <Field label="Confirm code"><input className="input mono" type="password" inputMode="numeric" maxLength={4} value={confirm} onChange={(e) => { setConfirm(e.target.value.replace(/\D/g, "")); setErr(""); }} /></Field>
          </div>
          {err && <div className="alert"><AlertTriangle size={14} />{err}</div>}
          <div className="modal-actions"><span className="spacer" /><Btn variant="soft" onClick={onClose}>Cancel</Btn><Btn variant="primary" icon={Lock} onClick={enable}>Lock diary</Btn></div>
        </>
      )}
    </Modal>
  );
}

/* ========================= MODULE 4 · FOCUS ======================= */

function FocusModule() {
  const { state, update, theme, toast } = useApp();
  const ct = useChartTheme();
  const st = STUDY_THEMES.find((x) => x.id === state.studyTheme) || STUDY_THEMES[0];
  const [view, setView] = useState("timer");
  const [themeOpen, setThemeOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [length, setLength] = useState(state.timerLength || 25);
  const [left, setLeft] = useState((state.timerLength || 25) * 60);
  const [running, setRunning] = useState(false);
  const tick = useRef(null);
  const t = today();

  const runningRef = useRef(false);
  useEffect(() => { runningRef.current = running; }, [running]);
  useEffect(() => { if (!runningRef.current) setLeft(length * 60); }, [length]);

  useEffect(() => {
    if (!running) return;
    tick.current = setInterval(() => {
      setLeft((v) => {
        if (v <= 1) {
          clearInterval(tick.current);
          setRunning(false);
          logSession(length, subject);
          return 0;
        }
        return v - 1;
      });
    }, 1000);
    return () => clearInterval(tick.current);
  }, [running, length, subject]);

  const logSession = (mins, subj) => {
    if (mins < 1) return;
    update((s) => ({ ...s, study: [...s.study, { id: uid(), date: today(), minutes: Math.round(mins), subject: (subj || "Focus").trim() || "Focus", at: new Date().toTimeString().slice(0, 5) }] }));
    toast(`${Math.round(mins)} minutes logged. Well done.`);
  };

  const stopEarly = () => {
    const done = length * 60 - left;
    setRunning(false);
    clearInterval(tick.current);
    if (done >= 60) logSession(done / 60, subject);
    setLeft(length * 60);
  };

  const setLen = (v) => { const n = clamp(Math.round(v), 5, 180); setLength(n); update((s) => ({ ...s, timerLength: n })); };

  const streak = useMemo(() => {
    const set = new Set(state.study.map((s) => s.date));
    let n = 0, cur = set.has(t) ? t : addDays(t, -1);
    while (set.has(cur)) { n++; cur = addDays(cur, -1); }
    return n;
  }, [state.study, t]);

  const week = lastDays(7);
  const weekData = week.map((d) => ({
    label: DOW[parseISO(d).getDay()].slice(0, 3),
    minutes: state.study.filter((s) => s.date === d).reduce((a, b) => a + b.minutes, 0),
    goal: state.studyGoal,
  }));
  const weekTotal = weekData.reduce((a, b) => a + b.minutes, 0);
  const todayMins = state.study.filter((s) => s.date === t).reduce((a, b) => a + b.minutes, 0);
  const dayPct = clamp(Math.round((todayMins / (state.studyGoal || 60)) * 100), 0, 100);
  const progress = 1 - left / (length * 60 || 1);

  if (view === "history") return <FocusHistory onBack={() => setView("timer")} />;

  const mm = pad(Math.floor(left / 60)), ss = pad(left % 60);

  return (
    <div className="stack">
      <div className="focus-shell" style={{ background: `linear-gradient(155deg, ${st.from}, ${st.to})`, color: st.ink, borderColor: st.line }}>
        <div className="focus-top">
          <div>
            <p className="eyebrow" style={{ color: st.sub }}>{st.name}</p>
            <h2 className="focus-title">Focus timer</h2>
          </div>
          <div className="focus-top-r">
            <div className="streak-badge" style={{ borderColor: st.line, color: st.ink }}>
              <Flame size={16} style={{ color: streak ? "#F97316" : st.sub }} />
              <span className="num">{streak}</span>
              <small style={{ color: st.sub }}>day streak</small>
            </div>
            <button className="dbtn" style={{ borderColor: st.line, color: st.ink }} onClick={() => setThemeOpen(true)}><Palette size={15} /> Theme</button>
            <button className="dbtn" style={{ borderColor: st.line, color: st.ink }} onClick={() => setView("history")}><History size={15} /> All history</button>
          </div>
        </div>

        <div className="timer-wrap">
          <div className="timer-dial">
            <svg viewBox="0 0 200 200" className="dial">
              <circle cx="100" cy="100" r="88" fill="none" stroke={st.line} strokeWidth="8" />
              <circle cx="100" cy="100" r="88" fill="none" stroke={st.accent} strokeWidth="8" strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 88} strokeDashoffset={2 * Math.PI * 88 * (1 - progress)}
                transform="rotate(-90 100 100)" style={{ transition: "stroke-dashoffset .9s linear" }} />
            </svg>
            <div className="dial-c">
              <span className="dial-time num">{mm}:{ss}</span>
              <span className="dial-sub" style={{ color: st.sub }}>{running ? (subject || "Focusing") : `${length} minute session`}</span>
            </div>
          </div>

          <div className="timer-side">
            <Field label="What are you working on?">
              <input className="input" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Anatomy, revision, coding…" />
            </Field>
            <div className="len-row">
              <IconBtn icon={Minus} label="Five minutes less" onClick={() => setLen(length - 5)} />
              <input type="range" min="5" max="180" step="5" value={length} className="range" disabled={running}
                onChange={(e) => setLen(+e.target.value)} style={{ accentColor: st.accent }} />
              <IconBtn icon={Plus} label="Five minutes more" onClick={() => setLen(length + 5)} />
              <span className="mono len-v">{length}m</span>
            </div>
            <div className="preset-row">
              {[15, 25, 45, 60, 90].map((p) => (
                <button key={p} className={`preset ${length === p ? "on" : ""}`} disabled={running}
                  style={length === p ? { background: st.accent, borderColor: st.accent, color: st.light ? "#FFF" : "#0A0C10" } : { borderColor: st.line, color: st.ink }}
                  onClick={() => setLen(p)}>{p}m</button>
              ))}
            </div>
            <div className="timer-btns">
              {!running
                ? <button className="tbtn solid" style={{ background: st.accent, color: st.light ? "#FFF" : "#0A0C10" }} onClick={() => { if (left <= 0) setLeft(length * 60); setRunning(true); }}><Play size={16} /> Start</button>
                : <button className="tbtn solid" style={{ background: st.accent, color: st.light ? "#FFF" : "#0A0C10" }} onClick={() => setRunning(false)}><Pause size={16} /> Pause</button>}
              <button className="tbtn" style={{ borderColor: st.line, color: st.ink }} onClick={stopEarly}><RotateCcw size={16} /> Stop and log</button>
            </div>
            <p className="timer-hint" style={{ color: st.sub }}>Stopping early logs whatever you finished, as long as it's a minute or more.</p>
          </div>
        </div>
      </div>

      <div className="grid-4">
        <Card><Stat icon={Hourglass} label="This week" value={(weekTotal / 60).toFixed(1)} unit="h" tone={theme.accent} /></Card>
        <Card><Stat icon={Timer} label="Today" value={todayMins} unit="min" tone={theme.accent2} /></Card>
        <Card><Stat icon={Target} label="Daily goal" value={dayPct} unit="%" tone="#22C55E" /></Card>
        <Card><Stat icon={Flame} label="Streak" value={streak} unit={streak === 1 ? "day" : "days"} tone="#F97316" /></Card>
      </div>

      <div className="grid-2">
        <Card>
          <SectionTitle icon={BarChart3} title="Last seven days" sub="Minutes focused each day"
            right={<div className="row-gap"><span className="pill">Goal</span>
              <input className="input input-xs mono" type="number" min="15" step="15" value={state.studyGoal}
                onChange={(e) => update((s) => ({ ...s, studyGoal: Math.max(15, +e.target.value || 60) }))} /><span className="pill">min</span></div>} />
          <ChartFrame height={230}>
            <ComposedChart data={weekData} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
              <CartesianGrid stroke={ct.grid} vertical={false} />
              <XAxis dataKey="label" tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} formatter={(v, n) => [`${v} min`, n]} cursor={{ fill: ct.grid }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="minutes" name="Focused" radius={[6, 6, 0, 0]} barSize={26}>
                {weekData.map((d, i) => <Cell key={i} fill={d.minutes >= state.studyGoal ? "#22C55E" : st.accent} />)}
              </Bar>
              <Line dataKey="goal" name="Goal" stroke={theme.muted} strokeWidth={1.6} strokeDasharray="4 4" dot={false} />
            </ComposedChart>
          </ChartFrame>
        </Card>
        <Card>
          <SectionTitle icon={Activity} title="Where the time went" sub="Minutes by subject, last 30 days" />
          <SubjectSplit />
        </Card>
      </div>

      <Modal open={themeOpen} onClose={() => setThemeOpen(false)} title="Focus theme" width={640}>
        <p className="modal-note">Fifteen rooms to work in. This only changes the focus module.</p>
        <ThemeGrid themes={STUDY_THEMES} value={state.studyTheme} gradient onChange={(id) => update((s) => ({ ...s, studyTheme: id }))} />
      </Modal>
    </div>
  );
}

function SubjectSplit() {
  const { state } = useApp();
  const ct = useChartTheme();
  const data = useMemo(() => {
    const map = {};
    state.study.filter((s) => dayDiff(today(), s.date) < 30).forEach((s) => { map[s.subject] = (map[s.subject] || 0) + s.minutes; });
    return Object.entries(map).map(([name, value], i) => ({ name, value, color: EVENT_COLORS[i % EVENT_COLORS.length] }))
      .sort((a, b) => b.value - a.value).slice(0, 8);
  }, [state.study]);

  if (!data.length) return <Empty icon={Timer} title="No sessions yet" body="Finish a session and the split appears here." />;
  return (
    <ChartFrame height={230}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" outerRadius="80%" innerRadius="48%" paddingAngle={2} stroke="none">
          {data.map((d) => <Cell key={d.name} fill={d.color} />)}
        </Pie>
        <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} formatter={(v, n) => [`${v} min`, n]} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
      </PieChart>
    </ChartFrame>
  );
}

function FocusHistory({ onBack }) {
  const { state, update, theme, toast } = useApp();
  const ct = useChartTheme();
  const sessions = [...state.study].sort((a, b) => (b.date + (b.at || "")).localeCompare(a.date + (a.at || "")));

  const weeks = useMemo(() => {
    const map = {};
    state.study.forEach((s) => {
      const ws = weekStart(s.date);
      map[ws] = map[ws] || { ws, minutes: 0, sessions: 0 };
      map[ws].minutes += s.minutes; map[ws].sessions++;
    });
    return Object.values(map).sort((a, b) => a.ws.localeCompare(b.ws)).slice(-12)
      .map((w, i) => ({ label: `W${i + 1}`, range: `${fmtShort(w.ws)} – ${fmtShort(addDays(w.ws, 6))}`, hours: +(w.minutes / 60).toFixed(2), sessions: w.sessions }));
  }, [state.study]);

  const total = state.study.reduce((a, b) => a + b.minutes, 0);
  const bestDay = useMemo(() => {
    const map = {};
    state.study.forEach((s) => { map[s.date] = (map[s.date] || 0) + s.minutes; });
    const e = Object.entries(map).sort((a, b) => b[1] - a[1])[0];
    return e ? { date: e[0], minutes: e[1] } : null;
  }, [state.study]);

  return (
    <div className="stack">
      <Btn variant="soft" size="sm" icon={ArrowLeft} onClick={onBack}>Back to timer</Btn>

      <div className="grid-3">
        <Card><Stat icon={Hourglass} label="Total focused" value={(total / 60).toFixed(1)} unit="h" tone={theme.accent} /></Card>
        <Card><Stat icon={ListChecks} label="Sessions" value={sessions.length} tone={theme.accent2} /></Card>
        <Card><Stat icon={Trophy} label="Best day" value={bestDay ? (bestDay.minutes / 60).toFixed(1) : 0} unit="h" tone="#FBBF24" /></Card>
      </div>

      <Card>
        <SectionTitle icon={TrendingUp} title="Weekly progress" sub="Hours focused per week, most recent twelve" />
        <ChartFrame height={250}>
          <ComposedChart data={weeks} margin={{ top: 6, right: 6, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="focusGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={theme.accent} stopOpacity={0.45} />
                <stop offset="100%" stopColor={theme.accent} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={ct.grid} vertical={false} />
            <XAxis dataKey="label" tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} labelFormatter={(l, p) => (p?.[0]?.payload ? `${l} · ${p[0].payload.range}` : l)} formatter={(v, n) => [n === "Hours" ? `${v} h` : v, n]} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Area dataKey="hours" name="Hours" stroke={theme.accent} strokeWidth={2.4} fill="url(#focusGrad)" type="monotone" />
            <Bar dataKey="sessions" name="Sessions" fill={theme.accent2} radius={[5, 5, 0, 0]} barSize={14} opacity={0.7} />
          </ComposedChart>
        </ChartFrame>
      </Card>

      <Card>
        <SectionTitle icon={History} title="Every session" sub={`${sessions.length} recorded`} />
        {!sessions.length ? <Empty icon={Timer} title="No sessions yet" body="Run the timer once and this fills up." /> : (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Date</th><th>Started</th><th>Subject</th><th>Length</th><th /></tr></thead>
              <tbody>
                {sessions.map((s) => (
                  <tr key={s.id}>
                    <td className="mono nowrap">{fmtShort(s.date)}</td>
                    <td className="mono dim">{s.at ? fmtTime(s.at) : "—"}</td>
                    <td>{s.subject}</td>
                    <td className="mono">{hoursLabel(s.minutes)}</td>
                    <td className="right">
                      <IconBtn icon={Trash2} label="Delete session" onClick={() => { update((st) => ({ ...st, study: st.study.filter((x) => x.id !== s.id) })); toast("Session removed."); }} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

/* ======================= MODULE 5 · SCHEDULE ====================== */

const eventBlank = () => ({
  id: null, title: "", date: today(), time: "09:00", endTime: "10:00",
  kind: "event", color: "#6D8BFF", location: "", notes: "",
  remind: true, remindBefore: 30,
});

function ScheduleModule() {
  const { state, update, theme, toast } = useApp();
  const [cursor, setCursor] = useState(() => { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() }; });
  const [editor, setEditor] = useState(null);
  const isMobile = useIsMobile();
  const [mode, setMode] = useState(() => (typeof window !== "undefined" && window.innerWidth <= 768 ? "list" : "month"));
  const [sheet, setSheet] = useState(null);
  const t = today();

  const monthDays = useMemo(() => {
    const first = new Date(cursor.y, cursor.m, 1);
    const start = new Date(first);
    start.setDate(1 - ((first.getDay() + 6) % 7)); // Monday-first grid
    return Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return iso(d); });
  }, [cursor]);

  const byDate = useMemo(() => {
    const map = {};
    state.events.forEach((e) => { (map[e.date] = map[e.date] || []).push(e); });
    Object.values(map).forEach((l) => l.sort((a, b) => (a.time || "").localeCompare(b.time || "")));
    return map;
  }, [state.events]);

  const upcoming = useMemo(
    () => state.events.filter((e) => e.date >= t).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 30),
    [state.events, t]
  );

  const next7 = useMemo(
    () => state.events.filter((e) => e.date >= t && dayDiff(e.date, t) <= 7)
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)),
    [state.events, t]
  );

  const save = (e) => {
    if (!e.title.trim()) return toast("The event needs a title.");
    update((s) => (e.id
      ? { ...s, events: s.events.map((x) => (x.id === e.id ? e : x)) }
      : { ...s, events: [...s.events, { ...e, id: uid() }] }));
    setEditor(null);
    toast(e.id ? "Event updated." : "Event added.");
  };
  const del = (id) => { update((s) => ({ ...s, events: s.events.filter((x) => x.id !== id) })); setEditor(null); toast("Event deleted."); };

  const monthName = `${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][cursor.m]} ${cursor.y}`;
  const shift = (n) => setCursor(({ y, m }) => { const d = new Date(y, m + n, 1); return { y: d.getFullYear(), m: d.getMonth() }; });

  return (
    <div className="stack">
      <Card>
        <SectionTitle icon={CalendarDays} title="Schedule" sub="Events, meetings, functions — with reminders"
          right={
            <div className="row-gap">
              <div className="seg seg-sm">
                {[["month", "Month"], ["list", "List"]].map(([id, l]) => (
                  <button key={id} className={`seg-btn ${mode === id ? "on" : ""}`}
                    style={mode === id ? { background: theme.accent, borderColor: theme.accent, color: "var(--onAccent)" } : undefined}
                    onClick={() => setMode(id)}>{l}</button>
                ))}
              </div>
              <Btn variant="primary" size="sm" icon={Plus} onClick={() => setEditor(eventBlank())}>New event</Btn>
            </div>
          } />

        <div className="next7">
          <div className="next7-h"><BellRing size={13} /> Next 7 days</div>
          {!next7.length ? (
            <span className="next7-none">Nothing in the coming week.</span>
          ) : (
            <div className="next7-list">
              {next7.map((e) => {
                const inDays = dayDiff(e.date, t);
                return (
                  <button key={e.id} className="next7-chip" style={{ borderColor: `${e.color}66` }} onClick={() => setEditor(e)}>
                    <i style={{ background: e.color }} />
                    <span className="next7-when mono">{inDays === 0 ? "Today" : inDays === 1 ? "Tomorrow" : fmtShort(e.date)}{e.time ? ` · ${fmtTime(e.time)}` : ""}</span>
                    <span className="next7-t">{e.title}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {mode === "month" ? (
          <>
            <div className="cal-bar">
              <IconBtn icon={ChevronLeft} label="Previous month" onClick={() => shift(-1)} />
              <h4 className="cal-month">{monthName}</h4>
              <IconBtn icon={ChevronRight} label="Next month" onClick={() => shift(1)} />
              <button className="link" onClick={() => { const d = new Date(); setCursor({ y: d.getFullYear(), m: d.getMonth() }); }}>This month</button>
            </div>
            <div className="cal-dow">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d}>{d}</span>)}</div>
            <div className="cal-grid">
              {monthDays.map((d) => {
                const inMonth = parseISO(d).getMonth() === cursor.m;
                const list = byDate[d] || [];
                return (
                  <div key={d} className={`cal-cell ${inMonth ? "" : "out"} ${d === t ? "today" : ""}`}
                    onClick={isMobile ? () => setSheet(d) : undefined}
                    onDoubleClick={isMobile ? undefined : () => setEditor({ ...eventBlank(), date: d })}>
                    <div className="cal-n mono">{parseISO(d).getDate()}</div>
                    {isMobile ? (
                      <div className="cal-dots">
                        {list.slice(0, 4).map((e) => <i key={e.id} style={{ background: e.color }} />)}
                      </div>
                    ) : (
                      <div className="cal-events">
                        {list.slice(0, 3).map((e) => (
                          <button key={e.id} className="cal-ev" style={{ background: `${e.color}22`, color: e.color, borderLeft: `3px solid ${e.color}` }}
                            onClick={() => setEditor(e)} title={`${fmtTime(e.time)} ${e.title}`}>
                            <span className="mono">{e.time ? e.time : "—"}</span> {e.title}
                          </button>
                        ))}
                        {list.length > 3 && <span className="cal-more mono">+{list.length - 3} more</span>}
                      </div>
                    )}
                    <button className="cal-add" onClick={(ev) => { ev.stopPropagation(); setEditor({ ...eventBlank(), date: d }); }} aria-label={`Add event on ${fmtShort(d)}`}><Plus size={12} strokeWidth={3} /></button>
                  </div>
                );
              })}
            </div>
            <p className="cal-hint">{isMobile ? "Tap a day to see what's on it." : "Double-click any day to add something there."}</p>
          </>
        ) : (
          !upcoming.length ? (
            <Empty icon={Calendar} title="Nothing scheduled" body="Add an event and it will appear here and on the dashboard."
              action={<Btn variant="primary" size="sm" icon={Plus} onClick={() => setEditor(eventBlank())}>New event</Btn>} />
          ) : (
            <div className="ev-list">
              {upcoming.map((e) => {
                const inDays = dayDiff(e.date, t);
                return (
                  <button key={e.id} className="ev-row" onClick={() => setEditor(e)}>
                    <span className="ev-bar" style={{ background: e.color }} />
                    <span className="ev-when mono">
                      <b>{fmtShort(e.date)}</b>
                      <small>{e.time ? fmtTime(e.time) : "All day"}</small>
                    </span>
                    <span className="ev-body">
                      <span className="ev-title">{e.title}</span>
                      <span className="ev-meta">
                        <span className="tag" style={{ background: `${e.color}22`, color: e.color }}>{EVENT_KINDS.find((k) => k.id === e.kind)?.label || "Event"}</span>
                        {e.location && <span className="dim"><MapPin size={11} /> {e.location}</span>}
                        {e.remind && <span className="dim"><Bell size={11} /> {e.remindBefore}m before</span>}
                      </span>
                    </span>
                    <span className="ev-in mono dim">{inDays === 0 ? "Today" : inDays === 1 ? "Tomorrow" : `in ${inDays}d`}</span>
                  </button>
                );
              })}
            </div>
          )
        )}
      </Card>

      <ScheduleStats />

      <Modal open={!!sheet} onClose={() => setSheet(null)} title={sheet ? fmtLong(sheet) : ""} width={460}>
        {sheet && (
          <>
            {!(byDate[sheet] || []).length ? (
              <p className="modal-note">Nothing on this day yet.</p>
            ) : (
              <div className="ev-list" style={{ marginBottom: 14 }}>
                {(byDate[sheet] || []).map((e) => (
                  <button key={e.id} className="ev-row" onClick={() => { setSheet(null); setEditor(e); }}>
                    <span className="ev-bar" style={{ background: e.color }} />
                    <span className="ev-when mono"><b>{e.time ? fmtTime(e.time) : "All day"}</b></span>
                    <span className="ev-body"><span className="ev-title">{e.title}</span></span>
                  </button>
                ))}
              </div>
            )}
            <Btn variant="primary" size="lg" icon={Plus} onClick={() => { setEditor({ ...eventBlank(), date: sheet }); setSheet(null); }}>Add to this day</Btn>
          </>
        )}
      </Modal>

      <Modal open={!!editor} onClose={() => setEditor(null)} title={editor?.id ? "Edit event" : "New event"} width={640}>
        {editor && (
          <>
            <Field label="Title"><input className="input" autoFocus value={editor.title} onChange={(e) => setEditor({ ...editor, title: e.target.value })}
              onKeyDown={(e) => e.key === "Enter" && save(editor)} placeholder="Anatomy viva, family dinner, client call…" /></Field>
            <div className="three-col">
              <Field label="Date"><input className="input" type="date" value={editor.date} onChange={(e) => setEditor({ ...editor, date: e.target.value || today() })} /></Field>
              <Field label="Starts"><input className="input" type="time" value={editor.time} onChange={(e) => setEditor({ ...editor, time: e.target.value })} /></Field>
              <Field label="Ends"><input className="input" type="time" value={editor.endTime} onChange={(e) => setEditor({ ...editor, endTime: e.target.value })} /></Field>
            </div>
            <Field label="Kind">
              <div className="pick-row">
                {EVENT_KINDS.map((k) => (
                  <Chip key={k.id} active={editor.kind === k.id} color={k.color}
                    onClick={() => setEditor({ ...editor, kind: k.id, color: k.color })}>{k.label}</Chip>
                ))}
              </div>
            </Field>
            <Field label="Colour" hint="Pick any colour you like — it overrides the kind's default">
              <div className="pick-row">
                {EVENT_COLORS.map((c) => (
                  <button key={c} className={`swatch ${editor.color === c ? "on" : ""}`} style={{ background: c }} onClick={() => setEditor({ ...editor, color: c })} />
                ))}
              </div>
            </Field>
            <div className="two-col">
              <Field label="Where"><input className="input" value={editor.location} onChange={(e) => setEditor({ ...editor, location: e.target.value })} placeholder="Optional" /></Field>
              <Field label="Remind me">
                <div className="remind-row">
                  <button className={`toggle ${editor.remind ? "on" : ""}`} onClick={() => setEditor({ ...editor, remind: !editor.remind })}><i /></button>
                  <select className="input" disabled={!editor.remind} value={editor.remindBefore}
                    onChange={(e) => setEditor({ ...editor, remindBefore: +e.target.value })}>
                    {[5, 10, 15, 30, 60, 120, 1440].map((m) => <option key={m} value={m}>{m >= 1440 ? "A day before" : m >= 60 ? `${m / 60} hour${m > 60 ? "s" : ""} before` : `${m} minutes before`}</option>)}
                  </select>
                </div>
              </Field>
            </div>
            <Field label="Notes"><textarea className="input textarea" rows={3} value={editor.notes} onChange={(e) => setEditor({ ...editor, notes: e.target.value })} placeholder="Anything to bring or prepare" /></Field>
            <div className="modal-actions">
              {editor.id && <Btn variant="danger" icon={Trash2} onClick={() => del(editor.id)}>Delete</Btn>}
              <span className="spacer" />
              <Btn variant="soft" onClick={() => setEditor(null)}>Cancel</Btn>
              <Btn variant="primary" icon={Check} onClick={() => save(editor)}>{editor.id ? "Save changes" : "Add event"}</Btn>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}

function ScheduleStats() {
  const { state, theme } = useApp();
  const ct = useChartTheme();
  const t = today();

  const load = Array.from({ length: 14 }, (_, i) => addDays(t, i)).map((d) => ({
    label: fmtShort(d),
    count: state.events.filter((e) => e.date === d).length,
  }));
  const kinds = EVENT_KINDS.map((k) => ({ name: k.label, color: k.color, value: state.events.filter((e) => e.kind === k.id).length })).filter((x) => x.value);

  if (!state.events.length) return null;

  return (
    <div className="grid-2">
      <Card>
        <SectionTitle icon={BarChart3} title="The fortnight ahead" sub="How many things land on each day" />
        <ChartFrame height={210}>
          <BarChart data={load} margin={{ top: 6, right: 6, left: -30, bottom: 0 }}>
            <CartesianGrid stroke={ct.grid} vertical={false} />
            <XAxis dataKey="label" tick={{ fill: ct.axis, fontSize: 10 }} axisLine={false} tickLine={false} interval={1} />
            <YAxis allowDecimals={false} tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} formatter={(v) => [`${v} event${v === 1 ? "" : "s"}`, "Scheduled"]} cursor={{ fill: ct.grid }} />
            <Bar dataKey="count" fill={theme.accent} radius={[5, 5, 0, 0]} barSize={16} />
          </BarChart>
        </ChartFrame>
      </Card>
      <Card>
        <SectionTitle icon={Activity} title="Kinds of commitment" sub="Everything on the calendar" />
        <ChartFrame height={Math.max(150, kinds.length * 42)}>
          <BarChart data={kinds} layout="vertical" margin={{ top: 4, right: 40, left: 4, bottom: 4 }}>
            <CartesianGrid stroke={ct.grid} horizontal={false} />
            <XAxis type="number" allowDecimals={false} tick={{ fill: ct.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" width={78} tick={{ fill: ct.axis, fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip trigger={TIP_TRIGGER} contentStyle={ct.tip} cursor={{ fill: ct.grid }}
              formatter={(v) => [`${v} on the calendar`, "Scheduled"]} />
            <Bar dataKey="value" radius={[0, 7, 7, 0]} barSize={20}
              label={{ position: "right", fill: ct.axis, fontSize: 11.5 }}>
              {kinds.map((k) => <Cell key={k.name} fill={k.color} />)}
            </Bar>
          </BarChart>
        </ChartFrame>
      </Card>
    </div>
  );
}

/* ========================== 6 · SETTINGS ========================== */

function SettingsModule({ onSignOut, onDelete, onRestore, onRestoreSnapshot, syncing, lastSync, onSyncNow, onChangeCloudPassword, onSendReset, onUseResetCode, onStartTour,
                         onDriveLink, onDriveUnlink, onDriveBackup, onDriveRestore,
                         driveMsg, onClearDriveMsg }) {
  const { state, update, theme, toast } = useApp();
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwErr, setPwErr] = useState("");
  const [delOpen, setDelOpen] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [resetMsg, setResetMsg] = useState(null);
  const [appLockOpen, setAppLockOpen] = useState(false);
  const [sendingReset, setSendingReset] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [rcode, setRcode] = useState("");
  const [rnew, setRnew] = useState("");
  const [rnew2, setRnew2] = useState("");
  const restoreRef = useRef(null);
  const [snaps, setSnaps] = useState(null);
  const [confirmSnap, setConfirmSnap] = useState(null);
  const loadSnaps = useCallback(() => { store.listSnapshots().then(setSnaps); }, []);
  useEffect(() => { loadSnaps(); }, [loadSnaps]);
  const [del, setDel] = useState({ email: "", password: "" });
  const [delErr, setDelErr] = useState("");

  const changePassword = async () => {
    if (cloudOn()) {
      if (!pw.current) return setPwErr("Enter your current password first.");
      if (pw.next.length < 6) return setPwErr("New passwords need at least 6 characters.");
      if (pw.next !== pw.confirm) return setPwErr("The two new passwords don't match.");
      try {
        await onChangeCloudPassword(pw.current, pw.next);
        setPw({ current: "", next: "", confirm: "" });
        setPwErr("");
      } catch (e) { setPwErr(String(e?.message || e)); }
      return;
    }
    if (scramble(pw.current) !== state.account.pass) return setPwErr("Your current password is wrong.");
    if (pw.next.length < 6) return setPwErr("New passwords need at least 6 characters.");
    if (pw.next !== pw.confirm) return setPwErr("The two new passwords don't match.");
    update((s) => ({ ...s, account: { ...s.account, pass: scramble(pw.next) } }));
    setPw({ current: "", next: "", confirm: "" });
    setPwErr("");
    toast("Password changed.");
  };

  const [deleting, setDeleting] = useState(false);
  const confirmDelete = async () => {
    if (del.email.trim().toLowerCase() !== state.account.email)
      return setDelErr("That email doesn't match this account.");
    if (!del.password) return setDelErr("Enter your password to confirm.");
    setDelErr("");
    setDeleting(true);
    try {
      await onDelete(del.password);          // verifies with the server in cloud mode
    } catch (e) {
      setDelErr(String(e?.message || e));
    } finally { setDeleting(false); }
  };

  const counts = {
    prayers: Object.keys(state.prayers).length,
    quran: Object.keys(state.quran).length,
    habits: state.habits.length,
    sleep: Object.keys(state.sleep).length,
    diary: state.diary.length,
    focus: state.study.length,
    events: state.events.length,
  };

  return (
    <div className="stack">
      <Card>
        <SectionTitle icon={Palette} title="App theme" sub={`${APP_THEMES.length} palettes — every diary and focus theme now works app-wide`} />
        <ThemeGrid themes={APP_THEMES} value={state.theme} onChange={(id) => update((s) => ({ ...s, theme: id }))} />
      </Card>

      <Card>
        <SectionTitle icon={Sparkles} title="Show me around"
          sub="A short walk through each part of the app"
          right={<Btn variant="soft" size="sm" icon={ChevronRight} onClick={onStartTour}>Start the tour</Btn>} />
      </Card>

      <Card>
        <SectionTitle icon={Lock} title="Lock the app"
          sub={state.appLock?.enabled
            ? "A four-digit code is needed each time the app opens"
            : "Ask for a four-digit code every time the app opens"}
          right={
            <Btn variant={state.appLock?.enabled ? "soft" : "primary"} size="sm"
              icon={state.appLock?.enabled ? Unlock : Lock}
              onClick={() => setAppLockOpen(true)}>
              {state.appLock?.enabled ? "Remove lock" : "Set a code"}
            </Btn>
          } />
        <p className="modal-note" style={{ marginBottom: 0 }}>
          This covers the whole app, not just the diary. It keeps a passer-by out — it isn't encryption,
          so treat it as a screen door rather than a safe.
        </p>
      </Card>

      <div className="grid-2">
        <Card>
          <SectionTitle icon={Info} title="What's stored" sub="All of it lives on this device only" />
          <div className="kv">
            {[["Prayer days", counts.prayers], ["Recitation days", counts.quran], ["Habits", counts.habits],
              ["Nights of sleep", counts.sleep], ["Reflections", counts.diary], ["Focus sessions", counts.focus], ["Events", counts.events]].map(([k, v]) => (
              <div key={k}><span>{k}</span><b className="mono">{v}</b></div>
            ))}
          </div>
        </Card>

        {!state.account.guest && <Card>
          <SectionTitle icon={KeyRound} title="Change password" sub="You'll use the new one next time you sign in" />
          <Field label="Current password"><input className="input" type="password" value={pw.current} onChange={(e) => { setPw({ ...pw, current: e.target.value }); setPwErr(""); }} /></Field>
          <div className="two-col">
            <Field label="New password"><input className="input" type="password" value={pw.next} onChange={(e) => { setPw({ ...pw, next: e.target.value }); setPwErr(""); }} /></Field>
            <Field label="Confirm new"><input className="input" type="password" value={pw.confirm} onChange={(e) => { setPw({ ...pw, confirm: e.target.value }); setPwErr(""); }} /></Field>
          </div>
          {pwErr && <div className="alert"><AlertTriangle size={14} />{pwErr}</div>}
          <Btn variant="primary" icon={Check} onClick={changePassword}>Change password</Btn>
        </Card>}
      </div>

      <Card>
        <SectionTitle icon={User} title="Account" sub="Signed in on this device" />
        <div className="acct">
          <span className="acct-av" style={{ background: `linear-gradient(140deg, ${theme.accent}, ${theme.accent2})` }}>
            {state.account.name.slice(0, 1).toUpperCase()}
          </span>
          <div>
            <p className="acct-n">{state.account.name}</p>
            {state.account.email && <p className="acct-e mono">{state.account.email}</p>}
            <p className="acct-s dim">Keeping records since {fmtShort(state.account.created)}</p>
            {cloudOn() && !state.account.guest && (
              <p className="acct-s dim" style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                <Cloud size={12} />
                {syncing ? "Saving…"
                  : lastSync ? `Saved to your account at ${fmtTime(new Date(lastSync).toTimeString().slice(0, 5))}`
                  : "Saved to your account — sign in on any phone"}
                <button className="link" onClick={onSyncNow}>Sync now</button>
              </p>
            )}
            {!cloudOn() && (
              <p className="acct-s dim">
                Recovery code:{" "}
                {showCode
                  ? <b className="mono">{state.account.recovery}</b>
                  : <button className="link" onClick={() => setShowCode(true)}>show</button>}
              </p>
            )}
          </div>
        </div>

        {state.account.guest && (
          <div className="reset-block">
            <div className="reset-head">
              <User size={15} />
              <div>
                <b>You're looking around as a guest.</b>
                <p>Everything you add stays on this phone only. Create an account and it's kept with you —
                   sign in on any phone and it's all there. What you've entered so far comes with you.</p>
              </div>
            </div>
            <Btn variant="primary" icon={Cloud} onClick={onSignOut}>Create an account</Btn>
          </div>
        )}

        {cloudOn() && !state.account.guest && (
          <div className="reset-block">
            <div className="reset-head">
              <KeyRound size={15} />
              <div>
                <b>Forgot your password?</b>
                <p>We'll email a reset link to <span className="mono">{state.account.email}</span>. Open it on this
                   phone, choose a new password, then sign in again.</p>
              </div>
            </div>
            {resetMsg && (
              <div className={`dmsg dmsg-${resetMsg.kind}`}>
                {resetMsg.kind === "err" ? <AlertTriangle size={15} /> : <Check size={15} />}
                <span>{resetMsg.text}</span>
                <button onClick={() => setResetMsg(null)} aria-label="Dismiss"><X size={13} strokeWidth={3} /></button>
              </div>
            )}
            {!codeSent ? (
              <Btn variant="soft" icon={Mail} disabled={sendingReset}
                onClick={async () => {
                  setSendingReset(true);
                  setResetMsg({ kind: "info", text: "Sending…" });
                  try {
                    await onSendReset();
                    setCodeSent(true);
                    setResetMsg({ kind: "ok", text: `Sent. Check ${state.account.email}, spam folder included, and type the six-digit code below.` });
                  } catch (e) {
                    setResetMsg({ kind: "err", text: String(e?.message || e) });
                  } finally { setSendingReset(false); }
                }}>
                {sendingReset ? "Sending…" : "Email me a code"}
              </Btn>
            ) : (
              <>
                <Field label="Six-digit code from the email">
                  <input className="input mono" inputMode="numeric" maxLength={6} value={rcode}
                    onChange={(e) => setRcode(e.target.value.replace(/\D/g, ""))} placeholder="000000" />
                </Field>
                <div className="two-col">
                  <Field label="New password">
                    <input className="input" type="password" value={rnew} onChange={(e) => setRnew(e.target.value)} />
                  </Field>
                  <Field label="Confirm new">
                    <input className="input" type="password" value={rnew2} onChange={(e) => setRnew2(e.target.value)} />
                  </Field>
                </div>
                <div className="row-gap">
                  <Btn variant="primary" icon={Check} disabled={sendingReset}
                    onClick={async () => {
                      if (rcode.length !== 6) return setResetMsg({ kind: "err", text: "The code is six digits." });
                      if (rnew.length < 6) return setResetMsg({ kind: "err", text: "New passwords need at least 6 characters." });
                      if (rnew !== rnew2) return setResetMsg({ kind: "err", text: "The two passwords don't match." });
                      setSendingReset(true);
                      setResetMsg({ kind: "info", text: "Checking the code…" });
                      try {
                        await onUseResetCode(rcode, rnew);
                        setResetMsg({ kind: "ok", text: "Password changed. Use the new one next time you sign in." });
                        setCodeSent(false); setRcode(""); setRnew(""); setRnew2("");
                      } catch (e) {
                        setResetMsg({ kind: "err", text: String(e?.message || e) });
                      } finally { setSendingReset(false); }
                    }}>Set new password</Btn>
                  <Btn variant="soft" onClick={() => { setCodeSent(false); setResetMsg(null); }}>Cancel</Btn>
                </div>
              </>
            )}
          </div>
        )}

        <div className="acct-foot">
          <Btn variant="soft" icon={LogOut} onClick={onSignOut}>{state.account.guest ? "Leave guest mode" : "Sign out"}</Btn>
        </div>
      </Card>

      <Card>
        <SectionTitle icon={ShieldCheck} title="Backup file" sub="A file you can keep, and load back in later"
          right={
            <div className="row-gap">
              <Btn variant="soft" size="sm" icon={Check} onClick={() => { downloadBackup(state); toast("Backup saved to your downloads."); }}>Save a backup</Btn>
              <Btn variant="soft" size="sm" icon={History} onClick={() => restoreRef.current?.click()}>Restore</Btn>
            </div>
          } />
        <p className="modal-note" style={{ marginBottom: 0 }}>
          Your records are already saved to your account, so this is a spare copy you keep yourself — useful if
          you ever want your data outside the app. Save it to Drive or email it to yourself.
        </p>
        <input ref={restoreRef} type="file" accept="application/json,.json" hidden onChange={async (ev) => {
          const f = ev.target.files?.[0];
          ev.target.value = "";
          if (!f) return;
          try {
            const parsed = JSON.parse(await f.text());
            if (!parsed || typeof parsed !== "object" || !parsed.account)
              return toast("That file doesn't look like an OutputLab backup.");
            onRestore(parsed);
          } catch {
            toast("That file couldn't be read.");
          }
        }} />
      </Card>

      <Card>
        <SectionTitle icon={History} title="Restore points" sub="Saved automatically, once a day"
          right={<Btn variant="soft" size="sm" icon={RotateCcw} onClick={loadSnaps}>Refresh</Btn>} />
        {!snaps ? (
          <p className="modal-note" style={{ marginBottom: 0 }}>Checking…</p>
        ) : !snaps.length ? (
          <p className="modal-note" style={{ marginBottom: 0 }}>
            No restore points yet — the first one is saved after a day of use.
          </p>
        ) : (
          <>
            <div className="snaps">
              {snaps.map((sn) => (
                <div className="snap" key={sn.key}>
                  <div>
                    <b className="mono">{fmtLong(sn.date)}</b>
                    <span className="dim">
                      {sn.counts.prayers} prayer days · {sn.counts.diary} reflections ·
                      {" "}{sn.counts.habits} habits · {sn.counts.focus} sessions
                    </span>
                  </div>
                  <Btn variant="soft" size="sm" icon={Undo2}
                    onClick={() => { if (sn.key !== confirmSnap) return setConfirmSnap(sn.key); onRestoreSnapshot(sn.key); setConfirmSnap(null); }}>
                    {confirmSnap === sn.key ? "Tap again to confirm" : "Roll back"}
                  </Btn>
                </div>
              ))}
            </div>
            <p className="modal-note" style={{ margin: "12px 0 0" }}>
              Rolling back replaces today's records with that day's.
            </p>
          </>
        )}
      </Card>

      <Card className="danger-card">
        <SectionTitle icon={AlertTriangle} title="Delete account" sub="Removes the account and every record above. This can't be undone."
          right={<Btn variant="danger" size="sm" icon={Trash2} onClick={() => { setDel({ email: "", password: "" }); setDelErr(""); setDelOpen(true); }}>Delete account</Btn>} />
      </Card>

      <AppLockModal open={appLockOpen} onClose={() => setAppLockOpen(false)} />

      <Modal open={delOpen} onClose={() => setDelOpen(false)} title="Delete this account">
        <p className="modal-note">
          This removes <b>{counts.prayers} prayer days, {counts.diary} reflections, {counts.habits} habits,
          {" "}{counts.focus} focus sessions</b> and everything else — from this phone, permanently.
          {cloudOn()
            ? `Your account and everything in it are removed from the server straight away. A copy stays on this phone for ${TRASH_DAYS} days, so you can undo it from the sign-in screen — after that it's gone for good.`
            : `It's kept on this phone for ${TRASH_DAYS} days first, so you can undo it from the sign-in screen — after that it's erased for good.`}
        </p>
        <div className="rescue">
          <ShieldCheck size={15} />
          <span>Save a backup first and you can load it all back later.</span>
          <button className="link" onClick={() => { downloadBackup(state); toast("Backup saved to your downloads."); }}>Save a backup</button>
        </div>
        <Field label="Email"><input className="input" value={del.email} onChange={(e) => { setDel({ ...del, email: e.target.value }); setDelErr(""); }} placeholder={state.account.email} /></Field>
        <Field label="Password"><input className="input" type="password" value={del.password} onChange={(e) => { setDel({ ...del, password: e.target.value }); setDelErr(""); }} /></Field>
        {delErr && <div className="alert"><AlertTriangle size={14} />{delErr}</div>}
        <div className="modal-actions">
          <span className="spacer" />
          <Btn variant="soft" onClick={() => setDelOpen(false)}>Keep my account</Btn>
          <Btn variant="danger" icon={Trash2} onClick={confirmDelete} disabled={deleting}>{deleting ? "Deleting…" : "Delete permanently"}</Btn>
        </div>
      </Modal>
    </div>
  );
}

function AppLockModal({ open, onClose }) {
  const { state, update, toast } = useApp();
  const [pin, setPin] = useState("");
  const [confirm, setConfirm] = useState("");
  const [err, setErr] = useState("");
  useEffect(() => { if (open) { setPin(""); setConfirm(""); setErr(""); } }, [open]);
  const on = state.appLock?.enabled;

  const enable = () => {
    if (!/^\d{4}$/.test(pin)) return setErr("The code has to be four digits.");
    if (pin !== confirm) return setErr("The two codes don't match.");
    update((s) => ({ ...s, appLock: { enabled: true, pin: pinHash(pin) } }));
    toast("App locked. You'll need the code next time it opens.");
    onClose();
  };
  const disable = () => {
    if (!pinMatches(state.appLock.pin, pin)) return setErr("That code is wrong.");
    update((s) => ({ ...s, appLock: { enabled: false, pin: "" } }));
    toast("App lock removed.");
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={on ? "Remove the app lock" : "Lock the app"}>
      {on ? (
        <>
          <p className="modal-note">Enter the current code to stop asking for it.</p>
          <Field label="Current code">
            <input className="input mono" type="password" inputMode="numeric" maxLength={4} value={pin}
              onChange={(e) => { setPin(e.target.value.replace(/\D/g, "")); setErr(""); }} />
          </Field>
          {err && <div className="alert"><AlertTriangle size={14} />{err}</div>}
          <div className="modal-actions"><span className="spacer" />
            <Btn variant="soft" onClick={onClose}>Cancel</Btn>
            <Btn variant="danger" icon={Unlock} onClick={disable}>Remove lock</Btn></div>
        </>
      ) : (
        <>
          <p className="modal-note">Pick a four-digit code. It's asked for every time the app opens.</p>
          <div className="two-col">
            <Field label="Code">
              <input className="input mono" type="password" inputMode="numeric" maxLength={4} value={pin}
                onChange={(e) => { setPin(e.target.value.replace(/\D/g, "")); setErr(""); }} />
            </Field>
            <Field label="Confirm code">
              <input className="input mono" type="password" inputMode="numeric" maxLength={4} value={confirm}
                onChange={(e) => { setConfirm(e.target.value.replace(/\D/g, "")); setErr(""); }} />
            </Field>
          </div>
          {err && <div className="alert"><AlertTriangle size={14} />{err}</div>}
          <div className="modal-actions"><span className="spacer" />
            <Btn variant="soft" onClick={onClose}>Cancel</Btn>
            <Btn variant="primary" icon={Lock} onClick={enable}>Lock the app</Btn></div>
        </>
      )}
    </Modal>
  );
}

const TOUR = [
  { tab: "home", icon: LayoutDashboard, title: "Welcome to OutputLab",
    body: "Five things worth keeping track of, in one place. This takes about a minute — you can leave it any time." },
  { tab: "home", icon: Activity, title: "Your day, at a glance",
    body: "The ring is how today is going across everything. The web below shows which areas you're keeping up, and which have slipped." },
  { tab: "salah", icon: Sunrise, title: "Salah & Quran",
    body: "Tap how each prayer was offered — jamaat, solo, qaza or missed. Tap again to clear it. Your streak counts days where all five were jamaat or solo." },
  { tab: "salah", icon: BookOpen, title: "Recitation",
    body: "Count in pages, ruku or juz — whichever you think in. They all feed the same daily goal, so it doesn't matter which you use." },
  { tab: "habits", icon: ListChecks, title: "Habits & sleep",
    body: "Add a habit, tick it each day, tap it to see its own history and streak. Sleep takes hours or just the times, and several stretches a night if that's how you sleep." },
  { tab: "diary", icon: PenLine, title: "A diary that locks",
    body: "Write reflections with formatting, moods and tags, and put a four-digit code on the whole thing. Nobody else can read it." },
  { tab: "focus", icon: Hourglass, title: "Focus",
    body: "Set the timer, pick what you're working on, and every session lands in your weekly total. Stopping early still logs what you finished." },
  { tab: "schedule", icon: CalendarDays, title: "Schedule",
    body: "Events, meetings and reminders. The next seven days sit at the top, and anything in the next three shows on your dashboard." },
  { tab: "settings", icon: SettingsIcon, title: "Yours to set up",
    body: "Forty themes, a lock for the whole app, backups and restore points. Your records are saved to your account, so a new phone gets everything back." },
];

function TourOverlay({ step, onNext, onBack, onDone }) {
  const s = TOUR[step];
  const Icon = s.icon;
  const last = step === TOUR.length - 1;
  return (
    <div className="tour">
      <div className="tour-card">
        <div className="tour-head">
          <span className="tour-ico"><Icon size={18} strokeWidth={2} /></span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </div>
          <button className="tour-x" onClick={onDone} aria-label="Skip the tour"><X size={16} /></button>
        </div>
        <div className="tour-foot">
          <div className="tour-dots">
            {TOUR.map((_, i) => <i key={i} className={i === step ? "on" : ""} />)}
          </div>
          <div className="row-gap">
            {step > 0 && <Btn variant="soft" size="sm" onClick={onBack}>Back</Btn>}
            <Btn variant="primary" size="sm" icon={last ? Check : ChevronRight} onClick={last ? onDone : onNext}>
              {last ? "Start using it" : "Next"}
            </Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================== SHELL ============================= */

const NAV = [
  { id: "home", label: "Dashboard", short: "Home", icon: LayoutDashboard },
  { id: "salah", label: "Salah & Quran", short: "Salah", icon: Sunrise },
  { id: "habits", label: "Habits & Sleep", short: "Habits", icon: ListChecks },
  { id: "diary", label: "Diary", short: "Diary", icon: PenLine },
  { id: "focus", label: "Focus", short: "Focus", icon: Hourglass },
  { id: "schedule", label: "Schedule", short: "Events", icon: CalendarDays },
  { id: "settings", label: "Settings", short: "Settings", icon: SettingsIcon },
];

function Header() {
  const { state } = useApp();
  const t = today();
  const hour = new Date().getHours();
  const greet = hour < 5 ? "Still awake" : hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : hour < 21 ? "Good evening" : "Good night";

  return (
    <header className="hdr">
      <div className="hdr-top">
        <div className="hdr-welcome">
          <h1 className="hdr-h1">{greet}, {state.account.name.split(" ")[0]}</h1>
        </div>
        <div className="hdr-date mono"><Calendar size={14} /> {fmtLong(t)}</div>
      </div>
    </header>
  );
}

function Upcoming({ go }) {
  const { state } = useApp();
  const t = today();
  const soon = useMemo(
    () => state.events
      .filter((e) => e.date >= t && dayDiff(e.date, t) <= 3)
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)),
    [state.events, t]
  );

  return (
    <div className="upcoming">
      <div className="upcoming-l"><BellRing size={14} /> Next three days</div>
      {!soon.length ? (
        <button className="upcoming-empty" onClick={() => go("schedule")}>Nothing scheduled — add something</button>
      ) : (
        <div className="upcoming-scroll">
          {soon.map((e) => {
            const d = dayDiff(e.date, t);
            return (
              <button key={e.id} className="up-chip" onClick={() => go("schedule")} style={{ borderColor: `${e.color}66` }}>
                <i style={{ background: e.color }} />
                <span className="up-when mono">{d === 0 ? "Today" : d === 1 ? "Tomorrow" : fmtShort(e.date)} · {fmtTime(e.time)}</span>
                <span className="up-t">{e.title}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Nav({ tab, go }) {
  const { theme } = useApp();
  return (
    <nav className="nav">
      <div className="nav-brand"><span className="logo sm"><Mark size={18} /></span><span className="nav-brand-t">{APP_NAME}</span></div>
      <div className="nav-items">
        {NAV.map(({ id, label, icon: Icon }) => (
          <button key={id} className={`nav-btn ${tab === id ? "on" : ""}`} onClick={() => go(id)}
            style={tab === id ? { background: `${theme.accent}1E`, color: theme.accent } : undefined}>
            <Icon size={17} strokeWidth={2.1} />
            <span>{label}</span>
            {tab === id && <i className="nav-mark" style={{ background: theme.accent }} />}
          </button>
        ))}
      </div>
      <p className="nav-foot">Everything stays on this device.</p>
    </nav>
  );
}

/* ============================== APP =============================== */

export default function App() {
  const [state, setState] = useState(null);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState("home");
  const [toasts, setToasts] = useState([]);
  const [justDeleted, setJustDeleted] = useState(false);
  const [trash, setTrash] = useState(null);
  const [locked, setLocked] = useState(false);
  const [tourStep, setTourStep] = useState(-1);
  const [driveMsg, setDriveMsg] = useState(null);
  const [cloud, setCloud] = useState(null);     // { token, refresh, userId, email }
  const [syncing, setSyncing] = useState(false);
  const pushRef = useRef(null);
  const syncSafeRef = useRef(false);   // true only after a confirmed read
  const remoteWeightRef = useRef(0);   // how much the server held when we read it
  const [syncSafe, setSyncSafe] = useState(false);
  const stateRef = useRef(null);
  const cloudRef = useRef(null);
  const [lastSync, setLastSync] = useState(0);
  const snapRef = useRef(null);
  const fired = useRef(new Set());

  useEffect(() => {
    let alive = true;
    (async () => {
      const saved = await store.get();
      if (!alive) return;
      const merged = { ...freshState(), ...(saved || {}) };
      if (merged.account && !merged.account.recovery) merged.account = { ...merged.account, recovery: makeCode() };
      const sleep = {};
      Object.entries(merged.sleep || {}).forEach(([d, v]) => { sleep[d] = Array.isArray(v) ? v : [{ id: `${d}-0`, ...v }]; });
      setState({ ...merged, sleep });
      store.peekTrash().then((t) => { if (alive) setTrash(t); });
      if (merged.appLock?.enabled && merged.session) setLocked(true);

      if (cloudOn()) {
        loadSession().then(async (sess) => {
          if (!alive || !sess?.refresh_token) return;
          try {
            const fresh = await cloudRefresh(sess.refresh_token);
            if (!alive) return;
            await adoptSession(fresh, null, { silent: true });
          } catch {
            await clearSession();          // expired — the user signs in again
          }
        });
      }
      setReady(true);
    })();
    return () => { alive = false; };
  }, []);


  // Single place that writes to the server, so the timer, the manual button
  // and the flush-on-close path all behave identically.
  const pushNow = useCallback(async (st, c) => {
    const snap = st || stateRef.current;
    const cc = c || cloudRef.current;
    if (!cloudOn() || !cc?.token || !snap?.account) return false;
    // Never write until this session has successfully read the account first.
    if (!syncSafeRef.current) return false;
    // And never let an empty device flatten an account that holds records.
    if (stateWeight(snap) === 0 && remoteWeightRef.current > 0) return false;
    try {
      await cloudPush(cc.token, cc.userId, snap);
      setLastSync(Date.now());
      return true;
    } catch {
      try {
        const fresh = await cloudRefresh(cc.refresh);
        const next = { ...cc, token: fresh.access_token, refresh: fresh.refresh_token || cc.refresh };
        cloudRef.current = next;
        setCloud(next);
        await saveSession({ refresh_token: next.refresh });
        await cloudPush(next.token, next.userId, snap);
        setLastSync(Date.now());
        return true;
      } catch { return false; }
    }
  }, []);


  const syncNow = async () => {
    if (!cloudOn()) return toast("Cloud accounts aren't switched on.");
    setSyncing(true);
    const ok = await pushNow();
    setSyncing(false);
    toast(ok ? "Everything is saved to your account." : "Couldn't reach the server — it'll retry.");
  };

  // debounced persistence
  const saveRef = useRef(null);
  useEffect(() => {
    if (!ready || !state) return;
    clearTimeout(saveRef.current);
    saveRef.current = setTimeout(() => {
      store.set(state);
      if (cloud?.token && state.account) {
        clearTimeout(pushRef.current);
        pushRef.current = setTimeout(() => { pushNow(state, cloud); }, 600);
      }
      const stamp = `${state.account?.email || ""}:${today()}`;
      if (state.account && snapRef.current !== stamp) {
        snapRef.current = stamp;
        store.snapshot(state);
      }
    }, 500);
    return () => clearTimeout(saveRef.current);
  }, [state, ready, cloud, pushNow]);

  useEffect(() => { stateRef.current = state; }, [state]);
  useEffect(() => { cloudRef.current = cloud; }, [cloud]);

  // Android kills the webview when you swipe the app away — push before that
  useEffect(() => {
    if (!cloudOn()) return;
    const flush = () => {
      if (document.visibilityState === "hidden") pushNow();
    };
    document.addEventListener("visibilitychange", flush);
    window.addEventListener("pagehide", flush);
    return () => {
      document.removeEventListener("visibilitychange", flush);
      window.removeEventListener("pagehide", flush);
    };
  }, [pushNow]);

  const update = useCallback((fn) => setState((s) => fn(s)), []);
  const toast = useCallback((msg) => {
    const id = uid();
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3400);
  }, []);

  // If the first read failed, keep trying quietly — once it lands, saving resumes.
  useEffect(() => {
    if (!cloudOn() || syncSafe || !cloud?.token) return;
    const id = setInterval(async () => {
      try {
        const remote = await cloudPull(cloud.token, cloud.userId);
        syncSafeRef.current = true;
        setSyncSafe(true);
        remoteWeightRef.current = stateWeight(remote?.data);
        if (remote?.data) {
          setState((local) => ({ ...freshState(), ...remote.data, session: true,
            cachedFor: local?.cachedFor, account: local?.account }));
          toast("Reconnected — your records are here.");
        } else {
          toast("Reconnected.");
        }
      } catch { /* still offline; try again shortly */ }
    }, 15000);
    return () => clearInterval(id);
  }, [syncSafe, cloud?.token, cloud?.userId, toast]);

  const theme = useMemo(
    () => APP_THEMES.find((t) => t.id === state?.theme) || APP_THEMES.find((t) => t.id === DEFAULT_THEME_ID) || APP_THEMES[0],
    [state?.theme]
  );

  // reminder engine
  useEffect(() => {
    if (!state?.events?.length) return;
    const check = () => {
      const now = new Date();
      state.events.forEach((e) => {
        if (!e.remind || !e.time) return;
        const [h, m] = e.time.split(":").map(Number);
        const at = parseISO(e.date); at.setHours(h, m, 0, 0);
        const due = at.getTime() - (e.remindBefore || 30) * 60000;
        const key = `${e.id}:${e.date}:${e.time}`;
        if (now.getTime() >= due && now.getTime() < at.getTime() && !fired.current.has(key)) {
          fired.current.add(key);
          toast(`${e.title} — ${fmtTime(e.time)}, in about ${Math.max(1, Math.round((at - now) / 60000))} minutes.`);
        }
      });
    };
    check();
    const i = setInterval(check, 20000);
    return () => clearInterval(i);
  }, [state?.events, toast]);

  const signOut = async () => {
    if (state?.account?.guest) {
      setState((st) => ({ ...st, session: false, account: null }));
      setTab("home");
      return;
    }
    if (cloudOn()) {
      await pushNow();                    // make sure nothing unsaved is lost
      await clearSession();
      setCloud(null);
      syncSafeRef.current = false;
      setSyncSafe(false);
      // Keep the records on the device, stamped with whose they are. That way
      // signing back in works even with no signal, and a different account
      // signing in on this phone can never inherit them.
      setState((st) => ({ ...st, session: false, cachedFor: st.account?.email || "" }));
    } else {
      update((s) => ({ ...s, session: false }));
    }
    setTab("home");
  };
  const deleteAccount = async (password) => {
    if (cloudOn()) {
      // prove it's really them before destroying anything
      const sess = await cloudSignIn(state.account.email, password);
      const token = sess?.access_token;
      if (!token) throw new Error("That password is wrong.");
      try {
        await cloudCall("/rest/v1/rpc/delete_own_account", { method: "POST", body: "{}" }, token);
      } catch {
        // if the helper isn't installed, at least remove their data
        await cloudCall(`/rest/v1/app_state?user_id=eq.${cloud?.userId || sess.user.id}`,
          { method: "DELETE", headers: { Prefer: "return=minimal" } }, token);
      }
      await clearSession();
      setCloud(null);
    }
    await store.trash(state);      // recoverable on this phone for TRASH_DAYS
    await store.wipe();
    fired.current.clear();
    setState(freshState());
    setTab("home");
    setJustDeleted(true);
    toast("Account deleted. Everything has been cleared.");
  };

  // Takes a Supabase session, pulls whatever is stored for that account and
  // merges it with what's on this device. Newer wins; photos stay local.
  const adoptSession = useCallback(async (sess, nameHint, opts = {}) => {
    const userId = sess?.user?.id;
    const email = sess?.user?.email;
    if (!sess?.access_token || !userId) throw new Error("That sign-in didn't return a valid session.");

    setSyncing(true);
    try {
      await saveSession({ refresh_token: sess.refresh_token });
      setCloud({ token: sess.access_token, refresh: sess.refresh_token, userId, email });

      // A failed request and an empty account look identical unless we track
      // them apart. Confusing the two is how a fresh phone can overwrite a
      // full account with nothing, so nothing is written until this is true.
      let remote = null, pulled = false;
      try {
        remote = await cloudPull(sess.access_token, userId);
        pulled = true;
      } catch {
        pulled = false;
      }
      syncSafeRef.current = pulled;
      setSyncSafe(pulled);
      remoteWeightRef.current = pulled ? stateWeight(remote?.data) : 0;

      setState((local) => {
        const base = freshState();
        const name = nameHint || sess.user?.user_metadata?.name || remote?.data?.account?.name || email.split("@")[0];
        const sameUser = !local?.cachedFor || local.cachedFor === email;
        const hasLocal = sameUser && (local?.account || local?.diary?.length || Object.keys(local?.prayers || {}).length);

        const chosen = remote?.data
          ? { ...base, ...remote.data }
          : hasLocal ? { ...base, ...local } : base;

        return { ...chosen, session: true, cachedFor: email,
          account: { name, email, created: chosen.account?.created || today() } };
      });

      if (!pulled) {
        toast("Signed in, but couldn't reach your records. Nothing will be saved over them until it connects.");
      } else if (!opts.silent) {
        toast(remote?.data ? "Signed in — your records are here." : "Signed in.");
      }
      setJustDeleted(false);
      setTab("home");
    } finally { setSyncing(false); }
  }, [toast]);

  const sendResetEmail = async () => {
    if (!state.account?.email) throw new Error("There's no email on this account.");
    await cloudResetEmail(state.account.email);   // errors bubble up to the button
  };

  const useResetCode = async (code, next) => {
    const sess = await cloudVerifyRecovery(state.account.email, code);
    if (!sess?.access_token) throw new Error("That code isn't valid or has expired.");
    await cloudUpdatePassword(sess.access_token, next);
  };

  const changeCloudPassword = async (current, next) => {
    if (!cloud?.token) throw new Error("You're not signed in.");
    // confirm the current password really is theirs before changing it
    let sess;
    try { sess = await cloudSignIn(state.account.email, current); }
    catch { throw new Error("Your current password is wrong."); }
    await cloudUpdatePassword(sess.access_token, next);
    toast("Password changed.");
  };

  // The tour drives the real tabs, so people see the actual screens
  const goTour = (i) => {
    if (i < 0 || i >= TOUR.length) return;
    setTourStep(i);
    setTab(TOUR[i].tab);
  };
  const endTour = () => {
    setTourStep(-1);
    update((st) => ({ ...st, tourDone: true }));
  };

  const startGuest = () => {
    setState((st) => ({
      ...(st?.account ? st : freshState()),
      session: true,
      account: { name: "Guest", email: "", created: today(), guest: true },
    }));
    setJustDeleted(false);
    setTab("home");
    toast("Looking around as a guest. Nothing is saved to an account.");
  };

  const undelete = async () => {
    const t = await store.peekTrash();
    if (!t) return toast("That recovery window has closed.");
    const merged = { ...freshState(), ...t.state, session: true };
    fired.current.clear();
    setState(merged);
    await store.emptyTrash();
    setTrash(null);
    setJustDeleted(false);
    setTab("home");
    toast("Account recovered. Everything is back.");
  };

  const forgetTrash = async () => {
    await store.emptyTrash();
    setTrash(null);
    toast("Deleted account erased for good.");
  };

  const restoreSnapshot = async (key) => {
    const snap = await store.readSnapshot(key);
    if (!snap) return toast("That restore point couldn't be read.");
    const merged = { ...freshState(), ...snap, session: true };
    fired.current.clear();
    setState(merged);
    setTab("home");
    toast("Restored.");
  };

  const driveLink = async () => {
    setDriveMsg({ kind: "info", text: "Opening the Google account picker…" });
    try {
      const email = await driveSignIn();
      setDriveMsg({ kind: "info", text: `Signed in as ${email}. Uploading first backup…` });
      await driveUpload(state);
      update((st) => ({ ...st, drive: { ...st.drive, email, lastBackup: Date.now() } }));
      setDriveMsg({ kind: "ok", text: `Linked to ${email}. First backup saved.` });
      toast("Google Drive linked.");
    } catch (e) {
      // shown in the card, not a toast, so it can be read and screenshotted
      setDriveMsg({ kind: "err", text: e?.message || String(e) || "Couldn't link Google Drive." });
    }
  };

  const driveUnlink = async () => {
    await driveSignOut();
    update((st) => ({ ...st, drive: { email: "", lastBackup: 0, auto: true } }));
    toast("Drive unlinked. The backup file stays in your Drive.");
  };

  const driveBackup = async (quiet = false) => {
    try {
      await driveUpload(state);
      update((st) => ({ ...st, drive: { ...st.drive, lastBackup: Date.now() } }));
      if (!quiet) setDriveMsg({ kind: "ok", text: "Backed up to your Drive." });
      return true;
    } catch (e) {
      if (!quiet) setDriveMsg({ kind: "err", text: e?.message || String(e) || "Backup failed." });
      return false;
    }
  };

  const driveRestore = async () => {
    try {
      const found = await driveDownload();
      if (!found) { setDriveMsg({ kind: "err", text: "No backup found in that Google account." }); return; }
      const merged = { ...freshState(), ...found.data, session: true };
      if (merged.account && !merged.account.recovery) merged.account.recovery = makeCode();
      fired.current.clear();
      setState(merged);
      setJustDeleted(false);
      setTab("home");
      setDriveMsg({ kind: "ok", text: `Restored from ${fmtShort(iso(new Date(found.modifiedTime)))}.` });
      toast("Restored from Drive.");
    } catch (e) {
      setDriveMsg({ kind: "err", text: e?.message || String(e) || "Couldn't restore from Drive." });
    }
  };

  // quiet daily upload once linked
  useEffect(() => {
    if (!ready || !state?.account || !state.drive?.email || !state.drive.auto) return;
    if (Date.now() - (state.drive.lastBackup || 0) < 86400000) return;
    const id = setTimeout(() => { driveBackup(true); }, 6000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, state?.account, state?.drive?.email, state?.drive?.auto, state?.drive?.lastBackup]);

  const restoreBackup = (parsed) => {
    const merged = { ...freshState(), ...parsed, session: true };
    if (merged.account && !merged.account.recovery) merged.account.recovery = makeCode();
    fired.current.clear();
    setState(merged);
    setJustDeleted(false);
    setTab("home");
    toast("Backup restored.");
  };

  useEffect(() => {
    if (!ready || !state?.session || state.tourDone || locked) return;
    if (tourStep !== -1) return;
    const id = setTimeout(() => goTour(0), 700);   // let the app settle first
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, state?.session, state?.tourDone, locked]);

  if (!ready || !state) {
    return (
      <div className="boot"><style>{CSS}</style><div className="boot-ring" /><p>Opening your record…</p></div>
    );
  }

  const cssVars = {
    "--bg": theme.bg, "--surface": theme.surface, "--surface2": theme.surface2,
    "--border": theme.border, "--text": theme.text, "--muted": theme.muted,
    "--accent": theme.accent, "--accent2": theme.accent2,
    "--shadow": theme.dark ? "0 20px 48px rgba(0,0,0,.42)" : "0 18px 40px rgba(15,23,42,.10)",
    "--onAccent": theme.dark ? "#07090C" : "#FFFFFF",
    colorScheme: theme.dark ? "dark" : "light",
  };

  const ctx = { state, update, theme, toast };

  if (!state.account || !state.session) {
    return (
      <AppCtx.Provider value={ctx}>
        <div className="ar-app" style={cssVars}>
          <style>{CSS}</style>
          <AuthScreen
            account={state.account}
            justDeleted={justDeleted}
            trash={trash}
            onUndelete={undelete}
            onCloudAuth={adoptSession}
            onGuest={startGuest}
            onRestore={restoreBackup}
            onSignup={(acc) => { setJustDeleted(false); update((s) => ({ ...s, account: acc, session: true })); }}
            onLogin={() => update((s) => ({ ...s, session: true }))}
          />
          <Toasts list={toasts} />
        </div>
      </AppCtx.Provider>
    );
  }

  return (
    <AppCtx.Provider value={ctx}>
      <div className="ar-app" style={cssVars}>
        <style>{CSS}</style>
        {locked && state.appLock?.enabled ? <AppLockGate onUnlock={() => setLocked(false)} /> : <>
        <div className="shell">
          <Nav tab={tab} go={setTab} />
          <main className="main">
            <Header />
            <div className="page">
              {tab === "home" && <Dashboard go={setTab} />}
              {tab === "salah" && <SalahModule />}
              {tab === "habits" && <HabitsModule />}
              {tab === "diary" && <DiaryModule />}
              {tab === "focus" && <FocusModule />}
              {tab === "schedule" && <ScheduleModule />}
              {tab === "settings" && <SettingsModule
                  onSignOut={signOut} onDelete={deleteAccount}
                  onRestore={restoreBackup} onRestoreSnapshot={restoreSnapshot}
                  syncing={syncing} lastSync={lastSync} onSyncNow={syncNow}
                  onChangeCloudPassword={changeCloudPassword} onSendReset={sendResetEmail} onUseResetCode={useResetCode} onStartTour={() => goTour(0)}
                  onDriveLink={driveLink} onDriveUnlink={driveUnlink}
                  onDriveBackup={driveBackup} onDriveRestore={driveRestore}
                  driveMsg={driveMsg} onClearDriveMsg={() => setDriveMsg(null)} />}
            </div>
          </main>
        </div>
        <div className="tabbar">
          {NAV.map(({ id, short, icon: Icon }) => (
            <button key={id} className={`tab ${tab === id ? "on" : ""}`} onClick={() => setTab(id)}
              style={tab === id ? { color: theme.accent } : undefined}>
              <Icon size={19} strokeWidth={2.1} />
              <span>{short}</span>
            </button>
          ))}
        </div>
        {tourStep >= 0 && (
          <TourOverlay step={tourStep} onNext={() => goTour(tourStep + 1)}
            onBack={() => goTour(tourStep - 1)} onDone={endTour} />
        )}
        </>}
        <Toasts list={toasts} />
      </div>
    </AppCtx.Provider>
  );
}

function Toasts({ list }) {
  return (
    <div className="toasts">
      {list.map((t) => (
        <div className="toast" key={t.id}><Sparkles size={14} /><span>{t.msg}</span></div>
      ))}
    </div>
  );
}

/* ============================== STYLE ============================= */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

.ar-app, .boot {
  --r: 16px;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: var(--bg, #0A0C10); color: var(--text, #E9EEF5);
  min-height: 100vh; overflow-x: hidden; -webkit-font-smoothing: antialiased;
  -webkit-text-size-adjust: 100%;
}
.ar-app *, .boot * { box-sizing: border-box; }
.ar-app button { font-family: inherit; cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
.ar-app img { max-width: 100%; }
.ar-app h1,.ar-app h2,.ar-app h3,.ar-app h4,.ar-app p,.ar-app ul { margin: 0; }
.ar-app :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 8px; }
.mono, .num { font-family: 'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace; font-variant-numeric: tabular-nums; }
.dim { color: var(--muted); }
.nowrap { white-space: nowrap; }
.right { text-align: right; }
.spacer { flex: 1; }
.eyebrow { font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); font-weight: 600; }

/* boot */
.boot { display: grid; place-content: center; justify-items: center; gap: 16px; }
.boot p { color: #8593A5; font-size: 13px; }
.boot-ring { width: 34px; height: 34px; border-radius: 50%; border: 2.5px solid rgba(255,255,255,.12); border-top-color: #6D8BFF; animation: spin .9s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

/* layout */
.shell { display: grid; grid-template-columns: 236px 1fr; min-height: 100vh; min-height: 100dvh; }
.main { min-width: 0; display: flex; flex-direction: column; }
.page { padding: 0 28px 40px; }
.stack { display: flex; flex-direction: column; gap: 18px; }
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 18px; }
.grid-4 { display: grid; grid-template-columns: repeat(4,1fr); gap: 18px; }
.row-gap { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.row-between { display: flex; align-items: center; justify-content: space-between; gap: 10px; }

/* nav */
.nav { border-right: 1px solid var(--border); background: var(--surface); padding: 22px 14px; display: flex; flex-direction: column; gap: 22px; position: sticky; top: 0; height: 100vh; height: 100dvh; overflow-y: auto; }
.nav-brand { display: flex; align-items: center; gap: 10px; padding-left: 6px; }
.logo { width: 44px; height: 44px; border-radius: 13px; display: grid; place-items: center; font-family: 'Fraunces', serif; font-weight: 700; font-size: 17px; letter-spacing: .04em; background: linear-gradient(140deg, var(--accent), var(--accent2)); color: var(--onAccent); }
.logo.sm { width: 32px; height: 32px; border-radius: 10px; font-size: 13px; }
.nav-brand-t { font-family: 'Fraunces', serif; font-size: 16px; font-weight: 600; letter-spacing: -.01em; }
.nav-items { display: flex; flex-direction: column; gap: 3px; }
.nav-btn { position: relative; display: flex; align-items: center; gap: 11px; padding: 10px 12px; border: 0; background: transparent; color: var(--muted); border-radius: 11px; font-size: 13.5px; font-weight: 500; text-align: left; transition: background .15s, color .15s; }
.nav-btn:hover { background: var(--surface2); color: var(--text); }
.nav-btn.on { font-weight: 600; }
.nav-mark { position: absolute; left: 0; top: 12px; bottom: 12px; width: 3px; border-radius: 3px; }
.nav-foot { margin-top: auto; font-size: 11px; color: var(--muted); padding-left: 6px; line-height: 1.5; }
.tabbar { display: none; }

/* header */
.hdr { padding: 26px 28px 16px; }
.hdr-top { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.hdr-h1 { font-family: 'Fraunces', serif; font-size: 30px; font-weight: 600; letter-spacing: -.022em; margin-top: 4px; }
.hdr-date { display: flex; align-items: center; gap: 7px; font-size: 12px; color: var(--muted); }
.upcoming { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border: 1px solid var(--border); background: var(--surface); border-radius: 14px; }
.upcoming-l { display: flex; align-items: center; gap: 7px; font-size: 11px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--muted); white-space: nowrap; }
.upcoming-empty { border: 1px dashed var(--border); background: transparent; color: var(--muted); font-size: 12.5px; padding: 6px 12px; border-radius: 999px; }
.upcoming-empty:hover { color: var(--text); border-color: var(--accent); }
.upcoming-scroll { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 2px; }
.up-chip { display: flex; align-items: center; gap: 8px; padding: 7px 12px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface2); color: var(--text); font-size: 12.5px; white-space: nowrap; }
.up-chip i { width: 7px; height: 7px; border-radius: 50%; }
.up-when { font-size: 11px; color: var(--muted); }
.up-t { font-weight: 500; }

/* card */
.card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--r); }
.card-pad { padding: 18px 18px 20px; }
.sec-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; margin-bottom: 14px; flex-wrap: wrap; }
.sec-head-l { display: flex; gap: 11px; align-items: flex-start; }
.sec-ico { width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center; background: var(--surface2); color: var(--accent); flex: none; }
.sec-title { font-size: 15px; font-weight: 650; letter-spacing: -.01em; }
.sec-sub { font-size: 12.5px; color: var(--muted); margin-top: 2px; line-height: 1.45; }

/* buttons */
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 7px; border-radius: 11px; border: 1px solid var(--border); font-weight: 550; transition: .15s; }
.btn-sm { padding: 6px 11px; font-size: 12.5px; }
.btn-md { padding: 9px 15px; font-size: 13.5px; }
.btn-lg { padding: 12px 18px; font-size: 14.5px; width: 100%; }
.btn-ghost { background: transparent; color: var(--text); }
.btn-ghost:hover { background: var(--surface2); }
.btn-soft { background: var(--surface2); color: var(--text); }
.btn-soft:hover { border-color: var(--accent); color: var(--accent); }
.btn-primary { background: var(--accent); border-color: var(--accent); color: var(--onAccent); }
.btn-primary:hover { filter: brightness(1.08); }
.btn-danger { background: transparent; border-color: #EF444455; color: #EF4444; }
.btn-danger:hover { background: #EF444414; }
.icon-btn { width: 32px; height: 32px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface2); color: var(--muted); display: grid; place-items: center; transition: .15s; flex: none; }
.icon-btn:hover { color: var(--accent); border-color: var(--accent); }
.link { background: none; border: 0; color: var(--accent); font-size: 12px; text-decoration: underline; text-underline-offset: 3px; padding: 0; }

/* form */
.field { display: block; margin-bottom: 13px; }
.field-label { display: block; font-size: 11.5px; font-weight: 600; letter-spacing: .03em; text-transform: uppercase; color: var(--muted); margin-bottom: 6px; }
.field-hint { display: block; font-size: 11.5px; color: var(--muted); margin-top: 5px; }
.input { width: 100%; background: var(--bg); border: 1px solid var(--border); color: var(--text); border-radius: 11px; padding: 10px 12px; font-size: 13.5px; font-family: inherit; transition: border-color .15s; }
.input:focus { outline: none; border-color: var(--accent); }
.input::placeholder { color: var(--muted); opacity: .75; }
.input-xs { width: 74px; padding: 5px 8px; font-size: 12.5px; border-radius: 9px; }
.textarea { resize: vertical; line-height: 1.6; }
.input-wrap { position: relative; display: flex; align-items: center; }
.input-wrap .input { padding-left: 36px; }
.input-ico { position: absolute; left: 12px; color: var(--muted); pointer-events: none; }
.input-eye { position: absolute; right: 10px; background: none; border: 0; color: var(--muted); display: grid; place-items: center; }
.two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.three-col { display: grid; grid-template-columns: 1.2fr 1fr 1fr; gap: 12px; }
.alert { display: flex; align-items: center; gap: 8px; background: #EF44441A; border: 1px solid #EF444440; color: #F87171; font-size: 12.5px; padding: 9px 12px; border-radius: 11px; margin-bottom: 12px; }
.pick-row { display: flex; flex-wrap: wrap; gap: 7px; }
.pick { width: 36px; height: 36px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface2); color: var(--muted); display: grid; place-items: center; }
.pick.on { background: var(--bg); }
.swatch { width: 28px; height: 28px; border-radius: 9px; border: 2px solid transparent; }
.swatch.on { border-color: var(--text); transform: scale(1.06); }
.chip { padding: 6px 12px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface2); color: var(--muted); font-size: 12.5px; font-weight: 550; }
.chip-on { color: var(--onAccent); }
.pill { font-size: 11px; color: var(--muted); padding: 4px 9px; border-radius: 999px; background: var(--surface2); border: 1px solid var(--border); display: inline-flex; align-items: center; gap: 5px; }
.toggle { width: 42px; height: 24px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface2); position: relative; flex: none; }
.toggle i { position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%; background: var(--muted); transition: .18s; }
.toggle.on { background: var(--accent); border-color: var(--accent); }
.toggle.on i { left: 20px; background: var(--onAccent); }
.remind-row { display: flex; align-items: center; gap: 10px; }

/* modal */
.modal-wrap { position: fixed; inset: 0; background: rgba(4,6,10,.62); backdrop-filter: blur(4px); display: grid; place-items: center; padding: 20px; z-index: 60; animation: fade .16s ease; }
@keyframes fade { from { opacity: 0; } }
.modal { width: 100%; background: var(--surface); border: 1px solid var(--border); border-radius: 20px; box-shadow: var(--shadow); max-height: 88vh; display: flex; flex-direction: column; }
.modal-head { display: flex; align-items: center; justify-content: space-between; padding: 16px 18px; border-bottom: 1px solid var(--border); }
.modal-head h3 { font-family: 'Fraunces', serif; font-size: 17px; font-weight: 600; }
.modal-body { padding: 18px; overflow-y: auto; }
.modal-actions { display: flex; align-items: center; gap: 9px; margin-top: 16px; }
.modal-note { font-size: 13px; color: var(--muted); line-height: 1.6; margin-bottom: 14px; }

/* stats + misc */
.stat-ico { display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 8px; background: var(--surface2); color: var(--accent); margin-bottom: 8px; }
.stat-v { display: flex; align-items: baseline; gap: 3px; }
.stat-v .num { font-size: 25px; font-weight: 600; letter-spacing: -.02em; }
.stat-v em { font-style: normal; font-size: 12px; color: var(--muted); }
.stat-l { font-size: 11.5px; color: var(--muted); margin-top: 2px; }
.stat-box { background: var(--surface2); border: 1px solid var(--border); border-radius: 13px; padding: 13px 14px; }
.empty { text-align: center; padding: 30px 16px; }
.empty-ico { display: inline-grid; place-items: center; width: 48px; height: 48px; border-radius: 15px; background: var(--surface2); color: var(--muted); margin-bottom: 12px; }
.empty-t { font-size: 14px; font-weight: 600; }
.empty-b { font-size: 12.5px; color: var(--muted); margin: 5px 0 14px; }
.chart { width: 100%; }
.chart .recharts-default-legend { font-size: 11px !important; }
.tag { display: inline-block; padding: 2px 8px; border-radius: 7px; font-size: 11px; font-weight: 600; }
.mini-bar { width: 62px; height: 5px; border-radius: 3px; background: var(--surface2); overflow: hidden; display: inline-block; vertical-align: middle; margin-right: 7px; }
.mini-bar i { display: block; height: 100%; border-radius: 3px; }

/* theme grid */
.theme-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: 10px; }
.theme-sw { position: relative; background: transparent; border: 1px solid var(--border); border-radius: 13px; padding: 8px; text-align: left; transition: .15s; }
.theme-sw:hover { border-color: var(--accent); }
.theme-sw.on { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent) inset; }
.theme-chip { display: flex; align-items: flex-end; gap: 4px; height: 44px; border-radius: 9px; padding: 7px; }
.theme-chip i { width: 13px; height: 13px; border-radius: 4px; }
.theme-name { display: block; font-size: 11.5px; margin-top: 7px; color: var(--muted); font-weight: 550; }
.theme-tick { position: absolute; top: 6px; right: 6px; width: 17px; height: 17px; border-radius: 50%; background: var(--accent); color: var(--onAccent); display: grid; place-items: center; }

/* table */
.table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 13px; }
.table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
.table th { text-align: left; padding: 10px 12px; font-size: 10.5px; letter-spacing: .07em; text-transform: uppercase; color: var(--muted); background: var(--surface2); font-weight: 600; white-space: nowrap; }
.table td { padding: 9px 12px; border-top: 1px solid var(--border); }
.table tbody tr:hover { background: var(--surface2); }

/* auth */
.auth { display: grid; grid-template-columns: 1.05fr .95fr; min-height: 100vh; min-height: 100dvh; }
.auth-art { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--surface), var(--bg) 60%); border-right: 1px solid var(--border); display: flex; align-items: center; padding: 48px; }
.auth-rings { position: absolute; inset: 0; pointer-events: none; }
.auth-rings span { position: absolute; border-radius: 50%; border: 1px solid var(--border); }
.auth-rings span:nth-child(1) { width: 460px; height: 460px; right: -170px; top: -120px; }
.auth-rings span:nth-child(2) { width: 680px; height: 680px; right: -260px; top: -220px; opacity: .6; }
.auth-rings span:nth-child(3) { width: 320px; height: 320px; left: -120px; bottom: -110px; opacity: .5; }
.auth-brand { position: relative; max-width: 430px; }
.auth-h1 { font-family: 'Fraunces', serif; font-size: 40px; line-height: 1.1; font-weight: 600; letter-spacing: -.028em; margin: 22px 0 14px; }
.auth-p { font-size: 14.5px; color: var(--muted); line-height: 1.65; }
.auth-list { list-style: none; padding: 0; margin: 26px 0 0; display: flex; flex-direction: column; gap: 11px; }
.auth-list li { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--muted); }
.auth-list li svg { color: var(--accent); flex: none; }
.auth-form-wrap { display: grid; place-items: center; padding: 40px 28px; }
.auth-form { width: 100%; max-width: 380px; }
.auth-tabs { display: flex; gap: 4px; background: var(--surface2); border: 1px solid var(--border); padding: 4px; border-radius: 12px; margin-bottom: 22px; }
.auth-tabs button { flex: 1; padding: 8px; border: 0; background: transparent; color: var(--muted); border-radius: 9px; font-size: 13px; font-weight: 550; }
.auth-tabs button.on { background: var(--surface); color: var(--text); box-shadow: var(--shadow); }
.auth-h2 { font-family: 'Fraunces', serif; font-size: 24px; font-weight: 600; letter-spacing: -.02em; }
.auth-sub { font-size: 13px; color: var(--muted); margin: 6px 0 20px; line-height: 1.5; }
.auth-fine { font-size: 11.5px; color: var(--muted); line-height: 1.6; margin-top: 16px; }

/* dashboard */
.dash-hero { display: flex; align-items: center; gap: 26px; background: var(--surface); border: 1px solid var(--border); border-radius: 20px; padding: 22px 24px; flex-wrap: wrap; }
.dash-ring { position: relative; width: 132px; height: 132px; flex: none; }
.dash-ring-c { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; }
.dash-ring-c .num { font-size: 27px; font-weight: 650; letter-spacing: -.03em; font-family: 'IBM Plex Mono', monospace; }
.dash-ring-c em { display: none; }
.dash-ring-c small { font-size: 10.5px; color: var(--muted); letter-spacing: .08em; text-transform: uppercase; }
.dash-hero-txt { min-width: 240px; flex: 1; }
.dash-h2 { font-family: 'Fraunces', serif; font-size: 23px; font-weight: 600; letter-spacing: -.02em; margin: 5px 0 6px; }
.dash-p { font-size: 13.5px; color: var(--muted); line-height: 1.6; }
.dash-quick { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
.qbtn { display: inline-flex; align-items: center; gap: 7px; padding: 8px 13px; border-radius: 11px; border: 1px solid var(--border); background: var(--surface2); color: var(--text); font-size: 12.5px; font-weight: 550; transition: .15s; }
.qbtn:hover { border-color: var(--accent); color: var(--accent); }

/* salah */
.datebar { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 9px 12px; background: var(--surface2); border: 1px solid var(--border); border-radius: 12px; margin-bottom: 14px; }
.datebar-c { text-align: center; }
.datebar-d { font-size: 13.5px; font-weight: 600; }
.prayer-list { display: flex; flex-direction: column; gap: 8px; }
.prayer-row { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 10px 12px; border: 1px solid var(--border); border-radius: 13px; background: var(--bg); flex-wrap: wrap; }
.prayer-name { display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 600; min-width: 120px; }
.prayer-ico { width: 32px; height: 32px; border-radius: 10px; display: grid; place-items: center; border: 1px solid var(--border); color: var(--muted); }
.seg { display: flex; gap: 4px; background: var(--surface2); border: 1px solid var(--border); border-radius: 11px; padding: 3px; flex-wrap: wrap; }
.seg-btn { border: 1px solid transparent; background: transparent; color: var(--muted); border-radius: 8px; padding: 6px 12px; font-size: 12.5px; font-weight: 550; transition: .13s; }
.seg-btn:hover { color: var(--text); }
.seg-sm .seg-btn { padding: 4px 10px; font-size: 12px; }
.prayer-summary { display: flex; align-items: center; gap: 12px; margin-top: 14px; }
.prayer-summary .mono { font-size: 11.5px; color: var(--muted); white-space: nowrap; }
.bar-track { flex: 1; height: 7px; border-radius: 4px; background: var(--surface2); overflow: hidden; }
.bar-fill { height: 100%; border-radius: 4px; transition: width .4s ease; }

/* quran */
.quran-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.counter { background: var(--bg); border: 1px solid var(--border); border-radius: 13px; padding: 12px; min-width: 0; overflow: hidden; }
.counter-l { font-size: 11px; text-transform: uppercase; letter-spacing: .06em; color: var(--muted); font-weight: 600; margin-bottom: 9px; }
.counter-row { display: flex; align-items: center; gap: 7px; min-width: 0; }
.counter-v { flex: 1 1 0; width: 0; min-width: 0; text-align: center; background: transparent; border: 0; color: var(--text); font-size: 19px; font-weight: 600; }
.counter-row .icon-btn { width: 28px; height: 28px; flex: none; }
.counter-v:focus { outline: none; }
.counter-goal { display: flex; flex-direction: column; align-items: flex-start; }
.ring-sm { position: relative; width: 62px; height: 62px; margin: -4px auto 0; }
.ring-sm-c { position: absolute; inset: 0; display: grid; place-items: center; font-size: 12px; font-weight: 600; }
.totals-row { display: flex; align-items: center; gap: 12px; margin-top: 14px; font-size: 11.5px; color: var(--muted); flex-wrap: wrap; }
.totals-row i { width: 3px; height: 3px; border-radius: 50%; background: var(--border); }

/* habits */
.habit-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(258px, 1fr)); gap: 11px; }
.habit-card { position: relative; border: 1px solid var(--border); border-radius: 14px; padding: 13px; background: var(--bg); transition: .15s; }
.habit-card:hover { border-color: var(--muted); }
.habit-main { display: flex; align-items: center; gap: 11px; background: none; border: 0; padding: 0; text-align: left; width: calc(100% - 44px); color: var(--text); }
.habit-ico { width: 36px; height: 36px; border-radius: 11px; display: grid; place-items: center; flex: none; }
.habit-txt { min-width: 0; }
.habit-name { display: block; font-size: 13.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.habit-meta { display: flex; align-items: center; gap: 5px; font-size: 10.5px; color: var(--muted); margin-top: 3px; }
.habit-check { position: absolute; top: 13px; right: 13px; width: 34px; height: 34px; border-radius: 11px; border: 1.5px solid var(--border); background: var(--surface2); color: var(--muted); display: grid; place-items: center; }
.habit-check.big { position: static; width: 46px; height: 46px; border-radius: 14px; }
.habit-week { display: flex; gap: 5px; margin-top: 12px; }
.dot { width: 100%; height: 7px; border-radius: 4px; border: 1px solid var(--border); background: var(--surface2); padding: 0; }
.detail-head { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
.detail-ico { width: 58px; height: 58px; border-radius: 18px; display: grid; place-items: center; flex: none; }
.detail-name { font-family: 'Fraunces', serif; font-size: 24px; font-weight: 600; letter-spacing: -.02em; }
.detail-note { font-size: 13px; color: var(--muted); margin-top: 3px; }
.detail-head > button:last-child { margin-left: auto; }
.heat { display: grid; grid-template-columns: repeat(28, 1fr); gap: 4px; }
.heat-c { aspect-ratio: 1; border-radius: 3px; border: 0; background: var(--surface2); padding: 0; transition: .12s; }
.heat-c:hover { transform: scale(1.25); }

/* sleep */
.sleep-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; align-items: end; }
.sleep-save { display: flex; align-items: center; gap: 10px; margin-bottom: 13px; }
.sleep-prev { font-size: 16px; font-weight: 600; color: var(--accent); white-space: nowrap; }

/* diary */
.lock-screen { min-height: 60vh; border-radius: 20px; display: grid; place-content: center; justify-items: center; gap: 12px; padding: 40px; text-align: center; }
.lock-screen h2 { font-family: 'Fraunces', serif; font-size: 22px; font-weight: 600; }
.lock-screen p { font-size: 13px; }
.pin-input { width: 150px; text-align: center; letter-spacing: .5em; font-size: 22px; padding: 11px; border-radius: 13px; border: 1px solid rgba(255,255,255,.2); background: rgba(0,0,0,.24); color: inherit; }
.pin-input:focus { outline: none; border-color: currentColor; }
.diary-shell { border: 1px solid; border-radius: 20px; padding: 22px; }
.diary-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.diary-title { font-family: 'Fraunces', serif; font-size: 27px; font-weight: 600; letter-spacing: -.024em; margin: 3px 0 5px; }
.diary-sub { font-size: 12.5px; }
.diary-actions { display: flex; gap: 8px; flex-wrap: wrap; }
.dbtn { display: inline-flex; align-items: center; gap: 7px; padding: 8px 13px; border-radius: 11px; border: 1px solid; background: rgba(255,255,255,.06); font-size: 12.5px; font-weight: 550; }
.dbtn.solid { border-color: transparent; font-weight: 600; }
.diary-search { display: flex; align-items: center; gap: 9px; border: 1px solid; border-radius: 12px; padding: 9px 12px; margin: 18px 0 14px; background: rgba(0,0,0,.14); }
.diary-search input { flex: 1; background: transparent; border: 0; font-size: 13px; font-family: inherit; }
.diary-search input:focus { outline: none; }
.diary-empty { border: 1px dashed; border-radius: 15px; padding: 34px; display: grid; place-items: center; gap: 10px; text-align: center; font-size: 13px; }
.diary-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 12px; }
.diary-card { position: relative; border: 1px solid; border-radius: 15px; padding: 14px; text-align: left; transition: .15s; }
.diary-card:hover { transform: translateY(-2px); }
.diary-card-top { display: flex; align-items: center; justify-content: space-between; font-size: 11px; margin-bottom: 7px; }
.diary-card h4 { font-family: 'Fraunces', serif; font-size: 15.5px; font-weight: 600; margin-bottom: 5px; }
.diary-card p { font-size: 12.5px; line-height: 1.6; white-space: pre-wrap; }
.mood-dot { width: 8px; height: 8px; border-radius: 50%; }
.diary-thumbs { display: flex; gap: 5px; margin-top: 10px; align-items: center; }
.diary-thumbs img { width: 42px; height: 42px; object-fit: cover; border-radius: 8px; }
.diary-thumbs .more { font-size: 11px; }
.diary-mood { display: block; margin-top: 10px; font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; font-weight: 600; }
.pic-row { display: flex; flex-wrap: wrap; gap: 8px; }
.pic { position: relative; width: 74px; height: 74px; }
.pic img { width: 100%; height: 100%; object-fit: cover; border-radius: 11px; }
.pic button { position: absolute; top: -5px; right: -5px; width: 20px; height: 20px; border-radius: 50%; border: 0; background: #EF4444; color: #fff; display: grid; place-items: center; }
.pic-add { width: 74px; height: 74px; border-radius: 11px; border: 1px dashed var(--border); background: var(--surface2); color: var(--muted); display: grid; place-items: center; gap: 3px; font-size: 10.5px; }

/* focus */
.focus-shell { border: 1px solid; border-radius: 20px; padding: 22px; }
.focus-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
.focus-title { font-family: 'Fraunces', serif; font-size: 27px; font-weight: 600; letter-spacing: -.024em; margin-top: 3px; }
.focus-top-r { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.streak-badge { display: inline-flex; align-items: center; gap: 7px; padding: 7px 13px; border-radius: 11px; border: 1px solid; background: rgba(255,255,255,.06); }
.streak-badge .num { font-size: 17px; font-weight: 700; }
.streak-badge small { font-size: 10.5px; letter-spacing: .05em; text-transform: uppercase; }
.timer-wrap { display: grid; grid-template-columns: 260px 1fr; gap: 28px; align-items: center; margin-top: 22px; }
.timer-dial { position: relative; width: 100%; max-width: 250px; margin: 0 auto; }
.dial { width: 100%; display: block; }
.dial-c { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 5px; }
.dial-time { font-size: 42px; font-weight: 600; letter-spacing: -.03em; font-family: 'IBM Plex Mono', monospace; }
.dial-sub { font-size: 11.5px; text-align: center; max-width: 150px; }
.timer-side .field-label { color: inherit; opacity: .65; }
.timer-side .input { background: rgba(0,0,0,.2); border-color: rgba(255,255,255,.14); color: inherit; }
.len-row { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
.len-row .icon-btn { background: rgba(255,255,255,.07); border-color: rgba(255,255,255,.14); color: inherit; }
.range { flex: 1; }
.len-v { font-size: 13px; min-width: 42px; text-align: right; }
.preset-row { display: flex; gap: 7px; flex-wrap: wrap; margin-bottom: 16px; }
.preset { padding: 6px 13px; border-radius: 10px; border: 1px solid; background: rgba(255,255,255,.05); font-size: 12.5px; font-weight: 550; }
.timer-btns { display: flex; gap: 9px; flex-wrap: wrap; }
.tbtn { display: inline-flex; align-items: center; gap: 8px; padding: 11px 20px; border-radius: 12px; border: 1px solid; background: rgba(255,255,255,.05); font-size: 14px; font-weight: 600; }
.tbtn.solid { border-color: transparent; }
.timer-hint { font-size: 11.5px; margin-top: 11px; line-height: 1.55; }

/* calendar */
.cal-bar { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
.cal-month { font-family: 'Fraunces', serif; font-size: 18px; font-weight: 600; min-width: 170px; }
.cal-dow { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; margin-bottom: 5px; }
.cal-dow span { font-size: 10.5px; letter-spacing: .07em; text-transform: uppercase; color: var(--muted); text-align: center; font-weight: 600; }
.cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; }
.cal-cell { position: relative; min-height: 96px; border: 1px solid var(--border); border-radius: 11px; background: var(--bg); padding: 6px; overflow: hidden; }
.cal-cell.out { opacity: .38; }
.cal-cell.today { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent) inset; }
.cal-n { font-size: 11.5px; color: var(--muted); margin-bottom: 4px; }
.cal-events { display: flex; flex-direction: column; gap: 3px; }
.cal-ev { border: 0; border-radius: 5px; padding: 3px 6px; font-size: 10.5px; text-align: left; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 550; }
.cal-ev .mono { font-size: 9.5px; opacity: .8; }
.cal-more { font-size: 9.5px; color: var(--muted); padding-left: 4px; }
.cal-add { position: absolute; top: 5px; right: 5px; width: 18px; height: 18px; border-radius: 6px; border: 0; background: var(--surface2); color: var(--muted); display: grid; place-items: center; opacity: 0; transition: .14s; }
.cal-cell:hover .cal-add { opacity: 1; }
.cal-add:hover { background: var(--accent); color: var(--onAccent); }
.cal-hint { font-size: 11.5px; color: var(--muted); margin-top: 10px; }
.ev-list { display: flex; flex-direction: column; gap: 7px; }
.ev-row { display: flex; align-items: center; gap: 12px; padding: 11px 13px; border: 1px solid var(--border); border-radius: 13px; background: var(--bg); text-align: left; color: var(--text); transition: .14s; }
.ev-row:hover { border-color: var(--muted); }
.ev-bar { width: 4px; align-self: stretch; border-radius: 3px; flex: none; }
.ev-when { display: flex; flex-direction: column; min-width: 76px; }
.ev-when b { font-size: 12.5px; }
.ev-when small { font-size: 10.5px; color: var(--muted); }
.ev-body { flex: 1; min-width: 0; }
.ev-title { display: block; font-size: 13.5px; font-weight: 600; }
.ev-meta { display: flex; align-items: center; gap: 9px; margin-top: 4px; flex-wrap: wrap; font-size: 11px; }
.ev-meta .dim { display: inline-flex; align-items: center; gap: 4px; }
.ev-in { font-size: 11px; white-space: nowrap; }

/* settings */
.acct { display: flex; align-items: center; gap: 15px; flex-wrap: wrap; }
.acct-av { width: 52px; height: 52px; border-radius: 16px; display: grid; place-items: center; font-family: 'Fraunces', serif; font-size: 21px; font-weight: 700; color: var(--onAccent); }
.acct-n { font-size: 16px; font-weight: 650; }
.acct-e { font-size: 12px; color: var(--muted); margin-top: 2px; }
.acct-s { font-size: 11.5px; margin-top: 3px; }
.acct > button:last-child { margin-left: auto; }
.kv { display: flex; flex-direction: column; gap: 2px; }
.kv > div { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--border); font-size: 13px; }
.kv > div:last-child { border-bottom: 0; }
.kv span { color: var(--muted); }
.danger-card { border-color: #EF444440; }

/* toasts */
.toasts { position: fixed; right: 18px; bottom: 18px; display: flex; flex-direction: column; gap: 8px; z-index: 90; }
.toast { display: flex; align-items: center; gap: 9px; background: var(--surface); border: 1px solid var(--border); color: var(--text); padding: 11px 15px; border-radius: 13px; font-size: 13px; box-shadow: var(--shadow); max-width: 330px; animation: rise .22s ease; }
.toast svg { color: var(--accent); flex: none; }
@keyframes rise { from { opacity: 0; transform: translateY(8px); } }

/* mobile calendar */
.cal-dots { display: flex; flex-wrap: wrap; gap: 3px; }
.cal-dots i { width: 6px; height: 6px; border-radius: 50%; }

/* responsive */
@media (max-width: 1180px) {
  .grid-4 { grid-template-columns: repeat(2, 1fr); }
  .quran-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .timer-wrap { grid-template-columns: 1fr; }
}

@media (max-width: 980px) {
  .shell { grid-template-columns: 1fr; }
  .nav { display: none; }
  .grid-2, .grid-3 { grid-template-columns: 1fr; }
  .auth { grid-template-columns: 1fr; }
  .auth-art { display: none; }
  .auth-form-wrap { padding: 30px 16px; align-items: start; }
  .page { padding: 0 14px calc(88px + env(safe-area-inset-bottom)); }
  .stack { gap: 14px; }
  .hdr { padding: 16px 14px 8px; }
  .hdr-h1 { font-size: 23px; }
  .hdr-date { font-size: 11px; }
  .card-pad { padding: 15px 14px 17px; }
  .three-col, .two-col { grid-template-columns: 1fr; }

  .tabbar {
    display: flex; position: fixed; left: 0; right: 0; bottom: 0;
    background: var(--surface); border-top: 1px solid var(--border);
    padding: 6px 2px calc(6px + env(safe-area-inset-bottom)); z-index: 50;
  }
  .tab {
    flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; align-items: center;
    gap: 3px; background: none; border: 0; color: var(--muted); padding: 6px 1px; font-weight: 600;
  }
  .tab span { font-size: 9px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; letter-spacing: -.01em; }

  .toasts { left: 12px; right: 12px; bottom: calc(74px + env(safe-area-inset-bottom)); }
  .toast { max-width: none; }

  /* sheets instead of centred dialogs */
  .modal-wrap { align-items: flex-end; padding: 0; }
  .modal { max-width: none !important; border-radius: 20px 20px 0 0; max-height: 92dvh; border-bottom: 0; }
  .modal-body { padding: 16px 14px calc(20px + env(safe-area-inset-bottom)); }

  /* iOS zooms any field under 16px on focus */
  .input, .diary-search input, .pin-input { font-size: 16px; }
  .input-xs { font-size: 14px; width: 78px; }
  .icon-btn { width: 38px; height: 38px; }
  .btn-sm { padding: 8px 12px; }

  .upcoming { flex-direction: column; align-items: stretch; gap: 9px; }
  .upcoming-scroll { margin: 0 -2px; padding: 0 2px 3px; }
  .dash-hero { gap: 18px; padding: 18px; }
  .dash-ring { width: 108px; height: 108px; }
  .dash-ring-c .num { font-size: 23px; }
  .dash-h2 { font-size: 20px; }
  .dash-quick { gap: 7px; }
  .qbtn { flex: 1 1 44%; justify-content: center; padding: 10px 8px; }

  .habit-grid, .diary-list { grid-template-columns: 1fr; }
  .heat { grid-template-columns: repeat(14, 1fr); gap: 3px; }
  .detail-head > button:last-child { margin-left: 0; }
  .sleep-form { grid-template-columns: 1fr 1fr; }
  .sleep-save { grid-column: 1 / -1; }
  .sleep-save .btn { flex: 1; }

  .diary-shell, .focus-shell { padding: 16px 14px; border-radius: 17px; }
  .diary-actions, .focus-top-r { width: 100%; }
  .dbtn { flex: 1; justify-content: center; }
  .timer-dial { max-width: 210px; }
  .dial-time { font-size: 36px; }
  .timer-btns .tbtn { flex: 1; justify-content: center; padding: 12px 10px; }
  .preset { flex: 1; text-align: center; }

  .cal-bar { justify-content: space-between; }
  .cal-month { font-size: 16px; min-width: 0; flex: 1; text-align: center; }
  .cal-grid, .cal-dow { gap: 3px; }
  .cal-cell { min-height: 54px; padding: 4px; border-radius: 9px; }
  .cal-n { font-size: 11px; margin-bottom: 3px; }
  .cal-add { display: none; }
  .ev-row { padding: 12px; }
  .acct > button:last-child { margin-left: 0; width: 100%; }
}

@media (max-width: 620px) {
  .grid-4 { grid-template-columns: 1fr 1fr; }
  .quran-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .prayer-row { flex-direction: column; align-items: stretch; gap: 9px; }
  .prayer-name { min-width: 0; }
  .seg { justify-content: space-between; }
  .seg-btn { flex: 1 1 0; min-width: 0; padding: 9px 4px; font-size: 12px; }
  .theme-grid { grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: 8px; }
  .sec-head-r { width: 100%; }
  .sec-head-r > .row-gap { width: 100%; }
  .dash-quick .qbtn { flex: 1 1 100%; }
}

@media (max-width: 400px) {
  .tab span { font-size: 8.5px; }
  .grid-4 { grid-template-columns: 1fr 1fr; }
  .stat-v .num { font-size: 21px; }
  .hdr-h1 { font-size: 20px; }
  .dial-time { font-size: 31px; }
  .sleep-form { grid-template-columns: 1fr; }
}

@media (hover: none) {
  .cal-add { opacity: 1; }
  .diary-card:hover { transform: none; }
  .heat-c:hover { transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ar-app *, .boot * { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}

/* heatmap (week per column, day per row) */
.hm { display: grid; grid-template-rows: repeat(7, 1fr); grid-auto-flow: column; grid-auto-columns: 1fr; gap: 4px; }
.hm-c { aspect-ratio: 1; border-radius: 3px; border: 0; padding: 0; background: var(--surface2); transition: transform .12s; }
.hm-c.future { opacity: .3; }
.hm-c:not(:disabled) { cursor: pointer; }
.hm-c:not(:disabled):hover { transform: scale(1.22); }

/* next seven days, under the New event button */
.next7 { border: 1px solid var(--border); background: var(--surface2); border-radius: 13px; padding: 10px 12px; margin-bottom: 14px; display: flex; align-items: center; gap: 12px; }
.next7-h { display: flex; align-items: center; gap: 6px; font-size: 10.5px; font-weight: 600; letter-spacing: .07em; text-transform: uppercase; color: var(--muted); white-space: nowrap; }
.next7-none { font-size: 12.5px; color: var(--muted); }
.next7-list { display: flex; gap: 7px; overflow-x: auto; padding-bottom: 2px; }
.next7-chip { display: flex; align-items: center; gap: 7px; padding: 6px 11px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface); color: var(--text); font-size: 12.5px; white-space: nowrap; }
.next7-chip i { width: 6px; height: 6px; border-radius: 50%; flex: none; }
.next7-when { font-size: 10.5px; color: var(--muted); }
.next7-t { font-weight: 550; }

/* the stretches recorded for one night */
.sleep-entries { margin-top: 14px; border: 1px solid var(--border); border-radius: 13px; padding: 10px 12px; background: var(--surface2); }
.sleep-entries-h { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 12px; color: var(--muted); padding-bottom: 8px; border-bottom: 1px solid var(--border); }
.sleep-entries-h b { color: var(--text); font-size: 12.5px; }
.sleep-entry { display: flex; align-items: center; gap: 9px; padding: 8px 0; font-size: 12.5px; border-bottom: 1px solid var(--border); }
.sleep-entry:last-child { border-bottom: 0; padding-bottom: 2px; }
.sleep-entry.on { color: var(--accent); }
.sleep-entry-h { font-weight: 600; }

@media (max-width: 620px) {
  .next7 { flex-direction: column; align-items: stretch; gap: 8px; }
  .sleep-entry { flex-wrap: wrap; gap: 7px; }
  .sleep-entry .dim { font-size: 11.5px; }
  .hm { gap: 3px; }
  .hm-c:not(:disabled):hover { transform: none; }
}

.code-box { font-size: 20px; font-weight: 600; letter-spacing: .14em; text-align: center; padding: 16px; border-radius: 13px; border: 1px dashed var(--accent); background: var(--surface2); color: var(--accent); margin-bottom: 4px; }
@media (max-width: 620px) { .code-box { font-size: 16px; letter-spacing: .08em; } }

/* rich text editor */
.rt { border: 1px solid var(--border); border-radius: 13px; overflow: hidden; background: var(--bg); }
.rt-bar { display: flex; align-items: center; gap: 2px; flex-wrap: wrap; padding: 6px 8px; background: var(--surface2); border-bottom: 1px solid var(--border); }
.rt-btn { width: 30px; height: 30px; border-radius: 8px; border: 1px solid transparent; background: transparent; color: var(--muted); display: grid; place-items: center; transition: .13s; }
.rt-btn:hover { background: var(--surface); color: var(--text); }
.rt-btn.on { background: var(--accent); border-color: var(--accent); color: var(--onAccent); }
.rt-sep { width: 1px; height: 18px; background: var(--border); margin: 0 5px; }
.rt-hi { position: relative; }
.rt-hi-pop { position: absolute; top: 34px; left: 0; z-index: 20; display: flex; gap: 5px; padding: 7px; border-radius: 11px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow); }
.rt-hi-pop button { width: 22px; height: 22px; border-radius: 6px; border: 1px solid rgba(0,0,0,.14); }
.rt-hi-none { background: var(--surface2) !important; color: var(--muted); display: grid; place-items: center; }
.rt-body { min-height: 240px; max-height: 56vh; overflow-y: auto; padding: 14px; font-size: 14px; line-height: 1.75; color: var(--text); outline: none; }
.rt-body.big { min-height: 420px; max-height: 68vh; }
.rt-body:empty::before { content: attr(data-placeholder); color: var(--muted); opacity: .8; }
.rt-body blockquote { margin: 8px 0; padding-left: 13px; border-left: 3px solid var(--accent); color: var(--muted); font-style: italic; }
.rt-body ul, .rt-body ol { margin: 8px 0; padding-left: 22px; }
.rt-body li { margin: 3px 0; }
.rt-body p { margin: 0 0 8px; }
.rt-body mark,
.rt-body [style*="background-color: rgb"] { border-radius: 3px; padding: 0 2px; color: #1A1A1A; }
.rt-body [style*="transparent"] { background: none !important; color: inherit !important; padding: 0 !important; }
.rt-body:focus, .rt-body:focus-visible { outline: none !important; }
.rt:focus-within { border-color: var(--accent); }

/* editor chrome */
.ed-top { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
.ed-title { flex: 1; min-width: 0; background: transparent; border: 0; color: var(--text); font-family: 'Fraunces', serif; font-size: 22px; font-weight: 600; letter-spacing: -.02em; padding: 2px 0; }
.ed-title:focus { outline: none; }
.ed-title::placeholder { color: var(--muted); opacity: .7; }
.ed-prompt { display: flex; align-items: center; gap: 9px; width: 100%; text-align: left; padding: 11px 13px; margin-bottom: 14px; border-radius: 12px; border: 1px solid var(--border); background: var(--surface2); color: var(--muted); font-size: 13px; font-family: inherit; transition: .15s; }
.ed-prompt:hover { border-color: var(--accent); color: var(--text); }
.ed-prompt svg { color: var(--accent); flex: none; }
.ed-meta { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 10px 0 14px; flex-wrap: wrap; }
.ed-tags { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; flex: 1; min-width: 0; }
.tag-pill { display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 999px; background: var(--surface2); border: 1px solid var(--border); font-size: 11.5px; color: var(--text); }
.tag-pill button { border: 0; background: none; color: var(--muted); display: grid; place-items: center; padding: 0; }
.tag-pill button:hover { color: #EF4444; }
.tag-input { flex: 1; min-width: 130px; background: transparent; border: 0; color: var(--text); font-size: 12.5px; font-family: inherit; padding: 4px 0; }
.tag-input:focus { outline: none; }
.tag-input::placeholder { color: var(--muted); opacity: .75; }
.ed-count { font-size: 11.5px; white-space: nowrap; }

/* three good things */
.tgt { display: flex; flex-direction: column; gap: 8px; }
.tgt-row { display: flex; align-items: center; gap: 10px; }
.tgt-n { width: 26px; height: 26px; border-radius: 8px; flex: none; display: grid; place-items: center; background: var(--surface2); border: 1px solid var(--border); color: var(--accent); font-size: 11.5px; font-weight: 600; }

/* tags on the entry cards */
.card-tags { display: flex; gap: 5px; flex-wrap: wrap; margin-top: 9px; }
.ctag { font-size: 10.5px; padding: 2px 7px; border-radius: 999px; border: 1px solid; }
.diary-count { display: flex; align-items: center; justify-content: center; gap: 7px; font-size: 12px; padding: 2px 0 4px; }

@media (max-width: 620px) {
  .rt-body { min-height: 150px; font-size: 16px; }
  .rt-body.big { min-height: 240px; }
  .ed-title { font-size: 19px; }
  .rt-bar { gap: 0; }
  .rt-btn { width: 34px; height: 34px; }
  .tgt-row { gap: 7px; }
}
.card-grat { display: inline-flex; align-items: center; gap: 5px; font-size: 10.5px; margin-top: 8px; }
.notice { display: flex; gap: 11px; align-items: flex-start; padding: 13px 14px; border-radius: 13px; border: 1px solid var(--border); background: var(--surface2); margin-bottom: 14px; }
.notice svg { color: var(--accent); flex: none; margin-top: 2px; }
.notice b { font-size: 13px; }
.notice p { font-size: 12.5px; color: var(--muted); line-height: 1.55; margin: 4px 0 7px; }
.rescue { display: flex; align-items: center; gap: 9px; flex-wrap: wrap; padding: 11px 13px; border-radius: 12px; border: 1px solid var(--border); background: var(--surface2); font-size: 12.5px; color: var(--muted); margin-bottom: 14px; }
.rescue svg { color: var(--accent); flex: none; }
.notice-save { border-color: var(--accent); }
.snaps { display: flex; flex-direction: column; gap: 8px; }
.snap { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 11px 13px; border: 1px solid var(--border); border-radius: 12px; background: var(--bg); flex-wrap: wrap; }
.snap b { display: block; font-size: 12.5px; }
.snap .dim { display: block; font-size: 11.5px; margin-top: 3px; }
.dmsg { display: flex; align-items: flex-start; gap: 9px; padding: 11px 13px; border-radius: 12px; font-size: 12.5px; line-height: 1.5; margin-bottom: 12px; border: 1px solid var(--border); background: var(--surface2); }
.dmsg svg { flex: none; margin-top: 1px; }
.dmsg span { flex: 1; word-break: break-word; }
.dmsg button { border: 0; background: none; color: var(--muted); padding: 0; display: grid; place-items: center; }
.dmsg-err { border-color: #EF444455; background: #EF44441A; color: #F87171; }
.dmsg-ok { border-color: var(--accent); color: var(--accent); }
.detail-name { display: flex; align-items: center; gap: 10px; }
.rename-btn { border: 0; background: none; color: var(--muted); padding: 4px; display: grid; place-items: center; border-radius: 8px; }
.rename-btn:hover { color: var(--accent); background: var(--surface2); }
.rename-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.rename-row .input { flex: 1; min-width: 150px; font-size: 17px; }
.reset-block { margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--border); }
.reset-head { display: flex; gap: 11px; align-items: flex-start; margin-bottom: 12px; }
.reset-head svg { color: var(--accent); flex: none; margin-top: 2px; }
.reset-head b { font-size: 13.5px; }
.reset-head p { font-size: 12.5px; color: var(--muted); line-height: 1.55; margin-top: 4px; }
.acct-foot { margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--border); }
.guest-row { display: flex; align-items: center; gap: 12px; margin: 16px 0 12px; font-size: 12px; color: var(--muted); }
.guest-line { flex: 1; height: 1px; background: var(--border); }
/* Recharts marks its shapes focusable, so tapping a pie slice drew the global
   focus ring around it. Real controls keep theirs. */
.ar-app .recharts-wrapper :focus,
.ar-app .recharts-wrapper :focus-visible,
.ar-app .recharts-surface :focus,
.ar-app .recharts-surface :focus-visible,
.ar-app svg :focus,
.ar-app svg :focus-visible,
.ar-app .chart :focus,
.ar-app .chart :focus-visible { outline: none !important; box-shadow: none !important; }
.applock { min-height: 100vh; display: grid; place-content: center; justify-items: center; gap: 14px; padding: 40px; text-align: center; }
.applock h2 { font-family: 'Fraunces', serif; font-size: 24px; font-weight: 600; }
.applock p { font-size: 13px; color: var(--muted); max-width: 300px; }
.applock .logo { margin-bottom: 6px; }
/* guided tour */
.tour { position: fixed; inset: 0; z-index: 80; display: flex; align-items: flex-end; justify-content: center; padding: 18px; pointer-events: none; background: linear-gradient(180deg, transparent 40%, rgba(4,6,10,.55) 100%); }
.tour-card { pointer-events: auto; width: 100%; max-width: 520px; background: var(--surface); border: 1px solid var(--border); border-radius: 20px; box-shadow: var(--shadow); padding: 16px 16px 12px; animation: tourIn .28s cubic-bezier(.22,.9,.28,1); }
@keyframes tourIn { from { opacity: 0; transform: translateY(18px); } }
.tour-head { display: flex; gap: 12px; align-items: flex-start; }
.tour-ico { width: 36px; height: 36px; border-radius: 11px; display: grid; place-items: center; background: var(--surface2); color: var(--accent); flex: none; }
.tour-head h3 { font-family: 'Fraunces', serif; font-size: 17px; font-weight: 600; letter-spacing: -.01em; }
.tour-head p { font-size: 13px; color: var(--muted); line-height: 1.6; margin-top: 5px; }
.tour-x { border: 0; background: none; color: var(--muted); padding: 2px; display: grid; place-items: center; flex: none; }
.tour-x:hover { color: var(--text); }
.tour-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 14px; flex-wrap: wrap; }
.tour-dots { display: flex; gap: 5px; }
.tour-dots i { width: 6px; height: 6px; border-radius: 50%; background: var(--border); transition: .2s; }
.tour-dots i.on { background: var(--accent); width: 18px; border-radius: 3px; }
@media (max-width: 620px) { .tour { padding: 12px 12px 86px; } }
`;
