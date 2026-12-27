import { html, css, svg, nothing } from "lit";
import { HA_DESIGN, renderIcon, DEFAULT_ANCHORS, DEVICE_PRESETS } from "./constants.js";

// ---------------------------------------------------------------------------------------
// Second layout of the card ("modern"), drawn in the look of the Rondo tiles, plus the
// reduced "mirror" layout. Everything here only draws; the data (live values, daily kWh,
// prices, statistics) comes from the methods of the card itself. The methods are mixed into
// the card's prototype, all of them start with _m.
// ---------------------------------------------------------------------------------------
export const MODERN = (() => {
  const HOUR = 3600000, DAY = 86400000, STORE = "efp-view";
  const TXT = {
    de: {
      title: "Strom", overview: "Übersicht", price: "Preis", rings: "Energiefluss", bars: "Balken", house: "Haus", list: "Liste", clock: "Tagesuhr", flow: "Stromfluss", sun: "Sonne", grid: "Netz", feed: "Einspeisung", import: "Bezug", home: "Haus", battery: "Akku", devices: "Geräte",
      loads: "lädt", supplies: "liefert", origin: "Herkunft", use: "Verwendung", costs: "Kosten", autarky: "Autarkie", self: "Eigenverbrauch", preview: "Vorschau", today: "Heute", week: "7 Tage", date: "Datum", now: "Jetzt", total: "Gesamt", open: "noch offen", tomorrow: "morgen", cheap: "günstig",
      priceNow: "Strompreis jetzt", start: "Beste Startzeit", startNow: "jetzt starten", cheapest: "günstigste Zeit", saves: "spart {0} €", little: "später kaum günstiger", from: "ab {0}", yesterday: "Gestern", avg: "Schnitt heute", all: "Alle {0} anzeigen", less: "Weniger", untracked: "Nicht erfasst", history: "Verlauf", share: "Anteil", right: "gerade", back: "Zurück", hours: "Std.",
      cheapNow: "Günstig", midNow: "Mittel", dearNow: "Teuer", until: "ab {0} teurer", later: "ab {0} günstiger", stay: "bleibt vorerst so", noData: "Noch keine Daten", loading: "Wird geladen …", noPrice: "Kein Strompreis eingerichtet", noPlan: "Lege im Editor bei einem Gerät Laufzeit und kWh fest, dann steht hier die beste Startzeit.", charge: "Akku lädt", period: "Zeitraum", pick: "Zeitpunkt wählen", design: "Ansicht",
      sSun: "Die Sonne deckt gerade {0} %.", sBat: "Der Akku liefert {0}.", sGrid: "Aus dem Netz kommen {0}", sFor: " für {0} ct.", sOut: "{0} gehen ins Netz.", sNight: "Gerade kommt alles aus dem Netz.", kids: "ohne {0}",
    },
    en: {
      title: "Electricity", overview: "Overview", price: "Price", rings: "Energy flow", bars: "Bars", house: "House", list: "List", clock: "Day clock", flow: "Power flow", sun: "Solar", grid: "Grid", feed: "Feed-in", import: "Import", home: "Home", battery: "Battery", devices: "Devices",
      loads: "charging", supplies: "supplying", origin: "Source", use: "Usage", costs: "Costs", autarky: "Self-sufficiency", self: "Self-consumption", preview: "Outlook", today: "Today", week: "7 days", date: "Date", now: "Now", total: "Total", open: "to come", tomorrow: "tomorrow", cheap: "cheap",
      priceNow: "Price now", start: "Best time to start", startNow: "start now", cheapest: "cheapest time", saves: "saves € {0}", little: "hardly cheaper later", from: "from {0}", yesterday: "Yesterday", avg: "Average today", all: "Show all {0}", less: "Less", untracked: "Untracked", history: "History", share: "Share", right: "now", back: "Back", hours: "h",
      cheapNow: "Cheap", midNow: "Medium", dearNow: "Expensive", until: "more expensive from {0}", later: "cheaper from {0}", stay: "no change for now", noData: "No data yet", loading: "Loading …", noPrice: "No electricity price configured", noPlan: "Set run time and kWh for a device in the editor to see its best start time here.", charge: "Battery charging", period: "Period", pick: "Choose a time", design: "View",
      sSun: "Solar covers {0} % right now.", sBat: "The battery supplies {0}.", sGrid: "The grid supplies {0}", sFor: " at {0} ct.", sOut: "{0} go to the grid.", sNight: "Everything comes from the grid right now.", kids: "without {0}",
    },
  };
  // Typical run time (h) and energy (kWh) per run, used until the device has its own values
  const RUN = { dishwasher: [2, 1], washer: [2, 0.8], dryer: [2, 1.8], car: [4, 20], wallbox: [4, 20] };
  const day0 = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return +d; };
  const plus = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); return +d; };
  const sum = (a) => a.reduce((x, y) => x + (y || 0), 0);
  const pos = (v) => Math.max(0, v || 0);
  const fmts = {};
  const dfs = {}, df = (l, t, o) => (dfs[l + JSON.stringify(o)] ||= new Intl.DateTimeFormat(l, o)).format(t);
  const nf = (l, v, d) => (fmts[l + d] ||= new Intl.NumberFormat(l, { minimumFractionDigits: d, maximumFractionDigits: d })).format(v);
  const PV = "var(--m-pv)", BAT = "var(--m-bat)", IN = "var(--m-in)", OUT = "var(--m-out)", DEV = "var(--m-dev)", INK = "var(--m-ink)", MUT = "var(--m-mut)";
  /** Monotone curve through all points, without overshooting. */
  const curve = (p) => {
    const n = p.length; if (n < 2) return n ? `M${p[0][0]} ${p[0][1]}h.01` : "";
    const d = p.slice(1).map((q, i) => (q[1] - p[i][1]) / (q[0] - p[i][0] || 1)), m = p.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])));
    return p.reduce((o, [x, y], i) => { if (!i) return `M${x.toFixed(1)} ${y.toFixed(1)}`; const [a, b] = p[i - 1], w = (x - a) / 3; return `${o}C${(a + w).toFixed(1)} ${(b + m[i - 1] * w).toFixed(1)} ${(x - w).toFixed(1)} ${(y - m[i] * w).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`; }, "");
  };
  const ico = (i, s = 21, c = "") => html`<span class="i" style="--mdc-icon-size:${s}px;${c ? `color:${c}` : ""}">${renderIcon(i)}</span>`;
  const sym = (i, c, s = 38) => html`<span class="sym" style="--k:${c};width:${s}px;height:${s}px">${ico(i, Math.round(s * 0.56))}</span>`;
  const socIcon = (v) => (v == null ? "mdi:battery" : v < 6 ? "mdi:battery-outline" : v > 95 ? "mdi:battery" : `mdi:battery-${Math.max(10, Math.min(90, Math.round(v / 10) * 10))}`);
  /** Average price per step of the axis (v in €/kWh). */
  const priceSteps = (pts, from, n, step = HOUR) => {
    const out = new Array(n).fill(null); if (!pts.length) return out;
    const gaps = pts.slice(1).map((q, i) => q.t - pts[i].t).filter((g) => g > 60000).sort((a, b) => a - b), len = Math.min(DAY, gaps[gaps.length >> 1] || HOUR), s = new Array(n).fill(0), w = new Array(n).fill(0);
    pts.forEach((p, i) => { const e = Math.min(pts[i + 1]?.t ?? p.t + len, p.t + Math.max(len, 12 * HOUR)); for (let k = Math.max(0, Math.floor((p.t - from) / step)); k < n; k++) { const a = Math.max(p.t, from + k * step), b = Math.min(e, from + (k + 1) * step); if (a >= e) break; if (b > a) { s[k] += p.v * (b - a); w[k] += b - a; } } });
    return s.map((v, i) => (w[i] ? v / w[i] : null));
  };
  const band = (v, lo, hi) => (hi - lo < 0.005 ? 1 : (v - lo) / (hi - lo) < 0.34 ? 0 : (v - lo) / (hi - lo) < 0.67 ? 1 : 2);
  const TONE = ["var(--m-lo)", "var(--m-mid)", "var(--m-hi)"];
  let uid = 0;

  const methods = {
    _mT(k, ...a) { const l = this._mLang().startsWith("de") ? "de" : "en"; return a.reduce((s, x, i) => s.replace(`{${i}}`, x), TXT[l][k] ?? TXT.en[k] ?? k); },
    _mLang() { const l = this._config?.language; return l && l !== "auto" ? l : this.hass?.locale?.language || this.hass?.language || "en"; },
    _mN(v, d = 1) { return v == null || isNaN(v) ? "–" : nf(this._mLang(), v, d); },
    _mW(v) { return v == null ? "–" : Math.abs(v) >= 1000 ? `${this._mN(v / 1000, 2)} kW` : `${this._mN(Math.abs(v) < 0.5 ? 0 : v, 0)} W`; },
    _mK(v) { return v == null ? "–" : `${this._mN(v, Math.abs(v) >= 100 ? 0 : 1)} kWh`; },
    _mClock(t) { const d = new Date(t), h = df(this._mLang(), d, { hour: "2-digit", minute: "2-digit" }), n = Math.round((day0(t) - day0()) / DAY); return n === 0 ? h : n === 1 ? `${this._mT("tomorrow")} ${h}` : `${df(this._mLang(), d, { weekday: "short" })} ${h}`; },

    // ---------- chosen views: config gives the default, a choice made in the card is kept per browser ----------
    _mGet(k) {
      const def = { flow: this._config.flow_view || "rings", dev: this._config.devices_style || "list", range: this._config.modern_range || "preview" }[k];
      if (!this._mv) { try { this._mv = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { this._mv = {}; } }
      const s = this._mv[k]; return s && s.def === def ? s.v : def;
    },
    _mSet(k, v) {
      const def = { flow: this._config.flow_view || "rings", dev: this._config.devices_style || "list", range: this._config.modern_range || "preview" }[k];
      this._mGet(k); this._mv = { ...this._mv, [k]: { v, def } }; this._ms = null;
      try { localStorage.setItem(STORE, JSON.stringify(this._mv)); } catch (e) { /* only for now */ }
      this.requestUpdate();
    },

    // ---------- data ----------
    /** Index of the device whose meter already contains this one (energy dashboard: "included in"), so nothing counts twice. */
    _mParents(devs) {
      const list = this._energyPrefs()?.device_consumption || []; if (!list.length) return devs.map(() => -1);
      return devs.map((d) => { const p = d.energy && list.find((x) => x.stat_consumption === d.energy)?.included_in_stat; return p ? devs.findIndex((x) => x !== d && x.energy === p) : -1; });
    },
    _mNet(vals, parents) { const out = vals.slice(); parents.forEach((p, i) => { if (p >= 0 && out[p] != null && vals[i] != null) out[p] = Math.max(0, out[p] - vals[i]); }); return out; },
    _mPrices() {
      const c = this._config; if (!c.price_entity && !c.price_use_tibber_service) return { pts: [], cur: null, on: false };
      if (c.price_use_tibber_service) this._ensureTibberPrices();
      const { points, current } = this._priceData(); return { pts: points, cur: current, on: true };
    },
    _mContext() {
      const c = this._config, now = Date.now(), P = this._period(), past = !!(P && !P.live), hass = this.hass;
      const v = past ? { solar: null, grid: null, charge: null, discharge: null, soc: null } : this._liveV(), home = past ? null : this._homePower(v), bat = v.charge == null && v.discharge == null ? null : (v.discharge || 0) - (v.charge || 0), thr = this._thr();
      const raw = this._devices(), cols = this._devColors(), daily = this._daily(raw), parents = this._mParents(raw), watt = (id) => { const s = hass.states[id]; if (!s) return null; const x = parseFloat(s.state), u = s.attributes?.unit_of_measurement; return isNaN(x) ? null : x * (u === "kW" ? 1000 : u === "MW" ? 1e6 : 1); };
      const live = this._mNet(raw.map((d) => (past || !d.power ? null : watt(d.power))), parents);
      const kids = raw.map((_, i) => raw.filter((x, j) => parents[j] === i).map((x) => x.name));
      const devs = raw.map((d, i) => ({ i, name: d.name || this._t("dev_" + d.type), type: d.type, icon: this._deviceIcon(d), color: cols[i], w: live[i], thr: d.min_power !== undefined && d.min_power !== "" && !isNaN(parseFloat(d.min_power)) ? Math.max(0, parseFloat(d.min_power)) : Math.min(thr, 15), entity: d.power || d.energy || d.soc, soc: d.type === "car" && d.soc && !past ? parseFloat(hass.states[d.soc]?.state) : NaN, raw: d, kids: kids[i], show: d.show || "default" }));
      this._mNet(daily?.devices || raw.map(() => null), parents).forEach((q, i) => { devs[i].day = q; });
      this._devEntities = devs.map((d) => d.entity);
      const range = P ? "period" : this._mGet("range"), spec = P ? { id: `p${P.start}-${P.end}`, start: P.start, end: P.live ? Math.min(P.end, now) : P.end, past, label: P.label } : range === "week" ? { id: "p7", start: plus(day0(), -6), end: now } : { id: "today", start: day0(), end: now };
      const e = this._devEnergy(spec), ok = !!e?.loaded, bn = ok ? e.buckets.length : 0, zero = () => new Array(bn).fill(0);
      // energy per bucket, split by where it came from
      const S = ok ? e.solar : [], G = ok ? e.grid : { pos: [], neg: [] }, B = ok ? e.batt : { pos: [], neg: [] };
      const self = S.map((x, i) => Math.max(0, x - G.neg[i] - B.neg[i])), dv = devs.map((d) => { const r = ok && e.per.find((x) => x.d.idx === d.i); return r ? r.vals : zero(); });
      devs.forEach((d) => { d.vals = dv[d.i]; });
      const homeB = ok ? e.home : [], known = homeB.map((_, i) => sum(dv.map((a) => a[i]))), rest = homeB.map((h, i) => Math.max(0, h - known[i]));
      // today the exact daily meters win over the sum of the statistics
      devs.forEach((d) => { d.kwh = sum(d.vals); d.eur = ok && e.costs ? e.costs.dev[e.per.findIndex((x) => x.d.idx === d.i)] ?? null : null; });
      const T = { sun: sum(S), self: sum(self), in: sum(G.pos), out: sum(G.neg), dis: sum(B.pos), cha: sum(B.neg), home: sum(homeB) };
      const loose = { i: -1, name: this._mT("untracked"), icon: "mdi:help-circle-outline", color: "var(--m-mut)", vals: rest, kwh: sum(rest), eur: ok && e.costs ? e.costs.untracked : null, w: home == null ? null : Math.max(0, home - sum(live.map(pos))), kids: [] };
      const price = this._mPrices(), today = this._mSteps(price.pts, day0(), Math.round((plus(day0(), 1) - day0()) / HOUR)), known2 = [...today, ...this._mSteps(price.pts, plus(day0(), 1), 24)].filter((x) => x != null), lo = Math.min(...known2), hi = Math.max(...known2);
      let cost = null; if (c.price_show_costs !== false && this._src("grid").entities.length) { if (P) cost = this._periodCost(P, price.pts); else { this._ensureCostData(); cost = this._costFor(day0(), price.pts); } }
      const dy = daily || {}, clamp = (x) => Math.max(0, Math.min(1, x));
      return { c, P, past, now, v, bat, home, thr, devs, loose, daily: dy, parents, range, spec, e, ok, stale: !!e?.stale, S, G, B, self, homeB, T, price, lo, hi, cost, single: !P || P.end - P.start < 1.1 * DAY,
        cons: dy.solar > 0.01 && dy.gridOut != null ? clamp((dy.solar - dy.gridOut) / dy.solar) : null, aut: dy.home > 0.01 && dy.gridIn != null ? clamp(1 - dy.gridIn / dy.home) : null };
    },
    _mSteps: (pts, from, n, step = HOUR) => priceSteps(pts, from, n, step),
    _mTone(x, v) { return x.lo === Infinity ? "var(--m-mid)" : TONE[band(v, x.lo, x.hi)]; },

    // ---------- small parts ----------
    /** Daily amount with its symbol, as in the classic layout. dir: arrow at the symbol. */
    _mDay(icon, v, color, dir, title) { return v == null || this._config.show_daily_energy === false ? nothing : html`<span class="dl" title=${title || ""}><span class="di" style="color:${color}">${renderIcon(icon)}${dir ? html`<ha-icon class="db" icon=${dir}></ha-icon>` : nothing}</span>${this._mK(v)}</span>`; },
    _mDayOf(x, kind) {
      const d = x.daily, T = (k) => this._mT(k);
      if (kind === "solar") { const f = !x.P && x.c.solar_forecast_node !== false ? this._forecastToday() : null; return html`${this._mDay("mdi:solar-power-variant", d.solar, PV, "mdi:arrow-top-right-thick", T("sun"))}${f == null ? nothing : this._mDay("mdi:weather-partly-cloudy", f, MUT, "", this._t("forecast_today"))}`; }
      if (kind === "grid") return html`${this._mDay("mdi:transmission-tower-export", d.gridIn, IN, "", T("import"))}${this._mDay("mdi:transmission-tower-import", d.gridOut, OUT, "", T("feed"))}`;
      if (kind === "battery") return html`${this._mDay("mdi:battery-arrow-down", d.battOut, BAT, "", T("supplies"))}${this._mDay("mdi:battery-arrow-up", d.battIn, BAT, "", T("loads"))}`;
      const eur = x.c.home_show_costs === false ? null : x.cost?.eur;
      return html`${this._mDay("mdi:home-lightning-bolt-outline", d.home, INK, "", T("home"))}${eur == null ? nothing : html`<span class="dl" title=${T("costs")}><span class="di" style="color:var(--m-lo)"><ha-icon icon="mdi:cash"></ha-icon></span>${this._mN(eur, 2)} €</span>`}`;
    },
    _mEv(key) { const e = this._nodeEvents(key); return e; },
    _mSeg(items, cur, run, label) { return html`<div class="seg" role="group" aria-label=${label || ""}>${items.map(([id, l]) => html`<button aria-pressed=${id === cur} @click=${() => run(id)}>${l}</button>`)}</div>`; },
    _mIcons(items, cur, run) { return html`<div class="isw" role="group">${items.map(([id, i, l]) => html`<button aria-pressed=${id === cur} aria-label=${l} title=${l} @click=${() => run(id)}>${ico(i, 19)}</button>`)}</div>`; },
    _mWire(key, power, reversed, d, color, w = 2.5, thr = null) {
      const c = this._config, st = this._wireState("m:" + key, power, reversed, thr), rate = Math.min(1, Math.abs(power || 0) / Math.max(100, c.flow_max_power ?? 5000)) * Math.max(0.1, c.flow_speed ?? 1), dur = 60 / Math.max(9, 260 * rate);
      if (st.show) this._scheduleFlowTick();
      return svg`<path class="mb" d=${d} style="stroke:${st.show ? color : "var(--m-line)"};stroke-opacity:${st.show ? 0.32 : 0.6}" stroke-width=${w}></path>${st.show ? svg`${c.reduce_effects ? nothing : svg`<path class="live mw mg ${st.reversed ? "rv" : ""}" data-speed=${dur} d=${d} style="stroke:${color};opacity:${st.fade === "out" ? 0 : 1}" stroke-width=${w + 5}></path>`}<path class="live mw ${st.reversed ? "rv" : ""} ${st.moving ? "" : "still"}" data-speed=${dur} d=${d} style="stroke:${color};opacity:${st.fade === "out" ? 0 : 1}" stroke-width=${w + 0.6}></path>` : nothing}`;
    },
    _mNode({ key, x, y, icon, color, val, name, on, ring, badge, day, side, size = 56 }) {
      const ev = this._mEv(key);
      return html`<button class="nd ${side || ""} ${on ? "on" : ""}" style="left:${x}px;top:${y}px;--k:${color};--z:${size}px" aria-label="${name}: ${val}" @pointerdown=${ev.down} @pointerup=${ev.up} @pointermove=${ev.move} @pointerleave=${ev.cancel} @pointercancel=${ev.cancel} @contextmenu=${(e) => e.preventDefault()} @keydown=${(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this._doAction(key, "tap"); } }}>
        <span class="ci ${ring ? "rg" : ""}" style=${ring ? `--ring:${ring}` : ""}>${ico(icon, Math.round(size * 0.45))}${badge ? html`<span class="bd"><ha-icon icon=${badge}></ha-icon></span>` : nothing}</span>
        <span class="nt"><b>${val}</b><small>${name}</small>${day || nothing}</span></button>`;
    },
    /** Devices worth a place in the flow: running ones, biggest first. */
    _mActive(x, max) { const l = x.past ? x.devs.filter((d) => d.day > 0.05).sort((a, b) => b.day - a.day) : x.devs.filter((d) => d.w != null && (d.show === "always" || (d.show !== "active" && x.c.display_zero) || d.w > d.thr)).sort((a, b) => b.w - a.w); return { l: l.slice(0, max), n: l.length }; },
    _mShareRing(x) {
      const h = Math.max(1, x.home || 0), sun = Math.min(h, pos((x.v.solar || 0) - pos(-(x.v.grid || 0)) - pos(-x.bat))), ac = Math.min(h - sun, pos(x.bat)), a = (sun / h) * 100, b = a + (ac / h) * 100;
      return x.home == null || x.home < 1 ? "var(--m-line)" : `conic-gradient(${PV} 0 ${a}%,${BAT} ${a}% ${b}%,${IN} ${b}% 100%)`;
    },
    _mBatInfo(x) { const soc = x.v.soc, on = x.bat != null && Math.abs(x.bat) > x.thr, w = on ? `${this._mT(x.bat < 0 ? "loads" : "supplies")} ${this._mW(Math.abs(x.bat))}` : this._mT("battery"); return { soc, on, icon: socIcon(soc), val: soc == null ? this._mW(x.bat == null ? null : Math.abs(x.bat)) : `${this._mN(soc, 0)} %`, name: soc == null && on ? this._mT(x.bat < 0 ? "loads" : "supplies") : w, badge: on ? (x.bat < 0 ? "mdi:arrow-right-bold" : "mdi:arrow-left-bold") : "" }; },

    // ---------- flow: rings ----------
    _mRings(x, W) {
      const { c, v } = x, m = W / 2, gx = Math.max(48, W * 0.165), bx = W - gx, sun = !!c.solar_power, grid = this._src("grid").entities.length > 0, bat = this._src("battery").entities.length > 0 || !!c.battery_soc, y2 = sun ? 86 : 42, act = this._mActive(x, Math.max(3, Math.min(5, Math.floor(W / 70)))), out = (v.grid || 0) < 0, gc = out ? OUT : IN, B = this._mBatInfo(x);
      const lines = c.show_daily_energy === false ? 0 : 2, yt = y2 + 56 + 38 + lines * 17, n = act.l.length, hy = yt + 6, by = hy + 38, dy = by + 12, on = (p) => p != null && Math.abs(p) > x.thr, total = sum(x.devs.map((d) => (d.w > d.thr ? d.w : 0))), kwh = x.devs.some((d) => d.day != null) ? sum(x.devs.map((d) => d.day)) : null;
      const xs = act.l.map((_, i) => (W / n) * (i + 0.5)), R = 28, H = n ? dy + 38 + 30 + (lines ? 17 : 0) + 4 : x.devs.length ? hy + 32 : yt;
      return html`<div class="fw" style="height:${H}px"><svg class="fs" width=${W} height=${H} aria-hidden="true">
          ${sun ? this._mWire("sun", v.solar, false, `M${m} 56V${y2}`, PV) : nothing}
          ${grid ? this._mWire("grid", v.grid, out, `M${gx + R} ${y2 + R}H${m - R}`, gc) : nothing}
          ${bat ? this._mWire("bat", x.bat, (x.bat || 0) > 0, `M${m + R} ${y2 + R}H${bx - R}`, BAT) : nothing}
          ${n ? this._mWire("devs", x.past ? 0 : total, false, `M${m} ${hy + 28}V${by}`, DEV, 2.5, 1) : nothing}
          ${act.l.map((d, i) => { const X = xs[i], s = Math.abs(X - m) < 8 ? 0 : X < m ? -1 : 1; return this._mWire("dev" + d.i, x.past ? 0 : d.w, false, s ? `M${m} ${by}H${X - s * 7}Q${X} ${by} ${X} ${by + 7}V${dy}` : `M${m} ${by}V${dy}`, d.color, 2.2, d.thr); })}
        </svg>
        ${sun ? this._mNode({ key: "solar", x: m, y: 0, icon: "mdi:solar-power-variant", color: PV, val: x.past ? this._mK(x.daily.solar) : this._mW(v.solar), name: this._mT("sun"), on: on(v.solar), badge: on(v.solar) ? "mdi:arrow-down-bold" : "", day: x.past ? nothing : this._mDayOf(x, "solar"), side: "sd" }) : nothing}
        ${grid ? this._mNode({ key: "grid", x: gx, y: y2, icon: "mdi:transmission-tower", color: on(v.grid) ? gc : MUT, val: x.past ? this._mK(x.daily.gridIn) : this._mW(v.grid == null ? null : Math.abs(v.grid)), name: this._mT(on(v.grid) ? (out ? "feed" : "import") : "grid"), on: on(v.grid), badge: on(v.grid) ? (out ? "mdi:arrow-left-bold" : "mdi:arrow-right-bold") : "", day: this._mDayOf(x, "grid") }) : nothing}
        ${this._mNode({ key: "home", x: m, y: y2, icon: "mdi:home", color: INK, val: x.past ? this._mK(x.daily.home) : this._mW(x.home), name: this._mT("home"), on: true, ring: x.past ? "var(--m-line)" : this._mShareRing(x), day: this._mDayOf(x, "home") })}
        ${bat ? this._mNode({ key: "battery", x: bx, y: y2, icon: B.icon, color: BAT, val: x.past ? this._mK(x.daily.battOut) : B.val, name: B.name, on: B.on, ring: B.soc != null && c.battery_ring !== false ? `conic-gradient(${BAT} 0 ${B.soc}%,var(--m-line) ${B.soc}% 100%)` : "", badge: B.badge, day: this._mDayOf(x, "battery") }) : nothing}
        ${x.devs.length ? html`<button class="hub" style="top:${hy}px" @click=${() => this._mJump()}>${ico("mdi:power-socket-de", 17)}<b>${this._mT("devices")}</b><span>${[x.past ? "" : this._mW(total), kwh != null ? this._mK(kwh) : ""].filter(Boolean).join(", ")}</span></button>` : nothing}
        ${act.l.map((d, i) => this._mNode({ key: "dev:" + d.i, x: xs[i], y: dy, icon: d.icon, color: d.color, val: x.past ? this._mK(d.day) : this._mW(d.w), name: isNaN(d.soc) ? d.name : `${d.name} ${this._mN(d.soc, 0)} %`, on: d.w > d.thr, day: x.past || d.day == null || !lines ? nothing : html`<span class="dl">${this._mK(d.day)}</span>`, side: "sm", size: 38 }))}
      </div>`;
    },
    _mJump() { this.renderRoot?.querySelector(".mdev")?.scrollIntoView({ behavior: "smooth", block: "start" }); },

    // ---------- flow: two bars ----------
    _mBars(x, W, plain, bare) {
      const { v } = x, live = !x.past, sun = live ? pos(v.solar) : pos(x.daily.solar) * 1000, dis = live ? pos(x.bat) : pos(x.daily.battOut) * 1000, gin = live ? pos(v.grid) : pos(x.daily.gridIn) * 1000, cha = live ? pos(-x.bat) : pos(x.daily.battIn) * 1000, out = live ? pos(-v.grid) : pos(x.daily.gridOut) * 1000, home = live ? pos(x.home) : pos(x.daily.home) * 1000;
      const say = (w) => (live ? this._mW(w) : this._mK(w / 1000)), T = (k) => this._mT(k), dv = (live ? x.devs.map((d) => [d.name, pos(d.w), d.color, d.icon, "dev:" + d.i]) : x.devs.map((d) => [d.name, (d.day || 0) * 1000, d.color, d.icon, "dev:" + d.i])).filter((d) => d[1] >= 10).sort((a, b) => b[1] - a[1]);
      const from = [[T("sun"), sun, PV, "mdi:solar-power-variant", "solar"], [T("battery"), dis, BAT, socIcon(v.soc), "battery"], [T("import"), gin, IN, "mdi:transmission-tower-export", "grid"]].filter((p) => p[1] >= 10);
      const rest = Math.max(0, home - sum(dv.map((d) => d[1]))), to = [...dv, ...(rest >= 10 ? [[T("untracked"), rest, "var(--m-rest)", "mdi:home", "home"]] : []), ...(cha >= 10 ? [[T("charge"), cha, BAT, "mdi:battery-arrow-up", "battery"]] : []), ...(out >= 10 ? [[T("feed"), out, OUT, "mdi:transmission-tower-import", "grid"]] : [])];
      const row = (l) => { const t = sum(l.map((p) => p[1])) || 1; return html`<div class="tr">${l.map((p) => { const f = p[1] / t, w = f * W; return html`<button style="flex:${Math.max(0.012, f)} 1 0;--k:${p[2]}" title="${p[0]}: ${say(p[1])}" aria-label="${p[0]}: ${say(p[1])}" @click=${() => this._doAction(p[4], "tap")}>${plain || w < 23 ? nothing : ico(p[3], 17)}${!plain && w > 84 ? html`<b>${say(p[1])}</b>` : nothing}</button>`; })}</div>`; };
      if (plain) return html`<div class="thin">${row(from)}</div>`;
      return html`<div class="lb"><span>${T("origin")}</span><span>${say(sum(from.map((p) => p[1])))}</span></div>${row(from)}<div class="lb"><span>${T("use")}</span><span>${[`${T("home")} ${say(home)}`, cha >= 10 ? `${T("battery")} ${say(cha)}` : "", out >= 10 ? `${T("grid")} ${say(out)}` : ""].filter(Boolean).join(", ")}</span></div>${row(to)}${bare ? nothing : this._mDays(x)}`;
    },
    _mDays(x) { const d = x.daily; return x.c.show_daily_energy === false || d.home === undefined ? nothing : html`<div class="days">${this._mDayOf(x, "solar")}${this._mDayOf(x, "grid")}${this._src("battery").entities.length ? this._mDayOf(x, "battery") : nothing}${this._mDayOf(x, "home")}${x.v.soc == null ? nothing : html`<span class="dl"><span class="di" style="color:${BAT}"><ha-icon icon=${socIcon(x.v.soc)}></ha-icon></span>${this._mN(x.v.soc, 0)} %</span>`}</div>`; },

    // ---------- flow: house ----------
    _mHouse(x, W) {
      const { c, v } = x, own = !!((c.house_image_entity && this.hass.states[c.house_image_entity]?.attributes?.entity_picture) || c.house_image_url || c.house_image_media), H = Math.round(Math.min(330, Math.max(250, W * 0.79))), B = this._mBatInfo(x), out = (v.grid || 0) < 0, on = (p) => p != null && Math.abs(p) > x.thr, gc = out ? OUT : IN;
      const chip = (key, cls, icon, k, val, n) => html`<button class="hb ${cls}" style="--k:${k}" aria-label="${n}: ${val}" @click=${() => this._doAction(key, "tap")}>${ico(icon, 18)}<span><b>${val}</b><small>${n}</small></span></button>`;
      const chips = html`${this._src("grid").entities.length ? chip("grid", "g", "mdi:transmission-tower", on(v.grid) ? gc : "#dcdee5", x.past ? this._mK(x.daily.gridIn) : this._mW(v.grid == null ? null : Math.abs(v.grid)), this._mT(on(v.grid) ? (out ? "feed" : "import") : "grid")) : nothing}
        ${c.solar_power ? chip("solar", "s", "mdi:solar-power-variant", PV, x.past ? this._mK(x.daily.solar) : this._mW(v.solar), this._mT("sun")) : nothing}
        ${chip("home", "h", "mdi:home", "#fff", x.past ? this._mK(x.daily.home) : this._mW(x.home), this._mT("home"))}
        ${this._src("battery").entities.length || c.battery_soc ? chip("battery", "a", B.icon, BAT, x.past ? this._mK(x.daily.battOut) : B.val, B.name) : nothing}`;
      const night = this.hass.states["sun.sun"] ? this.hass.states["sun.sun"].state === "below_horizon" : new Date().getHours() < 7 || new Date().getHours() > 19;
      if (own) {
        // own picture: the wires end exactly at the configured points of the picture and only bend outside of it
        const src = this._houseImage(), ar = this._mAr?.src === src ? this._mAr.v : 1, h = H * Math.min(1, (c.house_image_scale ?? 100) / 100) * 0.94, w = Math.min(W * 0.78, h * ar), ph = w / ar, px = (W - w) / 2, py = (H - ph) / 2, at = (k) => { const a = this._anchor(k, "left") || DEFAULT_ANCHORS[k]; return [px + (a.x / 100) * w, py + (a.y / 100) * ph]; };
        const g = at("grid"), s = at("solar"), b = at("battery"), L = Math.max(16, Math.min(px * 0.55, 40)), RR = W - L;
        return html`<div class="scn own" style="height:${H}px"><img src=${src} alt="" style="left:${px}px;top:${py}px;width:${w}px;height:${ph}px" @load=${(e) => { const r = e.target.naturalWidth / e.target.naturalHeight || 1; if (this._mAr?.src !== src || Math.abs(this._mAr.v - r) > 0.01) { this._mAr = { src, v: r }; this.requestUpdate(); } }} />
          <svg class="fs" width=${W} height=${H}>${this._src("grid").entities.length ? this._mWire("hgrid", v.grid, out, `M${L} 50V${g[1]}H${g[0]}`, gc, 3) : nothing}${c.solar_power ? this._mWire("hsun", v.solar, false, `M${RR} 50V${s[1]}H${s[0]}`, PV, 3) : nothing}${this._src("battery").entities.length ? this._mWire("hbat", x.bat, (x.bat || 0) < 0, `M${RR} ${H - 50}V${b[1]}H${b[0]}`, BAT, 3) : nothing}</svg>${chips}</div>`;
      }
      const id = "h" + this._uid, lvl = v.soc == null ? 0.6 : Math.max(0.04, Math.min(1, v.soc / 100)), win = night || !on(v.solar) ? "#ffd98a" : "#cfe6f7";
      return html`<div class="scn ${night ? "nt" : ""}" style="height:${H}px"><svg width="100%" height="100%" viewBox="0 0 372 292" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="${id}a" x1="0" x2="0" y1="0" y2="1"><stop stop-color="var(--sk1)"></stop><stop offset="1" stop-color="var(--sk2)"></stop></linearGradient><linearGradient id="${id}b" x1="0" x2="0" y1="0" y2="1"><stop stop-color="var(--wl1)"></stop><stop offset="1" stop-color="var(--wl2)"></stop></linearGradient><linearGradient id="${id}c" x2="1" y2="1"><stop stop-color="#294a86"></stop><stop offset="1" stop-color="#10203f"></stop></linearGradient><radialGradient id="${id}d"><stop stop-color="#ffd98a" stop-opacity=".9"></stop><stop offset="1" stop-color="#ffb347" stop-opacity="0"></stop></radialGradient></defs>
        <rect x="-60" width="492" height="292" fill="url(#${id}a)"></rect>
        ${night ? svg`<g fill="#fff">${[[40, 40], [92, 22], [150, 52], [214, 74], [262, 20], [348, 96], [18, 88], [118, 74], [336, 26]].map(([a, b], i) => svg`<circle cx=${a} cy=${b} r=${i % 3 ? 0.9 : 1.4} opacity=${i % 2 ? 0.6 : 0.9}></circle>`)}</g><path d="M322 26a17 17 0 1 0 13 29a14 14 0 0 1-13-29z" fill="#e8ecf5"></path>` : svg`<circle cx="310" cy="44" r="70" fill="url(#${id}d)"></circle><circle cx="310" cy="44" r="17" fill="#ffd27a"></circle>`}
        <path d="M-60 214C70 190 130 214 190 208S310 184 432 206V292H-60Z" fill="var(--gd1)"></path><path d="M-60 244C90 226 170 250 250 238S340 232 432 240V292H-60Z" fill="var(--gd2)"></path>
        <g stroke="#9fb0c4" stroke-width="2" fill="none"><path d="M36 236L48 128L60 236M40 200L58 182M56 200L38 182M43 168L54 156M53 168L42 156M30 142H66M34 156H62"></path></g>
        <path d="M128 150H262V238H128Z" fill="url(#${id}b)"></path><path d="M116 154L146 100H268L276 154Z" fill="#3d4048"></path>${c.solar_power ? svg`<path d="M134 148L156 106H252L258 148Z" fill="url(#${id}c)"></path><g stroke="#6d8fd0" stroke-opacity=".6"><path d="M145 127H255M175 106L160 148M194 106L184 148M213 106L208 148M233 106L233 148"></path></g>` : nothing}
        <rect x="142" y="170" width="28" height="26" rx="2" fill=${win}></rect><rect x="180" y="170" width="28" height="26" rx="2" fill=${win}></rect><rect x="222" y="178" width="24" height="60" rx="2" fill="#5c4a3c"></rect><path d="M156 170V196M142 183H170M194 170V196M180 183H208" stroke="#7d715c" stroke-width="1.5"></path>
        ${this._src("battery").entities.length || c.battery_soc ? svg`<rect x="282" y="184" width="30" height="52" rx="5" fill="var(--wl1)"></rect><rect x="288" y="191" width="18" height="38" rx="3" fill="#1c2430"></rect><rect x="288" y=${191 + 38 * (1 - lvl)} width="18" height=${38 * lvl} rx="3" fill="#62d18c"></rect>${this._mWire("sbat", x.bat, (x.bat || 0) > 0, "M262 214H282", BAT, 3)}` : nothing}
        ${this._mWire("sgrid", v.grid, out, "M64 148V196H128", gc, 3)}${c.solar_power && !night ? this._mWire("ssun", v.solar, false, "M290 56L246 112", PV, 3) : nothing}
      </svg>${chips}</div>`;
    },
    _mFlow(x, W) { const f = this._mGet("flow"); return f === "bars" ? this._mBars(x, W) : f === "house" ? html`${this._mHouse(x, W)}${this._mDays(x)}` : this._mRings(x, W); },
    _mFlowSwitch() { return this._mIcons([["rings", "mdi:transit-connection-variant", this._mT("rings")], ["bars", "mdi:view-stream", this._mT("bars")], ["house", "mdi:home-outline", this._mT("house")]], this._mGet("flow"), (v) => this._mSet("flow", v)); },

    // ---------- figures ----------
    _mStats(x) {
      const st = (i, c, v, l) => html`<div class="st">${ico(i, 18, c)}<b>${v}</b><span>${l}</span></div>`;
      const l = [x.cost?.eur != null ? st("mdi:cash", "var(--m-lo)", `${this._mN(x.cost.eur, 2)} €`, `${this._mT("costs")}${x.P ? "" : " " + this._mT("today").toLowerCase()}`) : nothing, x.c.show_ratios !== false && x.aut != null ? st("mdi:home-lightning-bolt-outline", BAT, `${this._mN(x.aut * 100, 0)} %`, this._mT("autarky")) : nothing, x.c.show_ratios !== false && x.cons != null ? st("mdi:solar-power-variant", PV, `${this._mN(x.cons * 100, 0)} %`, this._mT("self")) : nothing].filter((y) => y !== nothing);
      return l.length ? html`<div class="s3" style="grid-template-columns:repeat(${l.length},1fr)">${l}</div>` : nothing;
    },

    // ---------- chart: consumption by source, price curve, slider ----------
    _mRangeBar(x) {
      const cur = x.P || this._mDate ? "date" : x.range, items = [["preview", this._mT("preview")], ["today", this._mT("today")], ["week", this._mT("week")], ["date", this._mT("date")]].filter(([k]) => k !== "preview" || x.price.on);
      const run = (id) => { if (id === "date") { this._mDate = true; this._own = this._own || { kind: "day", start: plus(day0(), -1), end: day0() }; this._ownKind = this._own.kind; this._ms = null; this.requestUpdate(); return; } this._mDate = false; this._own = null; this._ownKind = "day"; this._mSet("range", id); };
      return html`${this._mSeg(items, cur === "preview" && !x.price.on ? "today" : cur, run, this._mT("period"))}${cur === "date" && x.c.date_selection !== "auto" ? this._renderDateBar() : cur === "date" && this._own ? this._renderDateBar() : nothing}`;
    },
    _mChart(x, W, h = 182) {
      if (!x.ok) return html`<div class="empty2" style="height:${h}px">${this._mT("loading")}</div>`;
      const bu = x.e.buckets, hourly = x.e.period === "hour" || x.e.period === "15min", now = x.now, tEnd = plus(day0(), 1);
      let n, from, step = HOUR;
      if (hourly) { from = bu[0]?.t ?? day0(); const last = x.price.pts.length ? x.price.pts[x.price.pts.length - 1].t + 1 : 0, to = x.P ? x.P.end : x.range === "preview" && last > tEnd + 6 * HOUR ? plus(tEnd, 1) : tEnd; n = Math.max(1, Math.round((to - from) / HOUR)); } else { n = bu.length; from = bu[0]?.t ?? day0(); }
      const pr = hourly ? priceSteps(x.P ? [...(x.e.prices || []), ...x.price.pts].sort((a, b) => a.t - b.t) : x.price.pts, from, n, step) : new Array(n).fill(null), at = (i) => (hourly ? from + i * step : bu[i].t), cur = hourly && !x.past ? Math.floor((now - from) / step) : -1;
      const sel = this._ms != null && this._ms < n ? this._ms : cur >= 0 && cur < n ? cur : null, seen = pr.filter((q) => q != null).map((q) => q * 100), hasP = seen.length > 2, key = [W, h, n, from, x.e.fetched, sel, Math.floor(now / 300000), x.price.pts.length, x.price.cur, this._mLang(), x.stale].join("|");
      const L = this._mLang(), lo = Math.min(...seen), hi = Math.max(...seen), ML = hasP ? 28 : 8, MR = 30, TT = 22, BB = 20, iw = W - ML - MR, ih = h - TT - BB, bw = iw / n, X = (q) => ML + q * bw;
      const stepP = [1, 2, 5, 10, 20, 50].find((s) => (hi - lo) / s <= 4) ?? 100, y0 = hasP ? Math.floor((lo - stepP * 0.4) / stepP) * stepP : 0, y1 = hasP ? Math.ceil((hi + stepP * 0.2) / stepP) * stepP : 1, Y = (v) => TT + ((y1 - v) / (y1 - y0 || 1)) * ih;
      const parts = [[x.self, PV], [x.B.pos, BAT], [x.G.pos, IN], [x.G.neg, OUT]], tops = bu.map((_, i) => sum(parts.map((p) => p[0][i]))), top = Math.max(0.4, ...tops), kMax = [0.5, 1, 2, 3, 4, 5, 6, 8, 10, 15, 20, 30, 40, 60, 80, 100, 150, 200, 300, 500, 800, 1200].find((s) => s >= top) ?? Math.ceil(top), K = (v) => (v / kMax) * ih * (hasP ? 0.86 : 0.97);
      const move = (i) => { const j = Math.max(0, Math.min(n - 1, i)); this._ms = j === cur ? null : j; this.requestUpdate(); };
      const drag = (e) => { const el = e.currentTarget; if (e.type === "pointerdown") { try { el.setPointerCapture(e.pointerId); } catch (z) { /* synthetic event */ } this._mDrag = true; } else if (e.type !== "pointermove") { this._mDrag = false; return; } else if (!this._mDrag) return; const r = el.getBoundingClientRect(); move(Math.floor(((e.clientX - r.left - ML) / (r.width - ML - MR)) * n)); };
      const lab = (i) => { const d = new Date(at(i)); return hourly ? df(L, d, { weekday: "short", hour: "2-digit", minute: "2-digit" }) : x.e.period === "month" ? df(L, d, { month: "long", year: "numeric" }) : df(L, d, { weekday: "short", day: "numeric", month: "short" }); };
      const g = (a, i) => (i == null ? sum(a) : a[i]), dot = (c, v) => (v == null || v < 0.005 ? nothing : html`<span><i style="background:${c}"></i>${this._mN(v, v >= 10 ? 1 : 2)}</span>`), future = sel != null && sel >= bu.length, live = sel === cur && cur >= 0, ct = sel == null ? null : live && x.price.cur != null ? x.price.cur * 100 : pr[sel] == null ? null : pr[sel] * 100, eur = sel == null ? x.e.costs?.total : x.e.bcost?.[sel];
      const read = html`<div class="now" aria-live="polite"><b>${sel == null ? this._mT("total") : live ? this._mT("now") : lab(sel)}</b>${ct == null ? nothing : html`<span><i class="c" style="background:${this._mTone(x, ct / 100)}"></i>${this._mN(ct, 1)} ct</span>`}${future ? html`<em>${this._mT("open")}</em>` : html`${dot(PV, g(x.self, sel))}${dot(BAT, g(x.B.pos, sel))}${dot(IN, g(x.G.pos, sel))}${dot(OUT, g(x.G.neg, sel))}<small>kWh</small>${eur == null ? nothing : html`<em>${this._mN(eur, 2)} €</em>`}`}${this._ms == null ? nothing : html`<button class="bk0" @click=${() => { this._ms = null; this.requestUpdate(); }}>${this._mT(cur >= 0 ? "now" : "total")}</button>`}</div>`;
      this._mChartMemo ||= {}; let body = this._mChartMemo[W + "x" + h]; if (!body || body.key !== key) {
        const id = `mp${this._uid}-${h}`, mk = [], best = hasP && !x.P ? this._mBest(x, 3) : null;
        const line = []; pr.forEach((q, i) => { if (q == null) return; const p = [X(i + 0.5), Y(q * 100)]; if (i && pr[i - 1] != null) line[line.length - 1].push(p); else line.push([p]); });
        if (hasP && x.c.price_show_minmax !== false) { const a = seen.length && pr.findIndex((q) => q != null && q * 100 === hi), b = pr.findLastIndex((q) => q != null && q * 100 === lo); mk.push([a, "var(--m-hi)", "▲", 1], [b, "var(--m-lo)", "▼", 0]); }
        const every = hourly ? (n <= 13 ? 2 : n <= 26 ? (W > 500 ? 2 : 4) : W > 600 ? 3 : 6) : 0, skip = Math.max(1, Math.ceil(n / (W / 44)));
        body = { key, tpl: html`<svg class="ch" width=${W} height=${h} role="img" aria-label=${this._mT("price")}>
          <defs><linearGradient id=${id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1=${hasP ? Y(hi) : 0} y2=${hasP ? Y(lo) + 0.01 : 1}><stop offset="0" stop-color="var(--m-hi)"></stop><stop offset=".5" stop-color="var(--m-mid)"></stop><stop offset="1" stop-color="var(--m-lo)"></stop></linearGradient></defs>
          ${hasP ? Array.from({ length: Math.round((y1 - y0) / stepP) + 1 }, (_, j) => y0 + j * stepP).map((v) => svg`<path class="gl" d="M${ML} ${Y(v)}H${W - MR}"></path><text x=${ML - 5} y=${Y(v) + 3.5} text-anchor="end">${this._mN(v, 0)}</text>`) : svg`<path class="gl" d="M${ML} ${TT + ih}H${W - MR}"></path>`}
          ${hasP ? svg`<text x=${ML - 5} y="10" text-anchor="end">ct</text>` : nothing}<text x=${W - MR + 5} y="10">kWh</text>${[0.5, 1].map((q) => svg`<text x=${W - MR + 5} y=${TT + ih - K(kMax * q) + 3.5}>${this._mN(kMax * q, kMax * q % 1 ? (kMax * q * 10) % 1 ? 2 : 1 : 0)}</text>`)}
          ${best && best.t >= from && !best.now ? svg`<rect x=${X((best.t - from) / HOUR)} y=${TT} width=${bw * 3} height=${ih} rx="5" fill="var(--m-lo)" opacity=".2"></rect>` : nothing}
          ${sel == null ? nothing : svg`<rect class="sel" x=${X(sel)} y=${TT} width=${bw} height=${ih} rx=${Math.min(5, bw * 0.3)}></rect>`}
          ${bu.map((_, i) => { let y = TT + ih; return parts.map(([a, c]) => { const v = a[i]; if (!(v > 0.004)) return nothing; const H2 = K(v); y -= H2; return svg`<rect x=${(X(i) + bw * 0.14).toFixed(1)} y=${y.toFixed(1)} width=${(bw * 0.72).toFixed(1)} height=${Math.max(1, H2 - 0.7).toFixed(1)} rx=${Math.min(2.5, bw * 0.18)} style="fill:${c}" opacity=${sel == null || sel === i ? 1 : 0.76}></rect>`; }); })}
          ${line.map((p) => svg`<path d="${curve(p)}V${TT + ih}H${p[0][0]}Z" fill="url(#${id})" opacity=".1"></path><path d=${curve(p)} fill="none" stroke="url(#${id})" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path>`)}
          ${hourly ? Array.from({ length: n }, (_, j) => new Date(at(j))).map((d, j) => svg`${d.getHours() === 0 && j > 0 ? svg`<path class="mid" d="M${X(j)} ${TT - 6}V${TT + ih}"></path><text class="b" x=${X(j) + 4} y=${TT - 9}>${+d === tEnd ? this._mT("tomorrow") : df(L, d, { weekday: "short" })}</text>` : nothing}${d.getHours() % every === 0 ? svg`<text x=${X(j + 0.5)} y=${h - 5} text-anchor="middle">${d.getHours()}</text>` : nothing}`) : bu.map((b, j) => (j % skip ? nothing : svg`<text x=${X(j + 0.5)} y=${h - 5} text-anchor="middle">${df(L, new Date(b.t), x.e.period === "month" ? { month: "short" } : n <= 7 ? { weekday: "short" } : { day: "numeric" })}</text>`))}
          ${mk.map(([j, c, s, up]) => { const v = pr[j] * 100, x0 = Math.max(ML + 23, Math.min(W - MR - 23, X(j + 0.5))), y = up ? Math.max(1, Y(v) - 23) : Math.min(TT + ih - 17, Y(v) + 8); return svg`<circle cx=${X(j + 0.5)} cy=${Y(v)} r="3.6" fill=${c}></circle><rect x=${x0 - 23} y=${y} width="46" height="16" rx="8" fill=${c}></rect><text class="mk" x=${x0} y=${y + 11.7} text-anchor="middle">${s} ${this._mN(v, 1)}</text>`; })}
          ${cur >= 0 && cur < n ? svg`<path class="nl" d="M${X((now - from) / step)} ${TT}V${TT + ih}"></path>` : nothing}
          ${sel != null && pr[sel] != null ? svg`<circle cx=${X(sel + 0.5)} cy=${Y(pr[sel] * 100)} r="5" fill=${this._mTone(x, pr[sel])} stroke="#fff" stroke-width="1.8"></circle>` : nothing}</svg>` };
        this._mChartMemo[W + "x" + h] = body;
      }
      const sl = sel ?? n - 1;
      return html`${read}<div class="cw ${x.stale ? "stale" : ""}" @pointerdown=${drag} @pointermove=${drag} @pointerup=${drag} @pointercancel=${drag}>${body.tpl}</div>
        <div class="sl ${sel == null ? "off" : ""}" role="slider" tabindex="0" aria-label=${this._mT("pick")} aria-valuemin="0" aria-valuemax=${n - 1} aria-valuenow=${sl} aria-valuetext=${lab(Math.min(sl, n - 1))} style="--l:${ML}px;--rr:${MR}px;--q:${(sl + 0.5) / n}" @pointerdown=${drag} @pointermove=${drag} @pointerup=${drag} @pointercancel=${drag} @keydown=${(e) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); move(sl + d); } }}><i></i><b></b></div>`;
    },
    _mLegend(x) { const l = [[this._mT("sun"), PV, sum(x.self)], [this._mT("battery"), BAT, sum(x.B.pos)], [this._mT("import"), IN, sum(x.G.pos)], [this._mT("feed"), OUT, sum(x.G.neg)]].filter((q) => q[2] > 0.01); return html`<div class="lg">${l.map((q) => html`<span><i style="background:${q[1]}"></i>${q[0]}</span>`)}${x.price.on && x.e?.period === "hour" ? html`<span><u></u>${this._mT("price")}</span>` : nothing}</div>`; },

    // ---------- devices ----------
    _mDevices(x, W, opt = {}) {
      if (!x.devs.length) return nothing;
      const T = (k, ...a) => this._mT(k, ...a), can = x.single && x.ok && (x.e.period === "hour"), want = this._mGet("dev"), view = want === "clock" && !can ? "list" : want;
      const items = [["list", "mdi:format-list-bulleted", T("list")], ...(can ? [["clock", "mdi:clock-outline", T("clock")]] : []), ["flow", "mdi:chart-sankey", T("flow")]];
      const label = x.P ? x.P.label : x.range === "week" ? T("week") : T("today"), all = [...x.devs, x.loose].filter((d) => d.kwh > 0.004 || (d.w || 0) > 15).sort((a, b) => b.kwh - a.kwh || (b.w || 0) - (a.w || 0));
      return html`<div class="mdev"><div class="sep">${ico("mdi:power-socket-de", 19, DEV)}<h3>${T("devices")}</h3><small>${label}, ${this._mK(x.range === "week" || x.daily.home == null ? x.T.home : x.daily.home)}</small><i></i>${this._mIcons(items, view, (v) => this._mSet("dev", v))}</div>
        ${!x.ok ? html`<div class="empty2">${T("loading")}</div>` : view === "clock" ? this._mClockView(x, Math.min(W, opt.max || 344), all) : view === "flow" ? this._mSankey(x, W, all) : this._mList(x, all, opt.count || 6)}</div>`;
    },
    _mList(x, all, count) {
      if (!all.length) return html`<div class="empty2">${this._mT("noData")}</div>`; const top = Math.max(0.001, all[0].kwh), shown = this._mAll ? all : all.slice(0, count);
      return html`<div class="g1">${shown.map((d) => { const open = this._mOpen === d.i; return html`<div class="t dv ${open ? "open" : ""}" style="--k:${d.color}"><button class="dr" aria-expanded=${open} @click=${() => { this._mOpen = open ? null : d.i; this.requestUpdate(); }}><i class="fl" style="width:${(d.kwh / top) * 100}%"></i>${sym(d.icon, d.color)}<span class="tx"><b>${d.name}</b><small>${[d.w == null || x.past ? "" : this._mW(d.w), d.kids.length ? this._mT("kids", d.kids.join(", ")) : "", isNaN(d.soc ?? NaN) ? "" : `${this._mN(d.soc, 0)} %`].filter(Boolean).join(", ") || " "}</small></span><span class="rt"><b>${this._mK(d.kwh)}</b><small>${d.eur == null ? `${this._mN((d.kwh / Math.max(0.001, x.T.home)) * 100, 0)} %` : `${this._mN(d.eur, 2)} €`}</small></span></button>${open ? this._mDetail(x, d) : nothing}</div>`; })}
        ${all.length > count ? html`<button class="more" @click=${() => { this._mAll = !this._mAll; this.requestUpdate(); }}>${this._mAll ? this._mT("less") : this._mT("all", all.length)}</button>` : nothing}</div>`;
    },
    /** Opened row: the device's own bars, its share and the way to the full history. */
    _mDetail(x, d) {
      const n = d.vals.length, m = Math.max(0.001, ...d.vals), w = 100 / Math.max(1, n), pk = d.vals.indexOf(m), b = x.e.buckets, L = this._mLang(), nm = (i) => { const t = new Date(b[i].t); return x.e.period === "hour" ? `${t.getHours()}:00` : df(L, t, x.e.period === "month" ? { month: "short" } : { day: "numeric", month: "short" }); };
      return html`<div class="dd"><svg width="100%" height="58" viewBox="0 0 100 58" preserveAspectRatio="none" aria-hidden="true">${d.vals.map((v, i) => svg`<rect x=${i * w + w * 0.12} y=${56 - (v / m) * 54} width=${w * 0.76} height=${Math.max(0.6, (v / m) * 54)} style="fill:${d.color}" opacity=${i === pk ? 1 : 0.6}></rect>`)}</svg><div class="dx"><span>${n ? nm(0) : ""}</span><span>▲ ${n ? `${nm(pk)}, ${this._mN(m, 2)} kWh` : ""}</span><span>${n ? nm(n - 1) : ""}</span></div>
        <div class="df"><span>${this._mT("share")} <b>${this._mN((d.kwh / Math.max(0.001, x.T.home)) * 100, 0)} %</b></span>${d.eur == null ? nothing : html`<span>${this._mT("costs")} <b>${this._mN(d.eur, 2)} €</b></span>`}${d.entity ? html`<button class="bk0" @click=${() => this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: d.entity }, bubbles: true, composed: true }))}>${this._mT("history")}</button>` : nothing}</div></div>`;
    },
    _mClockView(x, S, all) {
      const c0 = S / 2, R = c0 - 17, r0 = R * 0.5, A = (h) => ((h / 24) * 360 - 90) * (Math.PI / 180), P = (h, r) => `${(c0 + r * Math.cos(A(h))).toFixed(1)} ${(c0 + r * Math.sin(A(h))).toFixed(1)}`, arc = (a, b, i, o) => `M${P(a, o)}A${o} ${o} 0 0 1 ${P(b, o)}L${P(b, i)}A${i} ${i} 0 0 0 ${P(a, i)}Z`;
      const b = x.e.buckets, d0 = day0(b[0]?.t ?? Date.now()), top = Math.max(0.1, ...x.homeB), k = (R - 22 - r0) / top, big = all.slice(0, 6), rest = all.slice(6), pr = priceSteps(x.P ? [...(x.e.prices || []), ...x.price.pts].sort((p, q) => p.t - q.t) : x.price.pts, d0, 24), known = pr.filter((q) => q != null), lo = Math.min(...known), hi = Math.max(...known), today = !x.past, hn = (Date.now() - d0) / HOUR, pick = this._mh != null && this._mh < b.length ? this._mh : null;
      const cols = b.map((q, i) => { const hr = new Date(q.t).getHours(); let r = r0; return svg`<g @click=${() => { this._mh = pick === i ? null : i; this.requestUpdate(); }} style="cursor:pointer" opacity=${pick == null || pick === i ? 1 : 0.4}><path d=${arc(hr, hr + 1, r0, R - 18)} fill="transparent"></path>${[...big, { vals: b.map((_, j) => sum(rest.map((d) => d.vals[j]))), color: MUT }].map((d) => { const l = (d.vals[i] || 0) * k; if (l < 0.6) return nothing; const s = svg`<path d=${arc(hr + 0.08, hr + 0.92, r, r + l - 0.5)} style="fill:${d.color}"></path>`; r += l; return s; })}</g>`; });
      const w = pick == null ? null : x.homeB[pick];
      return html`<div class="ckw"><svg class="ck" width=${S} height=${S} role="img" aria-label=${this._mT("clock")}><circle cx=${c0} cy=${c0} r=${r0 - 3} fill="none" style="stroke:var(--m-line)" stroke-width="1"></circle>
        ${pr.map((q, i) => (q == null ? svg`<path d=${arc(i + 0.05, i + 0.95, R - 12, R)} style="fill:var(--m-trk)"></path>` : svg`<path d=${arc(i + 0.05, i + 0.95, R - 12, R)} style="fill:${TONE[band(q, lo, hi)]}" opacity=${today && i < Math.floor(hn) ? 0.38 : 1}></path>`))}
        ${[0, 6, 12, 18].map((i) => { const [a, z] = P(i, R + 10).split(" "); return svg`<text x=${a} y=${+z + 4} text-anchor="middle">${i}</text>`; })}${cols}
        ${today && hn < 24 ? svg`<path d="M${P(hn, r0 - 3)}L${P(hn, R + 2)}" style="stroke:var(--m-ink)" stroke-width="2.2" stroke-linecap="round"></path>` : nothing}
        <text class="c1" x=${c0} y=${c0 - 20} text-anchor="middle">${pick == null ? (x.P ? x.P.label : this._mT("today")) : `${new Date(b[pick].t).getHours()}:00`}</text><text class="c2" x=${c0} y=${c0 + 10} text-anchor="middle">${this._mN(pick == null ? x.T.home : w, pick == null ? 1 : 2)}</text><text class="c1" x=${c0} y=${c0 + 30} text-anchor="middle">${pick == null || pr[new Date(b[pick].t).getHours()] == null ? "kWh" : `kWh, ${this._mN(pr[new Date(b[pick].t).getHours()] * 100, 1)} ct`}</text></svg>
        <div class="cl">${(pick == null ? all : [...all].sort((p, q) => q.vals[pick] - p.vals[pick])).filter((d) => (pick == null ? d.kwh : d.vals[pick]) > 0.004).slice(0, 8).map((d) => html`<span><i style="background:${big.includes(d) ? d.color : MUT}"></i>${d.name}<b>${this._mN(pick == null ? d.kwh : d.vals[pick], pick == null ? 1 : 2)}</b></span>`)}</div></div>`;
    },
    _mSankey(x, W, all) {
      const live = !x.past && !x.P && this._mSk !== "sum", v = x.v, T = (k) => this._mT(k), min = live ? 10 : 0.02, say = (q) => (live ? this._mW(q) : this._mK(q));
      const L = (live ? [[T("sun"), pos(v.solar), PV], [T("battery"), pos(x.bat), BAT], [T("import"), pos(v.grid), IN]] : [[T("sun"), x.T.sun, PV], [T("battery"), x.T.dis, BAT], [T("import"), x.T.in, IN]]).filter((q) => q[1] > min);
      const dv = all.map((d) => [d.name, live ? pos(d.w) : d.kwh, d.i < 0 ? "var(--m-rest)" : d.color]).filter((q) => q[1] > min).sort((a, b) => b[1] - a[1]), big = dv.slice(0, 8), more = sum(dv.slice(8).map((q) => q[1])), R = [...big, ...(more > min ? [[`+${dv.length - 8}`, more, "var(--m-rest)"]] : []), ...(live ? [[T("charge"), pos(-x.bat), BAT], [T("feed"), pos(-v.grid), OUT]] : [[T("charge"), x.T.cha, BAT], [T("feed"), x.T.out, OUT]]).filter((q) => q[1] > min)];
      const sw = x.P || x.past ? nothing : this._mSeg([["now", T("now")], ["sum", x.range === "week" ? T("week") : T("today")]], live ? "now" : "sum", (id) => { this._mSk = id; this.requestUpdate(); });
      if (!L.length || !R.length) return html`${sw}<div class="empty2">${T("noData")}</div>`;
      const sL = sum(L.map((q) => q[1])), sR = sum(R.map((q) => q[1])), tot = Math.max(sL, sR), gap = 25, H = Math.max(230, R.length * 34 + 90), k = (H - 16 - gap * (R.length - 1)) / tot, xl = 84, xm = Math.max(140, W * 0.44), xr = W - 122, hm = tot * k; let ym = (H - hm) / 2, yl = (H - sL * k - gap * (L.length - 1)) / 2, y = ym, yr = (H - sR * k - gap * (R.length - 1)) / 2; const id = "sk" + this._uid;
      return html`${sw}<svg class="sk" width=${W} height=${H} role="img" aria-label=${T("flow")}>
        ${L.map(([n, q, c], j) => { const h = q * k, m = (xl + xm) / 2, o = svg`<defs><linearGradient id="${id}l${j}"><stop stop-color=${c} stop-opacity=".8"></stop><stop offset="1" stop-color=${c} stop-opacity=".35"></stop></linearGradient></defs><path d="M${xl} ${yl}C${m} ${yl} ${m} ${y} ${xm} ${y}V${y + h}C${m} ${y + h} ${m} ${yl + h} ${xl} ${yl + h}Z" fill="url(#${id}l${j})"></path><rect x=${xl - 5} y=${yl} width="6" height=${Math.max(3, h)} rx="3" fill=${c}></rect><text class="b" x=${xl - 11} y=${yl + h / 2 - 1} text-anchor="end">${say(q)}</text><text x=${xl - 11} y=${yl + h / 2 + 13} text-anchor="end">${n}</text>`; yl += h + gap; y += h; return o; })}
        ${((y = ym), R.map(([n, q, c], j) => { const h = q * k, hh = Math.max(3, h), m = (xm + xr) / 2, nm = n.length > 17 ? n.slice(0, 16) + "…" : n, o = svg`<defs><linearGradient id="${id}r${j}"><stop stop-color=${c} stop-opacity=".25"></stop><stop offset="1" stop-color=${c} stop-opacity=".85"></stop></linearGradient></defs><path d="M${xm + 9} ${y}C${m} ${y} ${m} ${yr} ${xr} ${yr}V${yr + hh}C${m} ${yr + hh} ${m} ${y + h} ${xm + 9} ${y + h}Z" fill="url(#${id}r${j})"></path><rect x=${xr} y=${yr} width="6" height=${hh} rx="3" fill=${c}></rect><text class="b" x=${xr + 13} y=${yr + hh / 2 - 1}>${say(q)}</text><text x=${xr + 13} y=${yr + hh / 2 + 12}>${nm}</text>`; y += h; yr += h + gap; return o; }))}
        <rect x=${xm} y=${ym} width="9" height=${hm} rx="4.5" style="fill:var(--m-ink)"></rect></svg>`;
    },

    // ---------- price ----------
    /** Cheapest start within the known prices for a run of the given length; now: starting right away is (almost) as good. */
    _mBest(x, hours) {
      const pts = x.price.pts, now = x.now, last = pts.length ? pts[pts.length - 1].t : 0; if (last < now) return null;
      const q = 900000, s0 = Math.floor(now / q) * q, n = Math.floor((last + HOUR - s0) / q), a = priceSteps(pts, s0, n, q), L = Math.max(1, Math.round((hours * HOUR) / q)); let b = -1, bv = Infinity, w = 0, nowV = null;
      for (let i = 0; i < n; i++) { if (a[i] == null) { w = 0; continue; } w++; if (w < L) continue; const st = i - L + 1, m = sum(a.slice(st, i + 1)) / L; if (st === 0) nowV = m; if (m < bv - 1e-6) { bv = m; b = st; } }
      if (b < 0) return null; const same = nowV != null && nowV - bv < 0.004; return { t: s0 + (same ? 0 : b) * q, v: same ? nowV : bv, nowV, now: same || b === 0 };
    },
    _mPlans(x) { return this._devices().map((d, i) => { const r = RUN[d.type] || [], h = parseFloat(d.run_hours ?? r[0]), k = parseFloat(d.run_kwh ?? r[1]); return h > 0 && k > 0 && d.recommend !== false ? { d: x.devs[i], h, k, b: this._mBest(x, h) } : null; }).filter((p) => p && p.b); },
    _mHero(x) {
      const T = (k, ...a) => this._mT(k, ...a), cur = x.price.cur; if (cur == null) return html`<div class="empty2">${T(x.price.on ? "loading" : "noPrice")}</div>`;
      const b = band(cur, x.lo, x.hi), h0 = Math.floor(x.now / HOUR) * HOUR, nx = priceSteps(x.price.pts, h0, 36, HOUR), up = nx.findIndex((q, i) => i > 0 && q != null && band(q, x.lo, x.hi) > b), dn = nx.findIndex((q, i) => i > 0 && q != null && band(q, x.lo, x.hi) < b), txt = b === 0 ? (up > 0 ? T("until", this._mClock(h0 + up * HOUR)) : T("stay")) : dn > 0 ? T("later", this._mClock(h0 + dn * HOUR)) : T("stay");
      const p = Math.max(0.03, Math.min(1, (cur - x.lo) / (x.hi - x.lo || 1))), S = 74, R = 31, C = 2 * Math.PI * R;
      return html`<div class="hero"><div><small>${T("priceNow")}</small><strong style="color:${TONE[b]}">${this._mN(cur * 100, 1)}<em>ct</em></strong><span>${T(["cheapNow", "midNow", "dearNow"][b])}, ${txt}</span></div><span class="rgg"><svg width=${S} height=${S}><circle cx="37" cy="37" r=${R} fill="none" style="stroke:var(--m-trk)" stroke-width="6"></circle><circle cx="37" cy="37" r=${R} fill="none" style="stroke:${TONE[b]}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C * p} ${C}" transform="rotate(-90 37 37)"></circle></svg>${ico("mdi:cash", 27, TONE[b])}</span></div>${this._mHeat(x)}`;
    },
    _mHeat(x) {
      const d = day0(), n = Math.round((plus(d, 2) - d) / HOUR), p = priceSteps(x.price.pts, d, n, HOUR), end = p.findLastIndex((q) => q != null) + 1, m = end > 26 ? n : Math.round((plus(d, 1) - d) / HOUR), cur = Math.floor((x.now - d) / HOUR), s = this._mhs != null && this._mhs < m ? this._mhs : null;
      return html`<div class="ht">${p.slice(0, m).map((q, i) => (q == null ? html`<i class="no"></i>` : html`<i class="${i === (s ?? cur) ? "on" : ""}" title="${this._mClock(d + i * HOUR)}: ${this._mN(q * 100, 1)} ct" style="background:${TONE[band(q, x.lo, x.hi)]};opacity:${i < cur ? 0.32 : 1};height:${24 + ((q - x.lo) / (x.hi - x.lo || 1)) * 24}px" @click=${() => { this._mhs = s === i ? null : i; this.requestUpdate(); }}></i>`))}</div><div class="hx">${m > 26 ? html`<span>0</span><span>12</span><span>${this._mT("tomorrow")}</span><span>12</span><span>24</span>` : html`<span>0</span><span>6</span><span>12</span><span>18</span><span>24</span>`}</div>${s == null || p[s] == null ? nothing : html`<div class="hs"><b>${this._mClock(d + s * HOUR)}</b> ${this._mN(p[s] * 100, 1)} ct</div>`}`;
    },
    _mPlanList(x, max = 9) {
      if (!x.price.on || x.past) return nothing; const l = this._mPlans(x).slice(0, max), T = (k, ...a) => this._mT(k, ...a);
      return html`<div class="sep">${ico("mdi:clock-start", 19)}<h3>${T("start")}</h3><i></i></div>${l.length ? html`<div class="g1">${l.map((p) => { const sv = (p.b.nowV == null ? 0 : p.b.nowV - p.b.v) * p.k, go = p.b.now || (p.b.nowV != null && sv < 0.03); return html`<div class="t" style="--k:${p.d.color}"><div class="dr">${sym(p.d.icon, p.d.color)}<span class="tx"><b>${p.d.name}</b><small>${this._mN(p.h, p.h % 1 ? 1 : 0)} ${T("hours")}, ${this._mN(p.k, 1)} kWh, ${this._mN((go ? p.b.nowV ?? p.b.v : p.b.v) * p.k, 2)} €</small></span><span class="rt"><b>${go ? T("startNow") : T("from", this._mClock(p.b.t))}</b><small style="color:var(--m-lot)">${p.b.now || p.b.nowV == null ? T("cheapest") : go ? T("little") : T("saves", this._mN(sv, 2))}</small></span></div></div>`; })}</div>` : html`<p class="hint">${T("noPlan")}</p>`}`;
    },
    _mPriceStats(x) {
      const st = (v, l) => html`<div class="st"><b>${v}</b><span>${l}</span></div>`, y = this._costFor(plus(day0(), -1), x.price.pts), tt = priceSteps(x.price.pts, day0(), 24).filter((q) => q != null), l = [];
      if (!x.P && x.cost?.eur != null) l.push(st(`${this._mN(x.cost.eur, 2)} €`, this._mT("today"))); if (y?.eur != null) l.push(st(`${this._mN(y.eur, 2)} €`, this._mT("yesterday"))); if (tt.length) l.push(st(`${this._mN((sum(tt) / tt.length) * 100, 1)} ct`, this._mT("avg")));
      return l.length ? html`<div class="s3" style="grid-template-columns:repeat(${l.length},1fr)">${l}</div>` : nothing;
    },

    // ---------- pages ----------
    _mSub(x) { return [x.past ? "" : this._mW(x.home), x.daily.home != null ? `${x.P ? x.P.label : this._mT("today").toLowerCase()} ${this._mK(x.daily.home)}` : "", x.cost?.eur != null ? `${this._mN(x.cost.eur, 2)} €` : ""].filter(Boolean).join(", "); },
    _mHead(x) {
      const p = x.price.cur; if (this._config.embedded) return nothing;
      const bare = this._config.show_title === false;
      return html`<header class=${bare ? "bare" : ""}>${bare ? nothing : sym("mdi:lightning-bolt", "var(--m-mid)", 42)}<div class="tx">${bare ? nothing : html`<h2>${this._config.name || this._config.title || this._mT("title")}</h2>`}<small>${this._mSub(x)}</small></div>${p == null ? nothing : html`<button class="pr" style="--k:${this._mTone(x, p)}" @click=${() => { this._mPage = this._mPage === "price" ? "overview" : "price"; this.requestUpdate(); }} aria-label="${this._mT("priceNow")}: ${this._mN(p * 100, 1)} ct">${this._mN(p * 100, p < 0.1 ? 1 : 0)} ct</button>`}</header>`;
    },
    /** One node in detail: the familiar line chart with its own time ranges. */
    _mNodePage(mode) {
      const cur = this._histRange ?? this._config.history_range ?? "today", names = { solar: "sun", grid: "grid", accu: "battery", usage: "home" };
      return html`<div class="sep"><button class="rb" aria-label=${this._mT("back")} @click=${() => { this._mDet = null; this.requestUpdate(); }}>${ico("mdi:arrow-left", 20)}</button><h3>${this._mT(names[mode] || "history")}</h3><i></i></div>${this._period() ? nothing : html`<div class="ranges">${[["1h"], ["6h"], ["today"], ["24h"], ["48h"], ["7d"]].map(([id]) => html`<button class="rng ${id === cur ? "on" : ""}" @click=${() => { this._histRange = id; this._cursor = null; this.requestUpdate(); }}>${this._t("range_" + id)}</button>`)}</div>`}<div class="chartbody">${this._historyChart(this._config, mode)}</div>`;
    },
    _mMirror(x, W) {
      const T = (k, ...a) => this._mT(k, ...a), h = Math.max(1, x.home || 0), sun = Math.min(1, pos((x.v.solar || 0) - pos(-(x.v.grid || 0)) - pos(-x.bat)) / h), s = [], ct = x.price.cur, all = [...x.devs, x.loose].filter((d) => d.kwh > 0.004).sort((a, b) => b.kwh - a.kwh), top = Math.max(0.001, all[0]?.kwh || 0), kw = Math.abs(x.home || 0) >= 1000;
      if (!x.past && x.home != null) { if (sun > 0.02) s.push(T("sSun", this._mN(sun * 100, 0))); if (x.bat > x.thr) s.push(T("sBat", this._mW(x.bat))); if (x.v.grid > x.thr) s.push(T("sGrid", this._mW(x.v.grid)) + (ct == null ? "." : T("sFor", this._mN(ct * 100, 1)))); if (x.v.grid < -x.thr) s.push(T("sOut", this._mW(-x.v.grid))); }
      const fig = [[x.cost?.eur == null ? null : `${this._mN(x.cost.eur, 2)} €`, T("costs")], [x.daily.home == null ? null : this._mK(x.daily.home), T("home")], [x.aut == null ? null : `${this._mN(x.aut * 100, 0)} %`, T("autarky")], [x.v.soc == null ? null : `${this._mN(x.v.soc, 0)} %`, T("battery")]].filter((f) => f[0]);
      return html`<div class="ed"><div class="etop"><span>${df(this._mLang(), new Date(), { weekday: "long", hour: "2-digit", minute: "2-digit" })}</span></div><h1>${x.past ? this._mN(x.daily.home, 1) : this._mN(kw ? x.home / 1000 : x.home, kw ? 2 : 0)}<em>${x.past ? "kWh" : kw ? "kW" : "W"}</em></h1>${s.length ? html`<p>${s.join(" ")}</p>` : nothing}${this._mBars(x, W, true)}<div class="e3" style="grid-template-columns:repeat(${fig.length || 1},1fr)">${fig.map((f) => html`<div><b>${f[0]}</b><span>${f[1]}</span></div>`)}</div>${this._mRangeBar(x)}${this._mChart(x, W, 200)}
        <div class="el">${(this._mAll ? all : all.slice(0, 8)).map((d) => html`<button @click=${() => d.entity && this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: d.entity }, bubbles: true, composed: true }))}><i style="background:${d.color}"></i><span>${d.name}</span><u><s style="width:${(d.kwh / top) * 100}%;background:${d.color}"></s></u><b>${this._mK(d.kwh)}</b><em>${d.eur == null ? "" : `${this._mN(d.eur, 2)} €`}</em></button>`)}</div>${all.length > 8 ? html`<button class="more" @click=${() => { this._mAll = !this._mAll; this.requestUpdate(); }}>${this._mAll ? T("less") : T("all", all.length)}</button>` : nothing}</div>`;
    },
    _mRender() {
      const c = this._config, host = this._mw || this.clientWidth || 400, pad = c.embedded ? 0 : 14, W = Math.max(270, host - pad * 2), x = this._mContext(), T = (k) => this._mT(k), sw = c.show_switches !== false, wide = c.layout === "modern" && c.wide_layout !== "off" && W >= 700;
      this._mHeader(x);
      let body;
      if (c.layout === "mirror") body = this._mMirror(x, W);
      else if (this._mDet) body = this._mNodePage(this._mDet);
      else if (wide) {
        const n = W >= 1000 ? 3 : 2, cw = Math.floor((W - 12 * (n - 1)) / n), iw = cw - 24, two = n === 3 ? cw * 2 + 12 - 24 : W - 24, P = (cls, col, b) => html`<section class="p ${cls}" style="--k:${col}">${b}</section>`;
        body = html`<div class="bento" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${P("", PV, html`${sw ? this._mFlowSwitch() : nothing}${this._mFlow(x, iw)}`)}
          ${x.price.on ? P("", "var(--m-lo)", html`${this._mHero(x)}${this._mPlanList(x, 4)}`) : nothing}
          ${n === 3 && x.price.on ? P("", BAT, html`${this._mStats(x)}${this._mGet("flow") === "bars" ? this._mRings(x, iw) : this._mBars(x, iw, false, true)}`) : nothing}
          ${P(n === 3 && !x.price.on ? "" : "w2", OUT, html`${this._mRangeBar(x)}${this._mChart(x, n === 3 && !x.price.on ? iw : two, n === 3 ? 300 : 236)}${this._mLegend(x)}${n === 3 && x.price.on ? nothing : this._mStats(x)}`)}${P(n === 2 ? "w2" : "", DEV, this._mDevices(x, n === 2 ? two : iw, { count: n === 3 ? 6 : 8 }))}</div>`;
      } else {
        const page = this._mPage === "price" && x.price.on ? "price" : "overview";
        body = html`${x.price.on || sw ? html`<div class="nav">${x.price.on ? this._mSeg([["overview", T("overview")], ["price", T("price")]], page, (id) => { this._mPage = id; this._ms = null; this.requestUpdate(); }, T("design")) : html`<span></span>`}${sw && page === "overview" ? this._mFlowSwitch() : nothing}</div>` : nothing}
          ${page === "price" ? html`${this._mHero(x)}${this._mPlanList(x)}<div class="gap"></div>${this._mPriceStats(x)}${this._mRangeBar(x)}${this._mChart(x, W)}${this._mLegend(x)}` : html`${c.show_flow === false ? nothing : this._mFlow(x, W)}${this._mStats(x)}${c.show_price === false ? nothing : html`${this._mRangeBar(x)}${this._mChart(x, W)}${this._mLegend(x)}`}${this._mDevices(x, W)}`}`;
      }
      return html`<ha-card class="m ${c.embedded ? "emb" : ""} ${c.reduce_effects ? "calm" : ""}" style="--pad:${pad}px">${c.layout === "mirror" || wide && c.embedded ? nothing : this._mHead(x)}${body}</ha-card>`;
    },
    /** Called after every render: follow the width of the card. */
    _mUpdated() {
      if (this._mro || typeof ResizeObserver === "undefined") return;
      this._mro = new ResizeObserver(() => { const w = Math.round(this.clientWidth); if (w && w !== this._mw) { this._mw = w; this.requestUpdate(); } }); this._mro.observe(this);
    },
    /** Title line for a surrounding window (Rondo), so that there is only one header. */
    _mHeader(x) { const s = [this._mSub(x), x.price.cur == null ? "" : `${this._mN(x.price.cur * 100, 0)} ct`].filter(Boolean).join(", "); if (this._mhd === s) return; this._mhd = s; if (this._config.embedded) queueMicrotask(() => this.dispatchEvent(new CustomEvent("hc-header", { bubbles: true, composed: true }))); },
  };

  const styles = css`
    ha-card.m { --m-ink: var(--primary-text-color, #f2f3f5); --m-mut: var(--secondary-text-color, #a2a5ad); --m-tile: color-mix(in srgb, var(--m-ink) 5%, transparent); --m-btn: color-mix(in srgb, var(--m-ink) 13%, transparent); --m-trk: color-mix(in srgb, var(--m-ink) 8%, transparent); --m-line: color-mix(in srgb, var(--m-ink) 20%, transparent); --m-rest: color-mix(in srgb, var(--m-ink) 46%, #6b7280);
      --m-pv: #ffd02e; --m-bat: #62d18c; --m-in: #ff8c3c; --m-out: #5ba4fc; --m-dev: #b79cff; --m-lo: #62d18c; --m-mid: #ffc447; --m-hi: #f0665b; --m-lot: #62d18c; --sk1: #24507f; --sk2: #87aecb; --gd1: #3f7a63; --gd2: #2b5c4b; --wl1: #f3efe8; --wl2: #cfc9c0;
      display: block; container-type: inline-size; padding: 0 var(--pad) 14px; font-size: 14px; color: var(--m-ink); overflow: hidden; -webkit-user-select: none; user-select: none; }
    ha-card.m.emb { background: none !important; box-shadow: none !important; border: 0 !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; padding: 0 0 4px; border-radius: 0; }
    :host([data-design="light"]) ha-card.m, :host([data-design="frosted_light"]) ha-card.m { --m-pv: #f2b705; --m-bat: #2fb268; --m-in: #f47a1c; --m-out: #3a86ee; --m-dev: #8f6bea; --m-lo: #2fb268; --m-mid: #f2a800; --m-hi: #e4574c; --m-lot: #1c7f47; --sk1: #6fb1e8; --sk2: #d6ebf8; --gd1: #6fb08d; --gd2: #549a77; }
    :host([data-design="oled"]) ha-card.m, :host([data-design="mirror"]) ha-card.m { --m-pv: #ffcf1f; --m-bat: #3ddc7f; --m-in: #ff7a1f; --m-out: #3f97ff; --m-dev: #a782ff; --m-lo: #3ddc7f; --m-mid: #ffc01f; --m-hi: #ff5a5a; --m-lot: #3ddc7f; --m-tile: transparent; --m-btn: #1c1d21; --m-trk: #17181b; }
    ha-card.m .scn.nt { --sk1: #050a18; --sk2: #1d3050; --gd1: #17352c; --gd2: #0f251e; --wl1: #b9b8bd; --wl2: #85868f; } :host([data-design="oled"]) .m .scn { --sk1: #000; --sk2: #10233a; --gd1: #0e2a20; --gd2: #071912; }
    .m, .m * { box-sizing: border-box; }
    .m button { font: inherit; color: inherit; border: 0; background: none; padding: 0; cursor: pointer; text-align: inherit; -webkit-tap-highlight-color: transparent; -webkit-touch-callout: none; } .m :focus-visible { outline: 2.5px solid var(--m-out); outline-offset: 2px; }
    .m h2, .m h3, .m p { margin: 0; } .m small { font-size: 12px; color: var(--m-mut); } .m .i { display: grid; place-items: center; flex: none; width: var(--mdc-icon-size); height: var(--mdc-icon-size); pointer-events: none; } .m .efp-icon { width: var(--mdc-icon-size); height: var(--mdc-icon-size); } .m b { font-variant-numeric: tabular-nums; }
    .m header { display: flex; align-items: center; gap: 10px; padding: 14px 0 8px; } .m header.bare { padding: 4px 0 6px; } .m h2 { font-size: 18px; font-weight: 640; line-height: 1.25; } .m .tx { flex: 1; min-width: 0; line-height: 1.3; } .m .tx > * { display: block; white-space: nowrap; overflow: hidden; -webkit-mask: linear-gradient(90deg, #000 calc(100% - 20px), transparent); mask: linear-gradient(90deg, #000 calc(100% - 20px), transparent); } .m .tx b { font-size: 13px; font-weight: 600; }
    .m .sym { border-radius: 50%; display: grid; place-items: center; flex: none; color: var(--k); background: color-mix(in srgb, var(--k) 22%, var(--m-btn)); } .m .pr { height: 36px; min-width: 56px; padding: 0 13px; border-radius: 18px; background: var(--k) !important; color: #0a0b0d !important; font-weight: 700 !important; font-size: 13px !important; text-align: center; white-space: nowrap; flex: none; } .m .rb { width: 36px; height: 36px; border-radius: 50%; background: var(--m-btn); display: grid; place-items: center; }
    :host([data-design="mirror"]) .m .sym { background: none; box-shadow: inset 0 0 0 1px var(--m-line); } :host([data-design="mirror"]) .m .pr { background: none !important; color: var(--k) !important; box-shadow: inset 0 0 0 1.5px var(--k); } :host([data-design="light"]) .m .sym, :host([data-design="frosted_light"]) .m .sym { color: color-mix(in srgb, var(--k) 72%, #000); }
    .m .nav { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 2px 0 12px; } .m .seg, .m .isw { display: inline-flex; border-radius: 18px; padding: 3px; background: var(--m-trk); max-width: 100%; } .m .seg button { height: 30px; padding: 0 13px; border-radius: 15px; font-size: 12.5px; font-weight: 580; color: var(--m-mut); white-space: nowrap; } .m .isw button { width: 34px; height: 30px; border-radius: 15px; display: grid; place-items: center; color: var(--m-mut); } .m [aria-pressed="true"] { background: var(--m-btn) !important; color: var(--m-ink) !important; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--m-ink) 14%, transparent); }
    .m > .seg, .m .p > .seg, .m .ed > .seg, .m .mdev > .seg { display: flex; width: max-content; margin: 8px auto 4px; }
    .m .fw { position: relative; margin: 0 0 6px; } .m .fs { position: absolute; left: 0; top: 0; pointer-events: none; overflow: visible; } .m .mb { fill: none; stroke-linecap: round; transition: stroke 0.6s; }
    .m .live.mw { stroke-dasharray: 18 42; animation: mflow 1s linear infinite; stroke-linecap: round; fill: none; } .m .live.mw.rv { animation-direction: reverse; } .m .live.mg { stroke-opacity: 0.22; } .m .live.still { animation-play-state: paused; } @keyframes mflow { from { stroke-dashoffset: 60; } to { stroke-dashoffset: 0; } }
    .m .nd { position: absolute; width: 110px; margin-left: -55px; display: grid; justify-items: center; text-align: center !important; line-height: 1.2; touch-action: manipulation; } .m .nt { display: grid; justify-items: center; } .m .nd b { font-size: 13.5px; font-weight: 680; margin-top: 4px; } .m .nd small { font-size: 11.5px; white-space: nowrap; max-width: 110px; overflow: hidden; text-overflow: ellipsis; }
    .m .ci { position: relative; width: var(--z); height: var(--z); border-radius: 50%; display: grid; place-items: center; color: var(--m-mut); box-shadow: inset 0 0 0 2px var(--m-line); transition: box-shadow 0.3s, color 0.3s, transform 0.12s; } .m .nd.on .ci { color: var(--k); box-shadow: inset 0 0 0 2px var(--k), 0 0 14px color-mix(in srgb, var(--k) 34%, transparent); } .m.calm .nd.on .ci { box-shadow: inset 0 0 0 2px var(--k); } .m .nd:active .ci { transform: scale(0.94); }
    .m .ci.rg, .m .nd.on .ci.rg { box-shadow: none; color: var(--k); } .m .ci.rg::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: var(--ring); -webkit-mask: radial-gradient(circle, transparent calc(var(--z) / 2 - 4.5px), #000 calc(var(--z) / 2 - 3.5px)); mask: radial-gradient(circle, transparent calc(var(--z) / 2 - 4.5px), #000 calc(var(--z) / 2 - 3.5px)); }
    .m .bd { position: absolute; right: -4px; bottom: -3px; width: 21px; height: 21px; border-radius: 50%; background: var(--k); color: #0a0b0d; display: grid; place-items: center; --mdc-icon-size: 15px; }
    .m .nd.sd { display: flex; align-items: center; justify-content: flex-start; gap: 9px; width: 176px; margin-left: -28px; } .m .nd.sd .nt { justify-items: start; text-align: left; } .m .nd.sd b { margin-top: 0; } .m .nd.sm { width: 74px; margin-left: -37px; } .m .nd.sm .ci { box-shadow: none; color: var(--k); background: color-mix(in srgb, var(--k) 22%, var(--m-btn)); } .m .nd.sm:not(.on) .ci { opacity: 0.55; } .m .nd.sm b { font-size: 12.5px; } .m .nd.sm small { font-size: 11px; max-width: 72px; }
    .m .dl { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 560; height: 17px; white-space: nowrap; font-variant-numeric: tabular-nums; color: var(--m-ink); } .m .di { position: relative; display: grid; place-items: center; --mdc-icon-size: 16px; width: 17px; height: 17px; } .m .di .db { position: absolute; right: -4px; bottom: -3px; --mdc-icon-size: 10px; }
    .m .hub { position: absolute; left: 50%; transform: translateX(-50%); display: flex; align-items: center; gap: 6px; height: 28px; padding: 0 12px 0 9px; border-radius: 14px; background: color-mix(in srgb, var(--m-dev) 22%, var(--m-trk)); font-size: 12.5px; white-space: nowrap; } .m .hub .i { color: var(--m-dev); } .m .hub span:last-child { color: var(--m-mut); }
    .m .lb { display: flex; justify-content: space-between; font-size: 12px; color: var(--m-mut); padding: 7px 6px 4px; } .m .tr { display: flex; gap: 2px; height: 36px; border-radius: 18px; overflow: hidden; background: var(--m-trk); } .m .tr button { display: flex; align-items: center; justify-content: center; gap: 5px; min-width: 0; overflow: hidden; white-space: nowrap; background: var(--k); color: #0a0b0d; font-size: 13px; transition: flex 0.4s; } .m .tr b { font-weight: 680; } .m .thin .tr { height: 8px; border-radius: 4px; }
    :host([data-design="mirror"]) .m .tr { background: none; gap: 4px; } :host([data-design="mirror"]) .m .tr button { background: none; color: var(--k); box-shadow: inset 0 0 0 1.5px var(--k); border-radius: 12px; } :host([data-design="mirror"]) .m .thin .tr button { background: var(--k); }
    .m .days { display: flex; flex-wrap: wrap; justify-content: center; gap: 5px 14px; padding: 10px 4px 2px; }
    .m .scn { position: relative; border-radius: 26px; overflow: hidden; } .m .scn.own { background: var(--m-trk); } .m .scn img { position: absolute; } .m .hb { position: absolute; display: flex; align-items: center; gap: 7px; height: 40px; padding: 0 13px 0 10px; border-radius: 20px; background: rgba(12, 14, 18, 0.66); color: #fff; line-height: 1.2; } .m .hb .i { color: var(--k); } .m .hb b { display: block; font-size: 13px; } .m .hb small { font-size: 11px; color: #dcdee5; white-space: nowrap; } .m .hb.g { left: 10px; top: 10px; } .m .hb.s { right: 10px; top: 10px; } .m .hb.h { left: 10px; bottom: 10px; } .m .hb.a { right: 10px; bottom: 10px; } .m .scn:not(.own) .hb.s { right: 74px; }
    .m .s3 { display: grid; gap: 8px; margin: 10px 0 4px; } .m .st { display: grid; justify-items: center; gap: 1px; padding: 9px 4px 8px; border-radius: 18px; background: var(--m-trk); } .m .st b { font-size: 15px; font-weight: 680; } .m .st span:last-child { font-size: 11.5px; color: var(--m-mut); } :host([data-design="oled"]) .m .st, :host([data-design="mirror"]) .m .st { background: none; } :host([data-design="mirror"]) .m :is(.st, .t, .p) { box-shadow: inset 0 0 0 1px #1d1e22; }
    .m .now { display: flex; align-items: center; gap: 3px 11px; min-height: 34px; padding: 2px 4px; font-size: 13px; flex-wrap: wrap; } .m .now > b { font-weight: 680; } .m .now span { display: inline-flex; align-items: center; gap: 5px; font-weight: 620; font-variant-numeric: tabular-nums; } .m .now i { width: 9px; height: 9px; border-radius: 3px; } .m .now i.c { border-radius: 50%; } .m .now small { margin-left: -6px; } .m .now em { font-style: normal; color: var(--m-mut); margin-left: auto; } .m .bk0 { height: 28px; padding: 0 12px; border-radius: 14px; background: var(--m-btn); font-size: 12px; font-weight: 620; margin-left: auto; } .m .now em + .bk0 { margin-left: 0; }
    .m .cw { touch-action: pan-y; cursor: pointer; } .m .cw.stale { opacity: 0.45; } .m .ch { display: block; } .m svg text { font: 500 10.5px var(--ha-font-family-body, Roboto, system-ui, sans-serif); fill: var(--m-mut); } .m svg .b { font-weight: 680; fill: var(--m-ink); } .m svg .mk { font-weight: 700; fill: #0a0b0d; } .m .gl { stroke: var(--m-ink); stroke-opacity: 0.1; } .m .mid { stroke: var(--m-ink); stroke-opacity: 0.32; stroke-dasharray: 3 4; } .m .nl { stroke: var(--m-ink); stroke-width: 1.5; stroke-opacity: 0.8; } .m .sel { fill: var(--m-ink); opacity: 0.09; }
    .m .sl { position: relative; height: 34px; cursor: pointer; touch-action: none; } .m .sl i { position: absolute; left: var(--l); right: var(--rr); top: 15px; height: 4px; border-radius: 2px; background: linear-gradient(90deg, var(--m-out) calc(var(--q) * 100%), var(--m-btn) 0); } .m .sl b { position: absolute; top: 5px; width: 24px; height: 24px; border-radius: 50%; background: #fff; box-shadow: 0 1px 6px rgba(0, 0, 0, 0.45); left: calc(var(--l) + (100% - var(--l) - var(--rr)) * var(--q) - 12px); } .m .sl.off b { opacity: 0.55; }
    .m .lg { display: flex; justify-content: center; flex-wrap: wrap; gap: 4px 15px; font-size: 12px; color: var(--m-mut); padding: 0 0 6px; } .m .lg span { display: flex; align-items: center; gap: 6px; } .m .lg i { width: 9px; height: 9px; border-radius: 3px; } .m .lg u { width: 16px; height: 3px; border-radius: 2px; background: linear-gradient(90deg, var(--m-lo), var(--m-mid), var(--m-hi)); }
    .m .sep { display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 10px 0 8px 4px; } .m .sep h3 { font-size: 15px; font-weight: 620; } .m .sep > i { flex: 1; height: 1.5px; background: var(--m-line); min-width: 6px; } .m .sep small { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .m .g1 { display: grid; grid-template-columns: minmax(0, 1fr); gap: 7px; } .m .t { border-radius: 25px; background: var(--m-tile); overflow: hidden; } .m .dr { position: relative; display: flex; align-items: center; gap: 9px; width: 100%; min-height: 50px; padding: 0 14px 0 6px; } .m .dr > * { position: relative; } .m .dr .fl { position: absolute; left: 0; top: 0; bottom: 0; background: color-mix(in srgb, var(--k) 27%, transparent); border-radius: 0 9px 9px 0; transition: width 0.4s; } .m .rt { text-align: right; line-height: 1.3; white-space: nowrap; flex: none; } .m .rt b { display: block; font-size: 13px; font-weight: 660; } .m .rt small { font-variant-numeric: tabular-nums; } .m .more { height: 34px; width: 100%; text-align: center !important; font-size: 13px; font-weight: 580; color: var(--m-mut); }
    .m .dd { padding: 6px 16px 12px; animation: min 0.22s; } @keyframes min { from { opacity: 0; transform: translateY(-6px); } } .m .dd svg { display: block; } .m .dx { display: flex; justify-content: space-between; font-size: 11px; color: var(--m-mut); padding: 3px 0 6px; } .m .df { display: flex; align-items: center; gap: 14px; font-size: 13px; color: var(--m-mut); } .m .df b { color: var(--m-ink); }
    .m .ckw { display: grid; justify-items: center; gap: 6px; } .m .ck .c1 { font-size: 13px; } .m .ck .c2 { font-size: 34px; font-weight: 700; fill: var(--m-ink); } .m .cl { display: grid; grid-template-columns: 1fr 1fr; gap: 3px 18px; width: 100%; padding: 0 6px 6px; } .m .cl span { display: flex; align-items: center; gap: 7px; font-size: 12.5px; min-width: 0; white-space: nowrap; overflow: hidden; } .m .cl i { width: 9px; height: 9px; border-radius: 3px; flex: none; } .m .cl b { margin-left: auto; } .m .sk { display: block; margin: 4px 0; } .m .sk .b { font-size: 13px; } .m .sk text { font-size: 11.5px; }
    .m .hero { display: flex; align-items: center; justify-content: space-between; padding: 2px 6px 12px; } .m .hero small { font-size: 13px; } .m .hero strong { display: block; font-size: 50px; font-weight: 700; line-height: 1.08; letter-spacing: -1.5px; font-variant-numeric: tabular-nums; } .m .hero em { font-style: normal; font-size: 20px; margin-left: 6px; letter-spacing: 0; } .m .hero div > span { font-size: 13px; } .m .rgg { display: grid; place-items: center; } .m .rgg > * { grid-area: 1 / 1; }
    .m .ht { display: flex; align-items: flex-end; gap: 2px; height: 50px; padding: 0 4px; } .m .ht i { flex: 1; border-radius: 3px; cursor: pointer; } .m .ht .no { height: 10px; background: var(--m-trk); cursor: default; } .m .ht .on { outline: 2px solid var(--m-ink); opacity: 1 !important; } .m .hx { display: flex; justify-content: space-between; font-size: 11px; color: var(--m-mut); padding: 5px 4px 2px; } .m .hs { text-align: center; font-size: 13px; padding: 4px; } .m .hint { font-size: 13px; color: var(--m-mut); padding: 0 6px 6px; } .m .gap { height: 6px; } .m .empty2 { display: grid; place-items: center; min-height: 90px; color: var(--m-mut); font-size: 13px; }
    .m .bento { display: grid; gap: 12px; } .m .p { border-radius: 26px; background: var(--m-tile); padding: 12px; min-width: 0; } .m .p > .isw { display: flex; width: max-content; margin: 0 auto -36px 0; position: relative; z-index: 2; } .m .p:has(> .lb) > .isw, .m .p:has(> .scn) > .isw { margin-bottom: 8px; } .m .w2 { grid-column: span 2; } :host([data-design="oled"]) .m .p { box-shadow: inset 0 0 0 1px #1d1e22; }
    .m .ed { padding: 16px 2px 0; } .m .etop { color: var(--m-mut); } .m .ed h1 { font-size: clamp(72px, 25cqw, 108px); line-height: 1; font-weight: 200; letter-spacing: -5px; margin: 12px 0 6px; } .m .ed h1 em { font-style: normal; font-size: 27px; letter-spacing: 0; margin-left: 12px; color: var(--m-mut); } .m .ed p { font-size: 17px; line-height: 1.45; font-weight: 300; margin: 0 0 14px; } .m .e3 { display: grid; margin: 16px 0 8px; } .m .e3 b { display: block; font-size: 17px; font-weight: 500; } .m .e3 span { font-size: 12px; color: var(--m-mut); }
    .m .el { margin-top: 6px; } .m .el button { width: 100%; display: grid; grid-template-columns: 8px minmax(0, 116px) 1fr 66px 48px; align-items: center; gap: 8px; height: 36px; font-size: 13.5px; border-top: 1px solid color-mix(in srgb, var(--m-ink) 9%, transparent); } .m .el i { width: 8px; height: 8px; border-radius: 50%; } .m .el span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .m .el u { height: 3px; } .m .el s { display: block; height: 3px; border-radius: 2px; } .m .el b { font-weight: 500; text-align: right; } .m .el em { font-style: normal; color: var(--m-mut); text-align: right; }
    .m .datebar { padding: 4px 0; } .m .datebar select, .m .dnav, .m .dlabel, .m .dtoday, .m .ddate { border: 0 !important; border-radius: 18px; height: 34px; background: var(--m-trk) !important; } .m .dnav { width: 34px; text-align: center !important; } .m .dlabel ha-icon, .m .dtoday { color: var(--m-out) !important; } .m .ranges { justify-content: center; } .m .rng { border-radius: 12px; padding: 5px 11px; border: 0; background: none !important; font-size: 12px; } .m .rng.on { background: var(--m-btn) !important; color: var(--m-ink); }
    @media (prefers-reduced-motion: reduce) { .m *, .m .live.mw { animation: none !important; transition: none !important; } }

    /* classic layout in the colours and shapes of Rondo (classic_look: rondo) */
    ha-card.rl { --rl-t: color-mix(in srgb, var(--primary-text-color) 8%, transparent); --rl-b: color-mix(in srgb, var(--primary-text-color) 14%, transparent); }
    .rl .datebar select, .rl .dnav, .rl .dlabel, .rl .dtoday { border: 0 !important; border-radius: 18px !important; height: 36px; background: var(--rl-t) !important; } .rl .dnav { width: 36px; }
    .rl .tabs { background: var(--rl-t); border-radius: 18px; padding: 3px; gap: 0; } .rl .tab { border: 0; height: 30px; border-radius: 15px; font-weight: 580; padding: 0 11px; font-size: 12.5px; } .rl .tab.on { background: var(--rl-b); color: var(--primary-text-color); } .rl .ranges { justify-content: center; } .rl .rng { border-radius: 12px; padding: 5px 12px; border: 0; background: none !important; font-size: 12px; } .rl .rng.on { background: var(--rl-b) !important; color: var(--primary-text-color); }
    .rl .txt .lbl, .rl .devitem .lbl, .rl .huis .lbl, .rl .rl { font-size: 11.5px; } .rl .node .ic, .rl .huis .ic { background: none !important; border: 0; border-radius: 50%; box-shadow: inset 0 0 0 2px currentColor, 0 0 14px color-mix(in srgb, currentColor 30%, transparent); } .rl .devitem .ic { border-radius: 50%; border-color: transparent !important; } .rl .day { font-size: 12px; font-weight: 560; }
    .rl .yaxis, .rl .xaxis .tick { font-size: 10.5px; } .rl .pmark span { border-radius: 8px; padding: 0 7px; font-size: 10px; line-height: 16px; } .rl .nowline { background: var(--primary-text-color); box-shadow: none; width: 1.5px; } .rl .nowline::before { display: none; }
    .rl .scrub input { -webkit-appearance: none; appearance: none; background: none; height: 28px; } .rl .scrub input::-webkit-slider-runnable-track { height: 4px; border-radius: 2px; background: var(--rl-b); } .rl .scrub input::-webkit-slider-thumb { -webkit-appearance: none; width: 24px; height: 24px; margin-top: -10px; border-radius: 50%; background: #fff; box-shadow: 0 1px 6px rgba(0, 0, 0, 0.45); } .rl .scrub input::-moz-range-track { height: 4px; border-radius: 2px; background: var(--rl-b); } .rl .scrub input::-moz-range-thumb { width: 24px; height: 24px; border: 0; border-radius: 50%; background: #fff; }
  `;
  return { methods, styles, RUN };
})();
