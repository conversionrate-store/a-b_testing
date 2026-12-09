(function() {
  "use strict";
  const it = `.vvdl-hidden {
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

@media (max-width: 640px) {
  .vvdl {
    order: 2;
  }
}
@media (max-width: 640px) {
  .appstle_sub_widget .appstle_tooltip_wrapper {
    display: flex !important;
  }
  .product-form__buy-buttons {
    padding-top: 8px !important;
  }
}
`, p = (n, t, e, i = "") => {
    window.dataLayer = window.dataLayer || [], window.dataLayer.push({
      event: "event-to-ga4",
      event_name: n,
      event_desc: t,
      event_type: e,
      event_loc: i
    }), g(`Event: ${n} | ${t} | ${e} | ${i}`, "success");
  }, rt = (n) => new Promise((t) => {
    const e = document.querySelector(n);
    e && t(e);
    const i = new MutationObserver(() => {
      const o = document.querySelector(n);
      o && (t(o), i.disconnect());
    });
    i.observe(document, {
      childList: !0,
      subtree: !0
    });
  }), ot = ({ name: n, dev: t }) => {
    const e = n.toLowerCase().replace(/\s/g, "_");
    p(`${e}_started`, `Experiment ${n} started`, "other", e), console.log(
      `%c EXP: ${n} (DEV: ${t})`,
      "background: #3498eb; color: #fccf3a; font-size: 20px; font-weight: bold;"
    );
  }, st = (n, t, e, i, o = 1e3, s = 0.5) => {
    let a, r;
    if (a = new IntersectionObserver(
      function(l) {
        l[0].isIntersecting === !0 ? r = setTimeout(() => {
          p(
            t,
            l[0].target.dataset.visible || i,
            "view",
            e
          ), a.disconnect();
        }, o) : (g("Element is not fully visible", "warn"), clearTimeout(r));
      },
      { threshold: [s] }
    ), typeof n == "string") {
      const l = document.querySelector(n);
      l && a.observe(l);
    } else
      a.observe(n);
  }, g = (n, t = "info") => {
    let e;
    switch (t) {
      case "info":
        e = "color: #3498db;";
        break;
      case "warn":
        e = "color: #f39c12;";
        break;
      case "error":
        e = "color: #e74c3c;";
        break;
      case "success":
        e = "color: #2ecc71;";
        break;
    }
    console.log(`%c>>> ${n}`, `${e} font-size: 16px; font-weight: 600`);
  }, R = "vvsc_zip_guess", at = "https://ipwho.is/", lt = async (n = 4e3) => {
    try {
      const t = sessionStorage.getItem(R);
      if (t) return JSON.parse(t);
    } catch {
    }
    try {
      const t = new AbortController(), e = setTimeout(() => t.abort(), n), i = await fetch(at, { signal: t.signal });
      if (clearTimeout(e), !i.ok) return null;
      const o = await i.json();
      if (!(o != null && o.success)) return null;
      const s = String(o.country_code || ""), a = String(o.postal || "").trim();
      if (s !== "US" || !/^\d{5}$/.test(a)) return null;
      const r = { zip: a, countryCode: s };
      try {
        sessionStorage.setItem(R, JSON.stringify(r));
      } catch {
      }
      return r;
    } catch {
      return g("Vinevida slide cart: IP geolocation unavailable, skipping shipping estimate", "warn"), null;
    }
  }, x = /* @__PURE__ */ new Map(), ct = async (n, t = 4e3) => {
    var e;
    if (x.has(n)) return x.get(n) ?? null;
    try {
      const i = new AbortController(), o = setTimeout(() => i.abort(), t), s = await fetch(`https://api.zippopotam.us/us/${n}`, { signal: i.signal });
      if (clearTimeout(o), !s.ok)
        return x.set(n, null), null;
      const a = await s.json(), r = (e = a == null ? void 0 : a.places) == null ? void 0 : e[0], l = r == null ? void 0 : r["place name"], d = r == null ? void 0 : r["state abbreviation"], v = l && d ? { city: l, state: d } : null;
      return x.set(n, v), v;
    } catch {
      return null;
    }
  }, A = 1e4, dt = "/policies/refund-policy", q = 12, P = 0, vt = "America/New_York", pt = 2, ht = [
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
  ], ut = [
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
  ], C = {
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
  }, mt = { "Washington DC": "DC" }, z = (n) => mt[n] ?? Object.keys(C).find((t) => C[t] === n) ?? "", ft = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M19.4641 4.25636C19.4641 4.00263 19.3108 3.77401 19.0761 3.67757L10.2384 0.0469287C10.086 -0.0156429 9.91519 -0.0156429 9.76283 0.0469287L0.925053 3.67757C0.690371 3.77397 0.537109 4.00263 0.537109 4.25636V15.7436C0.537109 15.9974 0.690332 16.226 0.925053 16.3224L9.76283 19.9531C9.91354 20.015 10.083 20.0163 10.2376 19.953C10.2451 19.9505 9.91053 20.0878 19.0761 16.3224C19.3109 16.226 19.4641 15.9974 19.4641 15.7436V4.25636ZM10.0006 7.26316L6.74421 5.92541L13.7816 2.85546L17.2558 4.28268L10.0006 7.26316ZM1.78854 5.24248L4.59805 6.39666V9.65288C4.59805 9.99844 4.87821 10.2786 5.22376 10.2786C5.56931 10.2786 5.84948 9.99844 5.84948 9.65288V6.91076L9.37488 8.35902V18.4408L1.78854 15.3242V5.24248ZM10.0006 1.30215L12.1697 2.19325L5.13233 5.26321L2.74542 4.28264L10.0006 1.30215ZM10.6263 8.35902L18.2127 5.24248V15.3242L10.6263 18.4408V8.35902Z" fill="currentColor"/></svg>', gt = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M19.6004 10.0004C19.6004 15.2938 15.2938 19.6004 10.0004 19.6004C4.70699 19.6004 0.400391 15.2938 0.400391 10.0004C0.400391 9.66879 0.668791 9.40039 1.00039 9.40039C1.33199 9.40039 1.60039 9.66879 1.60039 10.0004C1.60039 14.6322 5.36859 18.4004 10.0004 18.4004C14.6322 18.4004 18.4004 14.6322 18.4004 10.0004C18.4004 5.36859 14.6322 1.60039 10.0004 1.60039C7.76779 1.60039 5.69519 2.46819 4.13599 4.00039H6.40039C6.73199 4.00039 7.00039 4.26879 7.00039 4.60039C7.00039 4.93199 6.73199 5.20039 6.40039 5.20039H2.80039C2.46879 5.20039 2.20039 4.93199 2.20039 4.60039V1.00039C2.20039 0.668791 2.46879 0.400391 2.80039 0.400391C3.13199 0.400391 3.40039 0.668791 3.40039 1.00039V3.04719C5.17059 1.35759 7.49659 0.400391 10.0004 0.400391C15.2938 0.400391 19.6004 4.70699 19.6004 10.0004ZM15.4004 7.60039V13.0004C15.4004 13.2506 15.2452 13.4744 15.0114 13.5624L10.2114 15.3624C10.1434 15.3876 10.0718 15.4004 10.0004 15.4004C9.92899 15.4004 9.85739 15.3876 9.78939 15.3624L4.98939 13.5624C4.75559 13.4744 4.60039 13.2506 4.60039 13.0004V7.60039C4.60039 7.35019 4.75559 7.12639 4.98939 7.03839L9.78939 5.23839C9.92539 5.18799 10.0754 5.18799 10.2112 5.23839L15.0112 7.03839C15.2452 7.12639 15.4004 7.35019 15.4004 7.60039ZM6.90899 7.60039L10.0004 8.75939L13.0918 7.60039L10.0004 6.44139L6.90899 7.60039ZM5.80039 12.5844L9.40039 13.9344V9.81639L5.80039 8.46639V12.5844ZM14.2004 12.5844V8.46639L10.6004 9.81639V13.9344L14.2004 12.5844Z" fill="currentColor"/></svg>', U = '<svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true"><path d="M1 1L5 5L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', yt = () => (
    /* html */
    `
  <div class="vvdl" data-state="view">
    <div class="vvdl-delivery">
      <div class="vvdl-head">
        <span class="vvdl-icon">${ft}</span>
        <span class="vvdl-to vvdl-view-only">Delivery to <b class="vvdl-place"></b></span>
        <span class="vvdl-to vvdl-edit-only">Delivery to:</span>
        <button type="button" class="vvdl-change vvdl-view-only">Change</button>
      </div>

      <div class="vvdl-rows vvdl-view-only">
        <p class="vvdl-row vvdl-standard"></p>
        <div class="vvdl-rate-sep" hidden></div>
        <p class="vvdl-row vvdl-expedited" hidden></p>
        <div class="vvdl-extra"></div>
        <p class="vvdl-row vvdl-failed" hidden>We couldn't load shipping rates right now. <button type="button" class="vvdl-link vvdl-retry">Try again</button> or see them at checkout.</p>
        <p class="vvdl-row vvdl-unavailable" hidden><b>Shipping not available.</b> Your order cannot be shipped to the selected address. Review your address or <button type="button" class="vvdl-link vvdl-change-inline">select a different address</button>.</p>
      </div>

      <div class="vvdl-form vvdl-edit-only">
        <label class="vvdl-field vvdl-field--select">
          <span class="vvdl-label">Country</span>
          <select data-field="country" class="vvdl-input"></select>
          <span class="vvdl-chevron">${U}</span>
        </label>
        <label class="vvdl-field vvdl-field--select vvdl-field--province">
          <span class="vvdl-label">Province</span>
          <select data-field="province" class="vvdl-input"></select>
          <span class="vvdl-chevron">${U}</span>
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
      <span class="vvdl-icon">${gt}</span>
      <p><b>30-day returns</b> on unopened items<span class="vvdl-dot"> · </span><a class="vvdl-policy" href="${dt}" target="_blank" rel="noopener">Return policy</a></p>
    </div>
  </div>
`
  ), F = () => {
    var n;
    return ((n = window.Shopify) == null ? void 0 : n.currency) ?? {};
  }, j = () => F().active || "USD", T = (n) => Math.round(n * (Number(F().rate) || 1)), S = (n) => new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: j(),
    minimumFractionDigits: n % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2
  }).format(n / 100), wt = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], bt = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], H = (n) => {
    const t = new Intl.DateTimeFormat("en-US", {
      timeZone: vt,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric"
    }).formatToParts(n), e = (i) => {
      var o;
      return Number(((o = t.find((s) => s.type === i)) == null ? void 0 : o.value) ?? 0);
    };
    return { y: e("year"), m: e("month"), d: e("day"), h: e("hour"), min: e("minute"), s: e("second") };
  }, E = ({ y: n, m: t, d: e }) => new Date(Date.UTC(n, t - 1, e)), xt = (n) => ({ y: n.getUTCFullYear(), m: n.getUTCMonth() + 1, d: n.getUTCDate() }), M = (n, t) => {
    const e = E(n);
    return e.setUTCDate(e.getUTCDate() + t), xt(e);
  }, Ct = ({ y: n, m: t, d: e }) => `${n}-${String(t).padStart(2, "0")}-${String(e).padStart(2, "0")}`, V = (n) => {
    const t = E(n).getUTCDay();
    return t !== 0 && t !== 6 && !ht.includes(Ct(n));
  }, W = (n) => {
    let t = n;
    for (; !V(t); ) t = M(t, 1);
    return t;
  }, St = (n, t) => {
    const e = H(t), i = Date.UTC(e.y, e.m - 1, e.d, e.h, e.min, e.s) - Math.floor(t.getTime() / 1e3) * 1e3;
    return Date.UTC(n.y, n.m - 1, n.d, q, P) - i;
  }, _t = (n = /* @__PURE__ */ new Date()) => {
    const t = H(n), e = { y: t.y, m: t.m, d: t.d }, i = t.h * 60 + t.min < q * 60 + P, o = V(e) && i ? e : W(M(e, 1));
    let s = o;
    for (let r = 0; r < pt; r++) s = W(M(s, 1));
    return {
      dateLabel: `${wt[E(s).getUTCDay()]}, ${bt[s.m - 1]} ${s.d}`,
      msLeft: Math.max(0, St(o, n) - n.getTime())
    };
  }, kt = (n) => {
    const t = Math.max(1, Math.ceil(n / 6e4)), e = Math.floor(t / 1440), i = Math.floor(t % 1440 / 60), o = t % 60;
    return e > 0 ? `${e} d ${i} h` : i > 0 ? `${i} h ${o} min` : `${o} min`;
  }, Lt = (n, t) => t && t !== j() ? T(n) : n, Tt = (n) => {
    const t = String(n ?? "").match(/(\d+)\s*(?:-|–|to)\s*(\d+)\s*business\s*days?/i);
    if (t) return `${t[1]}–${t[2]} business days`;
    const e = String(n ?? "").match(/(\d+)\s*business\s*days?/i);
    return e ? `${e[1]} business day${e[1] === "1" ? "" : "s"}` : "";
  }, Y = window.fetch.bind(window), Et = 8e3, Z = 15e3, h = async (n, t = {}, e) => {
    const i = new AbortController(), o = setTimeout(() => i.abort(), Et), s = () => i.abort();
    e == null || e.addEventListener("abort", s), e != null && e.aborted && i.abort();
    try {
      return await Y(n, { credentials: "same-origin", ...t, signal: i.signal });
    } finally {
      clearTimeout(o), e == null || e.removeEventListener("abort", s);
    }
  }, J = ({ country: n, province: t, zip: e }) => new URLSearchParams({
    "shipping_address[zip]": e,
    "shipping_address[country]": n,
    "shipping_address[province]": t
  }), Mt = (n) => {
    const t = n.map((e) => ({
      name: String(e.presentment_name || e.name || ""),
      priceCents: Lt(Math.round(Number(e.price) * 100), e.currency),
      days: Tt(e.description)
    })).filter((e) => e.name && Number.isFinite(e.priceCents));
    return t.filter((e) => e.priceCents > 0 || !t.some((i) => i.name === e.name && i.priceCents > 0));
  }, K = (n) => !!(n && !Array.isArray(n) && (n.zip || n.country || n.province)), $ = (n) => new Promise((t) => setTimeout(t, n)), $t = async (n, t) => {
    const e = J(n);
    let i = await h(`/cart/prepare_shipping_rates.json?${e}`, { method: "POST" }, t);
    if (i.status === 429 && (await $(1500), i = await h(`/cart/prepare_shipping_rates.json?${e}`, { method: "POST" }, t)), i.status === 422) return K(await i.json().catch(() => null)) ? { kind: "invalid_zip" } : { kind: "error" };
    if (!i.ok) return { kind: "error" };
    for (let o = 0; o < 12 && !t.aborted; o++) {
      const s = await h(`/cart/async_shipping_rates.json?${e}`, {}, t);
      if (s.status === 422) return K(await s.json().catch(() => null)) ? { kind: "invalid_zip" } : { kind: "error" };
      if (s.status === 429) {
        await $(1e3);
        continue;
      }
      if (!s.ok) return { kind: "error" };
      const a = await s.json().catch(() => null);
      if (a && Array.isArray(a.shipping_rates)) {
        const r = Mt(a.shipping_rates);
        return r.length ? { kind: "ok", rates: r } : { kind: "unavailable" };
      }
      await $(500);
    }
    return { kind: "error" };
  }, _ = (n) => {
    const t = document.cookie.match(new RegExp(`(?:^|; )${n}=([^;]*)`));
    return t ? t[1] : "";
  }, Dt = () => {
    const n = location.hostname, t = n.replace(/^www\./, "");
    return ["", `; domain=${n}`, `; domain=.${n}`, `; domain=${t}`, `; domain=.${t}`];
  }, Nt = () => {
    Dt().forEach((n) => {
      document.cookie = `cart=; path=/${n}; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    });
  }, y = (n) => {
    Nt(), document.cookie = `cart=${n}; path=/`;
  };
  let k = Promise.resolve(), G = Promise.resolve();
  const X = () => G, Ot = (n) => {
    let t = 0;
    const e = setInterval(() => {
      if (w) return clearInterval(e);
      _("cart") !== n && y(n), ++t >= 10 && clearInterval(e);
    }, 300);
  }, D = "vvdl_cart_swap", It = (n) => {
    try {
      localStorage.setItem(D, n);
    } catch {
    }
  }, B = () => {
    try {
      localStorage.removeItem(D);
    } catch {
    }
  }, Q = () => {
    try {
      const n = localStorage.getItem(D);
      if (!n) return;
      _("cart") !== n && y(n), B();
    } catch {
    }
  };
  let w = "", b = null;
  const L = () => {
    w && (y(w), b == null || b.abort());
  };
  document.addEventListener("submit", L, !0), document.addEventListener(
    "click",
    (n) => {
      var e, i;
      const t = (i = (e = n.target) == null ? void 0 : e.closest) == null ? void 0 : i.call(e, "a[href]");
      t && !t.getAttribute("href").startsWith("#") && L();
    },
    !0
  ), window.addEventListener("beforeunload", L), window.addEventListener("pagehide", L), window.addEventListener("pageshow", (n) => {
    n.persisted && Q();
  });
  const Rt = (n) => n.map((t) => {
    var e, i;
    return {
      id: t.id,
      quantity: t.quantity,
      ...t.properties && Object.keys(t.properties).length ? { properties: t.properties } : {},
      ...(i = (e = t.selling_plan_allocation) == null ? void 0 : e.selling_plan) != null && i.id ? { selling_plan: t.selling_plan_allocation.selling_plan.id } : {}
    };
  }), At = (n, t) => {
    const e = async () => {
      const o = new AbortController(), s = setTimeout(() => o.abort(), Z), a = o.signal;
      try {
        _("cart") || await h("/cart/update.js", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }, a).catch(() => null);
        const r = _("cart");
        if (!r) return { kind: "error" };
        const l = await h("/cart.js", {}, a);
        if (!l.ok) return { kind: "error" };
        const d = (await l.json()).items ?? [];
        let v = () => {
        };
        G = new Promise((m) => v = m), w = r, b = o, It(r), y(`fake-cart-cookie___${Date.now()}${Math.floor(Math.random() * 1e3)}`);
        try {
          return d.length && !(await h(
            "/cart/add.js",
            { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: Rt(d) }) },
            a
          )).ok ? { kind: "error" } : (await h(
            "/cart/add.js",
            { method: "POST", body: new FormData(t), headers: { "X-Requested-With": "XMLHttpRequest" } },
            a
          )).ok ? await $t(n, a) : { kind: "error" };
        } finally {
          y(r), w = "", b = null, B(), v(), Ot(r);
        }
      } catch {
        return { kind: "error" };
      } finally {
        clearTimeout(s);
      }
    }, i = k.then(e, e);
    return k = i.catch(() => {
    }), i;
  }, qt = (n) => {
    const t = async () => {
      const e = new AbortController(), i = setTimeout(() => e.abort(), Z);
      try {
        await h(`/cart/prepare_shipping_rates.json?${J(n)}`, { method: "POST" }, e.signal);
      } catch {
      } finally {
        clearTimeout(i);
      }
    };
    k = k.then(t, t);
  }, Pt = async (n, t) => {
    if (!t) return { kind: "error" };
    try {
      return await At(n, t);
    } catch {
      return { kind: "error" };
    }
  };
  let N = null;
  const tt = "vvdl_countries", zt = async () => {
    const n = await (await h("/cart")).text(), t = new DOMParser().parseFromString(n, "text/html");
    return Array.from(t.querySelectorAll('select[name="country"] option')).filter((e) => e.value && e.value !== "---").map((e) => {
      let i = [];
      try {
        i = JSON.parse(e.dataset.provinces || "[]");
      } catch {
      }
      return { name: e.value, provinces: i };
    });
  }, Ut = async () => {
    const n = await (await h("/services/javascripts/countries.js")).text(), t = JSON.parse(n.slice(n.indexOf("{"), n.lastIndexOf("}") + 1));
    return Object.keys(t).map((i) => ({
      name: i,
      provinces: (t[i].provinces ?? []).map((o) => [o, o])
    })).sort((i, o) => +(o.name === "United States") - +(i.name === "United States"));
  }, Ft = () => (N ?? (N = (async () => {
    try {
      const t = sessionStorage.getItem(tt);
      if (t) return JSON.parse(t);
    } catch {
    }
    let n = await zt().catch(() => []);
    if (n.length) {
      try {
        sessionStorage.setItem(tt, JSON.stringify(n));
      } catch {
      }
      return n;
    }
    return n = await Ut().catch(() => []), n.length ? n : (N = null, [{ name: "United States", provinces: [] }]);
  })()), N);
  Q();
  const O = "Please enter a valid ZIP code.";
  ot({ name: "PDP Delivery & Returns", dev: "AI" });
  const u = "PDP Delivery", et = "vvdl_location", f = "United States", nt = /\/cart\/(add|change|update|clear)(\.js)?(\?|$)/;
  class jt {
    constructor() {
      this.form = null, this.location = null, this.cart = { total_price: 0, item_count: 0 }, this.rates = null, this.status = "idle", this.requestId = 0, this.pendingCandidate = null, this.countries = [], this.init();
    }
    async init() {
      const t = await rt("form.product-form .product-form__buy-buttons");
      if (document.querySelector(".vvdl")) return;
      document.head.insertAdjacentHTML("beforeend", `<style class="vvdl-style">${it}</style>`), this.form = t.closest("form"), this.hideNativeNote(), t.insertAdjacentHTML("afterend", yt()), this.root = document.querySelector(".vvdl"), this.bindEvents(), this.watchCart(), this.avoidSubscriptionWidget(), this.watchSelectedPrice(), st(this.root, "pdp_delivery_view", u, "Delivery & returns block viewed"), setInterval(() => this.renderRates(), 3e4), this.renderRates();
      const [e] = await Promise.all([this.resolveLocation(), this.refreshCart()]);
      if (!e) {
        g("PDP Delivery: location not detected, showing the edit form", "warn"), await this.openEdit();
        return;
      }
      this.location = e, this.estimate();
    }
    // "Taxes and shipping calculated at checkout" under ATC is replaced by our block
    hideNativeNote() {
      var e;
      const t = ((e = this.form) == null ? void 0 : e.closest(".product__info, .card__section")) ?? this.form;
      t == null || t.querySelectorAll("p, span, div, small").forEach((i) => {
        i.childElementCount < 2 && /taxes\s+and\s+shipping\s+calculated\s+at\s+checkout/i.test(i.textContent ?? "") && i.classList.add("vvdl-hidden");
      });
    }
    // ─── Location ──────────────────────────────────────────────────────────────
    async resolveLocation() {
      try {
        const i = sessionStorage.getItem(et);
        if (i) return JSON.parse(i);
      } catch {
      }
      const t = await lt();
      if (!t) return null;
      const e = await ct(t.zip);
      return e ? { country: f, province: C[e.state] ?? e.state, zip: t.zip } : null;
    }
    saveLocation(t) {
      this.location = t;
      try {
        sessionStorage.setItem(et, JSON.stringify(t));
      } catch {
      }
    }
    placeLabel() {
      if (!this.location) return "";
      const { country: t, province: e, zip: i } = this.location;
      return `${t === f ? z(e) || e : e || t} ${i}`.trim();
    }
    isFreeShippingRegion() {
      return this.location ? this.location.country !== f ? !1 : ut.includes(z(this.location.province)) : !0;
    }
    // ─── Cart ──────────────────────────────────────────────────────────────────
    async refreshCart() {
      try {
        const t = await Y("/cart.js", { credentials: "same-origin" });
        t.ok && (this.cart = await t.json());
      } catch {
      }
    }
    // Order after Add to cart: current cart + the selection (the theme's "Price:" line: selected
    // size × quantity, subscription discount included). Rates are quoted for the same order.
    orderTotalCents() {
      return this.cart.total_price + this.selectionCents();
    }
    selectionCents() {
      var s, a, r;
      const e = ((r = (((a = (s = this.form) == null ? void 0 : s.querySelector(".product-form__info-item .price-list .price")) == null ? void 0 : a.textContent) ?? "").match(/\d[\d.,\s]*/)) == null ? void 0 : r[0].trim().replace(/\s/g, "")) ?? "";
      if (!e) return 0;
      const i = e.match(/[.,](\d{1,2})$/), o = (i ? e.slice(0, -i[0].length) : e).replace(/[.,]/g, "");
      return parseInt(o || "0", 10) * 100 + (i ? parseInt(i[1].padEnd(2, "0"), 10) : 0);
    }
    watchSelectedPrice() {
      var e;
      const t = (e = this.form) == null ? void 0 : e.querySelector(".product-form__info-item .product-form__info-content");
      t && new MutationObserver(() => this.renderRates()).observe(t, { childList: !0, subtree: !0, characterData: !0 });
    }
    watchCart() {
      var a;
      const t = window.fetch, e = (r) => {
        try {
          return new URL(r, location.href).origin === location.origin;
        } catch {
          return !1;
        }
      };
      window.fetch = async (r, l) => {
        const d = typeof r == "string" ? r : r instanceof Request ? r.url : String(r);
        e(d) && await X();
        const v = await t(r, l);
        return v.ok && nt.test(d) && this.scheduleReestimate(!0), v;
      };
      const i = XMLHttpRequest.prototype.open, o = this;
      XMLHttpRequest.prototype.open = function(r, l, ...d) {
        return nt.test(String(l)) && this.addEventListener("load", () => o.scheduleReestimate(!0)), this.__vvdlSameOrigin = e(String(l)), i.call(this, r, l, ...d);
      };
      const s = XMLHttpRequest.prototype.send;
      XMLHttpRequest.prototype.send = function(r) {
        if (!this.__vvdlSameOrigin) return s.call(this, r);
        X().then(() => s.call(this, r));
      }, ["cart:rerendered", "cart:refresh", "product:added"].forEach(
        (r) => document.addEventListener(r, () => this.scheduleReestimate(!0))
      ), (a = this.form) == null || a.addEventListener("change", (r) => {
        const l = r.target;
        l.closest(".vvdl") || l.name && this.scheduleReestimate(!1);
      });
    }
    scheduleReestimate(t) {
      clearTimeout(this.reestimateTimer), this.reestimateTimer = setTimeout(async () => {
        t && await this.refreshCart(), this.renderRates(), this.pendingCandidate ? this.estimate(this.pendingCandidate) : this.location && this.estimate();
      }, 400);
    }
    // ─── Estimate ──────────────────────────────────────────────────────────────
    // `candidate` = address typed in the edit form: the form stays open (button shows loading)
    // until the estimator answers, so an invalid ZIP never flashes the view state
    async estimate(t) {
      const e = t ?? this.location;
      if (!e) return;
      const i = ++this.requestId, o = this.root.querySelector(".vvdl-estimate");
      t ? (o.disabled = !0, this.root.classList.add("vvdl--estimating")) : (this.status = "loading", this.renderRates()), this.pendingCandidate = t ?? null;
      const s = await Pt(e, this.form);
      if (i === this.requestId) {
        if (this.pendingCandidate = null, t && (o.disabled = !1, this.root.classList.remove("vvdl--estimating")), t && s.kind === "invalid_zip") {
          p("pdp_delivery_estimate_error", "Invalid zip code (estimator)", "error", u), this.showError(O);
          return;
        }
        if (t && (this.saveLocation(t), this.root.dataset.state = "view"), s.kind === "invalid_zip") {
          this.status = "idle", this.rates = null, p("pdp_delivery_estimate_error", "Invalid zip code (estimator)", "error", u), await this.openEdit(), this.showError(O);
          return;
        }
        s.kind === "ok" && this.cart.item_count > 0 && qt(e), this.rates = s.kind === "ok" ? s.rates : null, this.status = s.kind === "ok" ? "ready" : s.kind, s.kind === "unavailable" && p("pdp_delivery_unavailable", `Unavailable: ${this.location.country}`, "error", u), s.kind === "error" && g(`PDP Delivery: estimator failed for ${this.placeLabel()}, hiding rates and dates`, "warn"), this.renderRates();
      }
    }
    // ─── Render ────────────────────────────────────────────────────────────────
    renderRates() {
      var I;
      if (!this.root) return;
      const t = (c) => this.root.querySelector(c);
      t(".vvdl-place").textContent = this.placeLabel();
      const e = this.status === "unavailable", i = this.status === "ready" ? this.rates ?? [] : [], o = i.find((c) => /standard/i.test(c.name)), s = i.find((c) => /expedit/i.test(c.name)), a = i.filter((c) => c !== o && c !== s), r = this.isFreeShippingRegion(), l = r && this.orderTotalCents() >= T(A), d = t(".vvdl-standard");
      if (l)
        d.innerHTML = `<b>Standard</b>: <b class="vvdl-accent">free on this order</b>${o != null && o.days ? `, ${o.days}` : ""}`;
      else {
        const c = ["<b>Standard</b>"];
        o && c.push(o.priceCents > 0 ? S(o.priceCents) : "Free"), o != null && o.days && c.push(o.days), r && c.push(`free on orders <b class="vvdl-accent">over ${S(T(A))}</b>`), d.innerHTML = `${c[0]}${c.length > 1 ? ": " + c.slice(1).join(", ") : ""}`;
      }
      const v = this.status === "error";
      d.hidden = e || v && !l || !r && !o, t(".vvdl-failed").hidden = !v;
      const m = t(".vvdl-expedited");
      if (s) {
        let c = `<b>Expedited</b>: ${S(s.priceCents)}`;
        if (((I = this.location) == null ? void 0 : I.country) === f) {
          const { dateLabel: Ht, msLeft: Vt } = _t();
          c += `, get it by <b>${Ht}</b> <span class="vvdl-countdown">if you order within <b class="vvdl-timer">${kt(Vt)}</b></span>`;
        }
        m.innerHTML = c;
      }
      m.hidden = !s, t(".vvdl-rate-sep").hidden = !s || d.hidden, t(".vvdl-extra").innerHTML = a.map((c) => `<p class="vvdl-row"><b>${c.name}</b>: ${c.priceCents > 0 ? S(c.priceCents) : "Free"}${c.days ? `, ${c.days}` : ""}</p>`).join(""), t(".vvdl-unavailable").hidden = !e, this.root.classList.toggle("vvdl--loading", this.status === "loading");
    }
    // Desktop: the Appstle subscription widget is absolutely positioned on the right of the
    // product form and grows (terms text) when "Subscribe" is picked. Start our block below it.
    avoidSubscriptionWidget() {
      const t = () => {
        var m;
        const a = (m = this.form) == null ? void 0 : m.querySelector(".appstle-widget-container");
        if (this.root.style.marginTop = "", !a || innerWidth <= 768 || getComputedStyle(a).position !== "absolute") return;
        const r = a.getBoundingClientRect(), l = this.root.getBoundingClientRect(), d = r.left < l.right && r.right > l.left, v = r.bottom + 16 - l.top;
        r.height && d && v > 0 && (this.root.style.marginTop = `${parseFloat(getComputedStyle(this.root).marginTop) + v}px`);
      };
      let e = 0;
      const i = () => {
        cancelAnimationFrame(e), e = requestAnimationFrame(t);
      }, o = new ResizeObserver(i), s = () => {
        var r;
        const a = (r = this.form) == null ? void 0 : r.querySelector(".appstle-widget-container");
        a && o.observe(a);
      };
      s(), this.form && (o.observe(this.form), new MutationObserver(() => {
        s(), i();
      }).observe(this.form, { childList: !0, subtree: !0 })), addEventListener("resize", i), i();
    }
    showError(t) {
      const e = this.root.querySelector(".vvdl-error");
      e.textContent = t, e.hidden = !1;
    }
    // ─── Edit state ────────────────────────────────────────────────────────────
    async openEdit() {
      var o, s, a;
      this.root.dataset.state = "edit", this.countries.length || (this.countries = await Ft());
      const t = this.root.querySelector(".vvdl-form"), e = t.querySelector('[data-field="country"]'), i = ((o = this.location) == null ? void 0 : o.country) ?? f;
      e.innerHTML = this.countries.map((r) => `<option value="${r.name}"${r.name === i ? " selected" : ""}>${r.name}</option>`).join(""), this.fillProvinces((s = this.location) == null ? void 0 : s.province), t.querySelector('[data-field="zip"]').value = ((a = this.location) == null ? void 0 : a.zip) ?? "", t.querySelector(".vvdl-error").hidden = !0;
    }
    fillProvinces(t) {
      var a;
      const e = this.root.querySelector(".vvdl-form"), i = e.querySelector('[data-field="country"]').value, o = e.querySelector('[data-field="province"]');
      let s = ((a = this.countries.find((r) => r.name === i)) == null ? void 0 : a.provinces) ?? [];
      !s.length && i === f && (s = Object.values(C).map((r) => [r, r])), o.innerHTML = s.map(([r, l]) => `<option value="${r}"${r === t ? " selected" : ""}>${l}</option>`).join(""), e.querySelector(".vvdl-field--province").hidden = !s.length, this.root.classList.toggle("vvdl--no-province", !s.length);
    }
    submitEdit() {
      const t = this.root.querySelector(".vvdl-form"), e = t.querySelector('[data-field="country"]').value, o = t.querySelector(".vvdl-field--province").hidden ? "" : t.querySelector('[data-field="province"]').value, s = t.querySelector('[data-field="zip"]').value.trim();
      if (!s || e === f && !/^\d{5}(-\d{4})?$/.test(s)) {
        this.showError(O), p("pdp_delivery_estimate_error", "Invalid zip code", "error", u);
        return;
      }
      p("pdp_delivery_estimate", `Estimate: ${e}`, "click", u), t.querySelector(".vvdl-error").hidden = !0, this.estimate({ country: e, province: o, zip: s });
    }
    bindEvents() {
      this.root.querySelector(".vvdl-change").addEventListener("click", () => {
        p("pdp_delivery_change", "Change location", "click", u), this.openEdit();
      }), this.root.querySelector(".vvdl-retry").addEventListener("click", () => {
        p("pdp_delivery_retry", "Retry estimate", "click", u), this.estimate();
      }), this.root.querySelector(".vvdl-change-inline").addEventListener("click", () => {
        p("pdp_delivery_change", "Change location (unavailable)", "click", u), this.openEdit();
      }), ["change", "input"].forEach((e) => this.root.addEventListener(e, (i) => i.stopPropagation()));
      const t = this.root.querySelector(".vvdl-form");
      t.querySelector('[data-field="country"]').addEventListener("change", () => this.fillProvinces()), t.querySelector(".vvdl-estimate").addEventListener("click", (e) => {
        e.preventDefault(), this.submitEdit();
      }), t.querySelector('[data-field="zip"]').addEventListener("keydown", (e) => {
        e.key === "Enter" && (e.preventDefault(), e.stopPropagation(), this.submitEdit());
      }), this.root.querySelector(".vvdl-policy").addEventListener(
        "click",
        () => p("pdp_delivery_return_policy", "Return policy", "click", u)
      );
    }
  }
  new jt();
})();
//# sourceMappingURL=index.js.map
