(function() {
  "use strict";
  const j = `.product-meta:has(.vv-sh-panel) .product-meta__share-buttons {
  top: 4px !important;
  left: auto !important;
}
@media (max-width: 768px) {
  .product-meta:has(.vv-sh-panel) .product-meta__title.heading.h1 {
    max-width: none;
  }
}

.vv-sh-panel {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 24px;
  padding: 12px 16px;
  background: #f4f4f4;
  color: #000;
}
@media (max-width: 768px) {
  .vv-sh-panel {
    margin-top: 10px;
    padding: 10px 12px;
  }
}
.vv-sh-panel #pdp-review-stars {
  margin: 0;
  color: #000;
}
.vv-sh-panel .stamped-badge {
  flex-direction: row !important;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  line-height: 28px;
}
@media (max-width: 768px) {
  .vv-sh-panel .stamped-badge {
    font-size: 15px;
  }
}
.vv-sh-panel .stamped-badge::before {
  content: attr(data-rating);
  order: 2;
  font-weight: 600;
}
.vv-sh-panel .stamped-starrating {
  order: 1;
  margin: 0 !important;
}
.vv-sh-panel .stamped-badge-caption {
  order: 3;
  text-decoration: underline;
  text-transform: lowercase;
}
.vv-sh-panel .stamped-badge-caption span {
  display: inline !important;
}
.vv-sh-panel__for {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 4px;
  margin: 0;
  font-size: 15px;
  line-height: 24px;
}
@media (max-width: 768px) {
  .vv-sh-panel__for {
    font-size: 14px;
  }
}
.vv-sh-panel__item {
  color: #007085;
}
.vv-sh-panel__link {
  color: #007085;
  text-decoration: underline;
  text-transform: none;
}

.vv-sh-scent {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  margin-top: 24px;
  padding-top: 2px;
  color: #000;
  font-size: 16px;
  line-height: 28px;
}
@media (max-width: 768px) {
  .vv-sh-scent {
    margin-top: 10px;
    font-size: 15px;
  }
}
.vv-sh-scent b {
  font-weight: 600;
}
.vv-sh-scent__intensity {
  display: flex;
  align-items: center;
  gap: 8px;
}
.vv-sh-scent__meter {
  display: flex;
  gap: 3px;
}
.vv-sh-scent__seg {
  width: 18px;
  height: 6px;
  border-radius: 3px;
  background: #dbdbdb;
}
.vv-sh-scent__seg--on {
  background: #212121;
}
.vv-sh-scent__notes {
  margin: 0;
}
.vv-sh-scent__profile, .vv-sh-scent__usage {
  color: #007085;
  font-size: 15px;
  line-height: 28px;
  text-decoration: underline;
  text-transform: none;
}
@media (max-width: 768px) {
  .vv-sh-scent__profile, .vv-sh-scent__usage {
    font-size: 14px;
  }
}
.vv-sh-scent__profile {
  margin-left: 6px;
}
.vv-sh-scent__usage {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 4px;
  line-height: 24px;
}
.vv-sh-scent__usage svg {
  flex-shrink: 0;
}

#stamped-reviews-tab.vv-sh-filtered > .stamped-review,
#stamped-reviews-tab.vv-sh-filtered > .stamped-pagination {
  display: none !important;
}

#stamped-reviews-tab .vv-sh-reviews {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 14px 0 20px;
  color: #000;
}
#stamped-reviews-tab .vv-sh-reviews__summary {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
#stamped-reviews-tab .vv-sh-reviews__text {
  margin: 0;
  letter-spacing: normal;
  font-size: 15px;
  line-height: 23px;
}
#stamped-reviews-tab .vv-sh-reviews__text strong {
  font-weight: 700;
}
#stamped-reviews-tab .vv-sh-reviews__note {
  margin: 0;
  letter-spacing: normal;
  font-size: 12px;
  line-height: 18px;
  color: #666;
}
#stamped-reviews-tab .vv-sh-reviews__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
#stamped-reviews-tab .vv-sh-reviews__viewing {
  margin: 0;
  font-size: 13px;
  letter-spacing: normal;
  line-height: normal;
  color: #333;
}
#stamped-reviews-tab .vv-sh-reviews__viewing:empty {
  display: none;
}
#stamped-reviews-tab .vv-sh-reviews__viewing b {
  font-weight: 600;
}
#stamped-reviews-tab .vv-sh-reviews__clear {
  margin-left: 10px;
  color: #007085 !important;
  text-decoration: underline !important;
  text-transform: none;
}
#stamped-reviews-tab .vv-sh-reviews__list:empty, #stamped-reviews-tab .vv-sh-reviews__pages:empty {
  display: none;
}
#stamped-reviews-tab .vv-sh-reviews__list .stamped-review:first-child {
  margin-top: 0;
}

.vv-sh-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  padding: 7px 12px 7px 10px;
  border: 1px solid #c7c7c7;
  border-radius: 8px;
  background: #fff;
  font: inherit;
  font-size: 14px;
  line-height: normal;
  color: #000;
  white-space: nowrap;
  cursor: pointer;
}
.vv-sh-tag svg {
  flex: none;
  display: block;
}
.vv-sh-tag--on {
  border-color: #000;
  box-shadow: inset 0 0 0 1px #000;
}

mark.vv-sh-quote {
  background: none;
  color: inherit;
  font-weight: 700;
  text-decoration: underline 6px #ffd959;
  text-decoration-skip-ink: none;
  text-underline-offset: -4px;
}

.vv-sh-dots {
  display: none;
}
@media (max-width: 768px) {
  .vv-sh-dots {
    display: flex;
    justify-content: center;
    margin-top: -19px;
    margin-bottom: 12px;
  }
}
.vv-sh-dots__dot {
  display: flex;
  align-items: center;
  width: 12px;
  height: 18px;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.vv-sh-dots__dot::before {
  content: "";
  display: block;
  width: 6px;
  height: 6px;
  margin: 0 auto;
  border-radius: 50%;
  background: #d4d6d8;
}
.vv-sh-dots__dot--on::before {
  background: #000;
}

@media (max-width: 768px) {
  .product-gallery--with-thumbnails:has(.vv-sh-dots) .scroller {
    display: none !important;
  }
}

/*# sourceMappingURL=style.css.map */
`, _ = (n, e, t, s = "") => {
    window.dataLayer = window.dataLayer || [], window.dataLayer.push({
      event: "event-to-ga4",
      event_name: n,
      event_desc: e,
      event_type: t,
      event_loc: s
    }), $(`Event: ${n} | ${e} | ${t} | ${s}`, "success");
  }, p = (n) => new Promise((e) => {
    const t = document.querySelector(n);
    t && e(t);
    const s = new MutationObserver(() => {
      const i = document.querySelector(n);
      i && (e(i), s.disconnect());
    });
    s.observe(document, {
      childList: !0,
      subtree: !0
    });
  }), H = ({ name: n, dev: e }) => {
    const t = n.toLowerCase().replace(/\s/g, "_");
    _(`${t}_started`, `Experiment ${n} started`, "other", t), console.log(
      `%c EXP: ${n} (DEV: ${e})`,
      "background: #3498eb; color: #fccf3a; font-size: 20px; font-weight: bold;"
    );
  };
  class g {
    constructor(e) {
      this.elements = e instanceof g ? e.elements : typeof e == "string" ? Array.from(document.querySelectorAll(e)) : e instanceof Element ? [e] : Array.isArray(e) ? e : Array.from(e);
    }
    on(e, t, s) {
      return typeof t == "function" && (s = t, t = ""), this.elements.forEach((i) => {
        i.addEventListener(e, function(r) {
          var a;
          if (t !== "") {
            let o = (a = r.target) == null ? void 0 : a.closest(t);
            o && (s == null || s.call(o, r));
          } else
            s == null || s.call(i, r);
        });
      }), this;
    }
    addClass(e) {
      return this.elements.forEach(function(t) {
        t.classList.add(e);
      }), this;
    }
    removeClass(e) {
      return this.elements.forEach(function(t) {
        t.classList.remove(e);
      }), this;
    }
    toggleClass(e) {
      return this.elements.forEach(function(t) {
        t.classList.toggle(e);
      }), this;
    }
    each(e) {
      for (let t of this.elements)
        e(new g(t), this.elements.indexOf(t));
      return this;
    }
    style(e, t) {
      const s = e.split("-").map((i, r) => r === 0 ? i : i.charAt(0).toUpperCase() + i.slice(1)).join("");
      return this.elements.forEach(function(i) {
        i.style[s] = t;
      }), this;
    }
    find(e) {
      const t = this.elements.map((s) => Array.from(s.querySelectorAll(e)));
      return new g(t.flat());
    }
    attr(e, t) {
      return t ? (this.elements.forEach(function(s) {
        s.setAttribute(e, t);
      }), this) : this.elements[0].getAttribute(e);
    }
    text(e) {
      return e ? (this.elements.forEach(function(t) {
        t.textContent = e;
      }), this) : this.elements[0].textContent || "";
    }
    html(e) {
      return e ? (this.elements.forEach(function(t) {
        t.innerHTML = e;
      }), this) : this.elements[0].innerHTML;
    }
  }
  const F = (n) => new g(n), O = (n, e, t, s, i = 1e3, r = 0.5) => {
    let a, o;
    if (a = new IntersectionObserver(
      function(c) {
        c[0].isIntersecting === !0 ? o = setTimeout(() => {
          _(
            e,
            c[0].target.dataset.visible || s || "",
            "view",
            t
          ), a.disconnect();
        }, i) : ($("Element is not fully visible", "warn"), clearTimeout(o));
      },
      { threshold: [r] }
    ), typeof n == "string") {
      const c = document.querySelector(n);
      c && a.observe(c);
    } else
      a.observe(n);
  }, $ = (n, e = "info") => {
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
  }, D = (n) => {
    try {
      return localStorage.getItem("vv_sh_data_url") || n;
    } catch {
      return n;
    }
  };
  let P = null;
  const z = (n) => P ?? (P = fetch(D(n)).then((e) => e.ok ? e.json() : null).catch(() => null)), I = async (n, e) => {
    var t;
    return ((t = await z(e)) == null ? void 0 : t[n]) ?? null;
  }, R = "https://stamped.io/api/widget?apiKey=pubkey-AMId1Q0ynJ4NUMIEt1weDy24TF89z2&storeUrl=vinevida.myshopify.com", S = 100, B = async (n) => {
    const e = /* @__PURE__ */ new Map(), t = async (i) => {
      const r = await fetch(`${R}&productId=${n}&page=${i}&take=${S}`);
      if (!r.ok) throw new Error(`Stamped ${r.status}`);
      const a = await r.json();
      return new DOMParser().parseFromString(`<div>${a.widget ?? ""}</div>`, "text/html").querySelectorAll('.stamped-review[id^="stamped-review-"]').forEach((c) => {
        e.set(c.id.replace("stamped-review-", ""), c);
      }), a.count ?? 0;
    }, s = await t(1);
    for (let i = 2; i <= Math.ceil(s / S); i++) await t(i);
    return e;
  }, U = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }, v = (n) => n.replace(/[&<>"']/g, (e) => U[e]), V = (n) => v(n).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), y = {
    flask: (
      /* HTML */
      `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M6.75 2.25H11.25M7.5 2.25V6.85L3.4 13.9C3.28166 14.0835 3.21562 14.2958 3.209 14.514C3.20237 14.7322 3.25541 14.9481 3.3624 15.1385C3.46939 15.3288 3.62628 15.4863 3.81617 15.5941C4.00605 15.7018 4.22174 15.7557 4.44 15.75H13.56C13.7783 15.7557 13.9939 15.7018 14.1838 15.5941C14.3737 15.4863 14.5306 15.3288 14.6376 15.1385C14.7446 14.9481 14.7976 14.7322 14.791 14.514C14.7844 14.2958 14.7183 14.0835 14.6 13.9L10.5 6.85V2.25"
      stroke-width="1.4"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke="#007085"
    />
    <path d="M5.2 10.9H12.8" stroke-width="1.4" stroke-linecap="round" stroke="#007085" />
  </svg>`
    ),
    check: (
      /* HTML */
      `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1C11.866 1 15 4.13401 15 8Z"
      stroke-width="1.3"
      stroke="#2E7D32"
    />
    <path d="M5 8.2L7 10.2L11 6" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" stroke="#2E7D32" />
  </svg>`
    ),
    minus: (
      /* HTML */
      `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M15 8C15 11.866 11.866 15 8 15C4.13401 15 1 11.866 1 8C1 4.13401 4.13401 1 8 1C11.866 1 15 4.13401 15 8Z"
      stroke-width="1.3"
      stroke="#C62828"
    />
    <path d="M5 8H11" stroke-width="1.3" stroke-linecap="round" stroke="#C62828" />
  </svg>`
    )
  }, L = (n) => (
    /* HTML */
    `
  <div class="vv-sh-panel">
    <div class="vv-sh-panel__rating"></div>
    <p class="vv-sh-panel__for">
      <span>Highly rated by customers for:</span>
      ${n.map(
      (e, t) => `<span class="vv-sh-panel__item"><a href="#" class="vv-sh-panel__link" data-aspect="${v(e)}">${v(e)}</a>${t < n.length - 1 ? "," : ""}</span>`
    ).join("")}
    </p>
  </div>
`
  ), N = (n) => [1, 2, 3, 4].map((e) => `<i class="vv-sh-scent__seg${e <= n ? " vv-sh-scent__seg--on" : ""}"></i>`).join(""), b = (n) => n ? ' <a href="#" class="vv-sh-scent__profile">Full scent profile</a>' : "", q = (n) => n && /* HTML */
  `<div class="vv-sh-scent__intensity">
    <b>Intensity:</b>
    <span class="vv-sh-scent__meter" aria-hidden="true">${N(n.level)}</span>
    <span>${v(n.label)}</span>
  </div>`, K = (n) => {
    var s, i, r, a;
    const t = (n.category === "FO" ? [
      q(n.intensity),
      ((s = n.notes) == null ? void 0 : s.length) && /* HTML */
      `<p class="vv-sh-scent__notes">
              <b>Notes:</b> ${n.notes.map(v).join(", ")}${b(n.hasProfile)}
            </p>`,
      n.hasUsage && /* HTML */
      `<a href="#" class="vv-sh-scent__usage">${y.flask}<span>Usage rates</span></a>`
    ] : [
      ((i = n.smellsLike) == null ? void 0 : i.length) && /* HTML */
      `<p class="vv-sh-scent__notes">
              <b>Smells like:</b> ${n.smellsLike.map(v).join(", ")}${b(!((r = n.feelsLike) != null && r.length))}
            </p>`,
      ((a = n.feelsLike) == null ? void 0 : a.length) && /* HTML */
      `<p class="vv-sh-scent__notes">
              <b>Feels like:</b> ${n.feelsLike.map(v).join(" · ")}${b(n.hasProfile)}
            </p>`,
      q(n.intensity)
    ]).filter(Boolean);
    return t.length ? `<div class="vv-sh-scent">${t.join("")}</div>` : "";
  }, Y = { positive: y.check, negative: y.minus, none: "" }, x = (n, e) => n.map(
    (t) => (
      /* HTML */
      `<button
          type="button"
          class="vv-sh-tag${t.aspect === e ? " vv-sh-tag--on" : ""}"
          data-aspect="${v(t.aspect)}"
          aria-pressed="${t.aspect === e}"
        >
          ${Y[t.marker]}<span>${v(t.aspect)} (${t.mentions})</span>
        </button>`
    )
  ).join(""), Z = (n) => (
    /* HTML */
    `Viewing ${n.from === n.to ? `${n.from}` : `${n.from}–${n.to}`} of ${n.total} review${n.total === 1 ? "" : "s"} mentioning
    <b>“${v(n.aspect)}”</b> <a href="#" class="vv-sh-reviews__clear">Clear</a>`
  ), J = (n, e) => {
    if (e <= 1) return "";
    const t = (i, r, a) => `<a href="#" data-vv-page="${i}" role="button" aria-label="${a}">${r}</a>`, s = Array.from({ length: e }, (i, r) => r + 1).map(
      (i) => `<li class="page${i === n ? " active" : ""}">${t(i, String(i), `Page ${i}`)}</li>`
    );
    return (
      /* HTML */
      `<ul class="stamped-pagination vv-sh-pag" role="list">
    <li class="previous">
      ${n > 1 ? t(n - 1, "&lt;", "Previous page") : '<a class="stamped-link-disabled">&lt;</a>'}
    </li>
    ${s.join("")}
    <li class="next">
      ${n < e ? t(n + 1, "&gt;", "Next page") : '<a class="stamped-link-disabled">&gt;</a>'}
    </li>
  </ul>`
    );
  }, W = (n) => (
    /* HTML */
    `
  <div class="vv-sh-reviews">
    ${n.summary ? `<div class="vv-sh-reviews__summary">
          <p class="vv-sh-reviews__text">${V(n.summary)}</p>
          <p class="vv-sh-reviews__note">This summary was created with AI from the text of customer reviews.</p>
        </div>` : ""}
    ${n.tags.length ? `<div class="vv-sh-reviews__tags">${x(n.tags, null)}</div>` : ""}
    <p class="vv-sh-reviews__viewing"></p>
    <div class="vv-sh-reviews__list"></div>
    <div class="vv-sh-reviews__pages"></div>
  </div>
`
  ), X = (n) => (
    /* HTML */
    `
  <div class="vv-sh-dots">
    ${n.map(
      (e, t) => `<button type="button" class="vv-sh-dots__dot" data-media-id="${v(e)}" aria-label="Image ${t + 1}"></button>`
    ).join("")}
  </div>
`
  ), T = (n) => {
    const [e, t, s] = n.split("/").map(Number);
    return new Date(s, e - 1, t).getTime() || 0;
  }, G = (n) => {
    const { available: e, sort: t, perPage: s = 5 } = n, i = n.ids.filter((d) => e.has(d)), r = (d) => e.get(d);
    t === "recent" && i.sort((d, u) => T(r(u).date) - T(r(d).date)), t === "highest" && i.sort((d, u) => r(u).rating - r(d).rating), t === "lowest" && i.sort((d, u) => r(d).rating - r(u).rating);
    const a = i.length, o = Math.max(1, Math.ceil(a / s)), c = Math.min(Math.max(1, n.page), o), h = (c - 1) * s, l = i.slice(h, h + s);
    return { ids: l, page: c, pages: o, total: a, from: a ? h + 1 : 0, to: h + l.length };
  }, Q = (n, e) => {
    if (!e) return null;
    const t = n.indexOf(e);
    return t < 0 ? null : [n.slice(0, t), e, n.slice(t + e.length)];
  }, ee = (n) => new Promise((e) => setTimeout(e, n)), te = () => document.readyState === "loading" ? new Promise((n) => document.addEventListener("DOMContentLoaded", n, { once: !0 })) : Promise.resolve(), C = (n, e) => [...document.querySelectorAll(n)].find((t) => {
    var s;
    return ((s = t.textContent) == null ? void 0 : s.trim()) === e;
  }), M = {
    category: "FO",
    productType: "Fragrance Oils",
    dataUrl: "https://ab.conversionrate.store/vinevida/scent_highlights/data.json",
    loc: "vinevida_scent_highlights"
  }, ne = {
    category: "DFO",
    productType: "Diffuser Fragrance Oils",
    dataUrl: "https://ab.conversionrate.store/vinevida/scent_highlights_dfo/data.json",
    loc: "vinevida_scent_highlights_dfo",
    name: "Vinevida Scent Highlights DFO"
  };
  let m = M, f = M.loc;
  const w = (n, e = "") => _(`${f}_${n}`, e, "click", f), k = (n, e) => n && O(n, `${f}_${e}`, f), E = { recent: "recent", "highest-rating": "highest", "lowest-rating": "lowest" }, se = (n) => n.replace(/\s+/g, " ").trim();
  class ie {
    constructor() {
      this.productId = "", this.selected = null, this.page = 1, this.sort = null, this.cards = null, this.observing = !1, this.summaryTracked = !1, this.profileHeading = () => C("#tab1 h2", "Scent Profile"), this.usageCard = () => {
        var e;
        return (e = C(".product-info-card h2.h4", "Recommended Applications")) == null ? void 0 : e.closest(".product-info-card");
      }, this.init();
    }
    async init() {
      const e = await this.product();
      if ((e == null ? void 0 : e.type) !== m.productType) return;
      await p("body"), F("body").elements[0].insertAdjacentHTML("beforeend", `<style class="crs_vv_sh">${j}</style>`);
      const t = await I(String(e.id), m.dataUrl);
      t && (this.data = t, this.productId = String(e.id), this.bindEvents(), this.insertPanel(), this.insertReviews(), this.insertDots(), await this.insertScent(), this.keepAppstleAligned());
    }
    // ---------- mobile gallery: dots instead of thumbnails (CSS shows them at <= 768 px only) ----------
    async insertDots() {
      const e = await p(".product-gallery--with-thumbnails"), t = await p(".product-gallery__carousel-wrapper");
      if (e.querySelector(".vv-sh-dots")) return;
      const s = [...e.querySelectorAll(".product-gallery__thumbnail")].map(
        (r) => r.dataset.mediaId ?? ""
      );
      if (s.length < 2) return;
      t.insertAdjacentHTML("afterend", X(s));
      const i = () => {
        var a;
        const r = (a = e.querySelector(".product-gallery__carousel-item.is-selected")) == null ? void 0 : a.dataset.mediaId;
        e.querySelectorAll(".vv-sh-dots__dot").forEach((o) => {
          o.classList.toggle("vv-sh-dots__dot--on", o.dataset.mediaId === r);
        });
      };
      i(), new MutationObserver(i).observe(t, { attributes: !0, attributeFilter: ["class"], subtree: !0 });
    }
    // ---------- reviews: summary, tags, filtered list ----------
    async insertReviews() {
      const e = this.data.highlights;
      if (!e || !e.summary && !e.tags.length || (await p("#stamped-reviews-tab"), this.ensureReviews(), this.observing)) return;
      this.observing = !0;
      const t = document.querySelector("#stamped-main-widget") ?? document.body;
      new MutationObserver((s) => {
        s.some((r) => !(r.target instanceof Element && r.target.closest(".vv-sh-reviews"))) && this.ensureReviews();
      }).observe(t, { childList: !0, subtree: !0 });
    }
    ensureReviews() {
      var s;
      const e = document.querySelector("#stamped-reviews-tab");
      if (!e || (s = e.firstElementChild) != null && s.classList.contains("vv-sh-reviews")) return;
      const t = e.querySelector(":scope > .vv-sh-reviews");
      t ? e.prepend(t) : (e.insertAdjacentHTML("afterbegin", W(this.data.highlights)), this.summaryTracked || (this.summaryTracked = !0, k(e.querySelector(".vv-sh-reviews__summary, .vv-sh-reviews__tags"), "view_summary")), this.selected && this.renderFiltered());
    }
    idsFor(e) {
      var s;
      const t = ((s = this.data.highlights) == null ? void 0 : s.mentions) ?? {};
      return Object.keys(t).filter((i) => t[i].some((r) => r.aspect === e));
    }
    async selectTag(e) {
      var t;
      if (this.selected = e, this.page = 1, e) {
        this.sort = E[((t = document.querySelector("#stamped-sort-select")) == null ? void 0 : t.value) ?? ""] ?? null;
        const s = document.querySelector(".vv-sh-reviews"), i = s == null ? void 0 : s.querySelector(".vv-sh-reviews__tags");
        i && (i.innerHTML = x(this.data.highlights.tags, e));
        const r = s == null ? void 0 : s.querySelector(".vv-sh-reviews__viewing");
        r && !r.textContent && (r.textContent = "Loading reviews…"), this.cards ?? (this.cards = B(this.productId).catch(() => (this.cards = null, /* @__PURE__ */ new Map())));
        const a = await this.cards;
        if (this.selected !== e) return;
        a.size || (this.selected = null);
      }
      this.renderFiltered();
    }
    async renderFiltered() {
      const e = document.querySelector(".vv-sh-reviews"), t = document.querySelector("#stamped-reviews-tab");
      if (!e || !t) return;
      const s = this.selected;
      e.querySelector(".vv-sh-reviews__tags").innerHTML = x(this.data.highlights.tags, s);
      const i = e.querySelector(".vv-sh-reviews__viewing"), r = e.querySelector(".vv-sh-reviews__list"), a = e.querySelector(".vv-sh-reviews__pages");
      if (t.classList.toggle("vv-sh-filtered", !!s), !s) {
        i.innerHTML = r.innerHTML = a.innerHTML = "";
        return;
      }
      const o = await this.cards ?? /* @__PURE__ */ new Map();
      if (this.selected !== s) return;
      const c = [...o.keys()].filter((d) => this.idsFor(s).includes(d)), h = new Map(
        c.map((d) => {
          var A;
          const u = o.get(d);
          return [d, { rating: Number(u.dataset.rating), date: ((A = u.querySelector(".created")) == null ? void 0 : A.textContent) ?? "" }];
        })
      ), l = G({ ids: c, available: h, page: this.page, sort: this.sort });
      this.page = l.page, i.innerHTML = Z({ from: l.from, to: l.to, total: l.total, aspect: s }), r.replaceChildren(...l.ids.map((d) => this.markedCard(o.get(d), d, s))), a.innerHTML = J(l.page, l.pages);
    }
    // A copy of the Stamped card with the quote for this aspect in <mark>.
    markedCard(e, t, s) {
      var c, h;
      const i = e.cloneNode(!0);
      i.removeAttribute("id"), i.querySelectorAll("img[data-src]").forEach((l) => l.src = l.dataset.src);
      const r = ((h = (c = this.data.highlights.mentions[t]) == null ? void 0 : c.find((l) => l.aspect === s)) == null ? void 0 : h.quote) ?? "", a = i.querySelector(".stamped-review-content-body"), o = a && Q(se(a.textContent ?? ""), r);
      if (a && o) {
        const l = document.createElement("mark");
        l.className = "vv-sh-quote", l.textContent = o[1], a.replaceChildren(o[0], l, o[2]);
      }
      return i;
    }
    async openReviews(e) {
      var t;
      (t = document.querySelector('a.tab_link[href="#tab4"]')) == null || t.click(), document.querySelector(".vv-sh-reviews") || (this.scrollTo(document.querySelector("#stamped-main-widget")), await p(".vv-sh-reviews")), e && await this.selectTag(e), this.scrollTo(document.querySelector(".vv-sh-reviews"));
    }
    // Desktop: the theme (custom.min.js) places the Appstle One-Time / Subscribe box with an absolute top
    // taken from the size list once. Our blocks push the size list down, so repeat the theme's formula.
    keepAppstleAligned() {
      const e = document.querySelector(".product-meta");
      if (!e) return;
      const t = () => {
        const s = document.querySelector(".appstle-widget-container"), i = document.querySelector(".product-form__variants"), r = i == null ? void 0 : i.querySelector(".grid-item_container");
        s != null && s.style.top && i && r && (s.style.top = `${i.offsetTop + r.offsetTop}px`);
      };
      t(), new ResizeObserver(t).observe(e);
    }
    // ShopifyAnalytics.meta can exist (currency only) before the inline script adds page and product to it.
    async product() {
      var e;
      for (let t = 0; t < 150; t++) {
        const s = (e = window.ShopifyAnalytics) == null ? void 0 : e.meta;
        if (s != null && s.page) return s.product;
        await ee(100);
      }
    }
    async insertPanel() {
      var r;
      const e = (r = this.data.highlights) == null ? void 0 : r.panel;
      if (!(e != null && e.length)) return;
      const t = await p(".product-meta"), s = await p("#pdp-review-stars");
      if (document.querySelector(".vv-sh-panel")) return;
      const i = t.querySelector(".vv-sh-scent");
      i ? i.insertAdjacentHTML("beforebegin", L(e)) : t.insertAdjacentHTML("beforeend", L(e)), document.querySelector(".vv-sh-panel__rating").append(s), k(document.querySelector(".vv-sh-panel"), "view_panel");
    }
    // Inserted as soon as .product-meta exists (no wait for DOMContentLoaded, so the buy box doesn't jump late).
    // The link targets live further down the page: links whose target is missing are removed once it is parsed.
    async insertScent() {
      var i, r;
      const e = await p(".product-meta");
      if (document.querySelector(".vv-sh-scent")) return;
      const t = K({
        category: m.category,
        intensity: this.data.intensity,
        notes: this.data.notes,
        smellsLike: this.data.smellsLike ?? null,
        feelsLike: this.data.feelsLike ?? null,
        hasProfile: !0,
        hasUsage: m.category === "FO"
        // spec: Usage rates link on FO only
      });
      if (!t) return;
      e.insertAdjacentHTML("beforeend", t);
      const s = e.querySelector(".vv-sh-scent");
      k(s, "view_scent"), await te(), this.profileHeading() || (i = s.querySelector(".vv-sh-scent__profile")) == null || i.remove(), this.usageCard() || (r = s.querySelector(".vv-sh-scent__usage")) == null || r.remove(), s.children.length || s.remove();
    }
    bindEvents() {
      document.addEventListener("click", (e) => {
        var o;
        const t = e.target, s = t.closest(".vv-sh-tag"), i = t.closest(".vv-sh-reviews__clear"), r = t.closest("[data-vv-page]"), a = t.closest(".vv-sh-dots__dot");
        if (a) {
          const c = a.dataset.mediaId;
          (o = document.querySelector(`.product-gallery__thumbnail[data-media-id="${c}"]`)) == null || o.click();
          return;
        }
        !s && !i && !r || (e.preventDefault(), s && (w("click_tag", s.dataset.aspect), this.selectTag(s.dataset.aspect === this.selected ? null : s.dataset.aspect)), i && (w("click_clear", this.selected ?? ""), this.selectTag(null)), r && (this.page = Number(r.dataset.vvPage), this.renderFiltered(), this.scrollTo(document.querySelector(".vv-sh-reviews__viewing"))));
      }), document.addEventListener("change", (e) => {
        const t = e.target;
        if (t.id !== "stamped-sort-select" || !this.selected) return;
        const s = E[t.value];
        if (!s) return void this.selectTag(null);
        this.sort = s, this.page = 1, this.renderFiltered();
      }), document.addEventListener("click", (e) => {
        const t = e.target, s = t.closest(".vv-sh-panel__link"), i = t.closest(".vv-sh-scent__profile"), r = t.closest(".vv-sh-scent__usage");
        !s && !i && !r || (e.preventDefault(), s && (w("click_panel_aspect", s.dataset.aspect), this.openReviews(s.dataset.aspect)), i && (w("click_full_scent_profile"), this.openTab("#tab1", this.profileHeading())), r && (w("click_usage_rates"), this.scrollTo(this.usageCard())));
      });
    }
    openTab(e, t) {
      var s;
      (s = document.querySelector(`a.tab_link[href="${e}"]`)) == null || s.click(), this.scrollTo(t);
    }
    // The header section is position: sticky only inside its own group, so it scrolls away (checked at 375 and
    // 1440 px). If it is on screen after the scroll anyway, keep the target below it.
    scrollTo(e) {
      if (!e) return;
      const t = document.querySelector('[id*="__header"]'), s = e.getBoundingClientRect().top + window.scrollY - 16, i = t && t.getBoundingClientRect().bottom > 0 && getComputedStyle(t).position === "fixed";
      window.scrollTo({ top: i ? s - t.offsetHeight : s, behavior: "smooth" });
    }
  }
  ((n) => {
    m = n, f = n.loc, H({ name: n.name, dev: "YK" }), new ie();
  })(ne);
})();
//# sourceMappingURL=index.js.map
