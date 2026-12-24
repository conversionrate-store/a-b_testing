(function() {
  "use strict";
  const c = (n, e, t, i = "") => {
    window.dataLayer = window.dataLayer || [], window.dataLayer.push({
      event: "event-to-ga4",
      event_name: n,
      event_desc: e,
      event_type: t,
      event_loc: i
    }), b(`Event: ${n} | ${e} | ${t} | ${i}`, "success");
  }, m = (n) => new Promise((e) => {
    const t = document.querySelector(n);
    t && e(t);
    const i = new MutationObserver(() => {
      const a = document.querySelector(n);
      a && (e(a), i.disconnect());
    });
    i.observe(document, {
      childList: !0,
      subtree: !0
    });
  }), H = ({ name: n, dev: e }) => {
    const t = n.toLowerCase().replace(/\s/g, "_");
    c(`${t}_started`, `Experiment ${n} started`, "other", t), console.log(
      `%c EXP: ${n} (DEV: ${e})`,
      "background: #3498eb; color: #fccf3a; font-size: 20px; font-weight: bold;"
    );
  }, R = (n) => {
    let e = setInterval(function() {
      typeof window.clarity == "function" && (clearInterval(e), window.clarity("set", n, "variant_1"));
    }, 1e3);
  }, b = (n, e = "info") => {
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
  }, L = "/resolution-day-promotion", B = "2027-01-07T23:59:59-05:00", x = "rd_end", j = (n = window.location.pathname) => n.replace(/\/$/, "") === L, T = (n = window.location.pathname) => /^\/yogi\/(login|register|password)(\/|$)/.test(n), I = () => {
    try {
      const n = new URLSearchParams(window.location.search).get(x);
      return n === "reset" ? sessionStorage.removeItem(x) : n && !Number.isNaN(Date.parse(n)) && sessionStorage.setItem(x, n), sessionStorage.getItem(x);
    } catch {
      return null;
    }
  }, v = () => {
    const n = Date.parse(I() || B);
    return Number.isNaN(n) ? null : n;
  }, E = () => {
    const n = v();
    return n !== null && Date.now() >= n;
  }, Y = (n) => new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(n), V = (n, e, t) => {
    const i = () => {
      const o = n - Date.now();
      if (o <= 0) {
        clearInterval(a), t();
        return;
      }
      const s = Math.ceil(o / 6e4);
      e([Math.floor(s / 1440), Math.floor(s % 1440 / 60), s % 60]);
    }, a = window.setInterval(i, 1e3);
    i();
  }, z = `.rdb:focus:not(:focus-visible) {
  outline: none;
}

.rdb {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  min-height: 48px;
  padding: 8px 16px;
  box-sizing: border-box;
  background: #003a67;
  color: #fff !important;
  font: 700 16px/24px "DM Sans", sans-serif;
  letter-spacing: 1.5px;
  text-align: center;
  text-decoration: none !important;
}
.rdb span {
  box-sizing: border-box;
}
.rdb img {
  max-width: none;
}
.rdb__tag {
  position: relative;
  flex: none;
  width: 233px;
  height: 32px;
  padding: 4px 0 0 33.5px;
  text-align: left;
  white-space: nowrap;
  color: #2b3635;
}
.rdb__tag > span {
  position: relative;
}
.rdb__shape {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
.rdb__shape--m {
  display: none;
}
.rdb__hole {
  position: absolute;
  top: 12px;
  left: 16.5px;
  width: 8px;
  height: 8px;
}
.rdb [data-rd-price] {
  visibility: hidden;
}
.rdb.rd_priced [data-rd-price] {
  visibility: visible;
}
@media (max-width: 768px) {
  .rdb {
    flex-wrap: wrap;
    gap: 6px 10px;
    font-size: 12px;
    line-height: 16px;
    letter-spacing: 1px;
  }
  .rdb__text--save {
    flex-basis: 100%;
  }
  .rdb__tag {
    width: 177px;
    height: 28px;
    padding: 6px 0 0 26px;
  }
  .rdb__shape--d {
    display: none;
  }
  .rdb__shape--m {
    display: block;
  }
  .rdb__hole {
    top: 11px;
    left: 13px;
    width: 6px;
    height: 6px;
  }
}
@media (max-width: 400px) {
  .rdb {
    gap: 6px;
    padding: 8px;
    letter-spacing: 0.5px;
  }
}
`, N = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='231'%20height='32'%20viewBox='0%200%20231%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20id='Tag%20shape'%20d='M12%200H227C229.2%200%20231%201.8%20231%204V28C231%2030.2%20229.2%2032%20227%2032H12L0%2016L12%200Z'%20fill='%23FAA900'/%3e%3c/svg%3e", q = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='177'%20height='28'%20viewBox='0%200%20177%2028'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20id='Tag%20shape'%20d='M11%200H173C175.2%200%20177%201.8%20177%204V24C177%2026.2%20175.2%2028%20173%2028H11L0%2014L11%200Z'%20fill='%23FAA900'/%3e%3c/svg%3e", O = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='8'%20height='8'%20viewBox='0%200%208%208'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20id='Hole'%20cx='4'%20cy='4'%20r='4'%20fill='%232B3635'/%3e%3c/svg%3e", $ = {
    USD: { symbol: "$", yearly: 108.99 },
    CAD: { symbol: "CA$", yearly: 152.5 },
    EUR: { symbol: "€", yearly: 105.1 },
    AUD: { symbol: "A$", yearly: 156.27 },
    GBP: { symbol: "£", yearly: 81.18 },
    NZD: { symbol: "NZ$", yearly: 193.97 }
  }, P = 25, u = (n = "USD") => {
    const e = $[n.toUpperCase()] ? n.toUpperCase() : "USD", { symbol: t, yearly: i } = $[e], a = Math.round(i * 100), o = Math.round(a * (100 - P) / 100), s = (p) => `${t}${(p / 100).toFixed(2)}`;
    return {
      currency: e,
      old: s(a),
      now: s(o),
      month: s(Math.round(o / 12)),
      day: s(Math.round(o / 365)),
      save: `${t}${Math.round((a - o) / 100)}`
    };
  }, d = (n) => `<span data-rd-price="${n}">${u()[n]}</span>`, U = (n, e) => {
    const t = u(e);
    return n.querySelectorAll("[data-rd-price]").forEach((i) => {
      i.textContent = t[i.dataset.rdPrice];
    }), n.classList.toggle("rd_long", t.now.length > 6), n.classList.add("rd_priced"), t;
  }, F = (n, e) => {
    const t = (s) => {
      clearTimeout(a);
      const p = U(n, s);
      e == null || e(p);
    }, i = () => {
      var p, g, D;
      const s = ((g = (p = window.drupalSettings) == null ? void 0 : p.dywm_commerce_currencies) == null ? void 0 : g.cookie_name) || "commerce_currencies_currency_code";
      return (D = document.cookie.match(new RegExp(`(?:^|; )${s}=([^;]+)`))) == null ? void 0 : D[1];
    }, a = window.setTimeout(() => t(i()), 3e3);
    document.addEventListener("dywm:currency-ready", (s) => {
      var g;
      const p = (g = s.detail) == null ? void 0 : g.currency;
      p && t(p);
    });
    const o = i();
    o && t(o);
  }, Z = "resolution_day", W = () => `
  <a class="rdb" href="${L}">
    <span class="rdb__text">RESOLUTION DAY OFFER</span>
    <span class="rdb__tag">
      <img class="rdb__shape rdb__shape--d" src="${N}" alt="" /><img class="rdb__shape rdb__shape--m" src="${q}" alt="" />
      <img class="rdb__hole" src="${O}" alt="" />
      <span>ANNUAL PLAN −25%</span>
    </span>
    <span class="rdb__text rdb__text--save">SAVE ${d("save")} ON YOUR FIRST YEAR</span>
  </a>`;
  class G {
    constructor() {
      this.init();
    }
    async init() {
      const e = await m("header.o-page__header");
      if (document.querySelector(".rdb")) return;
      document.head.insertAdjacentHTML("beforeend", `<style class="rdb_style">${z}</style>`), e.insertAdjacentHTML("beforebegin", W());
      const t = e.previousElementSibling;
      F(t), t.addEventListener("click", () => c(Z, "Banner", "click", window.location.pathname));
      const i = v();
      i && V(i, () => {
      }, () => t.remove()), c(Z, "Banner view", "view", window.location.pathname), b("Banner rendered");
    }
  }
  const K = `.rd_root {
  font-family: "DM Sans", sans-serif;
  font-variation-settings: "opsz" 14;
  color: #2b3635;
  background: #fff;
  overflow-x: clip;
}
.rd_root *,
.rd_root *::before,
.rd_root *::after {
  box-sizing: border-box;
}
.rd_root :where(h1, h2, h3, p, ul, ol, li) {
  margin: 0;
  padding: 0;
}
.rd_root :where(p) {
  max-width: none;
}
.rd_root :where(ul, ol) {
  list-style: none;
}
.rd_root :where(i) {
  font-style: normal;
}
.rd_root :where(img) {
  display: block;
  max-width: none;
}
.rd_root :where(a) {
  color: inherit;
  text-decoration: none;
}
.rd_root .rd_btn[class] {
  min-width: 0;
  max-width: none;
  margin: var(--rd-btn-m, 0);
  border: 0 !important;
  border-radius: 100px !important;
  background: #007170 !important;
  box-shadow: none;
  color: #fff !important;
  font: 700 18px/32px "DM Sans", sans-serif !important;
  letter-spacing: normal;
  text-transform: none;
}
.rd_root .rd_btn[class]:hover {
  background: #005f5e !important;
}
.rd_root details.rd_qa {
  margin: 0;
  padding: 0 0 20px !important;
  border: 0 !important;
  border-bottom: 1px solid #d6d6d6 !important;
  border-radius: 0 !important;
  background: none !important;
  box-shadow: none;
}
.rd_root details.rd_qa summary {
  margin: 0;
  padding: 0 !important;
  background: none !important;
}
.rd_root :focus:not(:focus-visible) {
  outline: none;
}
.rd_root [data-rd-price] {
  visibility: hidden;
}
.rd_root.rd_priced [data-rd-price] {
  visibility: visible;
}

@media (max-width: 768px) {
  .rd_d {
    display: none !important;
  }
}

@media (min-width: 769px) {
  .rd_m {
    display: none !important;
  }
}

.rd_wrap {
  max-width: 1440px;
  margin: 0 auto;
  padding-right: 80px;
  padding-left: 80px;
}
@media (max-width: 1240px) {
  .rd_wrap {
    padding-right: 32px;
    padding-left: 32px;
  }
}
@media (max-width: 768px) {
  .rd_wrap {
    padding-right: 20px;
    padding-left: 20px;
  }
}

.rd_eyebrow {
  font: 700 14px/20px "DM Sans", sans-serif;
  letter-spacing: 0.1em;
  color: #007170;
}
.rd_eyebrow--gold {
  color: #faa900;
}

.rd_h2 {
  font: 700 36px/44px "DM Sans", sans-serif;
  color: #2b3635;
}
@media (max-width: 768px) {
  .rd_h2 {
    font-size: 28px;
    line-height: 38px;
  }
}

.rd_lead {
  font: 400 18px/26px "DM Sans", sans-serif;
  color: #5b6362;
}
.rd_lead a {
  text-decoration: underline;
}
@media (max-width: 768px) {
  .rd_lead {
    font-size: 16px;
  }
}

.rd_btn {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 242px;
  height: 60px;
  padding: 0 20px;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.2s;
}
@media (max-width: 768px) {
  .rd_btn {
    width: 100%;
  }
}

.rd_stars {
  display: flex;
  gap: 4px;
}
.rd_stars img {
  width: 20px;
  height: 20px;
}

.rd_sp {
  position: absolute;
  pointer-events: none;
}

.rd_timer {
  display: flex;
  align-items: center;
  gap: 16px;
}
.rd_timer__label {
  font: 700 14px/24px "DM Sans", sans-serif;
  white-space: nowrap;
}
.rd_timer__row {
  display: flex;
  gap: 10px;
}
.rd_timer__u {
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 4px 10px 4px 4px;
  border-radius: 8px;
  background: #fff;
}
.rd_timer__u b {
  position: relative;
  width: 28px;
  height: 38px;
  padding-top: 4px;
  border-radius: 5px;
  background: #dfebef;
  font: 700 24px/30px Manrope, "DM Sans", sans-serif;
  text-align: center;
}
.rd_timer__u b::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 0;
  left: 0;
  height: 1px;
  background: rgba(14, 34, 51, 0.12);
}
.rd_timer__u i {
  margin-left: 5px;
  font: 400 16px/24px "DM Sans", sans-serif;
  color: #5b6362;
}
.rd_timer--dark {
  color: #fff;
}
.rd_timer--dark .rd_timer__u {
  background: #1c2f3f;
}
.rd_timer--dark .rd_timer__u b {
  background: #334453;
}
.rd_timer--dark .rd_timer__u b::after {
  background: #293b4a;
}
.rd_timer--dark .rd_timer__u i {
  color: #fff;
  opacity: 0.7;
}
@media (max-width: 768px) {
  .rd_timer {
    flex-direction: column;
    gap: 8px;
  }
  .rd_timer__row {
    gap: 8px;
  }
  .rd_timer__u {
    gap: 2px;
    padding: 3px 8px 3px 3px;
    border-radius: 7px;
  }
  .rd_timer__u b {
    width: 22px;
    height: 30px;
    padding-top: 0;
    border-radius: 4px;
    font-size: 18px;
  }
  .rd_timer__u i {
    margin-left: 4px;
    font-size: 14px;
  }
}

.rd_hero {
  position: relative;
  background: radial-gradient(800px 290px at calc(50% - 800px) 319px, rgba(0, 113, 112, 0.55), rgba(0, 113, 112, 0)) #0e2233;
  color: #fff;
  overflow: hidden;
}
.rd_hero__fw1, .rd_hero__fw2 {
  position: absolute;
  pointer-events: none;
}
.rd_hero__fw1 {
  top: 420px;
  left: calc(50% + 460px);
}
.rd_hero__fw2 {
  top: -60px;
  left: calc(50% - 160px);
}
.rd_hero .rd_wrap {
  position: relative;
}
.rd_hero__row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 80px;
  padding: 16px 0 40px;
}
.rd_hero__main {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 16px;
  width: 560px;
}
.rd_hero__main .rd_eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
}
.rd_hero__main .rd_eyebrow img {
  width: 18px;
  height: 18px;
}
.rd_hero__title {
  font: 700 42px/52px Manrope, "DM Sans", sans-serif;
  color: #fff;
}
.rd_hero__sub {
  font: 400 18px/26px "DM Sans", sans-serif;
  color: #e3eceb;
}
.rd_hero__pic {
  position: relative;
  flex: 0 1 640px;
  min-width: 0;
  height: 540px;
}
.rd_hero__confetti {
  position: absolute;
  top: 40px;
  left: 0;
}
.rd_hero__photo {
  position: absolute;
  top: 10px;
  right: 0;
  width: calc(100% - 40px);
  height: 530px;
  border-radius: 24px;
  object-fit: cover;
}
@media (max-width: 1240px) {
  .rd_hero__row {
    gap: 48px;
  }
  .rd_hero__main {
    flex: 1 1 520px;
    width: auto;
  }
  .rd_hero__pic {
    flex: 1 1 360px;
  }
  .rd_hero__confetti {
    display: none;
  }
  .rd_hero__photo {
    width: 100%;
  }
}
@media (max-width: 1000px) {
  .rd_hero__row {
    flex-direction: column;
    gap: 24px;
  }
  .rd_hero__main, .rd_hero__pic {
    flex: none;
    width: 100%;
  }
}
@media (max-width: 768px) {
  .rd_hero {
    background: radial-gradient(208px 515px at -208px 566px, rgba(0, 113, 112, 0.55), rgba(0, 113, 112, 0)) #0e2233;
  }
  .rd_hero__fw1, .rd_hero__fw2 {
    display: none;
  }
  .rd_hero__row {
    padding: 0 0 42px;
  }
  .rd_hero__main .rd_eyebrow img {
    display: none;
  }
  .rd_hero__title {
    font-size: 32px;
    line-height: 42px;
  }
  .rd_hero__sub {
    font-size: 16px;
  }
  .rd_hero__pic {
    height: auto;
  }
  .rd_hero__photo {
    position: static;
    height: auto;
    aspect-ratio: 335/296;
  }
}

.rd_header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
}
.rd_header__login {
  padding: 6px 20px;
  border: 2px solid rgba(255, 255, 255, 0.6);
  border-radius: 100px;
  font: 500 14px/24px "DM Sans", sans-serif;
  color: #fff !important;
}
.rd_header__login:hover {
  border-color: #fff;
}
@media (max-width: 768px) {
  .rd_header {
    padding: 16px 0 24px;
  }
}

.rd_card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 20px;
  border-radius: 12px;
  background: #fff;
  color: #2b3635;
}
.rd_card__band {
  padding: 10px 24px;
  border-radius: 12px 12px 0 0;
  background: #c8dee8;
}
.rd_card__band .rd_timer {
  justify-content: space-between;
}
.rd_card__body {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  align-self: center;
  width: 100%;
  max-width: 560px;
  padding: 0 24px;
}
.rd_card__body:first-child {
  padding-top: 16px;
}
.rd_card__note {
  display: flex;
  align-items: center;
  gap: 12px;
  font: 400 14px/24px "DM Sans", sans-serif;
  color: #757575;
}
.rd_card__note b {
  font-weight: 700;
  color: #2b3635;
}
.rd_card__note i {
  width: 1px;
  height: 16px;
  background: #d6d6d6;
}
.rd_card .rd_btn {
  --rd-btn-m: 0 24px;
  width: auto;
}
.rd_card__how {
  align-self: center;
  margin-top: -6px;
  font: 700 14px/24px "DM Sans", sans-serif;
  color: #007170 !important;
  text-decoration: underline !important;
}
@media (max-width: 768px) {
  .rd_card__band {
    padding: 12px 16px;
  }
  .rd_card__body {
    max-width: 390px;
    padding: 0 16px;
  }
  .rd_card .rd_btn {
    --rd-btn-m: 0 16px;
  }
}

.rd_price {
  display: flex;
  align-items: center;
  gap: 12px;
}
.rd_price s {
  font: 700 16px/28px Manrope, "DM Sans", sans-serif;
  color: #757575;
  text-decoration-thickness: 2px;
}
.rd_price strong {
  font: 800 48px/56px Manrope, "DM Sans", sans-serif;
}
.rd_price b {
  font: 700 16px/28px "DM Sans", sans-serif;
  color: #007170;
}
@media (min-width: 769px) {
  .rd_price {
    margin-right: 16px;
  }
}
@media (min-width: 1001px) and (max-width: 1160px) {
  .rd_price {
    margin-right: 64px;
  }
}
.rd_long .rd_price {
  margin-right: 110px;
}
.rd_long .rd_price s,
.rd_long .rd_price b {
  font-size: 14px;
}
.rd_long .rd_price strong {
  font-size: 36px;
}
@media (max-width: 768px) {
  .rd_price {
    display: grid;
    grid-template-columns: auto auto;
    gap: 0 12px;
    align-self: flex-start;
  }
  .rd_price s,
  .rd_price b {
    grid-column: 1;
    font-size: 14px;
    line-height: 24px;
  }
  .rd_price strong {
    grid-row: 1/3;
    grid-column: 2;
    align-self: center;
    font-size: 40px;
    line-height: 48px;
  }
  .rd_long .rd_price {
    margin-right: 0;
    gap: 0 8px;
  }
  .rd_long .rd_price s,
  .rd_long .rd_price b {
    font-size: 13px;
  }
  .rd_long .rd_price strong {
    font-size: 23px;
  }
}

.rd_disc {
  position: absolute;
  top: 0;
  right: 24px;
  width: 95.83px;
  height: 56px;
  transform: rotate(8deg);
}
.rd_disc__shape {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.rd_disc__hole {
  position: absolute;
  top: 23px;
  left: 13px;
}
.rd_disc > span {
  position: absolute;
  top: 8px;
  right: 6px;
  left: 26px;
  text-align: center;
  white-space: nowrap;
}
.rd_disc b,
.rd_disc i {
  display: block;
}
.rd_disc b {
  font: 800 20px/24px Manrope, "DM Sans", sans-serif;
}
.rd_disc i {
  font: 700 12px/16px "DM Sans", sans-serif;
}
.rd_card__body:first-child .rd_disc {
  top: 16px;
}
.rd_long .rd_disc i {
  font-size: 10px;
}
@media (max-width: 768px) {
  .rd_disc {
    right: 14px;
    width: 84.84px;
    height: 46px;
  }
  .rd_disc__hole {
    top: 19px;
    left: 10px;
    width: 8px;
    height: 8px;
  }
  .rd_disc > span {
    top: 4px;
    right: 4px;
    left: 21px;
  }
  .rd_disc b {
    font-size: 18px;
    line-height: 22px;
  }
}

.rd_trust {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 24px;
}
.rd_trust li {
  display: flex;
  align-items: center;
  gap: 6px;
  font: 500 14px/24px "DM Sans", sans-serif;
  color: #38495c;
}
@media (max-width: 768px) {
  .rd_trust {
    flex-direction: column;
    align-items: center;
  }
}

.rd_mini {
  position: absolute;
  top: 384px;
  left: -20px;
  display: flex;
  gap: 14px;
  width: 400px;
  max-width: 100%;
  padding: 16px 18px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
  font: 400 14px/20px "DM Sans", sans-serif;
  color: #2b3635;
}
.rd_mini__ava {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #c8dee8;
  font: 700 14px/20px "DM Sans", sans-serif;
  color: #007170;
}
.rd_mini__rate {
  margin-bottom: 4px !important;
  font: 700 16px/24px "DM Sans", sans-serif;
}
.rd_mini__rate span {
  margin-right: 8px;
  font-size: 20px;
  color: #f5a800;
}
.rd_mini__by {
  margin-top: 4px !important;
  color: #5b6362;
}
@media (max-width: 1240px) {
  .rd_mini {
    left: 16px;
    max-width: calc(100% - 32px);
  }
}
@media (max-width: 768px) {
  .rd_mini {
    position: relative;
    top: auto;
    left: auto;
    width: 100%;
    max-width: none;
    margin-top: -40px;
    padding: 12px 18px 12px 16px;
  }
  .rd_mini__ava {
    display: none;
  }
}

.rd_benefits {
  display: flex;
  flex-direction: column;
  padding-top: 56px;
  padding-bottom: 56px;
}
.rd_benefits .rd_h2 {
  margin: 12px 0 16px;
}
.rd_benefits__row {
  position: relative;
  margin: 24px 0;
  padding: 45px 0 45px 37.5%;
  min-height: 400px;
}
.rd_benefits__pic {
  position: absolute;
  top: 0;
  left: 0;
  width: 560px;
  max-width: 43.75%;
  height: 100%;
  border-radius: 24px;
  overflow: hidden;
}
.rd_benefits__pic img {
  width: 139.3%;
  height: 140.3%;
  margin: -14.3% 0 0 -10.7%;
  object-fit: cover;
}
.rd_benefits__grid {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px 24px;
}
.rd_benefits__grid li {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border: 1px solid #e3e8e7;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
}
.rd_benefits__grid span {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #e6f1f0;
}
.rd_benefits__grid b {
  font: 700 18px/26px "DM Sans", sans-serif;
  color: #26302f;
}
.rd_benefits__grid p {
  font: 400 14px/20px "DM Sans", sans-serif;
  color: #5e6766;
}
@media (max-width: 768px) {
  .rd_benefits {
    padding-top: 42px;
    padding-bottom: 42px;
  }
  .rd_benefits__row {
    min-height: 0;
    padding: 0;
  }
  .rd_benefits__pic {
    position: static;
    width: 100%;
    max-width: none;
    height: auto;
    aspect-ratio: 335/260;
  }
  .rd_benefits__pic img {
    width: 125.4%;
    height: 116.2%;
    margin: -6.3% 0 0 -9%;
  }
  .rd_benefits__grid {
    grid-template-columns: 1fr;
    gap: 20px;
    margin-top: 24px !important;
  }
  .rd_benefits__grid li {
    padding: 0;
    border: 0;
    box-shadow: none;
  }
}

.rd_day {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding: 20px 32px;
  border-radius: 20px;
  background: #dfebef;
}
.rd_day__price {
  display: flex;
  align-items: center;
  gap: 16px;
}
.rd_day__price b {
  font: 700 36px/44px "DM Sans", sans-serif;
  color: #007170;
}
.rd_day__price span:not([data-rd-price]) {
  max-width: 310px;
  font: 400 18px/26px "DM Sans", sans-serif;
}
.rd_day__cta {
  display: flex;
  align-items: center;
  gap: 24px;
}
.rd_day__cta .rd_timer {
  padding-left: 24px;
  border-left: 1px solid #fff;
}
@media (max-width: 1160px) {
  .rd_day {
    flex-direction: column;
    gap: 20px;
  }
  .rd_day__cta .rd_timer {
    padding-left: 0;
    border-left: 0;
  }
}
@media (max-width: 768px) {
  .rd_day {
    padding: 24px 20px 20px;
    border: 1px solid #a8ccdc;
  }
  .rd_day__price {
    flex-direction: column;
    gap: 8px;
    text-align: center;
  }
  .rd_day__price span:not([data-rd-price]) {
    max-width: 220px;
    font-size: 16px;
  }
  .rd_day__cta {
    flex-direction: column;
    gap: 16px;
    width: 100%;
  }
  .rd_day__cta .rd_timer {
    width: 100%;
    padding-top: 16px;
    border-top: 1px solid #a8ccdc;
  }
}

.rd_sticks {
  padding: 60px 0;
  background: #dfebef;
}
.rd_sticks__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 72px;
}
.rd_sticks__copy {
  flex: 1 1 512px;
  min-width: 0;
}
.rd_sticks__copy .rd_h2 {
  margin: 12px 0 16px;
}
@media (max-width: 1300px) {
  .rd_sticks__row {
    flex-direction: column;
    gap: 32px;
  }
  .rd_sticks__copy {
    flex: none;
    width: 100%;
  }
}
@media (max-width: 768px) {
  .rd_sticks {
    padding: 42px 0 0;
  }
}

.rd_steps {
  margin: 24px 0 !important;
}
.rd_steps li {
  position: relative;
  display: flex;
  gap: 16px;
  padding-bottom: 20px !important;
}
.rd_steps li:last-child {
  padding-bottom: 0 !important;
}
.rd_steps li:not(:last-child)::before {
  content: "";
  position: absolute;
  top: 32px;
  bottom: 0;
  left: 15px;
  width: 2px;
  background: #a8ccdc;
}
.rd_steps span {
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #007170;
  font: 700 16px/32px "DM Sans", sans-serif;
  text-align: center;
  color: #fff;
}
.rd_steps b {
  font: 700 20px/30px Manrope, "DM Sans", sans-serif;
}
.rd_steps p {
  margin-top: 4px;
  font: 400 16px/27px "DM Sans", sans-serif;
  color: #5b6362;
}
@media (max-width: 768px) {
  .rd_steps b {
    font: 700 18px/26px "DM Sans", sans-serif;
  }
}

.rd_stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding-top: 20px !important;
  border-top: 1px solid #a8ccdc;
}
.rd_stats b,
.rd_stats span {
  display: block;
}
.rd_stats b {
  font: 800 28px/38px Manrope, "DM Sans", sans-serif;
  color: #007170;
}
.rd_stats span {
  font: 400 14px/24px "DM Sans", sans-serif;
  white-space: nowrap;
  color: #5b6362;
}
@media (max-width: 768px) {
  .rd_stats {
    gap: 16px;
  }
  .rd_stats b {
    font: 700 24px/32px "DM Sans", sans-serif;
  }
  .rd_stats span {
    font-size: 12px;
    line-height: 16px;
    white-space: normal;
  }
}

.rd_visual {
  position: relative;
  display: grid;
  grid-template-columns: 404px 208px;
  gap: 20px;
  flex: none;
  width: 696px;
  padding: 32px;
  border-radius: 32px;
  background: #c8dee8;
}
@media (max-width: 768px) {
  .rd_visual {
    grid-template-columns: 1fr;
    gap: 12px;
    width: calc(100% + 40px);
    margin: 0 -20px;
    padding: 16px 16px 20px;
    border-radius: 0;
  }
}

.rd_prog {
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
  overflow: hidden;
}
.rd_prog__pic {
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  height: 140px;
  padding: 16px;
}
.rd_prog__pic > img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.rd_prog__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px;
}
.rd_prog__title {
  font: 700 20px/30px Manrope, "DM Sans", sans-serif;
}
.rd_prog__meta {
  padding-bottom: 12px !important;
  border-bottom: 1px solid #dde4e3;
  font: 400 12px/22px "DM Sans", sans-serif;
  color: #5b6362;
}
.rd_prog__label {
  display: flex;
  justify-content: space-between;
  font: 400 14px/24px "DM Sans", sans-serif;
  color: #5b6362;
}
.rd_prog__label b {
  font-weight: 700;
  color: #2b3635;
}
.rd_prog__bar {
  height: 6px;
  border-radius: 6px;
  background: #e3eceb;
}
.rd_prog__bar i {
  display: block;
  width: 15%;
  height: 100%;
  border-radius: 6px;
  background: #007170;
}
@media (max-width: 768px) {
  .rd_prog__pic {
    padding: 12px;
  }
  .rd_prog__body {
    padding: 16px;
  }
  .rd_prog__meta {
    font-size: 11px;
  }
}

.rd_chip {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 12px;
  border-radius: 100px;
  background: #fff;
  font: 700 12px/16px "DM Sans", sans-serif;
  white-space: nowrap;
}
.rd_chip--gold {
  background: #fff3d6;
  color: #8a5a00;
}
.rd_chip--gold img {
  width: 16px;
  height: 16px;
}
@media (max-width: 768px) {
  .rd_chip {
    padding: 0 10px;
    font-size: 11px;
  }
  .rd_chip:not(.rd_chip--gold) {
    text-transform: uppercase;
  }
}

.rd_days li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 12px;
}
.rd_days img {
  flex: none;
  width: 16px;
  height: 16px;
}
.rd_days div {
  min-width: 0;
}
.rd_days b {
  display: block;
  font: 700 11px/16px "DM Sans", sans-serif;
  color: #757575;
}
.rd_days p {
  font: 400 13px/18px "DM Sans", sans-serif;
  color: #757575;
}
.rd_days__next {
  margin: 4px 0 !important;
  padding: 10px 12px !important;
  border-radius: 12px;
  background: #ebf4f4;
}
.rd_days__next img {
  width: 24px;
  height: 24px;
}
.rd_days__next b {
  color: #007170;
}
.rd_days__next p {
  font: 700 14px/20px "DM Sans", sans-serif;
  color: #2b3635;
}
.rd_days__todo p {
  color: #2b3635;
}

.rd_side {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.rd_side__card {
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
  overflow: hidden;
}
.rd_side__card img {
  width: 100%;
  height: 112px;
  object-fit: cover;
}
.rd_side__card div {
  padding: 14px 16px;
}
.rd_side__card i {
  display: block;
  margin-bottom: 4px;
  font: 700 11px/16px "DM Sans", sans-serif;
  letter-spacing: 0.04em;
  color: #007170;
}
.rd_side__card b {
  font: 700 14px/22px "DM Sans", sans-serif;
}
.rd_side__more {
  font: 700 14px/24px "DM Sans", sans-serif;
  text-align: center;
  color: #007170;
}
@media (max-width: 768px) {
  .rd_side {
    order: 3;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .rd_side__card img {
    height: 96px;
  }
  .rd_side__card div {
    padding: 12px;
  }
  .rd_side__card i {
    font-size: 10px;
  }
  .rd_side__more {
    grid-column: 1/-1;
  }
}

.rd_notif {
  position: absolute;
  right: 32px;
  bottom: 48px;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 307px;
  padding: 14px 16px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
}
.rd_notif span {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: #007170;
}
.rd_notif b {
  display: block;
  font: 700 14px/20px "DM Sans", sans-serif;
}
.rd_notif p {
  font: 400 13px/18px "DM Sans", sans-serif;
  color: #5b6362;
}
@media (max-width: 768px) {
  .rd_notif {
    position: static;
    order: 2;
    width: auto;
  }
}

.rd_classes {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 48px;
  padding-top: 60px;
  padding-bottom: 60px;
}
.rd_classes__copy {
  flex: 0 1 600px;
  min-width: 0;
}
.rd_classes__big {
  margin: 12px 0 !important;
  font: 700 60px/70px "DM Sans", sans-serif;
  color: #007170;
  opacity: 0.9;
}
.rd_classes .rd_lead {
  margin: 12px 0 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid #dde4e3;
}
.rd_classes__h3 {
  margin-bottom: 16px !important;
  font: 700 20px/30px Manrope, "DM Sans", sans-serif;
  color: #000;
}
.rd_classes__box {
  position: relative;
  display: flex;
  flex: 0 1 632px;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 32px 42px;
  border-radius: 24px 24px 160px 24px;
  background: #dfebef;
  overflow: hidden;
}
.rd_classes__box .rd_sp--1 {
  left: 36px;
  top: 40px;
  width: 22px;
  height: 22px;
  opacity: 1;
}
.rd_classes__box .rd_sp--2 {
  left: calc(100% - 60px);
  top: 28px;
  width: 16px;
  height: 16px;
  opacity: 1;
}
.rd_classes__box .rd_sp--3 {
  left: 60px;
  top: 536px;
  width: 14px;
  height: 14px;
  opacity: 1;
}
.rd_classes__bg {
  position: absolute;
  top: -311px;
  left: calc(50% - 252px);
}
.rd_classes__more {
  position: relative;
  display: flex;
  align-items: center;
  gap: 24px;
}
.rd_classes__more p {
  font: 700 18px/28px Manrope, "DM Sans", sans-serif;
  color: #007170;
  white-space: nowrap;
}
@media (max-width: 1160px) {
  .rd_classes {
    flex-direction: column;
    gap: 32px;
  }
  .rd_classes__copy, .rd_classes__box {
    flex: none;
    width: 100%;
  }
}
@media (max-width: 768px) {
  .rd_classes {
    gap: 24px;
    padding-top: 42px;
    padding-bottom: 42px;
  }
  .rd_classes__big {
    margin: 8px 0 !important;
    font: 800 36px/44px Manrope, "DM Sans", sans-serif;
  }
  .rd_classes__h3 {
    font-size: 18px;
    line-height: 28px;
  }
  .rd_classes__box {
    gap: 12px;
    padding: 24px 20px;
    border-radius: 24px;
    background: #e6eff3;
  }
  .rd_classes__box .rd_sp {
    display: none;
  }
  .rd_classes__more {
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }
}

.rd_plan {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.rd_plan li {
  position: relative;
  padding: 16px 24px;
  border-radius: 12px;
  background: rgba(207, 224, 231, 0.3);
  overflow: hidden;
}
.rd_plan > li > img {
  position: absolute;
  top: -67px;
  left: calc(50% + 27px);
}
.rd_plan b {
  position: relative;
  display: block;
  margin-bottom: 8px;
  font: 700 36px/44px "DM Sans", sans-serif;
  color: #007170;
}
.rd_plan span {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  font: 500 14px/24px "DM Sans", sans-serif;
}
@media (max-width: 768px) {
  .rd_plan {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  .rd_plan li {
    display: flex;
    flex-direction: row-reverse;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
  }
  .rd_plan > li > img {
    top: -80px;
    left: calc(50% + 47px);
  }
  .rd_plan b {
    margin: 0;
    font-size: 24px;
    line-height: 32px;
  }
}

.rd_tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px !important;
}
.rd_tags li {
  padding: 4px 16px;
  border-radius: 12px;
  background: rgba(207, 224, 231, 0.3);
  font: 700 14px/26px "DM Sans", sans-serif;
  color: #007170;
}

.rd_stack {
  --s: 1;
  position: relative;
  width: calc(505px * var(--s));
  height: calc(510px * var(--s));
}
@media (max-width: 768px) {
  .rd_stack {
    --s: 0.616;
    margin: 0 -8px;
  }
}
@media (max-width: 374px) {
  .rd_stack {
    --s: 0.58;
  }
}
@media (max-width: 359px) {
  .rd_stack {
    --s: 0.5;
  }
}

.rd_class {
  position: absolute;
  width: 355px;
  padding: 16px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
  font: 400 14px/20px "DM Sans", sans-serif;
  color: #5b6362;
  transform: scale(var(--s));
  transform-origin: 0 0;
}
.rd_class:nth-child(1) {
  top: 0;
  left: calc(150px * var(--s));
}
.rd_class:nth-child(2) {
  top: calc(80px * var(--s));
  left: calc(70px * var(--s));
}
.rd_class:nth-child(3) {
  top: calc(190px * var(--s));
  left: 0;
}
.rd_class__pic {
  position: relative;
  height: 184px;
  margin-bottom: 16px;
}
.rd_class__pic > img {
  width: 100%;
  height: 100%;
  border-radius: 8px;
  object-fit: cover;
}
.rd_class__tag {
  position: absolute;
  bottom: 10px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 4px;
  background: rgba(43, 54, 53, 0.7);
  font: 700 12px/18px "DM Sans", sans-serif;
  color: #fff;
}
.rd_class__tag--lvl {
  left: 10px;
}
.rd_class__tag--dur {
  right: 10px;
}
.rd_class__tag em {
  display: flex;
  align-items: flex-end;
  gap: 1px;
}
.rd_class__tag i {
  width: 2px;
  height: 3px;
  background: #fff;
}
.rd_class__tag i + i {
  height: 6px;
  opacity: 0.4;
}
.rd_class__tag i + i + i {
  height: 9px;
}
.rd_class__name {
  display: flex;
  justify-content: space-between;
  color: #2b3635;
}
.rd_class__name b {
  font: 700 16px/24px "DM Sans", sans-serif;
}
.rd_class__name span {
  display: flex;
  align-items: center;
  gap: 6px;
}
.rd_class__meta {
  margin: 6px 0 !important;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.rd_class__teacher {
  display: flex;
  align-items: center;
  gap: 6px;
}

.rd_reviews {
  padding: 60px 0;
  background: #f6f7f7;
}
.rd_reviews__row {
  display: flex;
  gap: 45px;
  margin-top: 32px;
}
.rd_reviews__list {
  display: grid;
  flex: 1;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
.rd_reviews__list li {
  display: grid;
  grid-template-rows: auto 1fr auto;
  grid-template-columns: auto 1fr;
  gap: 16px 24px;
  min-height: 190px;
  padding: 16px;
  border: 1px solid #d6d6d6;
  border-radius: 12px;
  background: #fff;
}
.rd_reviews__list li > * {
  grid-column: 2;
}
.rd_reviews__list p {
  font: 400 16px/26px "DM Sans", sans-serif;
  color: #5b6362;
}
.rd_reviews__list .rd_ava {
  grid-row: 1/4;
  grid-column: 1;
  align-self: start;
  padding: 16px;
  border-radius: 50%;
  background: #dfebef;
}
@media (max-width: 1000px) {
  .rd_reviews__row {
    flex-direction: column;
    gap: 20px;
  }
}
@media (max-width: 768px) {
  .rd_reviews {
    padding: 42px 0;
  }
  .rd_reviews__row {
    gap: 12px;
    margin-top: 24px;
  }
  .rd_reviews__list {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .rd_reviews__list li {
    gap: 12px 8px;
    min-height: 0;
  }
  .rd_reviews__list .rd_stars,
  .rd_reviews__list p {
    grid-column: 1/3;
  }
  .rd_reviews__list .rd_ava {
    grid-row: 3;
    padding: 6px;
  }
  .rd_reviews__list .rd_ava img {
    width: 20px;
    height: 20px;
  }
  .rd_reviews__list .rd_by {
    grid-row: 3;
    align-self: center;
  }
}

.rd_by {
  display: flex;
  align-items: center;
  gap: 9px;
  font: 400 16px/26px "DM Sans", sans-serif;
  color: #5b6362;
}
.rd_by b {
  font-weight: 700;
  color: #000;
}
@media (max-width: 768px) {
  .rd_by {
    font-size: 14px;
    line-height: 24px;
  }
}

.rd_score {
  position: relative;
  display: flex;
  flex: none;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
  width: 292px;
  padding: 20px 32px;
  border-radius: 12px;
  background: rgba(207, 224, 231, 0.3);
  overflow: hidden;
}
.rd_score__bg {
  position: absolute;
  top: -127px;
  left: calc(50% - 46px);
}
.rd_score > b {
  position: relative;
  font: 700 60px/70px "DM Sans", sans-serif;
  color: #007170;
  opacity: 0.9;
}
.rd_score > div {
  position: relative;
}
.rd_score p {
  margin-top: 12px;
  font: 500 14px/24px "DM Sans", sans-serif;
  color: #000;
}
.rd_score p strong {
  color: #003a67;
}
@media (max-width: 1000px) {
  .rd_score {
    flex-direction: row;
    align-items: center;
    width: 100%;
    gap: 16px;
  }
  .rd_score > b {
    font-size: 42px;
    line-height: 52px;
  }
  .rd_score p {
    margin-top: 4px;
  }
}

.rd_trial {
  background: #0e2233;
  color: #fff;
  text-align: center;
  overflow: hidden;
}
.rd_trial__in {
  position: relative;
  max-width: 1440px;
  margin: 0 auto;
  padding: 60px 32px;
}
.rd_trial__in .rd_sp--1 {
  left: 8.3%;
  top: 80px;
  width: 24px;
  height: 24px;
  opacity: 0.9;
}
.rd_trial__in .rd_sp--2 {
  left: 90.3%;
  top: 140px;
  width: 16px;
  height: 16px;
  opacity: 0.7;
}
.rd_trial__in .rd_sp--3 {
  left: 5.5%;
  top: 470px;
  width: 12px;
  height: 12px;
  opacity: 0.5;
}
.rd_trial__in .rd_sp--4 {
  left: 86.1%;
  top: 460px;
  width: 26px;
  height: 26px;
  opacity: 0.8;
}
.rd_trial__in .rd_sp--5 {
  left: 48.6%;
  top: 40px;
  width: 10px;
  height: 10px;
  opacity: 0.5;
}
.rd_trial .rd_h2 {
  margin: 12px 0;
  color: #fff;
}
.rd_trial .rd_lead {
  color: #e3eceb;
}
.rd_trial__card {
  position: relative;
  max-width: 1080px;
  margin: 40px auto 24px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.06);
  text-align: left;
  overflow: hidden;
}
.rd_trial__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 20px 40px;
  background: rgba(255, 255, 255, 0.06);
}
.rd_trial__foot .rd_btn {
  width: 360px;
  flex: 0 1 auto;
}
.rd_trial__foot .rd_btn:only-child {
  --rd-btn-m: 0 auto;
}
.rd_trial__note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font: 400 14px/24px "DM Sans", sans-serif;
  opacity: 0.75;
}
@media (max-width: 768px) {
  .rd_trial__in {
    padding: 42px 20px;
  }
  .rd_trial__in .rd_sp--1 {
    left: 20px;
    top: 26px;
    width: 20px;
    height: 20px;
    opacity: 0.9;
  }
  .rd_trial__in .rd_sp--2 {
    left: calc(100% - 32px);
    top: 120px;
    width: 12px;
    height: 12px;
    opacity: 0.7;
  }
  .rd_trial__in .rd_sp--3,
  .rd_trial__in .rd_sp--4,
  .rd_trial__in .rd_sp--5 {
    display: none;
  }
  .rd_trial__card {
    margin: 24px 0;
  }
  .rd_trial__foot {
    flex-direction: column;
    gap: 16px;
    padding: 20px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }
  .rd_trial__foot .rd_btn {
    flex: none;
    width: 100%;
  }
  .rd_trial__note {
    align-items: flex-start;
    text-align: left;
  }
}

.rd_line {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
  padding: 40px !important;
}
.rd_line li {
  position: relative;
}
.rd_line li:not(:last-child)::before {
  content: "";
  position: absolute;
  top: 27px;
  right: -28px;
  left: 68px;
  border-top: 2px dashed rgba(255, 255, 255, 0.25);
}
.rd_line li:first-child::before {
  border-top: 2px solid #faa900;
}
.rd_line__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  margin-bottom: 8px;
  border-radius: 50%;
  background: #007170;
}
li:first-child .rd_line__icon {
  background: #faa900;
}
.rd_line i {
  display: block;
  margin-bottom: 4px;
  font: 700 13px/16px "DM Sans", sans-serif;
  letter-spacing: 0.08em;
  color: #9fd3cf;
}
.rd_line li:first-child i {
  color: #faa900;
}
.rd_line b {
  font: 700 22px/26px "DM Sans", sans-serif;
}
.rd_line p {
  margin-top: 8px;
  font: 400 16px/27px "DM Sans", sans-serif;
  color: rgba(255, 255, 255, 0.75);
}
@media (max-width: 768px) {
  .rd_line {
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 20px !important;
  }
  .rd_line li {
    display: flex;
    gap: 16px;
  }
  .rd_line li:not(:last-child)::before {
    top: 48px;
    right: auto;
    bottom: -20px;
    left: 21px;
    border-top: 0;
    border-left: 2px dashed rgba(255, 255, 255, 0.25);
  }
  .rd_line li:first-child::before {
    border-left: 2px solid #faa900;
  }
  .rd_line__icon {
    flex: none;
    width: 44px;
    height: 44px;
    margin: 0;
  }
  .rd_line b {
    font: 700 20px/30px Manrope, "DM Sans", sans-serif;
  }
  .rd_line p {
    margin-top: 4px;
  }
}

.rd_faq {
  display: flex;
  gap: 80px;
  padding-top: 80px;
  padding-bottom: 80px;
}
.rd_faq__title {
  flex: none;
  width: 400px;
}
.rd_faq__title .rd_lead {
  margin-top: 12px;
}
.rd_faq__list {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}
@media (max-width: 1000px) {
  .rd_faq {
    flex-direction: column;
    gap: 24px;
  }
  .rd_faq__title {
    width: 100%;
  }
}
@media (max-width: 768px) {
  .rd_faq {
    padding-top: 42px;
    padding-bottom: 42px;
  }
}

.rd_qa summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  font: 700 18px/26px "DM Sans", sans-serif;
  color: #2b3635;
  list-style: none;
  cursor: pointer;
}
.rd_qa summary::-webkit-details-marker, .rd_qa summary::before, .rd_qa summary::after {
  display: none;
}
.rd_qa summary img {
  flex: none;
  transition: transform 0.2s;
}
.rd_qa p {
  padding-top: 12px !important;
  font: 400 18px/26px "DM Sans", sans-serif;
  color: #5b6362;
}
.rd_qa[open] summary img {
  transform: rotate(45deg);
}
@media (max-width: 768px) {
  .rd_qa p {
    font-size: 16px;
  }
}

.rd_final {
  background: radial-gradient(720px 177.5px at 50% 50%, rgba(0, 113, 112, 0.45), rgba(0, 113, 112, 0)) #0e2233;
  color: #fff;
  overflow: hidden;
}
.rd_final__in {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28px;
  max-width: 1440px;
  margin: 0 auto;
  padding: 80px 32px;
  text-align: center;
}
.rd_final__in > * {
  position: relative;
}
.rd_final__in > .rd_sp {
  position: absolute;
}
.rd_final__in .rd_sp--1 {
  left: 12.5%;
  top: 90px;
  width: 26px;
  height: 26px;
  opacity: 0.8;
}
.rd_final__in .rd_sp--2 {
  left: 86.1%;
  top: 120px;
  width: 18px;
  height: 18px;
  opacity: 0.7;
}
.rd_final__in .rd_sp--3 {
  left: 20.8%;
  top: 420px;
  width: 12px;
  height: 12px;
  opacity: 0.5;
}
.rd_final__in .rd_sp--4 {
  left: 77.8%;
  top: 440px;
  width: 22px;
  height: 22px;
  opacity: 0.7;
}
.rd_final__in .rd_sp--5 {
  left: 44.4%;
  top: 30px;
  width: 10px;
  height: 10px;
  opacity: 0.5;
}
.rd_final__in .rd_sp--6 {
  left: 59.7%;
  top: 505px;
  width: 14px;
  height: 14px;
  opacity: 0.5;
}
.rd_final > .rd_final__in > .rd_final__year {
  position: absolute;
  top: 39%;
  left: 50%;
  font: 800 320px/1 Manrope, "DM Sans", sans-serif;
  color: transparent;
  -webkit-text-stroke: 2px rgba(255, 255, 255, 0.06);
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.rd_final .rd_h2 {
  color: #fff;
}
.rd_final__price {
  font: 400 18px/40px "DM Sans", sans-serif;
}
.rd_final__price s {
  margin-right: 12px;
  font-size: 20px;
  color: rgba(255, 255, 255, 0.55);
}
.rd_final__price b {
  font: 700 32px/40px "DM Sans", sans-serif;
}
.rd_final .rd_timer {
  flex-direction: column;
  gap: 8px;
}
.rd_final .rd_btn {
  width: 380px;
}
.rd_final__note {
  font: 400 14px/24px "DM Sans", sans-serif;
  color: #e3eceb;
}
@media (max-width: 768px) {
  .rd_final {
    background: radial-gradient(187px 175px at 50% 50%, rgba(0, 113, 112, 0.45), rgba(0, 113, 112, 0)) #0e2233;
  }
  .rd_final__in {
    gap: 20px;
    padding: 42px 20px;
  }
  .rd_final__in .rd_sp {
    display: none;
  }
  .rd_final > .rd_final__in > .rd_final__year {
    font-size: 150px;
  }
  .rd_final__price {
    font-size: 16px;
  }
  .rd_final__price s {
    margin-right: 8px;
    font-size: 18px;
  }
  .rd_final__price b {
    font-size: 28px;
  }
  .rd_final .rd_btn {
    width: 100%;
  }
}

.rd_footer {
  background: #f6f7f7;
  font: 400 14px/24px "DM Sans", sans-serif;
  color: #5b6362;
}
.rd_footer .rd_wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 28px;
  padding-bottom: 28px;
}
.rd_footer p a:hover {
  text-decoration: underline;
}
@media (max-width: 1000px) {
  .rd_footer .rd_wrap {
    flex-direction: column;
    align-items: flex-start;
    padding-top: 24px;
    padding-bottom: 24px;
  }
}

@media (max-width: 389px) {
  .rd_price {
    column-gap: 8px;
  }
}
@media (max-width: 374px) {
  .rd_price strong {
    font-size: 34px;
  }
  .rd_long .rd_price s,
  .rd_long .rd_price b {
    font-size: 12px;
  }
  .rd_long .rd_price strong {
    font-size: 21px;
  }
}
@media (max-width: 359px) {
  .rd_timer__row {
    gap: 4px;
  }
  .rd_timer__u {
    padding-right: 5px;
  }
  .rd_timer__u i {
    margin-left: 2px;
    font-size: 12px;
  }
  .rd_price strong {
    font-size: 28px;
  }
  .rd_long .rd_price strong {
    font-size: 17px;
  }
  .rd_disc {
    right: 6px;
    transform: rotate(8deg) scale(0.85);
    transform-origin: 100% 0;
  }
  .rd_plan b {
    white-space: nowrap;
  }
}
`, X = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='150'%20height='24'%20viewBox='0%200%20150%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='logo'%3e%3cpath%20id='Vector'%20d='M10.2487%200.463517C8.62984%200.714611%206.47579%201.71898%204.96142%202.92422C4.06064%203.63985%203.86481%203.82817%203.08152%204.76977C1.26689%206.91662%200.196398%2010.4821%200.522769%2013.2191C0.796921%2015.6171%201.84131%2018.1656%203.04236%2019.421C4.16507%2020.5761%205.92748%2020.8272%209.16508%2020.2874C11.4367%2019.9108%2013.4079%2019.9108%2016.0449%2020.2874C18.5645%2020.6514%2019.7656%2020.6138%2020.8101%2020.1241C21.4758%2019.8103%2022.5854%2018.8812%2022.5854%2018.6302C22.5854%2018.5674%2022.7029%2018.3539%2022.8466%2018.153C23.2644%2017.6007%2023.8779%2016.0816%2024.1781%2014.8387C24.8571%2012.1017%2024.3087%208.36041%2022.9119%206.22611C22.7291%205.96246%2022.5854%205.71136%2022.5854%205.67371C22.5854%205.53561%2021.763%204.55634%2021.0189%203.81561C19.622%202.39694%2017.9902%201.43022%2015.797%200.714611C15.092%200.47607%2014.609%200.425852%2012.9248%200.388189C11.8152%200.375633%2010.6141%200.400743%2010.2487%200.463517ZM13.3557%201.1038C14.3087%201.3549%2015.6664%202.91168%2015.6664%203.75284C15.6664%203.95372%2015.7316%204.10438%2015.81%204.10438C16.058%204.10438%2017.5202%204.76977%2018.2122%205.18408C21.0058%206.90406%2022.7813%2010.4445%2022.5464%2013.784C22.4549%2014.8888%2021.7761%2017.2868%2021.5411%2017.2868C21.4888%2017.2868%2021.2669%2017.111%2021.058%2016.9101C20.8622%2016.6967%2020.4967%2016.4707%2020.2747%2016.3954C19.8049%2016.2448%2019.7526%2016.1444%2020.0398%2015.9058C20.2877%2015.7049%2020.2877%2015.3533%2020.0398%2015.1022C19.8831%2014.9516%2019.622%2014.9265%2018.7343%2014.9894L17.6246%2015.0646L17.1677%2014.6001C16.5933%2014.01%2016.3191%2013.1313%2016.3191%2011.8381C16.3061%209.81676%2015.8883%208.25997%2015.2486%207.88332C15.079%207.78289%2014.5959%207.60713%2014.1651%207.49414C13.2121%207.25559%2013.1077%206.99195%2013.669%206.28888C14.0084%205.86203%2014.0346%205.71136%2014.0737%204.61912C14.1129%203.25065%2013.9301%202.79869%2013.1599%202.34672C11.1102%201.15403%209.60896%204.68189%2011.3844%206.51488C11.8936%207.04217%2011.763%207.24304%2010.7448%207.50669C9.63502%207.79545%209.46535%207.92099%209.12592%208.5864C8.90399%209.03836%208.79955%209.59077%208.669%2010.9969C8.34263%2014.4369%207.88571%2015.1022%205.88832%2015.0143C4.92226%2014.9642%204.9092%2014.9642%204.77866%2015.3032C4.67422%2015.5668%204.70032%2015.7049%204.87003%2015.8806C5.1703%2016.2072%205.15724%2016.2448%204.622%2016.4079C4.30867%2016.5083%204.0998%2016.6842%203.95619%2016.9855C3.8387%2017.224%203.66899%2017.4124%203.57761%2017.4124C3.40789%2017.4124%202.99013%2016.3828%202.66376%2015.1525C2.32434%2013.8468%202.45488%2011.5242%202.96403%2010.0678C3.90397%207.38114%205.77082%205.42261%208.40791%204.34292C9.16508%204.02905%209.19119%204.00394%209.3348%203.38876C9.56976%202.4095%2010.5489%201.3549%2011.4628%201.09124C11.9719%200.940593%2012.7813%200.940593%2013.3557%201.1038Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_2'%20d='M94.2838%205.19666C94.2056%205.39753%2094.0619%205.79928%2093.9575%206.11315C93.84%206.42701%2093.5137%207.33095%2093.2135%208.12188C92.9131%208.91284%2092.6259%209.7289%2092.5607%209.94236C92.5085%2010.1432%2092.1821%2011.0472%2091.8557%2011.9385C91.5293%2012.8299%2091.2551%2013.5832%2091.2551%2013.6083C91.2551%2013.6334%2091.203%2013.646%2091.1507%2013.646C91.0332%2013.646%2090.3022%2011.1978%2089.1012%206.74088C88.9053%206.01271%2088.7095%205.33474%2088.6441%205.23431C88.5397%205.00833%2087.2474%204.89534%2087.0384%205.09622C86.8949%205.23431%2087.0515%205.97504%2087.5998%207.74524C87.8087%208.39809%2088.1481%209.54057%2088.37%2010.2939C88.592%2011.0346%2088.9444%2012.2398%2089.1664%2012.9932C89.6233%2014.4996%2090.1064%2016.1569%2090.3675%2017.0985C90.498%2017.563%2090.6155%2017.7387%2090.8113%2017.7639C91.19%2017.8141%2091.3204%2017.6258%2091.7643%2016.3452C91.9732%2015.7174%2092.391%2014.5624%2092.6912%2013.7715C92.9783%2012.9806%2093.37%2011.9259%2093.5398%2011.4489C94.4275%208.97561%2094.5973%208.57386%2094.7147%208.5362C94.8452%208.49853%2095.0671%209.01327%2096.0201%2011.5744C96.2816%2012.2649%2096.6726%2013.307%2096.8952%2013.8971C97.3128%2015.0144%2097.7694%2016.2447%2098.07%2017.0859C98.2783%2017.6634%2098.5922%2017.9021%2098.8662%2017.6886C98.9575%2017.6132%2099.1535%2017.1864%2099.2705%2016.7596C99.597%2015.6546%20100.432%2012.8299%20101.439%209.44014C101.673%208.67429%20102.025%207.51926%20102.234%206.85387C102.443%206.18847%20102.613%205.49797%20102.613%205.30964C102.613%204.99577%20102.586%204.98322%20101.829%204.98322C101.229%204.98322%20101.033%205.03343%20100.942%205.19666C100.825%205.42264%20100.629%206.10059%2099.8583%208.93794C99.6368%209.76657%2099.2971%2010.9467%2099.1144%2011.5744C98.9319%2012.1896%2098.7483%2012.8926%2098.7092%2013.1312C98.5789%2013.8091%2098.3696%2013.7212%2098.07%2012.8676C97.9131%2012.4281%2097.5478%2011.4237%2097.2472%2010.6328C96.9475%209.84191%2096.6336%208.93794%2096.5423%208.62408C96.4376%208.31021%2096.216%207.70759%2096.0334%207.28073C95.8507%206.84131%2095.6938%206.42701%2095.6938%206.33913C95.6938%206.25125%2095.5634%205.88715%2095.4065%205.52307C95.1582%204.95812%2095.0671%204.85768%2094.7669%204.85768C94.5059%204.85768%2094.3884%204.94556%2094.2838%205.19666Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_3'%20d='M127.401%205.19661C127.336%205.38493%20127.245%205.78668%20127.205%206.10055C127.166%206.41442%20126.996%207.38112%20126.826%208.2474C126.658%209.11367%20126.345%2010.7206%20126.121%2011.8256C125.914%2012.9303%20125.587%2014.6001%20125.403%2015.5292C125.208%2016.4582%20125.065%2017.2994%20125.065%2017.3747C125.065%2017.6132%20126.709%2017.6006%20126.801%2017.3747C126.839%2017.2742%20126.945%2016.7595%20127.022%2016.2072C127.114%2015.6672%20127.349%2014.2486%20127.558%2013.081C127.754%2011.9009%20127.962%2010.6579%20128.003%2010.3189C128.184%208.92535%20128.354%208.81236%20128.72%209.8293C128.851%2010.1682%20129.085%2010.7583%20129.241%2011.135C129.412%2011.5116%20129.711%2012.2523%20129.935%2012.7671C130.142%2013.2818%20130.495%2014.1356%20130.718%2014.6502C131.631%2016.8599%20131.84%2017.3622%20131.906%2017.5629C131.944%2017.7011%20132.101%2017.7889%20132.284%2017.7889C132.61%2017.7889%20132.807%2017.4626%20133.433%2015.9058C133.576%2015.5292%20133.876%2014.8135%20134.072%2014.3364C134.268%2013.8468%20134.672%2012.8926%20134.947%2012.2022C136.083%209.4401%20136.226%209.12623%20136.305%209.12623C136.344%209.12623%20136.566%2010.1557%20136.8%2011.4111C137.701%2016.4204%20137.884%2017.337%20137.936%2017.4374C137.975%2017.4876%20138.354%2017.5378%20138.785%2017.5378H139.556V17.1487C139.556%2016.9352%20139.386%2015.9309%20139.177%2014.9265C138.968%2013.9096%20138.629%2012.1519%20138.406%2011.0094C137.715%207.43134%20137.311%205.43515%20137.245%205.13383C137.192%204.93296%20137.088%204.85764%20136.8%204.85764C136.592%204.85764%20136.422%204.92041%20136.422%205.00828C136.422%205.08362%20136.253%205.52303%20136.043%205.97501C135.847%206.42696%20135.482%207.25558%20135.247%207.80798C135.026%208.36038%20134.699%209.12623%20134.529%209.50287C134.373%209.87953%20134.046%2010.6454%20133.812%2011.1977C133.576%2011.7502%20133.224%2012.5661%20133.028%2013.0182C132.82%2013.4701%20132.624%2013.9346%20132.584%2014.0476C132.467%2014.4117%20132.257%2014.3114%20132.036%2013.7965C131.513%2012.6415%20131.187%2011.8757%20130.742%2010.8211C130.482%2010.1933%20130.091%209.31454%20129.882%208.86258C129.673%208.4106%20129.504%207.9963%20129.504%207.94609C129.504%207.89587%20129.333%207.48155%20129.111%207.0296C128.903%206.59018%20128.72%206.17588%20128.72%206.11311C128.72%206.05033%20128.589%205.73647%20128.432%205.4226C128.094%204.74465%20127.623%204.63164%20127.401%205.19661Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_4'%20d='M32.0486%205.13379C32.0095%205.22168%2031.9965%208.03393%2032.0095%2011.386L32.0486%2017.475L34.6596%2017.5126C36.3046%2017.5378%2037.5317%2017.5001%2037.9886%2017.4122C41.8399%2016.6214%2044.2028%2012.7043%2042.8842%209.25173C42.0618%207.11744%2040.2993%205.63599%2038.0017%205.17146C36.7745%204.92037%2032.14%204.89525%2032.0486%205.13379ZM38.7849%207.09233C39.5161%207.49408%2040.4299%208.32269%2040.7302%208.88765C41.2524%209.81673%2041.409%2011.7125%2041.0566%2012.8299C40.7693%2013.7211%2040.0253%2014.7005%2039.2419%2015.1901C38.2758%2015.8178%2037.0879%2016.0565%2035.2471%2016.0062L33.7457%2015.9685L33.7067%2011.273L33.6806%206.59015L35.8607%206.64036C38.0539%206.67802%2038.0539%206.69058%2038.7849%207.09233Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_5'%20d='M51.7615%205.10843C51.6571%205.27166%2051.853%205.61063%2052.6624%206.67777C53.041%207.15485%2053.5501%207.87047%2053.8243%208.2471C54.6467%209.4147%2055.6911%2010.846%2055.9783%2011.1974C56.2525%2011.5365%2056.2655%2011.662%2056.2655%2014.537V17.5376H57.1141H57.9627V14.4742C57.9627%2011.4611%2057.9627%2011.3983%2058.263%2011.0468C58.5502%2010.7204%2061.1872%207.17996%2061.618%206.57733C61.7225%206.41412%2061.9835%206.0877%2062.1924%205.82406C62.7146%205.17121%2062.5972%204.98289%2061.618%204.98289C60.7042%204.98289%2060.7564%204.94523%2059.5554%206.57733C57.8322%208.92506%2057.1794%209.75364%2057.0749%209.75364C57.0226%209.75364%2056.8007%209.50258%2056.5919%209.20127C55.9261%208.2471%2053.8895%205.56041%2053.6154%205.2591C53.3934%205.03311%2053.2108%204.98289%2052.5971%204.98289C52.1793%204.98289%2051.8008%205.03311%2051.7615%205.10843Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_6'%20d='M115.758%205.05841C115.707%205.10863%20115.667%207.93343%20115.667%2011.3483V17.5378H116.451H117.234V15.2151V12.8799L117.664%2012.4531C118.434%2011.6998%20119.31%2011.4738%20120.171%2011.8128C120.993%2012.1518%20121.072%2012.4154%20121.15%2015.0896L121.215%2017.475L121.972%2017.5127L122.717%2017.5503V15.19C122.717%2013.897%20122.665%2012.6164%20122.599%2012.3526C122.325%2011.2102%20121.242%2010.3941%20119.884%2010.2812C119.323%2010.2309%20119.048%2010.2937%20118.33%2010.6201C117.86%2010.8336%20117.416%2011.0093%20117.351%2011.0093C117.285%2011.0093%20117.221%209.66594%20117.208%208.02131L117.169%205.04585L116.516%205.00818C116.151%204.98308%20115.811%205.00818%20115.758%205.05841Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_7'%20d='M104.846%205.68595C104.336%206.31369%20104.611%207.14228%20105.38%207.31805C105.668%207.38082%20105.825%207.31805%20106.151%207.00419C106.49%206.66522%20106.543%206.53966%20106.477%206.20068C106.308%205.37209%20105.342%205.07077%20104.846%205.68595Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_8'%20d='M109.505%209.27659L109.465%2010.4442L108.944%2010.507L108.421%2010.5697V11.1347V11.6996L108.97%2011.7373L109.518%2011.775L109.558%2014.2482C109.596%2016.4829%20109.622%2016.7592%20109.857%2017.0605C110.262%2017.5878%20110.902%2017.8263%20111.672%2017.751C112.377%2017.6757%20113.709%2017.1985%20113.709%2017.0228C113.709%2016.9475%20113.355%2016.144%20113.239%2015.9305C113.225%2015.9055%20113.029%2015.9808%20112.808%2016.0812C112.247%2016.3701%20111.398%2016.3449%20111.227%2016.0435C111.15%2015.9055%20111.097%2014.9262%20111.097%2013.7837V11.775L112.247%2011.7373L113.382%2011.6996V11.1347V10.5697L112.273%2010.507L111.163%2010.4442L111.123%209.27659L111.084%208.12156H110.315H109.544L109.505%209.27659Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_9'%20d='M47.9112%2010.369C46.7101%2010.7456%2045.8877%2011.4487%2045.3524%2012.5535C45.0652%2013.1686%2045.013%2013.4197%2045.0652%2014.1228C45.1957%2016.2069%2046.7884%2017.7385%2048.8249%2017.726C50.2219%2017.7135%2051.5013%2016.8848%2052.1801%2015.5541C52.7153%2014.4994%2052.6892%2013.357%2052.1148%2012.3275C51.684%2011.5366%2051.1878%2011.0846%2050.2479%2010.6076C49.6474%2010.3188%2048.4725%2010.1932%2047.9112%2010.369ZM50.013%2012.0639C50.9137%2012.6413%2051.3055%2013.947%2050.8616%2014.9389C50.4568%2015.893%2049.3341%2016.5334%2048.3811%2016.3576C47.4541%2016.1818%2046.4882%2015.0142%2046.4752%2014.0475C46.4752%2013.2064%2047.1539%2012.1768%2047.9765%2011.8128C48.5247%2011.5617%2049.3864%2011.6747%2050.013%2012.0639Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_10'%20d='M64.3088%2010.4567C63.5125%2010.7329%2062.5464%2011.5113%2062.1287%2012.2143C61.7892%2012.7918%2061.75%2012.9676%2061.75%2013.9594C61.75%2015.2274%2061.9067%2015.6167%2062.7422%2016.5206C63.4994%2017.3366%2064.6482%2017.8388%2065.5882%2017.7635C66.9328%2017.6504%2068.2253%2016.7843%2068.8126%2015.579C69.2697%2014.6499%2069.2435%2013.3191%2068.7605%2012.365C67.925%2010.7329%2065.9407%209.87917%2064.3088%2010.4567ZM66.3193%2011.8879C67.22%2012.3273%2067.8858%2013.5326%2067.677%2014.3613C67.3115%2015.8175%2066.0581%2016.6713%2064.8571%2016.2947C63.7083%2015.9305%2063.0817%2014.8508%2063.2513%2013.5577C63.3166%2013.0053%2063.4211%2012.7918%2063.7997%2012.4277C64.6482%2011.6242%2065.4316%2011.4485%2066.3193%2011.8879Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_11'%20d='M73.4461%2010.4443C72.3103%2010.8335%2071.5009%2011.8379%2071.3181%2013.0808C71.2659%2013.495%2071.3181%2013.8466%2071.5401%2014.4241L71.8404%2015.2026L71.4487%2015.529C70.9526%2015.9432%2070.6654%2016.3952%2070.5609%2016.9476C70.4305%2017.5753%2070.8743%2018.429%2071.4748%2018.7429C71.7228%2018.8685%2071.9318%2019.0191%2071.9318%2019.0568C71.9318%2019.107%2071.7097%2019.333%2071.4487%2019.5589C70.9657%2019.9607%2070.9526%2019.9984%2070.9526%2020.8144C70.9526%2021.5802%2070.9917%2021.7058%2071.3312%2022.0447C72.1314%2022.8401%2073.3277%2022.9933%2074.6733%2022.9097C76.1551%2022.8175%2077.6106%2022.4214%2078.1589%2021.392C78.7986%2020.1741%2078.3809%2018.8685%2077.1668%2018.2784C76.6315%2018.0273%2076.3443%2017.9771%2074.6733%2017.9394C73.6288%2017.9269%2072.6236%2017.839%2072.4147%2017.7636C71.7881%2017.5252%2071.7881%2016.7341%2072.4147%2016.3324C72.7149%2016.1441%2072.8456%2016.1441%2073.3286%2016.2571C73.6418%2016.345%2074.2033%2016.4078%2074.5818%2016.4078C76.9056%2016.3952%2078.4331%2013.8843%2077.2059%2012.1015C77.0231%2011.8379%2076.8926%2011.5868%2076.9317%2011.5616C76.9578%2011.5365%2077.2059%2011.4362%2077.4931%2011.3482C77.95%2011.185%2078.0023%2011.1348%2078.0023%2010.7457V10.3187L75.9788%2010.2936C74.5165%2010.2684%2073.8116%2010.3061%2073.4461%2010.4443ZM75.2345%2011.7751C76.527%2012.4279%2076.5793%2014.3865%2075.326%2014.9891C74.5297%2015.3783%2073.3677%2015.0267%2072.9501%2014.2734C72.5061%2013.4574%2072.7019%2012.6163%2073.4983%2011.9634C73.9553%2011.5993%2074.7254%2011.524%2075.2345%2011.7751ZM76.3834%2019.6468C76.9057%2020.2118%2076.8926%2020.7015%2076.3312%2021.2413C75.0779%2022.4466%2072.454%2021.9444%2072.454%2020.5006C72.454%2019.5465%2073.185%2019.1572%2074.8429%2019.1949C75.9657%2019.2326%2076.0179%2019.2451%2076.3834%2019.6468Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_12'%20d='M81.2003%2010.4821C80.3778%2010.6956%2080.3517%2010.7081%2080.3126%2011.135C80.2603%2011.8129%2080.4301%2011.9636%2081.0306%2011.7878C82.0097%2011.5117%2083.0802%2011.474%2083.511%2011.6874C83.981%2011.9134%2084.0724%2012.1017%2084.0724%2012.8424C84.0724%2013.3949%2084.0724%2013.3949%2083.7199%2013.307C83.511%2013.2442%2082.9106%2013.2066%2082.3752%2013.2066C81.2656%2013.2191%2080.5476%2013.4952%2079.9862%2014.1481C79.0985%2015.1651%2079.5163%2016.8474%2080.8218%2017.4751C81.7095%2017.9145%2082.3101%2017.8768%2083.3804%2017.3495C84.2029%2016.9353%2084.2682%2016.9102%2084.4249%2017.111C84.5163%2017.2366%2084.5945%2017.3872%2084.5945%2017.45C84.5945%2017.5002%2084.8165%2017.5379%2085.0906%2017.5127L85.5737%2017.4751L85.6128%2015.0897C85.652%2012.5411%2085.5345%2011.7125%2085.0906%2011.1098C84.4901%2010.2814%2082.9758%2010.0427%2081.2003%2010.4821ZM83.9158%2014.3239C84.0071%2014.3741%2084.0724%2014.713%2084.0724%2015.0772C84.0724%2015.6296%2084.0202%2015.7803%2083.7199%2016.0565C83.1977%2016.5335%2082.3752%2016.7343%2081.853%2016.5335C81.2134%2016.2824%2081.0697%2016.069%2081.0697%2015.4161C81.0697%2014.4118%2081.5006%2014.1229%2082.8452%2014.1857C83.3544%2014.2109%2083.8374%2014.2736%2083.9158%2014.3239Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_13'%20d='M144.257%2010.3689C142.978%2010.7707%20142.038%2011.6369%20141.711%2012.7167C141.281%2014.1604%20141.568%2015.6671%20142.468%2016.5709C143.839%2017.9645%20145.772%2018.1529%20147.546%2017.0857C148.108%2016.7467%20148.122%2016.6211%20147.625%2016.0436L147.338%2015.7172L146.621%2016.0688C146.02%2016.3575%20145.758%2016.4203%20145.21%2016.3827C144.349%2016.3073%20143.553%2015.8176%20143.278%2015.2025C142.86%2014.2358%20142.755%2014.286%20145.797%2014.2483L148.5%2014.2107L148.539%2013.5452C148.604%2012.3525%20147.9%2011.2352%20146.672%2010.6075C146.111%2010.3312%20144.806%2010.1931%20144.257%2010.3689ZM146.215%2011.8378C146.632%2012.1893%20146.999%2012.7544%20146.999%2013.0807C146.999%2013.244%20146.724%2013.269%20145.04%2013.269C143.97%2013.269%20143.082%2013.244%20143.082%2013.2063C143.082%2013.1812%20143.174%2012.9175%20143.291%2012.6413C143.735%2011.5867%20145.353%2011.1473%20146.215%2011.8378Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_14'%20d='M104.831%2014.0222V17.5502L105.589%2017.5125L106.332%2017.4748V14.0222V10.5697L105.589%2010.5321L104.831%2010.4944V14.0222Z'%20fill='%23007170'/%3e%3c/g%3e%3c/svg%3e", Q = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='150'%20height='24'%20viewBox='0%200%20150%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='logo'%3e%3cpath%20id='Vector'%20d='M10.2487%200.463517C8.62984%200.714611%206.47579%201.71898%204.96142%202.92422C4.06064%203.63985%203.86481%203.82817%203.08152%204.76977C1.26689%206.91662%200.196398%2010.4821%200.522769%2013.2191C0.796921%2015.6171%201.84131%2018.1656%203.04236%2019.421C4.16507%2020.5761%205.92748%2020.8272%209.16508%2020.2874C11.4367%2019.9108%2013.4079%2019.9108%2016.0449%2020.2874C18.5645%2020.6514%2019.7656%2020.6138%2020.8101%2020.1241C21.4758%2019.8103%2022.5854%2018.8812%2022.5854%2018.6302C22.5854%2018.5674%2022.7029%2018.3539%2022.8466%2018.153C23.2644%2017.6007%2023.8779%2016.0816%2024.1781%2014.8387C24.8571%2012.1017%2024.3087%208.36041%2022.9119%206.22611C22.7291%205.96246%2022.5854%205.71136%2022.5854%205.67371C22.5854%205.53561%2021.763%204.55634%2021.0189%203.81561C19.622%202.39694%2017.9902%201.43022%2015.797%200.714611C15.092%200.47607%2014.609%200.425852%2012.9248%200.388189C11.8152%200.375633%2010.6141%200.400743%2010.2487%200.463517ZM13.3557%201.1038C14.3087%201.3549%2015.6664%202.91168%2015.6664%203.75284C15.6664%203.95372%2015.7316%204.10438%2015.81%204.10438C16.058%204.10438%2017.5202%204.76977%2018.2122%205.18408C21.0058%206.90406%2022.7813%2010.4445%2022.5464%2013.784C22.4549%2014.8888%2021.7761%2017.2868%2021.5411%2017.2868C21.4888%2017.2868%2021.2669%2017.111%2021.058%2016.9101C20.8622%2016.6967%2020.4967%2016.4707%2020.2747%2016.3954C19.8049%2016.2448%2019.7526%2016.1444%2020.0398%2015.9058C20.2877%2015.7049%2020.2877%2015.3533%2020.0398%2015.1022C19.8831%2014.9516%2019.622%2014.9265%2018.7343%2014.9894L17.6246%2015.0646L17.1677%2014.6001C16.5933%2014.01%2016.3191%2013.1313%2016.3191%2011.8381C16.3061%209.81676%2015.8883%208.25997%2015.2486%207.88332C15.079%207.78289%2014.5959%207.60713%2014.1651%207.49414C13.2121%207.25559%2013.1077%206.99195%2013.669%206.28888C14.0084%205.86203%2014.0346%205.71136%2014.0737%204.61912C14.1129%203.25065%2013.9301%202.79869%2013.1599%202.34672C11.1102%201.15403%209.60896%204.68189%2011.3844%206.51488C11.8936%207.04217%2011.763%207.24304%2010.7448%207.50669C9.63502%207.79545%209.46535%207.92099%209.12592%208.5864C8.90399%209.03836%208.79955%209.59077%208.669%2010.9969C8.34263%2014.4369%207.88571%2015.1022%205.88832%2015.0143C4.92226%2014.9642%204.9092%2014.9642%204.77866%2015.3032C4.67422%2015.5668%204.70032%2015.7049%204.87003%2015.8806C5.1703%2016.2072%205.15724%2016.2448%204.622%2016.4079C4.30867%2016.5083%204.0998%2016.6842%203.95619%2016.9855C3.8387%2017.224%203.66899%2017.4124%203.57761%2017.4124C3.40789%2017.4124%202.99013%2016.3828%202.66376%2015.1525C2.32434%2013.8468%202.45488%2011.5242%202.96403%2010.0678C3.90397%207.38114%205.77082%205.42261%208.40791%204.34292C9.16508%204.02905%209.19119%204.00394%209.3348%203.38876C9.56976%202.4095%2010.5489%201.3549%2011.4628%201.09124C11.9719%200.940593%2012.7813%200.940593%2013.3557%201.1038Z'%20fill='white'/%3e%3cpath%20id='Vector_2'%20d='M94.2838%205.19666C94.2056%205.39753%2094.0619%205.79928%2093.9575%206.11315C93.84%206.42701%2093.5137%207.33095%2093.2135%208.12188C92.9131%208.91284%2092.6259%209.7289%2092.5607%209.94236C92.5085%2010.1432%2092.1821%2011.0472%2091.8557%2011.9385C91.5293%2012.8299%2091.2551%2013.5832%2091.2551%2013.6083C91.2551%2013.6334%2091.203%2013.646%2091.1507%2013.646C91.0332%2013.646%2090.3022%2011.1978%2089.1012%206.74088C88.9053%206.01271%2088.7095%205.33474%2088.6441%205.23431C88.5397%205.00833%2087.2474%204.89534%2087.0384%205.09622C86.8949%205.23431%2087.0515%205.97504%2087.5998%207.74524C87.8087%208.39809%2088.1481%209.54057%2088.37%2010.2939C88.592%2011.0346%2088.9444%2012.2398%2089.1664%2012.9932C89.6233%2014.4996%2090.1064%2016.1569%2090.3675%2017.0985C90.498%2017.563%2090.6155%2017.7387%2090.8113%2017.7639C91.19%2017.8141%2091.3204%2017.6258%2091.7643%2016.3452C91.9732%2015.7174%2092.391%2014.5624%2092.6912%2013.7715C92.9783%2012.9806%2093.37%2011.9259%2093.5398%2011.4489C94.4275%208.97561%2094.5973%208.57386%2094.7147%208.5362C94.8452%208.49853%2095.0671%209.01327%2096.0201%2011.5744C96.2816%2012.2649%2096.6726%2013.307%2096.8952%2013.8971C97.3128%2015.0144%2097.7694%2016.2447%2098.07%2017.0859C98.2783%2017.6634%2098.5922%2017.9021%2098.8662%2017.6886C98.9575%2017.6132%2099.1535%2017.1864%2099.2705%2016.7596C99.597%2015.6546%20100.432%2012.8299%20101.439%209.44014C101.673%208.67429%20102.025%207.51926%20102.234%206.85387C102.443%206.18847%20102.613%205.49797%20102.613%205.30964C102.613%204.99577%20102.586%204.98322%20101.829%204.98322C101.229%204.98322%20101.033%205.03343%20100.942%205.19666C100.825%205.42264%20100.629%206.10059%2099.8583%208.93794C99.6368%209.76657%2099.2971%2010.9467%2099.1144%2011.5744C98.9319%2012.1896%2098.7483%2012.8926%2098.7092%2013.1312C98.5789%2013.8091%2098.3696%2013.7212%2098.07%2012.8676C97.9131%2012.4281%2097.5478%2011.4237%2097.2472%2010.6328C96.9475%209.84191%2096.6336%208.93794%2096.5423%208.62408C96.4376%208.31021%2096.216%207.70759%2096.0334%207.28073C95.8507%206.84131%2095.6938%206.42701%2095.6938%206.33913C95.6938%206.25125%2095.5634%205.88715%2095.4065%205.52307C95.1582%204.95812%2095.0671%204.85768%2094.7669%204.85768C94.5059%204.85768%2094.3884%204.94556%2094.2838%205.19666Z'%20fill='white'/%3e%3cpath%20id='Vector_3'%20d='M127.401%205.19661C127.336%205.38493%20127.245%205.78668%20127.205%206.10055C127.166%206.41442%20126.996%207.38112%20126.826%208.2474C126.658%209.11367%20126.345%2010.7206%20126.121%2011.8256C125.914%2012.9303%20125.587%2014.6001%20125.403%2015.5292C125.208%2016.4582%20125.065%2017.2994%20125.065%2017.3747C125.065%2017.6132%20126.709%2017.6006%20126.801%2017.3747C126.839%2017.2742%20126.945%2016.7595%20127.022%2016.2072C127.114%2015.6672%20127.349%2014.2486%20127.558%2013.081C127.754%2011.9009%20127.962%2010.6579%20128.003%2010.3189C128.184%208.92535%20128.354%208.81236%20128.72%209.8293C128.851%2010.1682%20129.085%2010.7583%20129.241%2011.135C129.412%2011.5116%20129.711%2012.2523%20129.935%2012.7671C130.142%2013.2818%20130.495%2014.1356%20130.718%2014.6502C131.631%2016.8599%20131.84%2017.3622%20131.906%2017.5629C131.944%2017.7011%20132.101%2017.7889%20132.284%2017.7889C132.61%2017.7889%20132.807%2017.4626%20133.433%2015.9058C133.576%2015.5292%20133.876%2014.8135%20134.072%2014.3364C134.268%2013.8468%20134.672%2012.8926%20134.947%2012.2022C136.083%209.4401%20136.226%209.12623%20136.305%209.12623C136.344%209.12623%20136.566%2010.1557%20136.8%2011.4111C137.701%2016.4204%20137.884%2017.337%20137.936%2017.4374C137.975%2017.4876%20138.354%2017.5378%20138.785%2017.5378H139.556V17.1487C139.556%2016.9352%20139.386%2015.9309%20139.177%2014.9265C138.968%2013.9096%20138.629%2012.1519%20138.406%2011.0094C137.715%207.43134%20137.311%205.43515%20137.245%205.13383C137.192%204.93296%20137.088%204.85764%20136.8%204.85764C136.592%204.85764%20136.422%204.92041%20136.422%205.00828C136.422%205.08362%20136.253%205.52303%20136.043%205.97501C135.847%206.42696%20135.482%207.25558%20135.247%207.80798C135.026%208.36038%20134.699%209.12623%20134.529%209.50287C134.373%209.87953%20134.046%2010.6454%20133.812%2011.1977C133.576%2011.7502%20133.224%2012.5661%20133.028%2013.0182C132.82%2013.4701%20132.624%2013.9346%20132.584%2014.0476C132.467%2014.4117%20132.257%2014.3114%20132.036%2013.7965C131.513%2012.6415%20131.187%2011.8757%20130.742%2010.8211C130.482%2010.1933%20130.091%209.31454%20129.882%208.86258C129.673%208.4106%20129.504%207.9963%20129.504%207.94609C129.504%207.89587%20129.333%207.48155%20129.111%207.0296C128.903%206.59018%20128.72%206.17588%20128.72%206.11311C128.72%206.05033%20128.589%205.73647%20128.432%205.4226C128.094%204.74465%20127.623%204.63164%20127.401%205.19661Z'%20fill='white'/%3e%3cpath%20id='Vector_4'%20d='M32.0486%205.13379C32.0095%205.22168%2031.9965%208.03393%2032.0095%2011.386L32.0486%2017.475L34.6596%2017.5126C36.3046%2017.5378%2037.5317%2017.5001%2037.9886%2017.4122C41.8399%2016.6214%2044.2028%2012.7043%2042.8842%209.25173C42.0618%207.11744%2040.2993%205.63599%2038.0017%205.17146C36.7745%204.92037%2032.14%204.89525%2032.0486%205.13379ZM38.7849%207.09233C39.5161%207.49408%2040.4299%208.32269%2040.7302%208.88765C41.2524%209.81673%2041.409%2011.7125%2041.0566%2012.8299C40.7693%2013.7211%2040.0253%2014.7005%2039.2419%2015.1901C38.2758%2015.8178%2037.0879%2016.0565%2035.2471%2016.0062L33.7457%2015.9685L33.7067%2011.273L33.6806%206.59015L35.8607%206.64036C38.0539%206.67802%2038.0539%206.69058%2038.7849%207.09233Z'%20fill='white'/%3e%3cpath%20id='Vector_5'%20d='M51.7615%205.10843C51.6571%205.27166%2051.853%205.61063%2052.6624%206.67777C53.041%207.15485%2053.5501%207.87047%2053.8243%208.2471C54.6467%209.4147%2055.6911%2010.846%2055.9783%2011.1974C56.2525%2011.5365%2056.2655%2011.662%2056.2655%2014.537V17.5376H57.1141H57.9627V14.4742C57.9627%2011.4611%2057.9627%2011.3983%2058.263%2011.0468C58.5502%2010.7204%2061.1872%207.17996%2061.618%206.57733C61.7225%206.41412%2061.9835%206.0877%2062.1924%205.82406C62.7146%205.17121%2062.5972%204.98289%2061.618%204.98289C60.7042%204.98289%2060.7564%204.94523%2059.5554%206.57733C57.8322%208.92506%2057.1794%209.75364%2057.0749%209.75364C57.0226%209.75364%2056.8007%209.50258%2056.5919%209.20127C55.9261%208.2471%2053.8895%205.56041%2053.6154%205.2591C53.3934%205.03311%2053.2108%204.98289%2052.5971%204.98289C52.1793%204.98289%2051.8008%205.03311%2051.7615%205.10843Z'%20fill='white'/%3e%3cpath%20id='Vector_6'%20d='M115.758%205.05841C115.707%205.10863%20115.667%207.93343%20115.667%2011.3483V17.5378H116.451H117.234V15.2151V12.8799L117.664%2012.4531C118.434%2011.6998%20119.31%2011.4738%20120.171%2011.8128C120.993%2012.1518%20121.072%2012.4154%20121.15%2015.0896L121.215%2017.475L121.972%2017.5127L122.717%2017.5503V15.19C122.717%2013.897%20122.665%2012.6164%20122.599%2012.3526C122.325%2011.2102%20121.242%2010.3941%20119.884%2010.2812C119.323%2010.2309%20119.048%2010.2937%20118.33%2010.6201C117.86%2010.8336%20117.416%2011.0093%20117.351%2011.0093C117.285%2011.0093%20117.221%209.66594%20117.208%208.02131L117.169%205.04585L116.516%205.00818C116.151%204.98308%20115.811%205.00818%20115.758%205.05841Z'%20fill='white'/%3e%3cpath%20id='Vector_7'%20d='M104.846%205.68595C104.336%206.31369%20104.611%207.14228%20105.38%207.31805C105.668%207.38082%20105.825%207.31805%20106.151%207.00419C106.49%206.66522%20106.543%206.53966%20106.477%206.20068C106.308%205.37209%20105.342%205.07077%20104.846%205.68595Z'%20fill='white'/%3e%3cpath%20id='Vector_8'%20d='M109.505%209.27659L109.465%2010.4442L108.944%2010.507L108.421%2010.5697V11.1347V11.6996L108.97%2011.7373L109.518%2011.775L109.558%2014.2482C109.596%2016.4829%20109.622%2016.7592%20109.857%2017.0605C110.262%2017.5878%20110.902%2017.8263%20111.672%2017.751C112.377%2017.6757%20113.709%2017.1985%20113.709%2017.0228C113.709%2016.9475%20113.355%2016.144%20113.239%2015.9305C113.225%2015.9055%20113.029%2015.9808%20112.808%2016.0812C112.247%2016.3701%20111.398%2016.3449%20111.227%2016.0435C111.15%2015.9055%20111.097%2014.9262%20111.097%2013.7837V11.775L112.247%2011.7373L113.382%2011.6996V11.1347V10.5697L112.273%2010.507L111.163%2010.4442L111.123%209.27659L111.084%208.12156H110.315H109.544L109.505%209.27659Z'%20fill='white'/%3e%3cpath%20id='Vector_9'%20d='M47.9112%2010.369C46.7101%2010.7456%2045.8877%2011.4487%2045.3524%2012.5535C45.0652%2013.1686%2045.013%2013.4197%2045.0652%2014.1228C45.1957%2016.2069%2046.7884%2017.7385%2048.8249%2017.726C50.2219%2017.7135%2051.5013%2016.8848%2052.1801%2015.5541C52.7153%2014.4994%2052.6892%2013.357%2052.1148%2012.3275C51.684%2011.5366%2051.1878%2011.0846%2050.2479%2010.6076C49.6474%2010.3188%2048.4725%2010.1932%2047.9112%2010.369ZM50.013%2012.0639C50.9137%2012.6413%2051.3055%2013.947%2050.8616%2014.9389C50.4568%2015.893%2049.3341%2016.5334%2048.3811%2016.3576C47.4541%2016.1818%2046.4882%2015.0142%2046.4752%2014.0475C46.4752%2013.2064%2047.1539%2012.1768%2047.9765%2011.8128C48.5247%2011.5617%2049.3864%2011.6747%2050.013%2012.0639Z'%20fill='white'/%3e%3cpath%20id='Vector_10'%20d='M64.3088%2010.4567C63.5125%2010.7329%2062.5464%2011.5113%2062.1287%2012.2143C61.7892%2012.7918%2061.75%2012.9676%2061.75%2013.9594C61.75%2015.2274%2061.9067%2015.6167%2062.7422%2016.5206C63.4994%2017.3366%2064.6482%2017.8388%2065.5882%2017.7635C66.9328%2017.6504%2068.2253%2016.7843%2068.8126%2015.579C69.2697%2014.6499%2069.2435%2013.3191%2068.7605%2012.365C67.925%2010.7329%2065.9407%209.87917%2064.3088%2010.4567ZM66.3193%2011.8879C67.22%2012.3273%2067.8858%2013.5326%2067.677%2014.3613C67.3115%2015.8175%2066.0581%2016.6713%2064.8571%2016.2947C63.7083%2015.9305%2063.0817%2014.8508%2063.2513%2013.5577C63.3166%2013.0053%2063.4211%2012.7918%2063.7997%2012.4277C64.6482%2011.6242%2065.4316%2011.4485%2066.3193%2011.8879Z'%20fill='white'/%3e%3cpath%20id='Vector_11'%20d='M73.4461%2010.4443C72.3103%2010.8335%2071.5009%2011.8379%2071.3181%2013.0808C71.2659%2013.495%2071.3181%2013.8466%2071.5401%2014.4241L71.8404%2015.2026L71.4487%2015.529C70.9526%2015.9432%2070.6654%2016.3952%2070.5609%2016.9476C70.4305%2017.5753%2070.8743%2018.429%2071.4748%2018.7429C71.7228%2018.8685%2071.9318%2019.0191%2071.9318%2019.0568C71.9318%2019.107%2071.7097%2019.333%2071.4487%2019.5589C70.9657%2019.9607%2070.9526%2019.9984%2070.9526%2020.8144C70.9526%2021.5802%2070.9917%2021.7058%2071.3312%2022.0447C72.1314%2022.8401%2073.3277%2022.9933%2074.6733%2022.9097C76.1551%2022.8175%2077.6106%2022.4214%2078.1589%2021.392C78.7986%2020.1741%2078.3809%2018.8685%2077.1668%2018.2784C76.6315%2018.0273%2076.3443%2017.9771%2074.6733%2017.9394C73.6288%2017.9269%2072.6236%2017.839%2072.4147%2017.7636C71.7881%2017.5252%2071.7881%2016.7341%2072.4147%2016.3324C72.7149%2016.1441%2072.8456%2016.1441%2073.3286%2016.2571C73.6418%2016.345%2074.2033%2016.4078%2074.5818%2016.4078C76.9056%2016.3952%2078.4331%2013.8843%2077.2059%2012.1015C77.0231%2011.8379%2076.8926%2011.5868%2076.9317%2011.5616C76.9578%2011.5365%2077.2059%2011.4362%2077.4931%2011.3482C77.95%2011.185%2078.0023%2011.1348%2078.0023%2010.7457V10.3187L75.9788%2010.2936C74.5165%2010.2684%2073.8116%2010.3061%2073.4461%2010.4443ZM75.2345%2011.7751C76.527%2012.4279%2076.5793%2014.3865%2075.326%2014.9891C74.5297%2015.3783%2073.3677%2015.0267%2072.9501%2014.2734C72.5061%2013.4574%2072.7019%2012.6163%2073.4983%2011.9634C73.9553%2011.5993%2074.7254%2011.524%2075.2345%2011.7751ZM76.3834%2019.6468C76.9057%2020.2118%2076.8926%2020.7015%2076.3312%2021.2413C75.0779%2022.4466%2072.454%2021.9444%2072.454%2020.5006C72.454%2019.5465%2073.185%2019.1572%2074.8429%2019.1949C75.9657%2019.2326%2076.0179%2019.2451%2076.3834%2019.6468Z'%20fill='white'/%3e%3cpath%20id='Vector_12'%20d='M81.2003%2010.4821C80.3778%2010.6956%2080.3517%2010.7081%2080.3126%2011.135C80.2603%2011.8129%2080.4301%2011.9636%2081.0306%2011.7878C82.0097%2011.5117%2083.0802%2011.474%2083.511%2011.6874C83.981%2011.9134%2084.0724%2012.1017%2084.0724%2012.8424C84.0724%2013.3949%2084.0724%2013.3949%2083.7199%2013.307C83.511%2013.2442%2082.9106%2013.2066%2082.3752%2013.2066C81.2656%2013.2191%2080.5476%2013.4952%2079.9862%2014.1481C79.0985%2015.1651%2079.5163%2016.8474%2080.8218%2017.4751C81.7095%2017.9145%2082.3101%2017.8768%2083.3804%2017.3495C84.2029%2016.9353%2084.2682%2016.9102%2084.4249%2017.111C84.5163%2017.2366%2084.5945%2017.3872%2084.5945%2017.45C84.5945%2017.5002%2084.8165%2017.5379%2085.0906%2017.5127L85.5737%2017.4751L85.6128%2015.0897C85.652%2012.5411%2085.5345%2011.7125%2085.0906%2011.1098C84.4901%2010.2814%2082.9758%2010.0427%2081.2003%2010.4821ZM83.9158%2014.3239C84.0071%2014.3741%2084.0724%2014.713%2084.0724%2015.0772C84.0724%2015.6296%2084.0202%2015.7803%2083.7199%2016.0565C83.1977%2016.5335%2082.3752%2016.7343%2081.853%2016.5335C81.2134%2016.2824%2081.0697%2016.069%2081.0697%2015.4161C81.0697%2014.4118%2081.5006%2014.1229%2082.8452%2014.1857C83.3544%2014.2109%2083.8374%2014.2736%2083.9158%2014.3239Z'%20fill='white'/%3e%3cpath%20id='Vector_13'%20d='M144.257%2010.3689C142.978%2010.7707%20142.038%2011.6369%20141.711%2012.7167C141.281%2014.1604%20141.568%2015.6671%20142.468%2016.5709C143.839%2017.9645%20145.772%2018.1529%20147.546%2017.0857C148.108%2016.7467%20148.122%2016.6211%20147.625%2016.0436L147.338%2015.7172L146.621%2016.0688C146.02%2016.3575%20145.758%2016.4203%20145.21%2016.3827C144.349%2016.3073%20143.553%2015.8176%20143.278%2015.2025C142.86%2014.2358%20142.755%2014.286%20145.797%2014.2483L148.5%2014.2107L148.539%2013.5452C148.604%2012.3525%20147.9%2011.2352%20146.672%2010.6075C146.111%2010.3312%20144.806%2010.1931%20144.257%2010.3689ZM146.215%2011.8378C146.632%2012.1893%20146.999%2012.7544%20146.999%2013.0807C146.999%2013.244%20146.724%2013.269%20145.04%2013.269C143.97%2013.269%20143.082%2013.244%20143.082%2013.2063C143.082%2013.1812%20143.174%2012.9175%20143.291%2012.6413C143.735%2011.5867%20145.353%2011.1473%20146.215%2011.8378Z'%20fill='white'/%3e%3cpath%20id='Vector_14'%20d='M104.831%2014.0222V17.5502L105.589%2017.5125L106.332%2017.4748V14.0222V10.5697L105.589%2010.5321L104.831%2010.4944V14.0222Z'%20fill='white'/%3e%3c/g%3e%3c/svg%3e", S = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%20clip-path='url(%23clip0_0_80)'%3e%3cpath%20id='Vector'%20d='M12%200C12.6%206.2%2017.8%2011.4%2024%2012C17.8%2012.6%2012.6%2017.8%2012%2024C11.4%2017.8%206.2%2012.6%200%2012C6.2%2011.4%2011.4%206.2%2012%200Z'%20fill='%23FAA900'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_80'%3e%3crect%20width='24'%20height='24'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", J = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='360'%20height='360'%20viewBox='0%200%20360%20360'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Firework'%20opacity='0.1'%3e%3cpath%20id='Vector'%20d='M253.8%20180H342'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_2'%20d='M248.4%20205.2L333%20235.8'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_3'%20d='M235.8%20226.8L304.2%20284.4'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_4'%20d='M216%20243L261%20320.4'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_5'%20d='M192.6%20252L208.8%20340.2'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_6'%20d='M167.4%20252L151.2%20340.2'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_7'%20d='M144%20243L99%20320.4'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_8'%20d='M124.2%20226.8L55.8%20284.4'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_9'%20d='M111.6%20205.2L27%20235.8'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_10'%20d='M108%20180H18'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_11'%20d='M111.6%20154.8L27%20124.2'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_12'%20d='M124.2%20133.2L55.8%2075.6'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_13'%20d='M144%20117L99%2039.6'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_14'%20d='M167.4%20108L151.2%2019.8'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_15'%20d='M192.6%20108L208.8%2019.8'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_16'%20d='M216%20117L261%2039.6'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_17'%20d='M235.8%20133.2L304.2%2075.6'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_18'%20d='M248.4%20154.8L333%20124.2'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3c/g%3e%3c/svg%3e", n2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='320'%20height='320'%20viewBox='0%200%20320%20320'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Firework'%20opacity='0.12'%3e%3cpath%20id='Vector'%20d='M225.6%20160H304'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_2'%20d='M220.8%20182.4L296%20209.6'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_3'%20d='M209.6%20201.6L270.4%20252.8'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_4'%20d='M192%20216L232%20284.8'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_5'%20d='M171.2%20224L185.6%20302.4'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_6'%20d='M148.8%20224L134.4%20302.4'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_7'%20d='M128%20216L88%20284.8'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_8'%20d='M110.4%20201.6L49.5996%20252.8'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_9'%20d='M99.2%20182.4L24%20209.6'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_10'%20d='M96%20160H16'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_11'%20d='M99.2%20137.6L24%20110.4'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_12'%20d='M110.4%20118.4L49.5996%2067.2'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_13'%20d='M128%20104L88%2035.2'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_14'%20d='M148.8%2096L134.4%2017.6'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_15'%20d='M171.2%2096L185.6%2017.6'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_16'%20d='M192%20104L232%2035.2'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_17'%20d='M209.6%20118.4L270.4%2067.2'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3cpath%20id='Vector_18'%20d='M220.8%20137.6L296%20110.4'%20stroke-width='1.5'%20stroke-linecap='round'%20stroke='%23CFE0E7'/%3e%3c/g%3e%3c/svg%3e", e2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='560'%20height='340'%20viewBox='0%200%20560%20340'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%3e%3cpath%20id='Vector'%20d='M155.86%2027.5845L143.172%2021.8369C141.42%2021.0433%20139.338%2021.7796%20138.521%2023.4814C137.704%2025.1833%20138.462%2027.2062%20140.214%2027.9998L152.902%2033.7474C154.654%2034.541%20156.736%2033.8047%20157.553%2032.1029C158.37%2030.401%20157.612%2028.3781%20155.86%2027.5845Z'%20fill='white'%20fill-opacity='0.8'/%3e%3cpath%20id='Vector_2'%20d='M245%2073.1C247.899%2073.1%20250.25%2070.8167%20250.25%2068C250.25%2065.1833%20247.899%2062.9%20245%2062.9C242.101%2062.9%20239.75%2065.1833%20239.75%2068C239.75%2070.8167%20242.101%2073.1%20245%2073.1Z'%20fill='%23FAA900'/%3e%3cpath%20id='Vector_3'%20d='M339.5%2045.7779L334.25%2036.9445C333.284%2035.3183%20331.143%2034.7611%20329.469%2035.7C327.795%2036.6389%20327.221%2038.7183%20328.188%2040.3445L333.438%2049.1779C334.404%2050.8041%20336.545%2051.3613%20338.219%2050.4224C339.893%2049.4835%20340.466%2047.4041%20339.5%2045.7779Z'%20fill='%233FB8B0'/%3e%3cpath%20id='Vector_4'%20d='M437.5%2028.05C439.916%2028.05%20441.875%2026.1472%20441.875%2023.8C441.875%2021.4528%20439.916%2019.55%20437.5%2019.55C435.084%2019.55%20433.125%2021.4528%20433.125%2023.8C433.125%2026.1472%20435.084%2028.05%20437.5%2028.05Z'%20fill='white'%20fill-opacity='0.8'/%3e%3cpath%20id='Vector_5'%20d='M518.749%2071.9772L509.75%2082.3954C508.507%2083.8339%20508.7%2085.9785%20510.181%2087.1855C511.662%2088.3925%20513.87%2088.2049%20515.112%2086.7664L524.111%2076.3482C525.354%2074.9097%20525.16%2072.7652%20523.68%2071.5582C522.199%2070.3512%20519.991%2070.5388%20518.749%2071.9772Z'%20fill='%23FAA900'/%3e%3cpath%20id='Vector_6'%20d='M188.787%20155.362L178.447%20153.59C176.543%20153.264%20174.728%20154.499%20174.392%20156.348C174.057%20158.198%20175.328%20159.961%20177.231%20160.287L187.572%20162.058C189.475%20162.384%20191.291%20161.15%20191.626%20159.3C191.962%20157.451%20190.691%20155.688%20188.787%20155.362Z'%20fill='%23FAA900'%20fill-opacity='0.8'/%3e%3cpath%20id='Vector_7'%20d='M401.445%20164.186L388.289%20168.837C386.473%20169.479%20385.536%20171.43%20386.197%20173.195C386.858%20174.959%20388.867%20175.869%20390.683%20175.227L403.839%20170.576C405.655%20169.933%20406.592%20167.982%20405.931%20166.218C405.269%20164.453%20403.261%20163.543%20401.445%20164.186Z'%20fill='white'%20fill-opacity='0.7'/%3e%3cpath%20id='Vector_8'%20d='M525%20226.1C527.899%20226.1%20530.25%20223.817%20530.25%20221C530.25%20218.183%20527.899%20215.9%20525%20215.9C522.101%20215.9%20519.75%20218.183%20519.75%20221C519.75%20223.817%20522.101%20226.1%20525%20226.1Z'%20fill='%23FAA900'/%3e%3cpath%20id='Vector_9'%20d='M114.899%20298.617L107.475%20291.404C106.108%20290.076%20103.892%20290.076%20102.525%20291.404C101.158%20292.732%20101.158%20294.885%20102.525%20296.212L109.95%20303.425C111.317%20304.753%20113.533%20304.753%20114.899%20303.425C116.266%20302.097%20116.266%20299.944%20114.899%20298.617Z'%20fill='white'%20fill-opacity='0.7'/%3e%3cpath%20id='Vector_10'%20d='M297.5%20258.4C299.433%20258.4%20301%20256.878%20301%20255C301%20253.122%20299.433%20251.6%20297.5%20251.6C295.567%20251.6%20294%20253.122%20294%20255C294%20256.878%20295.567%20258.4%20297.5%20258.4Z'%20fill='%23FAA900'/%3e%3cpath%20id='Vector_11'%20d='M448.968%20298.199L440.367%20304.05C438.784%20305.127%20438.399%20307.247%20439.508%20308.785C440.616%20310.323%20442.799%20310.697%20444.382%20309.62L452.983%20303.77C454.567%20302.693%20454.951%20300.572%20453.843%20299.034C452.734%20297.496%20450.552%20297.122%20448.968%20298.199Z'%20fill='%233FB8B0'/%3e%3cpath%20id='Vector_12'%20d='M210%20204C220.5%20190.4%20234.5%20190.4%20245%20204C255.5%20217.6%20269.5%20217.6%20280%20204'%20stroke-width='2'%20stroke-linecap='round'%20stroke='%23FAA900'/%3e%3c/g%3e%3c/svg%3e", t2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='95.826'%20height='56'%20viewBox='0%200%2095.826%2056'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20id='Tag%20shape'%20d='M17.4237%203.05743C18.9404%201.1271%2021.2594%208.11523e-08%2023.7143%207.80668e-08L85.826%200C91.349%200%2095.826%204.477%2095.826%2010V46C95.826%2051.523%2091.349%2056%2085.826%2056H23.7143C21.2594%2056%2018.9404%2054.8729%2017.4237%2052.9426L1.70945%2032.9426C-0.569819%2030.0417%20-0.569816%2025.9583%201.70945%2023.0574L17.4237%203.05743Z'%20fill='%23FAA900'/%3e%3c/svg%3e", i2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='84.8413'%20height='46'%20viewBox='0%200%2084.8413%2046'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20id='Tag%20shape'%20d='M13.4391%203.06953C14.9554%201.13204%2017.2788%200%2019.7391%200H76.8413C81.2593%200%2084.8413%203.582%2084.8413%208V38C84.8413%2042.418%2081.2593%2046%2076.8413%2046H19.7391C17.2788%2046%2014.9554%2044.868%2013.4391%2042.9305L1.69996%2027.9305C-0.566654%2025.0342%20-0.566653%2020.9658%201.69996%2018.0695L13.4391%203.06953Z'%20fill='%23FAA900'/%3e%3c/svg%3e", r2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='10'%20height='10'%20viewBox='0%200%2010%2010'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20id='Hole'%20cx='5'%20cy='5'%20r='5'%20fill='white'/%3e%3c/svg%3e", o2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%3e%3cpath%20id='Vector'%20d='M6.5%205H17.5C19.1569%205%2020.5%206.34315%2020.5%208V17C20.5%2018.6569%2019.1569%2020%2017.5%2020H6.5C4.84315%2020%203.5%2018.6569%203.5%2017V8C3.5%206.34315%204.84315%205%206.5%205Z'%20stroke-width='1.8'%20stroke='%23003A67'/%3e%3cpath%20id='Vector_2'%20d='M3.5%2010H20.5M8%203V7M16%203V7'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke='%23003A67'/%3e%3c/g%3e%3c/svg%3e", a2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%3e%3cpath%20id='Vector'%20d='M12%203L19%206V11.5C19%2016%2016%2019.5%2012%2021C8%2019.5%205%2016%205%2011.5V6L12%203Z'%20stroke-width='1.8'%20stroke-linejoin='round'%20stroke='%23003A67'/%3e%3cpath%20id='Vector_2'%20d='M8.5%2012L11%2014.5L15.5%209.5'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23003A67'/%3e%3c/g%3e%3c/svg%3e", s2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%3e%3cpath%20id='Vector'%20d='M10%202.5L15.8333%205V9.58333C15.8333%2013.3333%2013.3333%2016.25%2010%2017.5C6.66667%2016.25%204.16667%2013.3333%204.16667%209.58333V5L10%202.5Z'%20stroke-width='1.8'%20stroke-linejoin='round'%20stroke='white'/%3e%3cpath%20id='Vector_2'%20d='M7.08333%2010L9.16667%2012.0833L12.9167%207.91667'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='white'/%3e%3c/g%3e%3c/svg%3e", d2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%3e%3cpath%20id='Vector'%20d='M11.8235%201L14.0588%207.65946L20.6471%209.91892L14.0588%2012.1784L11.8235%2018.8378L9.58824%2012.1784L3%209.91892L9.58824%207.65946L11.8235%201ZM19.4706%2015.8649L20.4118%2018.4811L23%2019.4324L20.4118%2020.3838L19.4706%2023L18.5294%2020.3838L15.9412%2019.4324L18.5294%2018.4811L19.4706%2015.8649Z'%20fill='%23FAA900'/%3e%3c/g%3e%3c/svg%3e", p2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%3e%3cpath%20id='Vector'%20d='M5%2013.3333V9.16667C5%207.84058%205.52678%206.56881%206.46447%205.63113C7.40215%204.69345%208.67392%204.16667%2010%204.16667C11.3261%204.16667%2012.5979%204.69345%2013.5355%205.63113C14.4732%206.56881%2015%207.84058%2015%209.16667V13.3333L16.25%2015H3.75L5%2013.3333Z'%20stroke-width='1.8'%20stroke-linejoin='round'%20stroke='white'/%3e%3cpath%20id='Vector_2'%20d='M8.33333%2017.0833C8.33333%2017.5254%208.50893%2017.9493%208.82149%2018.2618C9.13405%2018.5744%209.55797%2018.75%2010%2018.75C10.442%2018.75%2010.8659%2018.5744%2011.1785%2018.2618C11.4911%2017.9493%2011.6667%2017.5254%2011.6667%2017.0833'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke='white'/%3e%3c/g%3e%3c/svg%3e", l2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='237'%20height='237'%20viewBox='0%200%20237%20237'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Vector'%20opacity='0.3'%3e%3cpath%20d='M177.374%2019.0758C175.067%2012.4532%20172.578%207.11748%20170.896%203.80919C169.335%200.737907%20165.824%20-0.716498%20162.549%200.351855C159.017%201.50307%20153.478%203.51803%20147.158%206.57312C150.973%2011.1831%20154.858%2016.5544%20158.24%2022.5396C164.86%2020.6927%20171.399%2019.6378%20177.374%2019.0758Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M89.8417%206.57265C83.521%203.51757%2077.9825%201.5026%2074.4506%200.351392C71.1752%20-0.716961%2067.6646%200.737444%2066.1037%203.80873C64.4216%207.11748%2061.9326%2012.4532%2059.6251%2019.0758C65.6001%2019.6378%2072.1403%2020.6927%2078.7601%2022.5392C82.142%2016.554%2086.027%2011.1826%2089.8417%206.57265Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M6.57265%2089.8417C11.1849%2086.0247%2016.5591%2082.1383%2022.547%2078.755C20.7047%2072.1278%2019.653%2065.5797%2019.0906%2059.6195C12.4611%2061.9285%207.11979%2064.4202%203.80873%2066.1037C0.737444%2067.6646%20-0.716961%2071.1752%200.351392%2074.4506C1.5026%2077.9825%203.51803%2083.5214%206.57265%2089.8417Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M0.351855%20162.549C-0.716498%20165.824%200.737906%20169.335%203.80919%20170.896C7.12072%20172.579%2012.462%20175.071%2019.0916%20177.38C19.654%20171.42%2020.7057%20164.871%2022.5475%20158.245C16.5586%20154.861%2011.1849%20150.974%206.57265%20147.158C3.51757%20153.479%201.5026%20159.017%200.351855%20162.549Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M59.6256%20217.924C61.9331%20224.546%2064.4221%20229.882%2066.1042%20233.19C67.6651%20236.262%2071.1756%20237.716%2074.451%20236.648C77.9829%20235.497%2083.5219%20233.482%2089.8422%20230.426C86.027%20225.817%2082.1425%20220.446%2078.7606%20214.46C72.1403%20216.307%2065.6006%20217.362%2059.6256%20217.924Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M147.158%20230.427C153.479%20233.482%20159.017%20235.497%20162.549%20236.648C165.824%20237.717%20169.335%20236.262%20170.896%20233.191C172.578%20229.882%20175.067%20224.546%20177.374%20217.925C171.399%20217.363%20164.86%20216.308%20158.24%20214.461C154.858%20220.446%20150.973%20225.817%20147.158%20230.427Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M230.427%20147.158C225.815%20150.975%20220.441%20154.861%20214.453%20158.245C216.295%20164.871%20217.347%20171.419%20217.909%20177.38C224.538%20175.071%20229.88%20172.579%20233.191%20170.895C236.262%20169.335%20237.717%20165.824%20236.648%20162.549C235.497%20159.017%20233.482%20153.478%20230.427%20147.158Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M236.648%2074.4506C237.717%2071.1752%20236.262%2067.6646%20233.191%2066.1037C229.879%2064.4202%20224.538%2061.9285%20217.909%2059.6195C217.347%2065.5802%20216.295%2072.1283%20214.453%2078.755C220.441%2082.1383%20225.815%2086.0247%20230.427%2089.8417C233.482%2083.5214%20235.497%2077.9825%20236.648%2074.4506Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M118.502%20199.672C106.791%20207.09%2095.5895%20210.252%2094.0642%20210.662C93.6495%20210.774%2093.2306%20210.87%2092.8093%20210.956C100.115%20222.639%20109.402%20231.376%20113.977%20235.31C115.288%20236.437%20116.894%20237%20118.5%20237C120.106%20237%20121.713%20236.437%20123.023%20235.31C127.597%20231.376%20136.884%20222.639%20144.19%20210.956C143.768%20210.87%20143.348%20210.773%20142.931%20210.661C141.396%20210.247%20130.192%20207.071%20118.502%20199.672Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M200.945%20166.392C199.576%20167.181%20189.416%20172.863%20175.898%20175.897C172.864%20189.422%20167.179%20199.579%20166.391%20200.947C166.175%20201.321%20165.947%20201.685%20165.71%20202.042C179.137%20205.138%20191.882%20204.749%20197.899%20204.296C199.622%20204.166%20201.156%20203.428%20202.292%20202.292C203.428%20201.156%20204.166%20199.622%20204.295%20197.899C204.749%20191.882%20205.137%20179.137%20202.042%20165.709C201.685%20165.946%20201.321%20166.176%20200.945%20166.392Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M36.0537%2070.6081C37.4239%2069.8189%2047.5844%2064.1365%2061.1022%2061.1017C64.1369%2047.5839%2069.8189%2037.4244%2070.6072%2036.0556C70.8234%2035.6807%2071.0525%2035.3159%2071.2895%2034.9576C57.8624%2031.8623%2045.1172%2032.2511%2039.1005%2032.7038C35.6547%2032.9639%2032.9639%2035.6538%2032.7038%2039.1014C32.2506%2045.1181%2031.8623%2057.8633%2034.9576%2071.2909C35.315%2071.0544%2035.6783%2070.8243%2036.0537%2070.6081Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M235.31%20123.023C236.437%20121.712%20237%20120.106%20237%20118.5C237%20116.894%20236.437%20115.287%20235.31%20113.977C231.376%20109.402%20222.638%20100.115%20210.954%2092.8084C210.869%2093.2287%20210.774%2093.649%20210.662%2094.0675C210.252%2095.5913%20207.088%20106.793%20199.673%20118.5C207.086%20130.204%20210.252%20141.406%20210.662%20142.931C210.775%20143.35%20210.869%20143.77%20210.955%20144.191C222.639%20136.885%20231.376%20127.598%20235.31%20123.023Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M26.3377%2094.0684C26.2252%2093.6495%2026.1307%2093.2292%2026.0451%2092.8089C14.3613%20100.115%205.62373%20109.402%201.68961%20113.977C-0.562818%20116.597%20-0.563744%20120.402%201.69007%20123.024C5.62419%20127.598%2014.3617%20136.886%2026.0456%20144.192C26.1312%20143.771%2026.2256%20143.35%2026.3386%20142.931C26.7464%20141.412%2029.9065%20130.211%2037.3272%20118.499C29.9135%20106.795%2026.7482%2095.5936%2026.3377%2094.0684Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M166.393%2036.0561C167.18%2037.4216%20172.864%2047.5779%20175.899%2061.1022C189.413%2064.1364%20199.573%2069.8175%20200.943%2070.6058C201.319%2070.8229%20201.684%2071.0539%20202.042%2071.2909C205.138%2057.8629%20204.749%2045.1176%20204.296%2039.1005C204.166%2037.3772%20203.429%2035.8431%20202.293%2034.7072C201.157%2033.5713%20199.622%2032.8334%20197.899%2032.7038C191.883%2032.2506%20179.138%2031.8618%20165.711%2034.9572C165.947%2035.3154%20166.177%2035.6807%20166.393%2036.0561Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M70.6063%20200.943C69.818%20199.575%2064.1364%20189.415%2061.1017%20175.898C47.5876%20172.864%2037.4267%20167.183%2036.0574%20166.394C35.6811%20166.177%2035.3164%20165.947%2034.9581%20165.709C31.8623%20179.137%2032.2511%20191.882%2032.7043%20197.9C32.9644%20201.345%2035.6543%20204.036%2039.1019%20204.296C45.1185%20204.749%2057.8647%20205.138%2071.2927%20202.042C71.0534%20201.682%2070.8224%20201.317%2070.6063%20200.943Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M118.497%2037.3281C130.208%2029.9098%20141.41%2026.7473%20142.935%2026.3372C143.35%2026.2256%20143.769%2026.1289%20144.19%2026.0433C136.884%2014.3603%20127.597%205.62373%20123.023%201.68961C120.402%20-0.562818%20116.598%20-0.563744%20113.976%201.69007C109.402%205.62373%20100.115%2014.3608%2092.8093%2026.0433C93.2315%2026.1294%2093.6513%2026.2261%2094.0679%2026.3381C95.6047%2026.7524%20106.809%2029.9302%20118.497%2037.3281Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M118.5%20139.33C130.004%20139.33%20139.33%20130.004%20139.33%20118.5C139.33%20106.996%20130.004%2097.6697%20118.5%2097.6697C106.996%2097.6697%2097.6697%20106.996%2097.6697%20118.5C97.6697%20130.004%20106.996%20139.33%20118.5%20139.33Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M154.359%20194.013C154.738%20193.356%20162.505%20179.691%20163.746%20163.746C179.691%20162.504%20193.356%20154.738%20194.013%20154.36C196.74%20152.788%20198.07%20149.579%20197.252%20146.539C197.055%20145.807%20192.885%20130.653%20182.488%20118.5C192.885%20106.347%20197.055%2091.1929%20197.252%2090.4606C198.069%2087.4213%20196.74%2084.2116%20194.013%2082.6401C193.356%2082.2619%20179.691%2074.4941%20163.746%2073.254C162.505%2057.3088%20154.738%2043.6438%20154.36%2042.9869C152.788%2040.2596%20149.579%2038.9297%20146.539%2039.7481C145.807%2039.9448%20130.653%2044.1155%20118.5%2054.5125C106.347%2044.1159%2091.1929%2039.9453%2090.4611%2039.7481C87.4213%2038.9302%2084.2116%2040.26%2082.6405%2042.9874C82.2619%2043.6442%2074.4955%2057.3093%2073.254%2073.254C57.3088%2074.4955%2043.6438%2082.2623%2042.9874%2082.6405C40.2596%2084.212%2038.9302%2087.4217%2039.7481%2090.4611C39.9448%2091.1929%2044.1155%20106.348%2054.5125%20118.5C44.1155%20130.653%2039.9448%20145.807%2039.7481%20146.539C38.9306%20149.579%2040.2596%20152.788%2042.9874%20154.36C43.6442%20154.738%2057.3088%20162.505%2073.254%20163.747C74.4955%20179.691%2082.2623%20193.356%2082.6405%20194.013C83.426%20195.377%2084.6212%20196.391%2086.0002%20196.963C87.3791%20197.534%2088.9409%20197.662%2090.4611%20197.252C91.1929%20197.056%20106.347%20192.885%20118.5%20182.488C130.653%20192.885%20145.808%20197.055%20146.539%20197.253C149.579%20198.07%20152.788%20196.74%20154.359%20194.013ZM118.5%20153.217C99.3569%20153.217%2083.783%20137.643%2083.783%20118.5C83.783%2099.3569%2099.3569%2083.783%20118.5%2083.783C137.643%2083.783%20153.217%2099.3569%20153.217%20118.5C153.217%20137.643%20137.643%20153.217%20118.5%20153.217Z'%20fill='%23CFE0E7'/%3e%3c/g%3e%3c/svg%3e", c2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='841'%20height='841'%20viewBox='0%200%20841%20841'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Vector'%20opacity='0.3'%3e%3cpath%20d='M629.418%2067.691C621.229%2044.1906%20612.397%2025.2565%20606.428%2013.517C600.889%202.61848%20588.432%20-2.54251%20576.809%201.24857C564.276%205.33367%20544.621%2012.4838%20522.193%2023.3249C535.731%2039.6833%20549.517%2058.7438%20561.518%2079.9824C585.009%2073.4285%20608.215%2069.6851%20629.418%2067.691Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M318.805%2023.3232C296.376%2012.4822%20276.723%205.33202%20264.19%201.24692C252.567%20-2.54415%20240.109%202.61684%20234.571%2013.5154C228.602%2025.2565%20219.769%2044.1906%20211.581%2067.691C232.784%2069.6851%20255.992%2073.4285%20279.482%2079.9808C291.483%2058.7422%20305.269%2039.6817%20318.805%2023.3232Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M23.3232%20318.806C39.6899%20305.261%2058.7603%20291.47%2080.0087%20279.464C73.4712%20255.947%2069.7393%20232.711%2067.7435%20211.561C44.2185%20219.755%2025.2647%20228.597%2013.5154%20234.571C2.61684%20240.109%20-2.54415%20252.567%201.24692%20264.19C5.33202%20276.723%2012.4838%20296.378%2023.3232%20318.806Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M1.24857%20576.809C-2.54251%20588.432%202.61848%20600.889%2013.517%20606.428C25.268%20612.402%2044.2218%20621.244%2067.7468%20629.437C69.7426%20608.287%2073.4745%20585.05%2080.0103%20561.535C58.7586%20549.529%2039.6899%20535.736%2023.3232%20522.193C12.4822%20544.623%205.33202%20564.276%201.24857%20576.809Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M211.583%20773.309C219.771%20796.808%20228.603%20815.742%20234.572%20827.482C240.111%20838.38%20252.568%20843.541%20264.191%20839.75C276.724%20835.665%20296.379%20828.515%20318.807%20817.674C305.269%20801.315%20291.484%20782.256%20279.484%20761.018C255.992%20767.572%20232.785%20771.315%20211.583%20773.309Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M522.193%20817.675C544.623%20828.516%20564.276%20835.667%20576.809%20839.752C588.432%20843.543%20600.889%20838.382%20606.428%20827.483C612.397%20815.742%20621.229%20796.808%20629.418%20773.311C608.215%20771.317%20585.009%20767.573%20561.518%20761.021C549.516%20782.256%20535.731%20801.317%20522.193%20817.675Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M817.677%20522.193C801.31%20535.738%20782.24%20549.529%20760.99%20561.535C767.527%20585.05%20771.259%20608.286%20773.255%20629.436C796.78%20621.242%20815.734%20612.4%20827.483%20606.426C838.382%20600.888%20843.543%20588.43%20839.752%20576.807C835.667%20564.276%20828.516%20544.621%20817.677%20522.193Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M839.752%20264.19C843.543%20252.567%20838.382%20240.109%20827.483%20234.571C815.732%20228.597%20796.778%20219.755%20773.255%20211.561C771.259%20232.713%20767.527%20255.949%20760.99%20279.464C782.24%20291.47%20801.309%20305.261%20817.675%20318.806C828.516%20296.378%20835.667%20276.723%20839.752%20264.19Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M420.508%20708.539C378.952%20734.865%20339.201%20746.085%20333.789%20747.54C332.317%20747.936%20330.831%20748.278%20329.336%20748.583C355.261%20790.041%20388.214%20821.044%20404.45%20835.005C409.101%20839.003%20414.8%20841%20420.499%20841C426.199%20841%20431.9%20839.001%20436.551%20835.003C452.783%20821.043%20485.738%20790.041%20511.663%20748.583C510.165%20748.278%20508.673%20747.935%20507.195%20747.537C501.748%20746.067%20461.988%20734.797%20420.508%20708.539Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M713.058%20590.447C708.199%20593.245%20672.148%20613.407%20624.179%20624.176C613.411%20672.169%20593.24%20708.211%20590.441%20713.066C589.677%20714.393%20588.866%20715.684%20588.025%20716.952C635.673%20727.936%20680.898%20726.556%20702.248%20724.948C708.363%20724.487%20713.807%20721.868%20717.838%20717.839C721.869%20713.808%20724.487%20708.363%20724.947%20702.248C726.555%20680.898%20727.935%20635.671%20716.951%20588.021C715.683%20588.862%20714.392%20589.679%20713.058%20590.447Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M127.938%20250.555C132.8%20247.754%20168.854%20227.59%20216.823%20216.821C227.591%20168.853%20247.754%20132.801%20250.551%20127.944C251.318%20126.614%20252.131%20125.319%20252.972%20124.048C205.326%20113.064%20160.099%20114.444%20138.749%20116.05C126.522%20116.973%20116.973%20126.518%20116.05%20138.752C114.442%20160.103%20113.064%20205.329%20124.048%20252.977C125.316%20252.138%20126.605%20251.322%20127.938%20250.555Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M835.005%20436.551C839.003%20431.899%20841%20426.201%20841%20420.501C841%20414.801%20839.001%20409.1%20835.003%20404.45C821.043%20388.216%20790.037%20355.259%20748.577%20329.333C748.273%20330.824%20747.938%20332.316%20747.539%20333.801C746.085%20339.208%20734.856%20378.957%20708.544%20420.501C734.848%20462.034%20746.083%20501.782%20747.539%20507.195C747.94%20508.681%20748.275%20510.173%20748.579%20511.666C790.039%20485.741%20821.044%20452.786%20835.005%20436.551Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M93.4598%20333.804C93.0606%20332.317%2092.7255%20330.826%2092.4217%20329.334C50.9613%20355.259%2019.9559%20388.216%205.99563%20404.45C-1.99717%20413.748%20-2.00046%20427.249%205.99727%20436.552C19.9576%20452.786%2050.9629%20485.743%2092.4233%20511.667C92.7272%20510.174%2093.0623%20508.681%2093.4631%20507.193C94.9102%20501.802%20106.124%20462.057%20132.456%20420.496C106.149%20378.963%2094.9167%20339.216%2093.4598%20333.804Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M590.449%20127.946C593.241%20132.791%20613.411%20168.831%20624.181%20216.823C672.136%20227.59%20708.191%20247.749%20713.05%20250.546C714.387%20251.317%20715.679%20252.136%20716.952%20252.977C727.938%20205.328%20726.558%20160.101%20724.95%20138.749C724.488%20132.634%20721.872%20127.19%20717.841%20123.159C713.81%20119.128%20708.365%20116.51%20702.25%20116.05C680.901%20114.442%20635.674%20113.062%20588.028%20124.046C588.867%20125.318%20589.682%20126.614%20590.449%20127.946Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M250.548%20713.05C247.751%20708.196%20227.59%20672.144%20216.821%20624.178C168.866%20613.411%20132.809%20593.251%20127.951%20590.454C126.615%20589.683%20125.321%20588.866%20124.05%20588.023C113.064%20635.673%20114.444%20680.899%20116.052%20702.251C116.975%20714.479%20126.52%20724.027%20138.754%20724.95C160.104%20726.558%20205.334%20727.938%20252.984%20716.952C252.135%20715.674%20251.315%20714.378%20250.548%20713.05Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M420.489%20132.46C462.045%20106.136%20501.797%2094.9135%20507.21%2093.4581C508.681%2093.0623%20510.168%2092.719%20511.661%2092.4151C485.736%2050.958%20452.783%2019.9559%20436.549%205.99563C427.25%20-1.99717%20413.75%20-2.00046%20404.446%205.99727C388.214%2019.9559%20355.261%2050.9596%20329.336%2092.4151C330.834%2092.7206%20332.324%2093.0639%20333.802%2093.4614C339.256%2094.9315%20379.016%20106.208%20420.489%20132.46Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M420.499%20494.415C461.322%20494.415%20494.415%20461.322%20494.415%20420.499C494.415%20379.677%20461.322%20346.583%20420.499%20346.583C379.677%20346.583%20346.583%20379.677%20346.583%20420.499C346.583%20461.322%20379.677%20494.415%20420.499%20494.415Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M547.747%20688.458C549.09%20686.128%20576.651%20637.639%20581.057%20581.057C637.639%20576.65%20686.128%20549.09%20688.458%20547.748C698.137%20542.174%20702.856%20530.784%20699.953%20519.997C699.255%20517.4%20684.456%20463.624%20647.562%20420.499C684.456%20377.375%20699.255%20323.6%20699.953%20321.002C702.854%20310.216%20698.138%20298.827%20688.458%20293.25C686.128%20291.908%20637.637%20264.344%20581.057%20259.944C576.651%20203.362%20549.09%20154.871%20547.748%20152.54C542.174%20142.862%20530.784%20138.143%20519.997%20141.047C517.4%20141.745%20463.624%20156.545%20420.499%20193.439C377.373%20156.546%20323.6%20141.747%20321.003%20141.047C310.216%20138.145%20298.827%20142.864%20293.252%20152.542C291.908%20154.873%20264.349%20203.363%20259.944%20259.944C203.362%20264.349%20154.871%20291.91%20152.542%20293.252C142.862%20298.828%20138.145%20310.218%20141.047%20321.003C141.745%20323.6%20156.545%20377.377%20193.439%20420.501C156.545%20463.625%20141.745%20517.4%20141.047%20519.999C138.146%20530.784%20142.862%20542.174%20152.542%20547.75C154.873%20549.092%20203.362%20576.655%20259.944%20581.058C264.349%20637.639%20291.91%20686.129%20293.252%20688.46C296.039%20693.301%20300.28%20696.9%20305.174%20698.927C310.067%20700.954%20315.609%20701.407%20321.003%20699.955C323.6%20699.257%20377.375%20684.457%20420.501%20647.563C463.625%20684.457%20517.402%20699.255%20519.999%20699.957C530.784%20702.856%20542.172%20698.137%20547.747%20688.458ZM420.499%20543.693C352.57%20543.693%20297.306%20488.428%20297.306%20420.499C297.306%20352.57%20352.57%20297.306%20420.499%20297.306C488.428%20297.306%20543.693%20352.57%20543.693%20420.499C543.693%20488.428%20488.428%20543.693%20420.499%20543.693Z'%20fill='%23CFE0E7'/%3e%3c/g%3e%3c/svg%3e", _2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='14'%20height='14'%20viewBox='0%200%2014%2014'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20id='&%23239;&%23128;&%23151;'%20d='M7%2014C3.11719%2014%200%2010.8828%200%207C0%203.14453%203.11719%200%207%200C10.8555%200%2014%203.14453%2014%207C14%2010.8828%2010.8555%2014%207%2014ZM6.34375%207C6.34375%207.21875%206.45312%207.4375%206.61719%207.54688L9.24219%209.29688C9.54297%209.51562%209.95312%209.43359%2010.1445%209.13281C10.3633%208.83203%2010.2812%208.42188%209.98047%208.20312L7.65625%206.67188V3.28125C7.65625%202.92578%207.35547%202.625%206.97266%202.625C6.61719%202.625%206.31641%202.92578%206.31641%203.28125L6.34375%207Z'%20fill='white'/%3e%3c/svg%3e", C2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='16_star'%3e%3cpath%20id='Vector'%20d='M14.8512%206.55066L11.7834%209.54115L12.5079%2013.7649C12.5394%2013.9496%2012.4636%2014.1362%2012.3119%2014.2465C12.2262%2014.3091%2012.1242%2014.3406%2012.0223%2014.3406C11.944%2014.3406%2011.8652%2014.3219%2011.7933%2014.284L8%2012.2898L4.20722%2014.2835C4.04174%2014.3711%203.8403%2014.3569%203.68861%2014.2461C3.53692%2014.1357%203.46107%2013.9491%203.49259%2013.7644L4.21707%209.54066L1.14876%206.55066C1.0148%206.41965%200.966041%206.22363%201.02416%206.04584C1.08227%205.86805%201.23643%205.73753%201.4221%205.71044L5.66208%205.09481L7.55822%201.25229C7.7242%200.915905%208.2758%200.915905%208.44178%201.25229L10.3379%205.09481L14.5779%205.71044C14.7636%205.73753%2014.9177%205.86755%2014.9758%206.04584C15.034%206.22413%2014.9852%206.41916%2014.8512%206.55066Z'%20fill='%23E7937B'/%3e%3c/g%3e%3c/svg%3e", h2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='14.8833'%20height='15.9941'%20viewBox='0%200%2014.8833%2015.9941'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='_09.yoga'%3e%3cpath%20id='Vector'%20d='M4.86408%209.35003C4.78908%209.46253%204.73908%209.52815%204.7047%209.5969C4.27033%2010.5%203.60158%2011.2094%202.86408%2011.8657C2.5297%2012.1625%202.20158%2012.4719%201.87345%2012.7782C1.39533%2013.2219%200.773454%2013.2125%200.326579%2012.7594C-0.110921%2012.3125%20-0.110921%2011.6907%200.339079%2011.2313C0.935954%2010.6219%201.55158%2010.0313%202.13908%209.41878C2.37033%209.17815%202.57033%208.91253%202.7422%208.62815C3.32033%207.65315%203.88283%206.66878%204.43908%205.68128C4.72033%205.1844%205.16095%204.9219%205.69533%204.8219C6.92658%204.59065%208.16096%204.58128%209.38283%204.89378C9.86721%205.01878%2010.2328%205.2969%2010.4828%205.7469C11.011%206.6969%2011.5828%207.62503%2012.0985%208.58128C12.386%209.11253%2012.8235%209.49378%2013.2297%209.9094C13.6766%2010.3657%2014.136%2010.8094%2014.5828%2011.2657C14.9922%2011.6844%2014.9797%2012.3125%2014.5672%2012.7438C14.1547%2013.175%2013.5203%2013.2375%2013.0922%2012.8469C12.436%2012.2469%2011.7953%2011.6282%2011.1485%2011.0157C10.7235%2010.6094%2010.4641%2010.0875%2010.1735%209.58753C10.136%209.52503%2010.0953%209.46565%2010.0328%209.36253C10.011%209.45315%209.99533%209.49378%209.99533%209.5344C9.95158%2010.4094%209.91721%2011.2813%209.86721%2012.1563C9.85783%2012.3407%209.90471%2012.4219%2010.0922%2012.4719C10.8578%2012.675%2011.6078%2012.925%2012.3766%2013.1094C13.3297%2013.3375%2013.7578%2014.7375%2013.1891%2015.5032C12.8297%2015.9844%2012.3141%2016.0594%2011.7703%2015.95C10.3891%2015.675%209.01408%2015.3782%207.63908%2015.0938C7.5047%2015.0688%207.37033%2015.0688%207.23595%2015.0938C5.86408%2015.375%204.49533%2015.6657%203.12658%2015.9438C2.93283%2015.9813%202.73283%2015.9875%202.53595%2015.9688C1.81095%2015.8969%201.3547%2015.2813%201.43595%2014.5032C1.5172%2013.7407%201.89845%2013.2875%202.63595%2013.0782C3.37345%2012.8688%204.09845%2012.6594%204.8297%2012.4563C4.96095%2012.4188%205.0172%2012.3625%205.00783%2012.2188C4.96095%2011.3063%204.92345%2010.3938%204.88283%209.4844C4.88595%209.46253%204.87658%209.43753%204.86408%209.35003Z'%20fill='%23A6A6A6'/%3e%3cpath%20id='Vector_2'%20d='M5.21487%202.21253C5.22112%200.984404%206.22425%20-0.00622059%207.45237%202.94122e-05C8.6805%200.00627941%209.67112%201.0094%209.66487%202.23753C9.65237%203.48128%208.66487%204.45628%207.41487%204.45003C6.19612%204.4469%205.20862%203.44065%205.21487%202.21253Z'%20fill='%23A6A6A6'/%3e%3c/g%3e%3c/svg%3e", g2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='325'%20height='325'%20viewBox='0%200%20325%20325'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Vector'%20opacity='0.3'%3e%3cpath%20d='M243.235%2026.1588C240.071%2017.0772%20236.658%209.76025%20234.351%205.22357C232.21%201.0119%20227.396%20-0.982539%20222.905%200.482502C218.062%202.06117%20210.466%204.82431%20201.799%209.01377C207.031%2015.3354%20212.358%2022.7012%20216.996%2030.9088C226.074%2028.3761%20235.042%2026.9294%20243.235%2026.1588Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M123.201%209.01313C114.533%204.82367%20106.938%202.06053%20102.095%200.481867C97.6031%20-0.983174%2092.789%201.01126%2090.6486%205.22294C88.3419%209.76025%2084.9287%2017.0772%2081.7644%2026.1588C89.958%2026.9294%2098.9266%2028.3761%20108.004%2030.9081C112.642%2022.7006%20117.97%2015.3348%20123.201%209.01313Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M9.01313%20123.201C15.3379%20117.966%2022.7076%20112.637%2030.9189%20107.997C28.3926%2098.9094%2026.9504%2089.93%2026.1791%2081.7568C17.088%2084.923%209.76343%2088.34%205.22294%2090.6486C1.01126%2092.789%20-0.983174%2097.6031%200.481867%20102.095C2.06053%20106.938%204.82431%20114.534%209.01313%20123.201Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M0.482502%20222.905C-0.98254%20227.396%201.0119%20232.21%205.22358%20234.351C9.7647%20236.66%2017.0893%20240.076%2026.1804%20243.243C26.9516%20235.069%2028.3938%20226.089%2030.9196%20217.002C22.707%20212.363%2015.3379%20207.032%209.01313%20201.799C4.82367%20210.467%202.06053%20218.062%200.482502%20222.905Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M81.765%20298.841C84.9293%20307.922%2088.3425%20315.239%2090.6492%20319.776C92.7896%20323.988%2097.6037%20325.982%20102.095%20324.517C106.939%20322.938%20114.534%20320.175%20123.201%20315.986C117.97%20309.664%20112.643%20302.299%20108.005%20294.091C98.9266%20296.624%2089.9586%20298.071%2081.765%20298.841Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M201.799%20315.986C210.467%20320.176%20218.062%20322.939%20222.905%20324.518C227.396%20325.983%20232.21%20323.988%20234.351%20319.777C236.658%20315.239%20240.071%20307.922%20243.235%20298.842C235.042%20298.071%20226.074%20296.625%20216.996%20294.093C212.357%20302.299%20207.031%20309.665%20201.799%20315.986Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M315.987%20201.799C309.662%20207.033%20302.293%20212.363%20294.081%20217.002C296.607%20226.089%20298.049%20235.069%20298.82%20243.242C307.911%20240.076%20315.236%20236.659%20319.777%20234.35C323.988%20232.21%20325.983%20227.396%20324.518%20222.904C322.939%20218.062%20320.176%20210.466%20315.987%20201.799Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M324.518%20102.095C325.983%2097.6031%20323.988%2092.789%20319.777%2090.6486C315.235%2088.34%20307.911%2084.923%20298.82%2081.7568C298.049%2089.9307%20296.607%2098.9101%20294.081%20107.997C302.293%20112.637%20309.661%20117.966%20315.986%20123.201C320.176%20114.534%20322.939%20106.938%20324.518%20102.095Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M162.503%20273.811C146.444%20283.985%20131.083%20288.321%20128.991%20288.883C128.422%20289.036%20127.848%20289.168%20127.27%20289.286C137.289%20305.307%20150.023%20317.288%20156.297%20322.683C158.095%20324.228%20160.297%20325%20162.5%20325C164.702%20325%20166.906%20324.228%20168.703%20322.682C174.975%20317.288%20187.711%20305.307%20197.729%20289.286C197.15%20289.168%20196.574%20289.035%20196.003%20288.882C193.898%20288.314%20178.533%20283.959%20162.503%20273.811Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M275.557%20228.175C273.68%20229.256%20259.748%20237.048%20241.211%20241.21C237.049%20259.756%20229.254%20273.684%20228.173%20275.561C227.878%20276.073%20227.564%20276.572%20227.239%20277.062C245.652%20281.307%20263.129%20280.774%20271.38%20280.152C273.743%20279.974%20275.847%20278.962%20277.405%20277.405C278.962%20275.847%20279.974%20273.743%20280.152%20271.38C280.773%20263.129%20281.307%20245.652%20277.062%20227.238C276.572%20227.563%20276.073%20227.878%20275.557%20228.175Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M49.4408%2096.8255C51.3197%2095.7432%2065.2528%2087.9508%2083.7899%2083.7893C87.9514%2065.2522%2095.7432%2051.3203%2096.8242%2049.4433C97.1207%2048.9292%2097.4349%2048.429%2097.7599%2047.9377C79.3472%2043.693%2061.8695%2044.2262%2053.6188%2044.847C48.8936%2045.2037%2045.2037%2048.8924%2044.847%2053.6201C44.2255%2061.8708%2043.693%2079.3485%2047.9377%2097.7618C48.4277%2097.4374%2048.926%2097.1219%2049.4408%2096.8255Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M322.683%20168.703C324.228%20166.905%20325%20164.703%20325%20162.5C325%20160.298%20324.228%20158.094%20322.682%20156.297C317.288%20150.024%20305.306%20137.288%20289.284%20127.269C289.166%20127.845%20289.037%20128.422%20288.882%20128.995C288.321%20131.085%20283.981%20146.446%20273.813%20162.5C283.978%20178.55%20288.32%20193.911%20288.882%20196.003C289.037%20196.577%20289.167%20197.154%20289.284%20197.731C305.306%20187.712%20317.288%20174.977%20322.683%20168.703Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M36.117%20128.997C35.9628%20128.422%2035.8333%20127.846%2035.7159%20127.27C19.6937%20137.288%207.71186%20150.024%202.31698%20156.297C-0.771797%20159.891%20-0.773067%20165.108%202.31761%20168.703C7.71249%20174.977%2019.6944%20187.713%2035.7165%20197.731C35.8339%20197.154%2035.9634%20196.577%2036.1183%20196.002C36.6775%20193.919%2041.0111%20178.559%2051.187%20162.498C41.0206%20146.448%2036.6801%20131.088%2036.117%20128.997Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M228.176%2049.444C229.255%2051.3165%20237.049%2065.2439%20241.211%2083.7899C259.743%2087.9508%20273.677%2095.7413%20275.554%2096.8223C276.071%2097.12%20276.57%2097.4368%20277.062%2097.7618C281.308%2079.3478%20280.775%2061.8702%20280.153%2053.6188C279.975%2051.2556%20278.964%2049.152%20277.406%2047.5943C275.848%2046.0365%20273.744%2045.0247%20271.381%2044.847C263.131%2044.2256%20245.653%2043.6923%20227.24%2047.937C227.565%2048.4283%20227.879%2048.9292%20228.176%2049.444Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M96.823%20275.554C95.7419%20273.679%2087.9508%20259.747%2083.7893%20241.21C65.2573%20237.049%2051.3235%20229.259%2049.4459%20228.178C48.9298%20227.88%2048.4296%20227.564%2047.9383%20227.238C43.693%20245.652%2044.2262%20263.13%2044.8476%20271.381C45.2044%20276.107%2048.893%20279.796%2053.6207%20280.153C61.8714%20280.775%2079.3504%20281.308%2097.7643%20277.062C97.4361%20276.569%2097.1194%20276.068%2096.823%20275.554Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M162.496%2051.1883C178.555%2041.0155%20193.917%2036.6788%20196.008%2036.1164C196.577%2035.9634%20197.152%2035.8308%20197.729%2035.7133C187.71%2019.6925%20174.975%207.71186%20168.702%202.31698C165.109%20-0.771797%20159.891%20-0.773067%20156.296%202.31761C150.023%207.71186%20137.289%2019.6931%20127.27%2035.7133C127.849%2035.8314%20128.425%2035.9641%20128.996%2036.1177C131.104%2036.6858%20146.469%2041.0435%20162.496%2051.1883Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M162.5%20191.064C178.275%20191.064%20191.064%20178.275%20191.064%20162.5C191.064%20146.724%20178.275%20133.935%20162.5%20133.935C146.724%20133.935%20133.935%20146.724%20133.935%20162.5C133.935%20178.275%20146.724%20191.064%20162.5%20191.064Z'%20fill='%23CFE0E7'/%3e%3cpath%20d='M211.674%20266.051C212.193%20265.15%20222.844%20246.412%20224.546%20224.546C246.412%20222.843%20265.15%20212.193%20266.051%20211.674C269.791%20209.52%20271.615%20205.119%20270.493%20200.95C270.223%20199.947%20264.504%20179.165%20250.247%20162.5C264.504%20145.835%20270.223%20125.054%20270.493%20124.049C271.614%20119.882%20269.792%20115.48%20266.051%20113.325C265.15%20112.806%20246.411%20102.154%20224.546%20100.454C222.844%2078.588%20212.193%2059.8491%20211.674%2058.9483C209.52%2055.2083%20205.119%2053.3846%20200.95%2054.5069C199.947%2054.7766%20179.165%2060.4959%20162.5%2074.7534C145.834%2060.4965%20125.054%2054.7773%20124.05%2054.5069C119.882%2053.3852%20115.48%2055.2089%20113.326%2058.949C112.806%2059.8497%20102.156%2078.5886%20100.454%20100.454C78.588%20102.156%2059.8491%20112.807%2058.949%20113.326C55.2083%20115.481%2053.3852%20119.882%2054.5069%20124.05C54.7766%20125.054%2060.4959%20145.835%2074.7534%20162.5C60.4959%20179.166%2054.7766%20199.947%2054.5069%20200.951C53.3859%20205.119%2055.2083%20209.52%2058.949%20211.675C59.8497%20212.194%2078.588%20222.845%20100.454%20224.547C102.156%20246.412%20112.807%20265.151%20113.326%20266.052C114.403%20267.922%20116.042%20269.313%20117.933%20270.097C119.824%20270.88%20121.965%20271.055%20124.05%20270.494C125.054%20270.224%20145.835%20264.505%20162.5%20250.247C179.166%20264.505%20199.947%20270.223%20200.951%20270.495C205.119%20271.615%20209.519%20269.791%20211.674%20266.051ZM162.5%20210.107C136.249%20210.107%20114.892%20188.751%20114.892%20162.5C114.892%20136.249%20136.249%20114.892%20162.5%20114.892C188.751%20114.892%20210.107%20136.249%20210.107%20162.5C210.107%20188.751%20188.751%20210.107%20162.5%20210.107Z'%20fill='%23CFE0E7'/%3e%3c/g%3e%3c/svg%3e", x2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='20'%20height='20'%20viewBox='0%200%2020%2020'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='fi_1828884'%20clip-path='url(%23clip0_0_7)'%3e%3cpath%20id='Vector'%20d='M19.9479%207.67148C19.8169%207.2665%2019.4577%206.97887%2019.0328%206.94057L13.2602%206.41641L10.9776%201.07372C10.8093%200.682166%2010.426%200.428711%2010.0001%200.428711C9.57422%200.428711%209.19091%200.682166%209.0226%201.07463L6.73998%206.41641L0.966514%206.94057C0.542309%206.97978%200.184023%207.2665%200.0523365%207.67148C-0.0793503%208.07646%200.0422654%208.52065%200.363166%208.80066L4.72653%2012.6274L3.43987%2018.2951C3.34573%2018.7118%203.50747%2019.1426%203.85325%2019.3925C4.0391%2019.5268%204.25655%2019.5952%204.47582%2019.5952C4.66488%2019.5952%204.85242%2019.5442%205.02073%2019.4435L10.0001%2016.4675L14.9776%2019.4435C15.3419%2019.6626%2015.801%2019.6426%2016.146%2019.3925C16.492%2019.1418%2016.6536%2018.7109%2016.5594%2018.2951L15.2728%2012.6274L19.6361%208.80142C19.957%208.52065%2020.0796%208.07722%2019.9479%207.67148Z'%20fill='%23FAA900'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_7'%3e%3crect%20width='20'%20height='20'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", f2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='42'%20height='42'%20viewBox='0%200%2042%2042'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='fi_12672080'%3e%3cpath%20id='Vector'%20d='M21.0003%204.8125C19.309%204.8125%2017.9378%206.18362%2017.9378%207.875C17.9378%209.56637%2019.309%2010.9375%2021.0003%2010.9375C22.6917%2010.9375%2024.0628%209.56637%2024.0628%207.875C24.0628%206.18362%2022.6917%204.8125%2021.0003%204.8125ZM15.3129%207.875C15.3129%204.73387%2017.8593%202.1875%2021.0003%202.1875C24.1414%202.1875%2026.6878%204.73387%2026.6878%207.875C26.6878%2011.0161%2024.1414%2013.5625%2021.0003%2013.5625C17.8593%2013.5625%2015.3129%2011.0161%2015.3129%207.875ZM21.0003%2017.0986C20.377%2017.0986%2019.8119%2017.1344%2019.4936%2017.1884L17.9333%2017.4512C14.4114%2018.0442%2011.8128%2021.1288%2011.8128%2024.7628C11.8128%2026.6542%2010.8775%2028.4261%209.31119%2029.4812L9.13404%2029.6006C8.68819%2029.9009%208.20435%2030.1401%207.69527%2030.3114L5.6693%2030.9939C4.98235%2031.2253%204.23789%2030.8558%204.00652%2030.169C3.77513%2029.4821%204.14445%2028.7374%204.83142%2028.5061L6.85737%2027.8238C7.14346%2027.7274%207.4159%2027.5928%207.66745%2027.4234L7.8446%2027.304C8.6804%2026.741%209.18785%2025.7887%209.18785%2024.7628C9.18785%2019.8671%2012.6924%2015.6718%2017.4974%2014.8626L19.0549%2014.6003C19.055%2014.6003%2019.0547%2014.6003%2019.0549%2014.6003C19.5876%2014.5101%2020.3233%2014.4736%2021.0003%2014.4736C21.6772%2014.4735%2022.4126%2014.5098%2022.9456%2014.6003C22.9458%2014.6003%2022.9455%2014.6002%2022.9456%2014.6003L24.5033%2014.8626C29.3083%2015.6718%2032.8129%2019.8671%2032.8129%2024.7628C32.8129%2025.7887%2033.3203%2026.741%2034.1561%2027.304L34.3332%2027.4234C34.5849%2027.5928%2034.8572%2027.7274%2035.1433%2027.8238L37.1693%2028.5061C37.8562%2028.7374%2038.2256%2029.4821%2037.9943%2030.169C37.7629%2030.8558%2037.0184%2031.2253%2036.3314%2030.9939L34.3054%2030.3114C33.7964%2030.1401%2033.3125%2029.9009%2032.8668%2029.6006L32.6895%2029.4812C31.1232%2028.4261%2030.1878%2026.6542%2030.1878%2024.7628C30.1878%2021.1288%2027.5893%2018.0442%2024.0674%2017.4512L22.5067%2017.1883C22.1888%2017.1343%2021.6239%2017.0985%2021.0003%2017.0986ZM15.5753%2027.2125C16.0103%2026.6326%2016.833%2026.5151%2017.4129%2026.95C17.9928%2027.3849%2018.1102%2028.2076%2017.6753%2028.7875L16.0575%2030.9447C16.0446%2030.9619%2016.0319%2030.9789%2016.0194%2030.9955C15.7981%2031.2907%2015.6242%2031.5227%2015.4237%2031.7324C14.9305%2032.2479%2014.3288%2032.6475%2013.6622%2032.9019C13.3912%2033.0054%2013.1098%2033.0757%2012.7519%2033.165C12.7316%2033.17%2012.7111%2033.1753%2012.6903%2033.1803L9.5518%2033.965C8.82367%2034.147%208.31285%2034.8014%208.31285%2035.5518C8.31285%2036.4551%209.04516%2037.1875%209.94851%2037.1875H11.1451C13.8504%2037.1875%2016.4828%2036.3101%2018.6471%2034.6869L21.9628%2032.2C22.5428%2031.7651%2023.3655%2031.8825%2023.8003%2032.4625C24.2352%2033.0424%2024.1178%2033.8651%2023.5379%2034.3L21.9546%2035.4874L22.8153%2035.8101C23.7496%2036.1604%2024.171%2036.3179%2024.5943%2036.4504C25.8687%2036.8487%2027.1875%2037.0877%2028.5206%2037.1623C28.9634%2037.187%2029.4133%2037.1875%2030.4111%2037.1875H32.0521C32.9555%2037.1875%2033.6879%2036.4551%2033.6879%2035.5518C33.6879%2034.8014%2033.177%2034.147%2032.4489%2033.965L29.87%2033.3203C29.8217%2033.3083%2029.774%2033.2964%2029.7269%2033.2847C28.8946%2033.0771%2028.2378%2032.9133%2027.6509%2032.575C27.4753%2032.4739%2027.3065%2032.3617%2027.1453%2032.2392C26.6056%2031.8297%2026.1998%2031.2879%2025.6856%2030.6012C25.6564%2030.5624%2025.627%2030.523%2025.5971%2030.4831L24.3253%2028.7875C23.8905%2028.2076%2024.0079%2027.3849%2024.5878%2026.95C25.1678%2026.5151%2025.9905%2026.6326%2026.4253%2027.2125L27.6971%2028.9081C28.3419%2029.768%2028.5222%2029.9889%2028.7322%2030.1483C28.8055%2030.204%2028.8823%2030.2549%2028.9622%2030.3009C29.1905%2030.4327%2029.4641%2030.513%2030.5069%2030.7737L33.0855%2031.4184C34.9823%2031.8925%2036.3129%2033.5968%2036.3129%2035.5518C36.3129%2037.905%2034.4054%2039.8125%2032.0521%2039.8125H30.3669C29.4247%2039.8125%2028.8986%2039.8125%2028.3742%2039.7833C26.8249%2039.6966%2025.2922%2039.4188%2023.8112%2038.9559C23.3098%2038.7991%2022.8174%2038.6145%2021.9352%2038.2835L19.4281%2037.3434C16.972%2038.9506%2014.0944%2039.8125%2011.1451%2039.8125H9.94851C7.59542%2039.8125%205.68785%2037.905%205.68785%2035.5518C5.68785%2033.5968%207.01844%2031.8925%208.91515%2031.4184L12.0536%2030.6337C12.5011%2030.5219%2012.6206%2030.4897%2012.7261%2030.4495C13.029%2030.334%2013.3026%2030.1523%2013.5267%2029.918C13.6047%2029.8363%2013.6807%2029.7386%2013.9575%2029.3697L15.5753%2027.2125Z'%20fill-rule='evenodd'%20clip-rule='evenodd'%20fill='%23003A67'/%3e%3c/g%3e%3c/svg%3e", w2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='4'%20height='4'%20viewBox='0%200%204%204'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3ccircle%20id='Ellipse%201'%20cx='2'%20cy='2'%20r='2'%20fill='%23757575'/%3e%3c/svg%3e", m2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Plus'%3e%3cpath%20id='Vector'%20d='M12%205V19M5%2012H19'%20stroke-width='2'%20stroke-linecap='round'%20stroke='%23007170'/%3e%3c/g%3e%3c/svg%3e", b2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon/Benefit/Sleep'%3e%3cpath%20id='Vector'%20d='M19%2014.5C17.6765%2014.9453%2016.255%2015.0122%2014.8955%2014.6933C13.536%2014.3743%2012.2926%2013.6822%2011.3052%2012.6948C10.3178%2011.7074%209.62567%2010.464%209.30674%209.10449C8.9878%207.74501%209.05474%206.32349%209.5%205C8.28999%205.40708%207.20391%206.11631%206.34464%207.0605C5.48536%208.00469%204.88133%209.1526%204.58975%2010.3955C4.29816%2011.6384%204.32867%2012.9352%204.67839%2014.163C5.02812%2015.3908%205.68547%2016.5091%206.5882%2017.4118C7.49094%2018.3145%208.60916%2018.9719%209.83699%2019.3216C11.0648%2019.6713%2012.3616%2019.7018%2013.6045%2019.4103C14.8474%2019.1187%2015.9953%2018.5146%2016.9395%2017.6554C17.8837%2016.7961%2018.5929%2015.71%2019%2014.5Z'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23007170'/%3e%3cpath%20id='Vector_2'%20d='M15%204H18L15%207H18'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23007170'/%3e%3c/g%3e%3c/svg%3e", v2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon/Benefit/Stress'%3e%3cpath%20id='Vector'%20d='M3%209C5%207%207%207%209%209C11%2011%2013%2011%2015%209C17%207%2019%207%2021%209'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23007170'/%3e%3cpath%20id='Vector_2'%20d='M3%2015C5%2013%207%2013%209%2015C11%2017%2013%2017%2015%2015C17%2013%2019%2013%2021%2015'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23007170'/%3e%3c/g%3e%3c/svg%3e", u2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon/Benefit/Energy'%3e%3cpath%20id='Vector'%20d='M13%203L5%2013.5H11L10%2021L18%2010.5H12L13%203Z'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23007170'/%3e%3c/g%3e%3c/svg%3e", y2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon/Benefit/Focus'%3e%3cpath%20id='Vector'%20d='M20%2012C20%2016.4183%2016.4183%2020%2012%2020C7.58172%2020%204%2016.4183%204%2012C4%207.58172%207.58172%204%2012%204C16.4183%204%2020%207.58172%2020%2012Z'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23007170'/%3e%3cpath%20id='Vector_2'%20d='M16%2012C16%2014.2091%2014.2091%2016%2012%2016C9.79086%2016%208%2014.2091%208%2012C8%209.79086%209.79086%208%2012%208C14.2091%208%2016%209.79086%2016%2012Z'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23007170'/%3e%3cpath%20id='Vector_3'%20d='M12%2013C12.5523%2013%2013%2012.5523%2013%2012C13%2011.4477%2012.5523%2011%2012%2011C11.4477%2011%2011%2011.4477%2011%2012C11%2012.5523%2011.4477%2013%2012%2013Z'%20fill='%23007170'/%3e%3c/g%3e%3c/svg%3e", k2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon/Benefit/Back'%3e%3cpath%20id='Vector'%20d='M14%206C14%207.10457%2013.1046%208%2012%208C10.8954%208%2010%207.10457%2010%206C10%204.89543%2010.8954%204%2012%204C13.1046%204%2014%204.89543%2014%206Z'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23007170'/%3e%3cpath%20id='Vector_2'%20d='M6%203L9.5%208H14.5L18%203'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23007170'/%3e%3cpath%20id='Vector_3'%20d='M12%208V14'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23007170'/%3e%3cpath%20id='Vector_4'%20d='M9%2021L12%2014L15%2021'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23007170'/%3e%3c/g%3e%3c/svg%3e", M2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Icon/Benefit/Strength'%3e%3cpath%20id='Vector'%20d='M4%209V15M7%207V17M17%207V17M20%209V15M7%2012H17'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23007170'/%3e%3c/g%3e%3c/svg%3e", L2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%3e%3cpath%20id='Vector'%20d='M12%2021V13M12%2013C12%209%209%206%204%206C4%2010%207%2013%2012%2013ZM12%2011C12%207.5%2014.5%205%2019%205C19%208.5%2016.5%2011%2012%2011Z'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='%23007170'/%3e%3c/g%3e%3c/svg%3e", E2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%3e%3cpath%20id='Vector'%20d='M20%2013C20%2017.4183%2016.4183%2021%2012%2021C7.58172%2021%204%2017.4183%204%2013C4%208.58172%207.58172%205%2012%205C16.4183%205%2020%208.58172%2020%2013Z'%20stroke-width='1.8'%20stroke='%23007170'/%3e%3cpath%20id='Vector_2'%20d='M12%209V13L15%2015M9.5%202.5H14.5'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke='%23007170'/%3e%3c/g%3e%3c/svg%3e", V2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%3e%3cpath%20id='Vector'%20d='M8.5%2018C8.5%2019.3807%207.38071%2020.5%206%2020.5C4.61929%2020.5%203.5%2019.3807%203.5%2018C3.5%2016.6193%204.61929%2015.5%206%2015.5C7.38071%2015.5%208.5%2016.6193%208.5%2018Z'%20stroke-width='1.8'%20stroke='%23007170'/%3e%3cpath%20id='Vector_2'%20d='M20.5%206C20.5%207.38071%2019.3807%208.5%2018%208.5C16.6193%208.5%2015.5%207.38071%2015.5%206C15.5%204.61929%2016.6193%203.5%2018%203.5C19.3807%203.5%2020.5%204.61929%2020.5%206Z'%20stroke-width='1.8'%20stroke='%23007170'/%3e%3cpath%20id='Vector_3'%20d='M8.5%2018H15C15.7956%2018%2016.5587%2017.6839%2017.1213%2017.1213C17.6839%2016.5587%2018%2015.7956%2018%2015C18%2014.2044%2017.6839%2013.4413%2017.1213%2012.8787C16.5587%2012.3161%2015.7956%2012%2015%2012H9C8.20435%2012%207.44129%2011.6839%206.87868%2011.1213C6.31607%2010.5587%206%209.79565%206%209C6%208.20435%206.31607%207.44129%206.87868%206.87868C7.44129%206.31607%208.20435%206%209%206H15.5'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke='%23007170'/%3e%3c/g%3e%3c/svg%3e", $2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%3e%3cpath%20id='Vector'%20d='M6.5%205H17.5C19.1569%205%2020.5%206.34315%2020.5%208V17C20.5%2018.6569%2019.1569%2020%2017.5%2020H6.5C4.84315%2020%203.5%2018.6569%203.5%2017V8C3.5%206.34315%204.84315%205%206.5%205Z'%20stroke-width='1.8'%20stroke='%23007170'/%3e%3cpath%20id='Vector_2'%20d='M3.5%2010H20.5M8%203V7M16%203V7'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke='%23007170'/%3e%3c/g%3e%3c/svg%3e", F2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%3e%3cpath%20id='Vector'%20d='M11.8235%201L14.0588%207.65946L20.6471%209.91892L14.0588%2012.1784L11.8235%2018.8378L9.58824%2012.1784L3%209.91892L9.58824%207.65946L11.8235%201ZM19.4706%2015.8649L20.4118%2018.4811L23%2019.4324L20.4118%2020.3838L19.4706%2023L18.5294%2020.3838L15.9412%2019.4324L18.5294%2018.4811L19.4706%2015.8649Z'%20fill='%231C2F3F'/%3e%3c/g%3e%3c/svg%3e", Z2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%3e%3cpath%20id='Vector'%20d='M6%2016V11C6%209.4087%206.63214%207.88258%207.75736%206.75736C8.88258%205.63214%2010.4087%205%2012%205C13.5913%205%2015.1174%205.63214%2016.2426%206.75736C17.3679%207.88258%2018%209.4087%2018%2011V16L19.5%2018H4.5L6%2016Z'%20stroke-width='1.8'%20stroke-linejoin='round'%20stroke='white'/%3e%3cpath%20id='Vector_2'%20d='M10%2020.5C10%2021.0304%2010.2107%2021.5391%2010.5858%2021.9142C10.9609%2022.2893%2011.4696%2022.5%2012%2022.5C12.5304%2022.5%2013.0391%2022.2893%2013.4142%2021.9142C13.7893%2021.5391%2014%2021.0304%2014%2020.5'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke='white'/%3e%3c/g%3e%3c/svg%3e", S2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Frame'%3e%3cpath%20id='Vector'%20d='M6.5%205H17.5C19.1569%205%2020.5%206.34315%2020.5%208V17C20.5%2018.6569%2019.1569%2020%2017.5%2020H6.5C4.84315%2020%203.5%2018.6569%203.5%2017V8C3.5%206.34315%204.84315%205%206.5%205Z'%20stroke-width='1.8'%20stroke='white'/%3e%3cpath%20id='Vector_2'%20d='M3.5%2010H20.5M8%203V7M16%203V7'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke='white'/%3e%3c/g%3e%3c/svg%3e", y = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Status'%20clip-path='url(%23clip0_0_22)'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3cpath%20id='Vector'%20d='M8%2016C12.4183%2016%2016%2012.4183%2016%208C16%203.58172%2012.4183%200%208%200C3.58172%200%200%203.58172%200%208C0%2012.4183%203.58172%2016%208%2016Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_2'%20d='M4.66667%208.33333L6.8%2010.4667L11.3333%206'%20stroke-width='1.46667'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke='white'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_22'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", A2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Status'%20clip-path='url(%23clip0_0_14)'%3e%3cpath%20id='Vector'%20d='M12%2024C18.6274%2024%2024%2018.6274%2024%2012C24%205.37258%2018.6274%200%2012%200C5.37258%200%200%205.37258%200%2012C0%2018.6274%205.37258%2024%2012%2024Z'%20fill='%23007170'/%3e%3cpath%20id='Vector_2'%20d='M10%208.33329V15.6666L16%2012L10%208.33329Z'%20fill='white'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_14'%3e%3crect%20width='24'%20height='24'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", D2 = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Status'%20clip-path='url(%23clip0_0_20)'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3cpath%20id='Vector'%20d='M15.3333%208C15.3333%2012.0501%2012.0501%2015.3333%208%2015.3333C3.94991%2015.3333%200.666667%2012.0501%200.666667%208C0.666667%203.94991%203.94991%200.666667%208%200.666667C12.0501%200.666667%2015.3333%203.94991%2015.3333%208Z'%20stroke-width='1.33333'%20stroke='%23C9D3D2'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_20'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", _ = "https://conversionrate-store.github.io/a-b_images/dywm/", l = {
    hero: `${_}rd_hero.webp`,
    benefits: `${_}rd_benefits.webp`,
    work: `${_}class1.webp`,
    serenity: `${_}class2.webp`,
    mindfulness: `${_}class3.webp`
  }, k = { nativePlanId: "139", checkoutUrl: "/express-checkout/55?coupons=annual25" }, H2 = [
    [b2, "Deeper sleep", "Fall asleep faster, wake up rested."],
    [v2, "Less stress", "Reset in 10 minutes."],
    [u2, "More energy", "No more afternoon slump."],
    [y2, "Clearer focus", "Stay calm and present."],
    [k2, "A happier back", "Less stiffness, better posture."],
    [M2, "A stronger body", "Strength you can feel."]
  ], R2 = [
    ["Pick a program matching your goal", "Sleep, stress, back or strength — you choose once, and the plan takes it from there."],
    ["Your next class is waiting", "Open DoYogaWithMe and press play. No searching, no scrolling."],
    ["Short enough for any day", "Classes from 2 minutes, on web, app and TV — so even busy days count."]
  ], B2 = [
    ["1,200+", "classes"],
    ["90+", "programs and challenges"],
    ["25+", "styles"]
  ], j2 = [
    { mod: "done", icon: y, label: "DAY 1", name: "6-Minute Office Yoga for the Shoulders" },
    { mod: "done", icon: y, label: "DAY 2", name: "6-Minute Office Yoga for Energy and Stress Relief" },
    { mod: "done", icon: y, label: "DAY 3", name: "7-Minute Office Yoga for the Hips" },
    { mod: "next", icon: A2, label: "UP NEXT&nbsp; ·&nbsp; DAY 4", name: "7-Minute Office Yoga for the Head and Neck" },
    { mod: "todo", icon: D2, label: "DAY 5", name: "9-Minute Office Yoga for the Legs" }
  ], T2 = [
    [l.serenity, "CHALLENGE · 14 DAYS", "Serenity and Energy"],
    [l.mindfulness, "CHALLENGE · 28 DAYS", "Mindfulness Meditation"]
  ], I2 = [
    ["605", L2, "classes for beginners"],
    ["2–90", E2, "minutes per class"],
    ["90+", V2, "programs and challenges"],
    ["Any time", $2, "on web, app and TV"]
  ], Y2 = ["Hatha", "Vinyasa", "Yin", "Restorative", "Pilates", "Meditation"], z2 = [l.work, l.serenity, l.mindfulness], N2 = [
    ["I honestly don't know what I would do without DoYogaWithMe.", "Kristin Fields"],
    ["You have great content and amazing teachers. I haven't done a class that I haven't enjoyed.", "Molly"],
    ["Oh my goodness it is so hard to pick a favorite teacher.", "Betse Lyons"],
    ["I love this site and I tell everyone I can about it.", "Rebecca Fisher"]
  ], q2 = [
    [F2, "TODAY", "Start your 7-day free trial", "Full access to every class and program. You pay $0 today."],
    [Z2, "DAY 4", "We send you a reminder", "3 days before your trial ends. Cancel then and you keep the free plan."],
    [
      S2,
      "DAY 7",
      "Your annual plan starts",
      `${d("now")} for your first year, unless you cancel before. Then ${d("old")}/year.`
    ]
  ], O2 = (n) => [
    [
      "When will I be charged?",
      `After your 7-day free trial. Then ${d("now")} for the first year, and you can cancel any time before that.`
    ],
    [
      "I’m a complete beginner. Is this for me?",
      "Yes. There are 605 classes for beginners — no flexibility needed. Build confidence step by step."
    ],
    ...n ? [["How long is the Resolution Day offer available?", `The offer is available until ${Y(n)}.`]] : [],
    [
      "What will I pay after the first year?",
      `Your plan renews at the regular annual price of ${d("old")}. You can cancel any time before renewal.`
    ],
    ["Where can I practice?", "Any time, on the web, in the app and on TV."]
  ], r = (n, e = "") => `<img class="${e}" src="${n}" alt="" />`, f = (n, e = "") => `<img class="${e}" src="${n}" alt="" loading="lazy" />`, A = `<span class="rd_stars">${r(x2).repeat(5)}</span>`, M = (n) => Array.from({ length: n }, (e, t) => r(S, `rd_sp rd_sp--${t + 1}`)).join(""), C = (n) => `<button type="button" class="rd_btn" data-rd-trial="${n}">Start 7 days free</button>`, w = (n, e = !1) => n ? `
  <div class="rd_timer${e ? " rd_timer--dark" : ""}">
    <span class="rd_timer__label">Offer ends in:</span>
    <span class="rd_timer__row">
      ${["days", "hrs", "min"].map(
    (t, i) => `<span class="rd_timer__u"><b data-rd-digit="${i * 2}">0</b><b data-rd-digit="${i * 2 + 1}">0</b><i>${t}</i></span>`
  ).join("")}
    </span>
  </div>` : "", P2 = (n) => `
  <section class="rd_hero">
    ${r(J, "rd_hero__fw1")}${r(n2, "rd_hero__fw2")}
    <div class="rd_wrap">
      <header class="rd_header">
        <a href="/" aria-label="DoYogaWithMe">${r(Q)}</a>
        <a class="rd_header__login" data-rd-link="Log in" href="/yogi/login?destination=${encodeURIComponent(window.location.pathname)}">Log in</a>
      </header>
      <div class="rd_hero__row">
        <div class="rd_hero__main">
          <p class="rd_eyebrow rd_eyebrow--gold">${r(S)}RESOLUTION DAY OFFER · ONLINE YOGA</p>
          <h1 class="rd_hero__title">Probably the best resolution on your 2027 list</h1>
          <p class="rd_hero__sub">Get a stronger, healthier body and a calmer mind. 1,200+ online classes and 90+ programs for any level, goal and mood.</p>
          <div class="rd_card">
            ${n ? `<div class="rd_card__band">${w(n)}</div>` : ""}
            <div class="rd_card__body">
              <div class="rd_price">
                <s>${d("old")}</s>
                <strong>${d("now")}</strong>
                <b>${d("month")}/mo</b>
              </div>
              <p class="rd_card__note"><b>For your first year</b><i></i><span>Then ${d("old")}/year.</span></p>
              <div class="rd_disc">
                ${r(t2, "rd_disc__shape rd_d")}${r(i2, "rd_disc__shape rd_m")}${r(r2, "rd_disc__hole")}
                <span><b>-25%</b><i>Save ${d("save")}</i></span>
              </div>
            </div>
            ${C("hero")}
            <ul class="rd_trust">
              <li>${r(o2)}Cancel any time</li>
              <li>${r(a2)}30-day money-back guarantee</li>
            </ul>
            <a class="rd_card__how" href="#" data-rd-link="How our trial works">How our trial works →</a>
          </div>
        </div>
        <div class="rd_hero__pic">
          ${r(e2, "rd_hero__confetti")}
          <img class="rd_hero__photo" src="${l.hero}" alt="" fetchpriority="high" />
          <div class="rd_mini">
            <span class="rd_mini__ava">KF</span>
            <div>
              <p class="rd_mini__rate"><span>★★★★★</span>4.9 · 15,000+ members</p>
              <p>“I honestly don’t know what I would do without DoYogaWithMe.”</p>
              <p class="rd_mini__by">Kristin Fields, member</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>`, U2 = (n) => `
  <section class="rd_benefits rd_wrap">
    <p class="rd_eyebrow">WHAT TO EXPECT</p>
    <h2 class="rd_h2">Noticeable changes in weeks. <br class="rd_d" />A totally new you in a year.</h2>
    <p class="rd_lead">Here’s what you can look forward to with just 15 minutes of yoga a day.</p>
    <div class="rd_benefits__row">
      <div class="rd_benefits__pic">${f(l.benefits)}</div>
      <ul class="rd_benefits__grid">
        ${H2.map(([e, t, i]) => `<li><span>${r(e)}</span><div><b>${t}</b><p>${i}</p></div></li>`).join("")}
      </ul>
    </div>
    <div class="rd_day">
      <p class="rd_day__price"><b>${d("day")}</b><span>a day for unlimited access to every class and program</span></p>
      <div class="rd_day__cta">${w(n)}${C("benefits")}</div>
    </div>
  </section>`, W2 = () => `
  <section class="rd_sticks">
    <div class="rd_wrap rd_sticks__row">
      <div class="rd_sticks__copy">
        <p class="rd_eyebrow">WHY IT STICKS</p>
        <h2 class="rd_h2">No more deciding what to do today</h2>
        <p class="rd_lead">Certified teachers with 20+ years of experience have already planned your practice. Their step-by-step programs make yoga an easy habit that fits your life — whatever your level, however busy you are.</p>
        <ol class="rd_steps">
          ${R2.map(([n, e], t) => `<li><span>${t + 1}</span><div><b>${n}</b><p>${e}</p></div></li>`).join("")}
        </ol>
        <ul class="rd_stats">${B2.map(([n, e]) => `<li><b>${n}</b><span>${e}</span></li>`).join("")}</ul>
      </div>
      <div class="rd_visual">
        <div class="rd_prog">
          <div class="rd_prog__pic">
            ${f(l.work)}
            <span class="rd_chip">Challenge · 20 days</span>
            <span class="rd_chip rd_chip--gold">${r(d2)}3 days in a row</span>
          </div>
          <div class="rd_prog__body">
            <p class="rd_prog__title">Yoga at Work</p>
            <p class="rd_prog__meta">5–22 min a day&nbsp; ·&nbsp; Neck, back and shoulders&nbsp; ·&nbsp; Beginner</p>
            <p class="rd_prog__label"><b>Day 4 of 20</b><span>3 done</span></p>
            <div class="rd_prog__bar"><i></i></div>
            <ul class="rd_days">
              ${j2.map((n) => `<li class="rd_days__${n.mod}">${r(n.icon)}<div><b>${n.label}</b><p>${n.name}</p></div></li>`).join("")}
            </ul>
          </div>
        </div>
        <div class="rd_side">
          ${T2.map(([n, e, t]) => `<div class="rd_side__card">${f(n)}<div><i>${e}</i><b>${t}</b></div></div>`).join("")}
          <p class="rd_side__more">+ 90 programs and challenges</p>
        </div>
        <div class="rd_notif"><span>${r(p2)}</span><div><b>Your next class is ready</b><p>Day 4 · Head and Neck · 7 min</p></div></div>
      </div>
    </div>
  </section>`, G2 = (n) => `
  <div class="rd_class">
    <div class="rd_class__pic">
      ${f(n)}
      <span class="rd_class__tag rd_class__tag--lvl"><em><i></i><i></i><i></i></em>Beginner I</span>
      <span class="rd_class__tag rd_class__tag--dur">${r(_2)}38 mins</span>
    </div>
    <p class="rd_class__name"><b>Gentle Morning Flow</b><span>${r(C2)}5,0</span></p>
    <p class="rd_class__meta">Vinyasa • Power Yoga • Reclining Heart Opener</p>
    <p class="rd_class__teacher">${r(h2)}Julia Crouch</p>
  </div>`, K2 = () => `
  <section class="rd_classes rd_wrap">
    <div class="rd_classes__copy">
      <p class="rd_eyebrow">HOW YOU GET THERE</p>
      <p class="rd_classes__big">1,200 +</p>
      <h2 class="rd_h2">Classes for your whole year</h2>
      <p class="rd_lead">Short classes that fit any day, step-by-step programs for beginners and a class for every goal — sleep, stress, back, strength — across 25+ styles.</p>
      <h3 class="rd_classes__h3">What’s in your annual plan</h3>
      <ul class="rd_plan">
        ${I2.map(([n, e, t]) => `<li>${r(l2)}<b>${n}</b><span>${r(e)}${t}</span></li>`).join("")}
      </ul>
      <ul class="rd_tags">${Y2.map((n) => `<li>${n}</li>`).join("")}</ul>
    </div>
    <div class="rd_classes__box">
      ${r(c2, "rd_classes__bg")}
      <div class="rd_stack">${z2.map(G2).join("")}</div>
      <div class="rd_classes__more"><p>+ 1,195 more classes</p>${C("classes")}</div>
      ${M(3)}
    </div>
  </section>`, X2 = () => `
  <section class="rd_reviews">
    <div class="rd_wrap">
      <h2 class="rd_h2">Members stay for years</h2>
      <div class="rd_reviews__row">
        <div class="rd_score">
          ${r(g2, "rd_score__bg")}
          <b>4.9</b>
          <div>${A}<p>Rated by <strong>15,000+</strong> customers</p></div>
        </div>
        <ul class="rd_reviews__list">
          ${N2.map(
    ([n, e]) => `
            <li>
              <span class="rd_ava">${r(f2)}</span>
              ${A}
              <p>${n}</p>
              <div class="rd_by"><b>${e}</b>${r(w2)}<span>Sustaining Member</span></div>
            </li>`
  ).join("")}
        </ul>
      </div>
    </div>
  </section>`, Q2 = (n) => `
  <section class="rd_trial">
    <div class="rd_trial__in">
      ${M(5)}
      <p class="rd_eyebrow rd_eyebrow--gold">HOW OUR TRIAL WORKS</p>
      <h2 class="rd_h2">Try it free. Decide later.</h2>
      <p class="rd_lead">Full access for 7 days. We’ll remind you before your trial ends.</p>
      <div class="rd_trial__card">
        <ol class="rd_line">
          ${q2.map(([e, t, i, a]) => `<li><span class="rd_line__icon">${r(e)}</span><div><i>${t}</i><b>${i}</b><p>${a}</p></div></li>`).join("")}
        </ol>
        <div class="rd_trial__foot">${C("trial")}${w(n, !0)}</div>
      </div>
      <p class="rd_trial__note">${r(s2)}Changed your mind after paying? Get a full refund within 30 days.</p>
    </div>
  </section>`, J2 = (n) => `
  <section class="rd_faq rd_wrap">
    <div class="rd_faq__title">
      <h2 class="rd_h2">Questions?</h2>
      <p class="rd_lead">Still unsure? <a href="/contact" data-rd-link="Contact us">Contact us →</a></p>
    </div>
    <div class="rd_faq__list">
      ${O2(n).map(
    ([e, t]) => `
        <details class="rd_qa" data-q="${e}">
          <summary><span>${e}</span>${r(m2)}</summary>
          <p>${t}</p>
        </details>`
  ).join("")}
    </div>
  </section>`, n0 = (n) => `
  <section class="rd_final">
    <div class="rd_final__in">
      ${M(6)}
      <span class="rd_final__year" aria-hidden="true">2027</span>
      <p class="rd_eyebrow rd_eyebrow--gold">RESOLUTION DAY OFFER · ONLINE YOGA</p>
      <h2 class="rd_h2">Probably the best resolution on your 2027 list</h2>
      <p class="rd_final__price"><s>${d("old")}</s><b>${d("now")}</b> <span>for your first year</span></p>
      ${w(n, !0)}
      ${C("final")}
      <p class="rd_final__note">7 days free, then ${d("now")} for your first year (renews at ${d("old")}/yr) · 30-day money-back guarantee · Cancel any time</p>
    </div>
  </section>`, e0 = () => `
  <footer class="rd_footer">
    <div class="rd_wrap">
      <a href="/" aria-label="DoYogaWithMe">${r(X)}</a>
      <p>© ${(/* @__PURE__ */ new Date()).getFullYear()} DoYogaWithMe · <a href="/contact">Contact Us</a> · <a href="/help">Help &amp; FAQs</a> · <a href="/privacy">Privacy Policy</a> · <a href="/legal">Terms &amp; Conditions</a></p>
    </div>
  </footer>`, t0 = (n) => `
  <main>${P2(n)}${U2(n)}${W2()}${K2()}${X2()}${Q2(n)}${J2(n)}${n0(n)}</main>
  ${e0()}`, h = "resolution_day";
  class i0 {
    constructor() {
      this.prices = u(), this.init();
    }
    async init() {
      if ((await m("head")).insertAdjacentHTML(
        "beforeend",
        `<style class="rd_style">${K}</style><style class="rd_hide">body > *:not(.rd_root):not(.sfc-modalTrialFunnel) { display: none !important; } .sfc-modalTrialFunnel__triggerWrapper { display: none !important; }</style>`
      ), await m("body"), document.querySelector(".rd_root")) return;
      const e = v();
      this.root = document.createElement("div"), this.root.className = "rd_root", this.root.innerHTML = t0(e), document.body.prepend(this.root), this.bindEvents(), F(this.root, (t) => this.prices = t), e && this.startTimers(e), c(h, "Landing view", "loaded", "landing"), b("Landing rendered");
    }
    startTimers(e) {
      const t = Array.from(this.root.querySelectorAll("[data-rd-digit]"));
      V(
        e,
        (i) => {
          const a = i.map((o) => String(Math.min(o, 99)).padStart(2, "0")).join("");
          t.forEach((o) => {
            const s = a[Number(o.dataset.rdDigit)];
            o.textContent !== s && (o.textContent = s);
          });
        },
        () => window.location.replace("/")
      );
    }
    // The native trial form redirects to the checked plan's data-checkout-url, so the yearly
    // option is pointed at the client's checkout link with the coupon.
    applyCoupon() {
      document.querySelectorAll(`input[name="plan"][value="${k.nativePlanId}"][data-checkout-url]`).forEach((e) => {
        var a, o;
        e.setAttribute("data-checkout-url", k.checkoutUrl), e.setAttribute("data-price", this.prices.now);
        const t = (a = e.form) == null ? void 0 : a.querySelector(".sfc-reverseTrialFlowForm__summary-value--later");
        t && e.checked && (t.textContent = this.prices.now);
        const i = (o = e.closest(".sfc-reverseTrialFlowForm__plan")) == null ? void 0 : o.querySelector(".sfc-price__amt");
        i && (i.textContent = this.prices.month);
      });
    }
    // CTAs open the site's own trial popup; without it they go to registration, then checkout.
    openTrial() {
      const e = document.querySelector(".sfc-modalTrialFunnel__triggerWrapper button");
      if (!e) {
        window.location.href = `/yogi/register?destination=${encodeURIComponent(k.checkoutUrl)}&from=${h}`;
        return;
      }
      this.applyCoupon(), e.click();
    }
    bindEvents() {
      this.root.addEventListener("click", (e) => {
        var o;
        const t = e.target, i = t.closest("[data-rd-trial]");
        if (i) {
          c(h, "Start 7 days free", "click", i.dataset.rdTrial), this.openTrial();
          return;
        }
        const a = t.closest("[data-rd-link]");
        a && (c(h, a.dataset.rdLink, "click", "landing"), a.dataset.rdLink === "How our trial works" && (e.preventDefault(), (o = this.root.querySelector(".rd_trial")) == null || o.scrollIntoView({ behavior: "smooth" })));
      }), this.root.addEventListener(
        "toggle",
        (e) => {
          var i;
          const t = e.target;
          (i = t.matches) != null && i.call(t, ".rd_qa") && t.open && c(h, "FAQ open", "click", t.dataset.q);
        },
        !0
      );
    }
  }
  H({ name: "Resolution Day promotion", dev: "YK" }), R("resolution_day"), j() ? E() ? window.location.replace("/") : new i0() : !E() && !T() && new G();
})();
//# sourceMappingURL=index.js.map
