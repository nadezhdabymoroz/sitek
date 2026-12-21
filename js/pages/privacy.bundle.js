/******/ (function() { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/js/components/footer.js":
/*!*************************************!*\
  !*** ./src/js/components/footer.js ***!
  \*************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initFooter: function() { return /* binding */ initFooter; }
/* harmony export */ });
/* harmony import */ var _reveal__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reveal */ "./src/js/components/reveal.js");
/* harmony import */ var _utils_motion__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/motion */ "./src/js/utils/motion.js");
/* harmony import */ var _utils_next_task__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/next-task */ "./src/js/utils/next-task.js");




/**
 * Футер: линия-разделитель прочерчивается, гигантское слово SITEK целиком
 * плавно поднимается снизу вместе со скроллом (из-под нижнего края футера).
 *
 * На сенсорных экранах прокрутка своя, браузерная (без Lenis), и сдвигается на отдельном потоке, а слово и фон,
 * привязанные к прокрутке, скрипт двигает с опозданием на кадр-другой — у низа страницы (там ещё и прячется адресная
 * строка, и страница «пружинит») футер дёргался. Поэтому на них ничего не привязано к прокрутке: слово один раз
 * поднимается по времени, когда до него дошли, фон стоит на месте (как и параллакс в других блоках на телефоне).
 */
function initFooter({
  gsap,
  ScrollTrigger,
  env
}) {
  const footer = document.querySelector('[data-footer]');
  if (!footer || env.isReduced()) return;

  // слово движется одним куском, ровно за скроллом (ease none, scrub без инерции: плавность уже даёт прокрутка Lenis).
  // Раньше была инерция (scrub 2): слово отставало от страницы на пару секунд, а у низа страницы связь со скроллом
  // снималась, и отставшее слово рывком «добегало» до места — прыгало. Теперь конец отрезка — не ниже низа страницы,
  // слово доходит до места ровно в самом низу, и связь снимается, когда оно уже стоит.
  // Поднимается один раз — при первой прокрутке до футера, дальше стоит на месте (решение заказчика):
  //  — пока поднимается, идёт за скроллом, но только вверх: прокрутили назад — слово не опускается, ждёт на том же месте;
  //  — поднялось до конца — связь со скроллом снимается, при повторной прокрутке вверх-вниз слово стоит.
  const wordmark = footer.querySelector('[data-wordmark]');
  const word = wordmark.querySelector('svg');
  const touch = env.isTouch();
  if (touch) {
    gsap.set(word, {
      yPercent: 100
    });
    ScrollTrigger.create({
      trigger: wordmark,
      start: 'top 98%',
      once: true,
      onEnter: () => gsap.to(word, {
        yPercent: 0,
        duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.slow,
        ease: 'site',
        force3D: true,
        clearProps: 'transform'
      })
    });
  } else {
    const rise = gsap.fromTo(word, {
      yPercent: 100
    }, {
      yPercent: 0,
      ease: 'none',
      force3D: true,
      paused: true
    });
    let reached = 0; // докуда слово уже поднялось (0…1) — назад не опускается
    ScrollTrigger.create({
      trigger: wordmark,
      start: 'top bottom',
      // «низ слова у низа экрана», но не дальше самого низа страницы (иначе до конца отрезка не докрутить)
      end: () => Math.min(ScrollTrigger.maxScroll(window), wordmark.getBoundingClientRect().bottom + window.scrollY - window.innerHeight),
      invalidateOnRefresh: true,
      onUpdate: self => {
        if (self.progress <= reached) return;
        reached = self.progress;
        if (reached >= 0.999) {
          rise.progress(1);
          self.kill(); // на месте — дальше слово стоит
          return;
        }
        rise.progress(reached);
      }
    });
  }
  gsap.from(footer.querySelector('[data-footer-divider]'), {
    scaleX: 0,
    duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.slow,
    ease: 'site',
    scrollTrigger: {
      trigger: footer,
      start: 'top 75%',
      once: true
    }
  });
  gsap.from(footer.querySelectorAll('.footer__logo, .footer__up'), {
    y: 40,
    autoAlpha: 0,
    duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.base,
    ease: 'site',
    stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.S.step,
    scrollTrigger: {
      trigger: footer,
      start: 'top 80%',
      once: true
    }
  });
  // тексты колонок и нижней строки — из-под маски построчно. Режем порциями по 6 элементов, каждая — своей задачей:
  // все разом — одна долгая задача при загрузке (на телефоне ~0,2 с), а до футера всё равно ещё далеко
  const texts = [...footer.querySelectorAll('.footer__title, .footer__link, .footer__bottom > span')];
  (async () => {
    const lines = [];
    for (let i = 0; i < texts.length; i += 6) {
      if (i) await (0,_utils_next_task__WEBPACK_IMPORTED_MODULE_2__.nextTask)();
      texts.slice(i, i + 6).forEach(el => lines.push(...(0,_reveal__WEBPACK_IMPORTED_MODULE_0__.maskText)(el).parts));
    }
    ScrollTrigger.create({
      trigger: footer,
      start: 'top 80%',
      once: true,
      onEnter: () => (0,_reveal__WEBPACK_IMPORTED_MODULE_0__.showText)(lines, {
        stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.S.fine
      })
    });
  })();
  if (touch) return;
  gsap.fromTo(footer.querySelector('.footer__bg'), {
    yPercent: 30
  }, {
    yPercent: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: footer,
      start: 'top bottom',
      end: 'bottom bottom',
      scrub: true
    }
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

/***/ "./src/js/components/privacy.js":
/*!**************************************!*\
  !*** ./src/js/components/privacy.js ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initPrivacy: function() { return /* binding */ initPrivacy; }
/* harmony export */ });
/* harmony import */ var _page_intro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./page-intro */ "./src/js/components/page-intro.js");
/* harmony import */ var _utils_presets__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/presets */ "./src/js/utils/presets.js");
/* harmony import */ var _utils_page_url__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/page-url */ "./src/js/utils/page-url.js");
/**
 * Документы сайта: Privacy Policy (privacy.html) и User Agreement (user-agreement.html) — отдельные страницы.
 *  — После раскрытия шторок: шапка страницы (page-intro.js), затем по очереди ссылки-переключатели документов;
 *    текст документа построчно из-под маски по мере прокрутки, разделители прочерчиваются (reveal.js: data-reveal / data-draw).
 *  — Переход на соседний документ — обычный переход между страницами сайта (шторки, common.js).
 *  — Старый адрес privacy.html#user-agreement (раньше документы были вкладками) ведёт на user-agreement.html.
 */



function initPrivacy(site) {
  const {
    gsap,
    env
  } = site;
  const root = document.querySelector('[data-privacy]');
  if (!root) return;
  if (window.location.hash === '#user-agreement') {
    window.location.replace((0,_utils_page_url__WEBPACK_IMPORTED_MODULE_2__.pageHref)('user-agreement'));
    return;
  }
  const tabs = [...root.querySelectorAll('[data-privacy-tabs] .filter__tab')];
  const intro = (0,_page_intro__WEBPACK_IMPORTED_MODULE_0__.pageIntro)(site);
  if (env.isReduced()) return;
  // вкладки — общее правило (utils/presets.js), как фильтры Projects и вкладки лицензий
  (0,_utils_presets__WEBPACK_IMPORTED_MODULE_1__.tabsHide)(gsap, tabs);
  intro.then(({
    tl
  }) => tl.add((0,_utils_presets__WEBPACK_IMPORTED_MODULE_1__.tabsIn)(gsap, tabs), 0.75));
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

/***/ }),

/***/ "./src/js/utils/next-task.js":
/*!***********************************!*\
  !*** ./src/js/utils/next-task.js ***!
  \***********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   afterFirstPaint: function() { return /* binding */ afterFirstPaint; },
/* harmony export */   nextTask: function() { return /* binding */ nextTask; }
/* harmony export */ });
/**
 * Пауза до следующей задачи браузера: между порциями долгой работы он успевает обработать ввод и отрисовку.
 * MessageChannel, а не setTimeout(0): тот после нескольких вложенных вызовов ждёт не меньше 4 мс.
 */
const nextTask = () => new Promise(r => {
  const ch = new MessageChannel();
  ch.port1.onmessage = () => r();
  ch.port2.postMessage(0);
});

// Первая отрисовка страницы и ещё два кадра. Пока видеокарта растеризует первый кадр (картинки первого экрана, слои),
// всё, что ждёт её синхронно, — создание контекста WebGL, чтение холста — стоит: при загрузке до ~250 мс одной
// задачей (PageSpeed). Поэтому WebGL-сцены запускаются после этого.
let painted = null;
const frame = () => new Promise(r => {
  requestAnimationFrame(() => r());
});
const fcp = () => new Promise(res => {
  const t = setTimeout(res, 1500);
  const done = () => {
    clearTimeout(t);
    res();
  };
  try {
    if (performance.getEntriesByName('first-contentful-paint').length) {
      done();
      return;
    }
    const po = new PerformanceObserver(list => {
      if (list.getEntriesByName('first-contentful-paint').length) {
        po.disconnect();
        done();
      }
    });
    po.observe({
      type: 'paint',
      buffered: true
    });
  } catch (e) {
    done();
  }
});
const afterFirstPaint = () => {
  if (!painted) painted = frame().then(fcp).then(frame).then(frame);
  return painted;
};

/***/ }),

/***/ "./src/js/utils/page-url.js":
/*!**********************************!*\
  !*** ./src/js/utils/page-url.js ***!
  \**********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   isPageUrl: function() { return /* binding */ isPageUrl; },
/* harmony export */   localLinks: function() { return /* binding */ localLinks; },
/* harmony export */   pageHref: function() { return /* binding */ pageHref; }
/* harmony export */ });
/**
 * Адреса страниц сайта — без .html (about, ru/, ./ — gulpfile.js, cleanLinks).
 * На хостинге и на GitHub Pages такой адрес открывает страницу сервер. Сайт, открытый файлом с диска
 * («Открыть сайт.bat»), сервера не имеет: там localLinks() возвращает в ссылки .html (и index.html для папок).
 */

/** Ссылка ведёт на страницу сайта (а не на файл: PDF, картинку): .html, папка или адрес без расширения. */
const isPageUrl = pathname => /\.html?$/.test(pathname) || pathname.endsWith('/') || !/\.[^/]+$/.test(pathname);

/** Открыт файлом с диска — дописать .html в ссылки на страницы (в разметке они без него). */
function localLinks(root = document) {
  if (window.location.protocol !== 'file:') return;
  root.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (!href || /^(#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) return; // якорь, mailto:, tel:, http(s): — как есть
    const i = href.search(/[?#]/);
    const path = i < 0 ? href : href.slice(0, i);
    const rest = i < 0 ? '' : href.slice(i);
    if (path === '.' || path === '..' || path.endsWith('/')) a.setAttribute('href', `${path.replace(/\/?$/, '/')}index.html${rest}`);else if (!/\.[^/]+$/.test(path)) a.setAttribute('href', `${path}.html${rest}`);
  });
}

/** Адрес страницы для перехода из скрипта: about → about.html при просмотре с диска. */
const pageHref = name => window.location.protocol === 'file:' ? `${name}.html` : name;

/***/ }),

/***/ "./src/js/utils/panel.js":
/*!*******************************!*\
  !*** ./src/js/utils/panel.js ***!
  \*******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   POPUP: function() { return /* binding */ POPUP; },
/* harmony export */   panelBlocksIn: function() { return /* binding */ panelBlocksIn; },
/* harmony export */   panelIn: function() { return /* binding */ panelIn; },
/* harmony export */   panelOut: function() { return /* binding */ panelOut; }
/* harmony export */ });
/* harmony import */ var _motion__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./motion */ "./src/js/utils/motion.js");
/**
 * Единое открытие / закрытие боковых панелей сайта (pop-up проекта, инициативы, «Contact us»); часть общих правил
 * появления (utils/presets.js). Без зависимостей от reveal.js — подключается и в общем скрипте.
 */

const EASE = 'site';
const none = els => !els || els.length === 0;

/**
 * Боковые панели (pop-up проекта, инициативы, «Contact us») открываются и закрываются одинаково:
 * затемнение проявляется, панель выезжает справа (на планшете и мобильном — снизу) с долгим мягким
 * дотормаживанием («sheet»), кнопка «закрыть» раскрывается; содержимое — в моменты POPUP.
 */
const POPUP = {
  close: 0.2,
  media: 0.25,
  meta: 0.4,
  title: 0.45,
  body: 0.5,
  cta: 0.6
};
const panelIn = (gsap, {
  backdrop,
  panel,
  closeBtn,
  horizontal
}) => gsap.timeline({
  defaults: {
    ease: 'sheet'
  }
}).fromTo(backdrop, {
  autoAlpha: 0
}, {
  autoAlpha: 1,
  duration: _motion__WEBPACK_IMPORTED_MODULE_0__.T.mid
}, 0).fromTo(panel, horizontal ? {
  xPercent: 100,
  yPercent: 0
} : {
  yPercent: 100,
  xPercent: 0
}, {
  xPercent: 0,
  yPercent: 0,
  duration: _motion__WEBPACK_IMPORTED_MODULE_0__.T.base,
  force3D: true
}, 0).fromTo(closeBtn, {
  scale: 0
}, {
  scale: 1,
  duration: _motion__WEBPACK_IMPORTED_MODULE_0__.T.mid
}, POPUP.close);
const panelOut = (gsap, {
  backdrop,
  panel,
  closeBtn,
  horizontal
}, onComplete) => {
  const tl = gsap.timeline({
    defaults: {
      ease: EASE
    },
    onComplete
  }).to(panel, {
    ...(horizontal ? {
      xPercent: 100
    } : {
      yPercent: 100
    }),
    duration: _motion__WEBPACK_IMPORTED_MODULE_0__.T.mid,
    force3D: true
  }, 0).to(closeBtn, {
    scale: 0,
    duration: _motion__WEBPACK_IMPORTED_MODULE_0__.T.fast
  }, 0);
  if (backdrop) tl.to(backdrop, {
    autoAlpha: 0,
    duration: _motion__WEBPACK_IMPORTED_MODULE_0__.T.mid
  }, 0);
  return tl;
};
/** Блоки содержимого панели (подписи, группы формы, кнопка): снизу и проявляются. */
const panelBlocksIn = (gsap, els, {
  y = 30,
  stagger = _motion__WEBPACK_IMPORTED_MODULE_0__.S.fine
} = {}) => none(els) ? gsap.timeline() : gsap.fromTo(els, {
  y,
  autoAlpha: 0
}, {
  y: 0,
  autoAlpha: 1,
  duration: _motion__WEBPACK_IMPORTED_MODULE_0__.T.base,
  ease: EASE,
  stagger,
  clearProps: 'transform'
});

/***/ }),

/***/ "./src/js/utils/presets.js":
/*!*********************************!*\
  !*** ./src/js/utils/presets.js ***!
  \*********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   POPUP: function() { return /* reexport safe */ _panel__WEBPACK_IMPORTED_MODULE_2__.POPUP; },
/* harmony export */   SHIFT: function() { return /* binding */ SHIFT; },
/* harmony export */   ZOOM: function() { return /* binding */ ZOOM; },
/* harmony export */   cardTextIn: function() { return /* binding */ cardTextIn; },
/* harmony export */   cardsIn: function() { return /* binding */ cardsIn; },
/* harmony export */   clamped: function() { return /* binding */ clamped; },
/* harmony export */   mediaIn: function() { return /* binding */ mediaIn; },
/* harmony export */   moreHide: function() { return /* binding */ moreHide; },
/* harmony export */   moreIn: function() { return /* binding */ moreIn; },
/* harmony export */   panelBlocksIn: function() { return /* reexport safe */ _panel__WEBPACK_IMPORTED_MODULE_2__.panelBlocksIn; },
/* harmony export */   panelIn: function() { return /* reexport safe */ _panel__WEBPACK_IMPORTED_MODULE_2__.panelIn; },
/* harmony export */   panelOut: function() { return /* reexport safe */ _panel__WEBPACK_IMPORTED_MODULE_2__.panelOut; },
/* harmony export */   photoHide: function() { return /* binding */ photoHide; },
/* harmony export */   photoIn: function() { return /* binding */ photoIn; },
/* harmony export */   rowsIn: function() { return /* binding */ rowsIn; },
/* harmony export */   tabsHide: function() { return /* binding */ tabsHide; },
/* harmony export */   tabsIn: function() { return /* binding */ tabsIn; }
/* harmony export */ });
/* harmony import */ var _motion__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./motion */ "./src/js/utils/motion.js");
/* harmony import */ var _components_reveal__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/reveal */ "./src/js/components/reveal.js");
/* harmony import */ var _panel__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./panel */ "./src/js/utils/panel.js");
/**
 * Единые правила появления похожих элементов по всему сайту. Одинаковые по смыслу вещи — одинаковое движение:
 *
 *   карточка с фото (проекты, соцответственность, услуги, кадры галереи)  cardsIn    — снизу на 60, по очереди
 *   фото внутри карточки                                                   mediaIn    — «доезжает» из увеличения 1,2
 *   отдельное фото секции (Career, карта Contacts)                          photoIn    — раскрывается снизу + то же увеличение
 *   текст карточки (заголовок, подпись, описание)                           cardTextIn — построчно из-под маски, следом за карточкой
 *   строка списка (лицензии, вакансии, карта сайта)                         rowsIn     — снизу на 40, по очереди
 *   вкладки / фильтры                                                       tabsIn     — снизу на 24, мелким шагом
 *   кнопка «Show more»                                                      moreIn     — снизу на 30
 *   боковая панель (pop-up проекта, инициативы, «Contact us»)               panelIn / panelOut + POPUP (моменты содержимого)
 *   фото в pop-up                                                           popupMediaIn (utils/motion.js) — с той же стороны, что панель
 *
 * Все — с графиком «site» и длительностями из utils/motion.js.
 */



// пустые цели (карточка без фото и т.п.) пропускаем — без предупреждений GSAP
const none = els => !els || els.length === 0;
const EASE = 'site';
const SHIFT = {
  card: 60,
  row: 40,
  tab: 24,
  more: 30
};
const ZOOM = 1.2; // из какого увеличения «доезжает» фото

/** Карточки поднимаются снизу и проявляются по очереди. */
const cardsIn = (gsap, els, {
  delay = 0,
  stagger = _motion__WEBPACK_IMPORTED_MODULE_0__.S.step
} = {}) => gsap.fromTo(els, {
  y: SHIFT.card,
  autoAlpha: 0
}, {
  y: 0,
  autoAlpha: 1,
  duration: _motion__WEBPACK_IMPORTED_MODULE_0__.T.base,
  ease: EASE,
  stagger,
  delay,
  force3D: true,
  clearProps: 'transform'
});

/** Фото карточки «доезжает» из увеличения (вместе со своей карточкой). */
const mediaIn = (gsap, els, {
  delay = 0,
  stagger = _motion__WEBPACK_IMPORTED_MODULE_0__.S.step
} = {}) => none(els) ? null : gsap.fromTo(els, {
  scale: ZOOM
}, {
  scale: 1,
  duration: _motion__WEBPACK_IMPORTED_MODULE_0__.T.slow,
  ease: EASE,
  stagger,
  delay,
  clearProps: 'transform'
});

/** Отдельное фото секции: рамка раскрывается снизу вверх, фото внутри — из того же увеличения. */
const photoIn = (gsap, frame, img, {
  delay = 0
} = {}) => {
  gsap.to(frame, {
    clipPath: 'inset(0% 0% 0% 0%)',
    duration: _motion__WEBPACK_IMPORTED_MODULE_0__.T.slow,
    ease: EASE,
    delay,
    clearProps: 'clipPath'
  });
  if (img) gsap.to(img, {
    scale: 1,
    duration: _motion__WEBPACK_IMPORTED_MODULE_0__.T.slow,
    ease: EASE,
    delay,
    clearProps: 'transform'
  });
};
/** Начальное состояние для photoIn (ставится заранее, до прокрутки к фото). */
const photoHide = (gsap, frame, img) => {
  gsap.set(frame, {
    clipPath: 'inset(100% 0% 0% 0%)'
  });
  if (img) gsap.set(img, {
    scale: ZOOM
  });
};

/**
 * Текст карточки: каждый элемент (заголовок, подпись, описание) — построчно из-под маски, по очереди,
 * через 0,2 с после старта карточки. onDone — когда разбиение откатилось (для учёта незавершённых разбиений).
 * Текст, обрезанный по числу строк (line-clamp), на строки не разбивается (иначе на время анимации показались бы
 * скрытые строки) — он в тот же момент поднимается и проявляется целиком.
 * pre — разбиения, сделанные заранее (Map элемент → maskText(el)): тогда в момент появления ничего не режется.
 * Возвращает список разбиений { split, parts } (без обрезанных текстов).
 */
const clamped = el => {
  const v = getComputedStyle(el).webkitLineClamp;
  return !!v && v !== 'none';
};
const cardTextIn = (els, {
  delay = 0,
  onSplit,
  onDone,
  pre
} = {}) => els.filter(Boolean).map((el, k) => {
  const at = delay + 0.2 + k * _motion__WEBPACK_IMPORTED_MODULE_0__.S.step;
  if (clamped(el)) {
    window.SITE.gsap.fromTo(el, {
      y: 20,
      autoAlpha: 0
    }, {
      y: 0,
      autoAlpha: 1,
      duration: _motion__WEBPACK_IMPORTED_MODULE_0__.T.base,
      ease: EASE,
      delay: at,
      clearProps: 'transform,opacity,visibility'
    });
    return null;
  }
  const s = pre && pre.get(el) || (0,_components_reveal__WEBPACK_IMPORTED_MODULE_1__.maskText)(el);
  if (pre) pre.delete(el);
  if (onSplit) onSplit(s);
  (0,_components_reveal__WEBPACK_IMPORTED_MODULE_1__.showText)(s.parts, {
    stagger: _motion__WEBPACK_IMPORTED_MODULE_0__.S.step,
    delay: at,
    onComplete: () => {
      s.split.revert();
      if (onDone) onDone(s);
    }
  });
  return s;
}).filter(Boolean);

/**
 * Строки списка (лицензии, вакансии, карта сайта) поднимаются снизу по очереди; текст в масках строки (inner —
 * элементы, маска у которых уже в разметке) выезжает снизу сразу следом, вдвое мельче шагом.
 */
const rowsIn = (gsap, els, {
  delay = 0,
  duration = _motion__WEBPACK_IMPORTED_MODULE_0__.T.base,
  stagger = _motion__WEBPACK_IMPORTED_MODULE_0__.S.step,
  ease = EASE,
  inner = null
} = {}) => {
  const tw = gsap.fromTo(els, {
    y: SHIFT.row,
    autoAlpha: 0
  }, {
    y: 0,
    autoAlpha: 1,
    duration,
    ease,
    stagger,
    delay,
    force3D: true,
    clearProps: 'transform'
  });
  if (!none(inner)) {
    gsap.fromTo(inner, {
      yPercent: 140
    }, {
      yPercent: 0,
      duration,
      ease,
      stagger: stagger / 2,
      delay: delay + duration * 0.1,
      force3D: true
    });
  }
  return tw;
};

/** Вкладки / фильтры: снизу, мелким шагом. В таймлайн — tabsIn(...) как твин. */
const tabsHide = (gsap, els) => gsap.set(els, {
  y: SHIFT.tab,
  autoAlpha: 0
});
const tabsIn = (gsap, els, {
  delay = 0
} = {}) => gsap.to(els, {
  y: 0,
  autoAlpha: 1,
  duration: _motion__WEBPACK_IMPORTED_MODULE_0__.T.base,
  ease: EASE,
  stagger: _motion__WEBPACK_IMPORTED_MODULE_0__.S.fine,
  delay,
  clearProps: 'transform'
});

/** «Show more»: снизу на 30. */
const moreHide = (gsap, btn) => {
  // буквы — на место (header-roll.js): кнопка проявится не перекаченной
  [].concat(btn).forEach(b => b && b.dispatchEvent && b.dispatchEvent(new Event('roll:reset')));
  return gsap.set(btn, {
    y: SHIFT.more,
    autoAlpha: 0
  });
};
const moreIn = (gsap, btn, {
  delay = 0
} = {}) => gsap.to(btn, {
  y: 0,
  autoAlpha: 1,
  duration: _motion__WEBPACK_IMPORTED_MODULE_0__.T.base,
  ease: EASE,
  delay,
  clearProps: 'transform'
});

// Боковые панели — в utils/panel.js (его подключает и общий скрипт: pop-up «Contact us»)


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
/*!*********************************!*\
  !*** ./src/js/pages/privacy.js ***!
  \*********************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _components_privacy__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../components/privacy */ "./src/js/components/privacy.js");
/* harmony import */ var _components_footer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/footer */ "./src/js/components/footer.js");
/* harmony import */ var _components_reveal__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/reveal */ "./src/js/components/reveal.js");
/**
 * Страница Privacy Policy. GSAP, ScrollTrigger, SplitText и скролл — из common.bundle.js (window.SITE).
 */



const site = window.SITE;
(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
  (0,_components_privacy__WEBPACK_IMPORTED_MODULE_0__.initPrivacy)(site);
  (0,_components_footer__WEBPACK_IMPORTED_MODULE_1__.initFooter)(site);
  (0,_components_reveal__WEBPACK_IMPORTED_MODULE_2__.initReveal)(site);
  site.ScrollTrigger.refresh();
});
}();
/******/ })()
;
//# sourceMappingURL=privacy.bundle.js.map