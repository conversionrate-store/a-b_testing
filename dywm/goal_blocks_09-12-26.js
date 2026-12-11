(function() {
  "use strict";
  const x = `.gb_section {
  display: flex;
  flex-direction: column;
  gap: 48px;
  max-width: 1224px;
  margin: 0 auto;
  padding: 48px 0 80px;
  font-family: "DM Sans", sans-serif;
}
@media (max-width: 1260px) {
  .gb_section {
    padding-left: 18px;
    padding-right: 18px;
  }
}
@media (max-width: 63.9375em) {
  .gb_section {
    gap: 32px;
    padding: 32px 18px 48px;
  }
}
.gb_section * {
  box-sizing: border-box;
}
.gb_section a,
.gb_section a:hover,
.gb_section a:focus {
  text-decoration: none;
  color: inherit;
}
.gb_section svg {
  display: block;
}

.gb_section .gb_head {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 24px;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_head {
    gap: 8px;
    margin-bottom: 12px;
  }
}
.gb_section h2.gb_h2.gb_h2 {
  margin: 0;
  color: #2b3635;
  font-size: 32px;
  font-weight: 700;
  line-height: 42px;
  letter-spacing: normal;
  text-transform: none;
}
@media (max-width: 63.9375em) {
  .gb_section h2.gb_h2.gb_h2 {
    color: #000;
    font-size: 20px;
    line-height: 28px;
  }
}
.gb_section .gb_further h2.gb_h2.gb_h2 {
  margin-bottom: 24px;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_further h2.gb_h2.gb_h2 {
    margin-bottom: 12px;
  }
}
.gb_section .gb_lead {
  margin: 0;
  color: #5b6362;
  font-size: 17px;
  line-height: 24px;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_lead {
    font-size: 14px;
  }
}

.gb_section .gb_goals_grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_goals_grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
.gb_section a.gb_goal {
  position: relative;
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px 24px 24px 32px;
  background: #fff;
  border: 1px solid #e3eceb;
  border-radius: 16px;
  overflow: hidden;
  transition: border-color 0.2s, box-shadow 0.2s;
}
@media (max-width: 63.9375em) {
  .gb_section a.gb_goal {
    gap: 12px;
    padding: 16px 16px 16px 20px;
  }
}
.gb_section .gb_lotus {
  position: absolute;
  top: 50%;
  right: -18px;
  width: 260px;
  height: 260px;
  transform: translateY(-50%);
  pointer-events: none;
}
.gb_section .gb_lotus svg {
  width: 100%;
  height: 100%;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_lotus {
    right: -19px;
    width: 210px;
    height: 210px;
  }
}
.gb_section .gb_goal_text {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.gb_section .gb_goal_title {
  color: #272727;
  font-size: 24px;
  font-weight: 700;
  line-height: 32px;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_goal_title {
    font-size: 18px;
    line-height: 24px;
  }
}
.gb_section .gb_goal_sub {
  color: #757575;
  font-size: 16px;
  line-height: 24px;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_goal_sub {
    font-size: 14px;
    line-height: 20px;
  }
}
.gb_section .gb_goal_icon {
  position: relative;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 100px;
  background: #f5f8fa;
  transition: background 0.2s;
}
.gb_section .gb_goal_icon svg {
  width: 40px;
  height: 40px;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_goal_icon {
    width: 52px;
    height: 52px;
  }
  .gb_section .gb_goal_icon svg {
    width: 32px;
    height: 32px;
  }
}
.gb_section .gb_round_btn {
  position: relative;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 18px;
  background: #fff;
  filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.1));
  transition: background 0.2s;
}
.gb_section .gb_round_btn svg {
  width: 20px;
  height: 20px;
}
.gb_section .gb_round_btn path {
  transition: stroke 0.2s;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_round_btn {
    width: 32px;
    height: 32px;
  }
}
@media (hover: hover) {
  .gb_section a.gb_goal:hover {
    border-color: #cfe0e7;
    box-shadow: 0 8px 24px 0 rgba(0, 0, 0, 0.08);
  }
  .gb_section a.gb_goal:hover .gb_goal_icon {
    background: #e6eff3;
  }
  .gb_section a.gb_goal:hover .gb_round_btn {
    background: #007170;
  }
  .gb_section a.gb_goal:hover .gb_round_btn path {
    stroke: #fff;
  }
}
.gb_section a.gb_goal:active {
  border-color: #cfe0e7;
  box-shadow: 0 8px 24px 0 rgba(0, 0, 0, 0.08);
}
.gb_section a.gb_goal:active .gb_goal_icon {
  background: #e6eff3;
}
.gb_section a.gb_goal:active .gb_round_btn {
  background: #007170;
}
.gb_section a.gb_goal:active .gb_round_btn path {
  stroke: #fff;
}

.gb_section .gb_features_grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_features_grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
.gb_section a.gb_feature {
  position: relative;
  display: flex;
  height: 232px;
  padding: 24px 36px;
  background: #fff;
  border: 1px solid #e3eceb;
  border-radius: 16px;
  overflow: hidden;
  transition: border-color 0.2s, box-shadow 0.2s;
}
@media (max-width: 63.9375em) {
  .gb_section a.gb_feature {
    align-items: center;
    gap: 12px;
    height: 148px;
    padding: 12px;
  }
}
.gb_section .gb_feature_photo {
  position: absolute;
  top: 8px;
  right: 8px;
  bottom: 8px;
  width: 214px;
  border-radius: 12px;
  overflow: hidden;
}
.gb_section .gb_feature_photo img {
  display: block;
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: cover;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_feature_photo {
    position: relative;
    inset: auto;
    flex-shrink: 0;
    width: 120px;
    height: 120px;
  }
}
.gb_section .gb_feature_body {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  padding-right: 214px;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_feature_body {
    flex: 1 1 0;
    min-width: 0;
    justify-content: flex-start;
    gap: 6px;
    padding-right: 0;
  }
}
.gb_section .gb_feature_text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  max-width: 272px;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_feature_text {
    gap: 6px;
    max-width: none;
  }
}
.gb_section .gb_tag {
  padding: 4px 10px;
  border-radius: 100px;
  background: #e6eff3;
  color: #007170;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.72px;
  text-transform: uppercase;
  white-space: nowrap;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_tag {
    padding: 2px 8px;
    font-size: 11px;
    letter-spacing: 0.66px;
  }
}
.gb_section .gb_feature_title {
  color: #2b3635;
  font-size: 24px;
  font-weight: 700;
  line-height: 32px;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_feature_title {
    font-size: 18px;
    line-height: 24px;
  }
}
.gb_section .gb_feature_sub {
  color: #555;
  font-size: 16px;
  line-height: 24px;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_feature_sub {
    margin-top: -2px;
    font-size: 14px;
    line-height: 20px;
  }
}
.gb_section .gb_feature_btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px 12px 24px;
  border: 2px solid #007170;
  border-radius: 100px;
  color: #007170;
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  white-space: nowrap;
  transition: background 0.2s, color 0.2s, gap 0.2s;
}
.gb_section .gb_feature_btn svg {
  width: 20px;
  height: 20px;
}
.gb_section .gb_feature_btn path {
  transition: stroke 0.2s;
}
@media (max-width: 63.9375em) {
  .gb_section .gb_feature_btn {
    gap: 6px;
    padding: 2px 0 0;
    border: 0;
    border-radius: 0;
    font-size: 14px;
    line-height: 20px;
  }
  .gb_section .gb_feature_btn svg {
    width: 16px;
    height: 16px;
  }
}
@media (hover: hover) and (min-width: 64em) {
  .gb_section a.gb_feature:hover {
    border-color: #cfe0e7;
    box-shadow: 0 8px 24px 0 rgba(0, 0, 0, 0.08);
  }
  .gb_section a.gb_feature:hover .gb_feature_btn {
    gap: 12px;
    background: #007170;
    color: #fff;
  }
  .gb_section a.gb_feature:hover .gb_feature_btn path {
    stroke: #fff;
  }
}
@media (max-width: 63.9375em) {
  .gb_section a.gb_feature:active {
    border-color: #cfe0e7;
    box-shadow: 0 8px 24px 0 rgba(0, 0, 0, 0.08);
  }
}

.sfc-frontPageAnon__whatMovesYou.sfc-section {
  display: none !important;
}

.gb_usp,
.gb_hero_lotus {
  display: none;
}

.pfq_entry.gb_hero {
  background: transparent;
}

@media (min-width: 64em) {
  body {
    --gb-gutter: 18px;
  }
}
@media (min-width: 64em) and (min-width: 1440px) {
  body {
    --gb-gutter: 60px;
  }
}
@media (min-width: 64em) {
  body.ux .o-page__header .o-region--header {
    padding-inline: max(var(--gb-gutter), (100% - 1320px) / 2);
  }
  body.ux .o-page__header .block-system-branding-block--header .site-logo--desktop {
    width: 151px;
    margin-inline: 0;
  }
  body.ux .o-page__header .block-system-branding-block--header .site-logo--desktop img {
    width: 100%;
    height: auto;
  }
  .pfq_entry.gb_hero {
    padding: 40px var(--gb-gutter) 0;
  }
  .pfq_entry.gb_hero .pfq_entry__inner {
    align-items: stretch;
    max-width: 1320px;
    margin: 0 auto;
  }
  .pfq_entry.gb_hero .pfq_entry__card {
    position: relative;
    flex: 0 0 52.7273%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 16px;
    padding: 32px 40px;
    border-radius: 18px 0 0 18px;
    overflow: hidden;
  }
  .pfq_entry.gb_hero .pfq_entry__card > * {
    position: relative;
    margin: 0;
  }
  .pfq_entry.gb_hero .gb_hero_lotus {
    position: absolute;
    display: block;
    top: -136px;
    left: calc(50% + 376.5px);
    width: 841px;
    height: 841px;
    transform: translateX(-50%);
    pointer-events: none;
  }
  .pfq_entry.gb_hero .gb_hero_lotus svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  .pfq_entry.gb_hero .pfq_entry__header {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin: 0;
  }
  .pfq_entry.gb_hero .pfq_entry__header h1 {
    margin: 0;
  }
  .pfq_entry.gb_hero .pfq_entry__header h1 .pfq_entry__break {
    display: inline;
  }
  .pfq_entry.gb_hero .pfq_entry__header h1 {
    color: #2b3635;
    font-size: 42px;
    font-weight: 700;
    line-height: 52px;
  }
  .pfq_entry.gb_hero .pfq_entry__header p {
    max-width: none;
    margin: 0;
    color: #5b6362;
    font-size: 18px;
    line-height: 26px;
  }
  .pfq_entry.gb_hero .pfq_entry__question {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin: 0;
  }
  .pfq_entry.gb_hero .pfq_entry__question h2 {
    margin: 0;
    color: #000;
    font-size: 18px;
    font-weight: 700;
    line-height: 26px;
  }
  .pfq_entry.gb_hero .pfq_entry__options {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  .pfq_entry.gb_hero .pfq_entry__option {
    gap: 4px;
    height: 52px;
    margin: 0;
    padding: 0 16px;
    border-width: 2px;
    border-color: #d6d6d6;
    border-radius: 12px;
    background: #f9f9f9;
  }
  .pfq_entry.gb_hero .pfq_entry__option-label {
    color: #2b3635;
    font-size: 16px;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: -0.3px;
    min-width: 0;
  }
  .pfq_entry.gb_hero .pfq_entry__option-chevron svg {
    width: 18px;
    height: 18px;
  }
  .pfq_entry.gb_hero .pfq_entry__stats {
    display: none;
  }
  .pfq_entry.gb_hero .pfq_entry__rating {
    justify-content: center;
    gap: 4px;
    margin: 0;
    color: #2b3635;
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
  }
  .pfq_entry.gb_hero .pfq_entry__rating-stars {
    display: flex;
    gap: 1px;
  }
  .pfq_entry.gb_hero .pfq_entry__rating-stars svg {
    width: 14px;
    height: 14px;
  }
  .pfq_entry.gb_hero .pfq_entry__image {
    position: relative;
    flex: 1 1 auto;
    aspect-ratio: auto;
    min-height: 438px;
    margin: 0;
    border-radius: 0 18px 18px 0;
    overflow: hidden;
  }
  .pfq_entry.gb_hero .pfq_entry__image img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    object-fit: cover;
    border-radius: 0;
  }
  .pfq_entry.gb_hero .gb_usp {
    position: absolute;
    left: 16px;
    right: 16px;
    bottom: 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 28px;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    box-shadow: 0 8px 24px 0 rgba(15, 41, 51, 0.12);
  }
  .pfq_entry.gb_hero .gb_usp_item {
    display: flex;
    flex-direction: column;
    align-items: center;
    white-space: nowrap;
  }
  .pfq_entry.gb_hero .gb_usp_item b {
    color: #2b3635;
    font-size: 20px;
    font-weight: 700;
    line-height: 26px;
  }
  .pfq_entry.gb_hero .gb_usp_item span {
    color: rgba(43, 54, 53, 0.72);
    font-size: 13px;
    line-height: 18px;
  }
  .pfq_entry.gb_hero .gb_usp_divider {
    width: 1px;
    height: 32px;
    background: rgba(43, 54, 53, 0.12);
  }
}
@media (max-width: 63.9375em) {
  .pfq_entry.gb_hero .pfq_entry__option {
    gap: 8px;
    padding-left: 14px;
    padding-right: 14px;
  }
  .pfq_entry.gb_hero .pfq_entry__option-label {
    font-size: 14px;
    letter-spacing: -0.2px;
    min-width: 0;
  }
  .pfq_entry.gb_hero .pfq_entry__rating {
    gap: 6px;
    font-size: 13px;
    white-space: nowrap;
  }
}
@media (max-width: 63.9375em) and (max-width: 359px) {
  .pfq_entry.gb_hero .pfq_entry__rating {
    white-space: normal;
  }
}
@media (max-width: 63.9375em) {
  .pfq_entry.gb_hero .pfq_entry__rating-stars svg {
    width: 12px;
    height: 12px;
  }
}
@media (max-width: 429px) {
  .gb_section .gb_feature_photo {
    width: 104px;
  }
  .gb_section .gb_feature_title {
    font-size: 17px;
    letter-spacing: -0.2px;
    white-space: nowrap;
  }
}
`, p = (e, n, t, i = "") => {
    window.dataLayer = window.dataLayer || [], window.dataLayer.push({
      event: "event-to-ga4",
      event_name: e,
      event_desc: n,
      event_type: t,
      event_loc: i
    }), h(`Event: ${e} | ${n} | ${t} | ${i}`, "success");
  }, d = (e) => new Promise((n) => {
    const t = document.querySelector(e);
    t && n(t);
    const i = new MutationObserver(() => {
      const o = document.querySelector(e);
      o && (n(o), i.disconnect());
    });
    i.observe(document, {
      childList: !0,
      subtree: !0
    });
  }), C = ({ name: e, dev: n }) => {
    const t = e.toLowerCase().replace(/\s/g, "_");
    p(`${t}_started`, `Experiment ${e} started`, "other", t), console.log(
      `%c EXP: ${e} (DEV: ${n})`,
      "background: #3498eb; color: #fccf3a; font-size: 20px; font-weight: bold;"
    );
  };
  class s {
    constructor(n) {
      this.elements = n instanceof s ? n.elements : typeof n == "string" ? Array.from(document.querySelectorAll(n)) : n instanceof Element ? [n] : Array.isArray(n) ? n : Array.from(n);
    }
    on(n, t, i) {
      return typeof t == "function" && (i = t, t = ""), this.elements.forEach((o) => {
        o.addEventListener(n, function(r) {
          var a;
          if (t !== "") {
            let l = (a = r.target) == null ? void 0 : a.closest(t);
            l && (i == null || i.call(l, r));
          } else
            i == null || i.call(o, r);
        });
      }), this;
    }
    addClass(n) {
      return this.elements.forEach(function(t) {
        t.classList.add(n);
      }), this;
    }
    removeClass(n) {
      return this.elements.forEach(function(t) {
        t.classList.remove(n);
      }), this;
    }
    toggleClass(n) {
      return this.elements.forEach(function(t) {
        t.classList.toggle(n);
      }), this;
    }
    each(n) {
      for (let t of this.elements)
        n(new s(t), this.elements.indexOf(t));
      return this;
    }
    style(n, t) {
      const i = n.split("-").map((o, r) => r === 0 ? o : o.charAt(0).toUpperCase() + o.slice(1)).join("");
      return this.elements.forEach(function(o) {
        o.style[i] = t;
      }), this;
    }
    find(n) {
      const t = this.elements.map((i) => Array.from(i.querySelectorAll(n)));
      return new s(t.flat());
    }
    attr(n, t) {
      return t ? (this.elements.forEach(function(i) {
        i.setAttribute(n, t);
      }), this) : this.elements[0].getAttribute(n);
    }
    text(n) {
      return n ? (this.elements.forEach(function(t) {
        t.textContent = n;
      }), this) : this.elements[0].textContent || "";
    }
    html(n) {
      return n ? (this.elements.forEach(function(t) {
        t.innerHTML = n;
      }), this) : this.elements[0].innerHTML;
    }
  }
  const u = (e) => new s(e), y = (e) => {
    let n = setInterval(function() {
      typeof window.clarity == "function" && (clearInterval(n), window.clarity("set", e, "variant_1"));
    }, 1e3);
  }, c = (e, n, t, i, o = 1e3, r = 0.5) => {
    let a, l;
    if (a = new IntersectionObserver(
      function(g) {
        g[0].isIntersecting === !0 ? l = setTimeout(() => {
          p(
            n,
            g[0].target.dataset.visible || i || "",
            "view",
            t
          ), a.disconnect();
        }, o) : (h("Element is not fully visible", "warn"), clearTimeout(l));
      },
      { threshold: [r] }
    ), typeof e == "string") {
      const g = document.querySelector(e);
      g && a.observe(g);
    } else
      a.observe(e);
  }, h = (e, n = "info") => {
    let t;
    switch (n) {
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
    console.log(`%c>>> ${e}`, `${t} font-size: 16px; font-weight: 600`);
  }, b = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="icon/arrow-right-24">
<path id="Vector" d="M5 12H19M13 18L19 12L13 6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#007170"/>
</g>
</svg>
`, m = `<svg width="260" height="260" viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Lotus watermark">
<path d="M194.588 20.9271C192.057 13.6618 189.326 7.8082 187.481 4.17886C185.768 0.809518 181.917 -0.786032 178.324 0.386002C174.449 1.64893 168.373 3.85945 161.439 7.21101C165.624 12.2683 169.886 18.161 173.597 24.727C180.859 22.7008 188.033 21.5435 194.588 20.9271Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M98.5606 7.2105C91.6264 3.85894 85.5504 1.64843 81.6758 0.385494C78.0825 -0.786539 74.2312 0.80901 72.5189 4.17835C70.6735 7.8082 67.943 13.6618 65.4115 20.9271C71.9664 21.5435 79.1413 22.7008 86.4035 24.7265C90.1136 18.1605 94.3757 12.2678 98.5606 7.2105Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M7.21051 98.5606C12.2704 94.3731 18.1661 90.1095 24.7351 86.3979C22.7141 79.1276 21.5603 71.944 20.9433 65.4054C13.6704 67.9384 7.81074 70.672 4.17835 72.5189C0.80901 74.2312 -0.786539 78.0825 0.385494 81.6758C1.64843 85.5504 3.85945 91.6269 7.21051 98.5606Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M0.386002 178.324C-0.786032 181.917 0.809518 185.768 4.17886 187.481C7.81176 189.328 13.6714 192.061 20.9443 194.594C21.5613 188.056 22.7151 180.872 24.7357 173.602C18.1656 169.89 12.2704 165.626 7.21051 161.439C3.85894 168.373 1.64843 174.449 0.386002 178.324Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M65.412 239.073C67.9435 246.338 70.674 252.191 72.5194 255.821C74.2317 259.19 78.083 260.786 81.6763 259.614C85.5509 258.351 91.6274 256.14 98.5611 252.789C94.3757 247.731 90.1141 241.839 86.404 235.273C79.1413 237.299 71.9669 238.457 65.412 239.073Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M161.439 252.789C168.373 256.141 174.449 258.351 178.324 259.614C181.917 260.786 185.768 259.191 187.481 255.821C189.326 252.191 192.057 246.338 194.588 239.074C188.033 238.457 180.859 237.3 173.597 235.274C169.886 241.839 165.624 247.732 161.439 252.789Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M252.79 161.439C247.73 165.626 241.834 169.89 235.264 173.602C237.286 180.872 238.439 188.055 239.056 194.594C246.329 192.061 252.189 189.327 255.821 187.48C259.191 185.768 260.786 181.917 259.614 178.323C258.351 174.449 256.141 168.373 252.79 161.439Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M259.614 81.6758C260.786 78.0825 259.191 74.2312 255.821 72.5189C252.188 70.672 246.329 67.9384 239.056 65.4054C238.439 71.9445 237.286 79.1281 235.264 86.3979C241.834 90.1095 247.729 94.3731 252.789 98.5606C256.141 91.6269 258.351 85.5504 259.614 81.6758Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M130.002 219.049C117.155 227.188 104.866 230.657 103.193 231.106C102.738 231.229 102.278 231.334 101.816 231.429C109.831 244.246 120.019 253.831 125.038 258.146C126.476 259.383 128.238 260 130 260C131.762 260 133.525 259.382 134.962 258.146C139.98 253.83 150.169 244.246 158.183 231.429C157.72 231.334 157.259 231.228 156.802 231.105C155.118 230.651 142.826 227.167 130.002 219.049Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M220.446 182.54C218.944 183.405 207.798 189.638 192.969 192.968C189.639 207.805 183.403 218.947 182.538 220.448C182.302 220.859 182.051 221.258 181.791 221.65C196.522 225.046 210.503 224.619 217.104 224.122C218.995 223.979 220.678 223.17 221.924 221.924C223.17 220.678 223.979 218.995 224.121 217.104C224.619 210.503 225.045 196.521 221.649 181.79C221.257 182.05 220.858 182.303 220.446 182.54Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M39.5526 77.4604C41.0558 76.5946 52.2023 70.3607 67.0319 67.0314C70.3612 52.2018 76.5946 41.0563 77.4594 39.5547C77.6965 39.1433 77.9479 38.7432 78.2079 38.3501C63.4778 34.9544 49.4956 35.381 42.8951 35.8776C39.1149 36.163 36.163 39.1139 35.8776 42.8961C35.3804 49.4966 34.9544 63.4788 38.3501 78.2094C38.7422 77.9499 39.1408 77.6975 39.5526 77.4604Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M258.146 134.962C259.383 133.524 260 131.762 260 130C260 128.238 259.382 126.476 258.146 125.038C253.83 120.019 244.245 109.83 231.427 101.815C231.333 102.276 231.229 102.737 231.106 103.196C230.657 104.868 227.185 117.157 219.05 130C227.183 142.84 230.656 155.129 231.106 156.802C231.23 157.262 231.333 157.723 231.427 158.184C244.245 150.17 253.831 139.981 258.146 134.962Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M28.8936 103.197C28.7702 102.738 28.6666 102.277 28.5727 101.816C15.755 109.83 6.16949 120.019 1.85358 125.038C-0.617438 127.913 -0.618453 132.086 1.85409 134.963C6.17 139.981 15.7555 150.17 28.5732 158.185C28.6671 157.723 28.7707 157.262 28.8946 156.802C29.342 155.135 32.8089 142.847 40.9496 129.999C32.8165 117.159 29.3441 104.871 28.8936 103.197Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M182.541 39.5552C183.404 41.0532 189.639 52.1952 192.969 67.0319C207.795 70.3607 218.941 76.593 220.443 77.4579C220.857 77.696 221.256 77.9494 221.65 78.2094C225.046 63.4783 224.62 49.4961 224.122 42.8951C223.98 41.0045 223.171 39.3216 221.925 38.0754C220.678 36.8292 218.995 36.0198 217.104 35.8776C210.504 35.3804 196.522 34.9539 181.792 38.3496C182.052 38.7427 182.304 39.1433 182.541 39.5552Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M77.4584 220.443C76.5936 218.943 70.3607 207.797 67.0314 192.968C52.2058 189.639 41.0588 183.407 39.5567 182.542C39.1438 182.304 38.7437 182.051 38.3506 181.791C34.9544 196.522 35.3809 210.504 35.8781 217.105C36.1635 220.885 39.1144 223.837 42.8966 224.122C49.4971 224.62 63.4803 225.046 78.2114 221.65C77.9489 221.255 77.6955 220.854 77.4584 220.443Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M129.997 40.9506C142.844 32.8124 155.133 29.343 156.807 28.8931C157.262 28.7707 157.721 28.6646 158.183 28.5707C150.168 15.754 139.98 6.16949 134.962 1.85358C132.087 -0.617438 127.913 -0.618453 125.037 1.85409C120.019 6.16949 109.831 15.7545 101.816 28.5707C102.279 28.6651 102.74 28.7712 103.197 28.8941C104.883 29.3486 117.175 32.8348 129.997 40.9506Z" fill="#DCE8EE" fill-opacity="0.2"/>
<path d="M169.339 212.841C169.754 212.12 178.275 197.13 179.637 179.637C197.13 178.275 212.12 169.754 212.841 169.34C215.833 167.616 217.292 164.095 216.395 160.76C216.179 159.957 211.603 143.332 200.197 130C211.603 116.668 216.179 100.043 216.395 99.2395C217.291 95.9052 215.833 92.384 212.841 90.66C212.12 90.2451 197.129 81.7235 179.637 80.3631C178.275 62.8704 169.754 47.8792 169.34 47.1587C167.616 44.1666 164.095 42.7077 160.76 43.6055C159.957 43.8213 143.332 48.3967 130 59.8027C116.667 48.3972 100.043 43.8218 99.24 43.6055C95.9052 42.7082 92.384 44.1671 90.6605 47.1592C90.2451 47.8798 81.725 62.8709 80.3631 80.3631C62.8704 81.725 47.8792 90.2456 47.1592 90.6605C44.1666 92.3845 42.7082 95.9057 43.6055 99.24C43.8213 100.043 48.3967 116.668 59.8027 130C48.3967 143.332 43.8213 159.957 43.6055 160.761C42.7087 164.095 44.1666 167.616 47.1592 169.34C47.8798 169.755 62.8704 178.276 80.3631 179.638C81.725 197.13 90.2456 212.121 90.6605 212.841C91.5223 214.338 92.8334 215.451 94.3462 216.077C95.859 216.704 97.5724 216.844 99.24 216.395C100.043 216.179 116.668 211.604 130 200.198C143.332 211.604 159.958 216.179 160.761 216.396C164.095 217.292 167.616 215.833 169.339 212.841ZM130 168.086C108.999 168.086 91.9138 151 91.9138 130C91.9138 108.999 108.999 91.9138 130 91.9138C151 91.9138 168.086 108.999 168.086 130C168.086 151 151 168.086 130 168.086Z" fill="#DCE8EE" fill-opacity="0.2"/>
</g>
</svg>
`, w = `<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="DYWM duotone icon / Beginners">
<path id="Vector" d="M8 12C10.2091 12 12 10.2091 12 8C12 5.79086 10.2091 4 8 4C5.79086 4 4 5.79086 4 8C4 10.2091 5.79086 12 8 12Z" fill="#FAA900"/>
<path id="Vector_2" d="M24 41V23" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke="#007DB8"/>
<path id="Vector_3" d="M24 29C24 21 18.5 17 10 17C10 25 15.5 29 24 29Z" fill="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke="#007DB8"/>
<path id="Vector_4" d="M24 23C24 14 29.5 8.5 38.5 8.5C38.5 17.5 33 23 24 23Z" fill="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke="#007DB8"/>
<path id="Vector_5" d="M15 41H33" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke="#007DB8"/>
</g>
</svg>
`, v = `<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="DYWM duotone icon / Better Sleep">
<path id="Vector" d="M37.4997 29C36.7913 31.5197 35.4358 33.8103 33.5681 35.6439C31.7003 37.4776 29.3852 38.7907 26.8528 39.4526C24.3205 40.1145 21.659 40.1022 19.1328 39.417C16.6067 38.7318 14.3038 37.3975 12.453 35.5467C10.6022 33.6959 9.26787 31.393 8.58267 28.8669C7.89747 26.3407 7.88521 23.6792 8.54713 21.1469C9.20904 18.6145 10.5221 16.2994 12.3558 14.4316C14.1894 12.5639 16.48 11.2084 18.9997 10.5C16.5465 12.9533 15.1682 16.2806 15.1682 19.75C15.1682 21.4679 15.5066 23.1689 16.164 24.7561C16.8214 26.3432 17.785 27.7853 18.9997 29C20.2144 30.2147 21.6565 31.1783 23.2436 31.8357C24.8308 32.4931 26.5318 32.8315 28.2497 32.8315C31.7191 32.8315 35.0465 31.4533 37.4997 29Z" fill="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke="#007DB8"/>
<path id="Vector_2" d="M36 6C36.96 10.44 37.56 11.04 42 12C37.56 12.96 36.96 13.56 36 18C35.04 13.56 34.44 12.96 30 12C34.44 11.04 35.04 10.44 36 6Z" fill="#FAA900"/>
</g>
</svg>
`, k = `<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="DYWM duotone icon / Strength &#38; Flexibility">
<path id="Vector" d="M16 24H32" stroke-width="3" stroke-linecap="round" stroke="#FAA900"/>
<path id="Vector_2" d="M5 19V29M43 19V29" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke="#007DB8"/>
<path id="Vector_3" d="M13 11H12.5C10.8431 11 9.5 12.3431 9.5 14V34C9.5 35.6569 10.8431 37 12.5 37H13C14.6569 37 16 35.6569 16 34V14C16 12.3431 14.6569 11 13 11Z" fill="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke="#007DB8"/>
<path id="Vector_4" d="M35.5 11H35C33.3431 11 32 12.3431 32 14V34C32 35.6569 33.3431 37 35 37H35.5C37.1569 37 38.5 35.6569 38.5 34V14C38.5 12.3431 37.1569 11 35.5 11Z" fill="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke="#007DB8"/>
</g>
</svg>
`, B = `<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="DYWM duotone icon / Pain Relief">
<path id="Vector" d="M24 41C24 41 7 31 7 19.5C7 14 11 10 16 10C19.5 10 22.5 12 24 15C25.5 12 28.5 10 32 10C37 10 41 14 41 19.5C41 31 24 41 24 41Z" fill="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke="#007DB8"/>
<path id="Vector_2" d="M14 23H19L21.5 18L26 28L28.5 23H34" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke="#007DB8"/>
<path id="Vector_3" d="M43 2V8M40 5H46" stroke-width="2.5" stroke-linecap="round" stroke="#FAA900"/>
</g>
</svg>
`, M = "data:image/webp;base64,UklGRniYAABXRUJQVlA4IGyYAACw4gGdASrgAeABPm0uk0akIqGmrTcqSNANiWNLnVwmiDBqvp6dLz1W7u9p8MV56mNftP9T8rvy3+iblf0u+YafWUV4Nmj+499D/wesr9WfsH8Bn61+p71L+Zf+h/6f9qfev9Pf+h9RD/O9Up6B3nLfmN8Rf9v/8f7se1///+zl1Gnlx+98EfJ78//hvRjxn9s2od4F51f6rvd+Uf017BHtfzf/wP227yjeP93/7PUO93fwH/k/z3rY/rea3716gfmJ3zPsvsBfrj1d/9zyH/s3/H9gn9mPT3/+n//+HP76f//3h/3pQNKy/n/n3jbxi3cjmTSPxKbeMu0I84ZjPj2xADSlulInNRhFM33sfNB+JSLyV0LD4xHA3WaBX3Xt8XjGKFHKlqEicX4lulLX2Lq2J5u07EKo+rIbqKshhgx7T/+gkNJaruI1OzVsn7IwMFapVBJSAlpWEay0M8IdfyajuRuh32xOqQznv8o5V0WLoUhbhRpHBegg7aiKl8Zqy82d0w7xhot0xc7GBkftwduyUTOYmv/J4wJkrMkK2eIj3Y+zgYIDogT5oefg1Al2Cqi9xoDfsstGSHV4M/JZo8nR0V4XZLHoNsVvpYTUJeaSycAvsLQNoCFhyL9lJRRRTz5GYkwTr8uChGYEDzM+uK9/TLL2A4k9UuzKbRMajnSVZq9jNfJBiFnJxiTc08NUsWPO6e9TUigNAJRDCVWCb+MXGlUqcMnbl+jcrPWfjNJ1M8ZN5XhHms1IEyFavQGIzWWD63yygz21QIkEU5X/HNxjHl6sXa6DBBwXGimBVnEoFA3p2zymNGBp+cWj0r15qzDD3uC1x0Nr/Dy4N6e/H2ec3WustqZa1zUbgD0g4Xu47ZcRC2ejmOGwcpP/e2sjDwYrJSD2KWRNLo6zorP8Hvy2RFmg5BBpV4v7XoMCfwM07sJLMdnL7Vve1QG4WpGlcRMYnn+yPQXhZl5gb62bFbUKjOXRTBKW9Y5nyp/fYqdR3R6POGl/6b4VAmBoUeibNmqJ9Ot7HFi6MKo8QJIUXCkOl64BRMlTEiXxc6KP3LgP/+X91yl5blxjuihOF7q6LR8qs2/ovFfMrDMR7Rof3I1+c5TI4ZSD+TA+zlx3/8lTz/h37P6zgsnV1TTENsiuJUNy+MX/QSg4aj620n/0bqMDqm230urexNdz/FgfVimU8I/KdqgUtmTDTbZSwiIsSeYm3bRxJp4QoJ+IUbahsDQrKWNqFNT+2T+9lB7FyPmNBuJdFDBz+jWIhs+dTll+Wcv8WNq2m87URNyC+92czf+EDW+dy9kgnidtqTm7QO+Jv8cNS1MrX0e5gQhh8at/wTmOby6qodghGYOJcfXqCYHZ/8K4fh4irjWAbpPDP+VFTSvBC46DaAq/fwDFm7oa+bv9MHya/S9ov8uHZ7iItE1r7Foel3JapRq90HHoW2iRsAbHSMHIJigtU3DSDtWx1CYtvcFhI12C+NkRM6ocmj1jEodCZb+TGriMoqI/bz5A/d2HSvJ4L4kV26MkZkyGZn8f7+efV57Ng/84ZrMqcJ5yDFB8VO9D+1MrgLWmqUMIFhzoB+umDuOZwsjRkK8IfsMs716waE8oiv5Fkp8aqz5da7kpnFV8Nm+ePN1BZHindfSki0RuUtuhbDZtejWO+lGOtuJtuXzMfb6WNEsPJjtWWZhlXNhiEFGS8/bIt6/HoShV5Pon5eKvNHk1mqa36RJIJ/kuPkFN9ZWPsNC95Y068n80cRAF371pDCuOS4ZaLHFOfBBEKPB4aTB0gYwwmpZ27LktMcM1oT8PBVhsUU5ydijxtyg/9lmcxNoK9dBOmcfucd6yOuiUMB8Roc3HfX5yKnwPYP4uaeu4ySLIkzs5GGvteIysbkclz1GZFs0grf6OZg+udH7FGIW9ed8zV/vZIbHxVtVNXtbWXi3CmKmydh+24Y9CzgGaLJnrI0xfj1PsrNYAIDcwIN7Cj1QnhMzbaRkV5jrV6xjhSBK7h85fleBGw74RXjHKpLz2wSQ86MxTtjQYClBQa9gbErkqPxCwWDI6H9gsxnTK0SrTeox5gwf1vGSIr4cTeS9EH+jcyQsw+9oHzOCDnMPjnqjHgxc9K5o443fSsopGR1Cj0IYH/1oeNpbTVev7lhQcQUOiu8HhBMomCICkeaeAhBI7MfUWLodkYT6cfa3lYUTS9twOIylYDA5MTtqGe0elhg2BOwwwNE5pmJI0FIwIjA2BlNjw0nvHILYFYiurFM/AhafYmmbjG98QOqFTs4Ou/+k1Fp+cnNzvX1QKpyOdt/g/X1VB4OSHlMFC6fZA14dCWgGkfQsp5xwuUL6sUZpzcyVD39ZENDH+FzRiKk//gnnNB8kcmurx5EAbF5lytMSPh/9rln4AhzWjWhxoHDsPymfKZR/c8EIEelvJ03gYQskl6K9/8tBxWeCH8ymGGAeV7tZPgx/1wmGy76Rd2G4omdVACksT/A9cFeK1Z+8FJiTBG5VIBT3q7BZgpCwzt/a6fPLtpVFentkrto/P7zZ5BRH6pEOyPOuB6OYpyQKv3EPl1WscyP9eC4b0PqmqGtmiRKaDyTDlH3cAk9QxhWZQflvP9K18bw6g2A6zhhCVgy9DdQGL2TSGSvc7a9fatSJHmY5ZIACPL3y2iSjFq8Ory7sPndY9GfcQ9D+uSFD4HeFgWQn0iMwUojgnOX30M92/3rGDoyrkQpXYvLHLzyae6WmTN0xPfBLLYYZIXpjrwL+DS2XFipbCo5jeXWTWfS9dY1MwglMnIcbhtgQn5gmmV9DA+irpqZxNBTA5NbFWBmPqnkwbw4jck7WUuARhqTwg3dqY344OFPJUcWqjP5SchfgQUSVlnYpC+nm758p0i/9csp/eGRFOhXCycAhnM7xV7CLK6MDyG7UmIVYR+eADx6aXlZThkrMrl6efeKzY2R9nYfjxJds7pwvK6Qkh6YZjGZaQO7rUIVajW2nlvdi7eXJdGJ3nJ+1gT0W4kdNJz+TRg7mlOgiYIhpzgq0TwmtDWzOPWPB/T3Qs7vc6s2uyjR4G0YXpydrqCBlS3pxoX5xA5rDvjYSU2anscTRl3mR8JsomFpPJgpCzddy1ymEIS3sQKgLrCU9i1mE7LLF5jZsuOu4TrQcrnfQ+RyyxdcHTmmifSo/wzzGz1/s3+Dhpsrn4782OPfXy0NyL7iLY1pRtApSfYBdXad0xjtpB7E7tf3/r0wq9eoxOuwEHqv72d5lLNoEdBp3MWLS2q08gRP5Md0PNEfnwuCN6440tWS1hOQ8H9thf8rUa73phjfR9mGdBSIiLzWJ+HQeTpJInJIgpNp8JXHZZoI1/9FAG1J8a71xpUNc3RbP4A0yQy0skKyXUeqVoJv3QHHYwe8T6d14bSQR+m55teUlyYD0R/373dN9HvQNxE542Z4/Sz3ttfSpNvVlbIQOWsDrq4Hf4H+9+ZjfnU/cPMI4QJBvXbpb8UjuNJWailtTTLJBrXSa4UcvF5Kq8/1eC4mlQB3Tdk2RL6sJLRNK3lUV/E2VA6oEYDi6stB8uRkcBunE8EHLZ8skBLSsL0sS33v5aXSjEQ9pWA6PZYkdcB9m8gmc1K8lj7i9dFw15n65Wh0BKGWcC4hNl7QCrHG1jjEqGCI/J3vNiTKjYkevpFT8c/khlxvdSxWAfXRWiXw8kS24qH1UAC17kXu7Gc7ySkDy8xoDgWrl5R7FaK765zz41LujmMUpLE6l6ALMnUD7F0EorrQn1fRFi58FDv4KavGZdYRW/Af4sS78n64vFpoYM8uvsbpwg8tXwQXo/Rs4CPcCdiJtl2oXYzWJ7jusDXegXvRtKiM19ErZy0qYfnOW4OMTG93Onz7qzf0eRLyQQmjoi/M/b+QJuHRIQfgp83rijjdJcnSpY/wCUsEIhgLhnzz6+UisZ/OINazlt6eVPyL3XG8aqTltgNsL2E8tOzi90w92DjOlwQR4uUfXK91ncy2h2ETfk9uiWoiDcSfiydLgMQI0JHgxEG2e9xMVDxrUD1fEz4Bd8R26ZyaBhoqRx6aUr36RXa58nrIf1hiahU4ois7ZP3rtaCV6uXFEHfqZUmKTwa+fPB0QnovLnlREf0NrylnGc80DE03vTDEHiklPq3bCvvIL73gpwVM6mvBTfsaC2DMMSbRB1UQVcvbIIgLR3HGOxk/pIEIzucISXZFR+bLUC3OTfaZOBMEcsXocWJ7SUQ6XRWdGts141tsbwcqT/ES6pdq/IzqmUJ76N5KJxMuuVHBjMy5Q91JXxroFvq53UiGA1D9jlQyQ2XH4CigQV/iVvoyz0zHns4/UwAZt0XWatC0LeN2GSH5wtD9rDMKAeHSiMtg6Y3nGeOb2qX+tdSR4C56q0JluH3L+QnbDsbLih+6ZT8f3dBpT4hJ3Jhbcnsns7mT60/gdaN9lLj0mZ/dFWQYH+q2ZGk94fEwx072ktUGf8DQWSo1RK2B+zZ+xeRVFF96NR+OPNxaknPnAxydIwC3rLKrzuDyzE6keogFvlelhnnWl6BDkJBh+nImOgiVMAp62n2h4y//zmh4cWHflOSewl+60LWL+m/zppnYAffRVTCJe5f90JIXm0SnwdpH3D2bzDRgiWT9urb+J64Zp/JLMeyxZ3Lw5Uad1rnWiWYJSXFfUN5F4hNcL+MdUb+H7SxQuSmnQc31SOWe9iQWv07RDpt/DV6zzM8yS8Uqk8PwB0Kvhe8LpHulLvxDUHdF1XxvVNsH+EphIi59XhfOUIsvktnQXmeytp/91SMbtl+8E0BWoT31vNbHef7xt5cm6k4KZP6EqrVSRvV6krYqDzvjsY4SY0I75y27cZdxgaVymsjOn3DupLjW0x2rNYAlfn/E4np348WsxOkqJYnpTrL13R2pMwQo4txVXt/BzxxeneNwU8a51nUiFvsDFAjE4/o2N3vss+rB1NRj1zPoQEJ95ZPXU6Gld6VJ7Qiv/j2rntizie5S2FNhMaZ9tz2Ffe264Dsu0vBHw9LXycy1UIuy8HFC8EpFHbM/p5dQFrILH4+lUHVS4TMxsb0zhkGgOZ3TUT44ItjSS0IEa0TAf0wd4q7gIkaFilOCb3dgcQDIyGeoeGncUIiWK7f5UY8D71P7s3etJm1/ROthBD9+MhKoFT4ypP7XF1izffJW/DgAAA/reb1//oJnJB5/PwSP/7Nv8TPzGftIkuaFWnsCuz5l4F3EIEb9l0IAC5GHxMBnNDqKapTgQloZiu1GRn/cJA85XlfJYbSxUbRhDvL4HStbbVBubh/XA0/NXAQVcmRobGm44IZuPyaezC50ayYRN+/A8fqwMwByt55YpIXIr6oPh62p/moBGgqH/DG4HEXvyBVAenGz3nVgJTFUX8n8tarftXMSWs2B8ELg/BoOVv876weDXVKDDp13GtHxHoDo7zq6VR1X+7uuNxTKD13kgdz3hC01qz1AFcsHfjA5to9FJslEPBGH51PqeLki3XQsWM2GCWUU8m4HluI+Osk7ujP1IR3IiLQ9PcjTyYYprtQ7A3wSvQDjmHbS4Yp37/vx1R1W6CGrV2AN5eVV0uibfpw540Bfp0FZJnbSVS7JERcWUjsptrnvHwDDmlt2fB3qJouOmaieJtv5GQ638vHI3eFtJmxWVZ2IoEl9EeeD05y9NZ822qlinSwXDBHN9FudBQyKHfCQIkGhMtWGfS+IP8ccNDmrZO5q38ABO0QLAKKIFQOOqwKNf+yJTfo4ikgADdUNdBkpwXE0d+F5xRfGqV4sQe/l1EhZuuMINS1PLyOnzxVIi9nBvHjN/bBCqTv2poBsVUfuKTSGBftERqepnYg4ty3ZpWSWBUq8Kt/zIwwoaV31f5OZlI5g2J3HSFDRfu7p945XEQLVlsElfRFlYxIfsuD7nlIDWitunaBKWB22UxGV40AoqsCCkCQjmRV17Q/p90DTEeVY/XbjyIieJVwtOMXa6+9Ieu5VqyAjrWu2XbV3Xw5N/AqcnLD+yK5SVmWackk2XIeOWjdcjNPD0Iiv2WLSZ/F8LiPdzXEeTra+bxJHn5ZqQ4kTTB0yaW02SAPrJ00s8sQakF2R5fEC+BpKZQIVPnYmdDOXBbG3+kwml57SFTJ+gPlj4JDIH26186nJ35WfW7RvSc2G0ZZ+pN2V9flP6PPx3bk3l5ck4S5bZew8+pembBVllerhIzHDNLLEDYz5xvv98Hw+Phu9aNfZQvmt97ANCqSq7sDSEMZePnMpOUS5zBjGlh7n8pQoOKshm/cOz5GAmMUrfdGKzsS5wdZ23P3AG4qeZyI117Vyf91roQxIQk8l8RWy5v04TCdQDB1kol3cxzihJ2PHVyR71Hzh+guhkHmlUgknTeQjZpKRP4J5FTuVpVjzK82PgPWQSecnfz1yISt7jdMEU1XBtwxN8zDKfaAGxTTZHjmghokgnY0hPTM8Jrkbsrh/qhK7lGB8UdkJGsx1MwBWokmgNnruQqiV6yZKv1HoBZYIqPLilA3CKTpvKnUeqkAAMZW2uZEwg0WIBR+W7GLxeyXAmyalJkJs4lU+5SS0NOOU3ZmF8SPoiCQt+mBGZc969MUFoUOhneXAfJ2AhlqsFRrvV2tpB6BiK3MNgWBGGFxXlPTX1U2AhAnQyJwtwmVYuk+LBrJkwYnZ3QJ2MGmI/FBMGtZPDpz3OqhMycQIAKLi2UBOfSdtg7+5vHmtVszUzBd2FweRCltCvPAVwvhb1UAmeviE9eFQnhnhG3myCkQAOm0prcXSv95SQqGgATUI05wFfsqYLBS5ye1wRenW+tkSwIP8gD5lD7vWbK7Q9zJ8G8XH7C1Mm2BGbJZyPnmZqV3mXedY7Yd7YqHnuBaq6cgGBQHUTVRsTOld7/+yZSvyqulpHEHWDSQWBIQV8Sddqaeqnn7QmXdXaIulgNCQNHp5BCdI4KXd5mZ5KG8xUg44euZx+FUrSwaHTE6IIS9+F6NCdjywfb0sQC+s7gdcn6dgSn95V4FgJ1NBQhovxZ81EtdCB2n8r9hXs9cyEQuCX/zN5xBduKh503VOUewQ4SqElatdkEPBC6D9Qunjuy1H2W8zH8Pm6sQJYTDQRFUAIZGP9Ck5N7fKLLgS6yp0pUDwU0jI/X8ULywe5UsMF0LvPcJQZXlwO+B/D8d3pcI8OXXxLb1a8E6tL1yNHBuIaDH9QO8wAWgy6SuGa/+953Ax3JzG6oOz7Abj7h7HU6vxpfn0IcH7XcHRlEhBSjCA4n86nNsMQ7ueB4ofsmxNk/1OwA8zWD3eT18OEApSXpmQczeGopXnoEbDvzIM16ZQebB+tIdATKrXRkztyhnzRb/grJHeRX5kSSJRWg994ttWaEkmQmvfSWp9k8pSeHi0ngZZJfAqVXTap1mDrhdDDGCg3+GjKM6ffAMHEtE6e10KUIAMf4MSf5HCeEx6zrsuv4ghkX1mBwy2UnXYb3BcXaQuGrGcz4ydx4zWKzhenfbrb1/Qnd1YUe85m/ho6o7cZg/0ILjG/GbmaL4u+dqMpmkYZQjDj1tBvRXSkr9b4+xcjyVd3XXrPQKfsU32CfwCXSwJuT/bvnNHTm80vi0Oc0p5MPhB9Txqua665QPvP8Jia64a3VVdHMety/E+7g5XKfy8T4l4w3aEgNgoh3yxihSkI/OMjnxno9hGcofP7RyjCJIyRr8qEuMkN7BuR2SwJ/KWqXwTcLBdl0FWu33HeGuigsc8MpvQEVJfxBneYKjdKuNu6UeHP0t5UrcGxv/iWMtKKvFJ3mbyPmuGg7EPPgb+ZBzoDckZLLR2iHxaAb56/xVcJMv1vWh3t22z3gFFUtlrdo5YDCtLp32pvSFIUlf1zZ/tSbOqqJ7lk6TQWtUOPs9Gv27b4APGsQHDOzDKiDyiCrs/PqIyaUKSJa3zdHDbJVkQD8/iBQLxnlhOoiNwL6Xd9ZcE/M1x9xmZhxMGJyhTsl7xGNzmqY+jl1htkG6Bnn998eaBfxcQNUOMovd96SPMuqTVRq1PtBKxyxOPZP4GNK3SpPXiAubmM27KmtUZZvuhNoGGayX+anNtbXy9CeUOfr0i4uM6Oh26Mki5LCS2NXh5MdIOE0cOBnk8N94jY1O2LJ2nBdqGtlyDejiJEKxp7ySMp4llOP54VQdG0IFZpYSvzB+bmfj+Tuk3dqMMXWLGoloX+C3FrwM4KQTgN6qv7dvZ4briPTzsdXV4YQ3b3z36ID+SM7n78Gx+mDy7JClBDmM11TSHv0mg33rkURlhQd69MRFUYDcovBn7wnM94mBxi6rkHKUWNQIeFpRcL2hyPs0OAXJVmg9Za419CtuCna45ppRXqo3vbpbax6+om6EoLJp5f+wijEzBHputBpobT65jeVz0Pby0k4NrJdkEzOaDzfCToV3aHgSycXV3ytagJ7P5ureQvzDbTCMVNEmnjTyonaSgFgBuFcOWsL4v56GrKYbQRO1WZ0+dT+i7Ix8GeN+3LvnRDABbGA7BJTOP13D6MNVCvidT0sOwWQBuxJza5KCFqqGmwyxA07Y1ZI74axjB0FfiFRubQZg1i1XxLGtQJwvoSC/n5ZfTuSLG4gNCGC+bbr5ZcpkYpRXcKK4myNhst9c0KwLPWEqxVr+EMtc6gzj/Oy9Jgh0VlQemkLRVR4U7x7oP+I7+YJylmnnueBSo8mrjFFU26naQPDpJ7Ic9IlvnVOuOzis+rgYbqr5LA8/P6auVRUKdq8AWDxeLSr6rjA6tblPfJZ7tOWl/m+hUuoN+/DT2y7rEbWvj1BkeV1bH/tKejsGOxH7kIajx5wd7H83+atDfTP8xxB/s+4GGdaDSp3c6S8m13lp6sR8tWrYSDm3NU8cLwFPwgJmDnVU98DyKrtMUgBegoNG5Dgi5e//O7OYTP1O+ti2XWNQcCdoMZ7gGtNJLxLPFIuee0p32Mv6WFJ1rmpE/+2cbp5DoHcubY82qkPkTF6VIrgYp+mpocVtKbnQq5GaYDjRBVrOrtlDe8WG06fNLdLsh4p6tllESFJwTCXvGsaeXqU6KHwPVut0XhzBSiYLvmrmFQtcBq/ou4NssjCwVMxVqDq6ejnANBHSQi3t3rHMw0kJDyl9q6VcuP/Gzgaal/hOGJqk7R3hzsWRELzwwEIyW/GflRefBcwgtn02wArzLQ+RHN4K9mVUf6kh9WCfg/Gv1aC9nF6VsZIhQ7zwWTTMWy0qbST7feDj3Ysy9Ie5N2ToN+eStMm8b2pREu4tXNuGibtCtw3dgfCaillKrMFfkCa3+a5XWGmGV644MebPBMBzXSoI86eMkPsDnnnnEpO3xv4EAVT35ngMwbnwoQqPla8+kkYuF3nDUYLD5qbpnpRXMxiwUbS6QVE3mt0/k7wSoBdhYOoddqbHjoOettHHnynOHl//NJwhTVhaQB3ZfzfWai95jlPr1fg2tP1ND8Nyx6WnZNuT2/p9lpycGenDOezh8FAeryvvECDGJMp/wQK2gKKezx6ZywnWsT/b2fVjFGKxr2IaEtbHteTR3L1MOqUBZRKwfW2AqespiHwsliZn2Yrny5O1Vlgweq9C5/NsXQEqSFvPy3+in5p5VmbGfciMJwp8YL74DZkdK471ujw6ku9xkpRSoghxRxoftVx//HdHH+p/1/z9qf0jvrtQf43l/9b1axrVutZJo54Ib3+VQH0TcgMtjlu7fFTBP0TJRfXjuXm0bJs03JgIvTLKE5Ogv+BDCHm15MXbAnhm92lOno6NY99MiQmiq2GODSFVMVZ6QoLgOqXK5KDXZX19/yuzfBWwPN8FqTnclupjFb1587GW8QDux8zP1knLaWZpS1tJGR/ZU4LFh8mq6LZ10mc0RhIrOXXabTBIq4XhSeptDQDP0ZmhfZwynS5tK8cyv6adoDli7K2VW3CZcAfTTSJ3NmONFXfCRrFCVlIvhORY7CR6iv71l/xAGEsGL9z4aAzkcwtM2TVu2YePo3e1DRs15mn4wZ765oBa87VBmJ4Ag9NzJvvTs/FinDfvl+0N7Ni9yP4aWWzprQ4ckAJZ2H0DzZLVVZ3Auor5JDwwGWpzPkoEdtNA7THvhavbzBPOkLNtxIoJvjqNCMm48qaGHvX2stLNLExmuwra4jqv+o/ijFJAk9sij2sRYIvdx0LnVgBgvN6do6NK3tk1sMybzc27xltrwy9N6q8dENyQ051wduSFKNbNpxsGnNt0LYu/s8QBAQZJ3RiJFkt7az/acmHEZ5T07/6dIPPlGUHxB0QWjxQ8YKrK175y1rcp7+Ox15H/qd3CAcqzh6yDmsSgwRJO62zaxJRl1dKfdg5IBwPQfARyCGhQrSxvYGx8PwUxgCl3GU6beJCNVEyhMmGe77MaHvt916HmO96Th3qoLt//wWTQMYmF3QxYh9ro5137hxMe15wvkxjlJ2f/4Gux+7HN2CAHXgN5cmhQagvJSGCtv8WR23DXXNaOmxe346bs/NsBo0DDqcEbDU2jnzFB9DtE+jlRTpxJwCqHKOGh1Dn7nr5xqTB6dMrRF3fomaMPOeX29//9uClnM5c4R8t18NNgg97G1671zIo+7uticUWRXzzUqYZOlkyyFHN6XjL/x/fbwMinsLJBUGO3AR+0vvFizasE+XG7KT7xPfxhs8ue83RSGPdMdhOBQZpiGStso14Koz4nNNif8mit6L1IytVzsy88DlTqEAW2v2Mpkc/UL/q7y8f5pjbrPZYpGWHlkfLruCHMsXFT0Q+a5wKxWxfRLXj8/OwjFKaW0qbzdrkS+oqUj7Ruej1Gu7PSFzvqb0jiqw7Mh0YyjEoUr93D5NKdZvVDq+ZC9eHq5GA2H4hW3OhK4vd+VZ+28dBTWbXvNRf3yTMJP+lfxTgGv6+3yOvvrV556kZ56rIrjrJoiNq5LoF5pi1YX+rVUzlJWQZhmxak8BMKu0+AmwC0kiOP/CFjDT0uz8NORnWzS34GHN+vNF9efXv3OtqsdclqVXQS7alkQvz/SpZPACf0S8we4T0RMuCbnOqvsC51E7+PCQbhW/vlNknUepRDYV387jfyHYR7Lie/IrmUiiqUroTtfUiMBSwdLQigbTmIT3fL6pbrxpdsq3TWflsGmnh6+M2caX3efynMuVZnqQgqmmp6V2CKMLwzszbSTltqNoQAqHr9W0THgxN9ail4duPCyBGxfpI8ZSH0rhiqr7y9V/E4VfAgt1/D1OYPyOB/uzrZk3AR5hEouW8d2oIuIwt86TBMfehmo1Hk+u7xYSniED81474HxpiFFwlf3O6dDHMmDIhikN7+JF7vuLner2TwbmyR8X60+1XyVQwdVlORtk91bzSg/dbiShI2Eq/1TZaVFOZlf/Ge1/pMRygJp77kgh4THkF91WDi7LckQwYHdY3ZvDN5Y0k4jRw6mrEbXMT0gaOFimLTxlsQ6nO9zL8eq1ZLSNpNYMl6vUIAJJ5XpsBm6nwhMuPYpGQbcYh2QZI9m7PXfGsrsrVYGQ44uww1jc2N6CGpy24tIbji0eiXhXa+8uioI4oerQ1zeQ88L4wncIEN3OwpP7H/Xvombj50Ov6yhGN9oo5GPrMrZsG6HPjJP8pVpVA2r3NliIR7eZEAKn0O7tRN/elNBFTc8edvju7jdxz3+Yz4wLI+PDvTt6Eg4uuW31ldVz41DxUUdXy5GgStMgz1eQh9HAqpemqJR+7m3W2SeY8t7jbLFVeDF+vH1jtW8ZOcR4eYOb+uYmQNggKLXNy0WmYnvxr8iWmyW+k7rJ8VeIe9Y6TmL4DxjDVU8p+E9fZV06bOdspfd2Oj0bNuPgGnX7LWSBilEl6/T48O53E/tUuzHGN/33EYh8gHzJngb5mZUEOewLlrVgkLcCXZ4C4DGtZCnCewUIH9tXYHtrIEPrNw3jHFxdHxMtrPOSHIpS6WiUJf0IPko5/xorLaBngDGhPOoSL3xb1KOqjWfeB4R2a+UfmaHueggaoEnMHdaGCS+Mbs0wChbmtUaSvSUHxNPjYOcSSbbm6bRYWuvqJgDCDmcR3n0Oi3Z7wlc9KiT4dBjllhb/4LT7ogwhlIGkMPcprkr5C5HEtA7pKVFQtk33puJfd6yhtTzFKEQouwuE3aaeHv8bhTg8lJ1lREyknpcB8PIAxLnNMyU6CGHSewZ5F91Evoq+pdk80biuBQb4fF30k+fEBUdHQTQjEk9QbC2kBGDoSA2j6wt2/yswCg89cmg8lrYAbWv4G5oOo+7UAgF/BaL8WkW+mnbXczu+4oApN3nvu+MwzyWI3iZaYmMXWJ/Ae9Mrwq0unG8P1F4WlfgvTqjblAQBsrz2dyDw4z7dGbcojiFVeaoy4A/MxP3/zvu4yPPvybooeXw00IwtnpnYEopA8EdrLhdlt4T21GIFclNz0NnHbd3mcjqrcCKY2SeA7WqQzKhYfYB8C3VamOWIwwhdQl5eODSvPptAFQ/zbLaEkdyS40jhys9AmgMoWdJaZ8RW4bmfyAFsLagaOyw4TyNmGz2SQb7ey7q2p3UHPRXI93Ch1U+MlrabfxIkb87EGY0lqsjTd+oQzYjnq0hkBG/mv1HKKorn0rCOyWPYE8fQafW2d0Vx6ko1wB4k3w5fRxb8h+lWk3OkYzl+N/SgROhBuGGTe+et2EmK1kUuZ27eSiAZAzq99CeX11yl1u+RdakCF7g5LmXx1Ss89ZICDw3IyzHHZrxjMROxp7xKEkiVXWnDgWC2krHkCvq5sPV7rqDDacTl4d39KyTw7mgUOw7YXbD5i9sWdqadmVrxz4qjDwKfjCSZBjMXHpz0OHDhIS4yGKbKrrQX2n59hMfSMgtMxX56OP7URiqKMaoc2i2eQDWzjhONmHaHvyy4F0EOIQu88DZfldhBLB33PD9caExxfXOgn76TBoT3GvvPkJ6wf8JyOUJ7w8y+fjbkPYxfx0QtOJ1T0jBWCv14VQlhpV/uUIEkWZ3gep0h/Y3mAIO1X0rcppafOuIyw7Sgf7sYOL0XAyKJiL2+skYGw4wXHD7byawI60I8k+qJ0FvvjYlTRMGsW+YjeAP0oF1z63OJ0j9zSel/bHp29aEy5UUeJliB9CYlA6oVpKi+NZP3MkrPRVoCZrN8pmBwJEa3YvGNBvfAcj02rdJIjTr2/BeB91brCWIGlUY39ZJhdpPufmSelDSwK/sTBSTUWphYg639LqnTfwsDPhpW7bWUJ6lh3pMhwTpH6HIEIGakTbmczI8TyUimwVBUlYp7GaBS3c8vZv9GhzMZGs8UqZs2mKYM7YCGqMiA4tJl/uNMvLqyEJu5lTTw2/4vj3GfWfomvaOz8iT/vGFLyzI9yPlzjNVS5fbOjfYY5v9of9UHdJHXEeuN7c4is0SLAsNvKzi2jztNi1yf629yYimCz+T1EZPnkF4rE/pq/oNXpVQUCnQ4v7DbanQzldj9sW7z6snnhHniy9XX+nZBm2kvc+ngWyH8TWETnoDifVcFghBsenUv8HHrWmGiWlHG1SBjXFtB7KeGMBY+yaSMT2Qg8bHq5ekYe3oxs0lD1KD0KD3bbC3Zhg5m/1zFDtIF66LgXhSOLz4QjdqGaHGNTusSqb/9zDUjcJIvnAqMGbIFSuk7v/uK1JubBHapyzk26l699r5WIst+3qZbF2HHH8tUc4o9ytIPDY4/cACMsjqQyyIyipSSV2BJ2+HbIouZGBTrQW8hJUzC2vV3ew1Ak+XII0hJjDI07hU8MPCedBX7QQ108cu4Q0/VjA+u9wFHaCsPyO7RWDuRHcnAgDiBYv3i57EFBt15BvMLZ1lEE4lwiy2EOsft5IynqGdpWuqH6rwgcS8PT2MtLpDOuIfW+7GJqaeNHdH2Xy9A2+OmZ5FuhgAr/A9jSGszFqmUheE7aZ9KWYJFmWvTPBbCzVD+SHkYXbOrV/6UOKG3m9pi9VSwGdGiCyGF1OUBXPXII1oUtTki3nr1IvnAZXMPpCMtQAwiNseVEgeWQLRvxlWw4KYGXXlvBEQvzklqBwd0hdv/92YrSWYzH7frhPYLEdITwgsS3GIgxsLkf9BPgfnVL20J+dv7jxt/QALxFghvpdjO2EWyhFHIjf5K81GB/2ypJDpkYw5lp8tFTxPnYWQtbw40v/tVS7DNcfsi43eUSfve2POb3bLkBJGUPz1LO1rQMFyEIz1Ctz3O9K1bOcNfGQJSSxHafL5oazctivQdraSvf+gAwNmK2L6f3ZpwTdQJgYfd4Oy6vKgy7peRIHlL5haKrvQPMZp7DhhG125VFYeOMTF5Y9Oe36ewYdgrpYrKsWuAO0eR2SXigoxiaWg8y/946nHCdnJZxUexU4zQLYAElarsljBfZy922qhgEJIHvBQbLKT4sG3pKheL36eAdB5BB0d0yeri/BGQbR1VZ6qb4aCuYMrMJWw6wLcKmYk/2kxLhIxhTI8NsSaVucpPQhQSBAGhwfMecof0C1Xw6hWBPzl/JoWRRmslFGBedJuEmCvcjuH4rD2FY5uW/wM/+/WLM3owQnrh28B3tcuthQJoRGZpK1TQlHdcFUWpctUTb6pgz3LDzVhIdeBVqDq4Sa2kd51HufPTn7QrY9ps9LZlGf4BjfNS/zkgJeghfzFDkza4CGdSrNJPS1IeHhmlIAeOiw2Q5kT0X2sbUkd5Rtk+6d64f9XI8FAlxd+dhfMWhVn8DnP8+CvGB5uFLqTB1g3NaFjOOrkO7m3NNd49asb+G6xTf5Gn18qZBVON9SlOssm5G78r4NZ8uwOz97jXY/q28TkPxbEfo7daEPQzXt3wsDTw7zWXhVBY2wQWGoBzO2wOhg5nn5zfVLA8rOfbTo5SaZJsfER9vh9Nsk5G0LXwmwi9DgORrY4XuZzxOAwdd7KpvrVIfzYANmrKpjLDrrdoAZZ5FjO6EDGUY1RJ9VbmNSQ+nHawIl8hxdtJGmgVyVBoJwC+E/iqRQyB8sEwrZatcyjLG5rXeuZ+uMKbVm/hd9Zt80+aaV8KT1Q6OzBcvkdxdnFAfki9CrKEUE29t3Mg0ssDVYurf5N3+YzlWcr7TIiMO0F4f4B1q7rCILHLjouo3XGnbr/bVeWnlDLn72pUtx3MgjPNElGw6T98z1X9JjdtsKhcnwOfyZn3mFLzJZBvE/YIVPXCg5nLjNILSyUIslf2No8VOsZtMQa1bFD099zjq+Eqh/uBVwva22oMasVAeONXrovB/zDeZ7o8n6Zefabl+S1Gny96WegHDNAQSoYxciKCvMwG2T+lvCh104EXQlChHZVlWjaYkZs8+p4N9gw31H5faPEjQrt8q4/6ZQ3Lap2HGj9Qq0oNMOC2sHlJCyziplaP9GJ1DcFe0R8f9xyALg3bhBKfRUylwnTC5Ypyt9BbGxR6yWfC2qD3CLYNjvFujSH5KuhrvPJ8JYL+k70c8cLndf6eXKr4IaHVZWqLSMrASaEqdf8+7xOa0RVEsb/vZmpCXjeyLgX5d2Ffh1Omlo1ssSs2cvcUs5fLybegUAS+nIc2CLVKuXoe+KZaOgsm07qVo0CSjCF0LHrWwiKc8foqQ/0dy8bAjciXrhhm5zReBqodv28GRD1xYkJfBlcHpPlebmBFhwd8DVXkv4iwiWYVnJ/FoFm6vcc5/E5ohi/f7W6i1afYm5x8/IDlIfdqIjpMMlgQGpH4sMDqvXhMr63OuJsiO0flbDIaoHI2XqBTMl+na7b9W2+GYqTGqc4T9YZxF0zIfj07Os/69pZnUnhzx2AY4gGCdDfIjzH9BQve9nUn+lJbJDp87Cndf0k6p+IjUPKPhTYk7+vLd0N4Um1lXKr51JEg/byLhryQLMD/DSb8LYbtDXJelY5QINv25Aclrgf7+zoy5kz8hMqAg1Q6TqNjoE3vJxstd6OYWLygILkp5KVotIGfjtLYyD+6NFBkN565rk1x/lJpvtOWPpml7IiY4aB15HyHvfVahNegQKw5ygbWwgjqDHhokyb4fUCrIzLDl4rNSdEfUYQ8U25X1IM3J/hnJnUJ6Uok3CiAndmUj/9kA2h8uuRSYShk8hHEjmugXy4TVcs988YdtwGyD783oESkNQxuGZImceT9RjUX4OyOXr1uvYuCZvWFAoFRyUlveVcpbBvl76l/u9XoBse/JMk43qQGxZFRevV8eUydWzSHG0zTEleKqCVl54oKftd9O1QWHzniXi87aq6P1/GbvH+KYu1579w89tas8g4Cai/s86T3TeK66gFmOMWj093zj0U0anC3ZQTa89KkTJ7yb0mVZB8ACdR07QOxzaMO3SkXjg/aBRHHmL5AJ3R6zyFkmGH9OFMM7Ky3idmZt+5H6LAeZPVXneu7SGxXiWKHykQu1QdEsZ/603VUs3wcoIOPNpOWuuFgatTSI6hdLpZahM4dFsK36Gdz1lUHaPzC5NP6CdBv3pcsihN9YmbdkBSslig/GMLa9zakgLEpTdb0SHB7XnhWK4+zS0KmuCSAFSC18wSjfJewWmS+b2/3ndCm+XO8RMXbU3Dhh2gfTd7zAl5XsltWPy7ASopuYivS9Fc1BiDPc1UWjjPWRjW0I5MCM3Wb65sOn0TkfbblZs+HUIThiFW2QD87tovbfupz/G5xMJn9sW9oSG2csRI/GXcReSKCNw5wOhQ5bI1sMaPgnbJYMneQfglQWgmOzxGz60fGBWgKoS518BQ8fatTxwWz8oRHTfwx2uFRskSzuNgLgFvb6KkCpkz6egRZGDYBmWSUuvf6/r+K+yNlNofqka/6TSIXuAsw62vmjHCbytuQpc6j1Pi2g/AAqBLUvUqAtI27oYBh6C9ZasXzf6oPmh9SKbPGf+cPfcnfcU6XD6I73ATWClNmatsZX5JL9LSsOcFCtmPG8V81IVweCx6Rw9OQw8+H0X1vwstyQU8NFehSD3kHY/WjWn9fVdzygk0amA6HZwpGy4j+L279up5A8jnrjw/xA0JGvCtnT0BpZuvmmSUhyVpw54GBh2Nx4+xsuFo+GQeNR2zyAqwT49nUvJMuVi3o9Wtk214+p6K5g4Pd82s7UT9OznijvFn4fZNn8z/oWewgsXq82MdGva0Xp22hGpcCxGJAuo0oKDapzMZGzB88hrKk4AcPuXuwvLfj+l4KY5csS8zBQBQp6mP918beEDK19ccBUqU1hePMUv1y04GGSsnvNBo8Hxn6SId+4yiPMJIalRvJpYycg/9k6Eg5ysUv1+6BfAiL6gRluDTj67HyH/arl3A+bvU5SkJMFBm9T08EdQYiHQ6A4UV7uVm6qK4Wc5h88gVvcPFIEN/M/qT2fRejXZmZok7yP0y54QQOFmByMEDh4I8Vh0OHZGOJCL5jYpCKiivpLuo4tspzk9G3JiXFO9snTyxnEVOZygf9DEvldtbojt4QEDbOnSlsHPd+1fVP5Crqot2KCPlcYlM6L/gbPKoUOjKWc/WtaLbbusURogzVBzIfS+DSYR01UkCCd60cjUyrSZR5E8QX90PXegPJ/kac0uAN+GGvWB8kHcMUd+F+irQ/YaRp1lwhxF/muARBpShcHZUeG0DM7JzkINrLB6AVYWGBPN0FUZlMLx6BIRrlVtJO8arT3KyXdrloexm1PI4Lx9nCw2tngfyYdNK+2J3uYDuAQ1vUFabAcEjSpXx//0xdTryd0xb0mPVRBCFH6FnApF9c9pKC052ONsPLTgPVAYp1HobvNwElsU4DO2NmxzYzcPVCktqoZuK3WqPdW82oahot2xK/vaZZil99n0Lw7IxyWVfNg9qyTk2XykM3NYa4H+8Ari0/FD//am1O1n/qoPi1erXOHfeA7LKJ4hyQA6jxELurV+GvQYZCATUpqGryz3R6jjZYnEQkOQozSmwGThxb1B37L9DKcjW0OU7NKXEAi5/hpZEuCusl6Pd5T23ddSh8MiT+Shpk0JsfD38IOAg1UN0HQBAHHPtQ+d0GZ6HD9BJYYyy0QZDJO/HgK84ak2vtjt+B1Jg0SDKCB0MNb3/cjWa3sSbME+iehZQJgjOfToTSeezgNQHEU7+CDiUwH0kl+p69tMCiPaUj8QX8jnrw6Oi+fbvT/Pa+WnoWLfaRslOETRllcCH+Y6ZNmHU7ymJS1jyvdosmK5UTetgYpIrvIrlB7vwL5fPoi4CNwCTj57su+Bo9OdMEyhBbPB4SStfRoc8L6260wOJrxP23ewQO5jmQlQj7xH6TcR0Dfe963oQkP+LUFf4MkcgftSFpTBgmVFF8vqrqDrFRUbjAx4elQfbyHtvB8+y9Q6my8g59ZSRfJdvU+L1zBRmfXL2rRh3wAcUQ+lCSjG4CBkzkSBsk5NR3u/ColuSaauh4VtIiLduGA/al74q3vnZ0Dal7ktnfk5/LYpqAau95Jz9l4nDmHXrtQN3qFliuQE61jMeKIZdVhFfj1cwwqKaDIjNXqYO2tGltBvQcO73ybdK3bpWCTpg6rKKuP62oezlCLhhkXgLr87FJcZ1M8CVkHAdM4IXt27V+oblbBy1ccmPA2pcyEHxPGKjWl1M9tZeJxRYYlQ1kiXn59cBULLf21dfWJ5cjRBLbdiN2Wn/Ijl3WWtz+U1mc8dkzn3eihZj8iVXSoK7thpm3eaM8JyvDKJw6fTTYTeRw4EG9vggeKSVeKe9XsNjlW3pwm8HPO//UUJL8eSRKFF7C+WY6WkyuAeL5nykdTHs4s3vWKY8+lZqI1sgMc0pp7Z9veMEWdB5S7JyovLKPzsOl06BMIcRgoV2KVjIS9M5/6AFw1zKW4+vOU1Yjr2OcC1wYZ54/KLsTaLXMKBSiFG/n/1M2tPJKo9Cqi4++QQymrm92CXYB94JowWsI8N5vXWV7Hn/12O9QfnAINaO4pxRIg6ssWqMuztEg7XrWL/LQT9X5k3HMHxGkWT1R8NM9956zoG/BwvCUzxBCCzSP6P8HlAcpbhmCV3vJ80Wng8a4IfeoDrIVT0+zDX5dwnas05eMA/GM8atVUvjkzcww9dbmP4uRTVDPF4StkBx1wKJlZnm9+943zbCgvCRp2l0bQEQc9VwnIqbH0CNlbM5G+I1eOsw1Ji3Og0uY5VWJh2g5aY64jKPR0wO77rGg23XU3qr9eqXk8Ux6Y/CbNV0p6hO18/gveBuRtHTwHWK2MMfjo/xp02J8Q/gB10m78OuvZ+ncv2DX8D8yjFur5cP7HeMX1H/38TXVPEtYu+i2tXNRvlZLtRUticyriN1BrR4vyEwr0ub02xaWYZOUJF/t0VuQW3GCejntzFLEQiRci7+H7n10wNpfjBGYFtICwqPJwYdyc4xmuN4wow5HEzSk+mnv/HProdBuDbDyNfX8Dt3n68Ci6ud78Sb9zS2vq0aB2FgS5cnvDnOewLIiGalsbDm/YGI4e6VTKBZiyvFEc1FaJvTDtVxToyCUPX4MM3SeQHtjzzkaBj+VepVbwarxB9HGg0k3FrrA1mQRmAGY39QlhhHxOtWVfyQYb0FA0P+u0jR7jANDcW7mwTzVLsysNlaPl1smTqdDocee4jIuyn1DfPWAu8YiMBWjm3vDEootHEA0WtZFVKsrwTkjMo1oRyhZXFF5Zvb5duiTP+sIMwmqjjmkG6yxOVt1csshpRtbjw0f9NxTJYXdNlocBaMTCVXByOkYgUFgusa4tpw3L0pl7AeqrnTzkNNZQ9/DsdC+CKwt4RncjV8nU/Fle2r0eIypBSOqMqnlmXcOpHxggf87lozuwjIBJrZBb7CYbp+biCK0lH0Ax+fxQM2YM605CiFZSUH3yPMQEqLjCGwPdmViBhEv5lIONqZnlquMwpOkUvlLz04948oKUysoqL5b7XRFWaKDAnqW7uwCRpowWBD1NC5RjI0BVdxPFjYmayipGAFApvTwZ/atJfiL+S7TZmKts1lvMvMhCoInwmtaUB/N1SxJrWfcMHa1BAo+sF+zinWnUvKoWi/LDGzSoYtQ5ah4Cbg0mzbDe7YBQmuvys/rtr1j8MUlEHNXFNIQ/DNQHJkMgcTHVPdOn/q2R2aU5JTLbbxsk3hDQCnZU0sQ+Q125fB1w0CwjTaGBvdSVOIqgTTpwnpgurdnxynyeyg8nVIVzIkTG5fz4eK6rjJELCivEW0/enA15moZneg4fQo0Q4kYenYYkGIjEsnzpAFPwDxaJEHD44etDTbvVrjircizpTRrR1M0NGCkBh+eLbmFwFdheTxYtCZI+rnB5gTKJVt/GDfnO96x4c7Lcyw1dQ7SQJzJBCMHSF+rF7ksjrbtAQmCYSTbrcxe1Vqn82IcuT72vE/sF1MlzPXXSUZcFyA82c5t2fJ18r+pURSGKDXR79mKN5ta6+HPw+Le4kD153B7MfSkcuqVCLooBCo7J7ROJkdsWWphqcAZgyVLyKraQ7Tf7QjfJI+AVdiUKsMTWsj2fUfP/usHKY+wHXHb93FMqYXSjxSZFxGLObzWwg4gdUV4wq2+G4IZekwv6BB/uE+W8bShzT/eutZ5TWNZl1jlKjvn91SH3FtzibnqAi8Nt7TVn+wNhXMvPgYlNyqrPkRB7osJ3ARrhGx6sTx1AeOWQg1+qW6U3T3hrezvxepkXD/fMWWa3cXtynNW2EZVffmNOVfAHe6llNk6gt7RsFsjUIg4pOY+dMSugCBBHCk7vBGf/mYrhYMuAFv44Y1nZn0+A+RKoDADXlba4ln+zxGCPsfVo+2jw9KDr09zPUfvXyJn3rwP3rAf+gRsj8Oq9zDDhNecHpj6FPSNL3zpdLG2WqZM0MA1ed9yvWPpfUQstbrzITagIf+M2pwbeP8kBET7avIPpxlCUVZA/9K9G/mRNofzbSB2QZJ1bNI9XdsrUZ9QBRqcP1ORBsaM1nUHGeDAZBRZuOkBRQA9OU9HUX8wRsj83DX6GgBMZef8uUvlt1ePq54eO65MBrELDfWwAF4dGaKIDs5AKg7r6zYy6CXCQ2pxDKmJ+91AAQ8Zfti3bEjikSFSsEt88ES59vF0HVnwkoIcuKEfe43//SJci+Yxt1Of5+2NGU2cwH8avqVslTPccwwhNM77kiEUB3DIKok2553C1NvL3gvYVRee9urBdOaXhV4bP2CKrWD6KlQrGfR/ZCrl/Ekp1UNdNQLZJVOo3TUPMQM6sVJ4sl4bXbvNMxnn6GcsfsMtwQm8NFIXxvTF9vuWjHVTBDIZDHTis+2XHVpHOiRTDImWx+779TsOTwyPmXuePMmpXUEx+BtXw3zkyUOAnfNX2E2UJ6iT9VPf9itfXswLdSz6/JwMHgQJnmXFqHzCemabHTGU5RTGZGmsHZo7/mPdP+j1oWQVT5v7Tiix50MDllBrOR2XiAr8AFQKxsVGJu64M7xIYnrNGLSCgeyELw/DbsYn8potyjQYQh1mA4HHkbEC2sGPTMS5ZahmiA2bk4avr3M80RVzHeszHiyi5NlkVlRkb33aMZHFyN0UyjdlhAFrN2seZXFjbh6o3K3SONz4odf5SNuUmdDLmHvITA8+Kx22I37RBcooxOIyRmdXizXLVjTPafLuJi46mjguxjR++FUTQbICySOhKlJkW1DcXJO5UcDyb9ODhSqJy4uh5dZJz8s5vkLfrEqVzSCfq4GVwnuxzGdeqB4UQOXyqEfpjQ5p17dNp6RwkN0j3CHztGeZaJovs/Md01kZ0Il+3ykYillY/rMRYFtb7CwikFM08yxhbRSTwPlYVEgK1P18En3q3GivsKuWIgBZvzlWyRauaOOOjFWUpI8+WK/2mh33/KPrvwb2EVjXFm33AR/JEMPv8Ap3kG14TBVpY7MYud53z9YI8lF+Q0J7IonWWkZRgNGX1F/pNF9NU5L/sTE9ivQWAxFnW/EoMDoDRTnTKzG8f3peJfFmoa9gGsAqA0bxuLHeAfoxriF7ViNX3wObEhVhth5DU+IVGJsNMfYD0R7H9QkoQ1+ZuZJD1lUfFPW75pkgBNcNg4tHrSKkAiA8JfA3TZ7ynwZyNypx6+pfC5WHhD84DHpVQxqTL8960JKUJ0b2P/ywkYUoNPVvIZ53o7JOGVz0tRikV6pmzRM+cqcZHwAzC4f60GvgEt54PjR2NTo/3N2iZcARKp12FtlhVFZZsLgUR9Fa4onnWgeuSiBJjXVugWAujpCkt+KFbya+60lq/wnh8L4q1FXNwmsZmpIGf2DsgLqqtUnCmOd//Tg+KrwLKN4XVNlyXhuxOfSfKggeYvoUzbqImUeUsUb6VDGEsu+ICdhRJHU1Z/uzNKtJoeefS6BwFTcG8uo/daPWDBHKeyMEJTrFBnFRAYjHAH/krxM8eP+MQ5JpA7L7gmpToXMOqahjolXU7aT9LofY3QymGmxT4dCXMi7I1axu0Rm/sfl91ccFeTGRnv+G+mtpn9/BjL3vpkkFQO6SXi2iRWdvhYmrbDqEE7KAC/ewPtUvd+jhEiFn2lYD8tl5i2xM2nI8B6ZdiMBGtN7H0wtKR95/5QnUnF1gh/RyC6hdNhax04pd22Sqisa4Re4/u23KTsCfV69yZ0Nht0zVfqF7LwDkdKrqcV0fA+1Y09WaaxC++9Iyyl0wisfvj3r6YKQ0tXQrDgNWVSN113wo49LVUfCAbt0pSu+e32ZHTgx/CFXAvMI2lSobZy44Mb7hdjzkQuP75OJLVho5DHegUAGNYsZ3742kVTU5fan8N2p2WFHHb/O+wOBkQUsHJVnp5Qzw+G2vBtcFAqHmnTE8jBTVo2I/Zv2Nz7KsdjCPURq+QQlb2cBTO9eiRcxmxhUYzc0q4fqVDQec10RaD+5LYw6NvYkTd097b3u5OUtZLjbJENZ3LOnY7uThkeJEBpIp3r5ud+h5otPBnOMQ8KtZHVE1XOwUddRFtRX7SJ5TalwJkcFlAPGRNqkRm+Nc+45IUitsjxy3YqmeuTCGVveFgoozvP/d58lhXA3JTKDPbwepJjZ+ChhxLEXqBPCgO55TBBdixNpDAUoWodlgHejU5YYJMZ7/j3GOQ1l1vndMbXmzZLHk9PCn1dBDeHWxzU3lepWgGjProl8U6dNWPSFRyVc6aMan4QBeFHeXDiBM5P64zH0kzyPNYfKT+tu8NSn6YYVximY3eSe936gMG9h4Bp398n3wpvJFkkeqddbbDj5AcJ/FR3YN5VzNIGtKcLNl2VCpLkbOXPNes/MSjX3sSlhgWuF6hFLi/4hncPNdwXNvHQPNW5TpfHb0r1dm4WTXLVlEfwHvGYvBYKExspQcIg8e2SuQ43aQUcLJ2E3ki5GRV656ZL1ueEk2vffn1IzgjRs3c4TjKAuan/oZN8jbh2vOG91bE8lGZK+LOeGmaxTj8IDJm7KQ7o3HBPhgo1JSM1Doz2n5PMmaWOElyiwkfkAPsRR4UIaqGPauY+W2sIG7ixMsTiXP+nJLqCxEiMw2t5utoAWLkL+er6vFMnS3Crgbgb4es8ITCizQatHx8RnGk1JuAp3xYWQlBCbiHoOQ3Ju5fLA4VB9UOZYLNqEUUtnz3NVUgqIJ11f1OUo8OjCg0x2F03pWMU14cdrAyrb7DPePz5kNxyXgBhum915SrrA1kwKHq/ZKIjt4Bxd5RdOdT/ljM0pKsM9LIOZ80Y5Cc+wCsn9P5Nr149Q8LKwPocHW5jzUAO4rEx/7D/Pu5KHStuwBKHGBYqfNEUWfD+6W0etAeecz2YGSU2B2F2y4GrzJFYsiaiTKnzNGVsI/5q/Exlnj2FHOcrUHjnucn6tzQT+sEh7KjxUC/MxYGfq18ft8Mohyyv0A1/naRAnw3192n2VUQyI+jlLAAl69yQPTN1MONndHh749jvg+/Far83ByPxk3DVRsDK4iYaCjKwB+TKlk4+ywPp3+nycr2RAkJart64PraF7Y5xuyafZko59xsM5NAqfC4zhR1yayZBbq+vYInVsnfUUEPbmjVYhd+J+BzMqX1PEXvEw2GvTp+4hKaZgTM6kDM97x5hXphZhVayvhFaPu1Vs+eSVYrkb3h7xROM02YGiAMqcAUBTwRgBA6omtkjBmLtyjyzOM6VzWdeQ4FWQlN367GDIyFgjkJxqjWK05bg5o3VbF2nakzjS8EoamI9B9o/7zyq99UoivymH25VRJwd6nahpR6RMWJhNPVLCoxWWhT7XnDU2yKdvZVTTndHTXH9f6E6Wka7bE1E7LT844F43QKi7DLPuKLgZ8u2j6W0oXteQSlV0Fvo1tVcUIVrnNuwZgDirS2lWkXm9oId4ngIcWP5Hphq+KhlGjM913l5TvESLs/i1WOJjj8CvL+xellk6Fc+CD16pwwrVT2ge11euSFHFFxxhT/04pRFTgqqWxApQeXawpwX+n/kNIl4ZxHbb0NK63ReESt5rYE0+nY9hYyq7qr8X8BH27Vkmu9KDlZbxzQMKysJK6IqRQ/GuX5m+IwMW+DuzebGT2RiKccTY4FzqqaMRWK3HOha7icmQamH/uJ7vBE0Z9cRoMuKJzhN4YpcekYrF5r61H0Q3gwTJ5DR/yKQ9izMJ7/LDsAOHd4vkeMtHQT4cnbGT+Z2S9SiCCtDT+eCJ8cPSaYaKbZ3F4Jgiw/SqE2elHliJ05UeVmQndI00GryvqrC92SUxcCMPmeLzot5PTUg6P+SjpFPdgsNXu+ZGkRAw3lxilUvKlKV8Pja3J6wnJBZmEM4iBgJrV+4gF4Y0ZRnEGKxLlFOQRb4x7uJkdYSOFRsTR14+4Zen71NyeUxQWS3fGEQ7WqZVVcmHDeoGm2Nuiqz7+vM1Fq2QLLvQReMAmSdzZG2ACHZyPXYYa3svYgZ/B+HqFA7CnOmKsjVFdZ8ip6hge3PcQSoW9jnmBeLoyadaKr9SeH9OiXSISydqjEaXFvEJ2gGJSieBOtGhy1lJwzqH7+EWgT8cUikZQcSN1hKo5YhvpXGrBo9T6Z+krHAYMVfvNI3TGAAUBdrgNpdaz2oLFDxxUug8ccFTNZPtNGTItXLoCZXbokDZfjbLJZcrhTpgiH4RVPwqeZonKRckkaZTzm10/0mbHdVpGcwGxuHK95MXFf9llo+9d4od/PjmNSAhsQ3AYrDBxLAjlSU8Z8htTSZXvPrjPhGsuM+XJCZUPrtBUranaNmZWvWMbeeC2JqDnA8b0mAnz+UChbZYIcFx5QPjB2Rf/007eh8t2C5ZNixXVEzdsSN7S1WlUaj6r+fZ6ssUH+rCxFYK3EPT8aZdsxUFL5c459pZzNcWZMZ+Hh/8D/46xWknZNvl/BJZIB9Lost2jyc80bSHtKC7A83SHIjajEWF+QWhR2spYfJqLSdTaxLabdR0JoUG/zODBippbyDEjpjYLnFYMLT/pM2LWUFQ3WUBpjjVTwvrYUNsI3VBcIq26K+HywdAktfvOHnIAlvJykowZo0RcGFsmPENQUgOgPnBYtSZyy6z5vxg+FuAggdedmDU8ABbpUuvmb2p2Al3KKV7EjYOaFHHYubZwsuAh1yUguElvg7Z26ccb9dUS1PNqbhzS4kGEMd0Ds1SGzyJxHlcZ+DxHRYisiGjlEf8q7C0OTz/bRMuAMEQv7/MNpTJ30HyGDfH75KK6ZRYn0snlxPqPz45M9DfeshBYBQPeeaEWeGdkCnkPMp9kqtAa0h5+i/67Ee8p3yiTM7U3qdKxhk8FnYaN4sxhK4aoQgfk+qFKQ9J2ZQMjKGIHrQQueN3pNcDgqoLW7ElMKAYy0161esggyKgWiRulvHUPmAsA8kuqzaDld8kqg7OA6u0K1pOQOYcneeVoDv8fvVz6q2SgmkFQzWB8e5YTMBNLtAjnUtSwuMiabFjrwBzu+9SXI5Vfg8zjDeM9bVmZZSDy2RH9dl1GDdUuKd0wgj6y7LdquzeVDljfPPSCbXYrbcosutFaEOtIyu9eRXZiw9v6eWs0bNUzYV7ATCrm1RSaj7NIUrJcsWB5FtS+et3z6UJeIngRPbQS5C0wM4z+w4VHaQ10hNUk1pt/cXUOWaby2zouseI3gsCY5eNiTA1kbcet5Yayue4OSyIrMeNU5H0ltl1Nv7owDEG+BJPRMVl6eiQbSHIBdLV3AV04RUWNSMPQVma2UtMs2D7bxlMqF/dL3jtk2VhS7JZ6ntrAYOiIkBdpHRd4u2QwoLwEzJGGR5PAgD8DGWXFKq6RpTaKRanBhjJvAjWrZmeAvbd9Yp0jyrL7MHpd7rAw/243q5nQ6oeBqmIj9qII7QsX9urN6RA76KPCHMZiow2crEHyWBT8Dn+GG++a9ZBWXui2S6DzHr4ksOJ9bSGHju4VFNBzC6cweIbNFYLdoLDI6vHBrL+X9m3qQbjxIDvl+XbQYYDnFVipESlSbUIntNPsoxOkdXjH1qxjwq/orIPlaqPaXWdFP+fTIR0wjwSOQD1i8nPwpjFsEkdPRD848WXk/mL3+8DcSSckywORXXj9aZgV0zR/GdoinT18wRXXb60RNu0Gw+NO9XUpaWA16W7a+9iWv6Lbi/BjfJYklyI+BM5QWaRP3tO1voNzoTTORdObZXBvngN5zbyVRbocN2W71HdHwfK55+kPtYoDFejFRODG+sW4ZSCjD1v46PlfAw6VenlxCLXDhdZcvTpFUjGuq86Y8W5edTEK9b5NKPGwG8gN6U4z2rZAEvpRpzdYvdHVrpNQERUKzp0A4KZb60cMq+iO/UUu3DTEcqf2D+e6v/7B8zfcAB8sVyUbkq70jK31lN65e7oc/0wB2dHZxKK6GOY7OuT/SO6FAmY1Pf1bESi8/6ekBNagMpGnXpzqYcbBsg/Ml60BoXW1ymBvOFJ62Ru0bMcj3e0aOB/FUx6o2oz1JvH0ce4rTrIE2ryc+c7gcsUB6cR4pmxEh7sVXA6c8gh4yJpXzZzjP9ArtfZhucwjQ53wy/pCrExkzNHmeroX1zKNd1n70pOHOMjN+b4hYLSObrMzIT9a/R/XCb6Fyt9ibWIv3ucFqyTu89ZLx7vZ+AsWUNCUUSUCis3qdPErNHu+sJv/svtl8GUdtOCAehoK9Fqu56jG09yfVw4zuawIbzmaE0PwIpQZm45rdrRRYxJyDP99xU/1A9iwi1zW7HqTn2UkP+DARrEZcp6JXsDmg0qlGfBj+t1lPuJMRpvJCzD+NfGRXo4qpuZbK1yKic4/VNEXlFDZVw7tA8EqB9o2+17TLateFo288H6wgnLfE9Y1nYE+n117Th5XMsX7G7cEJbZdxTfKdC7b1b8gqcXSEmkkfRuRbYxb82cJ6oFOSawcfL3iuTcbxgSHX0GWz3YD+kpE3nk05s9UVRFyHota/DeQYtJbv4uhftJMlswHYGNy+sN78Q1T54yAtKkTQ9dl1oRjvaXKs8lip2k1ByIYre/uiI025M63IvYZTQi8SYaYQC+Bi5I9ox7YKPElA6GKQCHgpGbrrwwRZenzCPKxQ8PdCq21WgOOiaHpeqe+s9MlSt2f1jhwR+NyUwQNSDQP4FEUPjznME4lF45LkbfvIH7gxMCOJ4DFRr2OsJUil1KL6xG3lrau7xGHhFQmFcmFGGgzsGmrrKZMuVr6lKIHzMBvpXqZ6/owry92Gpqlhn7c3FtQ9nAlXRrDC/Zukgkjz+Ph6MBi978gF0ElioANtGlS6MFUWUEFwxWkhi1EhCsr74utSyy5yY5VOYBQm/3RAFPf0KVuHwjbucflhKgCXKaMx05XrwTPsoGsWfWXYIlV5akO270MF/symZng3U52SCa3Ero1TMf5ZJ8R44LrxFKz/9X9TqpdQinzsJ955oq9rJ6F423bS3jzxOiFUTD3I8aQpquwznW2r0JLMDcLjVbeul1fxb0lBv9R2Uy/P2m7ve3Kbm7uiWJfoFP6mcV57Rl865yPswJ4ai7OvtUsldRrbqx9xXiJedo/XrRjEEXTDz/h16a+6sqX5v2SRElsWj9zoinmf58h3RDYqSUobRgad38rFq9QVwaCefJuX1w+Q3Dg7qvyk9iEeIYpJ/kOnimWgzY3/XPE5ncPUWJjBn2ORg85wtY7Tszy44HTlrHXkMzARdlOOC8mHTTkKe2SkRKiDg4vdyVgwmztamx8C0Hdt79+Nz7WfoluywTd9EgzgazwiB43/EGjrP9utmBFB+wYTOVQBu7bugxATG7F19edFAw1cPmj2GjgSQ2eCtHmM9dpyofb0nhN8FirhdaNc/I74RwN7wmXs/hE0eNwEr2HEOoAqiEiOsjVNqP2/4EMWC8A/5a1N2214l3kufQ0fRr/DDtgdP3zsmvqIHhisODdoKhY4zH8L9gSj8tVE4Z0q0LlbJ4RCHSm5CqSSmCGXUeabyXwMF1eBMtto2rFp67gpYVnC+8PG/MFyzgZD22RU1qxhTUjgwbVJTNL2eHrz+ccF6Gpy4wRHlWdB9wI3R4Er/aGdqRDWM8ty/zWKleZSFAMI+uc6xHEHU2pwPH+c0MVg7kezmOyi3kFEQYsd6xXIeFul9AXA0ndbewLnTqKgrNlxpuPxWNugQVWa6DYWRpZUinpAdicsKv7sBOfQCd/lhU8o1QOzds9fhXVfAwIycXeEcOwbznIgnJ14yXbNRqE9YQUqDBTYFkC/B/Wp/lyC9iZ41t3tMk2Tth05wPIVIBS+E502+iAnwNTEhr1Vq2axB4ILXc/HHhRxRFSjZty6qXb8YuwN+TAZIYbTrkTqvM4MXqqhB42zquj7xvDEoocan7vxPbRKV/VTO9GqSIokIfvwsOx8v3WLpgjHRRlE6zDecdSaJewhv5Gy+EKVUsQnwKdrgMQtgShWL2kJcxqM6lscLaimsvcu6h7c0ftaDTKYmX0Kym0bW1S1/OsraK2Hlo1SiaEcQLwTv/qcHuu7G2YE8ZieOer507J5FcUgz1ysJ8hcs5pddg+/QnViaG9Vi94HWPBcY98FpmmqWOJHPDZq8oixQcPL5c3bV6VH5E/nQyZVXxQDsSQTGTCEm3AuCobcOJ+A1itHJLouQfIJm/1ZWeKQwvbzZfcQMJtcjBoLz0QATkMlyiyF3wpJBGmva9Yt+M7BnlNeptzldotnRtpFBtu3dXbfKKmWW52cdx2DZW5sgo/gJPpj5pljL4zMCrBOj95iy4FmfxtMjsxyLox8B0MghWazhpR/ec85J/TzESFYoXyyx3UObzACPQMPThx/uU6wHZuUkBuQ9ahQ/Gr/TArSv35bx6yJL5YpFgbmfArvJYNrKu8qkUxlJpCiPgASImRhofovmyv6WemjvEjLdCRDTG2EVrq5YvVA8K2E8GU6f0i259UwUdK70Mh6XpBwDmOKoS8j9B0bsLoUJPgstEooJwxvxkJIzM2x2/t5rcnrAdRCHMiDixfTVJuCaB6RHubmOD8wuKm4xa7iOlUgKg5cb9+GtsDynJgr3EiqybzxmrKsvNIPpjz2nmg2QkUBrJ+mhzi4oQXNHEDIf8dLEPlmB+3Mn12ImY6c6qC0RnTMOFOAGjbXS5xCrgBzNDG1S2WMH7NwRxWo3XrWBdaIKUEdxgEz03TkzAmPq4V/0+0Dno5v1Un0DzGqp5QdkAQ6eFVTFV5sIiriQ1g2yGl7M5wBYkNrfSawhX6XaozLjNMo9p5Z/YcRAQxHYF3N58jadwbhDcl7h/f4RvHfQGlG02C6f5Q+G3VrgjleIfOq26+aHWhIxV4ZsYyTwCiZ5NFrprVyL1LXUFIAcSpgjhxEo3Qbl/nG8u5NwJ9NUVa/H7mpB5604yfsxPbkkFdfVaWR6e1zi9x+89ESKWab/+OHSMEjPnZZqjamOtPA4RmmmtwhM8Jrz8h+wxGF+CcI9b23YmF1jBMy7rTAyIU2Y6P5k+wyvQOouye4m/ILsIUUvOJGD6hWn1RwStS7w7jogU6QbTmvStcOzODcgi9OHouL1uNMufzfOaIdKWGWdOOe7MS8dLczASqhFGzp5XOWIJrQUO0HBaWEhygsCRW56Iq9OU5sbTAnGxBotPxX13BTaURYFIGzUSF89pJtjlyxqHohvcduOm9aKtscCsqI72eR9UNfni+84C0PCuBG0k+HU6tLJak9v8VVUlXAggL5uoUo1cR6GPX4G2K3NKhK/bXgZR3jlU5L7CzjuEOKaJKaMK/g6BsEh4h1zRi9mL8EwvRljiOHwm6wAiOEGm/HZigWcOBvivJVsnR6umxhanlGev0LdyVUAti1q6CAV558nrcsgqiG9+YvvjG7FoAg8icPWEzmIfq/5HhGYYtR9AwDTqHfnBQrI8ZD1QFBdYO467oOabjmu/naE5YmycVNQfmeNYDCPCzVAaAQVbgUH/XwIoo7918L+mWOpe+BAN1gRJgFU5bj2Lo4WZD7rozFstdxJ6SVpiCrF2JjwawMZ0ceLZgSPMupWVlkMIWUHj6dyRI6W6GyNItVhOWh3pQ3F8PGpapI2nFXBZOvkHTbFH5cXTdgE08xbXb9iksfw8hReLx+wNeojSqlQTw6uZy9Y0xJauadE4XXhODpBYzlFeD+1l5a831TqwcDcWcrv9MhibpegsStBKn3kAFRUITjQQwAKxNf45Yq19sO38bI44Fpx90emDPyHYbx+0Cdp81fbcyHyDTY+d5HZmTkBf7s7zdL3rtBbMsHkjs3kqDEf2/qS5da3VEgON4Mcb6yCkhPdFy6mTRBp7qZ5AQz9Ifq06oIBbzVSTA25XLRLnNbjE6iVff4BeRBD/Y6KG42I4lfeGN5IWqS7guf90uS9jpUj1rDVtkhx9O7bNjhkp8uzSshknfp0EGZC7vTOeThiLb0VeC2ZmhD7OhAGjz0P5XaYvIuvS3nVUZdvsWwRDbnqBgDnNVS7HqbaH4Xtk/6avYfTQ+lRG7lLxFa94NwYQBXcTRECH6Xog0HvCrF5SFChA8MS0vfdxZdj99g6EyTH/iqybZT8MUcNqTu5UuIlRqxCZ6KTiMt/Bw1wyBHG7aXz/RJYV0ttucZrFVAZDW3QgajEeKLNUSPFlccLU1I8kcMIbo+D5ZU72RnnpRqhU9MKx0PdnQZVv074czaYaED0Ya+I13ncFX8obMNa60hvoP1X7n5EBlGLXPEznkZp+iiuF25vBjQoWRIkb7CTM5cfHXkBkIiqx7LowsJ266zgusyEFvlb6rXcPvSqt90xpbr6EpRViB2JcZTnHCptJ5Vlmn3Crr0N6nxh+zlw7OBaXPsEtoJIAgbx6gfMmcnCQ+5gsH8EVhuLoTptGY8XgTMavF2HfujDSHjAclWGfvk5GHxf1Wsd44rr6nnK051m+BjOHxmQ+BKpcmoZY5fxf8tMcflcmjIJNl2GUPba0G96hjwr5oiK0LCe3Eq39FpHYub8Iws67l2Y8cuQw2FE88l1WN1CpH6wDU5sFn4nV/K3Bpk8Vu78Xh7G8OVemC0Fbiz1wD6FyZ2i6XzirPVwjhjJ3QXzg/zHZEun7cAXKh+K/FMckvgkd3wKPw4ApPZAmBGzmvJNqyN9sQgNXhcTpma0SudheUFDleaRougIcsl8Yvn5bRsL3/VgUDWPXkE8DHickSSWu46olYdB/uRloCrKBFaeiZBfIL0K44CtnxgHXcKhYoyjPwz72G/ns+3nW+1fn2FsZ/lSyVh7oiOUB3CmmMN6Cz7SrZmvExUPHHMeqsZhVOeS/ZO0sT1Rp+FggreQYzfpaCo5x5XhuorCA6S2Q5PuoYDNHwTAhGSR/2iM8rDEOu9PQoszbI1FOoisdC4mDaiVdx0aMjsegWoog6Z8e2FLNcBA+/cHlq87zsg27jQ/4b4LvH2UYwzgUBlknVaxf+KA75C46s0deuOOIhmOBNdYgm517KC6EAi0KSRTkRgmN1nAN+ZhHFXw/Nx2fErqBYQr0K/KMGcs4OTGgldrs5ZNwgIyIcSSds+O2tuzKqo3JCFGrihHkWjwYc/0Y1Sy46EAow4SqKbhFUp+WYp+YzWVPsanugw0Ic94fVD8dcQjJdNOtN54cj7BAN5GfnApHs4FEU118rv23tEWZLfOY7uZD1S5eVDiWrWQEQIFs/seqI1l1n0db9hZCLnj1EauB6cNkzajRkARUlS5WJqteYZweRa6UaUuYmHhv26+NOiE3L9XpIDww7Xm4i5tcOERM0Bdu8hbec3raDIcCJBzciKXmTgBDwDv5NDkoGeo+bmq2L3aWGjuINGTxsxoaUkOi5nxiDBqmKRyysYg8MVGmsySPeU/40M1/HKKNVYYcwCvuGU2u66oac3zXmaSa8jLJiAbOaX895Ro1R6k7GsmbbXYzEHyPCHczElad8qBwUoH8AGJmhBDiCtgEeX7PRASJxd9GMJaijBpKN/i9t0pZJ8kgDeaLpM0QK8RHshERRoiLlBVbqy2AoPPD8EMlhCvCapsjTFNlRIHZR6h0lIZGwTNZOLOhmQNFViqO5UEu8nwcnIPHU9GFOqxwdJMsYkQmz18S/SQf4mZ5XKiEaeUZg6nGr6wMAVsxhqHpcGjJq4rcA5YEBPquSLAWkd7Wjdagqnf20YWgG4VdkCsuJZkGZSdX2d0YoXlDD3E0b8yExFbM+k/N5IOYd3amAc/OFyOKO7xvtWRMMQd+IDWfn5J9ub7vH89Jh4pAfyddUCj3qx1IDGHTHE+xod2RMUPNzGcT6BCzmjUjvrM6+s43B/2EHC7/samAgmPDUbgwBJcg9olEg2ymHUysgW6dvHjSbLaV92D8P8TNlCpu73Aalzs6izatz/SEPZNsN1c6iiRc3+KmV5vS+zNeVVKdn4HChkEnTz7JqzrXgGJG08cGphPkRpGTDafZPjYxMoANQ7H3qQJ6cQV9/itcX3/ckqx/vGpxKku1piO3SAwilxbMIfiAoyjLjt6kK4dIf8RCWKsEzgW3XRigUl/YAuCSP3kEftEWax+CaOFzPotr4jS0z52goBs0lywlDlXax2qDLZbVsK/nRAAl7Ba1/TelIq5RuNm0rbCHxM5+z/w733s/VugC8Er/dO7YFapKJPqxvk0fSQYSkJiZzHfajBVrDVrbdpG1Ivqycd4QdCuWw/ccyTUt38GVa2CbtrmPbPdj1R+xBblgLghdUM2yumNSq5fN3lop+h7KekcPG2OxdjUZdFqZfArNpdtNWpCXSB7gnkem4OEsmEcnpqpiXttJgxeMz+tLvtmNhJD80YozcS7+Vs3rZ36NPgV7Y4h8baklxzhiaiOXHcroONuBxpjLV/alfCtZCxdnNWfqiwQMMc6zyN9Va2wJ0km5le5+EsogLMKCsq0Fj6Ju/Abr907BUCaPCkhiaQi7EsPbmUGkr6d4azSGckciE9sArEyMz8RTc0uIQjev4RRDlStyAq5bHGZJ/aFlPEoPbXzqWtGr7MwG5Es/5IpcbJyOitGiYKqRCos34oXesNHqokZSAwHc0o8X9dMLuQtfH3FFvGaxGtQ0IqzjT/Vv6qe3xyZULrOp39LTO7pC+EzSC73ZWOxUreZanVVCv5cliI1s+627wtkxfKs0Dq1T15OXTCexySrK0HRbxB+tIcBgsIx6Y3r7Vz0DBWUTNp/JLii+4/a8u6MXI/q9586B7MVfwkzqjx7pGSuKvYy7nnzFGaIsx7lRa+BL6FwdPTdj6IhAeKSLLu8VQ/hCl+lk7umKpNp7TxwGttDYAxoNRAuvlvB63DyBfYKY1uNhBJaklDpVG4TQCj/jcXjeXhVyyQB0foyrLE+v2XX857oHCOSj086Xf4UajCPGrpmfSRxuTAKbYDPyf2fkS1p2bFKul99uuDSeT6YT/BhGe3K6aPzNvlCwbn1gUL/1jLPPrwFxjbkOImrdC3rcMsAGZe2S+VxLv+xKj7xzeGJZ9ouXvrTM/qIUjWaepWLpQTXgy5kh+GqYGyI7TWMhQZ6Y8b20WYmWt4qp4iPUr7DVkGQCFhHiBBZk+NYO40lDpioBZGeS449wzZuXdYh2t8YDFXPUyJoRADCjuJHv7gc6UAATrLeUlPiFaIJCE09/7XFsJfAB8kaC18eo3Vbu41pfArpSMIQsOPXi9WI2rjj0Mz3vSaaUN+GOf/dvbG/GQITyuyB6LfqFIiOmWsmoEhc1FKFom3bKISvsLMViFS+Yt/UTSIcpL4/I14UhLtyxpEe3UqO2skYVMedVZ0Bm4jdHPxHXKalw7FWXyzvpdJXNv6Ro5abvvDA9xPc4lIxz+sDoNAGvJL2vbxbdc0aM726+ZRu82Xeat46nP+/zg+h72J9iczBMVDsAe1d6/OlR/1jgSmE5jiZC5v0S/wF8emuP8TKeQNWut4GtewlGvLdtuoivpFXreK6gugO9scttpmdCUElfpz/JE4kQrV8BiBPXa0ChwOzGI+KJRb3pH6FQKOUmctO17U5hUSeBBSMbsNIR3etqklBQZYnVDKB+Ctg1KWm75O1ASthV2ydu1/uu2GxJ6Sfc8Ee0wAhANa6opJuMp3NsOmEq6p+0AASEiPMj2ckEy5zaNcmQ4kNwT1hnqDV4NLJr4NWmMyT7ixfQlSRE2WAZwb7OqGrrHWMp6yXb/IE2klDJUSe9WANNduzDKH7TaYvX7oQmaTotmJq3Zq4PT0iNbsqIPGuNrDulxuZyjWAV/qBVNQ7u4KU8Gx5Ra9XHvM2U1AJtfTnV9vsI1L1gAROSWeGpgErsaKkZQ6ZbAyeRHIb2xlXGbam8amjwZ7+5F3AL1irnDQtPVS+KSTldTU+CIQllh0E4f7vWZO1Z7w9mW18daMovMlEy/9igIh90v3KKYY+SGzR9uxBu2e6zcMP+wlno5RyuvHCHLG7Q5XEak0k3U6+imnEoTsQrhf15RBRfUdSbQV6HIDmwx+Y9aW2IRDX27NQ6X2o5sLSKEB7LnkUGTe4cMKEhiOPPfCiuHzW8qE6TPukteJNZYBXKf1z2F6Dl6kcSOT7L0uS3s23h2QnE8aUmn87HNZjMCrDkb9IHPMLq6VyKUTj8pTr6edlF+kJwR8mWth0BM9DEqT/zafxcJyS3bu9yZdvC5aRDEIm1hEkHTCshId0HTKKFpn17GvbYSPpXkC9PU4Xude8x6i4xK8Y7K1AsrHngYvLpZc77zIW++VZRW7jEYhcCg1PHuBbCfB/kvSZOeaLMhH9uCINr4+3nvF2VkJUmCNjI+SKwsSfoUv39bz0DjqXMxoMv0XhwoN3cPS0Db0YDLqzCB0QT3ugwl5yXG/Jb9WeWG63CTLrvVgkkhqQhVyTshBMrRaHo9bB2rRJmsTUXnI/e8he8nPiAL62z4Gv9ERyeTdavfen3FC4m180sbJZ3d9MJj68AcKmZvw3FKZaBpL+P9qsJjAcouc/l76dUvHHpCoT+20xWLR34EuhJ1YbhPSCtIIVSLf5H0v1EFlYT7aCHQw5ysFOPMScL6LeLgUD2kovtIULEkLTRYwEIWrftrKN4NV/F4rSBgvB7uW0F0YIfrr8rEM4wfgE1yZiDNXoLh/H6j97gVFCUhul9w4laujuNK9UAT+zUgZCesj8EBdrknEGwqq4Wq4hg/JxfYCvRC28PCys2oWlf172vF4SKwUSZ2T/SmKiOMS8MdlOBqCn7oqEqbYSDD14mRP5bjn/DArKCQS+rz+WANp4POrSEIMikBBa4Ies6NqP9oxT0NOjh9ZBxo627tFRA5nGffkx1oiMPGzbtekS97DzPe5SiarBkyle1qHBk7zKk3UIQ1c+i4eii+I+vWbQfeDI8X9fpEw+U2zClfBUXEgnfh4TuJVtvv6AI9yed/fsirhN3KyPFbZGDX0u7PpbtsyfN8l828alvSBKJbza3eufUBxDILVcGYkoMEY3IbOuz0rx/aXUwtn9fOFaefEhORtqoW5xot7PCTUpuJ/emiXTrysBFrAjnNOSH4dNz/Q3jNjvxGMBU4rTQbHFWXhp/YHWV1q4MuQlIcvUFRj8aX9zsGkmyuTTTWSsrR9p+cmIOaGqmk6lZ5LAjX43SFO9pH9EaYsleIoZqrIUo3nzjvk5wSxkatRriyG3PJblyQs6T8ov8N9/Q4rTg6R/c5vOgx5c0e5GaERFfjSs0BusykBb/ZcSDbYedzxUo0F9YGjXrMV5/7sYtOCm/YGE5rrURpu4AWdinTJTui3KMSdLiRRdWkqtER+05AckE2OuqsFVkw/FuP4kUMUaDUM0NCC5ajoQGriYj/sUnYvMRYLx5/L/S/FSfM3ESIyIl6GNEDprw2hQN0iWOPprpeM/r2XiQY8zNwwDXfu7I8UppPPO6PrdcCXM5dVFPE8aRVDZGAaZVCdYCF5DWUHGuABhyFFsDS/WrX7Kc5oIyIlhttKSexIHNbH/w9yXoA7xzNBBLTnf14TKNU8xKLRFSoT9O19e0ruF1jLzKPquhG8U27w2vOxhpDS+lz+GrPNXWMsZm8uX5QCm5rbuwGpD8NXYnjidzLKdKgVtRkzbCdS9WYoRcDiPBl0BlxAAQH5Me6jKiEKUIDl2cS7rR1nJfGfqjPEFfNuBgvVXeHO4mGJrK0LKVcm5Q74A08LglIQS65/Ogbi9vmdsf61RpnC3jtVZS8bq6r4tdeAiPv9ThcqIzZUUx/N1VAfqpRp3+rvY6AjQRM8LSXkeQ03uXKr3YsjyWHir5WT+9MJCelBGR1SLjV07MTZ1uTgz134nzjmHHeuSvsbVfEWq9Zf1aZqAjhoWW19GzGS3an0vSu2ah0sa4GBQcGzx+qXaW+mjiFE9LpivXRxMRoxrtc/DhdiNN6u3rf4qZfSMEt7YSo/CZxwn6ZLbawYxklIzJzo3i6MWQD9X7FWtUAIK8H7rUSLvvHA8W3un9xs467cBzVqZt044agGpf2AJ5i5D2eC9mYVytZJBbqbalmJgilUobkFrmy31MnDH56CAY/3ztP51yvQ6zFYyKgIMDDrUev3+LB/84GLgCzkvowl/8CiCjG2PdFPgmhRnCxryMxglOEZUDOx0XoVSyj6ygpHvFYggA/OcHekVw2idcZg6GKkiXBi1r8u5QsJEDckNYfJkz2N2diuySRfNP3vc8XthoIyBUYnGEE+1FLoZKrH3BWFkp/QqoYAJ2M/bkaES7W/utaIiI2mHdvB81y4IywW5RCp93BRR+80paVa7cmd8cNdfqg/kgTySQDUV5C3j4ocJyjZQgeQpiCkfWwNPYOlGrx1ydj+7JzZTUvzdt/vzU8/71vU55zAAkwnTge0oRoQSqbMb2tGKkgrGQRp/w8P5IBxfQtNmaQRtlUW+TCxR41rOZW83bucDYu9dQQmD9S7g7UAXdkR93FVNyCxcPgstg6J44gIBqtULb2ACqutMHsUhR3yDNjX/Ps4Tk30YZ641CcrSiqej8BvnNrj35BzMEMkPutyEzaEZ893JWAAI8p79YpBMmShe4kFsvDnUntknhrxO/cn5m5FeLPf8GJoeSBdAe43rlvN61otux2mP6ThQgIftIFP/OejMR7TSnhRkw7RK/vIVmd40faN3y+VEJ8qMiFRIrICcZCFs4hUqgg79nb5279kgDAkY1IN4Gic0mbo2/Mmr0KDte3nGV0bsPrTKBFrjsYiovitIq1PlhRVuEKEO7oQpvX/mlv4QdOrWnKY98UVz8g3/DDma6tNyCcsWk+Kr1rYG7RBMcAaqk/xjTYB58YXSp9n2UrNmjjY/5Os7p+lGd2B0nP1UAsQqzcQe4jjh5SBk0jN5XLrLb/zt8eloQVozIALypDcXIIrqWt75Dld+m7DALezuG/LavDatz5APsNwrZ4quIkPPSzKISDMIwLnya8HJnY6RuhuUxlPszljD+SrgUQfzsxNGJZkqldTpuSIT0goqg2w2xv+B83d69DUSOPEgaXmDkSSYTTHFtJMHREZ9is8GXVUaxSYl/tgPLa/pnG44H7CPOvke+r3+Pu0BIGlzUr5jV+74y9GmkSKghJyQLcwh8w+ymGtObriSCX8ZrtxhlZLWJesetuNDEW5bkHK+n3SkfaKydyUqdy8FhXtvkwKsV4n22fsEXRJcWsxvBLZtRGO+YeynkSubnUc17Et2Jhbt9jbcR9YEI9FLRCqxJ844kbQ+pZczVPxLegKB3WpUbV+n+xkTLePXpvDLmhrYBhy9R0i1PqlEmnLJe2+hykySZas6KBDtU6PEWjc1uWgQzxZrQLrYkk2o7Ldo+fjNkt+BPPeZ1nMdw7ywacLizxMCiduJMjhdDF+Kt+qJXPZ4DNbQDgurs1Vyk1u0LmM0HQ8Y6tsC64zWwJD7+wEjIpDPbxVKLnMrh3kOIHo9oJBhMVyxdRJDN/Hq1mtSAuF/tx+Uyl2bbkpIJWIBgLr25i9UzSnnMn2NDjrzmBeLrvylZYWGYANENiHDuzJqjX0pB7mpQUgpUZE6t+O79PpdQg4NlAFFPx3veY48pNmyVjlUzEBq+CaYonBiWH+jaKg1/pdX2rlHzNgPeb3jlNt2brcREenx596DuIQRn3gHjMS4KAF9XTqomozVBawHaTWuERgyA294hAPfVBICNqj5IyA46tSgwj9k89o27FQXB52qMl43IOpLy9+5/QKQEeBtWwAiWNoMRlDaIBfx1i+iVf94S5W6YGexWIjOQPUaNYl0cjFouftSGHZxvRhd3BXET5PpzTmdEUUsUB7YXXI/9iDStLM9zlmjbCPlBNvgZyJEMMIoJi9okAHXBh840RoxgxRwW3mI3uhath8RpuRaW/b3ruMS5dmAmLwhoRNLk41DaY/WsDjLq0QMP/Ls+7vQj/KAcMX09Zip0ygqZeXD+tagS8po9lu3yFqgn3BYDnI0IT1Am1Q/hJ+7zIHHomp5eADmO81U58nfafw8TbndUojixqk3jWb11Nt1Z+pIaG22cWr1Li1lsXWfKNxY8+D7rb8G0ZdqVa/0B/z2C8767tAQ9BNUNK0gnI+HadC2LVhxok0uJPWvXrI0Nj/oQEUiLkjrphHTet+7EK9GqcgRqm/GHyRMXZbKarZ6k1Pyu79izueEJMoAlsjzVAft57R8Eyv5af/KvBCV9r0JB5Ue57r/zKhT/Rg+kbvOFknSUIn1OYf/A+nsTzcmW/RlfdH4vf0j7jART3X3L0U7iGax1gAOsj8fzoz0qKB4EFsmjWwPPCSL+w4uKr67Kks/3LY/Rnnxbx/NzKleOQj3I9HeXBBMZkjJuhIXZ6Kkl0TlKSMdK8FkYFAYeBYxgsgTijAjDcdMu0xYntGTJWRB7yWnhCnnQyoLwULoIUKtF4BJ/f6g/lhQS4RzrW6YXxM7WoJ/qh9tGcrEZYqHpEc6kfQ7V1AkJYtIObh1EmM37EOKjyQh+S4Utmg4LBP0wiMOCZe2Kum4fXGjXt7m0U7eNWh4jr41ECvHe/i5g2v6XGNOUrkhMVd0gzfTLD6cbdK/yAr19QBraq2PF96Qtgj2mR+qewnGTAbfi97WvjNBXPaKT32Igg23MOpfXcBkNshcrcmZxnpLPfAiu/TCgeQf81BbMKqclCpC4cl442db+RERxbP4f0k1gzCT+WbXZZyjC1i5IDBWsCpCL43IE9Dtn2sQbA8/zj2ya3OkoQMNHzZEodHsZnHP5Ikw2j42ExZG63M58FzpdD7nI1CbwrwOSXJdZ8xXWrY84NbeQ5fYzQHrGxWjiA6T3qf+JOtl8ggKg2PCJfwhWcUh+3XD+ZThSCFrTi8QNic/zODgyvIXg4qEj6+UoKU6OrLVqGVUHsjKipcPTakljce0jKSCHMXkVvVx0Wd8W3lZyY+uBIYwWIWi5gjzDB7kZI8vMgNWG1PXb2EC5ykkAcZVpahjHPOYKMdSh1R74c8brodxTFlS4m59Lr3lLb7iqsj+cidy2tTtj+rxTr+Sggx4+Ljm44t0WEMC0XgmcoA8CnldQZoHgdG7nNMGPNjKq8xThX36jp+HnND379GB3bmVS9RWVPyqSNpPcjlkRoj/vmSUadB7ZKgG9yqlFdHfBwGz6OmJdV5PPCqBQEPGcckHd9AJnXtM5ghRjXn0KuBDQKCOG5/mCQhhSaZHwW/DNW2HY62cg9C59mdMLfyHMRzEbeS5sRTgyfaFUPaWBBFIYQKrJn0E+3j18ISbUjGuzAsSvgaG+RlXIccV522Y7klV77yGq/wJ5mlXKw/DgKiU3QnzCNzuaw4Wo3H1C9xYr/kSBo7AAUYigBpADqlL9Rv7kdUi6tN5EJY94uGZ+UUOlOgclWFWCMADx3Rhd8wjz7yyS2AZXvRJCvHHv1sPt13saU8RbRLBzU3fwbXCFA2nilMqSqV4hS4mMcKUxMKKDoXbXMFx5g8MNkLmrvTvNhxLQrX4klldhPAsjZvG4DIfd4vlwkoy36MLlGaFXK2pohpDN+K9x+TbbUYSaJm0qsqyfzHtiT3c6Mm3jmipsGp9n7/OV6Uz/RxuVG6hhStEdBi6qsm/2LSqiK3ByCtS7gEByO4tm/376bovbz4mnQmmP9V7kG9nJHJEHgxI2nRTrfo/UWRK/5FCmIe9WDIaoLPo/dHUDUTckMP9xx6VK/ci0DLBzBHdPum0e0CSZG9UfR03OyZWCobrQRe1icaqu22BGisO7TAtb665de9m627rKH+X33toidbwm/EWcE9vmIVvyT2dLGiu5KPuaHsoq9LJ5n/C13r2Vz/jQxh78o8F+DLHt0jGDZIPLGQc44utNgN5WBZMxVux/fwnnj9XUcawGP24M5qUQApYE606pDskLrvOWqX3YsNWUs9VAwoJ7JQO8TaNgG1MK9mY+C9DySJb+nwYvmbpWBN35YB2Pw9jgPwEAEfHyfDLylf3GhjDgbcvPZNc91248F7NKdlZ8SXb58BTcGLKX6SurH8CRH9NwZWGroKn4Tqy8MXDapGYAWRxctm9w2nbY621ksjqAnyXTkvBbUQVy3Jcox6kUyRtTDKaBk2fRCd+JM2jouj+e9hgCI0FUHcwRcQKvyO4Nyd4vh+xTYw03MA6VzFKArle3hmK4eTXHW3B0THvr4RKwwR5hOcOzKKsVyQrXGIgPCJWm51Z3XZQa9vOfd7Pcqi3fGCSjgKwJiKnTK86qazp8XrR6nFI87ovzVle1jsxHf5qyaZq8Wukgul99z2p33Hvv64lWf0NsNgvXGO1YS3QEa8ra+8lRwlb89c+pxJjP0JwXOJmy19XnGIJzopupO/WLk2FFPqb8d8GyHx1VqQnWJAVzPGYxNFUoAFVI0j3wWwF6E5pf5HhHpkb/I5st4TgwDmvERMqbPozaEIe33ffIWrDdd8ao8ipmraRwHetg2irByHmBXax3rb4ENL2RG0NYZivfp00JV+mLbAtnQn42TDoTX8tcKtiGkI6AzZD+5U39nWsCsW2kIr0w+0Bm8ZyTnolR4e/HfPXmSg1eXIjhJMdElVExv/6aqEgzcHOdZrZXVGRVm57dP8wOJe4hagbsBupNeBNmdjNBuGbUWxwLoyVgUXkyg/Dceu6ZUIVszYUHPkPU2LjTA/AivmHj1s84E/JSwuaN7oTLECkZOX3MsuN4CgA0jMVIPa57HfChkS8vWaD6IOz8+LPZEia2oGYCGSLwdl/qq6OPh9wb2B1HhPtr9uJgYrbudD1oi0sdqDPeVXZ+9fqOq/fiN4XJY5h2hNozEeuMBSVRgU0TFpX3eyjn0/DneUTbMzsezxZLNoXGrw99L+h8S+teu+tZBXBXDj2AbokEmWdZPAw1MXHDWDzhlVDmfeVjnAEx2m/+TFYTngxAdfZaoAhPjdLKnzFsHMmzdA738yBmP+DvOEkBjpVGHRkMViIIb97/lWXR0dkM5xQQE0NDUcX44uu97sHDXRc4lHVZVQhHfozdTHeGh5FM7WgGvoiN6UabZ39a0IptEBUaSyIl0nff/IOpzm3pUBNp1FP6E3wtCL79CBW2DgLPxZkE34BLo2bOddGjW1aZ8W2mJCokzliKuuuE374p9DAyIBY8FpuULclL5EeVtjR+A9piCaKcdsDBglG+lJMzX1iTM9io459JPJielu8Hp4UUxthzO8TtXAGLrTHHQKfgeTbY0PxndOk36ymkyQaW0mrviDuFNKMob4WYYVZ0WOpjkRI/MgADwoOeOrYUtrz9OG2P9x2H+9XS2u49ECkwzp7iBHB1GX3Egg1RKdObDcoNy6nVC84FGy7uKcoE1gQ5FpJXZ6dZxiS+6dI3+UuNE9Eeog6pyKDoBwrwr1ggtjAPXbiIrysPCGCFtvEp80Lnc4sTfo0+pgyG/lqD5VdY7ONxYcuS619FOWo0SSVgjRimUoDdEhIqhc84CqH/A229Z6/NtDwJcsUKbn/nxUqwcn2ogsxMSNoBAwh3ihQ8UbKJQvddPSg2BOJnT1yGA78l4O42kepojGaOKLvpofSrlajEdME/gCVEKEitGBpKN7cqsC1BCh7RMTUcBqeJ6ly7HIOnVsEv6rBhkAEa4XBh2Z4CHJ7TqmnkHmZCjXRv2eWLIuv5U/9HdJaEjzpnjWdBqE4z2XPLjQKHM6/lPXiT5TzTNPmeGxJv5CJsZyx+3mw6p14hVzSyyqq+5U3/WAl+lEAGLPeX14NErwghgwBonpDYry1679XUHiG//dkZnVLGzpC3F49/PlLmg7/VPhV1a07cqNsebUHgQP+X4wggij+eEoqyzPFvZK9Pno4eD069ntVXRkXyXMjQN53uoDntYhF70fLV51PWtapkWVxu9HTo6jY76O6qTyiRHgVesxy2eCkrWnzQViUP09XaP5KLjPcVEHfp/FTeQk8FSYpFpeOaSLYRC7RU1h/JhxXEmPqaaTxtwGsUeHTVizNH5sgKvbadQQ1F2IfBvcpSeqlCbXBXp/9JjIm5Kurjy7l3TDbpKEEuAxEjjJFkpft4cb8c0UU/s0ZwwXtCmY1CRyXN2a/XV1D8pReoyMW8fEj/kCAOScoe4LxhzHyACwLRSmuT+H9ucOX8BKDVeC4JNlOILObeOuNJNNsRU+vtPNbe62yMf1LlSTafJsLNsnvK85fmpVV0RZ6uqHIC55cUlE3GMTgKvD4z2ZfoMGwiBFEWFKRhn26Fhhbm2msHiGUMKjTnsETOEz5UTIvq104YFvgsYfWgHlDwF/cN4pGzJ+ZccBuiv6mErL51hExGEMLQ/cygfOnWPWhBrXRReyIUdsWKGGTGFTjMOUFD0gPcrXy+7b9QlVQnN41GXv/1qoGxBPwAMUYm3sLTHDmX6bpZfs29sYvW8lVuHiPD8zwDXn2FPVN7qwh3FmOdNvSCimtcTFcem/SljlV8M+hlyKUy3iomtNek4dzoE4L2NHC4pZ8teoaS4VqGJIiMH5O2+4lAPPWLehNpjLO2t+vtUCG0fbRHV7tpVf7Nlel6mBMpFXsaFcIGksEHjRZ2CHbHGsWyU/gvrcClNZxn/hPRNCybPAXi3HSEWYyHJxzDcO2bbDWVwCkAEaeJ1fqqR13ngSaucdl4xdt0iGCpraG0414Z1/9qBbSoYfkwjyN77lNMg00K7vMOF4DYsqXR2HxZ2dUQk/RH62Z7t/tlYf3ogpDGXLTCBhAQE5H1OV+E3NAYo8sG3uyL1GDImOq2mNIYZUEGOOYNUr4bgsWSREj2heokXZPNpwPqgX/rWeyG2pW+yona4Mz4O65SOPcJg/SCNB4NttGs2pNeqC/twdYMxrrTp8vF5/bpbCrwuQDWOVYGdnGWNAUDPTMsOdCVPXKH0UprfafyFWFD5jlAy8TRg3gv9aKHmiPlFEtLWLLkybX1SZ6DMGUlBmmRlgqW81qAoneQatyBbg1lmgIkGp5g9D23VNczE+UGZmqu8J1vjHd+m4ko3ldAPjzSBlDykZD4xy2G9ZJvHCu1L7h65uHPM2gt5O2ugVJudIxH2oksDBNFxy8PBCJpY0B/x1Z72TcTIfl5KdfGOMIIFBOGYNJ7RURQTqGbuMw0CNyqPHScCMlJKDFT+wCvE1KiwrnWC6pmjcZHCOg10btYQgnbrhn0n8rHLMXNGfd283CWBcdCPs2/PEcedsd0pL2xxuSQjlSk1On1+nAPMeZencQWmntl+yaV8x0hxotjholOqJqemowRdbgbC6k6MxlsH0HtQYMzXsYLPO984AtU/wTFS2d3X9trgMIbUJ1NsksE/ZsKoBSTeJHyCobx30rIH32VpOrBgmUNyMlKgal7mF/h0XzHt2bLqqlfvJKlKgDy3EII8CQ9sSDapioHxXfd+5ORR5XtsHBmlotnU8GOlmpzlS7v+xYuEPshO8DI6MTxJXVJW+Viwn2mVv1rrvyWw76S37D8GrulwtHMySRyza55k9D4JsUzUMmNQlM0CSSwEqEUy9W2zgGlQW0yXGZ10xdQNJzT0AsOLWOYl4IURhNvO8BLFF9lFZsDRWlVJcJCSsGyc+WDbijfWkEqoIMehdWRBede2GoVxKCA4OG4xYNomVLUm9tcMd/4GyVcuOhvKBwIpJEh9xgGU5IYB8wPNRc/NVHQ2MM6fV8cI/9FiEXvBmkkQEcXGy7+qnGdEdAH832rMIem0TezaUhPI3OCIxQA1evquZSAMQ5Uj2LHukk3QEZRfLrnkexkkE05EBvl38XuoT+CanBt2kPIxvr/Ko16I0/Gg8kJKtEUHKgGCwbPkQ5Qkf13Mj8eauaIdTjhB4b7pjcoH4jwC47BYzSlRiBRtXo3kp9wN8lFjaDt4eIUumHjtIjzVYSvIUgI1bRKLSbmo5KEcOCvA7UqE46KBHAYRIq+U88lyFBb2gyXF54jKE6a3loUT2NDysfOLlZcMwzz64BGi4jXw/LxqQZX8jK7fiynm5jm6DmfVv2cvK+sJ5YVA/b6qxbhhGK0O2YTPs9ifMXGLdRYq9bupJS9p4Yp7wN80JxvlUkupf3vbyinm8bi/WW55b6cCkZlM1ACYJlEC8X7AgBztTW2eRGRKAlrekaB8ufIB9CCsDxk6J1ac4HTrdhmzWOBh/S8xXoNSWrfFfrVv3zFXHqOaMWPOn3/YibPlahHmNOrhhcW4R6sbSzNL13EOQkFCzhYiwo7LexWBM+gYJrEUWBTGkTtcRYz6bYEJlvjlLBF6Q05bEt457bBQKzdouse/LXHdBuRMm46LU6tGcLPObKOAAkQpOisOc08wrLqlpLElxhdK+IM2iSQtb6gH3pyFndMIOIunUFRy2XtxLeEnxoeMkm6t/EBNHDa6Vp8rHr97nEz2msnjge7nOUQXtAw/4sr+OVnj/V7y3ghh9+EV1ojr2/IgaBWtHyKyqvePb30PVgBEWita1flPcLWi0OkGwQQ2za7mfmhymG+D5YNdg5tfapMSO1swDiLcWd+eY8go1mNEwReQzTjFAWv/UyLDwk0BhziJn8C07WDpTb7B8zEut4s20+24a+aYPiicc9QRF2nxmcMj/zMldCEOLFBWoQPHj9f3+70Gtrz96SY0Lp8kmawBpQow+9wc7l0H+9j4SRqR88nUzOcsrSOiYOkU2uTZMi1agbnzMjnYJCk3UJqK3rVMIw7J+hLUjQfLT4ChtXEGlfOywI/4kNGy+gl1qV5m9SWFZaQSEYiNbt6g0WNKOg4WKHz3DfDAAUFbEq+uXY3sBe/cz9VFWHKzFp8GhGw8QTSIxXJvjE259sMaZeowToK4cRGx9BU7e/p30vGBYtdwbD1QeLPHvRTwzxFoq1M2NZUn7imOrIiprmwgaIwjlcy2I8+LUccsa5mQWPmUtReENaLPKsxu3pmnFVj2XUolLW9HJJC6suUG15NMFQeD1tb3/Q+kvSzFhYY/nN3TdIdKlEQKhZusGOJnIq3gjNypxCJRqnvaZUHHkag9I7ld0uAwIgcMqAOMr7p3bFBRoqHimTBI8xcVkdoDQyFPzrEySACXHQtVxED8oBEN6pA4ZNbRx8kGzcOo/eNqn4/FEyITvn2UqsO1MJ7Zfj7q5o69DOox19Rr+CQsLKLLadb5Gdej8oMCwkBjSKBnkemx9KBgfUO7YHIOy61mD1LGQOFMv/9G0qyAFAzv0nmFnPum5yUGre3Dpo3VtqVOQCiQG79IHEPFd7WuxKbiWEf0xDT935LGUAQXvEcBrq1gR5YClbqsynm7wtZ3zZCMbPftFkRfaOK2jbjilHCZ1BUFpz7Mp88hoPDVS7M6CH2tKJwSSBmggCR4xD7OHD13rJmQ6II0skFsBPSSlRI5biEAjxuLcRu4q6j1oJ7JdBmCimXTyycaACAKN/Qc8SDrUw3hhU4PFz26ekCNuQg8HMrLjKNb3yGsmNuw7+isVOlfism6VX2inp6xqCSDbYg/FUPqDp0w3QjH69kcU/HPdqEoKjlLry7dhqXoA75qw+Qk4Ykb+2L7hQbPxHDdVw0N9x9cdyjlZ9UfAQhNUJ/NrY/BrDKNGGczlVCuJEOVuj+zQN4wIApPmXLDbYFJ8o99i7SP41DNDnMmb2McTkEFiPabxcFnB4qa6SIis4+N9aCiNxe94luMihAaBUdkop6lsa30oXzb7gz5R4XPQ/FH6gK6GxK6hBv/UAAacwiqFBLFiy1mOuv4okx4kauxPRm47FQ1oXsgyHoY4EN9mTSxqBgqvfCchS+AgfckHRDDAdt84tf0+9oBuNKyRjCsMfzzB62TG3SP3VGdfh6vXJ6+1f7BJFy2xKh2spkp1DkWprjV7wk47Gps/IJntYo57wMQXKcyaUa/8rOx6IwxfTcckhc0+CrQSggFqAzfV9i9QLTvst2T1sYEqta6Rb/PqOMURikmr8Y8O3D+2YtbTJBszOF9/n3xn/16QR+gBwwpnY4lWnCBtoc1GVRa1HZFgFGjpsuu3S4EMbNbs3e9sowF3aXFiyQDxfFnAX+2hgkY0ebvfRGUtj7TzhGNP+EH5KrZuAF6xCxmiA+v9B/3sacWpFY9Ofl11ya3lXUYYkXy1nFcFro64/jwOBap+OJvHqr19dL4vjKTvuAtR/43IZtU+oYMXQarUZvM9CZkheWq4JoBTZvDPHDzSYJW/I1/ofBZalg2W9jQYsGX4zntzl+mvbjZQIU0uXgdiRBt7Aqv3kFA6IVoq74HdQ4kuXik/vH9/Ru9GueOPA2dYCSg/RF9+mZL1cai2COKVaRxHKEgdpwgGUwvlN3FFYiHzvJxoQluewAyW/8Ig6hmkjkulYMG9jvkUozxJo+azptrj6gkRyDUlyD7T7uQ0taX6wF/ScErJNIIfJqGYVpX2X3PZTz/uzPiFXwpZ7nGs69NPBxYWDXG85IJOcaOZhBw+ivJeheznKUk59xKGF4uB72wA5nGKeTzE1I9r5ZLCBORN94S2AMFjXOycTg01Mcmky6Xd/GnE8TC+wsiTOmob7wsoJPJ7/QrPspb/slTzUr0yp/0R3nURL3qljQziYYuHkD+kpt7RcC99N/ZCY86NPNETkSUyQZmqGIuOXK8BMnGjZMbZvfKz+LQANQqbuWEBXZ8WeUfIOTlvA4VClRld4XJcsWtf9Dcnrm6KXtYkj20HQIVfRD1Zd/gCY86jJH+e5+nWbinZBppjBRsBcivxqKhGv1Ck++fYSxskII/sluaSbgI8O7rIyzYWtUhW+v6Wu5suI8zcbvwvqLjrZmbbqD2oRZS473AyoVg4gUIsbKep+aJ1nZsk8cVQFVNTDShXF+eHkyyeSRw3uyPULrM9lIEscyOtOs9Jpu+C1J1c20aN4T7Ur+7lm1rKt7eMHEefostPYk15vr9FkVSNMhBcvq5jannvdgnXhN3Zbt0kbdXMIaO/COvK+qeP/Hhq3QGcNOPvqQBvbi/lt9FjXf3Tu6F2lhAXHedlEPtBrMr3/zQ96dxkPlXQvYUwHNOJfpH0MSCKSzjK97DblykqbtgrQsg9WqSTkwk86dFFSm/odwmbjEU0v8rEJjLk9L5wga1/eAet3IYnCULqmk4z8bpOag6QD766yQhdYkxj9dJn0avpzugtqKx4jQprgwAPl0GJ2s1e0m1e16EAdLEbywlF2PZmZbNXc57yfBzH6MP5G4akgm085WUKIaPOe1pzAPi1YCIbMaO/4BZ6lEFk4k2fgZn37BgkBYR0KeAbnPp6vl1aR+N0afVzVdgvXq2FVEK4UmoMmjncqBc2Fr7eiI0SYnDn3gIGcZvV79YGG2JwiKJmK8rn3Zud3tJvaqyMi0wWP89DeTvtUAqbq7yhQrOjzR1H8li4w4sfCCioMJJsV5YQi+6gyhLSqoj4FKDccZ3O7qYRMj0PF8Y06wg+2bjYdiFaJmwa7uYBW29mjxVo/q+6LKBb3acgNN0OCR37Km5rbHlCSPhJYGxLJuZiJE/D3WEWcusocG9pSKE1YhnpD8fnX3BaCdE3BZ5XdYA+DZDhNmzauhUrTDpTUyaQFkVm4ah0lLFL40VN8BQJ9crvxRwNVg6BGDXQqcAvD+xeRPkqVL3hg9h0SjJj6/MOsJYo85fUWLSfsqayhguwwX7b/PoywdPhMm8toGhn8EXefeKtVbHQ6vQqaKLaKJAFsonRo+rFoD5XzdDQBfPS35+yt8JWe+27nBIJ6GcWmr/tVj9QMIZQYvwhXZfweOzw2xtuqBAzlWPO35BALAUALvIK+dRwzyMt+0Hyu+/1E1u0t/yipgkY0+sLhNDCEJjfrAKJ+REIKxAfgNwXZ2o6IWdKsrymZCX6Ldgtbo4xf/dBDg1adB8JiyfUQAROnfoT9VX96kWG+P6TOgmjuV0IzBAK3XfVCi7cA85aW/Z7LJbdU68i+t1moshsMkFT8NJ+HuaAvCbvCR9sHwbX3jMib9XA+RG2l4lChiCYKdDwliVnDlklqiPy4w+0A1rMyFRBsnRvw4xX4VBq+RJv1+6ErgcGsJVcd2aqGdSAnOz3JZeuhnPNR5LUD1U/93YG8pwPPSLX2Qy2/bgengQf+vdfvVvHY92RQ1Y6fzVCAqULwEcK/kxXlc6jr/0IizdB4qpSwVG8QN7t0GBz1KakhXmviF6p4sA7JNLGiY71JxbekHe8KszAyorCEZKgJtUQfO120YFXdXb+hFZBVmboygifWJfqLWPDW8ICcyFgEK5hHXO5pCEuAU1dTtGjZkd2KO/8CD5wWFFrBCKJmYVofqf+ke7qvACQZY6zqEEFBNyxDTD/GAya4J40i8HpiGu1dbh2wgcKfbHktsSROq4NlsXnp8l2/2xL3R+uRO1F4FDC6hbQ125Ur4ockt7cRVrCgKTdH0cooOjNT7q1dfAN/Ek4V1Q5oFEhDoO966BjYoJyNxp+J5+JU8hjKZ+gbVyBt6ZXtyp1VX3XB7F5X2zKl8hEHU8YgZC6cBRRxR87ewHFFxhk+31fu3weagrasde9jTxcAlntzbz2h15dWJiYxkX+/CraXwJWWEAh0WtFtwWPjAEb6aaXAKcXHRjAvU/u8dsOUJDPEumyDLPqvlveIdKuNSXrlNFCsYrBjxsnDfIi7jfHExelqxE0VsGUKdvpVSl6UHcT7NRVurCpwl9oRDof42L1S2zzRcaGa81ukn9TrG1VG/TkRTlit7t+ocMDeVxcqRUW06G3XTCLF6B7zoaEvvnFZOmVMMUqvUZqX3CREKFoEVhcBgn8VXfpe8yQZbHAr6pTL0HgC5GAoQdKthZeTNEpGVcctFgPrIccf8qTrA1q3Sk+WB9NSfhdesH1uHxt5BL4MaQi9lIPumrOwEH5iurG4wM9eCnLBrfyStLHCYWRgU/F92rxZItat55LE5xPImUDa6jGd8wJpZfrFlCKGX6+EB5ntHeuDvSyT4siWXQ4P7I1IGKwn8DW4pqR88uDmneSm4vE3nLVIk1kILIhdjZ6Xw+ZqUkPmXGxuIZOdfS6pmcX5PfPLKkebXW4Gqcivp7pFbluXANf/Yz68qoAu1JkkMfsac1P960qg5zZs49EcmNBVcrbfo7JHVVocgWALNIGFlqGpxvWr0YvY7waK9bUJs0nw9dmfFrW9uk79PO8vqK2A6zsv5td3fJG47WiL22SSYdzltxphpdJXEOD8iFcZjF5C/ReQ08aRvZOkk5kA/3HsGT2leSXOHm1vmGhSmyH40JAcxctd9TTmsNDAMuYwPI9jkqUL7atQuVwtdbCKJqp2r0i2nFSwX21CaR5U0bEODkKgHIB2mWl9FZkXaBZ/h6i7VjE3Fzf6hF/vbalJqBoKMGtJ389bpCmjDslT0ovz60eXFa/y7GyD3NwriMFXw0OXnacg8DGovgHkmj4nYEoTkC4UsC4moYIdG64wKT+o+zRLlNE0Fc+KrnLARmbN2/VoIbdEhZVOC/dYxpV/PDsTmVYlkr6bjYCdsjXIeEilz2ZX9JWD2D8CWz20vH6FZedyQ6293rIt4Wqdnz43Q3aPxyaNSkF61xulx+RE1XW+hqWXYPoj0ZtR0mMu2GD07c9WnV/ZSfluthle1LrvwHsXBU+DNRdByfYK0MVFBOCBdbuOdrbg5eh193QGvXdJSnSzr7oZxy6t0UVZoJ0th0PBxqIQ4F6mZcdK5gIO2omkMoNMNUi9Et/IfzrRjv9QIGzgRSBisgBN26hMhFM7FaTcZ5Ee7jInvyQXzIYCcAhpqX7/aHODeFeYsB8yx6H29N7mLnAcdlDCTyib7QkEYBcqj6vpGgbwB7JXvjXeNOsJ0PesHM9lVNtZ6X/nTA1YKBrU5xAa/HFBAENl34sVn+aW95SeIPqNdY6Zb+0SEhntgO8LYnCE7EFG2KESgeqHm4xX6+mvPNQQETic3t8Oy21K3icu4DnTO3AHk3pSZ6ravj3xR+gthHbK/HV7FKM1EtP03jpN9QGlDLi652icqOXDVXrDwbYUw2lTjWSTl+79ogrZFl65Nb+e6Z8mv5u+YeeGpKxPSpWzj8Fc1xW5QjvxnHuro21wGhAdLM5ll+gMfdC8/vaf8zGEUTsnrbxX3EZ7KthrGJPN647q0TFOFUAS0ngmUClfaV9PMGMdPhf2dh4racJ3grbk+6FF6bYO2hrTnRYk6wQ9cKREnUZ6h9XvRypwXIA5gxxZuf7q/rMo0OCzzbHCwQ0zCKu5lMU18VU7dhiefQFiAugX20+KZYWixPvYoXmS0vtzouUotmbB8MHbhEo2HlpcXVaF3YfieUYPn25l+jF7hoOnNZ7Q42sfoYHX7FVQbhFdF7V7LAGOuQl7pPelcE+pfpiSr9HfSNOFnRQV6Bdb0fjBH10ef2HvfhbtruqIVoHOOJYQ5R6lvM4H2RfSLWZHeiA2bNx3dEic4JaAj34e2Mki9wjMG3FpJexVIBV27sFeg4N+RNBzn68idtEMvxzU9mqZ6XeTX4PiDVVVdZu+BOyZR+xeM+/4r/ygOtlP3asmZNBNPPBlIwddX1ZWIU2ZXzPPjLFvGdpWR9O2Ys92QfrhIuGqFURBYzS4z5OjaY9U22SnYDVw+37u9MxbofEyXxvVBM0uLWY8zC6ze8MAZh4HaOyIPJ7xBoN8NU3wwEjG7stiRJDr+6xiXh6mPFppAqLmpujKRuKk5dInqfIhcp+zRgyc1tyTa1DhyuaJCQI5A0TWPrIBIiRQXAhGWQzrgooS/DuQ5QLa4TmwycUkuGQh8izzWiTQ3m2do2TVDMzWZrUrh/fJBXQQk2cEylML1cQw+5UDmeqT5oT1QEMEu5bw8AdwcvRMzAAZ94GYfkErFYMXzgMd87zYD4aKH7YOId2R4PwuJASBhypP0lB9lK5Wd6RENn6TtM1VOsACdSWLbXrzitSOLW5eAgE9lj+ZHNSLBEYACPzrtJ5JOsd2Wnbe1EWWZdO/J7apKFuUCbPMuladgiyjrlUA+EMJWAWtLy215nSQfDzuVZTgpR8Ho5QqwnOVcUWc4/jgJjROuiyLr7nOlYbNrkMHVg9P4f7ZCmhpCPgQCWlbKSrA7eMBX55H8lUijS49mwvYKVZRyj48kHLA/WulLsfqQUGxDvYXA7MJPdIq7U5sfn/qsomgnGlLXnVfGqSbcKXD0FJY1EJVhb9NS3bPVdnNYAnQ5dIAxGOp/8GH0de3sFgSbjrDk9+q1IJky1v9Wi7i32z1nhD0S1Qd8NHjGszQG0ic3PbbzcVuBbKVcUsLP1QaLGnxC0bjXKErwLSkB7typOWsqXHlwfapwI9ox3N2YcDw/T8Rfv8WNS/WU1+bSMypfGy+VLgyEuYd5HMXC0C8Bg1X4eK47tp0bfRzJTI3q38OCVd+JCAYUBaYBjzLmPSstaC6fWdEGQK46b5lO2Eq6TdpyuZ3gJM3AiqYoO3iijetDsIuYUFfgHDeOndmBAYlnYy6w4ZLURXYvs6tlWU2OE0CiN6WadTS+tt61v27AR4ULFExgB8r8euDwHwRfmCYdnJfS1UckZ69X+BGFCWD5NPrYF7LU/1WuR3YttlhIh1qiFAHEGGUbgrGqtWxmWX0VEmoPGAD2mbBJsAQKXqJ8slOdye5RptKIVjeE5mmk3xaAAAAA==", E = "data:image/webp;base64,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", G = [
    {
      key: "beginners",
      title: "Yoga for Beginners",
      subtitle: "Gentle, step-by-step classes to build the basics.",
      link: "/yoga-beginners",
      icon: w
    },
    {
      key: "better_sleep",
      title: "Better Sleep",
      subtitle: "Soothing evening practices for better sleep.",
      link: "/yoga-better-sleep?sort_by=created",
      icon: v
    },
    {
      key: "strength_flexibility",
      title: "Strength & Flexibility",
      subtitle: "Build strength and mobility, one class at a time.",
      link: "/yoga-strength-flexibility",
      icon: k
    },
    {
      key: "pain_relief",
      title: "Pain Relief",
      subtitle: "Gentle stretches to ease back and neck tension.",
      link: "/yoga-pain-relief",
      icon: B
    }
  ], D = [
    {
      key: "retreats",
      tag: "In person",
      title: "Yoga Retreats",
      subtitle: "Practice in person with our teachers",
      button: "Explore retreats",
      link: "/retreats",
      img: M
    },
    {
      key: "teacher_training",
      tag: "Certification",
      title: "Yoga Teacher Training",
      subtitle: "Deepen your practice and learn to teach",
      button: "Explore training",
      // TODO: append the UTM params used by the existing Production YTT link (checklist 08)
      link: "https://courses.doyogawithme.com/",
      img: E
    }
  ], q = (e) => (
    /* HTML */
    `
  <a class="gb_goal" href="${e.link}" data-gb-goal="${e.key}" data-gb-title="${e.title}">
    <span class="gb_lotus" aria-hidden="true">${m}</span>
    <span class="gb_goal_text">
      <span class="gb_goal_title">${e.title}</span>
      <span class="gb_goal_sub">${e.subtitle}</span>
    </span>
    <span class="gb_goal_icon" aria-hidden="true">${e.icon}</span>
    <span class="gb_round_btn" aria-hidden="true">${b}</span>
  </a>
`
  ), z = (e) => (
    /* HTML */
    `
  <a class="gb_feature" href="${e.link}" data-gb-feature="${e.key}" data-gb-title="${e.title}">
    <span class="gb_feature_photo"><img src="${e.img}" alt="${e.title}" loading="lazy" /></span>
    <span class="gb_feature_body">
      <span class="gb_feature_text">
        <span class="gb_tag">${e.tag}</span>
        <span class="gb_feature_title">${e.title}</span>
        <span class="gb_feature_sub">${e.subtitle}</span>
      </span>
      <span class="gb_feature_btn">${e.button}${b}</span>
    </span>
  </a>
`
  ), N = () => (
    /* HTML */
    `
  <section class="gb_section">
    <div class="gb_goals" data-gb-block="goals">
      <div class="gb_head">
        <h2 class="gb_h2">Structured practice for every goal</h2>
        <p class="gb_lead">Step-by-step classes, series and challenges, ready&nbsp;to&nbsp;start.</p>
      </div>
      <div class="gb_goals_grid">${G.map(q).join("")}</div>
    </div>
    <div class="gb_further" data-gb-block="further">
      <h2 class="gb_h2">Take your practice further</h2>
      <div class="gb_features_grid">${D.map(z).join("")}</div>
    </div>
  </section>
`
  ), U = `<svg width="841" height="841" viewBox="0 0 841 841" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Vector" opacity="0.2">
<path d="M629.418 67.691C621.229 44.1906 612.397 25.2565 606.428 13.517C600.889 2.61848 588.432 -2.54251 576.809 1.24857C564.276 5.33367 544.621 12.4838 522.193 23.3249C535.731 39.6833 549.517 58.7438 561.518 79.9824C585.009 73.4285 608.215 69.6851 629.418 67.691Z" fill="#CFE0E7"/>
<path d="M318.805 23.3232C296.376 12.4822 276.723 5.33202 264.19 1.24692C252.567 -2.54415 240.109 2.61684 234.571 13.5154C228.602 25.2565 219.769 44.1906 211.581 67.691C232.784 69.6851 255.992 73.4285 279.482 79.9808C291.483 58.7422 305.269 39.6817 318.805 23.3232Z" fill="#CFE0E7"/>
<path d="M23.3232 318.806C39.6899 305.261 58.7603 291.47 80.0087 279.464C73.4712 255.947 69.7393 232.711 67.7435 211.561C44.2185 219.755 25.2647 228.597 13.5154 234.571C2.61684 240.109 -2.54415 252.567 1.24692 264.19C5.33202 276.723 12.4838 296.378 23.3232 318.806Z" fill="#CFE0E7"/>
<path d="M1.24857 576.809C-2.54251 588.432 2.61848 600.889 13.517 606.428C25.268 612.402 44.2218 621.244 67.7468 629.437C69.7426 608.287 73.4745 585.05 80.0103 561.535C58.7586 549.529 39.6899 535.736 23.3232 522.193C12.4822 544.623 5.33202 564.276 1.24857 576.809Z" fill="#CFE0E7"/>
<path d="M211.583 773.309C219.771 796.808 228.603 815.742 234.572 827.482C240.111 838.38 252.568 843.541 264.191 839.75C276.724 835.665 296.379 828.515 318.807 817.674C305.269 801.315 291.484 782.256 279.484 761.018C255.992 767.572 232.785 771.315 211.583 773.309Z" fill="#CFE0E7"/>
<path d="M522.193 817.675C544.623 828.516 564.276 835.667 576.809 839.752C588.432 843.543 600.889 838.382 606.428 827.483C612.397 815.742 621.229 796.808 629.418 773.311C608.215 771.317 585.009 767.573 561.518 761.021C549.516 782.256 535.731 801.317 522.193 817.675Z" fill="#CFE0E7"/>
<path d="M817.677 522.193C801.31 535.738 782.24 549.529 760.99 561.535C767.527 585.05 771.259 608.286 773.255 629.436C796.78 621.242 815.734 612.4 827.483 606.426C838.382 600.888 843.543 588.43 839.752 576.807C835.667 564.276 828.516 544.621 817.677 522.193Z" fill="#CFE0E7"/>
<path d="M839.752 264.19C843.543 252.567 838.382 240.109 827.483 234.571C815.732 228.597 796.778 219.755 773.255 211.561C771.259 232.713 767.527 255.949 760.99 279.464C782.24 291.47 801.309 305.261 817.675 318.806C828.516 296.378 835.667 276.723 839.752 264.19Z" fill="#CFE0E7"/>
<path d="M420.508 708.539C378.952 734.865 339.201 746.085 333.789 747.54C332.317 747.936 330.831 748.278 329.336 748.583C355.261 790.041 388.214 821.044 404.45 835.005C409.101 839.003 414.8 841 420.499 841C426.199 841 431.9 839.001 436.551 835.003C452.783 821.043 485.738 790.041 511.663 748.583C510.165 748.278 508.673 747.935 507.195 747.537C501.748 746.067 461.988 734.797 420.508 708.539Z" fill="#CFE0E7"/>
<path d="M713.058 590.447C708.199 593.245 672.148 613.407 624.179 624.176C613.411 672.169 593.24 708.211 590.441 713.066C589.677 714.393 588.866 715.684 588.025 716.952C635.673 727.936 680.898 726.556 702.248 724.948C708.363 724.487 713.807 721.868 717.838 717.839C721.869 713.808 724.487 708.363 724.947 702.248C726.555 680.898 727.935 635.671 716.951 588.021C715.683 588.862 714.392 589.679 713.058 590.447Z" fill="#CFE0E7"/>
<path d="M127.938 250.555C132.8 247.754 168.854 227.59 216.823 216.821C227.591 168.853 247.754 132.801 250.551 127.944C251.318 126.614 252.131 125.319 252.972 124.048C205.326 113.064 160.099 114.444 138.749 116.05C126.522 116.973 116.973 126.518 116.05 138.752C114.442 160.103 113.064 205.329 124.048 252.977C125.316 252.138 126.605 251.322 127.938 250.555Z" fill="#CFE0E7"/>
<path d="M835.005 436.551C839.003 431.899 841 426.201 841 420.501C841 414.801 839.001 409.1 835.003 404.45C821.043 388.216 790.037 355.259 748.577 329.333C748.273 330.824 747.938 332.316 747.539 333.801C746.085 339.208 734.856 378.957 708.544 420.501C734.848 462.034 746.083 501.782 747.539 507.195C747.94 508.681 748.275 510.173 748.579 511.666C790.039 485.741 821.044 452.786 835.005 436.551Z" fill="#CFE0E7"/>
<path d="M93.4598 333.804C93.0606 332.317 92.7255 330.826 92.4217 329.334C50.9613 355.259 19.9559 388.216 5.99563 404.45C-1.99717 413.748 -2.00046 427.249 5.99727 436.552C19.9576 452.786 50.9629 485.743 92.4233 511.667C92.7272 510.174 93.0623 508.681 93.4631 507.193C94.9102 501.802 106.124 462.057 132.456 420.496C106.149 378.963 94.9167 339.216 93.4598 333.804Z" fill="#CFE0E7"/>
<path d="M590.449 127.946C593.241 132.791 613.411 168.831 624.181 216.823C672.136 227.59 708.191 247.749 713.05 250.546C714.387 251.317 715.679 252.136 716.952 252.977C727.938 205.328 726.558 160.101 724.95 138.749C724.488 132.634 721.872 127.19 717.841 123.159C713.81 119.128 708.365 116.51 702.25 116.05C680.901 114.442 635.674 113.062 588.028 124.046C588.867 125.318 589.682 126.614 590.449 127.946Z" fill="#CFE0E7"/>
<path d="M250.548 713.05C247.751 708.196 227.59 672.144 216.821 624.178C168.866 613.411 132.809 593.251 127.951 590.454C126.615 589.684 125.321 588.866 124.05 588.023C113.064 635.673 114.444 680.899 116.052 702.251C116.975 714.479 126.52 724.027 138.754 724.95C160.104 726.558 205.334 727.938 252.984 716.952C252.135 715.674 251.315 714.378 250.548 713.05Z" fill="#CFE0E7"/>
<path d="M420.489 132.46C462.045 106.136 501.797 94.9135 507.21 93.4581C508.681 93.0623 510.168 92.719 511.661 92.4151C485.736 50.958 452.783 19.9559 436.549 5.99563C427.25 -1.99717 413.75 -2.00046 404.446 5.99727C388.214 19.9559 355.261 50.9596 329.336 92.4151C330.834 92.7206 332.324 93.0639 333.802 93.4614C339.256 94.9315 379.016 106.208 420.489 132.46Z" fill="#CFE0E7"/>
<path d="M420.499 494.415C461.322 494.415 494.415 461.322 494.415 420.499C494.415 379.677 461.322 346.583 420.499 346.583C379.677 346.583 346.583 379.677 346.583 420.499C346.583 461.322 379.677 494.415 420.499 494.415Z" fill="#CFE0E7"/>
<path d="M547.747 688.458C549.09 686.128 576.651 637.639 581.057 581.057C637.639 576.65 686.128 549.09 688.458 547.748C698.137 542.174 702.856 530.784 699.953 519.997C699.255 517.4 684.456 463.624 647.562 420.499C684.456 377.375 699.255 323.6 699.953 321.002C702.854 310.216 698.138 298.827 688.458 293.25C686.128 291.908 637.637 264.344 581.057 259.944C576.651 203.362 549.09 154.871 547.748 152.54C542.174 142.862 530.784 138.143 519.997 141.047C517.4 141.745 463.624 156.545 420.499 193.439C377.373 156.546 323.6 141.747 321.003 141.047C310.216 138.145 298.827 142.864 293.252 152.542C291.908 154.873 264.349 203.363 259.944 259.944C203.362 264.349 154.871 291.91 152.542 293.252C142.862 298.828 138.145 310.218 141.047 321.003C141.745 323.6 156.545 377.377 193.439 420.501C156.545 463.625 141.745 517.4 141.047 519.999C138.146 530.784 142.862 542.174 152.542 547.75C154.873 549.092 203.362 576.655 259.944 581.058C264.349 637.639 291.91 686.129 293.252 688.46C296.039 693.301 300.28 696.9 305.174 698.927C310.067 700.954 315.609 701.407 321.003 699.955C323.6 699.257 377.375 684.457 420.501 647.563C463.625 684.457 517.402 699.255 519.999 699.957C530.784 702.856 542.172 698.137 547.747 688.458ZM420.499 543.693C352.57 543.693 297.306 488.428 297.306 420.499C297.306 352.57 352.57 297.306 420.499 297.306C488.428 297.306 543.693 352.57 543.693 420.499C543.693 488.428 488.428 543.693 420.499 543.693Z" fill="#CFE0E7"/>
</g>
</svg>
`, Z = (
    /* HTML */
    `
  <div class="gb_usp">
    ${[
      { value: "1,200+", label: "exclusive classes" },
      { value: "250+", label: "free videos" },
      { value: "26", label: "yoga styles" },
      { value: "30+", label: "certified instructors" }
    ].map(
      (e, n) => `${n ? '<span class="gb_usp_divider"></span>' : ""}
      <div class="gb_usp_item"><b>${e.value}</b><span>${e.label}</span></div>`
    ).join("")}
  </div>
`
  ), H = async () => {
    var n, t;
    const e = await d(".pfq_entry");
    e.classList.contains("gb_hero") || (e.classList.add("gb_hero"), (n = e.querySelector(".pfq_entry__card")) == null || n.insertAdjacentHTML("afterbegin", `<span class="gb_hero_lotus" aria-hidden="true">${U}</span>`), (t = e.querySelector(".pfq_entry__image")) == null || t.insertAdjacentHTML("beforeend", Z));
  };
  C({ name: "HP goal blocks (replace Find what moves you)", dev: "YK" }), y("dywm_hp_goal_blocks");
  const f = ".sfc-frontPageAnon__whatMovesYou.sfc-section";
  class P {
    constructor() {
      this.init();
    }
    async init() {
      if (await d("body"), document.querySelector(".gb_section")) return;
      document.body.insertAdjacentHTML("afterbegin", `<style class="gb_style">${x}</style>`), H(), await d(f);
      const n = u(f).elements[0];
      n.style.display = "none", n.insertAdjacentHTML("afterend", N()), this.bindAnalytics();
    }
    bindAnalytics() {
      c('[data-gb-block="goals"]', "hp_goals_view", "Structured practice for every goal"), c('[data-gb-block="further"]', "hp_further_view", "Take your practice further"), document.querySelectorAll(".gb_goal").forEach(
        (n) => n.addEventListener("click", () => {
          p("hp_goals_card_click", n.dataset.gbTitle || "", "click", "Structured practice for every goal");
        })
      ), document.querySelectorAll(".gb_feature").forEach(
        (n) => n.addEventListener("click", () => {
          p("hp_further_card_click", n.dataset.gbTitle || "", "click", "Take your practice further");
        })
      );
    }
  }
  new P();
})();
//# sourceMappingURL=index.js.map
