import { html, svg } from "lit";

// >>> ha-design v1: gemeinsame Designs für alle Karten. Gewählt wird mit dem Stil-Umschalter (hc-style-card) oder je Karte mit „design“.
const HA_DESIGN = (() => {
  const W = globalThis; if (W.__haDesign?.v >= 2) return W.__haDesign;
  const LIST = ["none", "dark", "light", "oled", "mirror", "frosted", "frosted_light", "liquid", "glow"];
  const NAMES = {
    de: { none: "Standard", dark: "Dunkel", light: "Hell", oled: "OLED", mirror: "Smart Mirror", frosted: "Frosted Glass", frosted_light: "Frosted Hell", liquid: "Liquid Glass", glow: "Window Glow", auto: "Wie das Dashboard", label: "Design" },
    en: { none: "Default", dark: "Dark", light: "Light", oled: "OLED", mirror: "Smart mirror", frosted: "Frosted glass", frosted_light: "Frosted light", liquid: "Liquid glass", glow: "Window glow", auto: "Same as dashboard", label: "Design" },
  };
  // Farben: Kachel, Knopf, Schrift, Nebenschrift, Rand, Hintergrund der Ansicht
  const P = {
    dark: ["#1d1e22", "#303137", "#f2f3f5", "#a2a5ad", "transparent", "#111214"],
    light: ["#ffffff", "#e9ecf0", "#12151b", "#4c525e", "transparent", "#eef1f5"],
    oled: ["#000000", "transparent", "#f6f7f9", "#9a9da6", "transparent", "#000000"],
    mirror: ["#000000", "transparent", "#f6f7f9", "#9a9da6", "#1d1e22", "#000000"],
  };
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(","), glass = (s) => ["frosted", "frosted_light", "liquid", "glow"].includes(s), bright = (s) => s === "light" || s === "frosted_light";
  const norm = (d) => { const s = LIST.includes(d?.style) ? d.style : "none"; return { style: s, alpha: d?.alpha ?? (d?.transparency != null ? Math.max(0.04, Math.min(0.95, (100 - d.transparency) / 100)) : 0.4), blur: d?.blur ?? 20 }; };
  /** Alle Variablen, die Home Assistant, Bubble Card und die eigenen Karten auswerten. */
  function vars(d) {
    const { style: s, alpha: a, blur: b } = norm(d); if (s === "none") return {};
    const L = bright(s), p = P[s] || (L ? P.light : P.dark), ga = L ? Math.max(0.5, a) : a, c = L ? "255,255,255" : "22,24,28", ink = glass(s) && !L ? "#ffffff" : p[2], mut = glass(s) ? (L ? "#363c47" : "#d5d8df") : p[3];
    const card = s === "liquid" ? `linear-gradient(135deg,rgba(255,255,255,${Math.min(0.3, a * 0.5 + 0.06)}),rgba(255,255,255,.02) 55%,rgba(0,0,0,${Math.min(0.6, a)}))` : glass(s) ? `rgba(${c},${ga})` : p[0];
    const btn = glass(s) ? (L ? "rgba(255,255,255,.75)" : s === "frosted" ? "rgba(15,15,15,.2)" : "rgba(255,255,255,.12)") : p[1], solid = glass(s) ? (L ? "#f7f9fc" : "#1c1e23") : p[0], edge = s === "frosted" || s === "frosted_light" ? "transparent" : glass(s) ? (s === "liquid" ? "rgba(255,255,255,.28)" : "rgba(255,255,255,.08)") : p[4];
    const v = {
      "--ha-design": s, "--ha-card-background": card, "--card-background-color": solid, "--ha-card-border-color": edge, "--ha-card-border-width": edge === "transparent" ? "0px" : "1px", "--ha-card-box-shadow": s === "light" ? "0 1px 5px rgba(30,40,60,.08)" : s === "liquid" ? "inset 1px 1px 1px rgba(255,255,255,.35),inset -1px -1px 1px rgba(255,255,255,.1)" : "none",
      "--ha-card-backdrop-filter": s === "liquid" ? `blur(${Math.max(2, Math.round(b / 5))}px) saturate(140%)` : glass(s) ? `blur(${b}px)` : "none",
      "--primary-text-color": ink, "--secondary-text-color": mut, "--rgb-primary-text-color": rgb(ink), "--secondary-background-color": glass(s) ? btn : s === "oled" ? "#1c1d21" : p[1] === "transparent" ? "#101114" : p[1], "--divider-color": L ? "rgba(20,30,50,.14)" : "rgba(255,255,255,.13)", "--ha-badge-background-color": card,
      "--bubble-main-background-color": card, "--bubble-button-main-background-color": card, "--bubble-secondary-background-color": btn, "--bubble-icon-background-color": btn, "--bubble-sub-button-background-color": btn, "--bubble-pop-up-main-background-color": glass(s) ? card : p[5], "--bubble-border": edge === "transparent" ? "none" : `1px solid ${edge}`, "color-scheme": L ? "light" : "dark",
    };
    if (!glass(s)) v["--primary-background-color"] = p[5];
    return v;
  }
  const bg = (s) => (s === "frosted_light" ? "linear-gradient(160deg,#d3e2f3,#e9edf4 50%,#f0dfe8) fixed" : P[s]?.[5]);
  const dash = () => (W.location?.pathname || "").split("/")[1] || "lovelace";
  let ud; const live = {};
  /** Was auf diesem Dashboard gerade gilt: Vorschau im Umschalter, sonst die gespeicherte Wahl. */
  const now = () => norm(live[dash()] ?? ud?.[dash()]);
  const all = new Set(), ping = () => { W.dispatchEvent?.(new Event("ha-design")); for (const r of all) { const f = r.deref(); f ? f._haDesign?.() : all.delete(r); } };
  const set = (d, x) => { const o = JSON.stringify(live[d]); if (x) live[d] = x; else delete live[d]; if (o !== JSON.stringify(live[d])) ping(); };
  if (W.document) (function sub(n) { const c = document.querySelector("home-assistant")?.hass?.connection; if (!c) return n < 60 && setTimeout(sub, 500, n + 1); c.subscribeMessage((m) => { ud = m.value || {}; ping(); }, { type: "frontend/subscribe_user_data", key: "hc_glass" }).catch(() => {}); })(0);
  W.addEventListener?.("location-changed", () => setTimeout(ping, 60));
  /** Regeln je Karte. o: box Flächen, btn ruhige Knöpfe, on aktive Knöpfe, ico Symbolkreise, fill Reglerstand, color Farbe, extra(style). */
  function css(d, o = {}) {
    const n = norm(d), s = n.style; if (s === "none") return ""; const V = vars(n); let r = `:host{${Object.entries(V).map(([k, v]) => `${k}:${v}`).join(";")};color:var(--primary-text-color)}`;
    if (o.solid) r += `${o.solid}{background:var(--ha-card-background)!important;color:var(--primary-text-color)!important;-webkit-backdrop-filter:var(--ha-card-backdrop-filter)!important;backdrop-filter:var(--ha-card-backdrop-filter)!important}`;
    if (s === "mirror" && o.box) r += `${o.box}{box-shadow:inset 0 0 0 1px ${P[s][4]}!important}`;
    // Fenster: Glas scheint durch, OLED und Spiegel sind reines Schwarz
    if (glass(s)) { const w = s === "frosted" ? n.alpha : Math.max(0.5, n.alpha); r += `dialog{background:rgba(${bright(s) ? "255,255,255" : "22,24,28"},${w})!important;-webkit-backdrop-filter:blur(${n.blur}px);backdrop-filter:blur(${n.blur}px)}dialog::backdrop{background:rgba(0,0,0,.2)!important}`; }
    else if (s === "oled" || s === "mirror") r += "dialog{background:#000!important}";
    // OLED: flach und rahmenlos. Nur was eingeschaltet ist, bekommt eine Fläche.
    if (s === "oled") { if (o.box) r += `${o.box}{background:none!important;box-shadow:none!important;border-color:transparent!important}`; if (o.btn) r += `${o.btn}{background:none!important;box-shadow:none!important}`; }
    if (s === "mirror") { const c = o.color || "currentColor"; if (o.box) r += `${o.box}{background:none!important}`; if (o.ico) r += `${o.ico}{background:none!important}`; if (o.btn) r += `${o.btn}{background:none!important;box-shadow:inset 0 0 0 1px #34363c!important}`; if (o.on) r += `${o.on}{background:none!important;color:${c}!important;box-shadow:inset 0 0 0 1.5px ${c}!important}`; if (o.fill) r += `${o.fill}{background:linear-gradient(90deg,transparent,color-mix(in srgb,${o.fillColor || c} 26%,transparent))!important;box-shadow:inset 0 -2px 0 ${o.fillColor || c}!important}`; }
    if (s === "glow" && o.box) r += `${o.box}{background:radial-gradient(260px 120px at 0 0,color-mix(in srgb,${o.color || "#fff"} 26%,transparent),transparent 70%),var(--ha-card-background)!important}`;
    return r + (o.extra?.(s, n) || "");
  }
  /** Karte anschließen: el braucht einen Shadow Root. get liefert die eigene Wahl der Karte oder „auto“. */
  function attach(el, get, o = {}) {
    const root = o.root || el.shadowRoot, sh = root && new CSSStyleSheet(); let last, keys = []; if (root) root.adoptedStyleSheets = [...root.adoptedStyleSheets, sh];
    const f = () => { const own = get?.(), n = own && own !== "auto" && LIST.includes(own) ? { ...now(), style: own } : now(), k = JSON.stringify(n); if (k === last) return; last = k; if (sh) sh.replaceSync(css(n, o)); else { for (const x of keys) el.style.removeProperty(x); const V = vars(n); keys = Object.keys(V); for (const x of keys) el.style.setProperty(x, V[x]); } el.dataset.design = n.style; o.changed?.(n.style); }, sc = el.setConfig;
    // Attribute darf ein Element erst nach dem Erzeugen bekommen. Eine Änderung im Karten-Editor wirkt sofort.
    if (sc) el.setConfig = function (c) { const x = sc.call(this, c); queueMicrotask(f); return x; };
    el._haDesign = f; all.add(new WeakRef(el)); queueMicrotask(f); return f;
  }
  const lang = (l) => (String(l || W.document?.documentElement.lang || "de").startsWith("de") ? "de" : "en"), options = (l) => ["auto", ...LIST.slice(1)].map((value) => ({ value, label: NAMES[lang(l)][value] })), field = (l) => ({ name: "design", selector: { select: { mode: "dropdown", options: options(l) } } });
  return (W.__haDesign = { v: 2, LIST, NAMES, vars, bg, css, now, set, attach, options, field, glass, bright, norm });
})();
// <<< ha-design
export { HA_DESIGN };

export const DEFAULT_PRICE_STOPS = [
  { value: 0.0, color: "#3b82f6" },  // blauw
  { value: 0.2, color: "#3b82f6" },  // blauw tot 0,20
  { value: 0.25, color: "#22c55e" }, // groen
  { value: 0.35, color: "#eab308" }, // geel
  { value: 0.7, color: "#ef4444" },  // rood
];

// Layout profiles: bootstrap the price chart to look like a known provider app.
// "bars"           -> classic bar chart, colored per price via a stop gradient (like today).
// "line"           -> smooth single-color line, no per-price coloring (Frank Energie style).
// "line-threshold" -> smooth line/area colored by whether a value is above or below the
//                      average of the shown prices (Tibber style).
export const PRICE_PROFILES = {
  default: {
    chart_style: "bars",
    price_stops: DEFAULT_PRICE_STOPS,
  },
  zonneplan: {
    chart_style: "bars",
    price_stops: [
      { value: 0.0, color: "#bbf7d0" },
      { value: 0.15, color: "#4ade80" },
      { value: 0.25, color: "#16a34a" },
      { value: 0.35, color: "#15803d" },
      { value: 0.6, color: "#052e16" },
    ],
    grey_past: true,          // hours that have already passed render grey instead of price-colored
    grey_unknown_value: 0.20, // slots without a known price yet render as a grey bar at this reference height
  },
  frank: {
    chart_style: "line",
    line_color: "#F2994A",
  },
  tibber: {
    chart_style: "line-threshold",
    color_below: "#00C9A7",
    color_above: "#FF7A29",
  },
  anwb: {
    chart_style: "bars",
    highlight_now: true, // color is not price-based: flat bar_color, except the current hour
    bar_color: "#1c4e80",
    bar_color_now: "#29b6f6",
  },
  eneco: {
    chart_style: "bars",
    bar_radius: "6px 6px 0 0",
    price_stops: [
      { value: 0.0, color: "#43a047" },
      { value: 0.299, color: "#43a047" },
      { value: 0.30, color: "#e53935" },
      { value: 1.0, color: "#e53935" },
    ],
  },
};

export const DEFAULTS = {
  show_flow: true,
  show_price: true,
  display_zero: false,
  price_hours: 24,
  price_start: "midnight", // "now" | "midnight"
  price_lookback_hours: 2, // 1-12: how far back the axis starts when price_start is "now"
  car_mode: "row",          // "row" (all devices at once) | "scroll" | "merged"
  car_scroll_interval: 5,   // seconds
  language: "auto",         // "auto" | "nl" | "en" | "de"
  flow_speed: 1.0,          // overall speed multiplier for the flowing dashes
  flow_max_power: 5000,     // W at which flow runs at full speed (and above)
  flow_off_delay: 20,       // seconds at ~0 W before a line fades out
  price_unit: "€/kWh",
  price_use_tibber_service: false, // true = fetch prices via the tibber.get_prices service call instead of price_entity attributes (for Tibber setups whose sensor has no price-array attribute)
  color_solar: "#f5c518",
  color_battery: "#4caf50",
  color_grid: "#ff6b5e",
  color_car: "#a78bfa",
  color_home: "#7dd3fc",
  include_car_in_home: false,
  battery_ring: true, // false = plain square icon like the other nodes, instead of the SoC ring
  car_ring: true,     // false = plain square icon; ring tracks whichever car is currently shown
  use_visual_layout: false, // true = show a house photo behind the flow diagram instead of abstract wires
  icon_shape: "square",   // "square" (rounded squares) | "round" (circles, Bubble Card style)
  reduce_effects: false, // true = drop the neon glow filter / text-shadow, for weaker-GPU devices
  wire_style: "dashed", // "dashed" (flowing dashes, current look) | "neon" (solid glowing line)
  price_stops: DEFAULT_PRICE_STOPS,
  price_profile: "default", // "default" | "zonneplan" | "frank" | "tibber" | "anwb" | "eneco"
  price_relative_hours: false, // extra x-axis row: hours counted from now ("nu", 1, 2, 3…)
  price_show_day_marker: false, // thin line + "tomorrow" label where the axis crosses midnight
  gas_price_entity: "", // optional: shown next to the electricity price in the chart header
  chart_auto_scroll: false, // cycle price -> solar -> battery tabs automatically
  chart_scroll_interval: 8, // seconds between automatic tab switches
  // ---- fork additions ----
  solar_position: "right",  // "right" (grid top-left, solar top-right) | "left" (original layout)
  house_image_entity: "",   // image.* entity whose picture replaces the built-in house photo
  house_image_url: "",
  house_label_position: "left", // visual layout: "Home" text "left" of, "above" or "below" the picture
  house_image_scale: 100,   // size of the house picture in % of the flow height (30-130)      // alternative: plain URL, e.g. /local/haus.png
  visual_anchors: null,     // { grid:{x,y}, solar:{x,y}, battery:{x,y}, devices:{x,y} } in % of the picture
  history_range: "today",   // default time span for solar/grid/battery/usage/device charts
  show_daily_energy: true,  // small "today kWh" line with a direction arrow under every node
  tap_action: "graph",      // "graph" | "more-info" | "none"
  hold_action: "more-info", // "graph" | "more-info" | "none"
  color_grid_export: "#22c55e", // grid chart: area color for export (below zero)
  flow_min_power: 5,        // W: below this a branch counts as idle (line hidden; idle devices hidden unless display_zero)
  color_day_in: "#34d399",  // daily kWh into the house
  color_day_out: "#fb923c", // daily kWh out of the house
  grid_mode: "single",      // "single" (grid_power, signed) | "dual" (grid_import_power + grid_export_power)
  grid_invert: false,       // single: true = positive means export
  battery_mode: "dual",     // "dual" (battery_charge_power + battery_discharge_power) | "single" (battery_power, signed)
  battery_invert: false,    // single: true = positive means charging
  energy_grid_mode: "dual", // daily kWh: "dual" (energy_grid_import + energy_grid_export) | "single" (energy_grid, signed)
  energy_battery_mode: "dual",
  solar_forecast: true,     // solar forecast from the HA energy dashboard (Forecast.Solar, Solcast …), if configured there
  solar_forecast_node: true, // also show today's forecast kWh under the solar node
  device_colors: "energy",  // "energy" = same colours as the HA energy dashboard (fallback: auto) | "auto"
  devices_collapse: "expanded", // device row: "expanded" | "collapsed" | "top" (biggest N)
  devices_top_n: 4,
  show_ratios: true,        // PV self-consumption + self-sufficiency gauges under the flow
  date_selection: "auto",   // "auto" (follow the HA energy date selection card), "card" (own date bar), "none"
  price_show_costs: true,
  home_show_costs: true,    // today's electricity costs under the house   // price chart: costs of the grid import today (and yesterday for windows > 24 h)
  price_axis_auto: true,    // price chart: axis starts just below the lowest price (negative prices supported)
  price_show_minmax: false, // mark each day's highest / lowest price in the price chart
  // "Usage" tab: last-hour power (W) breakdown by source (solar/battery/grid). Reuses the
  // solar_power/battery_charge_power/battery_discharge_power/grid_power entities already
  // configured for the flow diagram — no separate entities needed.
};

// Device presets for the "devices" list (formerly cars only). `type: "car"` keeps the
// car-specific behaviour (charging label, SoC ring, guest-car detection).
export const DEVICE_PRESETS = [
  { id: "car", icon: "mdi:car-electric" },
  { id: "wallbox", icon: "mdi:ev-station" },
  { id: "ac", icon: "mdi:air-conditioner" },
  { id: "heatpump", icon: "efp:heat-pump" },
  { id: "gardenpump", icon: "mdi:water-pump" },
  { id: "oven", icon: "mdi:toaster-oven" },
  { id: "hob", icon: "mdi:stove" },
  { id: "waterheater", icon: "mdi:water-boiler" },
  { id: "washer", icon: "mdi:washing-machine" },
  { id: "dryer", icon: "mdi:tumble-dryer" },
  { id: "dishwasher", icon: "mdi:dishwasher" },
  { id: "pool", icon: "mdi:pool" },
  { id: "heater", icon: "mdi:heating-coil" },
  { id: "other", icon: "mdi:power-plug" },
];

// Colors used for device series in the "devices" chart when a device has no own color.
// Candidate colours for devices (vivid, readable on dark and light backgrounds). The card
// picks from these the one that differs most (CIELAB distance) from all colours in use.
export const DEVICE_PALETTE = [
  "#a78bfa", "#f472b6", "#2dd4bf", "#a3e635", "#fdba74", "#ffffff", "#0e7490", "#7c3aed",
  "#b45309", "#be123c", "#fda4af", "#4d7c0f", "#60a5fa", "#f59e0b", "#d946ef", "#94a3b8",
  "#4ade80", "#6366f1", "#fde68a", "#06b6d4", "#38bdf8", "#fb923c", "#facc15", "#f87171",
  "#c084fc", "#5eead4", "#e879f9", "#bef264", "#93c5fd", "#ef4444", "#10b981", "#8b5cf6",
  "#ec4899", "#84cc16", "#14b8a6", "#c2410c", "#e2e8f0", "#eab308", "#22d3ee", "#9333ea",
];

// Selectable time spans for the history charts (hours; "today" = since midnight).
export const HISTORY_RANGES = [
  { id: "1h", hours: 1 },
  { id: "6h", hours: 6 },
  { id: "today", hours: null },
  { id: "24h", hours: 24 },
  { id: "48h", hours: 48 },
  { id: "7d", hours: 168 },
];
export const PRICE_RANGES = [12, 24, 48];

// Default anchor points (in % of the house picture) where each wire ends in the visual layout.
export const DEFAULT_ANCHORS = {
  grid_left: { x: 17, y: 52 },  // grid node on the left (default in this fork): left wall
  grid_right: { x: 80, y: 40 }, // grid node on the right (original layout): right wall
  solar: { x: 46, y: 31 },      // roof panels
  battery: { x: 58, y: 63 },
  devices: { x: 76, y: 81 },
};

// Own icons (prefix "efp:") for things MDI doesn't draw convincingly. Everything else is
// passed straight to <ha-icon>.
const EFP_ICONS = {
  // heat pump outdoor unit: housing, fan with three blades, grille, feet and rising warmth
  "heat-pump": svg`
    <path d="M8.2 4.4c-.7-.7.7-1.3 0-2M11.2 4.4c-.7-.7.7-1.3 0-2M14.2 4.4c-.7-.7.7-1.3 0-2" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"></path>
    <rect x="1.8" y="6" width="20.4" height="13.2" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.7"></rect>
    <circle cx="8.6" cy="12.6" r="4.4" fill="none" stroke="currentColor" stroke-width="1.3"></circle>
    <g fill="currentColor">
      <path d="M8.6 12.6c-.9-1.4-.7-3.3.9-3.9 1.4.9 1.1 2.9-.9 3.9z"></path>
      <path d="M8.6 12.6c-.9-1.4-.7-3.3.9-3.9 1.4.9 1.1 2.9-.9 3.9z" transform="rotate(120 8.6 12.6)"></path>
      <path d="M8.6 12.6c-.9-1.4-.7-3.3.9-3.9 1.4.9 1.1 2.9-.9 3.9z" transform="rotate(240 8.6 12.6)"></path>
      <circle cx="8.6" cy="12.6" r=".9"></circle>
    </g>
    <path d="M15.4 9.6h4.2M15.4 12.6h4.2M15.4 15.6h4.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
    <path d="M5 19.2v1.8M19 19.2v1.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"></path>`,
};

export function renderIcon(icon, cls = "") {
  if (icon && icon.startsWith("efp:") && EFP_ICONS[icon.slice(4)]) {
    return html`<svg class="efp-icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${EFP_ICONS[icon.slice(4)]}</svg>`;
  }
  return html`<ha-icon class="${cls}" icon="${icon || "mdi:power-plug"}"></ha-icon>`;
}
