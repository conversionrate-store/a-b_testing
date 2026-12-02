(function() {
  "use strict";
  const J = `.vvdl-hidden {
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
  color: inherit;
}

.vvdl-timer {
  color: inherit;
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
`, p = (n, e, t, i = "") => {
    window.dataLayer = window.dataLayer || [], window.dataLayer.push({
      event: "event-to-ga4",
      event_name: n,
      event_desc: e,
      event_type: t,
      event_loc: i
    }), m(`Event: ${n} | ${e} | ${t} | ${i}`, "success");
  }, K = (n) => new Promise((e) => {
    const t = document.querySelector(n);
    t && e(t);
    const i = new MutationObserver(() => {
      const r = document.querySelector(n);
      r && (e(r), i.disconnect());
    });
    i.observe(document, {
      childList: !0,
      subtree: !0
    });
  }), G = ({ name: n, dev: e }) => {
    const t = n.toLowerCase().replace(/\s/g, "_");
    p(`${t}_started`, `Experiment ${n} started`, "other", t), console.log(
      `%c EXP: ${n} (DEV: ${e})`,
      "background: #3498eb; color: #fccf3a; font-size: 20px; font-weight: bold;"
    );
  }, X = (n, e, t, i, r = 1e3, s = 0.5) => {
    let a, o;
    if (a = new IntersectionObserver(
      function(l) {
        l[0].isIntersecting === !0 ? o = setTimeout(() => {
          p(
            e,
            l[0].target.dataset.visible || i,
            "view",
            t
          ), a.disconnect();
        }, r) : (m("Element is not fully visible", "warn"), clearTimeout(o));
      },
      { threshold: [s] }
    ), typeof n == "string") {
      const l = document.querySelector(n);
      l && a.observe(l);
    } else
      a.observe(n);
  }, m = (n, e = "info") => {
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
  }, E = "vvsc_zip_guess", B = "https://ipwho.is/", Q = async (n = 4e3) => {
    try {
      const e = sessionStorage.getItem(E);
      if (e) return JSON.parse(e);
    } catch {
    }
    try {
      const e = new AbortController(), t = setTimeout(() => e.abort(), n), i = await fetch(B, { signal: e.signal });
      if (clearTimeout(t), !i.ok) return null;
      const r = await i.json();
      if (!(r != null && r.success)) return null;
      const s = String(r.country_code || ""), a = String(r.postal || "").trim();
      if (s !== "US" || !/^\d{5}$/.test(a)) return null;
      const o = { zip: a, countryCode: s };
      try {
        sessionStorage.setItem(E, JSON.stringify(o));
      } catch {
      }
      return o;
    } catch {
      return m("Vinevida slide cart: IP geolocation unavailable, skipping shipping estimate", "warn"), null;
    }
  }, y = /* @__PURE__ */ new Map(), ee = async (n, e = 4e3) => {
    var t;
    if (y.has(n)) return y.get(n) ?? null;
    try {
      const i = new AbortController(), r = setTimeout(() => i.abort(), e), s = await fetch(`https://api.zippopotam.us/us/${n}`, { signal: i.signal });
      if (clearTimeout(r), !s.ok)
        return y.set(n, null), null;
      const a = await s.json(), o = (t = a == null ? void 0 : a.places) == null ? void 0 : t[0], l = o == null ? void 0 : o["place name"], d = o == null ? void 0 : o["state abbreviation"], v = l && d ? { city: l, state: d } : null;
      return y.set(n, v), v;
    } catch {
      return null;
    }
  }, M = 1e4, te = "/policies/refund-policy", $ = 12, D = 0, ne = "America/New_York", ie = 2, re = [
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
  ], oe = [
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
  }, se = { "Washington DC": "DC" }, N = (n) => se[n] ?? Object.keys(x).find((e) => x[e] === n) ?? "", ae = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M19.4641 4.25636C19.4641 4.00263 19.3108 3.77401 19.0761 3.67757L10.2384 0.0469287C10.086 -0.0156429 9.91519 -0.0156429 9.76283 0.0469287L0.925053 3.67757C0.690371 3.77397 0.537109 4.00263 0.537109 4.25636V15.7436C0.537109 15.9974 0.690332 16.226 0.925053 16.3224L9.76283 19.9531C9.91354 20.015 10.083 20.0163 10.2376 19.953C10.2451 19.9505 9.91053 20.0878 19.0761 16.3224C19.3109 16.226 19.4641 15.9974 19.4641 15.7436V4.25636ZM10.0006 7.26316L6.74421 5.92541L13.7816 2.85546L17.2558 4.28268L10.0006 7.26316ZM1.78854 5.24248L4.59805 6.39666V9.65288C4.59805 9.99844 4.87821 10.2786 5.22376 10.2786C5.56931 10.2786 5.84948 9.99844 5.84948 9.65288V6.91076L9.37488 8.35902V18.4408L1.78854 15.3242V5.24248ZM10.0006 1.30215L12.1697 2.19325L5.13233 5.26321L2.74542 4.28264L10.0006 1.30215ZM10.6263 8.35902L18.2127 5.24248V15.3242L10.6263 18.4408V8.35902Z" fill="currentColor"/></svg>', le = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M19.6004 10.0004C19.6004 15.2938 15.2938 19.6004 10.0004 19.6004C4.70699 19.6004 0.400391 15.2938 0.400391 10.0004C0.400391 9.66879 0.668791 9.40039 1.00039 9.40039C1.33199 9.40039 1.60039 9.66879 1.60039 10.0004C1.60039 14.6322 5.36859 18.4004 10.0004 18.4004C14.6322 18.4004 18.4004 14.6322 18.4004 10.0004C18.4004 5.36859 14.6322 1.60039 10.0004 1.60039C7.76779 1.60039 5.69519 2.46819 4.13599 4.00039H6.40039C6.73199 4.00039 7.00039 4.26879 7.00039 4.60039C7.00039 4.93199 6.73199 5.20039 6.40039 5.20039H2.80039C2.46879 5.20039 2.20039 4.93199 2.20039 4.60039V1.00039C2.20039 0.668791 2.46879 0.400391 2.80039 0.400391C3.13199 0.400391 3.40039 0.668791 3.40039 1.00039V3.04719C5.17059 1.35759 7.49659 0.400391 10.0004 0.400391C15.2938 0.400391 19.6004 4.70699 19.6004 10.0004ZM15.4004 7.60039V13.0004C15.4004 13.2506 15.2452 13.4744 15.0114 13.5624L10.2114 15.3624C10.1434 15.3876 10.0718 15.4004 10.0004 15.4004C9.92899 15.4004 9.85739 15.3876 9.78939 15.3624L4.98939 13.5624C4.75559 13.4744 4.60039 13.2506 4.60039 13.0004V7.60039C4.60039 7.35019 4.75559 7.12639 4.98939 7.03839L9.78939 5.23839C9.92539 5.18799 10.0754 5.18799 10.2112 5.23839L15.0112 7.03839C15.2452 7.12639 15.4004 7.35019 15.4004 7.60039ZM6.90899 7.60039L10.0004 8.75939L13.0918 7.60039L10.0004 6.44139L6.90899 7.60039ZM5.80039 12.5844L9.40039 13.9344V9.81639L5.80039 8.46639V12.5844ZM14.2004 12.5844V8.46639L10.6004 9.81639V13.9344L14.2004 12.5844Z" fill="currentColor"/></svg>', O = '<svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true"><path d="M1 1L5 5L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', ce = () => (
    /* html */
    `
  <div class="vvdl" data-state="view">
    <div class="vvdl-delivery">
      <div class="vvdl-head">
        <span class="vvdl-icon">${ae}</span>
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
          <span class="vvdl-chevron">${O}</span>
        </label>
        <label class="vvdl-field vvdl-field--select vvdl-field--province">
          <span class="vvdl-label">Province</span>
          <select data-field="province" class="vvdl-input"></select>
          <span class="vvdl-chevron">${O}</span>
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
      <span class="vvdl-icon">${le}</span>
      <p><b>30-day returns</b> on unopened items<span class="vvdl-dot"> · </span><a class="vvdl-policy" href="${te}" target="_blank" rel="noopener">Return policy</a></p>
    </div>
  </div>
`
  ), R = () => {
    var n;
    return ((n = window.Shopify) == null ? void 0 : n.currency) ?? {};
  }, I = () => R().active || "USD", b = (n) => Math.round(n * (Number(R().rate) || 1)), w = (n) => new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: I(),
    minimumFractionDigits: n % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2
  }).format(n / 100), de = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ve = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], A = (n) => {
    const e = new Intl.DateTimeFormat("en-US", {
      timeZone: ne,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric"
    }).formatToParts(n), t = (i) => {
      var r;
      return Number(((r = e.find((s) => s.type === i)) == null ? void 0 : r.value) ?? 0);
    };
    return { y: t("year"), m: t("month"), d: t("day"), h: t("hour"), min: t("minute"), s: t("second") };
  }, C = ({ y: n, m: e, d: t }) => new Date(Date.UTC(n, e - 1, t)), pe = (n) => ({ y: n.getUTCFullYear(), m: n.getUTCMonth() + 1, d: n.getUTCDate() }), S = (n, e) => {
    const t = C(n);
    return t.setUTCDate(t.getUTCDate() + e), pe(t);
  }, he = ({ y: n, m: e, d: t }) => `${n}-${String(e).padStart(2, "0")}-${String(t).padStart(2, "0")}`, P = (n) => {
    const e = C(n).getUTCDay();
    return e !== 0 && e !== 6 && !re.includes(he(n));
  }, q = (n) => {
    let e = n;
    for (; !P(e); ) e = S(e, 1);
    return e;
  }, ue = (n, e) => {
    const t = A(e), i = Date.UTC(t.y, t.m - 1, t.d, t.h, t.min, t.s) - Math.floor(e.getTime() / 1e3) * 1e3;
    return Date.UTC(n.y, n.m - 1, n.d, $, D) - i;
  }, fe = (n = /* @__PURE__ */ new Date()) => {
    const e = A(n), t = { y: e.y, m: e.m, d: e.d }, i = e.h * 60 + e.min < $ * 60 + D, r = P(t) && i ? t : q(S(t, 1));
    let s = r;
    for (let o = 0; o < ie; o++) s = q(S(s, 1));
    return {
      dateLabel: `${de[C(s).getUTCDay()]}, ${ve[s.m - 1]} ${s.d}`,
      msLeft: Math.max(0, ue(r, n) - n.getTime())
    };
  }, me = (n) => {
    const e = Math.max(1, Math.ceil(n / 6e4)), t = Math.floor(e / 1440), i = Math.floor(e % 1440 / 60), r = e % 60;
    return t > 0 ? `${t} d ${i} h` : i > 0 ? `${i} h ${r} min` : `${r} min`;
  }, ge = (n, e) => e && e !== I() ? b(n) : n, ye = (n) => {
    const e = String(n ?? "").match(/(\d+)\s*(?:-|–|to)\s*(\d+)\s*business\s*days?/i);
    if (e) return `${e[1]}–${e[2]} business days`;
    const t = String(n ?? "").match(/(\d+)\s*business\s*days?/i);
    return t ? `${t[1]} business day${t[1] === "1" ? "" : "s"}` : "";
  }, z = window.fetch.bind(window), xe = 8e3, f = async (n, e = {}) => {
    const t = new AbortController(), i = setTimeout(() => t.abort(), xe);
    try {
      return await z(n, { credentials: "same-origin", ...e, signal: t.signal });
    } finally {
      clearTimeout(i);
    }
  }, we = ({ country: n, province: e, zip: t }) => new URLSearchParams({
    "shipping_address[zip]": t,
    "shipping_address[country]": n,
    "shipping_address[province]": e
  }), be = (n) => {
    const e = n.map((t) => ({
      name: String(t.presentment_name || t.name || ""),
      priceCents: ge(Math.round(Number(t.price) * 100), t.currency),
      days: ye(t.description)
    })).filter((t) => t.name && Number.isFinite(t.priceCents));
    return e.filter((t) => t.priceCents > 0 || !e.some((i) => i.name === t.name && i.priceCents > 0));
  }, U = (n) => !!(n && !Array.isArray(n) && (n.zip || n.country || n.province)), Ce = (n) => new Promise((e) => setTimeout(e, n)), F = async (n) => {
    const e = we(n), t = await f(`/cart/prepare_shipping_rates.json?${e}`, { method: "POST" });
    if (t.status === 422) return U(await t.json().catch(() => null)) ? { kind: "invalid_zip" } : { kind: "error" };
    if (!t.ok) return { kind: "error" };
    for (let i = 0; i < 12; i++) {
      const r = await f(`/cart/async_shipping_rates.json?${e}`);
      if (r.status === 422) return U(await r.json().catch(() => null)) ? { kind: "invalid_zip" } : { kind: "error" };
      if (!r.ok) return { kind: "error" };
      const s = await r.json().catch(() => null);
      if (s && Array.isArray(s.shipping_rates)) {
        const a = be(s.shipping_rates);
        return a.length ? { kind: "ok", rates: a } : { kind: "unavailable" };
      }
      await Ce(500);
    }
    return { kind: "error" };
  }, _ = (n) => {
    const e = document.cookie.match(new RegExp(`(?:^|; )${n}=([^;]*)`));
    return e ? e[1] : "";
  }, Se = () => {
    const n = location.hostname, e = n.replace(/^www\./, "");
    return ["", `; domain=${n}`, `; domain=.${n}`, `; domain=${e}`, `; domain=.${e}`];
  }, _e = () => {
    Se().forEach((n) => {
      document.cookie = `cart=; path=/${n}; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    });
  }, k = (n) => {
    _e(), document.cookie = `cart=${n}; path=/`;
  };
  let H = Promise.resolve(), V = Promise.resolve();
  const j = () => V, ke = (n) => {
    let e = 0;
    const t = setInterval(() => {
      _("cart") !== n && k(n), ++e >= 10 && clearInterval(t);
    }, 300);
  }, Le = (n, e) => {
    const t = async () => {
      _("cart") || await f("/cart/update.js", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }).catch(() => null);
      const r = _("cart");
      if (!r) return { kind: "error" };
      let s = () => {
      };
      V = new Promise((o) => s = o), k(`fake-cart-cookie___${Date.now()}${Math.floor(Math.random() * 1e3)}`);
      try {
        return (await f("/cart/add.js", {
          method: "POST",
          body: new FormData(e),
          headers: { "X-Requested-With": "XMLHttpRequest" }
        })).ok ? await F(n) : { kind: "error" };
      } finally {
        k(r), s(), ke(r);
      }
    }, i = H.then(t, t);
    return H = i.catch(() => {
    }), i;
  }, Te = async (n, e, t) => {
    try {
      return e > 0 ? await F(n) : t ? await Le(n, t) : { kind: "error" };
    } catch {
      return { kind: "error" };
    }
  };
  let L = null;
  const W = "vvdl_countries", Ee = async () => {
    const n = await (await f("/cart")).text(), e = new DOMParser().parseFromString(n, "text/html");
    return Array.from(e.querySelectorAll('select[name="country"] option')).filter((t) => t.value && t.value !== "---").map((t) => {
      let i = [];
      try {
        i = JSON.parse(t.dataset.provinces || "[]");
      } catch {
      }
      return { name: t.value, provinces: i };
    });
  }, Me = async () => {
    const n = await (await f("/services/javascripts/countries.js")).text(), e = JSON.parse(n.slice(n.indexOf("{"), n.lastIndexOf("}") + 1));
    return Object.keys(e).map((i) => ({
      name: i,
      provinces: (e[i].provinces ?? []).map((r) => [r, r])
    })).sort((i, r) => +(r.name === "United States") - +(i.name === "United States"));
  }, $e = () => (L ?? (L = (async () => {
    try {
      const e = sessionStorage.getItem(W);
      if (e) return JSON.parse(e);
    } catch {
    }
    let n = await Ee().catch(() => []);
    if (n.length) {
      try {
        sessionStorage.setItem(W, JSON.stringify(n));
      } catch {
      }
      return n;
    }
    return n = await Me().catch(() => []), n.length ? n : (L = null, [{ name: "United States", provinces: [] }]);
  })()), L), T = "Please enter a valid ZIP code.";
  G({ name: "PDP Delivery & Returns", dev: "AI" });
  const h = "PDP Delivery", Y = "vvdl_location", u = "United States", Z = /\/cart\/(add|change|update|clear)(\.js)?(\?|$)/;
  class De {
    constructor() {
      this.form = null, this.location = null, this.cart = { total_price: 0, item_count: 0 }, this.rates = null, this.status = "idle", this.requestId = 0, this.countries = [], this.init();
    }
    async init() {
      const e = await K("form.product-form .product-form__buy-buttons");
      if (document.querySelector(".vvdl")) return;
      document.head.insertAdjacentHTML("beforeend", `<style class="vvdl-style">${J}</style>`), this.form = e.closest("form"), this.hideNativeNote(), e.insertAdjacentHTML("afterend", ce()), this.root = document.querySelector(".vvdl"), this.bindEvents(), this.watchCart(), this.avoidSubscriptionWidget(), this.watchSelectedPrice(), X(this.root, "pdp_delivery_view", h, "Delivery & returns block viewed"), setInterval(() => this.renderRates(), 3e4), this.renderRates();
      const [t] = await Promise.all([this.resolveLocation(), this.refreshCart()]);
      if (!t) {
        m("PDP Delivery: location not detected, showing the edit form", "warn"), await this.openEdit();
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
        const i = sessionStorage.getItem(Y);
        if (i) return JSON.parse(i);
      } catch {
      }
      const e = await Q();
      if (!e) return null;
      const t = await ee(e.zip);
      return t ? { country: u, province: x[t.state] ?? t.state, zip: e.zip } : null;
    }
    saveLocation(e) {
      this.location = e;
      try {
        sessionStorage.setItem(Y, JSON.stringify(e));
      } catch {
      }
    }
    placeLabel() {
      if (!this.location) return "";
      const { country: e, province: t, zip: i } = this.location;
      return `${e === u ? N(t) || t : t || e} ${i}`.trim();
    }
    isFreeShippingRegion() {
      return this.location ? this.location.country !== u ? !1 : oe.includes(N(this.location.province)) : !0;
    }
    // ─── Cart ──────────────────────────────────────────────────────────────────
    async refreshCart() {
      try {
        const e = await z("/cart.js", { credentials: "same-origin" });
        e.ok && (this.cart = await e.json());
      } catch {
      }
    }
    // Larger of the cart total and the order this PDP would make (the theme's "Price:" line:
    // selected size × quantity, subscription discount included). Not summed, so an item that is
    // already in the cart is never counted twice.
    orderTotalCents() {
      return Math.max(this.cart.total_price, this.selectionCents());
    }
    selectionCents() {
      var s, a, o;
      const t = ((o = (((a = (s = this.form) == null ? void 0 : s.querySelector(".product-form__info-item .price-list .price")) == null ? void 0 : a.textContent) ?? "").match(/\d[\d.,\s]*/)) == null ? void 0 : o[0].trim().replace(/\s/g, "")) ?? "";
      if (!t) return 0;
      const i = t.match(/[.,](\d{1,2})$/), r = (i ? t.slice(0, -i[0].length) : t).replace(/[.,]/g, "");
      return parseInt(r || "0", 10) * 100 + (i ? parseInt(i[1].padEnd(2, "0"), 10) : 0);
    }
    watchSelectedPrice() {
      var t;
      const e = (t = this.form) == null ? void 0 : t.querySelector(".product-form__info-item .product-form__info-content");
      e && new MutationObserver(() => this.renderRates()).observe(e, { childList: !0, subtree: !0, characterData: !0 });
    }
    watchCart() {
      var a;
      const e = window.fetch, t = (o) => {
        try {
          return new URL(o, location.href).origin === location.origin;
        } catch {
          return !1;
        }
      };
      window.fetch = async (o, l) => {
        const d = typeof o == "string" ? o : o instanceof Request ? o.url : String(o);
        t(d) && await j();
        const v = await e(o, l);
        return v.ok && Z.test(d) && this.scheduleReestimate(!0), v;
      };
      const i = XMLHttpRequest.prototype.open, r = this;
      XMLHttpRequest.prototype.open = function(o, l, ...d) {
        return Z.test(String(l)) && this.addEventListener("load", () => r.scheduleReestimate(!0)), this.__vvdlSameOrigin = t(String(l)), i.call(this, o, l, ...d);
      };
      const s = XMLHttpRequest.prototype.send;
      XMLHttpRequest.prototype.send = function(o) {
        if (!this.__vvdlSameOrigin) return s.call(this, o);
        j().then(() => s.call(this, o));
      }, ["cart:rerendered", "cart:refresh", "product:added"].forEach(
        (o) => document.addEventListener(o, () => this.scheduleReestimate(!0))
      ), (a = this.form) == null || a.addEventListener("change", (o) => {
        const l = o.target;
        l.closest(".vvdl") || this.cart.item_count === 0 && l.name && this.scheduleReestimate(!1);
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
      const i = ++this.requestId, r = this.root.querySelector(".vvdl-estimate");
      e ? (r.disabled = !0, this.root.classList.add("vvdl--estimating")) : (this.status = "loading", this.renderRates());
      const s = await Te(t, this.cart.item_count, this.form);
      if (e && (r.disabled = !1, this.root.classList.remove("vvdl--estimating")), i === this.requestId) {
        if (e && s.kind === "invalid_zip") {
          p("pdp_delivery_estimate_error", "Invalid zip code (estimator)", "error", h), this.showError(T);
          return;
        }
        if (e && (this.saveLocation(e), this.root.dataset.state = "view"), s.kind === "invalid_zip") {
          this.status = "idle", this.rates = null, p("pdp_delivery_estimate_error", "Invalid zip code (estimator)", "error", h), await this.openEdit(), this.showError(T);
          return;
        }
        this.rates = s.kind === "ok" ? s.rates : null, this.status = s.kind === "ok" ? "ready" : s.kind, s.kind === "unavailable" && p("pdp_delivery_unavailable", `Unavailable: ${this.location.country}`, "error", h), s.kind === "error" && m(`PDP Delivery: estimator failed for ${this.placeLabel()}, hiding rates and dates`, "warn"), this.renderRates();
      }
    }
    // ─── Render ────────────────────────────────────────────────────────────────
    renderRates() {
      var g;
      if (!this.root) return;
      const e = (c) => this.root.querySelector(c);
      e(".vvdl-place").textContent = this.placeLabel();
      const t = this.status === "unavailable", i = this.status === "ready" ? this.rates ?? [] : [], r = i.find((c) => /standard/i.test(c.name)), s = i.find((c) => /expedit/i.test(c.name)), a = i.filter((c) => c !== r && c !== s), o = this.isFreeShippingRegion(), l = o && this.orderTotalCents() >= b(M), d = e(".vvdl-standard");
      if (l)
        d.innerHTML = `<b>Standard</b>: <b class="vvdl-accent">free on this order</b>${r != null && r.days ? `, ${r.days}` : ""}`;
      else {
        const c = ["<b>Standard</b>"];
        r && c.push(r.priceCents > 0 ? w(r.priceCents) : "Free"), r != null && r.days && c.push(r.days), o && c.push(`free on orders <b class="vvdl-accent">over ${w(b(M))}</b>`), d.innerHTML = `${c[0]}${c.length > 1 ? ": " + c.slice(1).join(", ") : ""}`;
      }
      d.hidden = t || !o && !r;
      const v = e(".vvdl-expedited");
      if (s) {
        let c = `<b>Expedited</b>: ${w(s.priceCents)}`;
        if (((g = this.location) == null ? void 0 : g.country) === u) {
          const { dateLabel: Ne, msLeft: Oe } = fe();
          c += `, get it by <b>${Ne}</b> <span class="vvdl-countdown">if you order within <b class="vvdl-timer">${me(Oe)}</b></span>`;
        }
        v.innerHTML = c;
      }
      v.hidden = !s, e(".vvdl-rate-sep").hidden = !s || d.hidden, e(".vvdl-extra").innerHTML = a.map((c) => `<p class="vvdl-row"><b>${c.name}</b> · ${c.priceCents > 0 ? w(c.priceCents) : "Free"}${c.days ? ` · ${c.days}` : ""}</p>`).join(""), e(".vvdl-unavailable").hidden = !t, this.root.classList.toggle("vvdl--loading", this.status === "loading");
    }
    // Desktop: the Appstle subscription widget is absolutely positioned on the right of the
    // product form and grows (terms text) when "Subscribe" is picked. Start our block below it.
    avoidSubscriptionWidget() {
      const e = () => {
        var g;
        const a = (g = this.form) == null ? void 0 : g.querySelector(".appstle-widget-container");
        if (this.root.style.marginTop = "", !a || innerWidth <= 768 || getComputedStyle(a).position !== "absolute") return;
        const o = a.getBoundingClientRect(), l = this.root.getBoundingClientRect(), d = o.left < l.right && o.right > l.left, v = o.bottom + 16 - l.top;
        o.height && d && v > 0 && (this.root.style.marginTop = `${parseFloat(getComputedStyle(this.root).marginTop) + v}px`);
      };
      let t = 0;
      const i = () => {
        cancelAnimationFrame(t), t = requestAnimationFrame(e);
      }, r = new ResizeObserver(i), s = () => {
        var o;
        const a = (o = this.form) == null ? void 0 : o.querySelector(".appstle-widget-container");
        a && r.observe(a);
      };
      s(), this.form && (r.observe(this.form), new MutationObserver(() => {
        s(), i();
      }).observe(this.form, { childList: !0, subtree: !0 })), addEventListener("resize", i), i();
    }
    showError(e) {
      const t = this.root.querySelector(".vvdl-error");
      t.textContent = e, t.hidden = !1;
    }
    // ─── Edit state ────────────────────────────────────────────────────────────
    async openEdit() {
      var r, s, a;
      this.root.dataset.state = "edit", this.countries.length || (this.countries = await $e());
      const e = this.root.querySelector(".vvdl-form"), t = e.querySelector('[data-field="country"]'), i = ((r = this.location) == null ? void 0 : r.country) ?? u;
      t.innerHTML = this.countries.map((o) => `<option value="${o.name}"${o.name === i ? " selected" : ""}>${o.name}</option>`).join(""), this.fillProvinces((s = this.location) == null ? void 0 : s.province), e.querySelector('[data-field="zip"]').value = ((a = this.location) == null ? void 0 : a.zip) ?? "", e.querySelector(".vvdl-error").hidden = !0;
    }
    fillProvinces(e) {
      var a;
      const t = this.root.querySelector(".vvdl-form"), i = t.querySelector('[data-field="country"]').value, r = t.querySelector('[data-field="province"]');
      let s = ((a = this.countries.find((o) => o.name === i)) == null ? void 0 : a.provinces) ?? [];
      !s.length && i === u && (s = Object.values(x).map((o) => [o, o])), r.innerHTML = s.map(([o, l]) => `<option value="${o}"${o === e ? " selected" : ""}>${l}</option>`).join(""), t.querySelector(".vvdl-field--province").hidden = !s.length, this.root.classList.toggle("vvdl--no-province", !s.length);
    }
    submitEdit() {
      const e = this.root.querySelector(".vvdl-form"), t = e.querySelector('[data-field="country"]').value, r = e.querySelector(".vvdl-field--province").hidden ? "" : e.querySelector('[data-field="province"]').value, s = e.querySelector('[data-field="zip"]').value.trim();
      if (!s || t === u && !/^\d{5}(-\d{4})?$/.test(s)) {
        this.showError(T), p("pdp_delivery_estimate_error", "Invalid zip code", "error", h);
        return;
      }
      p("pdp_delivery_estimate", `Estimate: ${t}`, "click", h), e.querySelector(".vvdl-error").hidden = !0, this.estimate({ country: t, province: r, zip: s });
    }
    bindEvents() {
      this.root.querySelector(".vvdl-change").addEventListener("click", () => {
        p("pdp_delivery_change", "Change location", "click", h), this.openEdit();
      }), this.root.querySelector(".vvdl-change-inline").addEventListener("click", () => {
        p("pdp_delivery_change", "Change location (unavailable)", "click", h), this.openEdit();
      }), ["change", "input"].forEach((t) => this.root.addEventListener(t, (i) => i.stopPropagation()));
      const e = this.root.querySelector(".vvdl-form");
      e.querySelector('[data-field="country"]').addEventListener("change", () => this.fillProvinces()), e.querySelector(".vvdl-estimate").addEventListener("click", (t) => {
        t.preventDefault(), this.submitEdit();
      }), e.querySelector('[data-field="zip"]').addEventListener("keydown", (t) => {
        t.key === "Enter" && (t.preventDefault(), t.stopPropagation(), this.submitEdit());
      }), this.root.querySelector(".vvdl-policy").addEventListener(
        "click",
        () => p("pdp_delivery_return_policy", "Return policy", "click", h)
      );
    }
  }
  new De();
})();
//# sourceMappingURL=index.js.map
