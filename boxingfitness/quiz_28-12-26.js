//#region src/boxingfitness/quiz/style.css?raw
(function() {
	var e = "@font-face {\n  font-family: \"bf-quiz-jakarta\";\n  src: url(\"https://conversionrate-store.github.io/a-b_images/boxingfitness/quiz/font.woff2\") format(\"woff2\");\n  font-weight: 200 800;\n  font-display: swap;\n}\n@keyframes bf-quiz-in {\n  from {\n    opacity: 0;\n    transform: translateX(var(--from, 16px));\n  }\n}\n.bf-quiz {\n  --page: #000;\n  --card: #171717;\n  --card-sel: #2b0a0a;\n  --icon-bg: #262626;\n  --line: #3a3a3a;\n  --control: #8c8c8c;\n  --accent: #ff4242;\n  --text: #fff;\n  --text2: #b8b8b8;\n  --red: #e60808;\n  --r: 16px;\n  position: fixed;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  left: 0;\n  z-index: 2147483647;\n  display: flex;\n  flex-direction: column;\n  height: 100dvh;\n  container-type: size;\n  overflow: hidden;\n  background: var(--page);\n  color: var(--text);\n  color-scheme: dark;\n  font: 500 17px/25px \"bf-quiz-jakarta\", system-ui, sans-serif;\n  text-align: left;\n  -webkit-font-smoothing: antialiased;\n  -webkit-tap-highlight-color: transparent;\n}\n.bf-quiz *,\n.bf-quiz *::before,\n.bf-quiz *::after {\n  box-sizing: border-box;\n  min-width: 0;\n}\n.bf-quiz h1,\n.bf-quiz p,\n.bf-quiz p + p,\n.bf-quiz ul,\n.bf-quiz ol,\n.bf-quiz li,\n.bf-quiz figure,\n.bf-quiz figcaption,\n.bf-quiz blockquote {\n  margin: 0;\n  padding: 0;\n  color: inherit;\n  font-family: inherit;\n  font-size: inherit;\n  font-weight: inherit;\n  line-height: inherit;\n  letter-spacing: normal;\n  text-transform: none;\n  list-style: none;\n}\n.bf-quiz h1:empty::after,\n.bf-quiz p:empty::after {\n  content: none;\n}\n.bf-quiz button {\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: none;\n  box-shadow: none;\n  color: inherit;\n  font: inherit;\n  letter-spacing: normal;\n  text-align: left;\n  text-transform: none;\n  cursor: pointer;\n}\n.bf-quiz a {\n  color: inherit;\n  text-decoration: none;\n}\n.bf-quiz button:focus-visible,\n.bf-quiz a:focus-visible {\n  outline: 2px solid var(--text);\n  outline-offset: 2px;\n}\n.bf-quiz img {\n  display: block;\n  max-width: 100%;\n  height: auto;\n  margin: 0;\n}\n.bf-quiz__icon {\n  display: block;\n  flex: none;\n  width: 24px;\n  height: 24px;\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 2;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n.bf-quiz__header {\n  display: grid;\n  flex: none;\n  grid-template-columns: 44px 1fr 44px;\n  align-items: center;\n  height: 64px;\n  padding: 0 8px;\n  border-bottom: 1px solid var(--line);\n}\n.bf-quiz .bf-quiz__back {\n  display: grid;\n  place-items: center;\n  width: 44px;\n  height: 44px;\n}\n.bf-quiz__header-middle {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n}\n.bf-quiz .bf-quiz__logo {\n  width: 65px;\n  height: 40px;\n}\n.bf-quiz__section {\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 20px;\n}\n.bf-quiz__progress {\n  display: flex;\n  gap: 4px;\n}\n.bf-quiz__bar {\n  width: 40px;\n  height: 4px;\n  overflow: hidden;\n  border-radius: 99px;\n  background: var(--line);\n}\n.bf-quiz__bar-fill {\n  display: block;\n  height: 100%;\n  border-radius: 99px;\n  background: var(--red);\n}\n.bf-quiz__main {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  gap: 24px;\n  min-height: 0;\n  padding: 24px 20px;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n.bf-quiz__main > * {\n  flex: none;\n}\n.bf-quiz__main:focus {\n  outline: 0;\n}\n@media (prefers-reduced-motion: no-preference) {\n  .bf-quiz__main--forward {\n    animation: bf-quiz-in 150ms ease-out;\n  }\n  .bf-quiz__main--back {\n    --from: -16px;\n    animation: bf-quiz-in 150ms ease-out;\n  }\n}\n.bf-quiz__head {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  text-align: center;\n}\n.bf-quiz__main--offer .bf-quiz__head {\n  gap: 12px;\n}\n.bf-quiz__text {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.bf-quiz .bf-quiz__eyebrow {\n  color: var(--accent);\n  font-size: 14px;\n  font-weight: 700;\n  line-height: 20px;\n  letter-spacing: 0.08em;\n}\n.bf-quiz .bf-quiz__main--offer .bf-quiz__eyebrow {\n  color: var(--text2);\n  font-size: 15px;\n  font-weight: 600;\n  letter-spacing: normal;\n}\n.bf-quiz .bf-quiz__title {\n  font-size: 26px;\n  font-weight: 700;\n  line-height: 32px;\n  white-space: pre-line;\n}\n.bf-quiz .bf-quiz__subtitle {\n  color: var(--text2);\n  white-space: pre-line;\n}\n.bf-quiz__chips {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n}\n.bf-quiz__chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 12px;\n  border: 1px solid var(--red);\n  border-radius: 99px;\n  background: var(--card-sel);\n  font-size: 14px;\n  line-height: 18px;\n}\n.bf-quiz__chip .bf-quiz__icon {\n  width: 16px;\n  height: 16px;\n}\n.bf-quiz .bf-quiz__main--landing {\n  gap: 0;\n  padding: 36px 8px 24px;\n}\n.bf-quiz__portrait {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n}\n.bf-quiz .bf-quiz__portrait .bf-quiz__photo {\n  height: auto;\n  aspect-ratio: 1;\n  border-radius: 0;\n  object-fit: cover;\n  -webkit-mask-image: linear-gradient(180deg, transparent, #000 12%, #000 72%, transparent 98%), linear-gradient(90deg, transparent, #000 20%, #000 80%, transparent);\n  -webkit-mask-composite: source-in;\n  mask-image: linear-gradient(180deg, transparent, #000 12%, #000 72%, transparent 98%), linear-gradient(90deg, transparent, #000 20%, #000 80%, transparent);\n  mask-composite: intersect;\n}\n.bf-quiz .bf-quiz__portrait .bf-quiz__followers {\n  width: 216px;\n}\n.bf-quiz__main--landing .bf-quiz__head {\n  gap: 12px;\n  padding: 28px 0 36px;\n}\n.bf-quiz__main--landing .bf-quiz__subtitle {\n  max-width: 345px;\n  font-size: 18px;\n  line-height: 23.4px;\n}\n.bf-quiz__main--landing .bf-quiz__options {\n  padding: 0 12px;\n}\n.bf-quiz__options {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.bf-quiz__options--tiles {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}\n.bf-quiz__main--landing .bf-quiz__options {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}\n.bf-quiz .bf-quiz__option {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  min-height: 72px;\n  padding: 12px 16px;\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  background: var(--card);\n}\n.bf-quiz .bf-quiz__option[aria-checked=true] {\n  border-color: var(--red);\n  background: var(--card-sel);\n}\n.bf-quiz .bf-quiz__option[aria-checked=true]::after {\n  content: \"\";\n  position: absolute;\n  inset: -1px;\n  border: 2px solid var(--red);\n  border-radius: var(--r);\n  pointer-events: none;\n}\n.bf-quiz__option-icon {\n  display: grid;\n  flex: none;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 99px;\n  background: var(--icon-bg);\n}\n.bf-quiz__option-text {\n  flex: 1;\n  font-weight: 600;\n  line-height: 22px;\n}\n.bf-quiz .bf-quiz__option-caption {\n  display: block;\n  margin-top: 2px;\n  color: var(--text2);\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 18px;\n}\n.bf-quiz .bf-quiz__options--tiles .bf-quiz__option {\n  flex-wrap: wrap;\n  align-content: flex-start;\n  gap: 0 8px;\n  padding: 0;\n}\n.bf-quiz .bf-quiz__options--tiles .bf-quiz__thumb {\n  width: 100%;\n  height: 190px;\n  border-radius: var(--r);\n  object-fit: cover;\n}\n.bf-quiz__options--tiles .bf-quiz__option-text {\n  padding: 12px 0 12px 12px;\n}\n.bf-quiz__options--tiles .bf-quiz__control {\n  margin: 12px 12px 12px 0;\n}\n.bf-quiz .bf-quiz__options--photos .bf-quiz__option {\n  padding: 0 16px 0 0;\n}\n.bf-quiz .bf-quiz__options--photos .bf-quiz__thumb {\n  flex: none;\n  width: 104px;\n  height: 72px;\n  margin: -1px 0 -1px -1px;\n  border-radius: var(--r);\n  object-fit: cover;\n}\n.bf-quiz__control {\n  display: grid;\n  flex: none;\n  place-items: center;\n  width: 24px;\n  height: 24px;\n  border: 1.5px solid var(--control);\n  border-radius: 6px;\n}\n.bf-quiz__control--radio {\n  border-radius: 99px;\n}\n.bf-quiz__control .bf-quiz__icon {\n  width: 20px;\n  height: 20px;\n  opacity: 0;\n}\n.bf-quiz__option[aria-checked=true] .bf-quiz__control {\n  border-color: var(--red);\n  background: var(--red);\n}\n.bf-quiz__option[aria-checked=true] .bf-quiz__control .bf-quiz__icon {\n  opacity: 1;\n}\n.bf-quiz__option[aria-checked=true] .bf-quiz__control--radio::after {\n  content: \"\";\n  width: 8px;\n  height: 8px;\n  border-radius: 99px;\n  background: var(--text);\n}\n.bf-quiz__media {\n  position: relative;\n}\n.bf-quiz .bf-quiz__photo {\n  width: 100%;\n  height: 288px;\n  border-radius: var(--r);\n  object-fit: cover;\n}\n.bf-quiz .bf-quiz__photo--mockup {\n  height: 200px;\n  border-radius: 0;\n  object-fit: contain;\n}\n@media not all and (min-width: 480px) {\n  .bf-quiz .bf-quiz__main[data-screen=\"02b\"] .bf-quiz__photo {\n    height: 184px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04b\"] .bf-quiz__photo {\n    height: 300px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06b\"] .bf-quiz__photo {\n    height: 300px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06c\"] .bf-quiz__photo {\n    height: 300px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06d\"] .bf-quiz__photo {\n    height: 300px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06e\"] .bf-quiz__photo {\n    height: 300px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"12\"] .bf-quiz__photo {\n    height: 300px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21a\"] .bf-quiz__photo {\n    height: 280px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21b\"] .bf-quiz__photo {\n    height: 280px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21c\"] .bf-quiz__photo {\n    height: 280px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21d\"] .bf-quiz__photo {\n    height: 280px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21f\"] .bf-quiz__photo {\n    height: 280px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21g\"] .bf-quiz__photo {\n    height: 280px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"11\"] .bf-quiz__photo {\n    height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24a\"] .bf-quiz__photo {\n    height: 176px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24b\"] .bf-quiz__photo {\n    height: 176px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24c\"] .bf-quiz__photo {\n    height: 176px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24d\"] .bf-quiz__photo {\n    height: 176px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24e\"] .bf-quiz__photo {\n    height: 176px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"26\"] .bf-quiz__photo {\n    height: 268px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"27\"] .bf-quiz__photo {\n    height: 122px;\n  }\n}\n.bf-quiz .bf-quiz__video .bf-quiz__photo {\n  height: auto;\n  aspect-ratio: 353/198;\n}\n.bf-quiz .bf-quiz__main[data-screen=\"27\"] .bf-quiz__media {\n  overflow: hidden;\n  border-radius: var(--r);\n  background: linear-gradient(#000, #040000 8%, #0a0001 17%, #140001 25%, #220001 33%, #3b0201 50%, #540302 66%, #6c0506 83%, #5c0202 91%, #460203) 0 0/50% 100% no-repeat, linear-gradient(#000, #040000 8%, #0a0001 17%, #140001 25%, #220001 33%, #3b0201 50%, #540302 66%, #6a0505 83%, #6b0405);\n}\n.bf-quiz .bf-quiz__main[data-screen=\"27\"] .bf-quiz__photo {\n  border-radius: 0;\n  object-fit: contain;\n  object-position: 30% 100%;\n}\n.bf-quiz .bf-quiz__photo-caption {\n  position: absolute;\n  top: 50%;\n  left: 58.4%;\n  font-size: clamp(14px, 4.1vw, 17px);\n  font-weight: 600;\n  line-height: 1.3;\n  transform: translateY(-50%);\n  white-space: pre-line;\n}\n.bf-quiz .bf-quiz__photo-caption small {\n  display: block;\n  margin-top: 2px;\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 17px;\n}\n.bf-quiz__video {\n  position: relative;\n  display: block;\n}\n.bf-quiz__play {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  display: grid;\n  place-items: center;\n  width: 72px;\n  height: 72px;\n  padding-left: 7px;\n  border-radius: 99px;\n  background: var(--red);\n  transform: translate(-50%, -50%);\n}\n.bf-quiz__play .bf-quiz__icon {\n  width: 24px;\n  height: 28px;\n  fill: currentColor;\n  stroke: none;\n}\n.bf-quiz__video-length {\n  position: absolute;\n  right: 8px;\n  bottom: 8px;\n  padding: 3px 8px;\n  border-radius: 6px;\n  background: rgba(0, 0, 0, 0.8);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 16px;\n}\n.bf-quiz__punches {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n  text-align: center;\n}\n.bf-quiz .bf-quiz__punch {\n  overflow: hidden;\n  border-radius: var(--r);\n  background: var(--card);\n}\n.bf-quiz .bf-quiz__punch figcaption {\n  padding: 8px 12px;\n  font-weight: 600;\n  line-height: 22px;\n}\n.bf-quiz .bf-quiz__punch .bf-quiz__thumb {\n  width: 100%;\n  height: 112px;\n  border-radius: var(--r);\n  object-fit: cover;\n}\n.bf-quiz__lessons {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.bf-quiz .bf-quiz__lesson {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 16px;\n  border: 1px solid var(--line);\n  border-radius: var(--r);\n  background: var(--card);\n  font-weight: 600;\n  line-height: 22px;\n}\n.bf-quiz .bf-quiz__lesson i {\n  display: grid;\n  flex: none;\n  place-items: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 99px;\n  background: var(--icon-bg);\n  font-size: 15px;\n  font-style: normal;\n  line-height: 20px;\n}\n.bf-quiz .bf-quiz__lesson:first-child {\n  border-color: var(--red);\n  background: var(--card-sel);\n}\n.bf-quiz .bf-quiz__lesson:first-child i {\n  background: var(--red);\n}\n.bf-quiz__benefits {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.bf-quiz .bf-quiz__benefit {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n}\n.bf-quiz__features {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.bf-quiz .bf-quiz__feature {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.bf-quiz__feature-icon {\n  display: grid;\n  flex: none;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 99px;\n  background: var(--red);\n}\n.bf-quiz__feature-title {\n  display: block;\n  font-weight: 600;\n  line-height: 22px;\n}\n.bf-quiz .bf-quiz__feature-caption {\n  display: block;\n  margin-top: 2px;\n  color: var(--text2);\n  font-size: 14px;\n  line-height: 18px;\n}\n.bf-quiz .bf-quiz__quote {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 16px 20px;\n  border-radius: var(--r);\n  background: #fff;\n  color: #111;\n}\n.bf-quiz__quote-mark {\n  display: block;\n}\n.bf-quiz__quote-mark .bf-quiz__icon {\n  width: 40px;\n  height: 30px;\n  fill: var(--red);\n  stroke: none;\n}\n.bf-quiz .bf-quiz__quote-text {\n  font-size: 20px;\n  font-weight: 700;\n  line-height: 26px;\n}\n.bf-quiz__quote-author {\n  display: block;\n  color: #555;\n  font-size: 14px;\n  font-style: normal;\n  line-height: 18px;\n}\n.bf-quiz__quote-name {\n  display: block;\n  margin-bottom: 2px;\n  color: #111;\n  font-size: 16px;\n  font-weight: 700;\n  line-height: 22px;\n}\n.bf-quiz__footer {\n  flex: none;\n  padding: 16px 20px calc(24px + env(safe-area-inset-bottom, 0px));\n  border-top: 1px solid var(--line);\n}\n.bf-quiz .bf-quiz__cta {\n  display: block;\n  width: 100%;\n  height: 56px;\n  border-radius: var(--r);\n  background: var(--red);\n  font-size: 18px;\n  font-weight: 700;\n  line-height: 24px;\n  text-align: center;\n}\n.bf-quiz .bf-quiz__cta:disabled {\n  background: var(--icon-bg);\n  color: var(--control);\n  cursor: default;\n}\n.bf-quiz__scroll {\n  position: absolute;\n  right: 8px;\n  width: 4px;\n  border-radius: 4px;\n  background: var(--line);\n  pointer-events: none;\n}\n.bf-quiz__scroll[hidden] {\n  display: none;\n}\n.bf-quiz__scroll i {\n  display: block;\n  border-radius: 4px;\n  background: var(--text2);\n}\n.bf-quiz .bf-quiz__title, .bf-quiz .bf-quiz__subtitle, .bf-quiz .bf-quiz__option-text, .bf-quiz .bf-quiz__chip, .bf-quiz .bf-quiz__benefit span, .bf-quiz .bf-quiz__feature-caption, .bf-quiz .bf-quiz__quote-text, .bf-quiz .bf-quiz__quote-author {\n  text-wrap: balance;\n}\n@media not all and (min-width: 900px) {\n  .bf-quiz__header {\n    height: clamp(50px, 8.6cqh, 64px);\n  }\n  .bf-quiz__header-middle {\n    gap: clamp(5px, 1cqh, 8px);\n  }\n  .bf-quiz .bf-quiz__logo {\n    width: auto;\n    height: clamp(32px, 5.5cqh, 40px);\n  }\n  .bf-quiz .bf-quiz__main {\n    gap: clamp(10px, 2.15cqh, 24px);\n    padding: clamp(10px, 2.4cqh, 24px) 20px clamp(10px, 2.1cqh, 24px);\n    scrollbar-width: none;\n  }\n  .bf-quiz .bf-quiz__main::-webkit-scrollbar {\n    display: none;\n  }\n  .bf-quiz__footer {\n    padding: clamp(8px, 1.8cqh, 16px) 20px calc(clamp(10px, 2.2cqh, 24px) + env(safe-area-inset-bottom, 0px));\n  }\n  .bf-quiz .bf-quiz__cta {\n    height: clamp(48px, 7.9cqh, 56px);\n  }\n  .bf-quiz__head {\n    gap: clamp(4px, 0.95cqh, 8px);\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__head {\n    gap: clamp(6px, 1.2cqh, 12px);\n  }\n  .bf-quiz .bf-quiz__title {\n    font-size: clamp(21px, 3.65cqh, 26px);\n    line-height: 1.24;\n  }\n  .bf-quiz .bf-quiz__subtitle {\n    font-size: clamp(15px, 2.43cqh, 17px);\n    line-height: 1.38;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__eyebrow {\n    font-size: 14px;\n    line-height: 18px;\n  }\n  .bf-quiz .bf-quiz__media {\n    display: flex;\n    flex: 0 1 auto;\n    flex-direction: column;\n    min-height: 56px;\n  }\n  .bf-quiz .bf-quiz__media .bf-quiz__photo, .bf-quiz__video {\n    flex: 0 1 auto;\n    min-height: 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21e\"] .bf-quiz__media {\n    flex: none;\n  }\n  .bf-quiz__video {\n    display: flex;\n    flex-direction: column;\n  }\n  .bf-quiz__play {\n    width: clamp(48px, 10cqh, 72px);\n    height: clamp(48px, 10cqh, 72px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02b\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04b\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06b\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06c\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06d\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06e\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"12\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21a\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21b\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21c\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21d\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21f\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21g\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"11\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24a\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24b\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24c\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24d\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24e\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"26\"] .bf-quiz__photo {\n    object-position: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"26\"] .bf-quiz__media {\n    overflow: hidden;\n    border-radius: var(--r);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"26\"] .bf-quiz__photo {\n    transform: scale(1.235);\n    transform-origin: 50% 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02a\"] .bf-quiz__media {\n    flex-basis: 288px;\n    overflow: hidden;\n    border-radius: var(--r);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02a\"] .bf-quiz__media::before {\n    content: \"\";\n    position: absolute;\n    top: -30px;\n    right: -30px;\n    bottom: -30px;\n    left: -30px;\n    background: url(\"https://conversionrate-store.github.io/a-b_images/boxingfitness/quiz/02a.jpg\") 50% 40%/cover;\n    filter: blur(18px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02a\"] .bf-quiz__photo {\n    position: absolute;\n    top: -54%;\n    left: 50%;\n    width: auto;\n    max-width: none;\n    height: 170%;\n    border-radius: 0;\n    transform: translateX(-50%);\n    -webkit-mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);\n    mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04a\"] .bf-quiz__media {\n    flex-basis: 288px;\n    overflow: hidden;\n    border-radius: var(--r);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04a\"] .bf-quiz__media::before {\n    content: \"\";\n    position: absolute;\n    top: -30px;\n    right: -30px;\n    bottom: -30px;\n    left: -30px;\n    background: url(\"https://conversionrate-store.github.io/a-b_images/boxingfitness/quiz/04a.jpg\") 50% 40%/cover;\n    filter: blur(18px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04a\"] .bf-quiz__photo {\n    position: absolute;\n    top: -18%;\n    left: 50%;\n    width: auto;\n    max-width: none;\n    height: 150%;\n    border-radius: 0;\n    transform: translateX(-50%);\n    -webkit-mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);\n    mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06a\"] .bf-quiz__media {\n    flex-basis: 288px;\n    overflow: hidden;\n    border-radius: var(--r);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06a\"] .bf-quiz__media::before {\n    content: \"\";\n    position: absolute;\n    top: -30px;\n    right: -30px;\n    bottom: -30px;\n    left: -30px;\n    background: url(\"https://conversionrate-store.github.io/a-b_images/boxingfitness/quiz/06a.jpg\") 50% 40%/cover;\n    filter: blur(18px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06a\"] .bf-quiz__photo {\n    position: absolute;\n    top: -84%;\n    left: 50%;\n    width: auto;\n    max-width: none;\n    height: 195%;\n    border-radius: 0;\n    transform: translateX(-50%);\n    -webkit-mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);\n    mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);\n  }\n  .bf-quiz__main:not(.bf-quiz__main--landing) .bf-quiz__options:not(.bf-quiz__options--tiles) {\n    padding-top: 14px;\n  }\n  .bf-quiz .bf-quiz__options:not(.bf-quiz__options--tiles) .bf-quiz__option {\n    height: 72px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"19\"] .bf-quiz__option-text {\n    line-height: 20px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"19\"] .bf-quiz__option-caption {\n    margin-top: 1px;\n    line-height: 17px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"07\"] .bf-quiz__text {\n    flex: 0 1 auto;\n    min-height: 280px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08\"] .bf-quiz__text {\n    flex: 0 1 auto;\n    min-height: 280px;\n  }\n  .bf-quiz .bf-quiz__options--tiles {\n    flex: 0 1 auto;\n    grid-template-rows: repeat(2, minmax(0, 1fr));\n    gap: clamp(8px, 1.6cqh, 12px);\n    min-height: 0;\n  }\n  .bf-quiz .bf-quiz__options--tiles .bf-quiz__option {\n    display: grid;\n    grid-template: minmax(0, var(--thumb, 190px)) auto/1fr auto;\n    align-content: start;\n    gap: 0;\n    min-height: 0;\n  }\n  .bf-quiz .bf-quiz__options--tiles .bf-quiz__thumb {\n    grid-column: 1/-1;\n    height: 100%;\n  }\n  .bf-quiz .bf-quiz__options--tiles .bf-quiz__option-text {\n    padding-block: clamp(7px, 1.6cqh, 12px);\n  }\n  .bf-quiz .bf-quiz__options--tiles .bf-quiz__control {\n    margin-block: 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"13a\"] .bf-quiz__media {\n    min-height: 260px;\n  }\n  .bf-quiz .bf-quiz__punches {\n    flex: 0 1 auto;\n    grid-template-rows: repeat(3, minmax(0, 1fr));\n    gap: clamp(8px, 1.6cqh, 12px);\n    min-height: 0;\n  }\n  .bf-quiz .bf-quiz__punch {\n    display: grid;\n    grid-template-rows: minmax(0, var(--punch, 112px)) auto;\n    min-height: 0;\n  }\n  .bf-quiz .bf-quiz__punch figcaption {\n    padding: clamp(4px, 0.9cqh, 8px);\n  }\n  .bf-quiz .bf-quiz__punch .bf-quiz__thumb {\n    height: 100%;\n  }\n  .bf-quiz__text {\n    gap: clamp(10px, 2.15cqh, 24px);\n  }\n  .bf-quiz .bf-quiz__quote {\n    gap: clamp(5px, 0.9cqh, 8px);\n    padding: clamp(12px, 2.1cqh, 16px) 18px;\n  }\n  .bf-quiz .bf-quiz__quote-mark .bf-quiz__icon {\n    width: clamp(26px, 4.6cqh, 40px);\n    height: clamp(20px, 3.4cqh, 30px);\n  }\n  .bf-quiz .bf-quiz__quote-text {\n    font-size: clamp(16px, 2.73cqh, 20px);\n    line-height: 1.33;\n  }\n  .bf-quiz .bf-quiz__quote-author {\n    font-size: 13px;\n    line-height: 17px;\n  }\n  .bf-quiz .bf-quiz__quote-name {\n    margin-bottom: 0;\n    font-size: 15px;\n    line-height: 20px;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__quote-text {\n    font-size: clamp(15px, 2.43cqh, 18px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02a\"] {\n    padding-bottom: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02a\"] .bf-quiz__text {\n    margin-top: calc(-1 * clamp(2px, 0.8cqh, 8px));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02c\"] {\n    padding-bottom: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02c\"] .bf-quiz__text {\n    margin-top: calc(-1 * clamp(2px, 0.8cqh, 8px));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02d\"] {\n    padding-bottom: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02d\"] .bf-quiz__text {\n    margin-top: calc(-1 * clamp(2px, 0.8cqh, 8px));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04a\"] {\n    padding-bottom: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04a\"] .bf-quiz__text {\n    margin-top: calc(-1 * clamp(2px, 0.8cqh, 8px));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04c\"] {\n    padding-bottom: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04c\"] .bf-quiz__text {\n    margin-top: calc(-1 * clamp(2px, 0.8cqh, 8px));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06a\"] {\n    padding-bottom: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06a\"] .bf-quiz__text {\n    margin-top: calc(-1 * clamp(2px, 0.8cqh, 8px));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] {\n    padding-bottom: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] .bf-quiz__text {\n    margin-top: calc(-1 * clamp(2px, 0.8cqh, 8px));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] .bf-quiz__quote {\n    gap: clamp(8px, 1.5cqh, 14px);\n    padding: clamp(14px, 2.7cqh, 24px) 20px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] .bf-quiz__quote .bf-quiz__quote-mark .bf-quiz__icon {\n    width: clamp(36px, 6.4cqh, 60px);\n    height: clamp(27px, 4.8cqh, 45px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] .bf-quiz__quote .bf-quiz__quote-text {\n    font-size: clamp(18px, 3.5cqh, 26px);\n    line-height: 1.35;\n  }\n  .bf-quiz__benefits {\n    gap: clamp(6px, 1.4cqh, 12px);\n  }\n  .bf-quiz .bf-quiz__benefit {\n    line-height: 24px;\n  }\n  .bf-quiz .bf-quiz__main--offer {\n    padding-bottom: 12px;\n  }\n  .bf-quiz__features {\n    gap: clamp(7px, 1.45cqh, 16px);\n  }\n  .bf-quiz__feature-icon {\n    width: clamp(34px, 5.5cqh, 40px);\n    height: clamp(34px, 5.5cqh, 40px);\n  }\n  .bf-quiz__feature-icon .bf-quiz__icon {\n    width: 22px;\n    height: 22px;\n  }\n  .bf-quiz__feature-title {\n    font-size: 16px;\n    line-height: 20px;\n  }\n  .bf-quiz .bf-quiz__feature-caption {\n    margin-top: 1px;\n    font-size: 13px;\n    line-height: 17px;\n  }\n  .bf-quiz__chips {\n    flex-flow: row wrap;\n    justify-content: center;\n    gap: 6px;\n  }\n  .bf-quiz .bf-quiz__chip {\n    gap: 5px;\n    padding: 6px 10px;\n    font-size: 13px;\n    line-height: 17px;\n  }\n  .bf-quiz__lessons {\n    gap: clamp(5px, 1cqh, 8px);\n  }\n  .bf-quiz .bf-quiz__lesson {\n    padding: clamp(5px, 1.5cqh, 12px) 14px;\n  }\n  .bf-quiz .bf-quiz__lesson i {\n    width: 32px;\n    height: 32px;\n  }\n  .bf-quiz .bf-quiz__main--landing .bf-quiz__subtitle {\n    font-size: 18px;\n    line-height: 1.3;\n  }\n  .bf-quiz .bf-quiz__main--landing {\n    gap: 0;\n    padding: clamp(14px, 3cqh, 36px) 8px clamp(14px, 2.6cqh, 24px);\n  }\n  .bf-quiz .bf-quiz__portrait {\n    flex: 0 1 344px;\n    min-height: 198px;\n  }\n  .bf-quiz .bf-quiz__portrait .bf-quiz__photo {\n    flex: 1;\n    width: auto;\n    min-height: 0;\n  }\n  .bf-quiz .bf-quiz__portrait .bf-quiz__followers {\n    flex: none;\n  }\n  .bf-quiz .bf-quiz__main--landing .bf-quiz__head {\n    gap: clamp(6px, 1.4cqh, 12px);\n    padding: clamp(12px, 3cqh, 28px) 0 clamp(14px, 3.6cqh, 36px);\n  }\n}\n@media (min-width: 480px) {\n  .bf-quiz .bf-quiz__main > * {\n    width: 100%;\n    max-width: 440px;\n    margin-inline: auto;\n  }\n  .bf-quiz .bf-quiz__cta {\n    max-width: 440px;\n    margin: 0 auto;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02b\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.9184782609;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04b\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.1766666667;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06b\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.1766666667;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06c\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.1766666667;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06d\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.1766666667;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06e\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.1766666667;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"12\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.1766666667;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21a\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.2607142857;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21b\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.2607142857;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21c\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.2607142857;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21d\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.2607142857;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21f\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.2607142857;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21g\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.2607142857;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"11\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.4708333333;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24a\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 2.0056818182;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24b\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 2.0056818182;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24c\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 2.0056818182;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24d\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 2.0056818182;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24e\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 2.0056818182;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"26\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 1.3171641791;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"27\"] .bf-quiz__photo {\n    height: auto;\n    aspect-ratio: 2.893442623;\n  }\n  .bf-quiz__options--tiles {\n    --thumb: 240px;\n  }\n  .bf-quiz__punches {\n    --punch: 140px;\n  }\n  .bf-quiz .bf-quiz__main--landing {\n    padding-inline: 20px;\n  }\n  .bf-quiz .bf-quiz__main--landing .bf-quiz__options {\n    padding: 0;\n  }\n}\n@media (min-width: 900px) {\n  .bf-quiz__scroll {\n    display: none;\n  }\n  .bf-quiz__header {\n    height: 72px;\n    padding: 0 24px;\n  }\n  .bf-quiz .bf-quiz__logo {\n    width: 75px;\n    height: 46px;\n  }\n  .bf-quiz .bf-quiz__main {\n    gap: 32px;\n    padding: 48px 40px;\n  }\n  .bf-quiz .bf-quiz__main > * {\n    max-width: 480px;\n  }\n  .bf-quiz__head {\n    gap: 12px;\n  }\n  .bf-quiz .bf-quiz__title {\n    font-size: 36px;\n    line-height: 44px;\n  }\n  .bf-quiz .bf-quiz__subtitle {\n    font-size: 18px;\n    line-height: 26px;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__eyebrow {\n    font-size: 16px;\n    line-height: 26px;\n  }\n  .bf-quiz .bf-quiz__option:hover:not([aria-checked=true]) {\n    border-color: var(--control);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"09\"] > * {\n    max-width: 760px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"09\"] .bf-quiz__options {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"10\"] > * {\n    max-width: 760px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"10\"] .bf-quiz__options {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"15\"] > * {\n    max-width: 760px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"15\"] .bf-quiz__options {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"20\"] > * {\n    max-width: 760px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"20\"] .bf-quiz__options {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"07\"] .bf-quiz__head {\n    max-width: 760px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"07\"] .bf-quiz__text {\n    max-width: 880px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08\"] .bf-quiz__head {\n    max-width: 760px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08\"] .bf-quiz__text {\n    max-width: 880px;\n  }\n  .bf-quiz .bf-quiz__options--tiles {\n    grid-template-columns: repeat(4, 1fr);\n    gap: 16px;\n  }\n  .bf-quiz .bf-quiz__options--tiles .bf-quiz__thumb {\n    height: auto;\n    aspect-ratio: 169/190;\n  }\n  .bf-quiz .bf-quiz__punch .bf-quiz__thumb {\n    height: auto;\n    aspect-ratio: 171/112;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"12\"], .bf-quiz .bf-quiz__main[data-screen=\"11\"], .bf-quiz .bf-quiz__main--insert, .bf-quiz .bf-quiz__main--offer {\n    display: grid;\n    grid-template-columns: minmax(0, min(520px, (100% - 64px) * 0.52)) minmax(0, min(480px, (100% - 64px) * 0.48));\n    grid-template-rows: 1fr auto auto 1fr;\n    justify-content: center;\n    gap: 0 64px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"12\"] > *, .bf-quiz .bf-quiz__main[data-screen=\"11\"] > *, .bf-quiz .bf-quiz__main--insert > *, .bf-quiz .bf-quiz__main--offer > * {\n    max-width: none;\n    margin: 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"12\"] > .bf-quiz__media, .bf-quiz .bf-quiz__main[data-screen=\"11\"] > .bf-quiz__media, .bf-quiz .bf-quiz__main--insert > .bf-quiz__media, .bf-quiz .bf-quiz__main--offer > .bf-quiz__media {\n    grid-area: 1/1/-1/2;\n    align-self: center;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"12\"] > .bf-quiz__head, .bf-quiz .bf-quiz__main[data-screen=\"11\"] > .bf-quiz__head, .bf-quiz .bf-quiz__main--insert > .bf-quiz__head, .bf-quiz .bf-quiz__main--offer > .bf-quiz__head {\n    grid-area: 2/2;\n    align-items: flex-start;\n    text-align: left;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"12\"] > .bf-quiz__text, .bf-quiz .bf-quiz__main[data-screen=\"11\"] > .bf-quiz__text, .bf-quiz .bf-quiz__main--insert > .bf-quiz__text, .bf-quiz .bf-quiz__main--offer > .bf-quiz__text {\n    grid-area: 3/2;\n    gap: 28px;\n    margin: 28px 0 0;\n  }\n  .bf-quiz__chips {\n    flex-flow: row wrap;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02b\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04b\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06b\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06c\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06d\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06e\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"12\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21a\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21b\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21c\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21d\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21f\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21g\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"11\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24a\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24b\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24c\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24d\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24e\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"26\"] .bf-quiz__photo {\n    max-height: calc(100vh - 300px);\n    max-height: calc(100dvh - 300px);\n    min-height: 240px;\n  }\n  .bf-quiz .bf-quiz__main--offer[data-screen=\"24a\"] .bf-quiz__photo {\n    aspect-ratio: 4/3;\n  }\n  .bf-quiz .bf-quiz__main--offer[data-screen=\"24b\"] .bf-quiz__photo {\n    aspect-ratio: 4/3;\n  }\n  .bf-quiz .bf-quiz__main--offer[data-screen=\"24c\"] .bf-quiz__photo {\n    aspect-ratio: 4/3;\n  }\n  .bf-quiz .bf-quiz__main--offer[data-screen=\"24d\"] .bf-quiz__photo {\n    aspect-ratio: 4/3;\n  }\n  .bf-quiz .bf-quiz__main--offer[data-screen=\"24e\"] .bf-quiz__photo {\n    aspect-ratio: 4/3;\n  }\n  .bf-quiz .bf-quiz__main--offer[data-screen=\"26\"] .bf-quiz__photo {\n    aspect-ratio: 4/3;\n  }\n  .bf-quiz .bf-quiz__main--insert[data-screen=\"02b\"] .bf-quiz__photo {\n    aspect-ratio: 1.5215517241;\n  }\n  .bf-quiz .bf-quiz__media .bf-quiz__photo--mockup {\n    width: 100%;\n    height: auto;\n    max-height: calc(100vh - 280px);\n    max-height: calc(100dvh - 280px);\n  }\n  .bf-quiz .bf-quiz__photo-caption {\n    font-size: 24px;\n    line-height: 30px;\n  }\n  .bf-quiz .bf-quiz__photo-caption small {\n    font-size: 17px;\n    line-height: 22px;\n  }\n  .bf-quiz__punches {\n    grid-template-columns: repeat(3, 1fr);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02a\"] {\n    grid-template-columns: minmax(0, min(460px, (100% - 64px) * 0.4893617021)) minmax(0, min(480px, (100% - 64px) * 0.5106382979));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02c\"] {\n    grid-template-columns: minmax(0, min(460px, (100% - 64px) * 0.4893617021)) minmax(0, min(480px, (100% - 64px) * 0.5106382979));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02d\"] {\n    grid-template-columns: minmax(0, min(460px, (100% - 64px) * 0.4893617021)) minmax(0, min(480px, (100% - 64px) * 0.5106382979));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04a\"] {\n    grid-template-columns: minmax(0, min(460px, (100% - 64px) * 0.4893617021)) minmax(0, min(480px, (100% - 64px) * 0.5106382979));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04c\"] {\n    grid-template-columns: minmax(0, min(460px, (100% - 64px) * 0.4893617021)) minmax(0, min(480px, (100% - 64px) * 0.5106382979));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06a\"] {\n    grid-template-columns: minmax(0, min(460px, (100% - 64px) * 0.4893617021)) minmax(0, min(480px, (100% - 64px) * 0.5106382979));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] {\n    grid-template-columns: minmax(0, min(460px, (100% - 64px) * 0.4893617021)) minmax(0, min(480px, (100% - 64px) * 0.5106382979));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] {\n    grid-template-columns: minmax(0, min(560px, (100% - 64px) * 0.5384615385)) minmax(0, min(480px, (100% - 64px) * 0.4615384615));\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02a\"] .bf-quiz__photo {\n    height: min(520px, 100vh - 270px);\n    height: min(520px, 100dvh - 270px);\n    min-height: 280px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02c\"] .bf-quiz__photo {\n    height: min(520px, 100vh - 270px);\n    height: min(520px, 100dvh - 270px);\n    min-height: 280px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02d\"] .bf-quiz__photo {\n    height: min(520px, 100vh - 270px);\n    height: min(520px, 100dvh - 270px);\n    min-height: 280px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04a\"] .bf-quiz__photo {\n    height: min(520px, 100vh - 270px);\n    height: min(520px, 100dvh - 270px);\n    min-height: 280px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04c\"] .bf-quiz__photo {\n    height: min(520px, 100vh - 270px);\n    height: min(520px, 100dvh - 270px);\n    min-height: 280px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06a\"] .bf-quiz__photo {\n    height: min(520px, 100vh - 270px);\n    height: min(520px, 100dvh - 270px);\n    min-height: 280px;\n  }\n  .bf-quiz .bf-quiz__quote {\n    gap: 14px;\n    padding: 28px 32px;\n  }\n  .bf-quiz .bf-quiz__quote-mark .bf-quiz__icon {\n    width: 36px;\n    height: 27px;\n  }\n  .bf-quiz .bf-quiz__quote-text {\n    color: #222;\n    font-size: 20px;\n    font-weight: 500;\n    line-height: 30px;\n  }\n  .bf-quiz .bf-quiz__quote-author {\n    margin-top: 2px;\n    line-height: 20px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] .bf-quiz__quote {\n    gap: 16px;\n    padding: 32px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] .bf-quiz__quote .bf-quiz__quote-mark .bf-quiz__icon {\n    width: 44px;\n    height: 33px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] .bf-quiz__quote .bf-quiz__quote-text {\n    font-size: 24px;\n    line-height: 34px;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__quote {\n    gap: 10px;\n    padding: 20px 24px;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__quote .bf-quiz__quote-mark .bf-quiz__icon {\n    width: 28px;\n    height: 21px;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__quote .bf-quiz__quote-text {\n    font-size: 18px;\n    line-height: 26px;\n  }\n  .bf-quiz__footer {\n    padding: 16px 24px calc(16px + env(safe-area-inset-bottom, 0px));\n  }\n  .bf-quiz .bf-quiz__cta {\n    max-width: 400px;\n  }\n  .bf-quiz .bf-quiz__cta:not(:disabled):hover {\n    background: #c90707;\n  }\n  .bf-quiz .bf-quiz__main--landing {\n    display: grid;\n    grid-template: \"head photo\" auto \"ages photo\" auto/minmax(0, 540px) minmax(0, 500px);\n    align-content: center;\n    align-content: safe center;\n    justify-content: center;\n    gap: 32px 40px;\n    padding: 0 40px;\n  }\n  .bf-quiz .bf-quiz__main--landing > * {\n    max-width: none;\n    margin: 0;\n  }\n  .bf-quiz .bf-quiz__main--landing .bf-quiz__head {\n    grid-area: head;\n    align-items: flex-start;\n    gap: 16px;\n    padding: 0;\n    text-align: left;\n  }\n  .bf-quiz .bf-quiz__main--landing .bf-quiz__title {\n    font-size: 42px;\n    line-height: 50px;\n  }\n  .bf-quiz .bf-quiz__main--landing .bf-quiz__subtitle {\n    max-width: none;\n    font-size: 20px;\n    line-height: 28px;\n  }\n  .bf-quiz .bf-quiz__main--landing .bf-quiz__options {\n    grid-area: ages;\n    align-content: start;\n    gap: 16px;\n  }\n  .bf-quiz .bf-quiz__portrait {\n    grid-area: photo;\n    justify-content: center;\n    gap: 12px;\n    height: 0;\n    min-height: 100%;\n  }\n  .bf-quiz .bf-quiz__portrait .bf-quiz__photo {\n    width: min(500px, 100%, 100vh - 180px);\n    width: min(500px, 100%, 100dvh - 180px);\n  }\n  .bf-quiz .bf-quiz__portrait .bf-quiz__followers {\n    width: 241px;\n  }\n}\n@media (min-width: 900px) and (max-height: 720px) {\n  .bf-quiz__header {\n    height: 60px;\n  }\n  .bf-quiz .bf-quiz__logo {\n    width: 68px;\n    height: 42px;\n  }\n  .bf-quiz .bf-quiz__main {\n    padding: 20px 40px;\n  }\n  .bf-quiz .bf-quiz__main--question {\n    gap: 20px;\n  }\n  .bf-quiz__footer {\n    padding: 12px 24px calc(12px + env(safe-area-inset-bottom, 0px));\n  }\n  .bf-quiz .bf-quiz__cta {\n    height: 52px;\n  }\n  .bf-quiz .bf-quiz__title {\n    font-size: 30px;\n    line-height: 36px;\n  }\n  .bf-quiz__head {\n    gap: 8px;\n  }\n  .bf-quiz .bf-quiz__subtitle {\n    font-size: 17px;\n    line-height: 24px;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__eyebrow {\n    line-height: 24px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02a\"] > .bf-quiz__text {\n    gap: 18px;\n    margin-top: 18px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02c\"] > .bf-quiz__text {\n    gap: 18px;\n    margin-top: 18px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02d\"] > .bf-quiz__text {\n    gap: 18px;\n    margin-top: 18px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04a\"] > .bf-quiz__text {\n    gap: 18px;\n    margin-top: 18px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04c\"] > .bf-quiz__text {\n    gap: 18px;\n    margin-top: 18px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06a\"] > .bf-quiz__text {\n    gap: 18px;\n    margin-top: 18px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] > .bf-quiz__text {\n    gap: 18px;\n    margin-top: 18px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"11\"] > .bf-quiz__text {\n    gap: 18px;\n    margin-top: 18px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"12\"] > .bf-quiz__text {\n    gap: 18px;\n    margin-top: 18px;\n  }\n  .bf-quiz .bf-quiz__main--insert > .bf-quiz__text {\n    gap: 18px;\n    margin-top: 18px;\n  }\n  .bf-quiz .bf-quiz__main--offer > .bf-quiz__text {\n    margin-top: 12px;\n  }\n  .bf-quiz__options {\n    gap: 8px;\n  }\n  .bf-quiz .bf-quiz__option {\n    min-height: 60px;\n    padding-block: 8px;\n  }\n  .bf-quiz .bf-quiz__options--photos .bf-quiz__option {\n    height: 60px;\n    padding-block: 0;\n  }\n  .bf-quiz .bf-quiz__options--photos .bf-quiz__thumb {\n    height: 60px;\n  }\n  .bf-quiz .bf-quiz__quote {\n    gap: 12px;\n    padding: 20px 28px;\n  }\n  .bf-quiz .bf-quiz__quote-mark .bf-quiz__icon {\n    width: 32px;\n    height: 24px;\n  }\n  .bf-quiz .bf-quiz__quote-text {\n    font-size: 18px;\n    line-height: 26px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] .bf-quiz__quote {\n    gap: 14px;\n    padding: 28px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] .bf-quiz__quote .bf-quiz__quote-text {\n    font-size: 22px;\n    line-height: 31px;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__text {\n    gap: 12px;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__features {\n    gap: 8px;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__quote {\n    gap: 8px;\n    padding: 14px 24px;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__quote .bf-quiz__quote-text {\n    font-size: 17px;\n    line-height: 24px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02a\"] .bf-quiz__photo {\n    height: calc(100vh - 180px);\n    height: calc(100dvh - 180px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02c\"] .bf-quiz__photo {\n    height: calc(100vh - 180px);\n    height: calc(100dvh - 180px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02d\"] .bf-quiz__photo {\n    height: calc(100vh - 180px);\n    height: calc(100dvh - 180px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04a\"] .bf-quiz__photo {\n    height: calc(100vh - 180px);\n    height: calc(100dvh - 180px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04c\"] .bf-quiz__photo {\n    height: calc(100vh - 180px);\n    height: calc(100dvh - 180px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06a\"] .bf-quiz__photo {\n    height: calc(100vh - 180px);\n    height: calc(100dvh - 180px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02b\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04b\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06b\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06c\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06d\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06e\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"12\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21a\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21b\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21c\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21d\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21f\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"21g\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"11\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24a\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24b\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24c\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24d\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"24e\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"26\"] .bf-quiz__photo {\n    max-height: calc(100vh - 190px);\n    max-height: calc(100dvh - 190px);\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"07\"] .bf-quiz__text {\n    max-width: 760px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08\"] .bf-quiz__text {\n    max-width: 760px;\n  }\n  .bf-quiz .bf-quiz__options--tiles .bf-quiz__option {\n    padding: 0;\n    min-height: 0;\n  }\n  .bf-quiz .bf-quiz__options--tiles .bf-quiz__thumb {\n    aspect-ratio: 1;\n  }\n  .bf-quiz .bf-quiz__options--tiles .bf-quiz__option-text {\n    padding-block: 8px;\n  }\n  .bf-quiz .bf-quiz__options--tiles .bf-quiz__control {\n    margin-block: 8px;\n  }\n  .bf-quiz__features {\n    gap: 10px;\n  }\n  .bf-quiz__feature-icon {\n    width: 36px;\n    height: 36px;\n  }\n  .bf-quiz .bf-quiz__main--landing {\n    row-gap: 20px;\n    padding: 0 40px;\n  }\n  .bf-quiz .bf-quiz__main--landing .bf-quiz__head {\n    gap: 8px;\n  }\n  .bf-quiz .bf-quiz__main--landing .bf-quiz__title {\n    font-size: 38px;\n    line-height: 46px;\n  }\n  .bf-quiz .bf-quiz__main--landing .bf-quiz__options {\n    gap: 10px;\n  }\n}\n@media (min-width: 900px) and (max-height: 565px) {\n  .bf-quiz .bf-quiz__main[data-screen=\"09\"] {\n    gap: 14px;\n    padding-block: 14px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"09\"] .bf-quiz__option {\n    min-height: 50px;\n    padding-block: 5px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"09\"] .bf-quiz__options--photos .bf-quiz__option {\n    height: 50px;\n    padding-block: 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"09\"] .bf-quiz__thumb {\n    height: 50px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"10\"] {\n    gap: 14px;\n    padding-block: 14px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"10\"] .bf-quiz__option {\n    min-height: 50px;\n    padding-block: 5px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"10\"] .bf-quiz__options--photos .bf-quiz__option {\n    height: 50px;\n    padding-block: 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"10\"] .bf-quiz__thumb {\n    height: 50px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"15\"] {\n    gap: 14px;\n    padding-block: 14px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"15\"] .bf-quiz__option {\n    min-height: 50px;\n    padding-block: 5px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"15\"] .bf-quiz__options--photos .bf-quiz__option {\n    height: 50px;\n    padding-block: 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"15\"] .bf-quiz__thumb {\n    height: 50px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"20\"] {\n    gap: 14px;\n    padding-block: 14px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"20\"] .bf-quiz__option {\n    min-height: 50px;\n    padding-block: 5px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"20\"] .bf-quiz__options--photos .bf-quiz__option {\n    height: 50px;\n    padding-block: 0;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"20\"] .bf-quiz__thumb {\n    height: 50px;\n  }\n  .bf-quiz .bf-quiz__main--offer {\n    padding-block: 12px;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__features {\n    gap: 6px;\n  }\n  .bf-quiz .bf-quiz__main--insert > .bf-quiz__text {\n    gap: 12px;\n    margin-top: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02a\"] > .bf-quiz__text {\n    gap: 12px;\n    margin-top: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02c\"] > .bf-quiz__text {\n    gap: 12px;\n    margin-top: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02d\"] > .bf-quiz__text {\n    gap: 12px;\n    margin-top: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04a\"] > .bf-quiz__text {\n    gap: 12px;\n    margin-top: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04c\"] > .bf-quiz__text {\n    gap: 12px;\n    margin-top: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06a\"] > .bf-quiz__text {\n    gap: 12px;\n    margin-top: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] > .bf-quiz__text {\n    gap: 12px;\n    margin-top: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"11\"] > .bf-quiz__text {\n    gap: 12px;\n    margin-top: 12px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"12\"] > .bf-quiz__text {\n    gap: 12px;\n    margin-top: 12px;\n  }\n  .bf-quiz .bf-quiz__quote, .bf-quiz .bf-quiz__main--offer .bf-quiz__quote {\n    gap: 8px;\n    padding: 14px 24px;\n  }\n  .bf-quiz .bf-quiz__quote-mark .bf-quiz__icon, .bf-quiz .bf-quiz__main--offer .bf-quiz__quote-mark .bf-quiz__icon {\n    width: 26px;\n    height: 20px;\n  }\n  .bf-quiz .bf-quiz__quote-text, .bf-quiz .bf-quiz__main--offer .bf-quiz__quote .bf-quiz__quote-text {\n    font-size: 16px;\n    line-height: 23px;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__quote {\n    position: relative;\n    padding-block: 12px;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__quote .bf-quiz__quote-mark {\n    position: absolute;\n    top: 14px;\n    right: 24px;\n  }\n  .bf-quiz .bf-quiz__main--offer .bf-quiz__quote .bf-quiz__quote-text {\n    padding-right: 40px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] .bf-quiz__quote {\n    gap: 12px;\n    padding: 22px 24px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] .bf-quiz__quote .bf-quiz__quote-text {\n    font-size: 20px;\n    line-height: 28px;\n  }\n}\n@media (min-width: 900px) and (max-width: 1099px) {\n  .bf-quiz .bf-quiz__main {\n    padding-inline: 28px;\n  }\n  .bf-quiz .bf-quiz__title {\n    font-size: 27px;\n    line-height: 34px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02a\"] {\n    grid-template-columns: minmax(0, 400px) 430px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02c\"] {\n    grid-template-columns: minmax(0, 400px) 430px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"02d\"] {\n    grid-template-columns: minmax(0, 400px) 430px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04a\"] {\n    grid-template-columns: minmax(0, 400px) 430px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"04c\"] {\n    grid-template-columns: minmax(0, 400px) 430px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"06a\"] {\n    grid-template-columns: minmax(0, 400px) 430px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"08.1\"] {\n    grid-template-columns: minmax(0, 400px) 430px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"11\"] {\n    grid-template-columns: minmax(0, 400px) 430px;\n  }\n  .bf-quiz .bf-quiz__main[data-screen=\"12\"] {\n    grid-template-columns: minmax(0, 400px) 430px;\n  }\n  .bf-quiz .bf-quiz__main--insert[data-screen], .bf-quiz .bf-quiz__main--offer[data-screen], .bf-quiz .bf-quiz__main[data-screen=\"11\"], .bf-quiz .bf-quiz__main[data-screen=\"12\"] {\n    grid-template-columns: minmax(0, 400px) 430px;\n    column-gap: 40px;\n  }\n  .bf-quiz__chips {\n    gap: 6px;\n  }\n  .bf-quiz .bf-quiz__chip {\n    gap: 4px;\n    padding: 6px 9px;\n    font-size: 12px;\n  }\n  .bf-quiz .bf-quiz__punch figcaption {\n    padding-inline: 4px;\n    font-size: 13px;\n    white-space: nowrap;\n  }\n  .bf-quiz .bf-quiz__photo-caption {\n    font-size: 19px;\n    line-height: 24px;\n  }\n  .bf-quiz .bf-quiz__photo-caption small {\n    font-size: 14px;\n    line-height: 18px;\n  }\n  .bf-quiz .bf-quiz__main--landing {\n    grid-template-columns: minmax(0, 460px) minmax(0, 400px);\n    column-gap: 24px;\n    padding-inline: 40px;\n  }\n  .bf-quiz .bf-quiz__main--landing .bf-quiz__title {\n    font-size: 33px;\n    line-height: 41px;\n  }\n}\n@media not all and (min-width: 900px) {\n  @container (max-height: 480px) {\n    .bf-quiz .bf-quiz__media {\n      min-height: 180px;\n    }\n  }\n}\n@media not all and (min-width: 900px) {\n  @container (max-height: 590px) {\n    .bf-quiz .bf-quiz__main[data-screen=\"24a\"] {\n      gap: 20px;\n    }\n    .bf-quiz .bf-quiz__main[data-screen=\"24a\"] .bf-quiz__media {\n      display: none;\n    }\n    .bf-quiz .bf-quiz__main[data-screen=\"24b\"] {\n      gap: 20px;\n    }\n    .bf-quiz .bf-quiz__main[data-screen=\"24b\"] .bf-quiz__media {\n      display: none;\n    }\n    .bf-quiz .bf-quiz__main[data-screen=\"24c\"] {\n      gap: 20px;\n    }\n    .bf-quiz .bf-quiz__main[data-screen=\"24c\"] .bf-quiz__media {\n      display: none;\n    }\n    .bf-quiz .bf-quiz__main[data-screen=\"24d\"] {\n      gap: 20px;\n    }\n    .bf-quiz .bf-quiz__main[data-screen=\"24d\"] .bf-quiz__media {\n      display: none;\n    }\n    .bf-quiz .bf-quiz__main[data-screen=\"24e\"] {\n      gap: 20px;\n    }\n    .bf-quiz .bf-quiz__main[data-screen=\"24e\"] .bf-quiz__media {\n      display: none;\n    }\n    .bf-quiz .bf-quiz__main--offer .bf-quiz__quote {\n      position: relative;\n    }\n    .bf-quiz .bf-quiz__main--offer .bf-quiz__quote-mark {\n      position: absolute;\n      right: 16px;\n      bottom: 14px;\n    }\n  }\n}\n", t = (e, t, n, r = "") => {
		window.dataLayer = window.dataLayer || [], window.dataLayer.push({
			event: "event-to-ga4",
			event_name: e,
			event_desc: t,
			event_type: n,
			event_loc: r
		}), i(`Event: ${e} | ${t} | ${n} | ${r}`, "success");
	}, n = (e) => new Promise((t) => {
		let n = document.querySelector(e);
		n && t(n);
		let r = new MutationObserver(() => {
			let n = document.querySelector(e);
			n && (t(n), r.disconnect());
		});
		r.observe(document.documentElement, {
			childList: !0,
			subtree: !0
		});
	}), r = ({ name: e, dev: n }) => {
		let r = e.toLowerCase().replace(/\s/g, "_");
		t(`${r}_started`, `Experiment ${e} started`, "other", r), console.log(`%c EXP: ${e} (DEV: ${n})`, "background: #3498eb; color: #fccf3a; font-size: 20px; font-weight: bold;");
	}, i = (e, t = "info") => {
		let n;
		switch (t) {
			case "info":
				n = "color: #3498db;";
				break;
			case "warn":
				n = "color: #f39c12;";
				break;
			case "error":
				n = "color: #e74c3c;";
				break;
			case "success":
				n = "color: #2ecc71;";
				break;
		}
		console.log(`%c>>> ${e}`, `${n} font-size: 16px; font-weight: 600`);
	}, a = "boxingfitness_quiz_state", o = "https://conversionrate-store.github.io/a-b_images/boxingfitness/quiz/", s = [
		"Your profile",
		"Your level",
		"Your lifestyle",
		"Getting started"
	], c = (e, t, n, r) => ({
		src: e,
		width: t,
		height: n,
		...r && { position: r }
	}), l = c("logo.png", 195, 120), u = c("followers.webp", 723, 146), d = (e, t, n, r) => ({
		value: e,
		label: t,
		...n && { icon: n },
		...r && { caption: r }
	}), f = (e, t, n) => ({
		value: t,
		label: n,
		image: `${e}-${t}.jpg`
	}), p = (e, t, n = {}) => ({
		kind: "question",
		layout: "list",
		title: e,
		options: t,
		...n
	}), m = (e, t) => ({
		kind: "insert",
		title: e,
		...t
	}), h = (...e) => e.map((e) => ({
		icon: "check",
		text: e
	})), g = (e, t, n) => ({
		icon: e,
		title: t,
		caption: n
	}), _ = (e, t, n) => ({
		kind: "offer",
		eyebrow: `What you’ll get, ${e} of 4`,
		title: t,
		...n
	}), v = {
		"01": {
			kind: "landing",
			eyebrow: "SHADOW BOXING ACADEMY",
			title: "Learn to box at home\nwith an Olympic medalist",
			subtitle: "Choose your age to start",
			image: c("01.jpg", 1e3, 1e3),
			options: [
				d("18-29", "18–29"),
				d("30-39", "30–39"),
				d("40-49", "40–49"),
				d("50+", "50+")
			]
		},
		"02a": m("Get fitter and more\nconfident at home", {
			image: c("02a.jpg", 690, 950, "50% 75%"),
			quote: {
				text: "It’s made me feel more confident and fitter.",
				name: "Callem Aronsen",
				role: "Shadowboxing Academy student"
			}
		}),
		"02b": m("In your 30s?\nYou’re not starting late.", {
			image: c("02b.jpg", 900, 600),
			quote: {
				text: "I have recently started learning boxing and really a late starter in this sport (I’m 36) but have been really impressed with the basics and techniques that you share.",
				name: "ink.by.inch",
				role: "Follows Tony on Instagram"
			}
		}),
		"02c": m("In your 40s?\nSo is your coach.", {
			image: c("02c.jpg", 1059, 864, "75% 0"),
			quote: {
				text: "I’m 41 years old with three young kids. I get it… Staying fit is hard.",
				name: "Tony Jeffries",
				role: "Your coach"
			}
		}),
		"02d": m("Built for any age.\nAsk Gunter, he’s 71.", {
			image: c("02d.jpg", 1059, 780, "26% 50%"),
			quote: {
				text: "I’m 71 years old, and what I love about this programme is that it’s geared for any age, whether you’re young or older.",
				name: "Gunter Bauer",
				role: "Shadowboxing Academy student"
			}
		}),
		"03": p("Have you ever boxed before?", [
			d("never", "Never", "l1", "I’m starting from zero"),
			d("little", "A little", "l2", "I know a few punches"),
			d("regular", "Yes", "l3", "I train regularly")
		]),
		"04a": m("Start with the basics", {
			subtitle: "Stance first, then one punch at a time.",
			image: c("04a.jpg", 690, 950, "50% 34%"),
			quote: {
				text: "As a beginner, I found it fantastic and super fun, with\xA0a very good breakdown of all the basic boxing combos and movements.",
				name: "Marcos Luis",
				role: "Shadowboxing Academy student"
			}
		}),
		"04b": m("Turn a few punches\ninto real technique", {
			subtitle: "You’ll fix bad habits before they stick, then build proper combinations.",
			image: c("04b.jpg", 900, 721),
			benefits: h("Your ideal punching method", "Common mistakes to avoid", "Footwork and head movement")
		}),
		"04c": m("Learn the simple\ntechniques Tony used to\nprepare for the Olympics", {
			subtitle: "They helped Dan win his final.",
			image: c("04c.jpg", 601, 510),
			quote: {
				text: "It cleaned up some bad habits I’d developed over time, and the workouts were beneficial.",
				name: "Dan Walsh",
				role: "Competitive boxer"
			}
		}),
		"05": p("What’s your main goal?", [
			d("fit", "Get fit and lose weight", "flame"),
			d("skills", "Learn real boxing skills", "fist"),
			d("conf", "Feel more confident", "shieldc"),
			d("stress", "Relieve stress", "wind"),
			d("all", "All of the above", "star")
		]),
		"05.1": p("How much would\nyou like to lose?", [
			d("10", "Up to 10 lbs"),
			d("20", "10–20 lbs"),
			d("20p", "More than 20 lbs"),
			d("na", "It’s not about the number")
		]),
		"06a": m("Burn calories\nwithout a treadmill", {
			subtitle: "Legs, core, shoulders, arms and cardio in one session, starting from 20 minutes.",
			image: c("06a.jpg", 690, 950, "50% 95%"),
			quote: {
				text: "I dropped 70 pounds mostly honestly doing shadow boxing.",
				name: "Kai Mortensen",
				role: "Individual result, yours will also depend on what you eat"
			}
		}),
		"06b": m("Learn to box the right way", {
			subtitle: "55+ technique videos take you from your stance to full combinations.",
			image: c("06b.jpg", 900, 721),
			benefits: h("Every punch, step by step", "Footwork and defence", "Combinations and feints")
		}),
		"06c": m("Feel like you could\nhandle yourself", {
			subtitle: "You don’t just get fit. You learn a skill that stays with you.",
			image: c("06c.jpg", 900, 721),
			benefits: h("Learn in private, at your own pace", "A skill you can keep improving")
		}),
		"06d": m("Switch off,\nstarting from 20 minutes", {
			subtitle: "Tony calls the round, you follow. It keeps your head on the next punch, not on work.",
			image: c("06d.jpg", 900, 721),
			benefits: h("Tony coaches you in real time", "Train any time, even late at night")
		}),
		"06e": m("One workout covers all of it", {
			subtitle: "Shadowboxing trains your body and your skills at the same time.",
			image: c("06e.jpg", 900, 721),
			benefits: [
				{
					icon: "flame",
					text: "Full-body fitness"
				},
				{
					icon: "fist",
					text: "Real boxing skills"
				},
				{
					icon: "shieldc",
					text: "More confidence"
				}
			]
		}),
		"07": p("How would you\ndescribe your build?", [
			f("07", "slim", "Slim"),
			f("07", "average", "Average"),
			f("07", "athletic", "Athletic"),
			f("07", "heavier", "Heavier")
		], {
			layout: "tiles",
			subtitle: "There’s no wrong answer"
		}),
		"08": p("What’s your\nbody goal?", [
			f("08", "leaner", "Leaner"),
			f("08", "toned", "Toned"),
			f("08", "muscular", "Muscular"),
			f("08", "fitter", "Just fitter")
		], {
			layout: "tiles",
			subtitle: "Pick what you want to work towards"
		}),
		"08.1": m("Review from\nRobbie Williams", {
			eyebrow: "GLOBAL SUPERSTAR",
			image: c("08-1.jpg", 1200, 674),
			videoUrl: "https://www.youtube.com/watch?v=4v2BGwZWE08",
			videoLength: "2:27",
			quote: {
				text: "Tony Jeffries is an incredible trainer for many, many reasons.",
				name: "Robbie Williams",
				role: "Singer, 75M+ records sold"
			}
		}),
		"09": p("Which areas do\nyou want to work on?", [
			f("09", "belly", "Belly"),
			f("09", "chest", "Chest"),
			f("09", "arms", "Arms"),
			f("09", "shoulders", "Shoulders"),
			f("09", "back", "Back"),
			f("09", "legs", "Legs")
		], {
			layout: "photos",
			subtitle: "Choose all that apply"
		}),
		10: p("What else would you\nlike to get out of it?", [
			d("energy", "More energy", "zap"),
			d("coord", "Better coordination", "cross"),
			d("habit", "A habit that sticks", "repeat"),
			d("strong", "A stronger body", "dumb"),
			d("mind", "A sharper mind", "brain"),
			d("protect", "Able to protect myself", "shield")
		], { subtitle: "Choose all that apply" }),
		11: p("Are you right-\nor left-handed?", [
			d("right", "Right-handed", void 0, "You’ll likely box orthodox"),
			d("left", "Left-handed", void 0, "You’ll likely box southpaw"),
			d("both", "I use both", void 0, "You can try both stances")
		], { image: c("11.jpg", 900, 600) }),
		12: p("Do you know\nwhat a “1–2” is?", [d("yes", "Yes"), d("no", "Not yet")], { image: c("12.jpg", 900, 721) }),
		"13a": m("You’ll learn every punch\nstep by step", {
			subtitle: "A “1–2” is a jab, then a cross.",
			punches: [
				"Jab",
				"Cross",
				"Lead hook",
				"Rear hook",
				"Lead uppercut",
				"Rear uppercut"
			].map((e, t) => ({
				label: e,
				image: `13a-${t + 1}.jpg`
			}))
		}),
		14: p("How often have you trained in the last 3 months?", [
			d("0", "Not at all", "x"),
			d("1", "A few times a month", "l1"),
			d("2", "1–2 times a week", "l2"),
			d("3", "3 or more times a week", "l3")
		]),
		15: p("What have you\ntried before?", [
			d("gym", "Gym", "dumb"),
			d("run", "Running", "foot"),
			d("yt", "YouTube workouts", "video"),
			d("hiit", "HIIT or circuit classes", "timer"),
			d("box", "Boxing gym", "fist"),
			d("nothing", "Nothing yet", "x")
		], { subtitle: "Choose all that apply" }),
		16: p("How did it go?", [
			d("bored", "I got bored", "meh"),
			d("stick", "I couldn’t stick with it", "calx"),
			d("time", "It took too much time", "clock"),
			d("results", "I didn’t see results", "down"),
			d("well", "It went well", "up")
		]),
		18: p("What does your\ntypical day look like?", [
			d("sit", "Mostly sitting", "arm"),
			d("feet", "On my feet all day", "foot"),
			d("mix", "A mix of both", "shuffle"),
			d("diff", "Different every day", "cal")
		]),
		19: p("Where would you train?", [
			d("living", "Living room", "sofa", "Space to stretch your arms is enough"),
			d("garage", "Garage", "house"),
			d("garden", "Garden", "trees"),
			d("travel", "Wherever I travel", "plane", "A hotel room works too")
		]),
		20: p("What has stopped\nyou so far?", [
			d("equip", "Expensive equipment", "bag", "Bags, gloves, wraps"),
			d("member", "A gym membership I don’t use", "wallet"),
			d("time", "No time", "clock", "Work, family, the commute"),
			d("stupid", "I’d feel stupid in a boxing gym", "eye"),
			d("yt", "YouTube left me confused", "video"),
			d("off", "I keep putting it off", "cal", "“I’ll start Monday”"),
			d("cardio", "Cardio bores me", "repeat"),
			d("ready", "Nothing, I’m ready", "zap")
		], { subtitle: "Choose all that apply" }),
		"21a": m("No bag. No gloves.\nNo wraps.", {
			subtitle: "All you need is yourself and enough space to stretch your arms.",
			image: c("21a.jpg", 900, 721),
			benefits: h("Nothing to buy before you start", "Follow-along workouts with no equipment")
		}),
		"21b": m("No membership\nto feel guilty about", {
			subtitle: "Pay once, then train whenever you like. No subscription.",
			image: c("21b.jpg", 900, 721),
			benefits: h("One payment of $47", "Lifetime access")
		}),
		"21c": m("Starting from 20 minutes.\nNo commute.", {
			subtitle: "Train before work, at lunch or when the kids are asleep.",
			image: c("21c.jpg", 900, 721),
			benefits: h("Follow-along workouts with Tony", "On your phone, any time")
		}),
		"21d": m("Nobody’s watching", {
			subtitle: "Learn your first punches at home, where nobody can judge you.",
			image: c("21d.jpg", 900, 721),
			benefits: h("Starts from zero, no experience needed", "Repeat any lesson as often as you want")
		}),
		"21e": m("One clear path, not\n100 random videos", {
			subtitle: "Tony tells you what to learn first and what comes next.",
			lessons: [
				"Your Boxing Stance",
				"The Jab",
				"The Cross",
				"The 1–2"
			],
			benefits: h("7 modules in a clear order", "8 weeks of follow-along workouts")
		}),
		"21f": m("Skip Monday.\nStart today.", {
			subtitle: "Your first workout can start 10 minutes from now.",
			image: c("21f.jpg", 900, 721),
			benefits: h("8 weeks, 5 workouts a week", "Private group to keep you accountable")
		}),
		"21g": m("Too busy learning\nto get bored", {
			subtitle: "Each round gives you punches, footwork and combinations to work on.",
			image: c("21g.jpg", 900, 721),
			benefits: h("Technique, footwork and high-intensity rounds", "A skill you keep improving")
		}),
		22: p("When do you want to train?", [
			d("morning", "In the morning", "coffee"),
			d("day", "During the day", "sun"),
			d("evening", "In the evening", "moon"),
			d("any", "Whenever I can", "shuffle")
		]),
		23: p("Can you find 20 minutes\nto train?", [
			d("yes", "Yes, most days", "cal", "There are 5 workouts a week"),
			d("few", "A few times a week", "repeat", "Go at your own pace"),
			d("dep", "It depends on the week", "shuffle", "Your access never expires")
		]),
		"24a": _(1, "Get in fighting shape\nat home", {
			goalChip: "Your goal: get fit and lose weight",
			image: c("24a.jpg", 900, 450),
			features: [
				g("flame", "40 follow-along workouts", "8 weeks, 5 a week, starting from 20 minutes"),
				g("zap", "Strength and stamina days", "Shadowboxing plus exercises, no equipment"),
				g("heart", "Easy on your joints", "No running, no heavy bag")
			]
		}),
		"24b": _(1, "Box with real technique", {
			goalChip: "Your goal: learn real boxing skills",
			image: c("24b.jpg", 900, 450),
			features: [
				g("fist", "Every punch in detail", "Jab, cross, hook, uppercut, body punches"),
				g("shield", "Proper defence", "Slipping, rolling, parrying, blocking"),
				g("foot", "Footwork and feints", "Pivot, move and set up your punches")
			]
		}),
		"24c": _(1, "Feel capable,\nnot just fit", {
			goalChip: "Your goal: feel more confident",
			image: c("24c.jpg", 900, 450),
			features: [
				g("shieldc", "A real-life skill", "Proper stance, punches and defence"),
				g("house", "Learn in private", "Nobody watching while you practise"),
				g("star", "People to back you", "Private Facebook group for members")
			]
		}),
		"24d": _(1, "Clear your head,\nstarting from 20 minutes", {
			goalChip: "Your goal: relieve stress",
			image: c("24d.jpg", 900, 450),
			features: [
				g("timer", "Tony runs every round", "You just follow his calls"),
				g("brain", "Visualisation round", "Focus on an imaginary opponent"),
				g("wind", "Learn to Relax drill", "Stay loose while you punch")
			]
		}),
		"24e": _(1, "Fitter, sharper\nand more confident", {
			goalChip: "Your goal: all of it",
			image: c("24e.jpg", 900, 600),
			features: [
				g("flame", "40 follow-along workouts", "8 weeks, starting from 20 minutes each"),
				g("fist", "55+ technique videos", "Punches, defence, footwork, combinations"),
				g("star", "People to back you", "Private Facebook group for members")
			]
		}),
		"25a": _(2, "Never thrown\na punch? Good.", {
			subtitle: "No bad habits to fix.\nYou’ll learn it right the first time.",
			image: c("mock-tech.webp", 1059, 660),
			features: [
				g("fist", "Throw your first 1–2 today", "Stance, jab and cross in 18 minutes"),
				g("check", "Always know what’s next", "7 modules, one skill at a time"),
				g("shieldc", "Hit without getting hit", "Slips, rolls, parries and blocks"),
				g("house", "Mess up in private", "Your living room, nobody watching")
			]
		}),
		"25b": _(2, "You can punch.\nNow learn to box.", {
			subtitle: "What’s missing is footwork, defense\nand combinations. Get all three.",
			image: c("mock-tech.webp", 1059, 660),
			features: [
				g("cross", "Kill your bad habits", "Spot the common mistakes and fix them"),
				g("foot", "Stop standing still", "Footwork, pivots, punching on the move"),
				g("fist", "Go beyond the 1–2", "Every hook, uppercut and combination"),
				g("shieldc", "Make them miss", "Slips, rolls and full head movement")
			]
		}),
		"25c": _(2, "Stop being\neasy to read.", {
			subtitle: "You’ve got the punches.\nNow learn what sets them up.",
			image: c("mock-tech.webp", 1059, 660),
			features: [
				g("shuffle", "Sell the feint, land the shot", "Feint drills for your hands and feet"),
				g("shieldc", "Make them miss, make them pay", "Feint, attack, defend, counter"),
				g("eye", "Move your head on instinct", "Hand wrap and tennis ball drills"),
				g("brain", "Stay sharp when you’re tired", "Brain training and high-intensity rounds")
			]
		}),
		26: _(3, "", {
			image: c("26.jpg", 900, 507),
			features: [
				g("house", "Arm’s length of space", "No equipment needed"),
				g("video", "Works on your phone", "Press play and follow Tony"),
				g("repeat", "Your own pace", "Lifetime access, repeat any workout")
			]
		}),
		27: _(4, "You won’t train alone", {
			image: c("27.jpg", 900, 459),
			imageCaption: {
				text: "Private\nMembers Group",
				note: "on Facebook"
			},
			quote: {
				text: "…an awesome supportive community, and it feels like a safe place…",
				name: "Matt Lawton",
				role: "Shadowboxing Academy student"
			},
			features: [
				g("fist", "Ask when you’re stuck", "Tony, his team and other members are there"),
				g("video", "Share your progress", "Post your videos and thoughts"),
				g("shield", "Stay accountable", "With people on the same journey")
			]
		})
	};
	function y(e) {
		let t = v[e];
		return t ? [
			t.kind === "insert" || t.kind === "offer" ? l.src : void 0,
			t.kind === "landing" ? u.src : void 0,
			t.image?.src,
			...(t.options ?? []).map(({ image: e }) => e),
			...(t.punches ?? []).map(({ image: e }) => e)
		].filter((e) => !!e) : [];
	}
	//#endregion
	//#region src/boxingfitness/quiz/quiz-state.ts
	var b = (e) => e.split(" "), x = {
		"01": {
			key: "age",
			values: b("18-29 30-39 40-49 50+")
		},
		"03": {
			key: "level",
			values: b("never little regular")
		},
		"05": {
			key: "goal",
			values: b("fit skills conf stress all")
		},
		"05.1": {
			key: "weight",
			values: b("10 20 20p na")
		},
		"07": {
			key: "build",
			values: b("slim average athletic heavier")
		},
		"08": {
			key: "body",
			values: b("leaner toned muscular fitter")
		},
		"09": {
			key: "areas",
			values: b("belly chest arms shoulders back legs"),
			multi: !0
		},
		10: {
			key: "more",
			values: b("energy coord habit strong mind protect"),
			multi: !0
		},
		11: {
			key: "hand",
			values: b("right left both")
		},
		12: {
			key: "onetwo",
			values: b("yes no")
		},
		14: {
			key: "recent",
			values: b("0 1 2 3")
		},
		15: {
			key: "tried",
			values: b("gym run yt hiit box nothing"),
			multi: !0,
			exclusive: "nothing"
		},
		16: {
			key: "how",
			values: b("bored stick time results well")
		},
		18: {
			key: "day",
			values: b("sit feet mix diff")
		},
		19: {
			key: "place",
			values: b("living garage garden travel")
		},
		20: {
			key: "pain",
			values: b("equip member time stupid yt off cardio ready"),
			multi: !0,
			exclusive: "ready"
		},
		22: {
			key: "when",
			values: b("morning day evening any")
		},
		23: {
			key: "time",
			values: b("yes few dep")
		}
	}, S = {
		"18-29": "02a",
		"30-39": "02b",
		"40-49": "02c",
		"50+": "02d"
	}, ee = {
		never: "04a",
		little: "04b",
		regular: "04c"
	}, te = {
		fit: "05.1",
		skills: "06b",
		conf: "06c",
		stress: "06d",
		all: "06e"
	}, ne = {
		equip: "21a",
		member: "21b",
		time: "21c",
		stupid: "21d",
		yt: "21e",
		off: "21f",
		cardio: "21g",
		ready: "22"
	}, re = {
		fit: "24a",
		skills: "24b",
		conf: "24c",
		stress: "24d",
		all: "24e"
	}, C = {
		never: "25a",
		little: "25b",
		regular: "25c"
	}, w = {
		"02a": "03",
		"02b": "03",
		"02c": "03",
		"02d": "03",
		"04a": "05",
		"04b": "05",
		"04c": "05",
		"05.1": "06a",
		"06a": "07",
		"06b": "07",
		"06c": "07",
		"06d": "07",
		"06e": "07",
		"07": "08",
		"08": "08.1",
		"08.1": "09",
		"09": "10",
		10: "11",
		"13a": "14",
		14: "15",
		16: "18",
		18: "19",
		19: "20",
		"21a": "22",
		"21b": "22",
		"21c": "22",
		"21d": "22",
		"21e": "22",
		"21f": "22",
		"21g": "22",
		22: "23",
		"25a": "26",
		"25b": "26",
		"25c": "26",
		26: "27"
	};
	function T() {
		return {
			v: 1,
			answers: {},
			trail: ["01"],
			done: !1
		};
	}
	function E(e) {
		return e.trail[e.trail.length - 1];
	}
	function D(e, t) {
		let n = (e, n) => e[t[n]?.[0] ?? ""] ?? null;
		switch (e) {
			case "01": return n(S, "age");
			case "03": return n(ee, "level");
			case "05": return n(te, "goal");
			case "11": return t.level?.length ? t.level[0] === "never" ? "12" : "14" : null;
			case "12": return n({
				yes: "14",
				no: "13a"
			}, "onetwo");
			case "15": return t.tried?.length ? t.tried.includes("nothing") ? "18" : "16" : null;
			case "20": {
				let e = x[20].values.find((e) => t.pain?.includes(e));
				return e ? ne[e] : null;
			}
			case "23": return n(re, "goal");
			case "24a":
			case "24b":
			case "24c":
			case "24d":
			case "24e": return n(C, "level");
			default: return w[e] ?? null;
		}
	}
	function ie(e, t) {
		let n = x[E(e)];
		if (!n) return e;
		let { key: r, multi: i, exclusive: a } = n, o = e.answers[r] ?? [], s = [t];
		return i && o.includes(t) ? s = o.filter((e) => e !== t) : i && t !== a && (s = [...o.filter((e) => e !== a), t]), {
			...e,
			answers: {
				...e.answers,
				[r]: s
			}
		};
	}
	function O(e) {
		let t = x[E(e)];
		return !t || !!e.answers[t.key]?.length;
	}
	function k(e, t) {
		if (t !== E(e)) return e;
		let n = D(t, e.answers);
		return n ? {
			...e,
			trail: [...e.trail, n]
		} : e;
	}
	function ae(e) {
		return e.trail.length > 1 ? {
			...e,
			trail: e.trail.slice(0, -1)
		} : e;
	}
	function oe(e) {
		return {
			...e,
			done: !0
		};
	}
	function se(e) {
		let t = E(e), n = x[t], r = (n ? n.values.map((t) => ({
			...e.answers,
			[n.key]: [t]
		})) : [e.answers]).map((e) => D(t, e)).filter((e) => e !== null);
		return [...new Set(r)];
	}
	var A = [
		b("03 05 05.1 07 08 09 10"),
		b("11 12 14 15 16"),
		b("18 19 20"),
		b("22 23")
	];
	function ce(e) {
		let t = A.findIndex((t) => t.includes(e));
		return t < 0 ? null : A.map((n, r) => r === t ? (n.indexOf(e) + 1) / n.length : +(r < t));
	}
	var j = (e, t = []) => x[e].values.filter((e) => t.includes(e));
	function M(e) {
		let t = e.body?.[0] ?? "";
		return `Your body goal: ${t === "fitter" ? "just fitter" : t}`;
	}
	function N(e) {
		let t = j("09", e.areas).map((e) => e === "belly" ? "core" : e), n = t.pop() ?? "";
		return `Including your ${t.length ? `${t.join(", ")} and ${n}` : n}`;
	}
	var P = {
		morning: "in the morning,",
		day: "during the day,",
		evening: "in the evening,",
		any: "at any time,"
	}, F = {
		living: "in your living room",
		garage: "in your garage",
		garden: "in your garden",
		travel: "wherever you travel"
	};
	function I(e) {
		return [
			"Starting from 20 minutes",
			P[e.when?.[0] ?? ""] ?? "",
			F[e.place?.[0] ?? ""] ?? ""
		];
	}
	var L = [
		"05.1",
		"07",
		"08",
		"09"
	];
	function R(e, t) {
		let n = E(e);
		return L.includes(n) ? n : `${n}: ${t.join(", ")}`;
	}
	var z = new Map(Object.values(x).map(({ key: e, values: t }) => [e, t]));
	function B(e) {
		let { v: t, answers: n, trail: r } = e ?? {};
		return t !== 1 || !Array.isArray(r) || r[0] !== "01" || !n || typeof n != "object" ? !1 : Object.entries(n).every(([e, t]) => Array.isArray(t) && t.every((t) => z.get(e)?.includes(t))) && r.every((e, t) => t === 0 || e === D(r[t - 1], n));
	}
	function V(e) {
		try {
			let t = JSON.parse(e ?? "null");
			if (!B(t)) return T();
			let { answers: n, trail: r, done: i } = t;
			return {
				v: 1,
				answers: n,
				trail: r,
				done: i === !0 && r[r.length - 1] === "27"
			};
		} catch {
			return T();
		}
	}
	//#endregion
	//#region src/boxingfitness/quiz/blocks.ts
	var H = (e, t = "0 0 24 24") => `<svg class="bf-quiz__icon" viewBox="${t}" aria-hidden="true" focusable="false">${e}</svg>`, U = {
		flame: H("<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\"/>"),
		fist: H("<path d=\"M12.035 17.012a3 3 0 0 0-3-3l-.311-.002a.72.72 0 0 1-.505-1.229l1.195-1.195A2 2 0 0 1 10.828 11H12a2 2 0 0 0 0-4H9.243a3 3 0 0 0-2.122.879l-2.707 2.707A4.83 4.83 0 0 0 3 14a8 8 0 0 0 8 8h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v2a2 2 0 1 0 4 0\"/><path d=\"M13.888 9.662A2 2 0 0 0 17 8V5a2 2 0 1 0-4 0\"/><path d=\"M9 5a2 2 0 1 0-4 0v5\"/><path d=\"M9 7V4a2 2 0 1 1 4 0v3.268\"/>"),
		shieldc: H("<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>"),
		wind: H("<path d=\"M12.8 19.6A2 2 0 1 0 14 16H2\"/><path d=\"M17.5 8a2.5 2.5 0 1 1 2 4H2\"/><path d=\"M9.8 4.4A2 2 0 1 1 11 8H2\"/>"),
		star: H("<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\"/>"),
		zap: H("<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\"/>"),
		cross: H("<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"22\" x2=\"18\" y1=\"12\" y2=\"12\"/><line x1=\"6\" x2=\"2\" y1=\"12\" y2=\"12\"/><line x1=\"12\" x2=\"12\" y1=\"6\" y2=\"2\"/><line x1=\"12\" x2=\"12\" y1=\"22\" y2=\"18\"/>"),
		repeat: H("<path d=\"m17 2 4 4-4 4\"/><path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"/><path d=\"m7 22-4-4 4-4\"/><path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>"),
		dumb: H("<path d=\"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z\"/><path d=\"m2.5 21.5 1.4-1.4\"/><path d=\"m20.1 3.9 1.4-1.4\"/><path d=\"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z\"/><path d=\"m9.6 14.4 4.8-4.8\"/>"),
		foot: H("<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/>"),
		timer: H("<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\"/><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\"/><circle cx=\"12\" cy=\"14\" r=\"8\"/>"),
		cal: H("<path d=\"M8 2v3\"/><path d=\"M16 2v3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/>"),
		house: H("<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>"),
		video: H("<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\"/><rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\"/>"),
		wallet: H("<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>"),
		clock: H("<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>"),
		eye: H("<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>"),
		bag: H("<path d=\"M16 10a4 4 0 0 1-8 0\"/><path d=\"M3.103 6.034h17.794\"/><path d=\"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z\"/>"),
		moon: H("<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>"),
		sun: H("<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>"),
		coffee: H("<path d=\"M10 2v2\"/><path d=\"M14 2v2\"/><path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/><path d=\"M6 2v2\"/>"),
		arm: H("<path d=\"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3\"/><path d=\"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\"/><path d=\"M5 18v2\"/><path d=\"M19 18v2\"/>"),
		shuffle: H("<path d=\"m18 14 4 4-4 4\"/><path d=\"m18 2 4 4-4 4\"/><path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\"/><path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\"/><path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\"/>"),
		brain: H("<path d=\"M12 18V5\"/><path d=\"M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4\"/><path d=\"M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294\"/><path d=\"M17.996 5.125a4 4 0 0 1 2.526 5.77\"/><path d=\"M18 18a4 4 0 0 0 2-7.465\"/><path d=\"M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517\"/><path d=\"M6 18a4 4 0 0 1-2-7.465\"/><path d=\"M6.004 5.125a4 4 0 0 0-2.526 5.77\"/>"),
		shield: H("<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/>"),
		x: H("<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>"),
		trees: H("<path d=\"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0\"/><path d=\"M7 16v6\"/><path d=\"M13 19v3\"/><path d=\"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5\"/>"),
		plane: H("<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2\"/>"),
		heart: H("<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/><path d=\"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\"/>"),
		sofa: H("<path d=\"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3\"/><path d=\"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\"/><path d=\"M4 18v2\"/><path d=\"M20 18v2\"/><path d=\"M12 4v9\"/>"),
		meh: H("<path d=\"M15 10V9\"/><path d=\"M8 16h8\"/><path d=\"M9 10V9\"/><circle cx=\"12\" cy=\"12\" r=\"10\"/>"),
		calx: H("<path d=\"M8 2v3\"/><path d=\"M16 2v3\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"m14 13-4 4\"/><path d=\"m10 13 4 4\"/>"),
		up: H("<path d=\"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88\"/><path d=\"M7 10v12\"/>"),
		down: H("<path d=\"M16 17h6v-6\"/><path d=\"m22 17-8.5-8.5-5 5L2 7\"/>"),
		check: H("<path d=\"M18 7.75l-8.25 8.5L6 12.5\"/>"),
		back: H("<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>"),
		l1: H("<rect x=\"4\" y=\"14\" width=\"3.5\" height=\"6\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"10.25\" y=\"9.5\" width=\"3.5\" height=\"10.5\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\" opacity=\".28\"/><rect x=\"16.5\" y=\"5\" width=\"3.5\" height=\"15\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\" opacity=\".28\"/>"),
		l2: H("<rect x=\"4\" y=\"14\" width=\"3.5\" height=\"6\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"10.25\" y=\"9.5\" width=\"3.5\" height=\"10.5\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"16.5\" y=\"5\" width=\"3.5\" height=\"15\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\" opacity=\".28\"/>"),
		l3: H("<rect x=\"4\" y=\"14\" width=\"3.5\" height=\"6\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"10.25\" y=\"9.5\" width=\"3.5\" height=\"10.5\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"16.5\" y=\"5\" width=\"3.5\" height=\"15\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\"/>"),
		quote: H("<path d=\"M0 30V17.6C0 7.4 5.4 1.4 15.4 0l1.4 5C11.6 6.4 9 9.3 8.9 13H16v17zm22 0V17.6C22 7.4 27.4 1.4 37.4 0l1.4 5c-5.2 1.4-7.8 4.3-7.9 8H38v17z\"/>", "0 0 40 30"),
		play: H("<path d=\"M1 2v24l20.5-12z\"/>", "0 0 24 28")
	}, W = {
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;"
	}, G = (e) => e.replace(/[&<>"]/g, (e) => W[e]), K = (e, t, n = "") => {
		let { src: r, width: i, height: a, position: s } = e, c = s ? ` style="object-position: ${s}"` : "";
		return `<img class="${t}" src="${G(o + r)}" width="${i}" height="${a}" alt="${G(n)}"${c}>`;
	}, q = (e) => `<img class="bf-quiz__thumb" src="${G(o + e)}" alt="">`, le = (e, t) => t.kind === "landing" ? "" : `<header class="bf-quiz__header">
    <button type="button" class="bf-quiz__back" data-action="back" aria-label="Back">${U.back}</button>
    <div class="bf-quiz__header-middle">
      ${t.kind === "question" ? ue(e) : K(l, "bf-quiz__logo", "Boxing Fitness by Tony Jeffries")}
    </div>
  </header>`, ue = (e) => {
		let t = ce(e);
		return t ? `<span class="bf-quiz__section">${s[t.filter(Boolean).length - 1]}</span>
    <div class="bf-quiz__progress" aria-hidden="true">${t.map((e) => `<span class="bf-quiz__bar"><span class="bf-quiz__bar-fill" style="width: ${e * 100}%"></span></span>`).join("")}</div>` : "";
	}, J = (e, t, n) => {
		let { eyebrow: r, subtitle: i } = e;
		return `<div class="bf-quiz__head">
    ${r ? `<p class="bf-quiz__eyebrow">${G(r)}</p>` : ""}
    <h1 class="bf-quiz__title">${G(t)}</h1>
    ${i ? `<p class="bf-quiz__subtitle">${G(i)}</p>` : ""} ${n}
  </div>`;
	}, de = (e, t) => e.goalChip ? `<div class="bf-quiz__chips">${[e.goalChip, M(t.answers)].map((e) => `<span class="bf-quiz__chip">${U.check}<span>${G(e)}</span></span>`).join("")}</div>` : "", Y = (e, t, n) => {
		let { options: r, layout: i = "list" } = t, a = x[e];
		if (!r || !a) return "";
		let o = n.answers[a.key] ?? [], s = a.multi ? "checkbox" : "radio", c = `<span class="bf-quiz__control bf-quiz__control--${s}" aria-hidden="true">${a.multi ? U.check : ""}</span>`, l = r.map((e) => `<button
          type="button"
          class="bf-quiz__option"
          data-value="${G(e.value)}"
          role="${s}"
          aria-checked="${o.includes(e.value)}"
        >
          ${e.image ? q(e.image) : ""}
          ${e.icon ? `<span class="bf-quiz__option-icon">${U[e.icon]}</span>` : ""}
          <span class="bf-quiz__option-text">
            ${G(e.label)}
            ${e.caption ? `<small class="bf-quiz__option-caption">${G(e.caption)}</small>` : ""}
          </span>
          ${c}
        </button>`).join("");
		return `<div class="bf-quiz__options bf-quiz__options--${i}" role="${a.multi ? "group" : "radiogroup"}">${l}</div>`;
	}, fe = ({ quote: e }) => e ? `<blockquote class="bf-quiz__quote">
    <span class="bf-quiz__quote-mark">${U.quote}</span>
    <p class="bf-quiz__quote-text">${G(e.text)}</p>
    <cite class="bf-quiz__quote-author">
      <b class="bf-quiz__quote-name">${G(e.name)}</b>
      ${G(e.role)}
    </cite>
  </blockquote>` : "", pe = ({ benefits: e }) => e ? `<ul class="bf-quiz__benefits">${e.map(({ icon: e, text: t }) => `<li class="bf-quiz__benefit">${U[e]}<span>${G(t)}</span></li>`).join("")}</ul>` : "", me = (e, t) => {
		let { features: n, goalChip: r } = e;
		return n ? `<ul class="bf-quiz__features">${(r ? [...n, {
			icon: "dumb",
			title: "Full-body work",
			caption: N(t.answers)
		}] : n).map(({ icon: e, title: t, caption: n }) => `<li class="bf-quiz__feature">
          <span class="bf-quiz__feature-icon">${U[e]}</span>
          <span>
            <b class="bf-quiz__feature-title">${G(t)}</b>
            ${n ? `<small class="bf-quiz__feature-caption">${G(n)}</small>` : ""}
          </span>
        </li>`).join("")}</ul>` : "";
	}, he = (e, t) => {
		let { videoUrl: n, videoLength: r, quote: i } = e;
		return n ? `<a
    class="bf-quiz__video"
    href="${G(n)}"
    target="_blank"
    rel="noopener"
    data-action="video"
    aria-label="Play ${G(i?.name ?? "")}’s video"
  >
    ${t}
    <span class="bf-quiz__play">${U.play}</span>
    ${r ? `<span class="bf-quiz__video-length">${G(r)}</span>` : ""}
  </a>` : t;
	}, ge = (e) => {
		let { image: t, imageCaption: n, punches: r, lessons: i } = e, a = "";
		if (t) {
			let r = t.src === "mock-tech.webp", i = K(t, `bf-quiz__photo${r ? " bf-quiz__photo--mockup" : ""}`, r ? "What’s inside the Shadowboxing Academy" : ""), o = n ? `<p class="bf-quiz__photo-caption">${G(n.text)}<small>${G(n.note)}</small></p>` : "";
			a = he(e, i) + o;
		} else r ? a = `<div class="bf-quiz__punches">${r.map((e) => `<figure class="bf-quiz__punch">${q(e.image)}<figcaption>${G(e.label)}</figcaption></figure>`).join("")}</div>` : i && (a = `<ol class="bf-quiz__lessons">${i.map((e, t) => `<li class="bf-quiz__lesson"><i>${t + 1}</i><span>${G(e)}</span></li>`).join("")}</ol>`);
		return a && `<div class="bf-quiz__media">${a}</div>`;
	}, X = (e, t, n) => `<div class="bf-quiz__portrait">
      ${t.image ? K(t.image, "bf-quiz__photo", "Tony Jeffries with his Olympic medal") : ""}
      ${K(u, "bf-quiz__followers", "8M+ followers")}
    </div>
    ${J(t, t.title, "")} ${Y(e, t, n)}`, _e = (e, t, n) => {
		let r = J(t, t.title || I(n.answers).join("\n"), de(t, n)), i = ge(t), a = [
			fe(t),
			pe(t),
			me(t, n),
			Y(e, t, n)
		].join(""), o = a && `<div class="bf-quiz__text">${a}</div>`;
		return r + (t.kind === "question" ? o + i : i + o);
	}, ve = (e, t, n) => {
		let r = x[e];
		if (t.kind === "landing" || r && !r.multi) return "";
		let i = e === "27", a = r && !n.answers[r.key]?.length ? " disabled" : "";
		return `<footer class="bf-quiz__footer">
    <button type="button" class="bf-quiz__cta" data-action="${i ? "finish" : "continue"}" ${a}>
      ${i ? "Get started" : "Continue"}
    </button>
  </footer>`;
	};
	function ye(e, t) {
		let n = v[e], r = n.kind === "landing" ? X(e, n, t) : _e(e, n, t);
		return `${le(e, n)}
    <main class="bf-quiz__main bf-quiz__main--${n.kind}" data-screen="${G(e)}" tabindex="-1">${r}</main>
    ${ve(e, n, t)}`;
	}
	//#endregion
	//#region src/boxingfitness/quiz/index.ts
	var Z = "boxingfitness_quiz", be = 220, Q = 350, xe = 1.3, $ = [
		"#__nuxt",
		"#teleports",
		"#crs_survey"
	], Se = [
		"text",
		"email",
		"tel"
	].map((e) => `[id^="div-ctwo-setp-order"] input[type="${e}"]`).join();
	new class {
		state = V(null);
		root = null;
		styleTag = null;
		inertElements = [];
		pageOverflow = null;
		preloaded = /* @__PURE__ */ new Set();
		busy = !1;
		lockedUntil = 0;
		scrollBar = null;
		sizes = null;
		closed = !1;
		constructor() {
			this.init();
		}
		async init() {
			try {
				if (document.querySelector(".bf-quiz")) return;
				if (r({
					name: "Boxingfitness Quiz",
					dev: "YK"
				}), this.state = this.load(), this.state.done) {
					t(`${Z}_sales_page_view`, "returning", "view", Z);
					return;
				}
				if (await n("body"), document.querySelector(".bf-quiz")) return;
				if (this.isOrdering()) {
					t(`${Z}_sales_page_view`, "form_started", "view", Z);
					return;
				}
				this.cover(), this.render(), $.forEach((e) => n(e).then((e) => this.makeInert(e)));
			} catch (e) {
				this.fail(e);
			}
		}
		isOrdering() {
			try {
				let e = [...document.querySelectorAll(Se)];
				return e.some((e) => e === document.activeElement) ? !0 : e.some((e) => e.value !== "" && e.matches(":user-valid, :user-invalid"));
			} catch {
				return !1;
			}
		}
		cover() {
			this.styleTag = document.createElement("style"), this.styleTag.className = "crs_bf-quiz", this.styleTag.textContent = e, this.root = document.createElement("div"), this.root.className = "bf-quiz", this.root.setAttribute("data-clarity-mask", "true"), document.head.append(this.styleTag), document.documentElement.append(this.root), window.addEventListener("click", this.handleClick, !0);
			let t = document.documentElement.style;
			this.pageOverflow = [t.getPropertyValue("overflow"), t.getPropertyPriority("overflow")], t.setProperty("overflow", "hidden", "important"), window.visualViewport?.addEventListener("resize", this.fitPinched), window.visualViewport?.addEventListener("scroll", this.fitPinched), this.fitPinched(), this.pauseMedia(document);
		}
		fitPinched = () => {
			let e = window.visualViewport;
			if (!this.root || !e) return;
			let t = e.scale > 1 && e.scale <= xe && window.matchMedia("(min-width: 900px)").matches;
			this.root.style.transformOrigin = "0 0", this.root.style.transform = t ? `translate(${e.offsetLeft}px, ${e.offsetTop}px) scale(${1 / e.scale})` : "";
		};
		pauseMedia(e) {
			try {
				e.querySelectorAll("*").forEach((e) => {
					e instanceof HTMLMediaElement && (e.pause(), e.addEventListener("play", () => this.closed || e.pause())), e.shadowRoot && this.pauseMedia(e.shadowRoot);
				});
			} catch {}
		}
		handleClick = (e) => {
			this.root?.contains(e.target) && (e.stopPropagation(), this.onClick(e));
		};
		makeInert(e) {
			this.closed || e.inert || (e.inert = !0, this.inertElements.push(e));
		}
		render(e) {
			try {
				if (!this.root) return;
				let n = E(this.state);
				this.root.innerHTML = ye(n, this.state), this.lockedUntil = performance.now() + Q;
				let r = this.root.querySelector(".bf-quiz__main");
				e && r.classList.add(`bf-quiz__main--${e}`), r.scrollTop = 0, r.focus({ preventScroll: !0 }), this.watchScroll(r), t(`${Z}_screen_view`, n, "view", Z), this.preload(se(this.state).flatMap(y));
			} catch (e) {
				this.fail(e);
			}
		}
		watchScroll(e) {
			this.scrollBar = document.createElement("div"), this.scrollBar.className = "bf-quiz__scroll", this.scrollBar.setAttribute("aria-hidden", "true"), this.scrollBar.append(document.createElement("i")), this.root.append(this.scrollBar);
			let t = () => this.drawScroll(e);
			e.addEventListener("scroll", t, { passive: !0 }), t(), window.ResizeObserver && (this.sizes?.disconnect(), this.sizes = new ResizeObserver(t), [e, ...e.children].forEach((e) => this.sizes.observe(e)));
		}
		drawScroll(e) {
			let t = this.scrollBar;
			if (!t) return;
			let n = e.scrollHeight - e.clientHeight;
			if (t.hidden = n < 2, t.hidden) return;
			let r = e.clientHeight - 16, i = Math.max(32, r * e.clientHeight / e.scrollHeight), a = Math.min(1, Math.max(0, e.scrollTop / n)), o = t.firstElementChild;
			t.style.top = `${e.offsetTop + 8}px`, t.style.height = `${r}px`, o.style.height = `${i}px`, o.style.transform = `translateY(${(r - i) * a}px)`;
		}
		preload(e) {
			e.forEach((e) => {
				this.preloaded.has(e) || (this.preloaded.add(e), new Image().src = o + e);
			});
		}
		onClick(e) {
			try {
				if (this.busy || performance.now() < this.lockedUntil) return e.preventDefault();
				let n = e.target.closest("[data-value], [data-action]");
				if (!n) return;
				let { value: r, action: i } = n.dataset;
				r === void 0 ? i === "continue" ? this.next() : i === "back" ? this.back() : i === "video" ? t(`${Z}_click_video`, E(this.state), "click", Z) : i === "finish" && this.finish() : this.choose(r);
			} catch (e) {
				this.fail(e);
			}
		}
		choose(e) {
			let t = E(this.state), { key: n, multi: r } = x[t];
			this.state = ie(this.state, e), this.save(), this.showChosen(this.state.answers[n] ?? []), !r && (this.sendAnswer(), this.busy = !0, setTimeout(() => {
				this.busy = !1, !this.closed && (this.state = k(this.state, t), this.save(), this.render("forward"));
			}, be));
		}
		showChosen(e) {
			this.root.querySelectorAll("[data-value]").forEach((t) => {
				t.setAttribute("aria-checked", String(e.includes(t.dataset.value)));
			});
			let t = this.root.querySelector("[data-action=\"continue\"]");
			t && (t.disabled = !O(this.state));
		}
		sendAnswer() {
			let e = E(this.state), n = this.state.answers[x[e].key] ?? [], r = (v[e].options ?? []).filter(({ value: e }) => n.includes(e)).map(({ label: e }) => e);
			t(`${Z}_answer`, R(this.state, r), "click", Z);
		}
		next() {
			if (!O(this.state)) return;
			let e = E(this.state);
			x[e] ? this.sendAnswer() : t(`${Z}_click_continue`, e, "click", Z), this.state = k(this.state, e), this.save(), this.render("forward");
		}
		back() {
			t(`${Z}_click_back`, E(this.state), "click", Z), this.state = ae(this.state), this.save(), this.render("back");
		}
		finish() {
			this.state = oe(this.state), this.save(), t(`${Z}_completed`, "", "success", Z), this.close(), window.scrollTo({
				top: 0,
				behavior: "instant"
			}), this.focusPage(), t(`${Z}_sales_page_view`, "after_quiz", "view", Z), this.swallowClicks();
		}
		swallowClicks() {
			let e = (e) => {
				e.preventDefault(), e.stopImmediatePropagation();
			};
			window.addEventListener("click", e, !0), setTimeout(() => window.removeEventListener("click", e, !0), Q);
		}
		focusPage() {
			let e = document.querySelector($[0]);
			e && (e.setAttribute("tabindex", "-1"), e.addEventListener("blur", () => e.removeAttribute("tabindex"), { once: !0 }), e.focus({ preventScroll: !0 }));
		}
		load() {
			try {
				return V(localStorage.getItem(a));
			} catch {
				return V(null);
			}
		}
		save() {
			try {
				if (!this.state.done && this.load().done) return;
				localStorage.setItem(a, JSON.stringify(this.state));
			} catch {}
		}
		close() {
			this.closed = !0, window.removeEventListener("click", this.handleClick, !0), window.visualViewport?.removeEventListener("resize", this.fitPinched), window.visualViewport?.removeEventListener("scroll", this.fitPinched), this.sizes?.disconnect(), this.root?.remove(), this.styleTag?.remove(), this.inertElements.forEach((e) => e.inert = !1), this.inertElements = [], this.pageOverflow && document.documentElement.style.setProperty("overflow", ...this.pageOverflow), this.root = this.styleTag = this.pageOverflow = this.scrollBar = this.sizes = null;
		}
		fail(e) {
			this.close(), t(`${Z}_error`, e instanceof Error ? e.message : String(e), "error", Z);
		}
	}();
})();
//#endregion

//# sourceMappingURL=index.js.map
