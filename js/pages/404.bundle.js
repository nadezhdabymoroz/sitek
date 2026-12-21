/******/ (function() { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/js/components/notfound.js":
/*!***************************************!*\
  !*** ./src/js/components/notfound.js ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initNotFound: function() { return /* binding */ initNotFound; }
/* harmony export */ });
/* harmony import */ var _reveal__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reveal */ "./src/js/components/reveal.js");
/* harmony import */ var _utils_clock__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/clock */ "./src/js/utils/clock.js");
/* harmony import */ var _page_intro__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./page-intro */ "./src/js/components/page-intro.js");
/* harmony import */ var _utils_motion__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/motion */ "./src/js/utils/motion.js");
/**
 * Страница 404: появление после шторок — как первый экран главной.
 * Фон «доезжает» из увеличения, заголовок и пояснение выезжают построчно из-под маски,
 * часы и кнопка — следом. Часы — текущее время Казахстана (utils/clock.js).
 *
 * Знак — картинки, не 3D (страница лёгкая): знак стоит, ближний к зрителю лепесток мерцает — то светлеет,
 * то темнеет (как в референсе). Под ним — знак с тёмным лепестком, сверху — тот же лепесток светлым
 * (tools/notfound-frames.js); меняется только прозрачность верхнего слоя — это не нагружает страницу.
 */





/**
 * Мерцание: яркость лепестка — множитель 2^(amount · g), g — сумма трёх синусоид разных периодов,
 * поэтому ритм не механический. Размах — как у прежнего 3D-варианта «мягкое мерцание»: от ×0.81 до ×1.23.
 * Картинки нарисованы для крайних яркостей 2^(±amount) — менять вместе с AMOUNT в tools/notfound-frames.js.
 */
const FLICKER = {
  amount: 0.3,
  waves: [[2.3, 0.5, 0], [0.85, 0.3, 1.1], [0.37, 0.2, 2.0]],
  // период, с · вес · сдвиг фазы
  ramp: 1.5,
  // после раскрытия шторок мерцание набирает размах плавно, с
  // прозрачность слоя для яркости glow: (glow^γ − lo^γ) / (hi^γ − lo^γ); γ подобран по 3D-кадрам
  // (печатает tools/notfound-frames.js) — так переход между картинками совпадает с настоящей яркостью
  gamma: 0.37
};
function initNotFound({
  gsap,
  env
}) {
  const root = document.querySelector('[data-notfound]');
  if (!root) return;
  const media = root.querySelector('[data-notfound-media]');
  const petal = root.querySelector('[data-notfound-petal]');
  const clock = root.querySelector('[data-clock]');
  const btn = root.querySelector('[data-notfound-btn] .btn');
  (0,_utils_clock__WEBPACK_IMPORTED_MODULE_1__.initClock)(clock);
  if (petal) flicker(petal, env);
  if (env.isReduced()) return;
  const gpu = {
    force3D: true
  };
  gsap.set(media, {
    scale: 1.2,
    autoAlpha: 0
  });

  // строки режем после загрузки шрифтов, иначе переносы посчитаются по запасному шрифту
  const prepared = (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    const title = (0,_reveal__WEBPACK_IMPORTED_MODULE_0__.maskText)(root.querySelector('[data-notfound-title]'));
    const text = (0,_reveal__WEBPACK_IMPORTED_MODULE_0__.maskText)(root.querySelector('[data-notfound-text]'));
    gsap.set([clock, btn], {
      yPercent: 115,
      ...gpu
    });
    return {
      title,
      text
    };
  });
  const play = () => prepared.then(({
    title,
    text
  }) => {
    gsap.timeline({
      defaults: {
        ease: 'soft',
        ...gpu
      }
    }).to(media, {
      scale: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.T.long,
      ease: 'site'
    }, 0).to(media, {
      autoAlpha: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.T.base,
      ease: 'site'
    }, 0).to(title.parts, {
      yPercent: 0,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.T.slow,
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.S.step
    }, 0.4).to(text.parts, {
      yPercent: 0,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.T.slow,
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.S.step
    }, 0.6).to(clock, {
      yPercent: 0,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.T.slow
    }, 0.7).to(btn, {
      yPercent: 0,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.T.slow
    }, 0.85)
    // при смене ширины возвращаем обычный текст — переносы пересчитает браузер
    .add(() => env.onWidthChange(() => {
      [title, text].forEach(t => t.split.isSplit && t.split.revert());
    }));
  });
  if (document.documentElement.classList.contains('is-loaded')) play();else document.addEventListener('site:reveal', e => {
    if (e.detail === 'open') play();
  });
}

/** Мерцание лепестка: прозрачность светлого слоя каждый кадр, пока страница видна. */
function flicker(layer, env) {
  const {
    amount,
    waves,
    ramp,
    gamma
  } = FLICKER;
  const lo = 2 ** (-amount * gamma);
  const hi = 2 ** (amount * gamma);
  const opacity = glow => (glow ** gamma - lo) / (hi - lo);
  layer.style.opacity = opacity(1).toFixed(3); // обычная яркость — до старта и при «меньше движения»
  if (env.isReduced()) return;
  let raf = 0;
  let last = 0;
  let time = 0; // время мерцания, с
  let speed = 0; // 0…1 — размах после старта
  const frame = t => {
    raf = requestAnimationFrame(frame);
    const dt = last ? Math.min((t - last) / 1000, 0.1) : 0;
    last = t;
    time += dt;
    speed = Math.min(1, speed + dt / ramp);
    const k = speed * speed * (3 - 2 * speed); // smoothstep
    const g = waves.reduce((sum, [period, w, ph]) => sum + w * Math.sin(time / period * Math.PI * 2 + ph), 0);
    layer.style.opacity = opacity(2 ** (k * amount * g)).toFixed(3);
  };
  const start = () => {
    if (!raf && !document.hidden) {
      last = 0;
      raf = requestAnimationFrame(frame);
    }
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  (0,_page_intro__WEBPACK_IMPORTED_MODULE_2__.whenOpened)().then(() => {
    start();
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  });
}

/***/ }),

/***/ "./src/js/components/page-intro.js":
/*!*****************************************!*\
  !*** ./src/js/components/page-intro.js ***!
  \*****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   holdReveal: function() { return /* binding */ holdReveal; },
/* harmony export */   pageIntro: function() { return /* binding */ pageIntro; },
/* harmony export */   whenOpened: function() { return /* binding */ whenOpened; }
/* harmony export */ });
/* harmony import */ var _utils_motion__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/motion */ "./src/js/utils/motion.js");

/**
 * Появление шапки внутренней страницы (+pageHead) после раскрытия шторок — как на Projects:
 * заголовок построчно из-под маски (ease «soft»), «крошки» снизу, разделитель прочерчивается.
 *
 *   const intro = pageIntro(site);  // сразу прячет элементы (до раскрытия шторок их не видно)
 *   intro.then(({ tl }) => { tl.to(...) }); // свой контент страницы дописывается в ту же сцену
 *
 * Таймлайн отдаём внутри объекта: у таймлайнов GSAP есть свой .then() (ждёт окончания анимации),
 * и Promise, получив таймлайн напрямую, ждал бы его конца — добавленное потом отрисовывалось бы сразу в конечном виде.
 *
 * whenOpened() — Promise: шторки прелоадера / перехода начали раскрываться.
 *
 * holdReveal(promise) — шторки не раскрываются, пока promise не выполнится (не дольше 2 с при первом заходе и 0,7 с при переходе между страницами, preloader.js):
 * так первый экран открывается уже готовым (3D знака на главной — иначе на планшете было видно, как картинка
 * сменяется 3D уже после раскрытия). Вызывать сразу при инициализации страницы (до DOMContentLoaded).
 * Список — на window: страничный бандл и common.bundle — разные сборки, общий модуль у них не общий.
 */
// max, мс — ждать этот promise дольше обычного (не меньше HOLD в preloader.js)
function holdReveal(promise, max = 0) {
  (window.__revealHolds = window.__revealHolds || []).push(promise);
  if (max) window.__revealHoldMax = Math.max(window.__revealHoldMax || 0, max);
}
function whenOpened() {
  return new Promise(resolve => {
    if (document.documentElement.classList.contains('is-loaded')) {
      resolve();
      return;
    }
    document.addEventListener('site:reveal', e => {
      if (e.detail === 'open') resolve();
    });
  });
}
function pageIntro({
  gsap,
  SplitText,
  env
}) {
  const head = document.querySelector('.page-head');
  if (!head || env.isReduced()) return whenOpened().then(() => ({
    tl: gsap.timeline()
  }));
  const title = head.querySelector('[data-page-title]');
  const crumbs = head.querySelectorAll('[data-page-crumbs] > *');
  const divider = head.querySelector('[data-page-divider]');
  const gpu = {
    force3D: true
  };
  const split = SplitText.create(title, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line'
  });
  gsap.set(split.lines, {
    yPercent: 140,
    ...gpu
  });
  gsap.set(crumbs, {
    y: 24,
    autoAlpha: 0
  });
  gsap.set(divider, {
    scaleX: 0
  });
  // разбиение не откатываем сразу (revert менял бы вёрстку), только при смене ширины окна
  env.onWidthChange(() => {
    if (split.isSplit) split.revert();
  });
  return whenOpened().then(() => ({
    tl: gsap.timeline({
      defaults: {
        ease: 'site'
      }
    }).to(split.lines, {
      yPercent: 0,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.slow,
      ease: 'soft',
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.S.step,
      ...gpu
    }, 0.4).to(crumbs, {
      y: 0,
      autoAlpha: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.base,
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.S.step,
      clearProps: 'transform'
    }, 0.5).to(divider, {
      scaleX: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.slow
    }, 0.55)
  }));
}

/***/ }),

/***/ "./src/js/components/reveal.js":
/*!*************************************!*\
  !*** ./src/js/components/reveal.js ***!
  \*************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initReveal: function() { return /* binding */ initReveal; },
/* harmony export */   isText: function() { return /* binding */ isText; },
/* harmony export */   maskText: function() { return /* binding */ maskText; },
/* harmony export */   showText: function() { return /* binding */ showText; }
/* harmony export */ });
/* harmony import */ var _page_intro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./page-intro */ "./src/js/components/page-intro.js");
/* harmony import */ var _utils_motion__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/motion */ "./src/js/utils/motion.js");
/**
 * Общие появления по скроллу. Весь текст появляется одинаково: выезжает снизу
 * из-под прямоугольной маски, с основным графиком скорости (ease «site»).
 *
 *   [data-split]        — построчно (заголовки)
 *   [data-reveal]       — текст: построчно из маски; не текст (кнопки, формы) — проявляется снизу
 *   [data-split-words]  — по словам из маски (текст на карточках)
 *   [data-stagger]      — дочерние элементы по очереди
 *
 * maskText() экспортируется для секций со своей логикой (карточки, футер, первый экран).
 *
 * initReveal(site, { back: true }) — при прокрутке обратно вверх (элемент снова ушёл под низ экрана)
 * появление откатывается: текст прячется под маску, линии стираются — и при следующем проходе вниз играет заново.
 */
// GSAP и SplitText — общий экземпляр из common.bundle.js (window.SITE): там зарегистрированы ScrollTrigger
// и графики «site» / «soft». Свой импорт 'gsap' давал вторую копию без плагинов — scrollTrigger игнорировался,
// и текст появлялся сразу, а не по скроллу.
const {
  gsap,
  SplitText
} = window.SITE;


const INTRO_GAP = 0.8; // с: насколько позже раскрытия шторок стартует текст, видимый сразу

const TEXT_TAGS = /^(P|H[1-6]|SPAN|LI|A|LABEL)$/;
const isText = el => TEXT_TAGS.test(el.tagName) && !el.querySelector('img, svg, input, button');

/*
 * Насколько строка уходит вниз под маску: 140% своей высоты. Маска строки с запасом (0.06em сверху,
 * 0.2em снизу — см. .split-line-mask в _base.scss), и при плотном интерлиньяже заголовков (0.95)
 * при 115% верх букв оставался внутри нижнего запаса и был чуть виден до начала анимации.
 * Тот же отступ — во всех появлениях из маски (hero, story, strengths, page-intro, projects, licenses).
 */

/**
 * Разбивает текст на строки (или слова) в масках и возвращает их, уже спрятанными под маской.
 * by: 'lines' | 'words'.
 */
function maskText(el, by = 'lines') {
  const split = SplitText.create(el, {
    type: by === 'words' ? 'lines,words' : 'lines',
    mask: by,
    linesClass: 'split-line',
    wordsClass: 'split-word'
  });
  const parts = by === 'words' ? split.words : split.lines;
  gsap.set(parts, {
    yPercent: 140
  });
  return {
    split,
    parts
  };
}

/** Твин появления для частей из maskText(). */
const showText = (parts, vars = {}) => gsap.to(parts, {
  yPercent: 0,
  duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.base,
  ease: 'site',
  stagger: parts.length > 8 ? _utils_motion__WEBPACK_IMPORTED_MODULE_1__.S.word : _utils_motion__WEBPACK_IMPORTED_MODULE_1__.S.step,
  ...vars
});
function initReveal({
  ScrollTrigger,
  env
}, {
  back = false
} = {}) {
  if (env.isReduced()) return;

  // Всё, что уже на экране при загрузке, ждёт раскрытия шторок и стартует чуть позже заголовка страницы
  // (INTRO_GAP), а не анимируется под шторками. Дальше по скроллу — без задержки.
  let openedAt = null;
  const gate = (0,_page_intro__WEBPACK_IMPORTED_MODULE_0__.whenOpened)().then(() => {
    openedAt = performance.now();
  });
  const later = fn => gate.then(() => fn(Math.max(0, INTRO_GAP - (performance.now() - openedAt) / 1000)));
  // hide — откат появления при прокрутке вверх (только с back)
  const onEnter = (el, start, fn, hide) => ScrollTrigger.create(back && hide ? {
    trigger: el,
    start,
    onEnter: () => later(fn),
    onLeaveBack: hide
  } : {
    trigger: el,
    start,
    once: true,
    onEnter: () => later(fn)
  });
  const HIDE = {
    duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.mid,
    ease: 'site',
    overwrite: true
  }; // откат — быстрее появления, все части разом

  /**
   * Построчно из маски. autoSplit: строки пересобираются при смене ширины/загрузке шрифтов,
   * поэтому переносы всегда правильные; разбиение не откатываем — текст не перескакивает.
   * Если текст уже показан, при пересборке он остаётся на месте.
   */
  const linesReveal = (el, start, stagger) => {
    let shown = false;
    let st = null;
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit(self) {
        if (shown) return undefined;
        gsap.set(self.lines, {
          yPercent: 140
        });
        if (st) st.kill();
        st = onEnter(el, start, delay => {
          shown = true;
          gsap.to(self.lines, {
            yPercent: 0,
            duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.base,
            ease: 'site',
            stagger,
            delay,
            overwrite: true
          });
        }, () => {
          shown = false;
          gsap.to(self.lines, {
            yPercent: 140,
            ...HIDE
          });
        });
        return undefined;
      }
    });
  };
  document.querySelectorAll('[data-split]').forEach(el => linesReveal(el, 'top 88%', _utils_motion__WEBPACK_IMPORTED_MODULE_1__.S.step));
  document.querySelectorAll('[data-split-words]').forEach(el => {
    const {
      parts
    } = maskText(el, 'words');
    onEnter(el, 'top 92%', delay => showText(parts, {
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.S.word,
      delay,
      overwrite: true
    }), () => gsap.to(parts, {
      yPercent: 140,
      ...HIDE
    }));
  });
  gsap.utils.toArray('[data-reveal]').forEach(el => {
    if (isText(el)) {
      linesReveal(el, 'top 92%', _utils_motion__WEBPACK_IMPORTED_MODULE_1__.S.step);
      return;
    }
    gsap.set(el, {
      y: 40,
      autoAlpha: 0
    });
    onEnter(el, 'top 92%', delay => gsap.to(el, {
      y: 0,
      autoAlpha: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.base,
      ease: 'site',
      delay,
      overwrite: true
    }), () => gsap.to(el, {
      y: 40,
      autoAlpha: 0,
      ...HIDE
    }));
  });
  gsap.utils.toArray('[data-stagger]').forEach(el => {
    gsap.set(el.children, {
      y: 40,
      autoAlpha: 0
    });
    onEnter(el, 'top 90%', delay => gsap.to(el.children, {
      y: 0,
      autoAlpha: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.base,
      ease: 'site',
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.S.step,
      delay,
      overwrite: true
    }), () => gsap.to(el.children, {
      y: 40,
      autoAlpha: 0,
      ...HIDE
    }));
  });

  // [data-draw] — линия-разделитель прочерчивается слева направо
  gsap.utils.toArray('[data-draw]').forEach(el => {
    gsap.set(el, {
      scaleX: 0,
      transformOrigin: '0 50%'
    });
    onEnter(el, 'top 94%', delay => gsap.to(el, {
      scaleX: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.slow,
      ease: 'site',
      delay,
      overwrite: true
    }), () => gsap.to(el, {
      scaleX: 0,
      ...HIDE
    }));
  });

  // после загрузки ленивых картинок высоты не меняются, но шрифты/разбиение строк могут — пересчитаем
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/***/ }),

/***/ "./src/js/utils/clock.js":
/*!*******************************!*\
  !*** ./src/js/utils/clock.js ***!
  \*******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initClock: function() { return /* binding */ initClock; }
/* harmony export */ });
/**
 * Живые часы: «KZ 11:02:43 (GMT+5)». Пояс и подпись — атрибуты data-tz / data-label у элемента.
 * Используются на первом экране и в меню.
 */
function initClock(el) {
  if (!el) return;
  const tz = el.dataset.tz || 'Asia/Almaty';
  const label = el.dataset.label || 'KZ';
  let fmt;
  try {
    fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  } catch (e) {
    fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  }
  const offset = () => {
    const now = new Date();
    const local = new Date(now.toLocaleString('en-US', {
      timeZone: tz
    }));
    const utc = new Date(now.toLocaleString('en-US', {
      timeZone: 'UTC'
    }));
    const h = Math.round((local - utc) / 36e5);
    return `GMT${h >= 0 ? '+' : ''}${h}`;
  };
  const off = offset();
  const tick = () => {
    el.textContent = `${label} ${fmt.format(new Date())} (${off})`;
  };
  tick();
  setInterval(tick, 1000);
}

/***/ }),

/***/ "./src/js/utils/motion.js":
/*!********************************!*\
  !*** ./src/js/utils/motion.js ***!
  \********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   S: function() { return /* binding */ S; },
/* harmony export */   T: function() { return /* binding */ T; },
/* harmony export */   popupMediaIn: function() { return /* binding */ popupMediaIn; }
/* harmony export */ });
/**
 * Ритм анимаций сайта — единственное место, где заданы длительности.
 *
 * Все длительности кратны одному шагу — 0,4 с, график скорости один («site», см. common.js).
 * Поэтому соседние анимации не бывают «одна резкая, другая затянутая»: у одинаковых по смыслу
 * движений одинаковое время, а разные по масштабу отличаются ровно на шаг.
 *
 *   fast  0,4 с ×1  отклик: ховер, нажатие, уход содержимого при смене вкладки / фильтра
 *   mid   0,8 с ×2  интерфейс: закрытие панелей, смена надписи, выпадающий список, перестройка высоты
 *   base  1,2 с ×3  появление: текст из-под маски, блоки, карточки, панели, шторка меню
 *   slow  1,6 с ×4  крупное: заголовок страницы, линии-разделители, картинки (доезд из увеличения)
 *   long  2,4 с ×6  фон первого экрана, долгая прокрутка «наверх»
 *
 * Правило ухода: исчезает всё быстрее, чем появляется (появление base → уход mid или fast).
 *
 * Шаг между соседними элементами одной группы (stagger):
 *   step  0,08 с  строки заголовка, карточки, блоки
 *   fine  0,04 с  мелкие элементы в ряд: вкладки, плашки, буквы кнопки, строки футера
 *   word  0,02 с  слова длинного текста
 *
 * В CSS те же шаги — переменные $t-hover / $t-ui / $t-in / $t-slow в scss/_variables.scss.
 * Анимации, привязанные к прокрутке (scrub), длительности не имеют — они идут за скроллом.
 */
const T = {
  hover: 0.3,
  // все ховеры сайта — одна быстрая скорость (в CSS — $t-hover), график «soft» — без медленного старта
  fast: 0.4,
  mid: 0.8,
  base: 1.2,
  slow: 1.6,
  long: 2.4
};

/**
 * Картинки в pop-up (проект, инициатива соцответственности): выезжают с той же стороны, что и сама панель
 * (horizontal — как в panelIn, utils/panel.js): на десктопе панель и фото — справа налево, на планшете и мобильном —
 * снизу вверх. Раньше фото всегда ехали сбоку, и на телефоне панель шла снизу, а фото — справа.
 * Одна функция на все pop-up сайта — анимация картинок везде одинаковая. Возвращает твин для таймлайна pop-up.
 */
const popupMediaIn = (gsap, targets, {
  horizontal = true
} = {}) => gsap.fromTo(targets, horizontal ? {
  x: 120,
  y: 0,
  autoAlpha: 0
} : {
  y: 120,
  x: 0,
  autoAlpha: 0
}, {
  x: 0,
  y: 0,
  autoAlpha: 1,
  duration: T.base,
  ease: 'site',
  stagger: S.step,
  clearProps: 'transform'
});
const S = {
  step: 0.08,
  fine: 0.04,
  word: 0.02
};

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = function(exports, definition) {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = function(obj, prop) { return Object.prototype.hasOwnProperty.call(obj, prop); };
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
!function() {
/*!*****************************!*\
  !*** ./src/js/pages/404.js ***!
  \*****************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _components_notfound__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../components/notfound */ "./src/js/components/notfound.js");
/**
 * Страница 404. GSAP и остальное — из common.bundle.js (window.SITE).
 */

(0,_components_notfound__WEBPACK_IMPORTED_MODULE_0__.initNotFound)(window.SITE);
}();
/******/ })()
;
//# sourceMappingURL=404.bundle.js.map