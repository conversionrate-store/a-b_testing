(function(){var e=(e,t,n,r=``)=>{window.dataLayer=window.dataLayer||[],window.dataLayer.push({event:`event-to-ga4`,event_name:e,event_desc:t,event_type:n,event_loc:r}),i(`Event: ${e} | ${t} | ${n} | ${r}`,`success`)},t=({name:e,dev:t})=>{console.log(`%c EXP: ${e} (DEV: ${t})`,`background: #3498eb; color: #fccf3a; font-size: 20px; font-weight: bold;`)},n=e=>{let t=setInterval(function(){typeof window.clarity==`function`&&(clearInterval(t),window.clarity(`set`,e,`variant_1`))},1e3)},r=(t,n,r,a,o=1e3,s=.5)=>{let c,l;if(c=new IntersectionObserver(function(t){t[0].isIntersecting===!0?l=setTimeout(()=>{e(n,t[0].target.dataset.visible||a||``,`view`,r),c.disconnect()},o):(i(`Element is not fully visible`,`warn`),clearTimeout(l))},{threshold:[s]}),typeof t==`string`){let e=document.querySelector(t);e&&c.observe(e)}else c.observe(t)},i=(e,t=`info`)=>{let n;switch(t){case`info`:n=`color: #3498db;`;break;case`warn`:n=`color: #f39c12;`;break;case`error`:n=`color: #e74c3c;`;break;case`success`:n=`color: #2ecc71;`;break}console.log(`%c>>> ${e}`,`${n} font-size: 16px; font-weight: 600`)},a=`/* Shared styles. Everything is scoped under \`html[data-exp-page]\` so nothing
   applies outside the basket and checkout. */

:root {
  --exp-text: #212529;
  --exp-primary: #093b32;
  --exp-cta-dark: #0f4a3c;
  --exp-cta: #1f8964;
  --exp-muted: #6b7280;
  --exp-border: #dfdedc;
  --exp-border-strong: #ced4da;
  --exp-surface: #f8f9fa;
  --exp-success-bg: #e9f3ee;
}

html[data-exp-page] [data-exp-hide] {
  display: none !important;
}

/* Next.js leaves the basket for a product page without a reload, keeping our
   inserted header/footer in the DOM while the native ones come back. */
html:not([data-exp-page='basket']) .exp-header,
html:not([data-exp-page]) .exp-footer {
  display: none !important;
}

html[data-exp-page] .exp-container {
  box-sizing: border-box;
  width: 100%;
  max-width: 1172px;
  margin: 0 auto;
  padding: 0 16px;
}

/* Link-styled button used for our toggles ("Change", "Edit", …). */
html[data-exp-page] .exp-link {
  padding: 0;
  border: 0;
  background: none;
  color: var(--exp-text);
  font: inherit;
  font-size: 14px;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}

/* PayPal's Pay Later message in the design's lilac box (4130:1064, 4102:2748).
   Collapsed until PayPal renders a message, but not display:none: PayPal
   sizes its iframe from the container and only calls onRender once it has
   a width, so a hidden box never gets its message. The margins the pages
   set are dropped meanwhile so the empty box takes no space. */
.exp-pp-message {
  padding: 10px;
  border-radius: 6px;
  background: #fcf2ff;
}

.exp-pp-message:not([data-exp-rendered]) {
  height: 0;
  margin: 0 !important;
  padding: 0;
  overflow: hidden;
  visibility: hidden;
}

/* ---------- Estimated delivery (4571:717) and the info icon's text ---------- */
.exp-estimate-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 12px;
  color: var(--exp-muted);
  font-size: 12px;
  line-height: 13px;
}

/* "Free if you pick up from our warehouse" (4575:2046). */
.exp-pickup-note {
  flex: 0 0 100%;
  color: var(--exp-muted);
  font-size: 12px;
  line-height: 13px;
  text-align: left;
}

.exp-tip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

[data-exp-tip='false'] .exp-tip__icon {
  display: none;
}

.exp-tip__icon {
  position: relative;
  display: inline-flex;
  padding: 0;
  border: 0;
  background: none;
  cursor: help;
}

/* A larger target for fingers around the 12px icon. */
.exp-tip__icon::before {
  content: '';
  position: absolute;
  inset: -10px;
}

.exp-tip__text {
  position: absolute;
  z-index: 30;
  bottom: calc(100% + 8px);
  left: -60px;
  box-sizing: border-box;
  width: 220px;
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--exp-text);
  color: #fff;
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  text-align: left;
  visibility: hidden;
  opacity: 0;
  transition: opacity 0.15s;
  pointer-events: none;
}

.exp-tip__icon:hover .exp-tip__text,
.exp-tip__icon:focus .exp-tip__text {
  visibility: visible;
  opacity: 1;
}
`,o=[],s=!1,c=()=>{s=!1;for(let e of o)try{e()}catch(e){console.error(`[exp] task failed`,e)}},l=()=>{s||(s=!0,requestAnimationFrame(c))},u=!1,d=e=>{o.push(e),u||(u=!0,new MutationObserver(l).observe(document.documentElement,{childList:!0,subtree:!0,characterData:!0})),l()},f=l,p=e=>{let t=document.createElement(`style`);t.textContent=e,document.head.appendChild(t)},m=(e,t,n=``)=>{e&&e.getAttribute(t)!==n&&e.setAttribute(t,n)},h=(e,t)=>{e?.hasAttribute(t)&&e.removeAttribute(t)},g=e=>m(e,`data-exp-hide`),_=(e,t)=>{e&&e.textContent!==t&&(e.textContent=t)},v=(e,t)=>{if(!e)return;let n=Array.from(e.childNodes).find(e=>e.nodeType===Node.TEXT_NODE&&e.textContent?.trim());n&&n.textContent!==t&&(n.textContent=t)},y=(e,t,n=document)=>Array.from(n.querySelectorAll(e)).reverse().find(e=>{let n=e.textContent?.trim()??``;return typeof t==`string`?n===t:t.test(n)}),b=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild},x=e=>`£${e.toLocaleString(`en-GB`,{minimumFractionDigits:2,maximumFractionDigits:2})}`,S=(e,t)=>{if(!e)return;let n=e.nextElementSibling,r=n?.hasAttribute(`data-exp-instead`)?n:null;if(t===null){r?.remove(),r&&h(e,`data-exp-hide`);return}r||(r=document.createElement(e.tagName===`DATA`?`span`:e.tagName),r.className=e.className,r.setAttribute(`data-exp-instead`,``),e.after(r)),_(r,t),g(e)},ee=[`contact`,`shipping`,`payment`],C=()=>{let e=location.pathname.replace(/\/+$/,``);return e===`/basket`?`basket`:e===`/checkout`?`checkout`:null},w=()=>{if(C()!==`checkout`)return null;let e=new URLSearchParams(location.search).get(`step`);return e&&ee.includes(e)?e:`contact`},te=()=>{let e=document.documentElement,t=C(),n=w();t?e.dataset.expPage=t:delete e.dataset.expPage,n?e.dataset.expStep=n:delete e.dataset.expStep},ne=e=>{let t=location.href,n=()=>{location.href!==t&&(t=location.href,e())};for(let e of[`pushState`,`replaceState`]){let t=history[e];history[e]=function(...e){let r=t.apply(this,e);return n(),r}}window.addEventListener(`popstate`,n)},T=()=>document.querySelector(`[data-exp-columns] form:not(:has([name="promoCode"]))`),E=(e,t,n=30)=>{let r=e&&Object.keys(e).find(e=>e.startsWith(`__reactFiber$`)),i=r?e[r]:null;for(let e=0;i&&e<n;e++,i=i.return){let e=i.memoizedProps;if(e&&typeof e==`object`&&t.every(t=>e[t]!==void 0))return e}},re=28,ie=25,ae=15,oe=14,se=3,D=`exp-alt6-last-quote`,ce=1500,O=/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i,k=e=>oe*(Math.min(Math.max(e,1),se)-1),A=e=>{let t=(e??``).trim().toUpperCase().replace(/\s+/g,``);return O.test(t)?`${t.slice(0,-3)} ${t.slice(-3)}`:null},le=()=>{let e=document.querySelector(`#postalCode`),t=document.querySelector(`[data-exp-lookup] input[name="postcode"]`);if(e)return A(e.value.trim()?e.value:t?.value)},ue=e=>{let t=e?.variant;if(t?.attributes?.some(e=>e?.attribute?.slug===`is-accessory`&&e.values?.some(e=>e?.boolean===!0)))return`plinth-upstand-splashback`;let n=t?.product;if(/upstand|splash-?back|plinth/i.test([n?.category?.slug,n?.slug,n?.name].join(` `)))return`plinth-upstand-splashback`;let r=n?.productType?.metadata?.find(e=>e?.key===`shipping_group`)?.value;return[`worktop`,`plinth-upstand-splashback`,`accessory`].includes(r)?r:null},j=()=>{let e=[];if(C()===`basket`)document.querySelectorAll(`[data-testid="CartProductList"] article`).forEach(t=>{let n=E(t,[`line`],5)?.line,r=t.querySelector(`button[aria-label="Decrease quantity"] + div`)?.textContent;e.push({group:ue(n),quantity:parseInt(r??``,10)||n?.quantity||1})});else for(let t of M()?.lines??[])e.push({group:ue(t),quantity:t.quantity});let t=e.reduce((e,t)=>e+(t.group===`worktop`?t.quantity:0),0);if(!t&&e.some(e=>e.group===null))return{group:null,worktops:t};let n=t=>e.some(e=>e.group===t);return{group:n(`worktop`)?`worktop`:n(`plinth-upstand-splashback`)?`plinth-upstand-splashback`:n(`accessory`)?`accessory`:null,worktops:t}},M=()=>E(document.querySelector(`main dl`)??document.querySelector(`main main`),[`checkout`])?.checkout,de=e=>e.worktops?re+k(e.worktops):e.group===`plinth-upstand-splashback`?ie:e.group===`accessory`?ae:null,N=new Map,P=(e,t)=>`${e}|${t}`,fe=e=>typeof e==`string`?e.replace(`,`,``).trim():``,pe=(e,t,n)=>{let r=parseFloat(/[\d,]+(?:\.\d+)?/.exec(n?.priceLabel??``)?.[0].replace(/,/g,``)??``),i=n?.status===`ok`;(i?Number.isNaN(r):n?.status!==`not-deliverable`)||(N.set(P(e,t),{price:i?r:null,date:fe(n.deliveryDateLabel)}),f())},me=e=>{let t=e.split(`
`).find(e=>e.startsWith(`1:{`));return t?JSON.parse(t.slice(2)):null},F=window.fetch,he=()=>{window.fetch=function(...e){let t=F.apply(this,e);try{let n=e[1]?.body,r=typeof n==`string`&&n.length<200?/^\["([^"]+)",\{"shippingGroup":"([^"]+)"\}\]$/.exec(n):null,i=r&&A(r[1]);r&&i&&t.then(e=>e.clone().text()).then(e=>pe(i,r[2],me(e))).catch(()=>{})}catch{}return t}},ge=null,_e=()=>ge??=(async()=>{let e=new Set([...Array.from(document.scripts,e=>e.src),...performance.getEntriesByType(`resource`).map(e=>e.name)].filter(e=>e.startsWith(location.origin)&&/\/_next\/static\/.*\.js/.test(e)));return(await Promise.all(Array.from(e,async e=>{try{let t=await(await F(e,{cache:`force-cache`})).text();return/createServerReference\)\("([0-9a-f]{20,})"[^)]{0,120}"checkPostcodeDelivery"/.exec(t)?.[1]??null}catch{return null}}))).find(Boolean)??null})(),ve=async(e,t)=>{try{let n=await _e();if(!n||N.has(P(e,t)))return;let r=await F(location.href,{method:`POST`,headers:{"Next-Action":n,Accept:`text/x-component`,"Content-Type":`text/plain;charset=UTF-8`},body:JSON.stringify([e,{shippingGroup:t}])});r.ok&&pe(e,t,me(await r.text()))}catch{}},ye=new Set,be=(e,t)=>{if(!t.group)return;let n=P(e,t.group),r=N.get(n);if(!r){ye.has(n)||(ye.add(n),setTimeout(()=>!N.has(n)&&ve(e,t.group),ce));return}return r.price===null?null:(t.group===`worktop`&&xe(r.price),{price:r.price+(t.group===`worktop`?k(t.worktops):0),date:r.date})},xe=e=>{try{sessionStorage.getItem(D)!==String(e)&&sessionStorage.setItem(D,String(e))}catch{}},Se=(e,t)=>{let n=NaN;try{n=parseFloat(sessionStorage.getItem(D)??``)}catch{return null}if(!t.worktops||![1,2,3].some(t=>n+k(t)===e))return null;let r=n+k(t.worktops);return r===e?null:r},Ce=`/* Basket header (designs 4102:2522, 4102:3136) */
.exp-header {
  position: relative;
  z-index: 40;
  background: #fff;
}

.exp-header__row {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  min-height: 112px;
  /* Divider as wide as the content, not the padded container (4102:2549). */
  background: linear-gradient(var(--exp-border), var(--exp-border)) no-repeat center bottom /
    calc(100% - 32px) 1px;
}

.exp-header__back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  justify-self: start;
  color: var(--exp-text);
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.exp-header__back span {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.exp-header__back-short,
.exp-header__login-short {
  display: none;
}

.exp-header__logo img {
  display: block;
  width: 140px;
  height: auto;
}

.exp-header__right {
  justify-self: end;
}

.exp-header__login {
  margin: 0;
  color: var(--exp-muted);
  font-size: 12px;
  line-height: 18px;
}

.exp-header__login a,
.exp-header__login-short {
  color: var(--exp-text);
  text-decoration: underline;
  text-underline-offset: 2px;
}

/* Checkout header: logo left, login prompt right. */
html[data-exp-page='checkout'] [data-exp-checkout-header] {
  position: static;
  border-bottom: 0;
  background: #fff;
}

html[data-exp-page='checkout'] [data-exp-checkout-header] > div > div {
  justify-content: space-between;
}

/* Checkout header (4102:3320): 140px logo, 96px tall above the steps. */
html[data-exp-page='checkout'] [data-exp-checkout-header] > div {
  padding-top: 15px;
  padding-bottom: 10px;
}

html[data-exp-page='checkout'] [data-exp-checkout-header] img {
  width: 140px;
  height: auto;
}

@media (max-width: 767px) {
  .exp-header__row {
    min-height: 96px;
  }

  .exp-header__logo img {
    width: 96px;
  }

  .exp-header__back-full,
  .exp-header__login {
    display: none;
  }

  .exp-header__back-short,
  .exp-header__login-short {
    display: inline;
  }

  .exp-header__back,
  .exp-header__login-short {
    font-size: 14px;
    font-weight: 500;
  }

  /* Mobile checkout: logo centred, the form keeps its own "Login" link. */
  html[data-exp-page='checkout'] [data-exp-checkout-header] > div > div {
    justify-content: center;
  }

  html[data-exp-page='checkout'] [data-exp-checkout-header] .exp-header__login {
    display: none;
  }

  /* Mobile checkout header (4102:3645): 98px logo, 75px tall. */
  html[data-exp-page='checkout'] [data-exp-checkout-header] > div {
    padding-top: 14px;
    padding-bottom: 11px;
  }

  html[data-exp-page='checkout'] [data-exp-checkout-header] img {
    width: 98px;
  }
}
`,I=`exp_checkout_`,L=(t,n,r)=>e(I+t,n,`click`,r),R=new Set,z=(e,t,n,i)=>{let a=`${t}|${i}`;R.has(a)||(R.add(a),r(e,I+t,i,n))},we=(t,n,r)=>{let i=`${t}|${r}`;R.has(i)||(R.add(i),e(I+t,n,`view`,r))},Te=`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8H3m0 0 4.5-4.5M3 8l4.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,Ee=`<p class="exp-header__login">Already have an account? <a href="/login">Login</a></p>`,De=class{constructor(){p(Ce),d(()=>this.basket()),d(()=>this.checkout())}basket(){if(C()!==`basket`)return;let e=document.querySelector(`#storefront-header`)?.parentElement;if(e){if(g(e),!document.querySelector(`.exp-header`)){let t=document.querySelector(`#storefront-header a[href="/"] img`),n=b(`
        <header class="exp-header">
          <div class="exp-container exp-header__row">
            <a class="exp-header__back" href="/products">${Te}<span class="exp-header__back-full">Continue shopping</span><span class="exp-header__back-short">Go back</span></a>
            <a class="exp-header__logo" href="/" aria-label="House of Worktops"></a>
            <div class="exp-header__right">${Ee}<a class="exp-header__login-short" href="/login">Login</a></div>
          </div>
        </header>`);t&&n.querySelector(`.exp-header__logo`).appendChild(t.cloneNode(!0)),n.addEventListener(`click`,e=>{let t=e.target.closest(`a`);t&&(t.matches(`.exp-header__back`)?L(`continue_shopping`,`Continue shopping`,`Header`):t.matches(`.exp-header__logo`)?this.proxyLogo(e):t.getAttribute(`href`)===`/login`&&L(`login`,`Login`,`Header`))}),e.before(n)}g(document.querySelector(`main section a[href="/products"]`)?.parentElement)}}proxyLogo(e){if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=document.querySelector(`header#storefront-header a[aria-label="Homepage"]`);t&&(e.preventDefault(),t.click())}checkout(){if(C()!==`checkout`)return;let e=document.querySelector(`main > div > header`),t=e?.querySelector(`a[href^="tel:"]`)?.closest(`div`);if(!(!e||!t)&&(g(t),m(e,`data-exp-checkout-header`),!e.querySelector(`.exp-header__login`))){let e=b(Ee);e.querySelector(`a`).addEventListener(`click`,()=>L(`login`,`Login`,`Header`)),t.after(e)}}},Oe=`.exp-footer {
  background: #fff;
}

.exp-footer .exp-container > p {
  margin: 0;
  padding: 30px 0 40px;
  border-top: 1px solid var(--exp-border);
  color: var(--exp-muted);
  font-size: 12px;
  line-height: 18px;
  text-align: center;
}

.exp-footer__sep {
  display: inline-block;
  width: 1px;
  height: 14px;
  margin: 0 10px;
  background: var(--exp-muted);
  vertical-align: -2px;
}

.exp-footer__br {
  display: none;
}

@media (max-width: 767px) {
  .exp-footer__sep {
    display: none;
  }

  .exp-footer__br {
    display: inline;
  }
}
`,ke=class{constructor(){p(Oe),d(()=>this.mount())}mount(){if(!C())return;let e=document.querySelector(`footer`);if(e){if(g(e),C()===`basket`){let t=document.querySelector(`main`)?.nextElementSibling;for(;t&&t!==e;)t.classList.contains(`exp-footer`)||g(t),t=t.nextElementSibling}if(!document.querySelector(`.exp-footer`)){let t=new Date().getFullYear();e.before(b(`
          <div class="exp-footer">
            <div class="exp-container">
              <p>House of Worktops © ${t}<span class="exp-footer__sep" aria-hidden="true"></span><br class="exp-footer__br">All Prices are inclusive of VAT. All Rights Reserved.</p>
            </div>
          </div>`))}}}},Ae=`/* ---------- Layout (4102:2651) ---------- */
main[data-exp-basket] > section {
  max-width: 1172px;
  padding-top: 30px;
  padding-right: 16px;
  padding-left: 16px;
}

main[data-exp-basket] section > h1 {
  margin-top: 0;
  color: var(--exp-text);
  font-size: 24px;
  font-weight: 700;
  line-height: 32px;
}

main[data-exp-basket] section > h1 > span {
  font-weight: 700;
}

main[data-exp-basket] section > div.mt-6 {
  gap: 32px;
  margin-top: 30px;
}

main[data-exp-basket] section > div.mt-6 > div:last-child {
  margin-top: 0;
}

/* Mobile (4102:3136): 24px under the header, 28px title line, 20px to the
   first card, 24px between the cards and the summary. */
@media (max-width: 767px) {
  main[data-exp-basket] > section {
    padding-top: 24px;
  }

  main[data-exp-basket] section > h1 {
    line-height: 28px;
  }

  main[data-exp-basket] section > div.mt-6 {
    gap: 24px;
    margin-top: 20px;
  }
}

@media (min-width: 768px) {
  main[data-exp-basket] section > div.mt-6 > div:first-child {
    flex: 1 1 auto;
    width: auto;
  }

  main[data-exp-basket] section > div.mt-6 > div:last-child {
    width: 445px;
    margin-top: 0;
  }
}

/* ---------- Product card, desktop (4102:2657) ---------- */
@media (min-width: 1024px) {
  /* \`:not([hidden])\` matches the specificity of Tailwind's space-y-* rules. */
  main[data-exp-basket] [data-testid='CartProductList'] > :not([hidden]) ~ :not([hidden]) {
    margin-top: 10px;
  }
}

main[data-exp-basket] [data-testid='CartProductList'] article {
  border-color: var(--exp-border);
  border-radius: 6px;
  background: var(--exp-surface);
}

main[data-exp-basket] [data-testid='CartProductList'] article > div.lg\\:grid {
  min-height: 0;
  grid-template-columns: 206px minmax(0, 1fr) auto;
  column-gap: 28px;
  padding: 0 24px 0 0;
}

/* Photo flush with the card edges. */
main[data-exp-basket] [data-testid='CartProductList'] article > div.lg\\:grid > a:first-child {
  align-self: stretch;
  width: 206px;
  height: auto;
  min-height: 136px;
  border-radius: 0;
}

main[data-exp-basket] [data-testid='CartProductList'] article > div.lg\\:grid > div:nth-child(2) {
  padding-top: 25px;
}

main[data-exp-basket] [data-testid='CartProductList'] article > div.lg\\:grid > div:nth-child(2) a,
main[data-exp-basket] [data-testid='CartProductList'] article > div.lg\\:grid > div:nth-child(2) a + p {
  font-size: 18px;
  font-weight: 700;
  line-height: 30px;
}

main[data-exp-basket] [data-testid='CartProductList'] article > div.lg\\:grid > div:nth-child(2) a {
  color: var(--exp-primary);
}

main[data-exp-basket] [data-testid='CartProductList'] article > div.lg\\:grid > div:nth-child(3) {
  margin-top: 27px;
  padding-bottom: 25px;
}

main[data-exp-basket] [data-testid='CartProductList'] article > div.lg\\:grid > button {
  margin-bottom: 25px;
}

/* ---------- Product card, mobile (4102:3136): image left, details right ---------- */
@media (max-width: 1023px) {
  main[data-exp-basket] [data-testid='CartProductList'] article {
    border: 0;
    border-radius: 0;
    background: transparent;
  }

  main[data-exp-basket] [data-testid='CartProductList'] article > div:first-child {
    display: grid;
    grid-template-columns: 98px minmax(0, 1fr);
    grid-template-rows: auto auto;
    column-gap: 14px;
    padding: 0;
  }

  main[data-exp-basket] [data-testid='CartProductList'] article > div:first-child > a:first-child {
    grid-row: 1 / span 2;
    width: 98px;
    height: 118px;
    border-radius: 4px;
  }

  main[data-exp-basket] [data-testid='CartProductList'] article > div:first-child > div {
    margin-top: 0;
  }

  main[data-exp-basket] [data-testid='CartProductList'] article > div:first-child > div:nth-child(2) a,
  main[data-exp-basket] [data-testid='CartProductList'] article > div:first-child > div:nth-child(2) a + p {
    color: var(--exp-text);
    font-size: 16px;
    font-weight: 700;
    line-height: 22px;
  }

  main[data-exp-basket] [data-testid='CartProductList'] article > div:first-child > div:nth-child(2) > p {
    margin-top: 4px;
    color: var(--exp-primary);
    font-size: 14px;
  }

  main[data-exp-basket] [data-testid='CartProductList'] article > div:first-child > div:nth-child(3) {
    align-self: end;
    margin-top: 12px;
  }
}

/* ---------- Order summary box (4102:2712) ---------- */
main[data-exp-basket] aside > div {
  display: flex;
  flex-direction: column;
}

main[data-exp-basket] [data-exp-summary='title'],
main[data-exp-basket] [data-exp-summary='coupon'],
main[data-exp-basket] [data-exp-summary='lines'],
main[data-exp-basket] [data-exp-summary='total'] {
  margin: 0;
  padding-right: 20px;
  padding-left: 20px;
  border: solid var(--exp-border-strong);
  border-width: 0 1px;
  background: #fff;
}

main[data-exp-basket] [data-exp-summary='title'] {
  padding-top: 20px;
  padding-bottom: 20px;
  border-top-width: 1px;
  border-radius: 6px 6px 0 0;
  box-shadow: inset 0 -1px 0 var(--exp-border);
  color: var(--exp-text);
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
}

/* Inset divider under the coupon row, like the design's lines. */
main[data-exp-basket] [data-exp-summary='coupon'] {
  padding-top: 30px;
  padding-bottom: 12px;
  background: linear-gradient(var(--exp-border), var(--exp-border)) no-repeat center bottom /
      calc(100% - 40px) 1px,
    #fff;
}

main[data-exp-basket] [data-exp-summary='coupon'] button {
  color: #6c757d;
  font-size: 14px;
  line-height: 25px;
  text-decoration: none;
}

main[data-exp-basket] [data-exp-summary='lines'] {
  padding-top: 20px;
  padding-bottom: 20px;
  font-size: 12px;
  line-height: 18px;
}

main[data-exp-basket] [data-exp-summary='lines'] > div {
  color: var(--exp-text);
}

main[data-exp-basket] [data-exp-summary='lines'] > :not([hidden]) ~ :not([hidden]) {
  margin-top: 14px;
}

main[data-exp-basket] [data-exp-summary='total'] {
  padding-top: 0;
  padding-bottom: 20px;
  border-bottom-width: 1px;
  border-radius: 0 0 6px 6px;
}

main[data-exp-basket] [data-exp-summary='total'] > div:first-child {
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
}

main[data-exp-basket] [data-exp-summary='total'] > div:first-child p {
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
}

/* CTA under the box on every width (the mobile sticky bar is hidden). */
main[data-exp-basket] [data-exp-summary='cta'] {
  display: block;
  margin-top: 16px;
}

main[data-exp-basket] [data-exp-summary='cta'] [data-testid='CheckoutLink'] {
  height: 50px;
  border-radius: 4px;
  background: var(--exp-cta-dark);
  font-size: 15px;
  font-weight: 600;
}

main[data-exp-basket] [data-exp-summary='cta'] [data-testid='CheckoutLink']::after {
  content: '→';
  margin-left: 2px;
}

.exp-secure {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin: 15px 0 0;
  color: var(--exp-muted);
  font-size: 12px;
  line-height: 15px;
}

.exp-secure svg {
  color: var(--exp-text);
}

@media (max-width: 1023px) {
  main[data-exp-basket] [data-exp-summary='cta'] [data-testid='CheckoutLink'] {
    height: 50px;
  }
}

/* Mobile summary (4102:3236): 15px sides, 14-15px between its parts. */
@media (max-width: 767px) {
  main[data-exp-basket] [data-exp-summary='title'],
  main[data-exp-basket] [data-exp-summary='coupon'],
  main[data-exp-basket] [data-exp-summary='lines'],
  main[data-exp-basket] [data-exp-summary='total'] {
    padding-right: 15px;
    padding-left: 15px;
  }

  main[data-exp-basket] [data-exp-summary='title'] {
    padding-top: 15px;
    padding-bottom: 14px;
    color: var(--exp-primary);
    font-size: 18px;
    line-height: 30px;
  }

  main[data-exp-basket] [data-exp-summary='coupon'] {
    padding-top: 15px;
    padding-bottom: 15px;
    background-size: calc(100% - 30px) 1px, auto;
  }

  main[data-exp-basket] [data-exp-summary='lines'] {
    padding-top: 14px;
    padding-bottom: 14px;
  }

  main[data-exp-basket] [data-exp-summary='total'] {
    padding-bottom: 15px;
  }

  main[data-exp-basket] [data-exp-summary='total'] > div:first-child {
    padding-top: 15px;
  }

  /* Small label, larger amount (4102:3266). */
  main[data-exp-basket] [data-exp-summary='total'] > div:first-child p:first-child {
    font-size: 13px;
    line-height: 19.5px;
  }

  main[data-exp-basket] [data-exp-summary='total'] > div:first-child p:last-child {
    font-size: 17px;
    line-height: 25.5px;
  }
}

/* "Sub-Total • 1 item" (4134:1164) */
.exp-items::before {
  content: '•';
  margin: 0 6px;
}

/* Pay Later message (4102:2748): 20px under the total, 14px on mobile
   (4102:3271); the box's bottom padding follows it. */
main[data-exp-basket] [data-exp-summary='total'] > .exp-pp-message {
  margin-top: 20px;
}

@media (max-width: 767px) {
  main[data-exp-basket] [data-exp-summary='total'] > .exp-pp-message {
    margin-top: 14px;
  }
}

/* Estimated delivery (4571:716): 20px under the total, 14px on mobile. */
main[data-exp-basket] .exp-estimate-row {
  margin-top: 20px;
}

@media (max-width: 767px) {
  main[data-exp-basket] .exp-estimate-row {
    margin-top: 14px;
  }
}

main[data-exp-basket] [data-exp-summary='lines'] > :has(> .exp-pickup-note) {
  flex-wrap: wrap;
  row-gap: 4px;
}
`,B=`exp-alt6-delivery-date`,V=`exp-alt6-pickup-slot`,je=/^(Selected date|Preferred Delivery Date):\s*/i,Me=/pick ?up|collect|warehouse/i,H=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],Ne=`Unfortunately, we do not ship to this location.`,U=`Free if you pick up from our warehouse`,W=e=>Me.test(e??``),G=e=>{let t=e.querySelector(`[role="radiogroup"] [role="radio"][aria-checked="true"]`)?.parentElement;return t?{el:t,pickup:W(t.querySelector(`span.font-semibold`)?.textContent)}:null},Pe=e=>{let t=E(e.querySelector(`[role="application"]`),[`isDateAvailable`,`onSelectDate`,`minDate`,`maxDate`],10),n=Fe(e);if(!t||!n)return null;let r=(n.textContent??``).replace(je,``),i=H.findIndex(e=>RegExp(`\\b${e}`).test(r))+1,a=`-${String(i).padStart(2,`0`)}-${(/\d{1,2}/.exec(r)?.[0]??``).padStart(2,`0`)}`,o=new Date(`${t.minDate}T00:00:00Z`),s=Date.parse(`${t.maxDate}T00:00:00Z`);for(let e=0;e<500&&o.getTime()<=s;e++,o.setUTCDate(o.getUTCDate()+1)){let e=o.toISOString().slice(0,10);if(e.endsWith(a)&&t.isDateAvailable(e))return e}return/^\d{4}-\d\d-\d\d$/.test(t.selectedDate??``)?t.selectedDate:null},Fe=e=>y(`div`,je,e),K=e=>{let t=new Date(`${e}T00:00:00Z`);return[[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`][t.getUTCDay()],`${t.getUTCDate()} ${H[t.getUTCMonth()]}`]},Ie=e=>{let t=JSON.stringify({iso:e,postcode:A(M()?.shippingAddress?.postalCode)});try{sessionStorage.getItem(B)!==t&&sessionStorage.setItem(B,t)}catch{}},Le=()=>{try{return sessionStorage.getItem(B)!==null}catch{return!1}},Re=e=>{if(w()===`shipping`){let e=T(),t=e&&G(e),n=t&&!t.pickup?Pe(t.el):null;return n?K(n).join(` `):null}if(!e)return null;try{let t=JSON.parse(sessionStorage.getItem(B)??`null`);if(t?.postcode===e)return K(t.iso).join(` `)}catch{}let t=M(),n=t?.metadata?.find(e=>e?.key===`deliver_by`)?.value;return A(t?.shippingAddress?.postalCode)===e&&/^\d{4}-\d\d-\d\d$/.test(n??``)?K(n).join(` `):null},ze=e=>{let[t,n=``]=(y(`div`,/^Collecting\b/,e)?.textContent??``).split(/\sbetween\s/),r=/\b(Sun|Mon|Tue|Wed|Thu|Fri|Sat)[a-z]*day\b/.exec(t)?.[1],i=H.find(e=>RegExp(`\\b${e}`).test(t)),a=/\d{1,2}/.exec(t)?.[0],o=n.trim().split(/\s+and\s+/);return r&&i&&a&&o.length===2?`${r} ${Number(a)} ${i}, ${o.join(`–`)}`:null},Be=()=>{try{if(w()!==`shipping`)return sessionStorage.getItem(V)}catch{return null}let e=T(),t=e&&G(e),n=t?.pickup?ze(t.el):null;try{n&&sessionStorage.getItem(V)!==n&&sessionStorage.setItem(V,n)}catch{}return n},Ve=(e,t)=>{let n=Re(e);return n?{label:`Delivery date`,text:n,chosen:!0}:{label:/day/i.test(t)?`Delivery time`:`Earliest delivery date`,text:t,chosen:!1}},He=`<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M11 6C11 8.76142 8.76142 11 6 11C3.23858 11 1 8.76142 1 6C1 3.23858 3.23858 1 6 1C8.76142 1 11 3.23858 11 6Z" stroke="#6B7280"/><path d="M6 5.5V8.5M6 3.4V4.1" stroke-linecap="round" stroke="#6B7280"/></svg>`,Ue=`Delivery cost depends on the number of worktops and your post code.`,q=(e,t)=>{let n=b(`
    <span class="exp-tip"><span>${e}</span><button type="button" class="exp-tip__icon" aria-label="${Ue}">${He}<span class="exp-tip__text" aria-hidden="true">${Ue}</span></button></span>`),r=n.querySelector(`button`),i=()=>we(`delivery_tooltip`,`Delivery price tooltip`,t),a=0;return r.addEventListener(`mouseenter`,()=>{matchMedia(`(hover: hover) and (pointer: fine)`).matches&&(a=window.setTimeout(i,300))}),r.addEventListener(`mouseleave`,()=>clearTimeout(a)),r.addEventListener(`click`,e=>{e.stopPropagation(),r.focus(),i()}),n},We=`AbmsZFuzxxtlCkaQGw6yhlZRGIGp4eCpaIyTQ6QFyrg0436ULZWNZS7EPMxyJO_i4mdq8Uz60FHqXu8q`,Ge=`expPayPalMessages`,Ke=`https://www.paypal.com/sdk/js?client-id=${We}&components=messages&currency=GBP`,qe=null,Je=()=>qe??=new Promise(e=>{let t=document.createElement(`script`);t.src=Ke,t.async=!0,t.setAttribute(`data-namespace`,Ge),t.onload=()=>e(window[Ge]??null),t.onerror=()=>e(null),document.head.appendChild(t)}),J=new WeakSet,Ye=new WeakSet,Xe=new WeakMap,Ze=3,Qe=(e,t,n,r)=>{let i=t.toFixed(2),a=e.querySelector(`.exp-pp-message__slot`);if(e.dataset.amount===i){let t=!!a&&!a.childElementCount&&Ye.has(e)&&!J.has(e),n=Xe.get(e)??0;if(!t||n>=Ze)return;Xe.set(e,n+1)}e.dataset.amount=i,$e(e,a,i,n,r)},$e=(e,t,n,r,i)=>{let a=t??e.appendChild(document.createElement(`div`));a.className=`exp-pp-message__slot`,tt(e,a,i),J.add(e),Je().then(t=>{if(!t||e.dataset.amount!==n)return J.delete(e);t.Messages({amount:n,currency:`GBP`,pageType:r,style:{layout:`text`,logo:{type:`inline`},text:{color:`black`,size:14}},onClick:()=>L(`paylater_message_click`,`Pay Later message`,i)}).render(a).catch(()=>{}).finally(()=>J.delete(e))})},et=new WeakSet,tt=(e,t,n)=>{et.has(t)||(et.add(t),new ResizeObserver(()=>{if(t.getBoundingClientRect().height<1)return h(e,`data-exp-rendered`);Ye.add(e),m(e,`data-exp-rendered`),z(e,`paylater_message_view`,`Pay Later message`,n)}).observe(t))},nt=`<div class="exp-pp-message"></div>`,rt=`exp-alt6-paylater`,it=30,at=2e3,Y=()=>{try{let e=sessionStorage.getItem(rt);return e===`1`||e!==`0`&&null}catch{return null}},ot=e=>{if(Y()!==e){try{sessionStorage.setItem(rt,e?`1`:`0`)}catch{return}f()}},st=!1,ct=()=>{if(st)return;let e=ut();e&&(st=!0,e.findEligibleMethods({currencyCode:`GBP`}).then(e=>ot(e.isEligible(`paylater`)===!0)).catch(()=>{}))},lt=e=>e!==null&&e>=it&&e<=at,X=e=>{let t=/£\s*([\d,]+(?:\.\d+)?)/.exec(e??``)?.[1];return t?parseFloat(t.replace(/,/g,``)):null},ut=()=>{let e=document.querySelector(`[data-testid="paypal-express"]`),t=e&&Object.keys(e).find(e=>e.startsWith(`__reactFiber$`)),n=t?e[t]:null;for(let e=0;n&&e<4;e++,n=n.return)for(let e=n.memoizedState;e&&typeof e==`object`&&`next`in e;e=e.next){let t=e.memoizedState;if(t?.status===`ready`&&typeof t.sdk?.findEligibleMethods==`function`)return t.sdk}return null},dt=`<svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true"><path d="M2 6V4a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 12 7.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 0 12.5v-5A1.5 1.5 0 0 1 1.5 6H2Zm1.5 0h5V4a2.5 2.5 0 0 0-5 0v2Z"/></svg>`,ft=class{constructor(){p(Ae),d(()=>this.mount())}mount(){if(C()!==`basket`)return;let e=document.querySelector(`main aside`),t=e?.firstElementChild;if(!e||!t)return;m(e.closest(`main`),`data-exp-basket`);for(let e of Array.from(t.children)){let t=this.role(e);m(e,`data-exp-summary`,t),t===`extra`?g(e):h(e,`data-exp-hide`)}let n=e.parentElement?.querySelector(`div.fixed [data-testid="CheckoutLink"]`);g(n?.closest(`div.fixed`));let r=t.querySelector(`[data-exp-summary="cta"]`);r&&!r.querySelector(`.exp-secure`)&&r.appendChild(b(`<p class="exp-secure">${dt}Secure checkout with 256-bit encryption</p>`));let i=t.querySelector(`[data-exp-summary="total"]`);this.delivery(t.querySelector(`[data-exp-summary="lines"]`),i),this.payLater(i);let a=document.querySelector(`main section h1`),o=a?.firstChild;o?.nodeType===Node.TEXT_NODE&&o.textContent?.trim()===`Basket`&&(o.textContent=`Your Basket `);let s=a?.querySelector(`span`)?.textContent?.match(/\d+\s+items?/)?.[0],c=y(`div`,/^Sub-Total/,t.querySelector(`[data-exp-summary="lines"]`)??t);s&&c&&_(c.querySelector(`.exp-items`)??c.appendChild(b(`<span class="exp-items"></span>`)),s)}delivery(e,t){let n=t=>Array.from(e?.children??[]).find(e=>t.test(e.textContent?.trim()??``)),r=n(/^(Delivery|Shipping)/);if(!t||!r)return;let i=j(),a=de(i),o=r.children[1],s=X(o?.textContent),c=t.querySelector(`.exp-estimate-row`);if(s!==null||a===null){c?.remove(),h(r,`data-exp-hide`),v(r.firstElementChild,`Delivery cost`);let e=r.querySelector(`.exp-pickup-note`);s===null||Le()?e?.remove():e||r.append(b(`<span class="exp-pickup-note">${U}</span>`))}else g(r),c||(c=b(`<div class="exp-estimate-row"><span class="exp-estimate-row__price"></span><span class="exp-pickup-note">${U}</span></div>`),c.prepend(q(`Estimated delivery cost`,`Basket`)),t.firstElementChild.after(c),z(c,`delivery_from_view`,`Estimated delivery`,`Basket`)),m(c,`data-exp-tip`,String(i.worktops>0)),_(c.querySelector(`.exp-estimate-row__price`),`from ${x(a)}`);let l=s===null?null:Se(s,i),u=t.querySelector(`:scope > div:first-child p:nth-of-type(2)`),d=X(u?.textContent),f=l===null||s===null||d===null?null:d-s+l;S(o,l===null?null:x(l)),S(u,f===null?null:x(f)),S(n(/^VAT\b/)?.children[1],f===null?null:x(f/6))}payLater(e){let t=X(e?.querySelector(`:scope > div:first-child p:last-child`)?.textContent);if(!e||t===null)return;let n=e.querySelector(`:scope > .exp-pp-message`)??e.appendChild(b(`<div class="exp-pp-message"></div>`));if(Y()===!1)return g(n);h(n,`data-exp-hide`),Qe(n,t,`cart`,`Basket`)}role(e){return e.tagName===`H2`?`title`:e.querySelector(`[data-testid="CheckoutLink"]`)?`cta`:y(`p`,`Order Total`,e)?`total`:y(`div`,/^Sub-Total/,e)?`lines`:e.querySelector(`input[name="promoCode"]`)||/coupon/i.test(e.textContent??``)?`coupon`:e.querySelector(`.trustpilot-widget`)||/^(Trustpilot|Secured Payments by|Need Help\?)/.test(e.textContent?.trim()??``)?`extra`:`other`}},pt=`html[data-exp-page='checkout'] main > div.bg-muted,
html[data-exp-page='checkout'] [data-exp-columns] > div:first-child > div.bg-light {
  background: #fff;
}

/* ---------- Page width (4102:3462): 1140px of content like the basket,
   form 663px + 32px + summary 445px. ---------- */
[data-exp-checkout-header] .page-container,
html[data-exp-page='checkout'] main.page-container:has(> [data-exp-columns]) {
  max-width: 1172px;
  padding-right: 16px;
  padding-left: 16px;
}

@media (min-width: 1024px) {
  /* The site pads the form panel; the design's form fills its column. */
  [data-exp-columns] > div:first-child > div.bg-light {
    padding-right: 0;
    padding-left: 0;
  }

  [data-exp-columns] > div:last-child {
    flex-basis: 445px;
    /* Lines up with the form's first block, under the step title. */
    margin-top: 56px;
  }
}

/* ---------- Step tabs ---------- */
[data-exp-steps] {
  border-bottom-color: var(--exp-border);
  background: #fff;
}

[data-exp-steps] > div {
  max-width: 632px;
  margin: 0 auto;
  padding-top: 0;
  padding-bottom: 0;
}

[data-exp-steps] > div > div {
  margin: 0 20px;
}

[data-exp-steps] [data-exp-tab] {
  position: relative;
  gap: 6px;
  /* 42px row right under the header (4102:3341). */
  padding: 0 18px 20px;
}

[data-exp-steps] [data-exp-tab] > span:first-child {
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 50%;
  background: #c4c9cc;
  color: #fff;
  font-size: 12px;
}

[data-exp-steps] [data-exp-tab] > span:last-child {
  color: var(--exp-text);
  font-size: 14px;
}

/* Current and completed steps get the green badge. */
html[data-exp-step] [data-exp-tab='1'] > span:first-child,
html[data-exp-step='shipping'] [data-exp-tab='2'] > span:first-child,
html[data-exp-step='payment'] [data-exp-tab] > span:first-child {
  background: var(--exp-cta);
}

html[data-exp-step='contact'] [data-exp-tab='1']::after,
html[data-exp-step='shipping'] [data-exp-tab='2']::after,
html[data-exp-step='payment'] [data-exp-tab='3']::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 2px;
  background: var(--exp-cta);
}

/* ---------- Headings ---------- */
/* Step titles: "Checkout" (h2), "Shipping" (legend), "Payment" (h1, no form). */
[data-exp-columns] h1.text-2xl,
[data-exp-columns] h2.text-2xl,
[data-exp-columns] legend.text-2xl {
  color: var(--exp-text);
  font-size: 24px;
  font-weight: 700;
  line-height: 32px;
}

/* Section titles ("Contact information", "Delivery address", …) */
[data-exp-columns] form section div.text-base.text-foreground {
  color: var(--exp-text);
  font-size: 16px;
  font-weight: 600;
}

/* "OR" dividers sit on a white page now. */
[data-exp-columns] span.bg-light {
  background: #fff;
}

/* ---------- Primary buttons (Continue / Review and Pay / Pay) ---------- */
/* Not the coupon "Apply": the summary cards hold their own small forms. */
[data-exp-columns] form button[type='submit']:not([data-exp-summary-card] button) {
  height: 50px;
  min-height: 0;
  border-radius: 4px;
  background: var(--exp-cta);
  font-size: 15px;
  font-weight: 600;
  /* The site's transition-all would animate the size change on injection. */
  transition-property: color, background-color, border-color, box-shadow, opacity;
}

[data-exp-actions] {
  display: flex !important;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

[data-exp-actions] > button[type='submit'] {
  display: inline-flex;
  width: 300px;
}

@media (max-width: 639px) {
  /* Mobile: full-width CTA with the return link centred under it (4102:3641). */
  [data-exp-actions] {
    flex-direction: column-reverse;
  }

  [data-exp-actions] > button[type='submit'] {
    width: 100%;
  }
}

@media (max-width: 767px) {
  [data-exp-steps] > div > div {
    margin: 0 4px;
  }

  /* 57px row (4102:3669). */
  [data-exp-steps] [data-exp-tab] {
    padding: 16px 6px 16px;
  }
}

/* ---------- Express checkout (4102:5785 desktop, 4102:6024 mobile) ----------
   The site stacks its own PayPal button, full width, above Stripe's Apple Pay /
   Google Pay row. The design puts PayPal under that row on mobile and all
   three in one row on desktop, 8px apart, and 14px between the rows on mobile.
   Stripe's buttons are 44px high, 4px inside its 52px frame; the frame's box
   lands on the buttons' edges, so these gaps are as seen. */
[data-exp-express]:has(> [data-testid='paypal-express']) {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

[data-exp-express] > div:has(.__PrivateStripeElement) {
  order: 0;
  margin-bottom: 14px;
}

[data-exp-express] > [data-testid='paypal-express'] {
  order: 1;
  margin-bottom: 6px; /* + the divider's 8px: 14px */
}

/* OR under the express buttons, both steps (4102:3487, 4102:5794 desktop;
   4102:3709, 4102:6044 mobile): a 25px row 16px under the buttons (14px on
   mobile), 24px above what follows. The gap above is 8px here plus the 8px
   (6px) under the buttons. No bottom margin: on Contact the next section
   brings its own 24px, and a grid doesn't collapse margins. Payment sets its
   own (payment/style.css). */
[data-exp-express] > div.relative {
  order: 2;
  margin-top: 8px;
  margin-bottom: 0;
}

[data-exp-express] > div.relative span.border-t {
  border-color: #dee2e6;
}

[data-exp-express] > div.relative > div.relative {
  line-height: 25px;
}

[data-exp-express] > div.relative > div.relative > span {
  padding: 0 19px;
  color: #adb5bd;
  font-size: 14px;
  font-weight: 500;
  line-height: 25px;
  text-transform: none;
}

@media (min-width: 1024px) {
  /* Three equal buttons: Stripe's two take 2/3 of the row less one gap. */
  [data-exp-express]:has(> [data-testid='paypal-express']) {
    grid-template-columns: calc((200% - 8px) / 3) minmax(0, 1fr);
    column-gap: 8px;
  }

  [data-exp-express] > div:has(.__PrivateStripeElement),
  [data-exp-express] > [data-testid='paypal-express'] {
    grid-row: 1;
    margin-bottom: 8px;
  }

  [data-exp-express] > div.relative {
    grid-column: 1 / -1;
  }

  /* No Apple Pay / Google Pay on this device: the site drops Stripe's block
     (its loading skeleton carries the same \`data-express\`), and PayPal takes
     the whole row as in the control. */
  [data-exp-express]:not(:has(> div[data-express]:not([data-testid]))) > [data-testid='paypal-express'] {
    grid-column: 1 / -1;
  }

  /* Stripe shows one button on this device (only Google Pay, say): it and
     PayPal split the row in half (express.ts). */
  [data-exp-express][data-exp-wallets='1']:has(> [data-testid='paypal-express']) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  /* Stripe's two buttons didn't fit side by side in 2/3 of the row and it
     wrapped them (express.ts): stack as on mobile, PayPal full width below. */
  [data-exp-express][data-exp-express-stacked]:has(> [data-testid='paypal-express']) {
    grid-template-columns: minmax(0, 1fr);
  }

  [data-exp-express][data-exp-express-stacked] > div:has(.__PrivateStripeElement),
  [data-exp-express][data-exp-express-stacked] > [data-testid='paypal-express'] {
    grid-row: auto;
  }

  [data-exp-express][data-exp-express-stacked] > div:has(.__PrivateStripeElement) {
    margin-bottom: 14px;
  }

  [data-exp-express][data-exp-express-stacked] > [data-testid='paypal-express'] {
    margin-bottom: 6px;
  }
}
`,mt=e=>{for(let t=e;t;t=t.parentElement){let e=Object.keys(t).find(e=>e.startsWith(`__reactFiber`));if(e){for(let n=t[e];n;n=n.return){let e=n.memoizedProps?.value;if(e?.elements&&e?.stripe)return e.elements}return null}}return null},ht=`iframe[title="Secure express checkout frame"]`,gt=matchMedia(`(min-width: 1024px)`),_t=60,vt=8,yt=null,Z=0,bt=new WeakSet,xt=new WeakSet,St=e=>{let t=e.querySelector(ht);t&&(wt(t),xt.has(t)||(xt.add(t),new ResizeObserver(Ct).observe(t)),Tt(e,t))},Ct=()=>{let e=document.querySelector(`[data-exp-express]`),t=e?.querySelector(ht);e&&t&&Tt(e,t)},wt=e=>{let t=mt(e)?.getElement(`expressCheckout`);!t||bt.has(t)||(bt.add(t),t.on(`availablepaymentmethodschange`,e=>{yt=Object.values(e?.paymentMethods??{}).filter(e=>e?.available).length,Ct()}))},Tt=(e,t)=>{let n=yt===1;n?m(e,`data-exp-wallets`,`1`):h(e,`data-exp-wallets`);let r=!1;if(gt.matches&&!n){let n=t.closest(`.StripeElement`)??t;t.getBoundingClientRect().height>_t&&!e.hasAttribute(`data-exp-express-stacked`)&&(Z=Math.max(Z,n.getBoundingClientRect().width)),r=(2*e.clientWidth-vt)/3<=Z+1}r?m(e,`data-exp-express-stacked`):h(e,`data-exp-express-stacked`)},Et=class{constructor(){p(pt),d(()=>this.mount())}mount(){if(C()!==`checkout`)return;let e=document.querySelector(`main > div > nav`);if(!e)return;m(e,`data-exp-steps`),e.querySelectorAll(`:scope > div > button`).forEach((e,t)=>{m(e,`data-exp-tab`,String(t+1))});let t=document.querySelector(`main main > div`);m(t,`data-exp-columns`);let n=t?.querySelector(`[data-testid="paypal-express"], iframe[title="Secure express checkout frame"]`)?.closest(`div.group`);n&&(m(n,`data-exp-express`),g(y(`p`,`Express checkout`,n)),St(n)),g(document.querySelector(`main main .trustpilot-widget`)?.closest(`div.mt-4`));let r=T();if(r)for(let e of Array.from(r.children))e.querySelector(`button[type="submit"]`)&&(e.classList.contains(`fixed`)?g(e):m(e,`data-exp-actions`))}},Dt=`/* ---------- Shared type scale (4102:2712) ---------- */
[data-exp-summary-card] {
  border-color: var(--exp-border-strong);
  border-radius: 6px;
  background: #fff;
}

[data-exp-summary-card] article > header {
  padding: 20px;
}

[data-exp-summary-card] article > header h2 {
  color: var(--exp-text);
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
}

[data-exp-summary-card] [data-testid='checkout-line'] p.font-semibold {
  color: var(--exp-text);
  font-size: 14px;
  font-weight: 700;
}

[data-exp-summary-card] [data-testid='checkout-line'] p.text-sm {
  color: var(--exp-muted);
  font-size: 12px;
}

/* Desktop card (4102:3576): items 30px under the title line, 80px photos,
   inset dividers, 12px around the coupon row, 32px between the totals rows. */
[data-exp-summary-card] [data-exp-summary-content] > section:first-child > ul {
  padding: 30px 20px 20px;
}

[data-exp-summary-card] [data-exp-summary-content] > section + section {
  border-top: 0;
  background: linear-gradient(var(--exp-border), var(--exp-border)) no-repeat center top /
    calc(100% - 40px) 1px;
}

[data-exp-summary-card='desktop'] [data-testid='checkout-line'] .size-16,
[data-exp-summary-card='desktop'] li .size-16 {
  width: 80px;
  height: 80px;
}

[data-exp-summary-card] [data-exp-summary-content] > section:has(> button) {
  padding: 12px 20px;
}

[data-exp-summary-card] [data-exp-summary-content] > section > button {
  line-height: 25px;
  text-decoration: none;
}

[data-exp-summary-card] dl {
  padding: 20px;
  font-size: 12px;
  line-height: 18px;
}

/* A flex column so VAT can move up under Sub-Total (the design's order);
   \`:not([hidden])\` matches the specificity of Tailwind's space-y-* rules. */
[data-exp-summary-card] dl:has(> [data-exp-summary-vat]) {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

[data-exp-summary-card] dl > :not([hidden]) ~ :not([hidden]) {
  margin-top: 14px;
}

[data-exp-summary-card] dl:has(> [data-exp-summary-vat]) > :not([hidden]) ~ :not([hidden]) {
  margin-top: 0;
}

[data-exp-summary-card] dl > :first-child {
  order: -2;
}

[data-exp-summary-card] dl > [data-exp-summary-vat] {
  order: -1;
}

[data-exp-summary-card] dl + div {
  margin: 0 20px;
  padding: 15px 0 20px;
  border-top-color: #e5e7eb;
}

[data-exp-summary-card] dl + div > span,
[data-exp-summary-card] [data-testid='checkout-total'] {
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
}

/* ---------- Mobile: the site's accordion as the design's card (4102:3641) ----------
   The site's full-bleed sticky bar under the header becomes the design's
   bordered card at the top of the form, scrolling with the page. Row: title
   left, total and chevron right; the total hides while open, the list below
   repeats it. 24px from the step tabs and from the title below. V2
   (4571:2181): 16px type and, once the price is known, a second line with it. */
[data-exp-summary-card='mobile'] {
  position: static;
  margin: 24px 0;
  overflow: hidden;
  border: 1px solid var(--exp-border);
  border-radius: 6px;
  background: var(--exp-surface);
}

[data-exp-summary-item] > h2 > button {
  flex-wrap: wrap;
  gap: 0 12px;
  padding: 11px 14px;
}

[data-exp-summary-item] > h2 > button > span:first-child {
  color: var(--exp-primary);
  font-size: 16px;
  font-weight: 700;
  line-height: 23px;
}

/* The site puts the total last (\`order-last\`); the design puts the chevron
   after it. */
[data-exp-summary-item] > h2 > button > span.ml-auto {
  order: 1;
  color: var(--exp-text);
  font-size: 16px;
  font-weight: 700;
  line-height: 23px;
}

/* Lucide's chevron draws 12×6 in its 24px box: the design's 12px glyph. */
[data-exp-summary-item] > h2 > button > svg {
  order: 2;
  width: 24px;
  height: 24px;
  margin: 0 -6px;
  color: var(--exp-text);
  stroke-width: 1.5;
}

[data-exp-summary-item][data-expanded] > h2 > button > span.ml-auto {
  visibility: hidden;
}

[data-exp-summary-card='mobile'] [data-exp-summary-content] {
  background: #fff;
}

/* ---------- Pay Later message (4130:1064), desktop card ----------
   The total row keeps its 20px bottom padding: 20px above the box. */
[data-exp-summary-card] .exp-pp-message {
  margin: 0 20px 20px;
}

/* ---------- Delivery (4571:1468 before the postcode, 4571:3401 after) ---------- */
[data-exp-summary-card] .exp-summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 12px;
  color: var(--exp-text);
}

[data-exp-summary-card] .exp-summary-row > .exp-pickup-note {
  color: var(--exp-muted);
  font-weight: 400;
}

[data-exp-summary-card] .exp-estimate-row {
  margin: 0 20px 20px;
}

[data-exp-summary-item] > h2 > button > .exp-summary-includes {
  order: 3;
  flex: 0 0 100%;
  color: var(--exp-muted);
  font-size: 12px;
  font-weight: 400;
  line-height: 17px;
  text-align: left;
}

[data-exp-summary-item] .exp-summary-includes > span {
  display: block;
}

/* The open list has the same rows. */
[data-exp-summary-item][data-expanded] > h2 > button > .exp-summary-includes {
  display: none;
}

/* ---------- Date under the desktop card (4584:8422) ---------- */
.exp-summary-date {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  margin-top: 16px;
  padding: 12px 20px;
  border-radius: 4px;
  background: var(--exp-surface);
  color: var(--exp-muted);
  font-size: 13px;
  line-height: 14px;
}

.exp-summary-date > svg {
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  opacity: 0.6;
}

.exp-summary-date > span:last-child {
  margin-left: auto;
  text-align: right;
}
`,Ot=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="team-leader (1) 2">
<path id="Vector" d="M15.6186 18.5996C15.6186 19.5587 16.3961 20.3362 17.3553 20.3362C18.3144 20.3362 19.0919 19.5587 19.0919 18.5996C19.0919 17.6404 18.3144 16.863 17.3553 16.863C16.3961 16.863 15.6186 17.6404 15.6186 18.5996ZM15.6186 18.5996L15.6184 5.44012C15.6184 4.48103 14.8409 3.70349 13.8817 3.70349H12.1451M15.6186 18.5996L8.9319 18.5995M5.24237 18.5995H3.80843C2.84929 18.5995 2.0718 17.822 2.0718 16.8629V13.2594M1.20312 3.70803H10.4073M1.20312 7.1813H8.67065M1.20312 10.6546H6.93401M15.6184 8.04947H18.2299C18.7747 8.04947 19.2879 8.30511 19.6161 8.73992L22.0425 11.955C22.3837 12.407 22.5682 12.9579 22.5682 13.5243V18.5995H19.4333M22.3915 13.0424H15.6186M8.79972 18.5996C8.79972 19.5587 8.02223 20.3362 7.06308 20.3362C6.10394 20.3362 5.32645 19.5587 5.32645 18.5996C5.32645 17.6404 6.10394 16.863 7.06308 16.863C8.02223 16.863 8.79972 17.6404 8.79972 18.5996Z" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>
</g>
</svg>
`,kt=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="23.5938" height="23.5938" viewBox="0 0 23.5938 23.5938" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Group">
<path id="Vector" d="M23.0938 23.0938H0.5V6.21875L11.7969 0.5L23.0938 6.21875V23.0938Z" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>
<path id="Vector_2" d="M10.8594 4.8125H12.7344" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>
<path id="Vector_3" d="M4.79688 17.0938H11.7969V23.0938H4.79688V17.0938Z" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>
<path id="Vector_4" d="M11.7969 17.0938H18.7969V23.0938H11.7969V17.0938Z" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>
<path id="Vector_5" d="M8.79688 10.0938H14.7969V17.0938H8.79688V10.0938Z" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>
<path id="Vector_6" d="M15.2969 17.0938V18.0938" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>
<path id="Vector_7" d="M8.29688 17.0938V18.0938" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>
<path id="Vector_8" d="M11.7969 10.0938V12.0938" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>
</g>
</svg>
`,At=class{constructor(){this.tracked=new WeakSet,p(Dt),d(()=>this.mount()),matchMedia(`(min-width: 1024px)`).addEventListener(`change`,f)}mount(){C()===`checkout`&&(this.mountDesktop(),this.mountMobile())}nativeRow(e){return Array.from(e.querySelectorAll(`dl > div:not(.exp-summary-row)`)).find(e=>/shipping|delivery|pick ?up|collect|warehouse/i.test(e.querySelector(`dt`)?.textContent??``))}delivery(e){let t=e.querySelector(`dt`)?.textContent,n=X(e.querySelector(`dd`)?.textContent),r=A(M()?.shippingAddress?.postalCode);if(w()!==`contact`)return n===null?{kind:`native`}:W(t)?{kind:`pickup`,price:n,date:Be()??``,label:`Pickup date and time`}:{kind:`price`,price:n,date:Re(r)??``,label:`Delivery date`,note:!1};let i=le(),a=i===void 0?r:i,o=j(),s=a?be(a,o):void 0;if(s&&a){let{label:e,text:t,chosen:n}=Ve(a,s.date);return{kind:`price`,price:s.price,date:t,label:e,note:!n}}if(s===null)return{kind:`none`};if(a&&a===r&&n!==null)return{kind:`native`};let c=de(o);return c===null?{kind:`native`}:{kind:`from`,price:c}}mountDelivery(e,t){let n=e.querySelector(`dl`),r=e.querySelector(`dl + div`),i=e.querySelector(`[data-testid="checkout-total"]`),a=X(i?.textContent),o=this.nativeRow(e);if(!n||!r||!o||a===null)return a;let s=this.delivery(o);m(e,`data-exp-tip`,String(j().worktops>0));let c=X(o.querySelector(`dd`)?.textContent)??0,l=s.kind===`price`?a-c+s.price:s.kind===`from`||s.kind===`none`?a-c:a,u=Math.round(l*100)===Math.round(a*100)?null:x(l);S(i,u);let d=e.querySelector(`[data-exp-summary-vat] dd`),f=Math.abs((X(d?.textContent)??0)-a/6)<.02;S(d,u&&f?x(l/6):null),s.kind===`native`?h(o,`data-exp-hide`):g(o);let p=s.kind===`price`||s.kind===`pickup`;this.row(n,`price`,p?s.kind===`pickup`?`Warehouse pickup`:`Delivery cost`:null,p?x(s.price):``,s.kind===`price`&&s.note),t&&this.row(n,`date`,p&&s.date?s.label:null,p?s.date:``);let v=e.querySelector(`.exp-estimate-row`);if(s.kind===`from`?(v||(v=b(`<div class="exp-estimate-row"><span class="exp-estimate-row__price"></span><span class="exp-pickup-note">${U}</span></div>`),v.prepend(q(`Estimated delivery cost`,`Order Summary`))),v.previousElementSibling!==r&&r.after(v),_(v.querySelector(`.exp-estimate-row__price`),`from ${x(s.price)}`),v.getClientRects().length&&z(v,`delivery_from_view`,`Estimated delivery`,`Order Summary`)):v?.remove(),t){S(t.querySelector(`span.ml-auto:not([data-exp-instead])`),u);let e=t.querySelector(`.exp-summary-includes`);p?(e??=t.appendChild(b(`<span class="exp-summary-includes"><span></span><span></span></span>`)),_(e.firstElementChild,s.kind===`pickup`?`Warehouse pickup ${x(s.price)}${s.date?`, ${s.date}`:``}`:`Includes ${x(s.price)} delivery${s.date?`, ${s.date}`:``}`),_(e.lastElementChild,s.kind===`price`&&s.note?U:``),s.kind===`price`&&e.getClientRects().length&&z(e,`delivery_price_view`,`Delivery price`,`Order Summary`)):e?.remove()}return l}row(e,t,n,r,i=!1){let a=e.querySelector(`.exp-summary-row[data-key="${t}"]`);if(a&&a.getAttribute(`data-label`)!==n&&(a.remove(),a=null),n===null)return;if(!a){a=b(`<div class="exp-summary-row" data-key="${t}" data-label="${n}"><dt></dt><dd></dd></div>`);let r=a.querySelector(`dt`);n===`Delivery cost`?r.append(q(n,`Order Summary`)):r.textContent=n;let i=e.querySelector(`.exp-summary-row[data-key="price"]`);t===`price`&&e.querySelector(`.exp-summary-row`)?.before(a),a.isConnected||(i??e.lastElementChild)?.after(a)}_(a.querySelector(`dd`),r);let o=a.querySelector(`.exp-pickup-note`);i?o||a.append(b(`<dd class="exp-pickup-note">${U}</dd>`)):o?.remove(),n===`Delivery cost`&&a.getClientRects().length&&z(a,`delivery_price_view`,`Delivery price`,`Order Summary`)}mountDesktop(){let e=document.querySelector(`article > header + div:has([data-testid="checkout-total"])`),t=e?.closest(`article`)?.parentElement;!e||!t||(m(t,`data-exp-summary-card`,`desktop`),m(e,`data-exp-summary-content`),this.markVat(e),this.mountPayLater(e,this.mountDelivery(e)),this.dateLine(e,t))}dateLine(e,t){let n=this.nativeRow(e),r=n&&this.delivery(n),i=t.parentElement?.querySelector(`:scope > .exp-summary-date`);if(!r||r.kind!==`price`&&r.kind!==`pickup`||!r.date){i?.remove();return}i?.getAttribute(`data-kind`)!==r.kind&&(i?.remove(),i=b(`<div class="exp-summary-date" data-kind="${r.kind}">${r.kind===`pickup`?kt:Ot}<span></span><span></span></div>`)),t.nextElementSibling!==i&&t.after(i);let[a,o]=i.querySelectorAll(`:scope > span`);_(a,r.label===`Earliest delivery date`?`Delivery date`:r.label),_(o,r.date)}mountMobile(){let e=[...document.querySelectorAll(`h2 > button[aria-controls]`)].find(e=>e.firstElementChild?.textContent?.trim()===`Order Summary`),t=e?.parentElement?.parentElement,n=t?.closest(`div.sticky`),r=t?.querySelector(`:scope > [role="group"] div:has(> section)`);!e||!t||!n||!r||(m(n,`data-exp-summary-card`,`mobile`),m(t,`data-exp-summary-item`),m(r,`data-exp-summary-content`),this.markVat(r),this.mountDelivery(r,e),!this.tracked.has(e)&&(this.tracked.add(e),e.addEventListener(`click`,()=>setTimeout(()=>{L(`summary`,e.getAttribute(`aria-expanded`)===`true`?`Opened`:`Closed`,`Order Summary`)}))))}markVat(e){e.querySelectorAll(`dl > div`).forEach(e=>{/^VAT\b/.test(e.querySelector(`dt`)?.textContent?.trim()??``)&&m(e,`data-exp-summary-vat`)})}mountPayLater(e,t){let n=e.querySelector(`.exp-estimate-row`)??e.querySelector(`dl + div`),r=e.querySelector(`.exp-pp-message`);if(!(!n||t===null)){if(r??=b(nt),r.previousElementSibling!==n&&n.after(r),Y()===!1)return g(r);h(r,`data-exp-hide`),e.getClientRects().length&&Qe(r,t,`checkout`,`Order Summary`)}}},jt=`@media (min-width: 768px) {
  [data-exp-delivery] [data-exp-desktop-hide] {
    display: none;
  }
}

/* Field labels (4102:3494): a 24px line and 9px down to the input. */
[data-exp-delivery] div.space-y-1\\.5 > label {
  display: block;
  line-height: 24px;
}

[data-exp-delivery] div.space-y-1\\.5 > label + :not([hidden]) {
  margin-top: 9px;
}

/* Section title → first field: 16px on desktop, 10px on mobile (4102:3715). */
[data-exp-delivery] div.text-base.text-foreground + :not([hidden]) {
  margin-top: 16px;
}

@media (max-width: 767px) {
  [data-exp-delivery] div.text-base.text-foreground + :not([hidden]) {
    margin-top: 10px;
  }
}

/* Inputs are 50px in the design (4102:3496), as is "Find my address". */
[data-exp-delivery] input:not([type='checkbox']):not([type='radio']):not(.sr-only),
[data-exp-delivery] select,
[data-exp-delivery] [data-exp-lookup] div.flex-col:has(> button) > button {
  height: 50px;
}

/* ---------- "Your Name" (4102:3502): label, then first/last side by side ---------- */
/* \`:not([hidden])\` matches the specificity of the section's space-y-* rule. */
[data-exp-delivery] .exp-your-name:not([hidden]) {
  margin-top: 20px;
}

.exp-your-name__label {
  display: block;
  color: var(--exp-text);
  font-size: 14px;
  font-weight: 500;
  line-height: 24px;
}

.exp-your-name__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 9px;
}

.exp-your-name__error {
  margin: 6px 0 0;
}

@media (max-width: 767px) {
  .exp-your-name__row {
    gap: 12px;
  }
}

/* Postcode + "Find my address" stay side by side on mobile too (4102:3641). */

[data-exp-delivery] [data-exp-lookup] div.flex-col:has(> button) {
  flex-direction: row;
  gap: 10px;
}

[data-exp-delivery] [data-exp-lookup] div.flex-col:has(> button) > button {
  flex: 0 0 auto;
  padding: 0 14px;
}

@media (max-width: 639px) {
  /* Mobile (4102:4296): tighter row and a text-only button. */
  [data-exp-delivery] [data-exp-lookup] div.flex-col:has(> button) {
    gap: 6px;
  }

  [data-exp-delivery] [data-exp-lookup] div.flex-col:has(> button) > button svg {
    display: none;
  }
}

/* ---------- Address box (4102:3984 desktop / 4102:4296 mobile) ----------
   One grey box drawn across the lookup, our panel and the manual grids:
   14px padding, 14px between its parts, 24px label lines. */
[data-exp-delivery] [data-exp-lookup] {
  padding: 14px 14px 0;
  border: 1px solid var(--exp-border-strong);
  border-bottom: 0;
  border-radius: 4px 4px 0 0;
  background: var(--exp-surface);
}

/* \`:not([hidden])\` matches the specificity of Tailwind's space-y-* rules. */
[data-exp-delivery] [data-exp-lookup] > :not([hidden]) ~ :not([hidden]) {
  margin-top: 10px;
}

[data-exp-delivery] [data-exp-lookup] label,
[data-exp-delivery] [data-exp-manual] label {
  display: block;
  line-height: 24px;
}

[data-exp-delivery] [data-exp-lookup] label + :not([hidden]) {
  margin-top: 10px;
}

/* Lookup results dropdown under the postcode input (4102:3987). */
.exp-suggest {
  position: absolute;
  z-index: 20;
  top: calc(100% + 6px);
  right: 0;
  left: 0;
  display: none;
  flex-direction: column;
  max-height: 280px;
  overflow-y: auto;
  padding: 9px 0;
  border-radius: 4px;
  background: #fff;
  box-shadow: 0 7px 14px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.04);
}

.exp-suggest[data-exp-open='true'] {
  display: flex;
}

.exp-suggest__item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 9px 12px;
  border: 0;
  background: none;
  color: #374151;
  font-size: 14px;
  line-height: 20px;
  text-align: left;
  cursor: pointer;
}

.exp-suggest__item:hover,
.exp-suggest__item:focus-visible {
  background: var(--exp-surface);
  outline: none;
}

.exp-suggest__item svg {
  flex: 0 0 auto;
}

.exp-suggest__item span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.exp-address {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  margin-top: 0 !important;
  padding: 14px;
  border: 1px solid var(--exp-border-strong);
  border-top: 0;
  border-radius: 0 0 4px 4px;
  background: var(--exp-surface);
}

.exp-address[data-exp-open='true'] {
  border-radius: 0;
  border-bottom: 0;
}

.exp-address__card {
  display: none;
  align-items: flex-start;
  gap: 10px;
  align-self: stretch;
  padding: 12px;
  border: 1px solid #cfe3d8;
  border-radius: 4px;
  background: var(--exp-success-bg);
}

.exp-address[data-exp-filled='true'] .exp-address__card,
.exp-address[data-exp-quoted='true'] .exp-address__card {
  display: flex;
}

/* Only the postcode is known: nothing to edit, no word about other dates yet. */
.exp-address[data-exp-quoted='true'] .exp-address__edit,
.exp-address[data-exp-quoted='true'] .exp-delivery-line > p:nth-child(3) {
  display: none;
}

.exp-address__text {
  flex: 1 1 auto;
  min-width: 0;
}

.exp-address__text p {
  margin: 0;
}

.exp-address__line1 {
  color: var(--exp-text);
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
}

.exp-address__line2 {
  color: var(--exp-muted);
  font-size: 12px;
  line-height: 18px;
}

html[data-exp-page] .exp-address__edit {
  font-size: 12px;
  font-weight: 700;
}

.exp-address__or {
  display: flex;
  align-items: center;
  gap: 19px;
  align-self: stretch;
  color: #adb5bd;
  font-size: 14px;
  font-weight: 500;
  line-height: 24px;
}

/* Beats .exp-link's \`font: inherit\`. */
html[data-exp-page] .exp-address__manual {
  font-size: 14px;
  font-weight: 500;
  line-height: 24px;
}

.exp-address__or::before,
.exp-address__or::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--exp-border);
}

/* Manual fields: hidden until opened, then drawn as the bottom of the grey box. */
[data-exp-delivery] [data-exp-manual='closed'] {
  display: none;
}

/* Fields: 17px between rows and columns, 9px from label to input. Each grid
   holds one or two rows, so the gap between grids is the grid's bottom padding;
   the last one closes the box. */
[data-exp-delivery] [data-exp-manual='open'] {
  gap: 17px;
  margin-top: 0 !important;
  padding: 0 14px 17px;
  border: 1px solid var(--exp-border-strong);
  border-top: 0;
  border-bottom: 0;
  background: var(--exp-surface);
}

[data-exp-delivery] [data-exp-manual='open'][data-exp-manual-last] {
  padding-bottom: 14px;
  border-bottom: 1px solid var(--exp-border-strong);
  border-radius: 0 0 4px 4px;
}

[data-exp-delivery] [data-exp-manual] label + :not([hidden]) {
  margin-top: 9px;
}

/* Postcode + phone row: one column, the postcode cell closes the grey box and
   the phone sits 20px under it (4102:3751). */
[data-exp-delivery] [data-exp-phone-row] {
  grid-template-columns: 1fr;
  gap: 0;
  margin-top: 0 !important;
}

[data-exp-delivery] [data-exp-phone-row] > :not([data-exp-manual]) {
  margin-top: 20px;
}

/* Valid manual postcode: green tick inside the input (4102:4060). */
.exp-postcode-ok {
  position: absolute;
  top: 50%;
  right: 12px;
  display: none;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 9999px;
  background: #1f7a4d;
  transform: translateY(-50%);
  pointer-events: none;
}

[data-exp-postcode='true'] > .exp-postcode-ok {
  display: flex;
}

[data-exp-postcode='true'] > input {
  padding-right: 44px;
}

/* ---------- Delivery price and date (4575:1946 card, 4575:2348 manual) ---------- */
[data-exp-delivery] .exp-delivery-line {
  margin: 4px 0 0;
  color: #156b4a;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.35;
}

[data-exp-delivery] .exp-delivery-line > p {
  margin: 0;
}

/* "You can choose a different date …" */
[data-exp-delivery] .exp-delivery-line > p:nth-child(3) {
  color: var(--exp-muted);
}

[data-exp-delivery] .exp-delivery-line[data-exp-off='true'] {
  color: #d93838; /* the site's error colour */
}

/* No delivery there: no green card with a tick. */
.exp-address__card:has(.exp-delivery-line[data-exp-off='true']) {
  border-color: var(--exp-border-strong);
  background: #fff;
}

.exp-address__card:has(.exp-delivery-line[data-exp-off='true']) > svg {
  display: none;
}

[data-exp-delivery] .exp-delivery-line--manual:not([hidden]) {
  margin-top: 17px;
  padding-top: 14px;
  border-top: 1px solid var(--exp-border);
}

[data-exp-delivery] .exp-delivery-line[hidden] {
  display: none;
}

/* ---------- Billing: a question like the two above it, then the site's form ---------- */
[data-exp-delivery] .exp-billing:not([hidden]) {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 18px;
  color: var(--exp-text);
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.exp-billing p {
  margin: 0;
}

.exp-billing label {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.exp-billing__input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.exp-billing__box {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 20px;
  height: 20px;
  border: 2px solid var(--exp-border);
  border-radius: 4px;
  background: #fff;
}

.exp-billing__input:checked + .exp-billing__box {
  border-color: var(--exp-cta);
  background: var(--exp-cta);
}

.exp-billing__input:focus-visible + .exp-billing__box {
  outline: 2px solid var(--exp-cta);
  outline-offset: 2px;
}

/* The radios between the title and the fields are hidden. */
[data-exp-delivery] [data-checkout-section='billing'] > div.text-base ~ .space-y-4:not([hidden]) {
  margin-top: 16px;
}

@media (max-width: 767px) {
  [data-exp-delivery] [data-checkout-section='billing'] > div.text-base ~ .space-y-4:not([hidden]) {
    margin-top: 10px;
  }
}

/* Name: one label, two fields side by side, as in "Your Name". */
[data-exp-delivery] [data-exp-billing-name] {
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

[data-exp-delivery] [data-exp-billing-name] > :last-child > label {
  visibility: hidden;
}

[data-exp-delivery] [data-exp-billing-company] {
  padding-bottom: 0;
  border-bottom: 0;
}

/* The site's folding button, always open here, reads as a plain label. */
[data-exp-billing-company] > button {
  pointer-events: none;
}

[data-exp-billing-company] > button > span {
  color: inherit;
  font-weight: inherit;
  text-transform: lowercase;
}

[data-exp-billing-company] > button > svg {
  display: none;
}

/* ---------- Company (4571:1990) ---------- */
[data-exp-delivery] section > .exp-company:not([hidden]) {
  margin-top: 12px;
}

[data-exp-delivery] section > .exp-company + [data-exp-yes-only] {
  margin-top: 12px;
}

.exp-company__label {
  display: block;
  margin-bottom: 8px;
  color: var(--exp-text);
  font-size: 14px;
  font-weight: 500;
  line-height: 24px;
}

/* ---------- Business customer / fitters (4271:2271): question left, "Yes" right ---------- */
[data-exp-yes-only] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

/* 18px between the two questions instead of the section's 24px. */
[data-exp-delivery] section > [data-exp-yes-only] + [data-exp-yes-only] {
  margin-top: 18px;
}

/* ---------- Actions ---------- */
[data-exp-delivery] [data-exp-actions] > button[type='submit']::after {
  content: '→';
  margin-left: 6px;
}
`,Mt=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="10.5012" height="12" viewBox="0 0 10.5012 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Img">
<path id="Vector" d="M10.2814 2.46973C10.5744 2.7627 10.5744 3.23848 10.2814 3.53145L4.28145 9.53145C3.98848 9.82441 3.5127 9.82441 3.21973 9.53145L0.219727 6.53145C-0.0732422 6.23848 -0.0732422 5.7627 0.219727 5.46973C0.512695 5.17676 0.988477 5.17676 1.28145 5.46973L3.75176 7.9377L9.22207 2.46973C9.51504 2.17676 9.99082 2.17676 10.2838 2.46973H10.2814Z" fill="white"/>
</g>
</svg>
`,Nt=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="10.5" height="14" viewBox="0 0 10.5 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Img">
<path id="Vector" d="M5.89805 13.65C7.30078 11.8945 10.5 7.63984 10.5 5.25C10.5 2.35156 8.14844 0 5.25 0C2.35156 0 0 2.35156 0 5.25C0 7.63984 3.19922 11.8945 4.60195 13.65C4.93828 14.0684 5.56172 14.0684 5.89805 13.65ZM5.25 3.5C5.71413 3.5 6.15925 3.68437 6.48744 4.01256C6.81563 4.34075 7 4.78587 7 5.25C7 5.71413 6.81563 6.15925 6.48744 6.48744C6.15925 6.81563 5.71413 7 5.25 7C4.78587 7 4.34075 6.81563 4.01256 6.48744C3.68437 6.15925 3.5 5.71413 3.5 5.25C3.5 4.78587 3.68437 4.34075 4.01256 4.01256C4.34075 3.68437 4.78587 3.5 5.25 3.5Z" fill="#1F6B4A"/>
</g>
</svg>
`,Pt=`<svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="11" fill="#1f8964"/><path d="m6.5 11.2 3 3 6-6.4" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,Ft=class{constructor(e,t){this.loc=t,this.manualOpen=!1,this.findBound=new WeakSet,this.suggestOpen=!1,this.suggestKey=``,this.suggestBound=new WeakSet,this.lookup=null;let n=t=>`#${e}${t}`;this.ids={street:n(`streetAddress1`),street2:n(`streetAddress2`),city:n(`city`),postcode:n(`postalCode`),phone:n(`phone`),country:n(`country`),required:[n(`streetAddress1`),n(`city`),n(`postalCode`)]},document.addEventListener(`click`,e=>{let t=e.target,n=!!this.lookup?.contains(t);n&&/Find/.test(t.closest?.(`button`)?.textContent??``)?this.suggestOpen=!0:!n&&!t.closest?.(`.exp-address`)&&this.suggestOpen&&(this.suggestOpen=!1,f())})}texts(e){let t=y(`button`,/^Find (my )?address$/,e);v(t,`Find my address`),t&&!this.findBound.has(t)&&(this.findBound.add(t),t.addEventListener(`click`,()=>L(`find_address`,`Find my address`,this.loc))),v(y(`label, p, span`,/^Type your post ?code to find address$/i,e),`Find your address with post code`)}mount(e,t){let{street:n,city:r,postcode:i,phone:a,country:o,required:s}=this.ids,c=e.querySelector(n),l=e.querySelector(`select[name="lookupAddress"]`)?.closest(`div.space-y-3`);if(!c||!l)return;m(l,`data-exp-lookup`),this.lookup=l,this.texts(l);let u=l.querySelector(`select[name="lookupAddress"]`);g(u?.closest(`div.space-y-1\\.5`)),u&&this.suggestions(l,u);for(let e of Array.from(l.children)){let t=e.textContent?.trim()??``;/^Address applied/.test(t)||/^Selected address/.test(t)||/isn't listed/.test(t)?g(e):e.classList.contains(`min-h-[1.25rem]`)&&(!e.querySelector(`p:not(.sr-only)`)||/addresse?s? found/.test(t)?g(e):h(e,`data-exp-hide`))}let d=new Set;for(let t of s){let n=e.querySelector(t),r=n?.closest(`div.grid`);if(!(!n||!r))if(r.querySelector(a)){m(r,`data-exp-phone-row`);let e=Array.from(r.children).find(e=>e.contains(n));e&&d.add(e)}else d.add(r)}let p=d.values().next().value?.previousElementSibling;p&&/^OR$/i.test(p.textContent?.trim()??``)&&g(p),[...d].some(e=>e.querySelector(`[aria-invalid="true"]`))&&(this.manualOpen=!0);let v=s.every(t=>e.querySelector(t)?.value.trim()),y=[...d].pop();for(let e of d)m(e,`data-exp-manual`,this.manualOpen?`open`:`closed`),e===y?m(e,`data-exp-manual-last`):h(e,`data-exp-manual-last`);let x=e.querySelector(`.exp-address`);if(x||(x=b(`
        <div class="exp-address">
          <div class="exp-address__card">
            ${Pt}
            <div class="exp-address__text"><p class="exp-address__line1"></p><p class="exp-address__line2"></p><div class="exp-delivery-line" hidden></div></div>
            <button type="button" class="exp-link exp-address__edit">Edit</button>
          </div>
          <div class="exp-address__or"><span>OR</span></div>
          <button type="button" class="exp-link exp-address__manual">Enter address manually</button>
        </div>`),x.querySelector(`.exp-address__edit`).addEventListener(`click`,()=>{L(`address_edit`,`Edit`,this.loc),this.editAddress(e)}),x.querySelector(`.exp-address__manual`).addEventListener(`click`,()=>{this.manualOpen=!this.manualOpen,this.suggestOpen=!1,L(`address_manual`,this.manualOpen?`Opened`:`Closed`,this.loc),f()}),l.after(x),t.addEventListener(`click`,t=>{t.target.closest(`button[type="submit"]`)&&(!x?.isConnected||e.hasAttribute(`data-exp-hide`)||s.some(t=>!e.querySelector(t)?.value.trim())&&this.openManual())},!0)),l.nextElementSibling!==x&&l.after(x),m(x,`data-exp-filled`,String(v&&!this.manualOpen)),m(x,`data-exp-open`,String(this.manualOpen)),v){let t=t=>e.querySelector(t)?.value.trim(),a=e.querySelector(o)?.selectedOptions[0]?.textContent?.trim();_(x.querySelector(`.exp-address__line1`),[t(n),t(this.ids.street2)].filter(Boolean).join(`, `)),_(x.querySelector(`.exp-address__line2`),[t(r),t(i),a].filter(Boolean).join(`, `))}}suggestions(e,t){let n=e.querySelector(`input[name="postcode"]`),r=n?.parentElement;if(!n||!r)return;let i=r.querySelector(`.exp-suggest`);i||(i=b(`<div class="exp-suggest" role="listbox" aria-label="Addresses found"></div>`),i.addEventListener(`mousedown`,e=>e.preventDefault()),i.addEventListener(`click`,e=>{let n=e.target.closest(`.exp-suggest__item`);n?.dataset.value&&(Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,`value`).set.call(t,n.dataset.value),t.dispatchEvent(new Event(`change`,{bubbles:!0})),L(`address_select`,`Address selected`,this.loc),this.suggestOpen=!1,f())}),r.append(i)),this.suggestBound.has(n)||(this.suggestBound.add(n),n.addEventListener(`focus`,()=>{this.suggestOpen=!0,f()}),n.addEventListener(`keydown`,e=>{e.key!==`Escape`&&e.key!==`Enter`||(this.suggestOpen=e.key===`Enter`,f())}));let a=Array.from(t.options).filter(e=>e.value),o=a.map(e=>e.value).join(`|`);o!==this.suggestKey&&(this.suggestKey=o,this.suggestOpen=!0,i.replaceChildren(...a.map(e=>{let t=b(`<button type="button" class="exp-suggest__item" role="option">${Nt}<span></span></button>`);return t.dataset.value=e.value,t.querySelector(`span`).textContent=e.textContent?.trim()??``,t})));let s=a.length>0&&!t.value&&this.suggestOpen;m(i,`data-exp-open`,String(s))}editAddress(e){let t=e.querySelector(`[data-exp-lookup]`),n=Array.from(t?.children??[]).find(e=>/^Selected address/.test(e.textContent?.trim()??``))?.querySelector(`button`);if(!n){this.openManual();return}n.click(),this.manualOpen=!1,this.suggestOpen=!0,t?.querySelector(`input[name="postcode"]`)?.focus(),f()}openManual(){this.manualOpen=!0,f()}},It=`<svg width="12" height="9" viewBox="0 0 12 9" fill="none"><path d="M1 4.5 4.3 7.8 11 1" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,Lt=`Please enter a valid Postcode`,Rt=class{constructor(){this.shipping=new Ft(``,`Delivery Address`),this.billingAddress=new Ft(`billing-`,`Billing Address`),this.postcodeBound=new WeakSet,this.prefilled=!1,this.wasBusiness=!1,p(jt),d(()=>this.mount())}mount(){if(w()!==`contact`)return;let e=T();e&&(m(e,`data-exp-delivery`),this.revealAll(e),this.yourName(e),this.trimFields(e),this.renameTexts(e),this.shipping.mount(Q(e),e),this.postcode(e,`#postalCode`,!0),this.yesOnly(`business-customer`),this.yesOnly(`fitters`),this.prefill(e),this.price(e),this.billing(e),this.company(e))}formState(e){let t=Object.keys(e).find(e=>e.startsWith(`__reactFiber$`)),n=t?e[t]:null;for(let e=0;n&&e<10;e++,n=n.return){if(typeof n.type!=`function`)continue;let e=Bt(n.type);if(e!==void 0){if(e===null)return null;for(let t of[n,n.alternate]){let n=t&&Vt(t,e);if(n)return n}return null}}return null}revealAll(e){e.querySelector(`#streetAddress1`)||e.querySelector(`div[class*="bg-muted/40"]`)||this.formState(e)?.setRevealRest(!0)}postcode(e,t,n){let r=e.querySelector(t),i=r?.parentElement;if(!r||!i)return;i.querySelector(`.exp-postcode-ok`)||i.append(b(`<span class="exp-postcode-ok" aria-hidden="true">${Mt}</span>`)),n&&!this.postcodeBound.has(r)&&(this.postcodeBound.add(r),r.addEventListener(`blur`,()=>{let t=r.value.trim();!t||O.test(t)||this.formState(e)?.setErrors(e=>({...e,postalCode:Lt}))}));let a=r.classList.contains(`border-destructive`);m(i,`data-exp-postcode`,String(!a&&O.test(r.value.trim())))}yourName(e){let t=e.querySelector(`#firstName`),n=e.querySelector(`#lastName`),r=e.querySelector(`#marketingOptIn`)?.closest(`div.flex.items-center.gap-3`)??e.querySelector(`#checkout-email`)?.closest(`div.space-y-1\\.5`),i=e.querySelector(`.exp-your-name`);if(!t||!n||!r){i?.remove(),h(t?.closest(`div.grid`),`data-exp-hide`);return}if(g(t.closest(`div.grid`)),!i){let t=(e,t,n)=>`
        <div class="exp-your-name__field">
          <input type="text" id="exp-${e}" data-mirror="${e}" placeholder="${t}" aria-label="${t}" autocomplete="${n}" maxlength="32">
          <p class="exp-your-name__error text-sm text-destructive" hidden></p>
        </div>`;i=b(`
        <div class="exp-your-name">
          <label class="exp-your-name__label" for="exp-firstName">Your Name</label>
          <div class="exp-your-name__row">
            ${t(`firstName`,`First Name`,`given-name`)}
            ${t(`lastName`,`Last Name`,`family-name`)}
          </div>
        </div>`),i.addEventListener(`input`,t=>{let n=t.target,r=e.querySelector(`#${n.dataset.mirror}`);r&&$(r,n.value)})}r.nextElementSibling!==i&&r.after(i);for(let e of[t,n]){let t=i.querySelector(`[data-mirror="${e.id}"]`);t.className!==e.className&&(t.className=e.className),document.activeElement!==t&&t.value!==e.value&&(t.value=e.value);let n=e.getAttribute(`aria-invalid`);n?t.setAttribute(`aria-invalid`,n):t.removeAttribute(`aria-invalid`);let r=e.closest(`div.space-y-1\\.5`)?.querySelector(`p.text-destructive`),a=t.nextElementSibling;_(a,r?.textContent?.trim()??``),a.hidden=!r}}trimFields(e){m(y(`p`,/Login/,e),`data-exp-desktop-hide`),g(document.querySelector(`#createAccount`)?.closest(`div.flex`)),g(y(`button`,/^Company/,Q(e))?.parentElement),g(document.querySelector(`#delivery-note`)?.closest(`div.space-y-1\\.5`));for(let t of e.querySelectorAll(`div.border-b`))!t.textContent?.trim()&&!t.querySelector(`input, select, textarea, button`)&&g(t)}renameTexts(e){_(y(`div`,`Communication Information`,e),`Contact information`),_(y(`div`,/^(Shipping Address|Delivery address)$/,e),`Delivery address`);let t=e.querySelector(`[data-exp-actions]`),n=t?.querySelector(`button[type="submit"]`);n&&/^Continue/.test(n.textContent?.trim()??``)&&v(n,`Continue to shipping`),v(t?.querySelector(`a`),`Return to cart`)}yesOnly(e){let t=document.querySelector(`#${e}-yes`),n=document.querySelector(`#${e}-no`),r=t?.closest(`div.grid`);if(!t||!n||!r)return;m(r,`data-exp-yes-only`);let i=n.closest(`div.flex.items-center.gap-2`);[t,n].some(e=>e.getAttribute(`aria-checked`)===`true`)?g(i):h(i,`data-exp-hide`);let a=t.closest(`div.flex.items-center.gap-2`);!a||a.dataset.expBound||(a.dataset.expBound=`1`,a.addEventListener(`click`,e=>{t.getAttribute(`aria-checked`)===`true`&&(e.preventDefault(),e.stopPropagation(),n.click())},!0))}prefill(e){let t=e.querySelector(`[data-exp-lookup] input[name="postcode"]`);if(t&&(this.postcodeBound.has(t)||(this.postcodeBound.add(t),t.addEventListener(`input`,f)),!this.prefilled&&(this.prefilled=!0,!(t.value||e.querySelector(`#postalCode`)?.value))))try{let e=A(localStorage.getItem(`how_delivery_postcode`)?.replace(/"/g,``));e&&$(t,e)}catch{}}price(e){let t=e.querySelector(`#postalCode`),n=le(),r=n?be(n,j()):void 0,i=[];if(n&&r){let{label:e,text:t}=Ve(n,r.date),a=e===`Delivery time`?`a`:`a different`;i.push(`Delivery cost ${x(r.price)}`),t&&i.push(`${e}: ${t}`,`You can choose ${a} date at the Shipping step`)}else r===null&&i.push(Ne);let a=Q(e).querySelector(`.exp-address`),o=!!(n&&r!==void 0&&!t?.value.trim())&&a?.getAttribute(`data-exp-open`)!==`true`;m(a,`data-exp-quoted`,String(o)),o&&(_(a.querySelector(`.exp-address__line1`),`Delivery to ${n}`),_(a.querySelector(`.exp-address__line2`),``)),g(e.querySelector(`div[class*="bg-success/10"]`));let s=t?.closest(`[data-exp-manual]`);s&&!s.querySelector(`.exp-delivery-line`)&&s.append(b(`<div class="exp-delivery-line exp-delivery-line--manual" hidden></div>`)),Q(e).querySelectorAll(`.exp-delivery-line`).forEach(e=>{e.dataset.key!==i.join(`|`)&&(e.dataset.key=i.join(`|`),e.replaceChildren(...i.map(e=>{let t=document.createElement(`p`);return t.textContent=e,t}))),m(e,`data-exp-off`,String(r===null)),e.hidden!==!i.length&&(e.hidden=!i.length)})}billing(e){let t=e.querySelector(`[data-checkout-section="billing"]`)??y(`div`,`Billing Address`,e)?.closest(`section`),n=t?.querySelectorAll(`[role="radiogroup"] > button[role="radio"]`),r=e.querySelectorAll(`[data-exp-yes-only]`),i=r[r.length-1],a=e.querySelector(`.exp-billing`);if(!t||n?.length!==2||!i){a?.remove(),h(t,`data-exp-hide`),h(t?.querySelector(`[role="radiogroup"]`),`data-exp-hide`);return}a||(a=b(`
        <div class="exp-billing">
          <p>Billing address is the same as delivery</p>
          <label>
            <input type="checkbox" class="exp-billing__input" aria-label="Billing address is the same as delivery">
            <span class="exp-billing__box" aria-hidden="true">${It}</span>
            <span>Yes</span>
          </label>
        </div>`),a.querySelector(`input`).addEventListener(`change`,t=>{let n=t.target.checked;e.querySelectorAll(`[data-checkout-section="billing"] [role="radiogroup"] > button[role="radio"]`)[+!n]?.click(),f()})),i.nextElementSibling!==a&&i.after(a);let o=n[0].getAttribute(`aria-checked`)===`true`,s=a.querySelector(`input`);if(s.checked!==o&&(s.checked=o),_(y(`div`,/^Billing address$/i,t),`Billing address`),g(t.querySelector(`[role="radiogroup"]`)),o){g(t);return}h(t,`data-exp-hide`),this.billingName(t),this.billingAddress.mount(t,e),this.postcode(e,`#billing-postalCode`,!1);let c=y(`button`,/^Company/,t),l=t.querySelector(`#billing-companyName, input[name="companyName"]`),u=e.querySelector(`#business-customer-yes`)?.getAttribute(`aria-checked`)===`true`,d=c?.parentElement;m(d,`data-exp-billing-company`),u||l?.value?(h(d,`data-exp-hide`),!l&&c?.getAttribute(`aria-expanded`)!==`true`&&c?.click()):g(d)}billingName(e){let t=e.querySelector(`#billing-firstName`),n=e.querySelector(`#billing-lastName`),r=t?.closest(`div.grid`);!t||!n||!r?.contains(n)||(m(r,`data-exp-billing-name`),v(e.querySelector(`label[for="billing-firstName"]`),`Your Name`),m(t,`aria-label`,`First Name`),m(n,`aria-label`,`Last Name`))}company(e){let t=e.querySelector(`#business-customer-yes`),n=t?.closest(`[data-exp-yes-only]`),r=t?.getAttribute(`aria-checked`)===`true`,i=Q(e),a=i.querySelector(`#companyName`),o=e.querySelector(`.exp-company`);if(!r||!n){this.wasBusiness&&a?.value&&$(a,``),this.wasBusiness=!1,o?.remove();return}if(this.wasBusiness=!0,!a){let e=y(`button`,/^Company/,i);e?.getAttribute(`aria-expanded`)===`false`&&e.click();return}o||(o=b(`
        <div class="exp-company">
          <label class="exp-company__label" for="exp-companyName">Company (optional)</label>
          <input type="text" id="exp-companyName" placeholder="Company" autocomplete="organization" maxlength="${a.maxLength>0?a.maxLength:32}">
        </div>`),o.addEventListener(`input`,t=>{let n=Q(e).querySelector(`#companyName`);n&&$(n,t.target.value)})),n.nextElementSibling!==o&&n.after(o);let s=o.querySelector(`input`);s.className!==a.className&&(s.className=a.className),document.activeElement!==s&&s.value!==a.value&&(s.value=a.value)}},Q=e=>e.querySelector(`[data-checkout-section="shipping"]`)??e,$=(e,t)=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,`value`).set.call(e,t),e.dispatchEvent(new Event(`input`,{bubbles:!0}))},zt=new WeakMap,Bt=e=>{if(zt.has(e))return zt.get(e);let t=Function.prototype.toString.call(e),n=t.indexOf(`revealRest:`);if(n<0)return;let r=null,i=/^revealRest:([\w$]+)/.exec(t.slice(n))?.[1],a=[...t.slice(Math.max(0,n-400),n).matchAll(/\berrors:([\w$]+)/g)].pop()?.[1],o=[...t.matchAll(/\[([\w$]+),[\w$]+\]=\(0,[\w$]+\.useState\)/g)],s=o.findIndex(e=>e[1]===a),c=o.findIndex(e=>e[1]===i);return i&&a&&s>=0&&c>s&&o.slice(s,c).every((e,n)=>{let r=t.slice(e.index+e[0].length,o[s+n+1].index);return!/\.use[A-Z]|\buse[A-Z]\w*\(/.test(r)})&&(r=c-s),zt.set(e,r),r},Vt=(e,t)=>{let n=Ht(e,`revealRest`);if(!n||!n.errors||typeof n.errors!=`object`)return null;let r=[];for(let t=e.memoizedState;t&&typeof t==`object`&&`next`in t;t=t.next)r.push(t);let i=r.findIndex(e=>e.memoizedState===n.errors),a=r[i],o=r[i+t];return i>=0&&typeof a.queue?.dispatch==`function`&&typeof o?.queue?.dispatch==`function`&&o.memoizedState===n.revealRest?{setErrors:a.queue.dispatch,setRevealRest:o.queue.dispatch}:null},Ht=(e,t)=>{let n=[e.child];for(let e=0;n.length&&e<5e3;e++){let e=n.pop();if(!e)continue;let r=e.memoizedProps;if(r&&typeof r==`object`&&t in r)return r;n.push(e.sibling,e.child)}return null},Ut=`/* ---------- Delivery date (4575:3219 desktop, 4575:3612 mobile) ---------- */
/* Starts under the radio, 30px left of the method text. */
.exp-date {
  display: flex;
  gap: 12px;
  margin: 0 0 20px -30px;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
}

.exp-date svg {
  flex: 0 0 auto;
  width: 24px;
  height: 24px;
}

.exp-date p {
  margin: 0;
  color: var(--exp-muted);
  font-size: 12px;
  line-height: 18px;
}

.exp-date p.exp-date__title {
  margin-bottom: 5px;
  color: var(--exp-text);
  font-weight: 600;
  line-height: 21px;
}

/* Our heading replaces the site's date line and note. */
[data-exp-shipping] [data-exp-calendar] > :not([role='application']) {
  display: none;
}

@media (max-width: 767px) {
  .exp-date {
    padding-top: 0;
    border-top: 0;
  }
}

/* The site's calendars (delivery date and pickup day) share the look:
   full width from the radio, like the date card. */
html[data-exp-step='shipping'] [data-exp-calendar] > [role='application'],
html[data-exp-step='shipping'] [data-exp-shipping] div.space-y-3 > [role='application'] {
  width: calc(100% + 30px);
  max-width: none;
  margin: 0 0 0 -30px;
  padding: 0;
  border: 0;
}

[data-exp-shipping] [role='application'] > div.mb-3 {
  height: 46px;
  margin-bottom: 0;
  padding: 0 14px;
  border-radius: 6px;
  background: #f8f9fb;
}

[data-exp-shipping] [role='application'] > div.mb-3 > h2 {
  color: var(--exp-text);
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
}

[data-exp-shipping] [role='application'] > div.mb-3 > div {
  gap: 8px;
}

[data-exp-shipping] [role='application'] > div.mb-3 button {
  color: var(--exp-text);
}

/* 8px between days and rows; the negative margins cancel the spacing the
   table would add around its outer edge. */
[data-exp-shipping] [role='application'] table[role='grid'] {
  width: calc(100% + 16px);
  margin: 0 -8px -8px;
  border-spacing: 8px;
}

[data-exp-shipping] [role='application'] table[role='grid'] th {
  padding: 0;
  color: var(--exp-text);
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
}

[data-exp-shipping] [role='application'] td[role='gridcell'] > div[role='button'] {
  aspect-ratio: auto;
  height: 46px;
  margin: 0;
  border: 1px solid transparent;
  border-radius: 6px;
  background: #fff;
  color: var(--exp-text);
  font-size: 16px;
  font-weight: 700;
  line-height: 20px;
}

/* Available day: white with a dark outline. */
[data-exp-shipping] [role='application'] td[role='gridcell'] > div[role='button']:not([data-unavailable]):not([data-disabled]) {
  border-color: #3f3f3f;
  cursor: pointer;
}

[data-exp-shipping] [role='application'] td[role='gridcell'] > div[data-unavailable],
[data-exp-shipping] [role='application'] td[role='gridcell'] > div[data-disabled] {
  background: #f8f9fb;
  color: rgba(33, 37, 41, 0.3);
  font-weight: 400;
}

/* The site's diagonal strike over unavailable days. */
[data-exp-shipping] [role='application'] td[role='gridcell'] > div[role='button'] > span {
  display: none;
}

[data-exp-shipping] [role='application'] td[role='gridcell'] > div[data-selected] {
  border-color: var(--exp-cta);
  background: var(--exp-cta);
  color: #fff;
  font-weight: 700;
}

[data-exp-shipping] [role='application'] td[role='gridcell'] > div[data-outside-month] {
  visibility: hidden;
}

/* The label sits on the field: the section's own 32px gap goes. */
[data-exp-shipping] .exp-comments-title + [data-exp-comments]:not([hidden]) {
  margin-top: 8px;
}

/* Method descriptions (4571:3264). */
[data-exp-shipping] [role='radio'] span.mt-1.block {
  font-size: 12px;
  line-height: 18px;
}

/* ---------- Delivery address line (4571:3265) ---------- */
.exp-deliver-to {
  display: flex;
  flex-wrap: wrap;
  gap: 0 8px;
  margin-top: 4px;
  color: var(--exp-muted);
  font-size: 12px;
  line-height: 18px;
}

html[data-exp-page] .exp-deliver-to .exp-link {
  color: inherit;
  font-size: 12px;
}

/* ---------- Delivery instructions (4102:4403) ---------- */
.exp-comments-title {
  display: block;
  color: var(--exp-text);
  font-size: 14px;
  font-weight: 500;
  line-height: 25px;
}

[data-exp-shipping] [data-exp-comments] > label {
  display: none;
}

/* Input (4102:5270): 117px, 14px 19px padding, room at the bottom for the counter.
   Font size stays the site's (16px under md so iOS doesn't zoom, 14px above). */
[data-exp-shipping] [data-exp-comments] {
  position: relative;
}

[data-exp-shipping] [data-exp-comments] > textarea {
  display: block;
  min-height: 117px;
  margin: 0;
  padding: 14px 19px 30px;
  border-color: var(--exp-border-strong);
  border-radius: 4px;
  color: var(--exp-text);
  line-height: 22px;
}

/* Same grey as the site's other placeholders (placeholder:text-muted-foreground). */
[data-exp-shipping] [data-exp-comments] > textarea::placeholder {
  color: #6c757d;
  opacity: 1;
}

.exp-comments-counter {
  position: absolute;
  right: 20px;
  bottom: 5px;
  margin: 0 !important;
  color: var(--exp-text);
  font-size: 12px;
  line-height: 22px;
  opacity: 0.3;
  pointer-events: none;
}

[data-exp-shipping] [data-exp-actions] > button[type='submit']::after {
  content: '→';
  margin-left: 6px;
}

/* ---------- Method icons (4102:4566 / 4102:4626): 24px, 12px before the name ---------- */
.exp-method-icon {
  position: relative;
  flex: 0 0 auto;
  width: 24px;
  height: 24px;
  margin-right: 6px; /* + the title's own 6px gap */
  overflow: hidden;
}

/* The warehouse drawing sits inset in its 24px box, as in the design. */
.exp-method-icon--pickup > span {
  position: absolute;
  inset: 2.93%;
}

.exp-method-icon--pickup > span > svg {
  position: absolute;
  top: -2.21%;
  left: -2.21%;
}

/* ---------- Pickup date and time (4584:8194) ----------
   The site's own calendar and time slots under our heading. Its "Collecting
   Monday 4 Jan …" line is hidden: the slot is shown with the order summary. */
.exp-date--pickup {
  align-items: center;
  padding-top: 0;
  border-top: 0;
}

.exp-date--pickup p.exp-date__title {
  margin-bottom: 0;
}

[data-exp-pickup] > div.text-primary,
[data-exp-pickup] > label > svg {
  display: none;
}

html[data-exp-step='shipping'] [data-exp-shipping] [data-exp-pickup] > label {
  flex-direction: column;
  align-items: stretch;
  gap: 9px;
  margin: 20px 0 0 -30px;
}

html[data-exp-step='shipping'] [data-exp-shipping] [data-exp-pickup] > label > span {
  color: var(--exp-text);
  font-size: 14px;
  font-weight: 500;
  line-height: 24px;
}

html[data-exp-step='shipping'] [data-exp-shipping] [data-exp-pickup] > label > select {
  width: 100%;
  height: 50px;
  padding: 0 40px 0 14px;
  border: 1px solid var(--exp-border-strong);
  border-radius: 4px;
  background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10.7946' height='6.9308' viewBox='0 0 10.7946 6.9308'%3E%3Cpath transform='matrix(1 0 0 -1 0 6.9308)' fill='%23212529' d='M10.6674 5.08929L5.69866 0.127232C5.61384 0.0424107 5.51339 0 5.39732 0C5.28125 0 5.1808 0.0424107 5.09598 0.127232L0.127232 5.08929C0.0424107 5.17411 0 5.27567 0 5.39397C0 5.51228 0.0424107 5.61384 0.127232 5.69866L1.23884 6.80357C1.32366 6.88839 1.42411 6.9308 1.54018 6.9308C1.65625 6.9308 1.7567 6.88839 1.84152 6.80357L5.39732 3.24777L8.95313 6.80357C9.03795 6.88839 9.13839 6.9308 9.25447 6.9308C9.37054 6.9308 9.47098 6.88839 9.5558 6.80357L10.6674 5.69866C10.7522 5.61384 10.7946 5.51228 10.7946 5.39397C10.7946 5.27567 10.7522 5.17411 10.6674 5.08929Z'/%3E%3C/svg%3E") no-repeat right 14px center;
  color: #495057;
  font-size: 14px;
  appearance: none;
}

/* 16px, or iOS zooms in on focus. */
@media (max-width: 767px) {
  html[data-exp-step='shipping'] [data-exp-shipping] [data-exp-pickup] > label > select {
    font-size: 16px;
  }
}
`,Wt=`<svg width="22" height="22" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="1.5" y="3" width="15" height="13.5" rx="1.5" stroke="#1f8964" stroke-width="1.2"/><path d="M1.5 7h15M5.5 1v4M12.5 1v4" stroke="#1f8964" stroke-width="1.2" stroke-linecap="round"/><path d="M4.5 10h1.5M8.25 10h1.5M12 10h1.5M4.5 13h1.5M8.25 13h1.5" stroke="#1f8964" stroke-width="1.2" stroke-linecap="round"/></svg>`,Gt=class{constructor(){this.counterBound=new WeakSet,p(Ut),d(()=>this.mount())}mount(){if(w()!==`shipping`)return;let e=T();if(!e)return;m(e,`data-exp-shipping`),g(y(`div`,`Delivery options`,e)),this.methodIcons(e);let t=G(e);this.address(e,t),t?.pickup?this.pickup(t.el):t&&this.calendar(t.el),e.querySelectorAll(`.exp-date`).forEach(e=>{e.nextElementSibling?.matches(`[data-exp-calendar], [data-exp-pickup]`)||e.remove()}),this.comments(e,!!t?.pickup),v(e.querySelector(`[data-exp-actions] button:not([type="submit"])`),`Return to delivery`)}methodIcons(e){e.querySelectorAll(`span.flex.items-center.font-semibold`).forEach(e=>{if(e.querySelector(`.exp-method-icon`))return;let t=W(e.textContent);e.prepend(b(`<span class="exp-method-icon exp-method-icon--${t?`pickup`:`delivery`}" aria-hidden="true"><span>${t?kt:Ot}</span></span>`))})}address(e,t){let n=Array.from(e.querySelectorAll(`[role="radio"] span.font-semibold`)).find(e=>e.classList.contains(`items-center`)&&!W(e.textContent)),r=n?.closest(`[role="radio"]`)?.querySelector(`:scope > span.flex-1`),i=M()?.shippingAddress;if(!r)return;let a=r.querySelector(`.exp-deliver-to`);if(!i?.streetAddress1||t?.pickup||/do not ship/i.test(n?.closest(`[role="radio"]`)?.parentElement?.textContent??``)){a?.remove();return}a||(a=b(`<span class="exp-deliver-to"><span></span><button type="button" class="exp-link">Edit</button></span>`),a.querySelector(`button`).addEventListener(`click`,t=>{t.stopPropagation(),L(`shipping_address_edit`,`Edit`,`Delivery Options`),e.querySelector(`[data-exp-actions] button:not([type="submit"])`)?.click()}),a.querySelector(`button`).addEventListener(`keydown`,e=>e.stopPropagation()),r.append(a)),_(a.firstElementChild,`Deliver to ${[i.streetAddress1,i.postalCode].filter(Boolean).join(`, `)}`)}calendar(e){let t=Fe(e)?.parentElement;if(!t?.querySelector(`[role="application"]`))return;let n=Pe(e);n&&Ie(n),m(t,`data-exp-calendar`),!t.previousElementSibling?.classList.contains(`exp-date`)&&t.before(b(`
        <div class="exp-date">${Wt}<div>
          <p class="exp-date__title">Choose your delivery date</p>
          <p class="exp-date__note">We aim for this date and will confirm your delivery slot once dispatched.</p>
        </div></div>`))}pickup(e){let t=e.querySelector(`[role="application"]`)?.parentElement,n=t?.querySelector(`:scope > label:has(> select)`);!t||!n||(m(t,`data-exp-pickup`),v(n.querySelector(`:scope > span`),`Pickup time`),!t.previousElementSibling?.classList.contains(`exp-date`)&&t.before(b(`
        <div class="exp-date exp-date--pickup">${Wt}<div>
          <p class="exp-date__title">Choose your pickup date and time</p>
        </div></div>`)))}comments(e,t){let n=e.querySelector(`#customer-comment`),r=n?.closest(`div.space-y-1\\.5`);if(!n||!r)return;m(r,`data-exp-comments`),m(n,`placeholder`,`Add any special instructions for delivery`);let i=r.querySelector(`.exp-comments-counter`);i||(i=b(`<span class="exp-comments-counter" aria-live="polite"></span>`),r.append(i));let a=()=>_(i,`${n.value.length}/${n.maxLength>0?n.maxLength:255}`);a(),this.counterBound.has(n)||(this.counterBound.add(n),n.addEventListener(`input`,a));let o=e.querySelector(`.exp-comments-title`);o||(o=b(`<label class="exp-comments-title" for="customer-comment">Delivery instructions (optional)</label>`),r.before(o));for(let e of[o,r])t?g(e):h(e,`data-exp-hide`)}},Kt=`/* Payment step (designs 4102:5773 desktop, 4102:6019 mobile). */

/* The design has no subtitle under "Payment". */
html[data-exp-step='payment'] [data-exp-columns] h1.text-2xl {
  margin-bottom: 0;
}

html[data-exp-step='payment'] [data-exp-columns] h1.text-2xl + p {
  display: none;
}

/* ---------- OR divider (4102:5794) ----------
   Look and the gap above: checkout-layout/style.css. Below, 24px to the first
   method: 20px here plus that method's 4px. Without PayPal express the block
   isn't a grid, so the margin above collapses with Stripe's 8px (14px) instead
   of adding to it: it carries the whole 16px (14px on mobile) itself. */
[data-exp-express] > div.relative[data-exp-pay-divider] {
  margin-top: 16px;
  margin-bottom: 20px;
}

@media (max-width: 1023px) {
  [data-exp-express] > div.relative[data-exp-pay-divider] {
    margin-top: 14px;
  }
}

/* ---------- Payment methods (4102:5800, 4102:5824) ----------
   The design draws each method as its own card, the chosen one with a green
   border and header and Pay inside it. The site renders one bordered
   radiogroup and Pay (or the PayPal button) after it, so the group is
   flattened into the step's column and the action block is ordered right
   after the chosen method, continuing its card. React's nodes stay put. */
[data-exp-pay-layout] {
  display: flex;
  flex-direction: column;
}

[data-exp-pay-methods] {
  display: contents;
}

[data-exp-pay-option] {
  margin-top: 20px;
  padding: 1px;
  border: 1px solid #ced4da;
  border-radius: 6px;
  background: #fff;
  overflow: hidden;
}

[data-exp-pay-option]:has(> button[aria-checked='true']) {
  padding: 0;
  border: 2px solid var(--exp-cta);
}

/* 4px of the 24px under the OR divider (4102:5794); the gap between cards. */
[data-exp-pay-index='0'] { order: 10; margin-top: 4px; }
[data-exp-pay-index='1'] { order: 12; }
[data-exp-pay-index='2'] { order: 14; }
[data-exp-pay-index='3'] { order: 16; }
[data-exp-pay-index='4'] { order: 18; }

[data-exp-pay-actions] {
  order: 19;
  margin-top: 0 !important;
}

[data-exp-pay-layout]:has([data-exp-pay-index='0'] > button[aria-checked='true']) > [data-exp-pay-actions] { order: 11; }
[data-exp-pay-layout]:has([data-exp-pay-index='1'] > button[aria-checked='true']) > [data-exp-pay-actions] { order: 13; }
[data-exp-pay-layout]:has([data-exp-pay-index='2'] > button[aria-checked='true']) > [data-exp-pay-actions] { order: 15; }
[data-exp-pay-layout]:has([data-exp-pay-index='3'] > button[aria-checked='true']) > [data-exp-pay-actions] { order: 17; }

/* The chosen card goes on into the action block when there is one (Pay
   Later that isn't available leaves it empty). */
[data-exp-pay-layout]:has(> [data-exp-pay-actions]:not(:empty)) [data-exp-pay-option]:has(> button[aria-checked='true']) {
  border-bottom: 0;
  border-radius: 6px 6px 0 0;
}

[data-exp-pay-actions]:not(:empty) {
  padding: 12px 20px 30px;
  border: 2px solid var(--exp-cta);
  border-top: 0;
  border-radius: 0 0 6px 6px;
  background: #fff;
}

[data-exp-pay-back] {
  order: 30;
}

/* The site's divider line between methods; each is its own card now. */
[data-exp-pay-option] > button[role='radio'] {
  gap: 12px;
  padding: 20px;
  border-top: 0;
  background: #fff;
}

[data-exp-pay-option] > button[aria-checked='true'] {
  background: #eaf5f0;
}

[data-exp-pay-option] > button[role='radio'] > div:first-child {
  gap: 12px;
}

[data-exp-pay-option] > button[role='radio'] > div:first-child > span:first-child {
  width: 18px;
  height: 18px;
  border-color: #adb5bd;
  background: #fff;
}

[data-exp-pay-option] > button[aria-checked='true'] > div:first-child > span:first-child {
  border-color: #0f6b4a;
}

[data-exp-pay-option] > button[role='radio'] > div:first-child > span:first-child > span {
  background: #0f6b4a;
}

[data-exp-pay-option] > button[role='radio'] span.text-sm.font-medium {
  color: var(--exp-text);
  font-weight: 600;
  line-height: 21px;
}

[data-exp-pay-body] {
  border-top: 0;
  padding: 20px;
}

/* Card logos (4102:5831): the design's six networks at 23px, 228px wide.
   The site's strip (card-networks.png, 734×60) ends with PayPal, which sits
   past x=586 of the image: 586 × 23/60 ≈ 228, so the crop ends in the gap
   after Discover. */
[data-exp-pay-option='card'] > button[role='radio'] > div:last-child > img {
  width: 228px;
  height: 23px;
  object-fit: cover;
  object-position: left center;
}

[data-exp-pay-option='card'] [data-exp-pay-body] {
  padding-bottom: 0;
}

[data-exp-pay-option='paypal'] [data-exp-pay-body] {
  padding-bottom: 8px;
}

/* The site reserves 420px inline while Stripe loads; our smaller inputs
   leave that space empty once the form is in. */
[data-exp-pay-body] div[style*='min-height']:has(.StripeElement iframe) {
  min-height: 0 !important;
}

/* ---------- Secure note + Pay (4102:5877, 4102:5887) ---------- */
html[data-exp-step='payment'] [data-exp-pay-note] {
  gap: 8px;
  margin-top: 12px;
  padding: 12px 0;
  color: var(--exp-muted);
  font-size: 12px;
  line-height: 15px;
}

html[data-exp-step='payment'] [data-exp-pay-actions] [data-exp-pay-button] {
  gap: 8px;
  width: 100%;
  height: 50px;
  min-height: 0;
  border-radius: 4px;
  background: var(--exp-cta);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  line-height: 19.5px;
  transition-property: color, background-color, border-color, box-shadow, opacity;
}

/* Arrow after "Pay £…" (4102:5889), drawn in CSS so React's button stays untouched. */
[data-exp-pay-button]::after {
  content: '';
  flex: 0 0 auto;
  width: 9.63px;
  height: 11px;
  background: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9.63 11'%3E%3Cpath d='M9.42794 5.98521C9.69664 5.71665 9.69664 5.28052 9.42794 5.01196L5.98866 1.57446C5.71996 1.30591 5.2836 1.30591 5.01491 1.57446C4.74621 1.84302 4.74621 2.27915 5.01491 2.5477L7.28269 4.81216H0.687857C0.307386 4.81216 0 5.11938 0 5.49966C0 5.87993 0.307386 6.18716 0.687857 6.18716H7.28054L5.01706 8.45161C4.74836 8.72017 4.74836 9.1563 5.01706 9.42485C5.28575 9.69341 5.72211 9.69341 5.99081 9.42485L9.43009 5.98735L9.42794 5.98521Z'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9.63 11'%3E%3Cpath d='M9.42794 5.98521C9.69664 5.71665 9.69664 5.28052 9.42794 5.01196L5.98866 1.57446C5.71996 1.30591 5.2836 1.30591 5.01491 1.57446C4.74621 1.84302 4.74621 2.27915 5.01491 2.5477L7.28269 4.81216H0.687857C0.307386 4.81216 0 5.11938 0 5.49966C0 5.87993 0.307386 6.18716 0.687857 6.18716H7.28054L5.01706 8.45161C4.74836 8.72017 4.74836 9.1563 5.01706 9.42485C5.28575 9.69341 5.72211 9.69341 5.99081 9.42485L9.43009 5.98735L9.42794 5.98521Z'/%3E%3C/svg%3E") center / contain no-repeat;
}

/* ---------- Return to shipping (4102:5891) ---------- */
[data-exp-pay-back] button {
  color: var(--exp-text);
  font-size: 14px;
  line-height: 24px;
}

/* ---------- Recommended "Buy now pay later" (4102:5799, 4102:6050) ----------
   Only when Pay Later is known to be available (see paylater.ts). It moves
   above the card, which keeps the gap under the OR divider; its action
   block follows it when chosen. */
[data-exp-pay-layout][data-exp-paylater-first] [data-exp-pay-option='paylater'] {
  order: 8;
  margin-top: 4px;
}

[data-exp-pay-layout][data-exp-paylater-first] [data-exp-pay-index='0'] {
  margin-top: 20px;
}

[data-exp-pay-layout][data-exp-paylater-first]:has([data-exp-pay-option='paylater'] > button[aria-checked='true']) > [data-exp-pay-actions] {
  order: 9;
}

[data-exp-recommended] {
  position: relative;
}

/* Radio, PayPal logo, "Buy now, pay later", badge: the site's two inner
   groups are opened up so the logo can sit before the label. */
[data-exp-recommended] > button[role='radio'] {
  justify-content: flex-start;
  gap: 8px;
  padding: 18px 20px 0;
}

[data-exp-recommended] > button[role='radio'] > div {
  display: contents;
}

[data-exp-recommended] > button[role='radio'] > div:first-child > span:first-child {
  margin-right: 7px;
}

[data-exp-recommended] > button[role='radio'] img[alt='PayPal'] {
  order: 1;
  height: 22px;
}

[data-exp-recommended] > button[role='radio'] span.text-sm.font-medium {
  order: 2;
  font-size: 16px;
}

[data-exp-recommended] > button[role='radio'] > div:last-child > span {
  display: none;
}

[data-exp-recommended] > button[role='radio']::after {
  content: 'Recommended';
  order: 3;
  margin-left: auto;
  padding: 1px 7px;
  border-radius: 24px;
  background: #ffc439;
  color: var(--exp-text);
  font-size: 12px;
  font-weight: 500;
  line-height: 21px;
  white-space: nowrap;
}

.exp-paylater {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
  /* Under the label: padding + radio + its gap. */
  padding: 5px 20px 18px 53px;
  cursor: pointer;
}

[data-exp-recommended] > button[aria-checked='true'] + .exp-paylater {
  background: #eaf5f0;
}

.exp-paylater__text {
  margin: 0;
  color: #6b7280;
  font-size: 12px;
  line-height: 20px;
}

.exp-paylater__more {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #0070e0;
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  text-decoration: underline;
  text-underline-position: from-font;
}

.exp-paylater__more::after {
  content: '';
  width: 9.63px;
  height: 8.25px;
  background: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9.62946 8.25322'%3E%3Cpath d='M9.42794 4.61216C9.69664 4.3436 9.69664 3.90747 9.42794 3.63892L5.98866 0.201416C5.71996 -0.0671387 5.2836 -0.0671387 5.01491 0.201416C4.74621 0.469971 4.74621 0.906103 5.01491 1.17466L7.28269 3.43911H0.687857C0.307386 3.43911 0 3.74634 0 4.12661C0 4.50688 0.307386 4.81411 0.687857 4.81411H7.28054L5.01706 7.07856C4.74836 7.34712 4.74836 7.78325 5.01706 8.05181C5.28575 8.32036 5.72211 8.32036 5.99081 8.05181L9.43009 4.61431L9.42794 4.61216Z'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9.62946 8.25322'%3E%3Cpath d='M9.42794 4.61216C9.69664 4.3436 9.69664 3.90747 9.42794 3.63892L5.98866 0.201416C5.71996 -0.0671387 5.2836 -0.0671387 5.01491 0.201416C4.74621 0.469971 4.74621 0.906103 5.01491 1.17466L7.28269 3.43911H0.687857C0.307386 3.43911 0 3.74634 0 4.12661C0 4.50688 0.307386 4.81411 0.687857 4.81411H7.28054L5.01706 7.07856C4.74836 7.34712 4.74836 7.78325 5.01706 8.05181C5.28575 8.32036 5.72211 8.32036 5.99081 8.05181L9.43009 4.61431L9.42794 4.61216Z'/%3E%3C/svg%3E") center / contain no-repeat;
}


@media (max-width: 767px) {
  html[data-exp-step='payment'] [data-exp-columns] h1.text-2xl {
    line-height: 36px;
  }

  [data-exp-pay-option] > button[role='radio'] {
    padding: 13px 14px;
  }

  /* "Buy now, pay later" + "Pay Later with PayPal" only just fit one line. */
  [data-exp-pay-option] > button[role='radio'] span.text-sm.font-medium {
    white-space: nowrap;
  }

  [data-exp-pay-option='paylater'] > button[role='radio'] > div:last-child {
    gap: 6px;
    font-size: 12px;
  }

  [data-exp-pay-option='card'] > button[role='radio'] span.text-sm.font-medium {
    font-size: 18px;
    line-height: 26px;
    white-space: nowrap;
  }

  /* Three logos at 20px here (4102:6082): the strip's gap after Maestro is
     at x≈303 of 734, so 303 × 20/60 ≈ 101px. */
  [data-exp-pay-option='card'] > button[role='radio'] > div:last-child > img {
    width: 101px;
    height: 20px;
  }

  [data-exp-pay-body] {
    padding: 20px 14px;
  }

  [data-exp-pay-actions]:not(:empty) {
    padding: 12px 14px 20px;
  }

  html[data-exp-step='payment'] [data-exp-pay-back] {
    justify-content: center;
    margin-top: 18px;
  }

  /* Mobile: the badge is a tab in the card's top-right corner (4102:6073). */
  [data-exp-recommended] > button[role='radio'] {
    padding: 17px 14px 0;
  }

  [data-exp-recommended] > button[role='radio'] img[alt='PayPal'] {
    height: 20px;
  }

  [data-exp-recommended] > button[role='radio'] span.text-sm.font-medium {
    font-size: 14px;
  }

  [data-exp-recommended] > button[role='radio']::after {
    position: absolute;
    top: 0;
    right: 0;
    border-radius: 0 4px 0 4px;
    font-size: 10px;
  }

  .exp-paylater {
    padding: 5px 14px 17px 47px;
  }
}

/* Under 390px the PayPal logo alone says it; "Pay Later with" no longer fits. */
@media (max-width: 389px) {
  [data-exp-pay-option='paylater'] > button[role='radio'] > div:last-child > span {
    display: none;
  }
}
`,qt={locale:`en-GB`,fonts:[{cssSrc:`https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&display=swap`}],appearance:{theme:`stripe`,variables:{fontFamily:`Archivo, system-ui, sans-serif`,fontSizeBase:`14px`,colorText:`#212529`,colorTextPlaceholder:`#6c757d`,colorPrimary:`#1f8964`,colorBackground:`#ffffff`,borderRadius:`4px`,spacingGridRow:`12px`,spacingGridColumn:`12px`},rules:{".Label":{fontSize:`14px`,fontWeight:`500`,lineHeight:`24px`,color:`#212529`,marginBottom:`8px`},".Input":{border:`1px solid #ced4da`,boxShadow:`none`,padding:`13px 20px`,fontSize:`14px`,lineHeight:`22px`},".Input:focus":{borderColor:`#1f8964`,boxShadow:`0 0 0 1px #1f8964`},".Input::placeholder":{color:`#6c757d`},".CheckboxInput":{borderColor:`#adb5bd`,borderRadius:`4px`},".CheckboxLabel":{fontSize:`12px`,fontWeight:`500`,lineHeight:`20px`}}}},Jt=class{constructor(){this.styled=new WeakSet,this.firstOn=new WeakSet,this.payLaterOff=new WeakMap,p(Kt),d(()=>this.mount())}mount(){let e=w();if(e===`contact`&&ct(),e!==`payment`)return;let t=document.querySelector(`[data-exp-columns] div[role="radiogroup"]`),n=t?.parentElement;if(!t||!n)return;m(n,`data-exp-pay-layout`),m(t,`data-exp-pay-methods`);let r=Array.from(t.children).filter(e=>e.querySelector(`:scope > button[role="radio"]`));r.forEach((e,t)=>{let n=e.querySelector(`:scope > button[role="radio"] span.text-sm.font-medium`),r=n?.textContent?.trim()??``,i=/credit|debit/i.test(r)?`card`:/later/i.test(r)?`paylater`:/paypal/i.test(r)?`paypal`:`other`;if(m(e,`data-exp-pay-option`,i),m(e,`data-exp-pay-index`,String(t)),m(e.querySelector(`[data-testid="collapsible-panel"] div.border-t`),`data-exp-pay-body`),i!==`card`)return;/credit\s*\/\s*debit card/i.test(r)&&v(n,`Credit or debit card`),g(e.querySelector(`img[alt="Apple Pay"]`)?.parentElement);let a=e.querySelector(`p[role="note"]`);a&&(m(a,`data-exp-pay-note`),v(y(`span`,`Payments processed by Stripe`,a),`Encrypted and powered by Stripe`))});let i=t.nextElementSibling;i&&!/Return to/.test(i.textContent??``)&&(m(i,`data-exp-pay-actions`),m(Array.from(i.children).find(e=>e.tagName===`BUTTON`&&/^Pay\b/.test(e.textContent?.trim()??``)),`data-exp-pay-button`)),m(Array.from(n.children).find(e=>/^Return to/.test(e.textContent?.trim()??``)),`data-exp-pay-back`),this.recommend(n,r.find(e=>e.getAttribute(`data-exp-pay-option`)===`paylater`)),m(y(`span`,`OR`,n)?.closest(`div.relative:has(> div.absolute)`),`data-exp-pay-divider`),this.stripe()}recommend(e,t){document.querySelector(`[data-testid="paypal-paylater-unavailable"]`)&&ot(!1);let n=X(document.querySelector(`[data-testid="checkout-total"]`)?.textContent),r=!!t&&Y()===!0&&lt(n),i=t?.querySelector(`:scope > button[role="radio"]`)?.getAttribute(`aria-checked`)===`true`;this.payLaterOff.has(e)||this.payLaterOff.set(e,Y()===!1&&!i),this.payLaterOff.get(e)===!0&&!i?g(t):h(t,`data-exp-hide`);let a=t?.querySelector(`:scope > .exp-paylater`);if(!r){this.firstOn.has(e)||h(e,`data-exp-paylater-first`),h(t,`data-exp-recommended`),a?.remove();return}this.firstOn.add(e),m(e,`data-exp-paylater-first`),m(t,`data-exp-recommended`);let o=t.querySelector(`:scope > button[role="radio"]`);if(!a&&o){let e=b(`<div class="exp-paylater">
          <p class="exp-paylater__text">Flexible payment options available for eligible purchases.</p>
          <a class="exp-paylater__more" href="${Yt}" target="_blank" rel="noopener noreferrer">Learn more</a>
        </div>`);e.addEventListener(`click`,e=>{if(e.target.closest(`.exp-paylater__more`)){L(`paylater_more`,`Learn more`,`Payment`);return}o.click()}),o.after(e)}z(t,`paylater_view`,`Buy now pay later recommended`,`Payment`)}stripe(){let e=document.querySelector(`iframe[title="Secure payment input frame"]`)?.closest(`.__PrivateStripeElement`),t=e&&mt(e);if(!t||this.styled.has(t))return;this.styled.add(t);let n=t.update.bind(t);t.update=e=>n({...e,...qt}),n(qt)}},Yt=`https://www.paypal.com/uk/digital-wallet/ways-to-pay/buy-now-pay-later`;t({name:`Cart & Checkout Alt 6`,dev:`OS`}),n(`exp_checkout`),new class{constructor(){if(!document.documentElement.dataset.expAlt6){document.documentElement.dataset.expAlt6=`1`,he(),te(),p(a),ne(()=>{te(),f()});for(let e of[`input`,`change`,`click`])document.addEventListener(e,()=>setTimeout(f,50),!0);new De,new ke,new ft,new Et,new At,new Rt,new Gt,new Jt}}}})();
