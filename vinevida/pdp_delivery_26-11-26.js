(function() {
  "use strict";
  const V = `.vvdl-hidden {
  display: none !important;
}

.vvdl {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  margin-top: 24px;
  padding: 20px;
  background: #efefef;
  color: #000;
  font-family: "Manrope", sans-serif;
  font-size: 15px;
  line-height: 24px;
  letter-spacing: 0;
  text-align: left;
  text-transform: none;
  box-sizing: border-box;
}
@media (min-width: 769px) {
  .vvdl {
    width: calc(100% - 10px);
    margin-left: 10px;
  }
}
@media (max-width: 768px) {
  .vvdl {
    margin-top: 16px;
    padding: 16px;
    font-size: 14px;
  }
}
.vvdl *,
.vvdl *::before,
.vvdl *::after {
  box-sizing: border-box;
}
.vvdl [hidden] {
  display: none !important;
}
.vvdl p {
  margin: 0;
  font-size: inherit;
  line-height: inherit;
  letter-spacing: inherit;
  color: inherit;
}
.vvdl b {
  font-weight: 700;
}
.vvdl[data-state=view] .vvdl-edit-only, .vvdl[data-state=edit] .vvdl-view-only {
  display: none !important;
}

.vvdl-icon {
  display: flex;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
}
.vvdl-icon svg {
  display: block;
  width: 20px;
  height: 20px;
}

.vvdl-delivery {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.vvdl[data-state=edit] .vvdl-delivery {
  gap: 12px;
}

.vvdl-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.vvdl-to {
  flex: 1;
}

.vvdl-change {
  margin-left: auto;
  padding: 0;
  border: 0;
  background: none;
  color: #0075ff;
  font: inherit;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.vvdl-rows {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-left: 32px;
  transition: opacity 0.2s;
}
.vvdl--loading .vvdl-rows {
  opacity: 0.5;
}

.vvdl-accent {
  color: #007085;
}

.vvdl-timer {
  color: #007085;
  font-weight: 600;
}

.vvdl-rate-sep {
  margin: 4px 0;
  border-top: 1px dashed #d4d6d8;
}
@media (max-width: 768px) {
  .vvdl-rate-sep {
    margin: 0;
    border-top-style: solid;
  }
}

@media (max-width: 768px) {
  .vvdl-countdown {
    display: block;
    margin-top: 8px;
    font-size: 15px;
    line-height: 28px;
  }
}

.vvdl-link {
  display: inline;
  padding: 0;
  border: 0;
  background: none;
  color: #0075ff;
  font: inherit;
  letter-spacing: inherit;
  text-transform: none;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.vvdl-form {
  display: flex;
  gap: 12px;
  align-items: stretch;
}
@media (max-width: 768px) {
  .vvdl-form {
    flex-direction: column;
    padding-left: 31px;
  }
}

.vvdl-field {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1 1 0;
  min-width: 0;
  margin: 0;
}
@media (max-width: 768px) {
  .vvdl-field {
    gap: 4px;
  }
}

.vvdl-label {
  font-size: 12px;
  font-weight: 600;
  line-height: 22px;
}
@media (min-width: 769px) {
  .vvdl-label {
    position: absolute;
    top: 5px;
    left: 13px;
    z-index: 1;
    color: #5f6368;
    font-weight: 400;
    line-height: 16px;
    pointer-events: none;
  }
}

.vvdl .vvdl-input {
  width: 100%;
  height: 46px;
  min-height: 0;
  margin: 0;
  padding: 0 12px;
  border: 1px solid #d4d6d8;
  border-radius: 0;
  background: #fff;
  box-shadow: none;
  color: #000;
  font-family: inherit;
  font-size: 14px;
  line-height: 24px;
  outline: none;
  appearance: none;
  -webkit-appearance: none;
}
.vvdl .vvdl-input:focus {
  border-color: #000;
}
@media (min-width: 769px) {
  .vvdl .vvdl-input {
    height: 48px;
    padding: 20px 14px 4px 12px;
    font-size: 15px;
    line-height: 22px;
  }
}
@media (max-width: 768px) {
  .vvdl .vvdl-input {
    font-size: 16px;
  }
}

.vvdl-field--select .vvdl-input {
  padding-right: 34px;
  text-overflow: ellipsis;
  cursor: pointer;
}

.vvdl-chevron {
  position: absolute;
  right: 14px;
  bottom: 20px;
  display: flex;
  pointer-events: none;
}
.vvdl-chevron svg {
  width: 10px;
  height: 6px;
}
@media (min-width: 769px) {
  .vvdl-chevron {
    bottom: 21px;
  }
}

.vvdl-zip-row {
  display: flex;
  gap: 12px;
}
@media (max-width: 768px) {
  .vvdl-zip-row {
    align-items: flex-end;
    gap: 10px;
  }
}

.vvdl-field--zip {
  flex: 0 0 112px;
}

.vvdl .vvdl-estimate {
  flex: 0 0 140px;
  height: 48px;
  margin: 0;
  padding: 0 12px;
  border: 1px solid #000;
  border-radius: 0;
  background: #fff;
  color: #000;
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 22px;
  letter-spacing: 1.8px;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.vvdl .vvdl-estimate:hover {
  background: #000;
  color: #fff;
}
.vvdl .vvdl-estimate:disabled {
  opacity: 0.5;
  cursor: wait;
}
@media (max-width: 768px) {
  .vvdl .vvdl-estimate {
    flex: 1 1 auto;
    height: 46px;
    font-size: 11.3px;
    letter-spacing: 1.69px;
  }
}

.vvdl-error {
  color: #d01010;
  font-size: 13px;
}
@media (min-width: 769px) {
  .vvdl-error {
    flex-basis: 100%;
  }
}

@media (min-width: 769px) {
  .vvdl-form {
    flex-wrap: wrap;
  }
}

.vvdl-sep {
  border-top: 1px solid #d4d6d8;
}

.vvdl-returns {
  display: flex;
  align-items: center;
  gap: 12px;
}
@media (max-width: 768px) {
  .vvdl-returns {
    align-items: flex-start;
    font-size: 15px;
    line-height: 28px;
  }
  .vvdl-returns .vvdl-icon {
    margin-top: 4px;
  }
}
.vvdl-returns a {
  color: #0075ff;
  text-transform: none;
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (max-width: 768px) {
  .vvdl-dot {
    display: none;
  }
}

@media (max-width: 768px) {
  .vvdl-policy {
    display: table;
  }
}
`, c = (n, e, t, i = "") => {
    window.dataLayer = window.dataLayer || [], window.dataLayer.push({
      event: "event-to-ga4",
      event_name: n,
      event_desc: e,
      event_type: t,
      event_loc: i
    }), f(`Event: ${n} | ${e} | ${t} | ${i}`, "success");
  }, H = (n) => new Promise((e) => {
    const t = document.querySelector(n);
    t && e(t);
    const i = new MutationObserver(() => {
      const s = document.querySelector(n);
      s && (e(s), i.disconnect());
    });
    i.observe(document, {
      childList: !0,
      subtree: !0
    });
  }), j = ({ name: n, dev: e }) => {
    const t = n.toLowerCase().replace(/\s/g, "_");
    c(`${t}_started`, `Experiment ${n} started`, "other", t), console.log(
      `%c EXP: ${n} (DEV: ${e})`,
      "background: #3498eb; color: #fccf3a; font-size: 20px; font-weight: bold;"
    );
  }, W = (n, e, t, i, s = 1e3, o = 0.5) => {
    let a, r;
    if (a = new IntersectionObserver(
      function(d) {
        d[0].isIntersecting === !0 ? r = setTimeout(() => {
          c(
            e,
            d[0].target.dataset.visible || i,
            "view",
            t
          ), a.disconnect();
        }, s) : (f("Element is not fully visible", "warn"), clearTimeout(r));
      },
      { threshold: [o] }
    ), typeof n == "string") {
      const d = document.querySelector(n);
      d && a.observe(d);
    } else
      a.observe(n);
  }, f = (n, e = "info") => {
    let t;
    switch (e) {
      case "info":
        t = "color: #3498db;";
        break;
      case "warn":
        t = "color: #f39c12;";
        break;
      case "error":
        t = "color: #e74c3c;";
        break;
      case "success":
        t = "color: #2ecc71;";
        break;
    }
    console.log(`%c>>> ${n}`, `${t} font-size: 16px; font-weight: 600`);
  }, k = "vvsc_zip_guess", Y = "https://ipwho.is/", Z = async (n = 4e3) => {
    try {
      const e = sessionStorage.getItem(k);
      if (e) return JSON.parse(e);
    } catch {
    }
    try {
      const e = new AbortController(), t = setTimeout(() => e.abort(), n), i = await fetch(Y, { signal: e.signal });
      if (clearTimeout(t), !i.ok) return null;
      const s = await i.json();
      if (!(s != null && s.success)) return null;
      const o = String(s.country_code || ""), a = String(s.postal || "").trim();
      if (o !== "US" || !/^\d{5}$/.test(a)) return null;
      const r = { zip: a, countryCode: o };
      try {
        sessionStorage.setItem(k, JSON.stringify(r));
      } catch {
      }
      return r;
    } catch {
      return f("Vinevida slide cart: IP geolocation unavailable, skipping shipping estimate", "warn"), null;
    }
  }, y = /* @__PURE__ */ new Map(), J = async (n, e = 4e3) => {
    var t;
    if (y.has(n)) return y.get(n) ?? null;
    try {
      const i = new AbortController(), s = setTimeout(() => i.abort(), e), o = await fetch(`https://api.zippopotam.us/us/${n}`, { signal: i.signal });
      if (clearTimeout(s), !o.ok)
        return y.set(n, null), null;
      const a = await o.json(), r = (t = a == null ? void 0 : a.places) == null ? void 0 : t[0], d = r == null ? void 0 : r["place name"], p = r == null ? void 0 : r["state abbreviation"], h = d && p ? { city: d, state: p } : null;
      return y.set(n, h), h;
    } catch {
      return null;
    }
  }, _ = 1e4, K = "/policies/refund-policy", T = 12, E = 0, G = "America/New_York", B = 2, X = [
    "2026-11-26",
    // Thanksgiving
    "2026-12-25",
    // Christmas
    "2027-01-01",
    // New Year
    "2027-05-31",
    // Memorial Day
    "2027-07-05",
    // Independence Day (observed)
    "2027-09-06",
    // Labor Day
    "2027-11-25",
    // Thanksgiving
    "2027-12-24"
    // Christmas (observed)
  ], Q = [
    "AL",
    "AZ",
    "AR",
    "CA",
    "CO",
    "CT",
    "DE",
    "DC",
    "FL",
    "GA",
    "ID",
    "IL",
    "IN",
    "IA",
    "KS",
    "KY",
    "LA",
    "ME",
    "MD",
    "MA",
    "MI",
    "MN",
    "MS",
    "MO",
    "MT",
    "NE",
    "NV",
    "NH",
    "NJ",
    "NM",
    "NY",
    "NC",
    "ND",
    "OH",
    "OK",
    "OR",
    "PA",
    "RI",
    "SC",
    "SD",
    "TN",
    "TX",
    "UT",
    "VT",
    "VA",
    "WA",
    "WV",
    "WI",
    "WY"
  ], x = {
    AL: "Alabama",
    AK: "Alaska",
    AZ: "Arizona",
    AR: "Arkansas",
    CA: "California",
    CO: "Colorado",
    CT: "Connecticut",
    DE: "Delaware",
    DC: "District of Columbia",
    FL: "Florida",
    GA: "Georgia",
    HI: "Hawaii",
    ID: "Idaho",
    IL: "Illinois",
    IN: "Indiana",
    IA: "Iowa",
    KS: "Kansas",
    KY: "Kentucky",
    LA: "Louisiana",
    ME: "Maine",
    MD: "Maryland",
    MA: "Massachusetts",
    MI: "Michigan",
    MN: "Minnesota",
    MS: "Mississippi",
    MO: "Missouri",
    MT: "Montana",
    NE: "Nebraska",
    NV: "Nevada",
    NH: "New Hampshire",
    NJ: "New Jersey",
    NM: "New Mexico",
    NY: "New York",
    NC: "North Carolina",
    ND: "North Dakota",
    OH: "Ohio",
    OK: "Oklahoma",
    OR: "Oregon",
    PA: "Pennsylvania",
    RI: "Rhode Island",
    SC: "South Carolina",
    SD: "South Dakota",
    TN: "Tennessee",
    TX: "Texas",
    UT: "Utah",
    VT: "Vermont",
    VA: "Virginia",
    WA: "Washington",
    WV: "West Virginia",
    WI: "Wisconsin",
    WY: "Wyoming",
    PR: "Puerto Rico"
  }, ee = { "Washington DC": "DC" }, M = (n) => ee[n] ?? Object.keys(x).find((e) => x[e] === n) ?? "", te = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M19.4641 4.25636C19.4641 4.00263 19.3108 3.77401 19.0761 3.67757L10.2384 0.0469287C10.086 -0.0156429 9.91519 -0.0156429 9.76283 0.0469287L0.925053 3.67757C0.690371 3.77397 0.537109 4.00263 0.537109 4.25636V15.7436C0.537109 15.9974 0.690332 16.226 0.925053 16.3224L9.76283 19.9531C9.91354 20.015 10.083 20.0163 10.2376 19.953C10.2451 19.9505 9.91053 20.0878 19.0761 16.3224C19.3109 16.226 19.4641 15.9974 19.4641 15.7436V4.25636ZM10.0006 7.26316L6.74421 5.92541L13.7816 2.85546L17.2558 4.28268L10.0006 7.26316ZM1.78854 5.24248L4.59805 6.39666V9.65288C4.59805 9.99844 4.87821 10.2786 5.22376 10.2786C5.56931 10.2786 5.84948 9.99844 5.84948 9.65288V6.91076L9.37488 8.35902V18.4408L1.78854 15.3242V5.24248ZM10.0006 1.30215L12.1697 2.19325L5.13233 5.26321L2.74542 4.28264L10.0006 1.30215ZM10.6263 8.35902L18.2127 5.24248V15.3242L10.6263 18.4408V8.35902Z" fill="currentColor"/></svg>', ne = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M19.6004 10.0004C19.6004 15.2938 15.2938 19.6004 10.0004 19.6004C4.70699 19.6004 0.400391 15.2938 0.400391 10.0004C0.400391 9.66879 0.668791 9.40039 1.00039 9.40039C1.33199 9.40039 1.60039 9.66879 1.60039 10.0004C1.60039 14.6322 5.36859 18.4004 10.0004 18.4004C14.6322 18.4004 18.4004 14.6322 18.4004 10.0004C18.4004 5.36859 14.6322 1.60039 10.0004 1.60039C7.76779 1.60039 5.69519 2.46819 4.13599 4.00039H6.40039C6.73199 4.00039 7.00039 4.26879 7.00039 4.60039C7.00039 4.93199 6.73199 5.20039 6.40039 5.20039H2.80039C2.46879 5.20039 2.20039 4.93199 2.20039 4.60039V1.00039C2.20039 0.668791 2.46879 0.400391 2.80039 0.400391C3.13199 0.400391 3.40039 0.668791 3.40039 1.00039V3.04719C5.17059 1.35759 7.49659 0.400391 10.0004 0.400391C15.2938 0.400391 19.6004 4.70699 19.6004 10.0004ZM15.4004 7.60039V13.0004C15.4004 13.2506 15.2452 13.4744 15.0114 13.5624L10.2114 15.3624C10.1434 15.3876 10.0718 15.4004 10.0004 15.4004C9.92899 15.4004 9.85739 15.3876 9.78939 15.3624L4.98939 13.5624C4.75559 13.4744 4.60039 13.2506 4.60039 13.0004V7.60039C4.60039 7.35019 4.75559 7.12639 4.98939 7.03839L9.78939 5.23839C9.92539 5.18799 10.0754 5.18799 10.2112 5.23839L15.0112 7.03839C15.2452 7.12639 15.4004 7.35019 15.4004 7.60039ZM6.90899 7.60039L10.0004 8.75939L13.0918 7.60039L10.0004 6.44139L6.90899 7.60039ZM5.80039 12.5844L9.40039 13.9344V9.81639L5.80039 8.46639V12.5844ZM14.2004 12.5844V8.46639L10.6004 9.81639V13.9344L14.2004 12.5844Z" fill="currentColor"/></svg>', N = '<svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true"><path d="M1 1L5 5L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', ie = () => (
    /* html */
    `
  <div class="vvdl" data-state="view">
    <div class="vvdl-delivery">
      <div class="vvdl-head">
        <span class="vvdl-icon">${te}</span>
        <span class="vvdl-to vvdl-view-only">Delivery to <b class="vvdl-place"></b></span>
        <span class="vvdl-to vvdl-edit-only">Delivery to:</span>
        <button type="button" class="vvdl-change vvdl-view-only">Change</button>
      </div>

      <div class="vvdl-rows vvdl-view-only">
        <p class="vvdl-row vvdl-standard"></p>
        <div class="vvdl-rate-sep" hidden></div>
        <p class="vvdl-row vvdl-expedited" hidden></p>
        <div class="vvdl-extra"></div>
        <p class="vvdl-row vvdl-unavailable" hidden><b>Shipping not available.</b> Your order cannot be shipped to the selected address. Review your address or <button type="button" class="vvdl-link vvdl-change-inline">select a different address</button>.</p>
      </div>

      <div class="vvdl-form vvdl-edit-only">
        <label class="vvdl-field vvdl-field--select">
          <span class="vvdl-label">Country</span>
          <select data-field="country" class="vvdl-input"></select>
          <span class="vvdl-chevron">${N}</span>
        </label>
        <label class="vvdl-field vvdl-field--select vvdl-field--province">
          <span class="vvdl-label">Province</span>
          <select data-field="province" class="vvdl-input"></select>
          <span class="vvdl-chevron">${N}</span>
        </label>
        <div class="vvdl-zip-row">
          <label class="vvdl-field vvdl-field--zip">
            <span class="vvdl-label">Zip code</span>
            <input data-field="zip" class="vvdl-input" type="text" inputmode="text" autocomplete="postal-code" placeholder="000000" maxlength="10" />
          </label>
          <button type="button" class="vvdl-estimate">Estimate</button>
        </div>
        <p class="vvdl-error" hidden></p>
      </div>
    </div>

    <div class="vvdl-sep"></div>

    <div class="vvdl-returns">
      <span class="vvdl-icon">${ne}</span>
      <p><b>30-day returns</b> on unopened items<span class="vvdl-dot"> · </span><a class="vvdl-policy" href="${K}" target="_blank" rel="noopener">Return policy</a></p>
    </div>
  </div>
`
  ), w = (n) => `$${(n / 100).toFixed(2)}`, se = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], oe = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], $ = (n) => {
    const e = new Intl.DateTimeFormat("en-US", {
      timeZone: G,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric"
    }).formatToParts(n), t = (i) => {
      var s;
      return Number(((s = e.find((o) => o.type === i)) == null ? void 0 : s.value) ?? 0);
    };
    return { y: t("year"), m: t("month"), d: t("day"), h: t("hour"), min: t("minute"), s: t("second") };
  }, b = ({ y: n, m: e, d: t }) => new Date(Date.UTC(n, e - 1, t)), re = (n) => ({ y: n.getUTCFullYear(), m: n.getUTCMonth() + 1, d: n.getUTCDate() }), C = (n, e) => {
    const t = b(n);
    return t.setUTCDate(t.getUTCDate() + e), re(t);
  }, ae = ({ y: n, m: e, d: t }) => `${n}-${String(e).padStart(2, "0")}-${String(t).padStart(2, "0")}`, D = (n) => {
    const e = b(n).getUTCDay();
    return e !== 0 && e !== 6 && !X.includes(ae(n));
  }, R = (n) => {
    let e = n;
    for (; !D(e); ) e = C(e, 1);
    return e;
  }, le = (n, e) => {
    const t = $(e), i = Date.UTC(t.y, t.m - 1, t.d, t.h, t.min, t.s) - Math.floor(e.getTime() / 1e3) * 1e3;
    return Date.UTC(n.y, n.m - 1, n.d, T, E) - i;
  }, de = (n = /* @__PURE__ */ new Date()) => {
    const e = $(n), t = { y: e.y, m: e.m, d: e.d }, i = e.h * 60 + e.min < T * 60 + E, s = D(t) && i ? t : R(C(t, 1));
    let o = s;
    for (let r = 0; r < B; r++) o = R(C(o, 1));
    return {
      dateLabel: `${se[b(o).getUTCDay()]}, ${oe[o.m - 1]} ${o.d}`,
      msLeft: Math.max(0, le(s, n) - n.getTime())
    };
  }, ce = (n) => {
    const e = Math.max(1, Math.ceil(n / 6e4)), t = Math.floor(e / 1440), i = Math.floor(e % 1440 / 60), s = e % 60;
    return t > 0 ? `${t} d ${i} h` : i > 0 ? `${i} h ${s} min` : `${s} min`;
  }, ve = (n) => {
    const e = String(n ?? "").match(/(\d+)\s*(?:-|–|to)\s*(\d+)\s*business\s*days?/i);
    if (e) return `${e[1]}–${e[2]} business days`;
    const t = String(n ?? "").match(/(\d+)\s*business\s*days?/i);
    return t ? `${t[1]} business day${t[1] === "1" ? "" : "s"}` : "";
  }, O = window.fetch.bind(window), pe = 8e3, m = async (n, e = {}) => {
    const t = new AbortController(), i = setTimeout(() => t.abort(), pe);
    try {
      return await O(n, { credentials: "same-origin", ...e, signal: t.signal });
    } finally {
      clearTimeout(i);
    }
  }, he = ({ country: n, province: e, zip: t }) => new URLSearchParams({
    "shipping_address[zip]": t,
    "shipping_address[country]": n,
    "shipping_address[province]": e
  }), ue = (n) => {
    const e = n.map((t) => ({
      name: String(t.presentment_name || t.name || ""),
      priceCents: Math.round(Number(t.price) * 100),
      days: ve(t.description)
    })).filter((t) => t.name && Number.isFinite(t.priceCents));
    return e.filter((t) => t.priceCents > 0 || !e.some((i) => i.name === t.name && i.priceCents > 0));
  }, I = (n) => !!(n && !Array.isArray(n) && (n.zip || n.country || n.province)), fe = (n) => new Promise((e) => setTimeout(e, n)), A = async (n) => {
    const e = he(n), t = await m(`/cart/prepare_shipping_rates.json?${e}`, { method: "POST" });
    if (t.status === 422) return I(await t.json().catch(() => null)) ? { kind: "invalid_zip" } : { kind: "error" };
    if (!t.ok) return { kind: "error" };
    for (let i = 0; i < 12; i++) {
      const s = await m(`/cart/async_shipping_rates.json?${e}`);
      if (s.status === 422) return I(await s.json().catch(() => null)) ? { kind: "invalid_zip" } : { kind: "error" };
      if (!s.ok) return { kind: "error" };
      const o = await s.json().catch(() => null);
      if (o && Array.isArray(o.shipping_rates)) {
        const a = ue(o.shipping_rates);
        return a.length ? { kind: "ok", rates: a } : { kind: "unavailable" };
      }
      await fe(500);
    }
    return { kind: "error" };
  }, me = (n) => {
    const e = document.cookie.match(new RegExp(`(?:^|; )${n}=([^;]*)`));
    return e ? decodeURIComponent(e[1]) : "";
  }, z = (n) => {
    document.cookie = `cart=${n}; path=/`;
  };
  let q = Promise.resolve();
  const ge = (n, e) => {
    const t = async () => {
      const s = me("cart");
      z(`fake-cart-cookie___${Date.now()}${Math.floor(Math.random() * 1e3)}`);
      try {
        return (await m("/cart/add.js", {
          method: "POST",
          body: new FormData(e),
          headers: { "X-Requested-With": "XMLHttpRequest" }
        })).ok ? await A(n) : { kind: "error" };
      } finally {
        s ? z(s) : document.cookie = "cart=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      }
    }, i = q.then(t, t);
    return q = i.catch(() => {
    }), i;
  }, ye = async (n, e, t) => {
    try {
      return e > 0 ? await A(n) : t ? await ge(n, t) : { kind: "error" };
    } catch {
      return { kind: "error" };
    }
  };
  let S = null;
  const P = "vvdl_countries", xe = async () => {
    const n = await (await m("/cart")).text(), e = new DOMParser().parseFromString(n, "text/html");
    return Array.from(e.querySelectorAll('select[name="country"] option')).filter((t) => t.value && t.value !== "---").map((t) => {
      let i = [];
      try {
        i = JSON.parse(t.dataset.provinces || "[]");
      } catch {
      }
      return { name: t.value, provinces: i };
    });
  }, we = async () => {
    const n = await (await m("/services/javascripts/countries.js")).text(), e = JSON.parse(n.slice(n.indexOf("{"), n.lastIndexOf("}") + 1));
    return Object.keys(e).map((i) => ({
      name: i,
      provinces: (e[i].provinces ?? []).map((s) => [s, s])
    })).sort((i, s) => +(s.name === "United States") - +(i.name === "United States"));
  }, be = () => (S ?? (S = (async () => {
    try {
      const e = sessionStorage.getItem(P);
      if (e) return JSON.parse(e);
    } catch {
    }
    let n = await xe().catch(() => []);
    if (n.length) {
      try {
        sessionStorage.setItem(P, JSON.stringify(n));
      } catch {
      }
      return n;
    }
    return n = await we().catch(() => []), n.length ? n : (S = null, [{ name: "United States", provinces: [] }]);
  })()), S), L = "Please enter a valid ZIP code.";
  j({ name: "PDP Delivery & Returns", dev: "AI" });
  const v = "PDP Delivery", U = "vvdl_location", u = "United States", F = /\/cart\/(add|change|update|clear)(\.js)?(\?|$)/;
  class Ce {
    constructor() {
      this.form = null, this.location = null, this.cart = { total_price: 0, item_count: 0 }, this.rates = null, this.status = "idle", this.requestId = 0, this.countries = [], this.init();
    }
    async init() {
      const e = await H("form.product-form .product-form__buy-buttons");
      if (document.querySelector(".vvdl")) return;
      document.head.insertAdjacentHTML("beforeend", `<style class="vvdl-style">${V}</style>`), this.form = e.closest("form"), this.hideNativeNote(), e.insertAdjacentHTML("afterend", ie()), this.root = document.querySelector(".vvdl"), this.bindEvents(), this.watchCart(), this.avoidSubscriptionWidget(), W(this.root, "pdp_delivery_view", v, "Delivery & returns block viewed"), setInterval(() => this.renderRates(), 3e4), this.renderRates();
      const [t] = await Promise.all([this.resolveLocation(), this.refreshCart()]);
      if (!t) {
        f("PDP Delivery: location not detected, showing the edit form", "warn"), await this.openEdit();
        return;
      }
      this.location = t, this.estimate();
    }
    // "Taxes and shipping calculated at checkout" under ATC is replaced by our block
    hideNativeNote() {
      var t;
      const e = ((t = this.form) == null ? void 0 : t.closest(".product__info, .card__section")) ?? this.form;
      e == null || e.querySelectorAll("p, span, div, small").forEach((i) => {
        i.childElementCount < 2 && /taxes\s+and\s+shipping\s+calculated\s+at\s+checkout/i.test(i.textContent ?? "") && i.classList.add("vvdl-hidden");
      });
    }
    // ─── Location ──────────────────────────────────────────────────────────────
    async resolveLocation() {
      try {
        const i = sessionStorage.getItem(U);
        if (i) return JSON.parse(i);
      } catch {
      }
      const e = await Z();
      if (!e) return null;
      const t = await J(e.zip);
      return t ? { country: u, province: x[t.state] ?? t.state, zip: e.zip } : null;
    }
    saveLocation(e) {
      this.location = e;
      try {
        sessionStorage.setItem(U, JSON.stringify(e));
      } catch {
      }
    }
    placeLabel() {
      if (!this.location) return "";
      const { country: e, province: t, zip: i } = this.location;
      return `${e === u ? M(t) || t : t || e} ${i}`.trim();
    }
    isFreeShippingRegion() {
      return this.location ? this.location.country !== u ? !1 : Q.includes(M(this.location.province)) : !0;
    }
    // ─── Cart ──────────────────────────────────────────────────────────────────
    async refreshCart() {
      try {
        const e = await O("/cart.js", { credentials: "same-origin" });
        e.ok && (this.cart = await e.json());
      } catch {
      }
    }
    watchCart() {
      var s;
      const e = window.fetch;
      window.fetch = async (o, a) => {
        const r = await e(o, a), d = typeof o == "string" ? o : o instanceof Request ? o.url : String(o);
        return r.ok && F.test(d) && this.scheduleReestimate(!0), r;
      };
      const t = XMLHttpRequest.prototype.open, i = this;
      XMLHttpRequest.prototype.open = function(o, a, ...r) {
        return F.test(String(a)) && this.addEventListener("load", () => i.scheduleReestimate(!0)), t.call(this, o, a, ...r);
      }, ["cart:rerendered", "cart:refresh", "product:added"].forEach(
        (o) => document.addEventListener(o, () => this.scheduleReestimate(!0))
      ), (s = this.form) == null || s.addEventListener("change", (o) => {
        const a = o.target;
        a.closest(".vvdl") || this.cart.item_count === 0 && /^(id|option)/.test(a.name || "") && this.scheduleReestimate(!1);
      });
    }
    scheduleReestimate(e) {
      clearTimeout(this.reestimateTimer), this.reestimateTimer = setTimeout(async () => {
        e && await this.refreshCart(), this.renderRates(), this.location && this.estimate();
      }, 400);
    }
    // ─── Estimate ──────────────────────────────────────────────────────────────
    // `candidate` = address typed in the edit form: the form stays open (button shows loading)
    // until the estimator answers, so an invalid ZIP never flashes the view state
    async estimate(e) {
      const t = e ?? this.location;
      if (!t) return;
      const i = ++this.requestId, s = this.root.querySelector(".vvdl-estimate");
      e ? (s.disabled = !0, this.root.classList.add("vvdl--estimating")) : (this.status = "loading", this.renderRates());
      const o = await ye(t, this.cart.item_count, this.form);
      if (e && (s.disabled = !1, this.root.classList.remove("vvdl--estimating")), i === this.requestId) {
        if (e && o.kind === "invalid_zip") {
          c("pdp_delivery_estimate_error", "Invalid zip code (estimator)", "error", v), this.showError(L);
          return;
        }
        if (e && (this.saveLocation(e), this.root.dataset.state = "view"), o.kind === "invalid_zip") {
          this.status = "idle", this.rates = null, c("pdp_delivery_estimate_error", "Invalid zip code (estimator)", "error", v), await this.openEdit(), this.showError(L);
          return;
        }
        this.rates = o.kind === "ok" ? o.rates : null, this.status = o.kind === "ok" ? "ready" : o.kind, o.kind === "unavailable" && c("pdp_delivery_unavailable", `Unavailable: ${this.location.country}`, "error", v), o.kind === "error" && f(`PDP Delivery: estimator failed for ${this.placeLabel()}, hiding rates and dates`, "warn"), this.renderRates();
      }
    }
    // ─── Render ────────────────────────────────────────────────────────────────
    renderRates() {
      var g;
      if (!this.root) return;
      const e = (l) => this.root.querySelector(l);
      e(".vvdl-place").textContent = this.placeLabel();
      const t = this.status === "unavailable", i = this.status === "ready" ? this.rates ?? [] : [], s = i.find((l) => /standard/i.test(l.name)), o = i.find((l) => /expedit/i.test(l.name)), a = i.filter((l) => l !== s && l !== o), r = this.isFreeShippingRegion(), d = r && this.cart.total_price >= _, p = e(".vvdl-standard");
      if (d)
        p.innerHTML = `Standard: <b class="vvdl-accent">free on this order</b>${s != null && s.days ? ` · ${s.days}` : ""}`;
      else {
        const l = ["Standard"];
        s && l.push(s.priceCents > 0 ? w(s.priceCents) : "Free"), s != null && s.days && l.push(s.days), r && l.push(`free on orders <b class="vvdl-accent">over $${_ / 100}</b>`), p.innerHTML = l.join(" · ");
      }
      p.hidden = t || !r && !s;
      const h = e(".vvdl-expedited");
      if (o) {
        let l = `<b>Expedited</b> · ${w(o.priceCents)}`;
        if (((g = this.location) == null ? void 0 : g.country) === u) {
          const { dateLabel: Se, msLeft: Le } = de();
          l += ` · get it by <b>${Se}</b> <span class="vvdl-countdown">if you order within <span class="vvdl-timer">${ce(Le)}</span></span>`;
        }
        h.innerHTML = l;
      }
      h.hidden = !o, e(".vvdl-rate-sep").hidden = !o || p.hidden, e(".vvdl-extra").innerHTML = a.map((l) => `<p class="vvdl-row"><b>${l.name}</b> · ${l.priceCents > 0 ? w(l.priceCents) : "Free"}${l.days ? ` · ${l.days}` : ""}</p>`).join(""), e(".vvdl-unavailable").hidden = !t, this.root.classList.toggle("vvdl--loading", this.status === "loading");
    }
    // Desktop: the Appstle subscription widget is absolutely positioned on the right of the
    // product form and grows (terms text) when "Subscribe" is picked. Start our block below it.
    avoidSubscriptionWidget() {
      const e = () => {
        var g;
        const a = (g = this.form) == null ? void 0 : g.querySelector(".appstle-widget-container");
        if (this.root.style.marginTop = "", !a || innerWidth <= 768 || getComputedStyle(a).position !== "absolute") return;
        const r = a.getBoundingClientRect(), d = this.root.getBoundingClientRect(), p = r.left < d.right && r.right > d.left, h = r.bottom + 16 - d.top;
        r.height && p && h > 0 && (this.root.style.marginTop = `${parseFloat(getComputedStyle(this.root).marginTop) + h}px`);
      };
      let t = 0;
      const i = () => {
        cancelAnimationFrame(t), t = requestAnimationFrame(e);
      }, s = new ResizeObserver(i), o = () => {
        var r;
        const a = (r = this.form) == null ? void 0 : r.querySelector(".appstle-widget-container");
        a && s.observe(a);
      };
      o(), this.form && (s.observe(this.form), new MutationObserver(() => {
        o(), i();
      }).observe(this.form, { childList: !0, subtree: !0 })), addEventListener("resize", i), i();
    }
    showError(e) {
      const t = this.root.querySelector(".vvdl-error");
      t.textContent = e, t.hidden = !1;
    }
    // ─── Edit state ────────────────────────────────────────────────────────────
    async openEdit() {
      var s, o, a;
      this.root.dataset.state = "edit", this.countries.length || (this.countries = await be());
      const e = this.root.querySelector(".vvdl-form"), t = e.querySelector('[data-field="country"]'), i = ((s = this.location) == null ? void 0 : s.country) ?? u;
      t.innerHTML = this.countries.map((r) => `<option value="${r.name}"${r.name === i ? " selected" : ""}>${r.name}</option>`).join(""), this.fillProvinces((o = this.location) == null ? void 0 : o.province), e.querySelector('[data-field="zip"]').value = ((a = this.location) == null ? void 0 : a.zip) ?? "", e.querySelector(".vvdl-error").hidden = !0;
    }
    fillProvinces(e) {
      var a;
      const t = this.root.querySelector(".vvdl-form"), i = t.querySelector('[data-field="country"]').value, s = t.querySelector('[data-field="province"]');
      let o = ((a = this.countries.find((r) => r.name === i)) == null ? void 0 : a.provinces) ?? [];
      !o.length && i === u && (o = Object.values(x).map((r) => [r, r])), s.innerHTML = o.map(([r, d]) => `<option value="${r}"${r === e ? " selected" : ""}>${d}</option>`).join(""), t.querySelector(".vvdl-field--province").hidden = !o.length, this.root.classList.toggle("vvdl--no-province", !o.length);
    }
    submitEdit() {
      const e = this.root.querySelector(".vvdl-form"), t = e.querySelector('[data-field="country"]').value, s = e.querySelector(".vvdl-field--province").hidden ? "" : e.querySelector('[data-field="province"]').value, o = e.querySelector('[data-field="zip"]').value.trim();
      if (!o || t === u && !/^\d{5}(-\d{4})?$/.test(o)) {
        this.showError(L), c("pdp_delivery_estimate_error", "Invalid zip code", "error", v);
        return;
      }
      c("pdp_delivery_estimate", `Estimate: ${t}`, "click", v), e.querySelector(".vvdl-error").hidden = !0, this.estimate({ country: t, province: s, zip: o });
    }
    bindEvents() {
      this.root.querySelector(".vvdl-change").addEventListener("click", () => {
        c("pdp_delivery_change", "Change location", "click", v), this.openEdit();
      }), this.root.querySelector(".vvdl-change-inline").addEventListener("click", () => {
        c("pdp_delivery_change", "Change location (unavailable)", "click", v), this.openEdit();
      }), ["change", "input"].forEach((t) => this.root.addEventListener(t, (i) => i.stopPropagation()));
      const e = this.root.querySelector(".vvdl-form");
      e.querySelector('[data-field="country"]').addEventListener("change", () => this.fillProvinces()), e.querySelector(".vvdl-estimate").addEventListener("click", (t) => {
        t.preventDefault(), this.submitEdit();
      }), e.querySelector('[data-field="zip"]').addEventListener("keydown", (t) => {
        t.key === "Enter" && (t.preventDefault(), t.stopPropagation(), this.submitEdit());
      }), this.root.querySelector(".vvdl-policy").addEventListener(
        "click",
        () => c("pdp_delivery_return_policy", "Return policy", "click", v)
      );
    }
  }
  new Ce();
})();
//# sourceMappingURL=index.js.map
