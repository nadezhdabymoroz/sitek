/******/ (function() { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/js/components/about.js":
/*!************************************!*\
  !*** ./src/js/components/about.js ***!
  \************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ABOUT: function() { return /* binding */ ABOUT; },
/* harmony export */   initAboutHero: function() { return /* binding */ initAboutHero; },
/* harmony export */   initAboutIntro: function() { return /* binding */ initAboutIntro; },
/* harmony export */   initAboutServices: function() { return /* binding */ initAboutServices; },
/* harmony export */   initAdvantages: function() { return /* binding */ initAdvantages; }
/* harmony export */ });
/* harmony import */ var _drag_track__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./drag-track */ "./src/js/components/drag-track.js");
/* harmony import */ var _pipes_3d__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pipes-3d */ "./src/js/components/pipes-3d.js");
/* harmony import */ var _images_about_pipes_1920_webp_inline__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../images/about/pipes-1920.webp?inline */ "./src/images/about/pipes-1920.webp?inline");
/* harmony import */ var _data_pipes_depth_png_inline__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../data/pipes-depth.png?inline */ "./src/js/data/pipes-depth.png?inline");
/* harmony import */ var _page_intro__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./page-intro */ "./src/js/components/page-intro.js");
/* harmony import */ var _waves_3d__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./waves-3d */ "./src/js/components/waves-3d.js");
/* harmony import */ var _utils_motion__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../utils/motion */ "./src/js/utils/motion.js");
/**
 * Страница About Us — свои секции (03. Дизайн / About Us). Заголовки и абзацы появляются общими
 * [data-split] / [data-reveal] (reveal.js), карточки услуг — initServices (services.js), список проектов,
 * лента фото и документы — те же компоненты, что на других страницах. Здесь — то, чего больше нигде нет:
 *
 *  — Первый экран: трубы (pipes-3d.js) — рендер из макета с картой глубины, как каска на Career. После раскрытия
 *    шторок они слегка покачиваются за курсором. Остальное делает общий page-hero.js.
 *  — Вводный блок: крупный текст выезжает построчно из-под маски и «заполняется» белым слово за словом
 *    по мере прокрутки (в макете часть текста белая, остальная — 40%); фото на фоне едет медленнее страницы,
 *    три факта «лесенкой» — быстрее (параллакс).
 *  — Advantages: линия слева от пунктов заливается синим вместе с прокруткой, номера пройденных пунктов
 *    становятся синими. Знак справа — как колесо прелоадера (вариант 2): проявляется из прозрачности с синим центром,
 *    на каждый пройденный пункт поворачивается на 1/4 оборота, и синеет лепесток, который в начале поворота стоит
 *    снизу (пункты 1 и 3) или сверху (2 и 4); после последнего пункта знак синий целиком.
 *  — Services: фон — объёмные волны в цветах 3D-моделей (waves-3d.js; без WebGL — просто тёмный фон). Когда блок
 *    целиком на экране (его низ у низа экрана), он закрепляется, и прокрутка двигает ленту влево до последней
 *    карточки — с плавным разгоном и торможением; потом страница едет дальше. На компьютере лента управляется только
 *    прокруткой (мышью её не тянут). На сенсорных экранах — обычная лента, листается пальцем.
 *  — Появление текстов и номеров — один раз: при прокрутке вверх обратно не проигрывается.
 */


// текстуры труб встроены в скрипт (см. правило ?inline в gulpfile.js): так трубы работают и без сервера





const ABOUT = {
  // заполнение текста: исходная яркость слов и отрезок прокрутки. Конец — когда сам блок дошёл почти до верха экрана
  // (end — по блоку, не по тексту): кнопка «вниз» на первом экране прокручивает ровно к блоку, и текст к этому
  // моменту заполнен целиком при любой высоте окна
  fill: {
    from: 0.4,
    start: 'top 78%',
    end: 'top 8%'
  },
  photoLag: 100,
  // на сколько (px макета) фото отстаёт от страницы, пока блок въезжает на экран; дальше оно так же
  // медленнее страницы уезжает вверх
  factShift: 70,
  // три факта «лесенкой» едут быстрее страницы: от +shift (входят снизу) до −shift (уходят вверх), px макета.
  // Больше не ставить: последний факт, пока снизу показывается Advantages, ещё сдвинут вниз
  // и «прилипает» к следующему блоку (при 160 — 70 px вместо 143 по макету).
  // Половина сдвига добавлена к нижнему отступу блока: $fact-shift в _about.scss — менять вместе
  // лента услуг: блок закрепляется, когда его низ дошёл до низа экрана (в макете блок — ровно экран, 1080: виден
  // целиком, с заголовком; в окне ниже блока карточки всё равно целиком на экране, срезается верх). Пока блок
  // закрепляется, он не ниже экрана при любой ширине (.is-pinned, _about.scss).
  // Блок закреплён на distance × длина ленты прокрутки; ease 'none' — лента едет с той же скоростью, что прокрутка:
  // с мягким разгоном (sine.inOut) в момент закрепления страница вставала, а лента трогалась с нуля — читалось как рывок
  // lead / tail — лента начинает ехать ещё до закрепления (за lead × высоту экрана) и доезжает после него (tail):
  // в моменты закрепления и отпускания движение уже идёт, поэтому остановка страницы не выглядит рывком
  // lead / tail — запас хода ленты до закрепления и после него (доли экрана). 0: карточки едут только пока блок
  // закреплён (правки заказчика: «начинают катиться рано, вбок — только после фикса блока»)
  services: {
    distance: 0.9,
    lead: 0,
    tail: 0,
    ease: 'none'
  },
  readLine: 0.6,
  // «линия чтения» для Advantages: доля высоты экрана, до которой дошла заливка (в макете, когда секция
  // стоит у верха экрана, залит первый пункт: 660 из 1080)
  // знак Advantages: поворот на 1/4 оборота — как шаг колеса прелоадера (T.base, график «site»); проявление — как у знака
  // во 2-м варианте прелоадера (T.fast)
  sign: {
    turn: _utils_motion__WEBPACK_IMPORTED_MODULE_6__.T.base
  }
};

/** Первый экран: объёмные трубы поверх картинки из макета. */
function initAboutHero({
  env
}) {
  const hero = document.querySelector('.about-hero');
  const box = hero && hero.querySelector('[data-pipes-3d]');
  if (!box) return;
  const pipes = (0,_pipes_3d__WEBPACK_IMPORTED_MODULE_1__.initPipes3d)(box, {
    map: _images_about_pipes_1920_webp_inline__WEBPACK_IMPORTED_MODULE_2__,
    depth: _data_pipes_depth_png_inline__WEBPACK_IMPORTED_MODULE_3__,
    reduced: env.isReduced(),
    start: (0,_page_intro__WEBPACK_IMPORTED_MODULE_4__.whenOpened)(),
    // трубы нарисованы — картинку-заглушку прячем, но не в том же кадре: первый кадр WebGL видеокарта выводит
    // на экран на кадр-другой позже, чем браузер прячет картинку, и первый экран на мгновение «моргал» пустым
    // (особенно при повторном заходе, когда всё из кэша и трубы готовы, пока экран уже открыт)
    onReady: () => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-3d')))),
    onLost: () => hero.classList.remove('is-3d') // холст опустел (сон, смена видеокарты) — снова картинка
  });
  // подбор чисел из консоли на about.html?tune: PIPES3D в pipes-3d.js, pipes3d.set(x, y) — положение без мыши
  if (pipes && new URLSearchParams(window.location.search).has('tune')) window.pipes3d = pipes;
}

/** Вводный блок: заполнение текста и фото. */
function initAboutIntro({
  gsap,
  ScrollTrigger,
  SplitText,
  env
}) {
  const root = document.querySelector('[data-about-intro]');
  if (!root || env.isReduced()) return;
  const text = root.querySelector('[data-about-fill]');
  const photo = root.querySelector('[data-about-intro-photo]');
  const C = ABOUT;
  if (text) {
    // строки — в масках (появление), слова — для заполнения. autoSplit: при смене ширины строки пересобираются,
    // анимации из onSplit SplitText сам останавливает и создаёт заново.
    let shown = false;
    let enter = null;
    let filled = 0; // доля заполнения текста (растёт только вперёд)
    let fillST = null;
    SplitText.create(text, {
      type: 'lines,words',
      mask: 'lines',
      linesClass: 'split-line',
      wordsClass: 'about-intro__word',
      autoSplit: true,
      onSplit(self) {
        // появление — один раз (при прокрутке вверх текст не прячется обратно)
        gsap.set(self.lines, {
          yPercent: shown ? 0 : 140
        });
        if (enter) enter.kill();
        enter = ScrollTrigger.create({
          trigger: text,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            shown = true;
            gsap.to(self.lines, {
              yPercent: 0,
              duration: _utils_motion__WEBPACK_IMPORTED_MODULE_6__.T.base,
              ease: 'site',
              stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_6__.S.step,
              overwrite: true
            });
          }
        });
        // слова светлеют по очереди, соседние — внахлёст (длительность вдвое больше шага). Только вперёд:
        // при прокрутке вверх заполнение не откатывается (filled — сколько уже заполнено, переживает пересборку строк)
        const fill = gsap.fromTo(self.words, {
          opacity: C.fill.from
        }, {
          opacity: 1,
          ease: 'none',
          duration: 1,
          stagger: 0.5,
          paused: true
        });
        fill.progress(filled);
        if (fillST) fillST.kill();
        fillST = ScrollTrigger.create({
          trigger: text,
          start: C.fill.start,
          endTrigger: root,
          end: C.fill.end,
          onUpdate: st => {
            if (st.progress > filled) {
              filled = st.progress;
              gsap.to(fill, {
                progress: filled,
                duration: 0.3,
                ease: 'power1.out',
                overwrite: true
              });
            }
          },
          onRefresh: st => {
            if (st.progress > filled) {
              filled = st.progress;
              fill.progress(filled);
            }
          }
        });
        return fill;
      }
    });
  }
  if (env.isTouch()) return;
  // фото едет медленнее страницы всё время, пока блок на экране: въезжает с отставанием photoLag, встаёт на место,
  // когда блок дошёл до верха экрана, и дальше уезжает вверх с той же медленной скоростью (сверху его край уже за экраном)
  if (photo) {
    const lag = () => env.rem(C.photoLag);
    gsap.fromTo(photo, {
      y: () => -lag()
    }, {
      y: () => lag() * (root.offsetHeight / window.innerHeight),
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true
      }
    });
  }
  // факты «лесенкой» едут быстрее страницы — между ними и крупным текстом расстояние «сжимается» на ходу
  root.querySelectorAll('.about-fact').forEach(fact => {
    gsap.fromTo(fact, {
      y: () => env.rem(C.factShift)
    }, {
      y: () => -env.rem(C.factShift),
      ease: 'none',
      scrollTrigger: {
        trigger: fact,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true
      }
    });
  });
}

/** Advantages: линия прогресса, номера и знак. Работает и при «уменьшении движения» — это индикатор прокрутки. */
function initAdvantages({
  gsap,
  ScrollTrigger,
  env
}) {
  const root = document.querySelector('[data-advantages]');
  if (!root) return;
  const line = root.querySelector('[data-advantages-line]');
  const fill = root.querySelector('[data-advantages-fill]');
  const items = [...root.querySelectorAll('[data-advantage]')];
  const sign = root.querySelector('[data-advantages-sign]');
  if (!line || !fill || !items.length) return;
  const reduced = env.isReduced();

  // на какой доле линии начинается каждый пункт
  let marks = [];
  const measure = () => {
    const box = line.getBoundingClientRect();
    marks = items.map(it => (it.getBoundingClientRect().top - box.top) / (box.height || 1));
  };
  // знак: колесо, как во 2-м варианте прелоадера. Шаг = сколько пунктов пройдено (0 — заливка ещё не началась,
  // горит только центр). На каждом шаге колесо поворачивается на 1/4 оборота по часовой, и синеет лепесток, который
  // в начале поворота стоит снизу (шаги 1 и 3) или сверху (шаги 2 и 4). «Снизу» у этого знака — нижний левый угол,
  // «сверху» — верхний правый. Какой это лепесток колеса: шаг 1 — нижний левый; после 90° сверху справа стоит бывший
  // верхний левый; после 180° снизу слева — бывший верхний правый; после 270° сверху справа — бывший нижний правый.
  // К концу синий весь знак. При прокрутке вверх — так же обратно.
  const wheel = sign && sign.querySelector('svg');
  const petals = sign ? ['bl', 'tl', 'tr', 'br'].map(k => sign.querySelector(`.about-sign__petal--${k}`)) : [];
  let step = -1;
  const turn = s => {
    if (s === step || !wheel) return;
    step = s;
    petals.forEach((el, i) => el && el.classList.toggle('is-lit', i < s));
    gsap.to(wheel, {
      rotation: s * 90,
      duration: reduced ? 0 : ABOUT.sign.turn,
      ease: 'site',
      overwrite: true
    });
  };
  let active = -1;
  const update = p => {
    gsap.set(fill, {
      scaleY: p
    });
    line.classList.toggle('is-done', p >= 0.999);
    let now = 0;
    marks.forEach((m, i) => {
      if (p >= m - 0.001) now = i;
    });
    turn(p > 0 ? now + 1 : 0);
    if (now === active) return;
    active = now;
    items.forEach((it, i) => it.classList.toggle('is-reached', i <= now));
  };
  const pos = `${Math.round(ABOUT.readLine * 100)}%`;
  ScrollTrigger.create({
    trigger: line,
    start: `top ${pos}`,
    end: `bottom ${pos}`,
    onRefresh: self => {
      measure();
      update(self.progress);
    },
    onUpdate: self => update(self.progress)
  });
  if (wheel) gsap.set(wheel, {
    transformOrigin: '50% 50%'
  });
  measure();
  update(0);
  if (reduced) return;

  // --- появление: линия прочерчивается сверху вниз, номера поднимаются вместе со своими пунктами, знак проявляется
  // из прозрачности уже с синим центром (как во 2-м варианте прелоадера)
  const track = line.querySelector('.advantages__track');
  const dots = line.querySelectorAll('.advantages__dot');
  gsap.set(track, {
    scaleY: 0
  });
  gsap.set(dots, {
    scale: 0
  });
  ScrollTrigger.create({
    trigger: line,
    start: 'top 88%',
    once: true,
    onEnter: () => {
      gsap.to(track, {
        scaleY: 1,
        duration: _utils_motion__WEBPACK_IMPORTED_MODULE_6__.T.long,
        ease: 'site'
      });
      gsap.to(dots, {
        scale: 1,
        duration: _utils_motion__WEBPACK_IMPORTED_MODULE_6__.T.mid,
        ease: 'site',
        stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_6__.T.long - _utils_motion__WEBPACK_IMPORTED_MODULE_6__.T.mid
      });
    }
  });
  items.forEach(it => {
    const num = it.querySelector('.advantage__num');
    gsap.set(num, {
      y: 24,
      autoAlpha: 0
    });
    ScrollTrigger.create({
      trigger: it,
      start: 'top 88%',
      once: true,
      onEnter: () => gsap.to(num, {
        y: 0,
        autoAlpha: 1,
        duration: _utils_motion__WEBPACK_IMPORTED_MODULE_6__.T.base,
        ease: 'site',
        overwrite: true
      })
    });
  });
  if (sign) {
    gsap.set(sign, {
      autoAlpha: 0
    });
    ScrollTrigger.create({
      trigger: sign,
      start: 'top 92%',
      once: true,
      onEnter: () => gsap.to(sign, {
        autoAlpha: 1,
        duration: _utils_motion__WEBPACK_IMPORTED_MODULE_6__.T.fast,
        ease: 'site',
        delay: 0.2
      })
    });
  }
}

/** Services: лента карточек и фон. Сами карточки (появление, иконки) — initServices. */
const WAVES_EARLY = 3000; // мс после готовности страницы: первый экран уже доиграл появление

function initAboutServices({
  gsap,
  ScrollTrigger,
  env,
  ready
}) {
  const root = document.querySelector('[data-about-services]');
  if (!root) return;
  const viewport = root.querySelector('[data-about-services-viewport]');
  const track = root.querySelector('[data-about-services-track]');
  // ленту не тянут мышью и не крутят колесом вбок — её ведёт только прокрутка страницы (grab: false); на телефоне
  // и планшете так же: блок закрепляется во весь экран, и карточки едут, пока прокручивают страницу
  const drag = viewport && track ? (0,_drag_track__WEBPACK_IMPORTED_MODULE_0__.dragTrack)({
    gsap,
    env
  }, viewport, track, {
    grab: false
  }) : null;

  // фон — волны. Кадры идут, только пока блок на экране. Сам холст заводится заранее — через несколько секунд
  // после загрузки, когда браузер свободен (читают первый экран): создание холста и сборка шейдеров стоят
  // ~100 мс, и при заводе «на подходе» к блоку прокрутка в этом месте спотыкалась. Если до блока докрутили
  // раньше — заводится, когда он подходит к экрану (тоже по шагам в разных кадрах, см. waves-3d.js).
  const wavesBox = root.querySelector('[data-about-services-waves]');
  if (wavesBox) {
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      io.disconnect();
      (0,_waves_3d__WEBPACK_IMPORTED_MODULE_5__.initWaves3d)(wavesBox, {
        reduced: env.isReduced(),
        mouse: !env.isTouch()
      }).then(waves => {
        if (!waves) return; // нет WebGL — остаётся тёмный фон секции
        if (new URLSearchParams(window.location.search).has('tune')) {
          window.waves3d = _waves_3d__WEBPACK_IMPORTED_MODULE_5__.WAVES3D;
          window.waves = waves;
        }
        waves.start();
        waves.render(); // первый кадр сразу, затем холст проявляется
        requestAnimationFrame(() => root.classList.add('is-waves'));
      });
    };
    const io = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) start();
    }, {
      rootMargin: '100% 0px'
    });
    io.observe(root);
    const idle = fn => window.requestIdleCallback ? window.requestIdleCallback(fn, {
      timeout: 3000
    }) : setTimeout(fn, 200);
    (ready || Promise.resolve()).then(() => setTimeout(() => idle(start), WAVES_EARLY));
  }

  // лента: блок закрепляется, прокрутка ведёт ленту до конца, потом страница едет дальше
  if (drag && drag.to && !env.isReduced()) {
    const C = ABOUT.services;
    const ease = gsap.parseEase(C.ease);
    const run = () => Math.max(1, Math.round(drag.range() * C.distance));
    const lead = () => Math.round(window.innerHeight * C.lead);
    const tail = () => Math.round(window.innerHeight * C.tail);
    // закреплённый блок — не ниже экрана при любой ширине (.is-pinned в _about.scss): в узком окне с мышью блок был
    // ниже экрана, и, пока он стоял, соседние блоки уезжали — над или под ним открывалась пустота («отрывался»)
    root.classList.add('is-pinned');
    // на сенсорных экранах — верхом к верху: блок выше «малого» экрана (lvh, см. _about.scss), и при закреплении
    // по низу заголовок уходил бы за верх, пока у Safari видна нижняя панель
    const touch = env.isTouch();
    const edge = () => touch ? 'top top' : 'bottom bottom';
    // На сенсорных экранах закрепление — position: sticky внутри «дорожки» (обёртка выше блока на длину хода ленты):
    // его ведёт сам браузер вместе с прокруткой. Закрепление ScrollTrigger (position: fixed) при прокрутке пальцем
    // включается из скрипта на кадр-другой позже, чем страница доезжает, — блок подпрыгивал («фиксируется с прыжком»).
    let lane = null;
    if (touch) {
      lane = document.createElement('div');
      lane.className = 'about-services-lane';
      root.before(lane);
      lane.append(root);
      root.classList.add('is-sticky');
      // высота дорожки — до того, как сцены пересчитают свои позиции (они ниже по странице)
      const size = () => {
        lane.style.height = `${root.offsetHeight + run()}px`;
      };
      size();
      ScrollTrigger.addEventListener('refreshInit', size);
    } else {
      ScrollTrigger.create({
        trigger: root,
        start: () => edge(),
        end: () => `+=${run()}`,
        pin: root,
        invalidateOnRefresh: true
      });
    }
    // ход ленты — свой отрезок: от «за lead до закрепления» до «через tail после отпускания»
    ScrollTrigger.create({
      trigger: lane || root,
      start: () => `${edge()}+=${lead()}`,
      end: () => `${edge()}-=${run() + tail()}`,
      invalidateOnRefresh: true,
      onUpdate: self => drag.to(-drag.range() * ease(self.progress)),
      // перешли блок рывком (якорь, кнопка «вверх») — лента сразу в нужном крае
      onLeave: () => drag.to(-drag.range()),
      onLeaveBack: () => drag.to(0)
    });
  }
}

/***/ }),

/***/ "./src/js/components/drag-cursor.js":
/*!******************************************!*\
  !*** ./src/js/components/drag-cursor.js ***!
  \******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   dragCursor: function() { return /* binding */ dragCursor; }
/* harmony export */ });
/* harmony import */ var _utils_motion__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/motion */ "./src/js/utils/motion.js");
/**
 * Курсор-кнопка DRAG над лентой, которую тянут мышью (галерея на Projects / About, лента фото в pop-up проекта).
 *  — заменяет системный курсор (над лентой он скрыт в CSS) и стоит ровно под ним, без задержки;
 *  — появляется, только когда курсор над лентой, при уходе — сжимается в точку;
 *  — пока ленту тянут, чуть сжимается (press(true / false) — из onDrag ленты);
 *  — enabled() (необязательно): false — тянуть нечего, вместо кнопки обычный курсор (класс is-static у viewport).
 * Положение пересчитывается каждый кадр, пока курсор над лентой: страница может прокручиваться под неподвижной мышью.
 * На тач-устройствах ничего не делает (кнопка скрыта в CSS).
 */

function dragCursor({
  gsap,
  env
}, viewport, pill, {
  enabled = () => true
} = {}) {
  const none = {
    press() {},
    hide() {}
  };
  if (!pill || env.isTouch()) return none;
  const reduced = env.isReduced();
  const setX = gsap.quickSetter(pill, 'x', 'px');
  const setY = gsap.quickSetter(pill, 'y', 'px');
  gsap.set(pill, {
    xPercent: -50,
    yPercent: -50,
    x: 0,
    y: 0,
    scale: 0
  });
  let over = false;
  let pressed = false;
  let cx = 0;
  let cy = 0;

  // кнопка стоит в левом верхнем углу ленты (left / top: 0) и сдвигается к курсору
  const place = () => {
    const r = viewport.getBoundingClientRect();
    setX(cx - r.left);
    setY(cy - r.top);
  };
  const scaleTo = () => {
    const s = over ? pressed ? 0.88 : 1 : 0;
    if (reduced) gsap.set(pill, {
      scale: s
    });else gsap.to(pill, {
      scale: s,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.hover,
      ease: 'soft',
      overwrite: 'auto'
    });
  };
  const onMove = e => {
    if (e.pointerType !== 'mouse') return;
    cx = e.clientX;
    cy = e.clientY;
    if (!over) {
      if (!enabled()) {
        viewport.classList.add('is-static');
        return;
      }
      viewport.classList.remove('is-static');
      over = true;
      place();
      gsap.ticker.add(place);
      scaleTo();
    }
  };
  const onLeave = () => {
    viewport.classList.remove('is-static');
    if (!over) return;
    over = false;
    gsap.ticker.remove(place);
    scaleTo();
  };
  viewport.addEventListener('pointermove', onMove);
  viewport.addEventListener('pointerleave', onLeave);
  return {
    press(on) {
      pressed = on;
      if (over) scaleTo();
    },
    hide: onLeave
  };
}

/***/ }),

/***/ "./src/js/components/drag-track.js":
/*!*****************************************!*\
  !*** ./src/js/components/drag-track.js ***!
  \*****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   dragTrack: function() { return /* binding */ dragTrack; }
/* harmony export */ });
/**
 * Лента, которую тянут мышью: viewport — окно (overflow: hidden), track — полоса внутри.
 *  — пока тянут мышью, полоса идёт ровно за курсором (1:1, без запаздывания), после отпускания докатывается
 *    по инерции; колесо / тачпад двигают её на столько же, на сколько обычную прокрутку, с коротким сглаживанием;
 *  — за краями — «резинка», при отпускании полоса возвращается;
 *  — горизонтальная прокрутка тачпадом / колесом с Shift тоже двигает ленту;
 *  — на тач-устройствах — обычная прокрутка пальцем (класс is-native), без JS-движения.
 * Зацикленная лента (loop: () => период, px): краёв нет, полоса едет бесконечно в обе стороны.
 *   В полосе лежит несколько одинаковых копий кадров (их кладёт вызывающий код), период — ширина одной копии
 *   вместе с промежутком. Полоса сдвигается на остаток от деления на период, поэтому подмены не видно.
 *   Тянется пальцем и на тач-устройствах (обычная прокрутка зациклиться не может); вертикальная прокрутка
 *   страницы остаётся у браузера (touch-action: pan-y).
 * grab: false — ленту не тянут мышью и не крутят колесом вбок: она двигается только через to() / nudge()
 *   (About Us, Services: ленту ведёт прокрутка страницы). Курсор обычный (класс is-static). Вместе с grab: false
 *   лента и на тач-устройствах двигается через to() (не обычной прокруткой пальцем): её ведёт прокрутка страницы.
 * Возвращает { reset(), refresh(), destroy(), nudge(dx), range() }: nudge — сдвинуть ленту на dx px (плавно, в пределах
 * краёв; пока тянут мышью — не действует), range — на сколько px лента может уехать влево. На тач-устройствах
 * (обычная прокрутка) nudge нет.
 */
function dragTrack({
  gsap,
  env
}, viewport, track, {
  onDrag,
  loop = null,
  grab = true
} = {}) {
  if (env.isTouch() && !loop && grab) {
    viewport.classList.add('is-native');
    return {
      reset() {
        viewport.scrollLeft = 0;
      },
      refresh() {},
      destroy() {
        viewport.classList.remove('is-native');
      }
    };
  }
  const setX = gsap.quickSetter(track, 'x', 'px');
  let x = 0; // текущее положение
  let target = 0; // куда едем
  let min = 0; // крайнее левое положение (≤ 0)
  let period = 0; // для зацикленной ленты: ширина одной копии кадров
  let down = false;
  let moved = false;
  let startX = 0;
  let startTarget = 0;
  let lastX = 0;
  let velocity = 0;
  let running = false;
  // как полоса догоняет target: 'drag' — сразу (тянут мышью), 'wheel' — за ~0,1 с (колесо, тачпад),
  // 'ease' — мягко (докат, «резинка», nudge / to)
  let mode = 'ease';
  const DECAY = {
    drag: 0,
    wheel: 0.6,
    ease: 0.88
  }; // какая доля расстояния остаётся за кадр (60 Гц)

  const clamp = v => loop ? v : Math.min(0, Math.max(min, v));
  // за краем полоса идёт втрое медленнее курсора (у зацикленной краёв нет)
  const rubber = v => loop ? v : v > 0 ? v / 3 : v < min ? min + (v - min) / 3 : v;
  const unrubber = v => loop ? v : v > 0 ? v * 3 : v < min ? min + (v - min) * 3 : v;
  // зацикленная: на экране — остаток от деления на период; ноль соответствует началу второй копии,
  // так что слева от первого кадра всегда есть хвост предыдущей копии
  const place = v => loop && period ? (v % period + period) % period - 2 * period : v;
  const measure = () => {
    if (loop) {
      period = loop() || 0;
    } else {
      const cs = getComputedStyle(viewport);
      const inner = viewport.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      min = Math.min(0, inner - track.scrollWidth);
    }
    if (!down) {
      target = clamp(target);
      run();
    }
    setX(place(x));
  };
  const tick = (time, delta) => {
    const k = 1 - Math.pow(DECAY[mode], delta / 16.667); // одинаковая плавность при любой частоте кадров
    x += (target - x) * k;
    if (!down && Math.abs(target - x) < 0.05) {
      mode = 'ease';
      x = target;
      // зацикленная: остановились — возвращаем числа к одному периоду (на экране ничего не меняется)
      if (loop && period) {
        const k2 = Math.floor(x / period) * period;
        x -= k2;
        target -= k2;
      }
      stop();
    }
    setX(place(x));
  };
  function run() {
    if (!running) {
      running = true;
      gsap.ticker.add(tick);
    }
  }
  function stop() {
    if (running) {
      running = false;
      gsap.ticker.remove(tick);
    }
  }
  const onDown = e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    down = true;
    moved = false;
    startX = lastX = e.clientX;
    startTarget = unrubber(x); // хватаем полосу там, где она сейчас стоит (даже если докатывалась)
    target = x;
    mode = 'drag';
    velocity = 0;
    viewport.classList.add('is-dragging');
    onDrag && onDrag(true);
    run();
  };
  const onMove = e => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) moved = true;
    velocity = e.clientX - lastX;
    lastX = e.clientX;
    target = rubber(startTarget + dx);
    x = target;
    setX(place(x)); // сразу, не дожидаясь кадра: полоса не отстаёт от курсора
  };
  const onUp = () => {
    if (!down) return;
    down = false;
    viewport.classList.remove('is-dragging');
    onDrag && onDrag(false);
    mode = 'ease';
    target = clamp(target + velocity * 14); // докат по инерции
    run();
  };
  // после перетаскивания клик по содержимому не срабатывает
  const onClick = e => {
    if (moved) {
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    }
  };
  const onWheel = e => {
    const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
    if (!dx || Math.abs(dx) < Math.abs(e.shiftKey ? 0 : e.deltaY)) return;
    e.preventDefault();
    if (mode !== 'wheel') {
      target = x;
      mode = 'wheel';
    }
    target = clamp(target - dx);
    run();
  };
  const noNativeDrag = e => e.preventDefault();
  if (grab) {
    viewport.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    viewport.addEventListener('click', onClick, true);
    viewport.addEventListener('wheel', onWheel, {
      passive: false
    });
    viewport.addEventListener('dragstart', noNativeDrag);
  } else {
    viewport.classList.add('is-static');
  }
  const ro = new ResizeObserver(measure);
  ro.observe(viewport);
  ro.observe(track);
  measure();
  return {
    reset() {
      x = target = 0;
      measure();
    },
    nudge(dx) {
      if (down || !dx) return;
      mode = 'ease';
      target = clamp(target + dx);
      run();
    },
    // поставить ленту в положение v (0 … −range), с тем же плавным догоном; пока тянут мышью — не мешает
    to(v) {
      if (down) return;
      mode = 'ease';
      target = clamp(v);
      run();
    },
    range: () => -min,
    refresh: measure,
    destroy() {
      stop();
      ro.disconnect();
      viewport.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      viewport.removeEventListener('click', onClick, true);
      viewport.removeEventListener('wheel', onWheel);
      viewport.removeEventListener('dragstart', noNativeDrag);
      gsap.set(track, {
        clearProps: 'transform'
      });
    }
  };
}

/***/ }),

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

/***/ "./src/js/components/gallery.js":
/*!**************************************!*\
  !*** ./src/js/components/gallery.js ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initGallery: function() { return /* binding */ initGallery; }
/* harmony export */ });
/* harmony import */ var _drag_track__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./drag-track */ "./src/js/components/drag-track.js");
/* harmony import */ var _drag_cursor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./drag-cursor */ "./src/js/components/drag-cursor.js");
/* harmony import */ var _utils_motion__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/motion */ "./src/js/utils/motion.js");
/* harmony import */ var _utils_presets__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/presets */ "./src/js/utils/presets.js");
/**
 * Галерея работ: лента фото.
 *  — появление: кадры поднимаются по очереди, фото внутри «доезжает» из увеличения;
 *  — лента зациклена: тянется мышью (и пальцем на тач-экранах) с инерцией бесконечно в обе стороны
 *    (drag-track.js, режим loop). Для этого в ленте лежат копии кадров: две — перед настоящими
 *    (слева от первого кадра виден хвост последнего), и сколько нужно — после, чтобы правый край не пустел;
 *    копии скрыты от экранного диктора;
 *  — пока секция проходит экран, лента чуть сдвигается влево вместе со скроллом;
 *  — курсор-кнопка DRAG (drag-cursor.js): появляется, только когда курсор над лентой, стоит ровно под ним
 *    и сжимается при перетаскивании.
 */




function initGallery(site) {
  const {
    gsap,
    ScrollTrigger,
    env
  } = site;
  const root = document.querySelector('[data-gallery]');
  if (!root) return;
  const viewport = root.querySelector('[data-gallery-viewport]');
  const shift = root.querySelector('[data-gallery-shift]');
  const track = root.querySelector('[data-gallery-track]');
  const originals = [...root.querySelectorAll('[data-gallery-item]')];
  const N = originals.length;
  const pill = root.querySelector('[data-gallery-drag]');
  const reduced = env.isReduced();
  const touch = env.isTouch();

  // --- копии кадров для бесконечной ленты
  const copySet = () => originals.map(li => {
    const c = li.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    c.querySelectorAll('img').forEach(img => {
      img.alt = '';
    });
    return c;
  });
  track.prepend(...copySet(), ...copySet());
  // период — от первого кадра одной копии до первого кадра следующей (с промежутком), с долями пикселя
  const period = () => track.children[N].getBoundingClientRect().left - track.children[0].getBoundingClientRect().left;
  // всего копий нужно 3 + (ширина окна / период): лента стоит со сдвигом от −2 до −1 периода
  const fill = () => {
    const p = period();
    if (!p) return;
    const need = 3 + Math.floor(viewport.clientWidth / p);
    while (track.children.length / N < need) track.append(...copySet());
  };
  fill();
  new ResizeObserver(fill).observe(viewport);
  const items = [...track.children];
  const cursor = (0,_drag_cursor__WEBPACK_IMPORTED_MODULE_1__.dragCursor)({
    gsap,
    env
  }, viewport, pill);
  (0,_drag_track__WEBPACK_IMPORTED_MODULE_0__.dragTrack)({
    gsap,
    env
  }, viewport, track, {
    loop: period,
    onDrag: cursor.press
  });
  if (reduced) return;

  // --- появление
  gsap.set(items, {
    y: _utils_presets__WEBPACK_IMPORTED_MODULE_3__.SHIFT.card,
    autoAlpha: 0
  });
  ScrollTrigger.create({
    trigger: viewport,
    start: 'top 85%',
    once: true,
    onEnter: () => {
      // по порядку на экране: хвост копии слева, затем первый кадр и дальше (копии левее — сразу, их не видно)
      const order = i => Math.max(0, i - (2 * N - 1)) * _utils_motion__WEBPACK_IMPORTED_MODULE_2__.S.step;
      // кадры — по общему правилу карточек с фото (utils/presets.js)
      (0,_utils_presets__WEBPACK_IMPORTED_MODULE_3__.cardsIn)(gsap, items, {
        stagger: order
      });
      (0,_utils_presets__WEBPACK_IMPORTED_MODULE_3__.mediaIn)(gsap, items.map(it => it.querySelector('img')), {
        stagger: order
      });
    }
  });

  // --- лента едет вместе со скроллом (отдельная обёртка, чтобы не спорить с перетаскиванием)
  if (!touch) {
    gsap.fromTo(shift, {
      x: () => env.rem(40)
    }, {
      x: () => -env.rem(40),
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.2,
        invalidateOnRefresh: true
      }
    });
  }
}

/***/ }),

/***/ "./src/js/components/licenses.js":
/*!***************************************!*\
  !*** ./src/js/components/licenses.js ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initLicenses: function() { return /* binding */ initLicenses; }
/* harmony export */ });
/* harmony import */ var _utils_motion__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/motion */ "./src/js/utils/motion.js");
/* harmony import */ var _utils_presets__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/presets */ "./src/js/utils/presets.js");


/**
 * Лицензии: вкладки-фильтры и «Show more».
 *
 * Устроено просто, чтобы на iPad и телефоне ничего не ломалось:
 *  — смена вкладки: видимые плашки быстро гаснут → список меняется → высота колонки плавно перетекает к новой,
 *    новые плашки выезжают снизу по очереди, номер, название и «View PDF» — из-под маски;
 *  — «Show more»: кнопка гаснет, колонка вытягивается, новые плашки выезжают, прежние остаются на месте;
 *  — плашки ниже экрана не анимируются вслепую — выезжают, когда до них докрутят;
 *  — нажатие во время перестройки не ждёт и не наслаивается: прошлая перестройка останавливается,
 *    новая начинается с того места, где была прошлая (высота не прыгает);
 *  — никаких копий поверх списка и постоянных слоёв (will-change / translate3d) на надписях — на iOS из-за них
 *    пропадали куски плашек и наезжал текст;
 *  — общий ScrollTrigger.refresh() не вызываем: на телефоне он подкручивал страницу. Пересчитываем только триггеры
 *    от блока и ниже — у тех, что выше, положение не меняется.
 */
const PAGE = 6;
const OUT = _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.fast * 0.6; // уход плашек — быстрее появления
const IN = _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.mid; // перестройка по нажатию: высота и появление новых плашек
const EASE = 'list'; // высота колонки
// новые плашки по нажатию — без медленного разгона: блок не стоит пустым между старыми и новыми плашками
const EASE_IN = 'soft';
function initLicenses({
  gsap,
  ScrollTrigger,
  env
}) {
  const root = document.querySelector('[data-licenses]');
  if (!root) return;
  const tabs = [...root.querySelectorAll('[data-filter]')];
  const list = root.querySelector('[data-licenses-list]');
  const box = list.parentElement; // колонка «список + Show more» — её высоту и ведём
  const rows = [...list.querySelectorAll('.doc-row')];
  const more = root.querySelector('[data-licenses-more]');
  const empty = root.querySelector('[data-licenses-empty]');
  const divider = root.querySelector('[data-licenses-divider]');
  const reduced = env.isReduced();
  let filter = 'all';
  let expanded = false;

  /** Что должно быть видно при текущих filter / expanded — без изменения DOM. */
  const target = () => {
    const found = rows.filter(r => filter === 'all' || r.dataset.cat === filter);
    const shown = expanded ? found : found.slice(0, PAGE);
    return {
      items: found.length ? shown : [empty],
      more: !expanded && found.length > PAGE
    };
  };
  const visible = () => [...rows, empty].filter(el => !el.hidden);
  const apply = () => {
    const t = target();
    [...rows, empty].forEach(el => {
      el.hidden = !t.items.includes(el);
    });
    more.hidden = !t.more;
  };
  const texts = els => els.flatMap(el => [...el.querySelectorAll('.doc-row__in')]);

  /** Плашки снизу по очереди, текст — из-под маски чуть следом. Все сдвиги снимаются в конце. */
  const rowsIn = (els, {
    duration = _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.base,
    stagger = _utils_motion__WEBPACK_IMPORTED_MODULE_0__.S.step,
    ease = 'site'
  } = {}) => {
    const tl = gsap.timeline();
    tl.fromTo(els, {
      y: _utils_presets__WEBPACK_IMPORTED_MODULE_1__.SHIFT.row,
      autoAlpha: 0
    }, {
      y: 0,
      autoAlpha: 1,
      duration,
      ease,
      stagger,
      clearProps: 'transform,opacity,visibility'
    }, 0);
    const t = texts(els);
    if (t.length) tl.fromTo(t, {
      yPercent: 140
    }, {
      yPercent: 0,
      duration,
      ease,
      stagger: stagger / 2,
      clearProps: 'transform'
    }, duration * 0.1);
    return tl;
  };

  // Появление по прокрутке: плашки и кнопка, которые ещё ниже экрана
  let watchers = [];
  const unwatch = () => {
    watchers.forEach(st => st.kill());
    watchers = [];
  };
  const watch = (els, withMore) => {
    if (els.length) {
      gsap.set(els, {
        autoAlpha: 0
      });
      watchers.push(...ScrollTrigger.batch(els, {
        start: 'top 95%',
        once: true,
        onEnter: b => rowsIn(b)
      }));
    }
    if (withMore) {
      (0,_utils_presets__WEBPACK_IMPORTED_MODULE_1__.moreHide)(gsap, more);
      watchers.push(ScrollTrigger.create({
        trigger: more,
        start: 'top 96%',
        once: true,
        onEnter: () => (0,_utils_presets__WEBPACK_IMPORTED_MODULE_1__.moreIn)(gsap, more)
      }));
    }
  };

  // Триггеры, чьё положение зависит от высоты блока: сам блок, всё внутри и ниже (и обёртки страницы)
  const affected = () => ScrollTrigger.getAll().filter(st => {
    if (!st.trigger) return false;
    const pos = root.compareDocumentPosition(st.trigger);
    return !(pos & Node.DOCUMENT_POSITION_PRECEDING) || pos & Node.DOCUMENT_POSITION_CONTAINS;
  });
  const refresh = () => {
    const sts = affected();
    if (sts.some(st => st.pin)) {
      ScrollTrigger.refresh();
      return;
    }
    sts.forEach(st => st.refresh());
    ScrollTrigger.update();
  };
  // фон формы ниже двигается за прокруткой: если он рядом с экраном, ведём его вместе с высотой, иначе прыгнет в конце
  const nearBelow = () => affected().filter(st => root.compareDocumentPosition(st.trigger) & Node.DOCUMENT_POSITION_FOLLOWING && !root.contains(st.trigger) && st.trigger.getBoundingClientRect().top < window.innerHeight * 1.5);
  let run = null; // текущая перестройка
  const halt = () => {
    if (run) {
      run.kill();
      run = null;
    }
    gsap.killTweensOf(box);
  };

  /**
   * Перестройка списка. mutate меняет filter / expanded. keep — прежние плашки, которые остаются, не трогаем
   * («Show more»); без keep уходят и заново выезжают все (смена вкладки — плашки сдвигаются по местам).
   */
  const change = (mutate, keep = false) => {
    const before = visible();
    const moreBefore = !more.hidden;
    mutate();
    if (reduced) {
      apply();
      refresh();
      return;
    }
    halt();
    unwatch();
    const t = target();
    const leaving = [...before.filter(el => !keep || !t.items.includes(el)), ...(moreBefore ? [more] : [])];
    const staying = keep ? before.filter(el => t.items.includes(el)) : [];

    // высота колонки замирает на текущей (в том числе посреди прошлой перестройки) — дальше только плавно
    gsap.set(box, {
      height: box.offsetHeight,
      overflow: 'hidden'
    });
    gsap.killTweensOf([...leaving, ...texts(leaving), ...staying, ...texts(staying)]);
    // оставшиеся (если прошлую перестройку прервали на середине) — доводим до места
    if (staying.length) {
      gsap.to(staying, {
        y: 0,
        autoAlpha: 1,
        duration: OUT,
        ease: EASE,
        clearProps: 'transform,opacity,visibility'
      });
      gsap.to(texts(staying), {
        yPercent: 0,
        duration: OUT,
        ease: EASE,
        clearProps: 'transform'
      });
    }
    const swap = () => {
      apply();
      const coming = visible().filter(el => !staying.includes(el));
      gsap.killTweensOf([...coming, ...texts(coming), more]);
      gsap.set(coming, {
        autoAlpha: 0
      });
      if (!more.hidden) (0,_utils_presets__WEBPACK_IMPORTED_MODULE_1__.moreHide)(gsap, more);

      // новая высота и что окажется ниже экрана — меряем в конечной раскладке
      const from = box.offsetHeight;
      box.style.height = '';
      const to = box.offsetHeight;
      const edge = window.innerHeight;
      const now = coming.filter(el => el.getBoundingClientRect().top < edge);
      const later = coming.filter(el => !now.includes(el));
      const moreNow = !more.hidden && more.getBoundingClientRect().top < edge;
      const moreLater = !more.hidden && !moreNow;
      gsap.set(box, {
        height: from
      });
      const near = nearBelow();
      run = gsap.timeline({
        onComplete: () => {
          run = null;
        }
      });
      run.to(box, {
        height: to,
        duration: IN,
        ease: EASE,
        onUpdate: near.length ? () => near.forEach(st => {
          st.refresh();
          st.update();
        }) : undefined,
        onComplete: () => {
          gsap.set(box, {
            clearProps: 'height,overflow'
          });
          refresh();
          watch(later, moreLater); // плашки ниже экрана выедут, когда до них докрутят
        }
      }, 0);
      if (now.length) run.add(rowsIn(now, {
        duration: IN,
        stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.S.fine,
        ease: EASE_IN
      }), 0);
      if (moreNow) run.add((0,_utils_presets__WEBPACK_IMPORTED_MODULE_1__.moreIn)(gsap, more), IN * 0.5);
    };
    if (leaving.length) {
      run = gsap.timeline({
        onComplete: swap
      });
      run.to(leaving, {
        autoAlpha: 0,
        duration: OUT,
        ease: 'power2.out'
      });
    } else swap();
  };
  tabs.forEach(tab => tab.addEventListener('click', () => {
    if (tab.dataset.filter === filter) return;
    tabs.forEach(el => {
      const on = el === tab;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-selected', String(on));
    });
    change(() => {
      filter = tab.dataset.filter;
      expanded = false;
    });
  }));
  more.addEventListener('click', () => {
    if (expanded) return;
    change(() => {
      expanded = true;
    }, true);
  });
  apply();
  if (reduced) return;
  gsap.from(divider, {
    scaleX: 0,
    duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.slow,
    ease: 'site',
    scrollTrigger: {
      trigger: divider,
      start: 'top 90%',
      once: true
    }
  });
  const tabEls = root.querySelectorAll('.licenses__tab');
  (0,_utils_presets__WEBPACK_IMPORTED_MODULE_1__.tabsHide)(gsap, tabEls);
  ScrollTrigger.create({
    trigger: divider,
    start: 'top 85%',
    once: true,
    onEnter: () => (0,_utils_presets__WEBPACK_IMPORTED_MODULE_1__.tabsIn)(gsap, tabEls)
  });

  // первое появление — по прокрутке
  watch(visible(), !more.hidden);
}

/***/ }),

/***/ "./src/js/components/page-hero.js":
/*!****************************************!*\
  !*** ./src/js/components/page-hero.js ***!
  \****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initPageHero: function() { return /* binding */ initPageHero; }
/* harmony export */ });
/* harmony import */ var _page_intro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./page-intro */ "./src/js/components/page-intro.js");
/* harmony import */ var _utils_motion__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/motion */ "./src/js/utils/motion.js");
/* harmony import */ var _utils_hero_exit__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/hero-exit */ "./src/js/utils/hero-exit.js");
/**
 * Первый экран внутренней страницы (миксин +pageHero: Social responsibility, Career) — логика как у первого экрана главной.
 *  — Появление после раскрытия шторок: слой страницы (.page-hero__3d — модель или картинка) «доезжает» из увеличения,
 *    заголовок построчно выезжает из-под маски (график «soft»), «крошки» поднимаются снизу, кнопка «вниз» — из-под маски.
 *  — При скролле фон едет вместе с экраном и слегка увеличивается, текст поднимается, размывается и гаснет
 *    к середине экрана (utils/hero-exit.js — так же, как на главной).
 *
 * Содержимое слоя .page-hero__3d компонент не трогает — им управляет сама страница (у слоя меняется только
 * масштаб и прозрачность целиком). Ничего ждать не нужно: initPageHero(site) вызывается один раз.
 */



function initPageHero({
  gsap,
  SplitText,
  env
}) {
  const hero = document.querySelector('[data-page-hero]');
  if (!hero || env.isReduced()) return;
  const bg = hero.querySelector('[data-page-hero-bg]');
  const slot = hero.querySelector('[data-page-hero-3d]');
  const title = hero.querySelector('[data-page-hero-title]');
  const crumbsBox = hero.querySelector('[data-page-hero-crumbs]');
  const crumbs = crumbsBox ? [...crumbsBox.children] : [];
  const downMask = hero.querySelector('[data-page-hero-down]');
  const down = downMask && downMask.querySelector('.btn');
  const gpu = {
    force3D: true
  };

  // --- стартовое состояние до раскрытия шторок. Заголовок разбиваем после загрузки шрифтов,
  // иначе переносы посчитаются по запасному шрифту.
  gsap.set(slot, {
    scale: 1.25,
    autoAlpha: 0
  });
  gsap.set(crumbs, {
    y: 24,
    autoAlpha: 0
  });
  if (down) gsap.set(down, {
    yPercent: 130,
    ...gpu
  });
  gsap.set(title, {
    autoAlpha: 0
  });
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const prepared = fontsReady.then(() => {
    const split = SplitText.create(title, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line'
    });
    gsap.set(split.lines, {
      yPercent: 140,
      ...gpu
    });
    gsap.set(title, {
      autoAlpha: 1
    });
    return split;
  });
  let introDone;
  const intro = new Promise(res => {
    introDone = res;
  });
  Promise.all([(0,_page_intro__WEBPACK_IMPORTED_MODULE_0__.whenOpened)(), prepared]).then(([, split]) => {
    const tl = gsap.timeline({
      defaults: {
        ease: 'site'
      },
      onComplete: introDone
    }).to(slot, {
      scale: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.long
    }, 0).to(slot, {
      autoAlpha: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.base
    }, 0).to(split.lines, {
      yPercent: 0,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.slow,
      ease: 'soft',
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.S.step,
      ...gpu
    }, 0.4).to(crumbs, {
      y: 0,
      autoAlpha: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.base,
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.S.step,
      clearProps: 'transform'
    }, 0.5);
    // кнопка выехала — маска больше не нужна: без неё при уходе со скроллом размытие кнопки не обрезается краями маски
    if (down) tl.to(down, {
      yPercent: 0,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.slow,
      ease: 'soft',
      ...gpu,
      onComplete: () => downMask.classList.add('is-shown')
    }, 0.85);
    // разбиение не откатываем сразу (revert менял бы вёрстку → рывок), только при смене ширины окна
    env.onWidthChange(() => {
      if (split.isSplit) split.revert();
    });
  });

  // --- уход при скролле (как на главной) — собирается, пока шторки ещё закрыты (holdReveal ждёт): сборка ухода
  // текста — ~30 мс одним куском, в момент ухода прелоадера первый экран из-за неё на 2–3 кадра замирал (hero.js)
  (0,_page_intro__WEBPACK_IMPORTED_MODULE_0__.holdReveal)(prepared.then(split => {
    // фон едет вместе с экраном и слегка увеличивается
    gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    }).fromTo(bg, {
      scale: 1
    }, {
      scale: 1.12,
      ease: 'none',
      immediateRender: false
    }, 0);
    // текст уходит построчно (utils/hero-exit.js): строки заголовка, затем «крошки» вместе с кнопкой «вниз»
    const exit = (0,_utils_hero_exit__WEBPACK_IMPORTED_MODULE_2__.heroExit)(gsap, hero, () => [...(0,_utils_hero_exit__WEBPACK_IMPORTED_MODULE_2__.lineMasks)(title, split.isSplit ? split.lines : []), [crumbsBox, down]], {
      warmAfter: intro
    }); // размытые копии — после появления, иначе их растеризация останавливала наезд картинки
    // при смене ширины разбиение заголовка откатывается — пересобираем уход (кадром позже, после отката)
    env.onWidthChange(() => requestAnimationFrame(() => exit.rebuild()));
  }));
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

/***/ "./src/js/components/pipes-3d.js":
/*!***************************************!*\
  !*** ./src/js/components/pipes-3d.js ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PIPES3D: function() { return /* binding */ PIPES3D; },
/* harmony export */   initPipes3d: function() { return /* binding */ initPipes3d; }
/* harmony export */ });
/**
 * Трубы на первом экране страницы About Us («03. Дизайн / About Us / Main screen», слой « фы 2»).
 *
 * Трубы — это сам рендер из макета (images/about/pipes-*.webp), поэтому в покое они совпадают с макетом
 * точка в точку: форма, ракурс, свет, пропорции. Объём им даёт карта глубины (js/data/pipes-depth.png,
 * готовится скриптами tools/pipes-depth-raw.mjs и tools/pipes-depth.js): шейдер сдвигает точки картинки
 * тем сильнее, чем они ближе к зрителю. Ближние трубы идут за курсором, дальние — навстречу, как будто
 * вся конструкция слегка поворачивается вокруг своей середины.
 * Обе картинки встроены в скрипт страницы (data:-адреса): если сайт открыт файлом, без сервера, браузер
 * не даёт WebGL читать картинки с диска.
 *
 *  — Ближняя труба при сдвиге правильно перекрывает дальнюю: для каждой точки экрана шейдер идёт по слоям
 *    глубины от ближнего к дальнему и берёт первую точку картинки, которая оказалась на этом месте.
 *  — Движение — «пружина» без перелёта: трогается мягко, плавно останавливается (только мышь).
 *  — Рисует WebGL напрямую (один треугольник на весь холст, две текстуры) — без three.js.
 *  — Кадр перерисовывается, только пока что-то меняется.
 *  — Если WebGL недоступен, нет мыши или включено «уменьшение движения», остаётся обычная картинка из макета.
 *
 * Холст стоит в том же блоке и в тех же пропорциях, что картинка (см. scss/sections/_about.scss).
 */

const PIPES3D = {
  // покачивание за курсором: на сколько самая ближняя точка сдвигается относительно фона, когда курсор
  // у края экрана (доля ширины / высоты картинки)
  // 05.12.2026 увеличено вдвое по просьбе «больше реакции на курсор». Выше ~0,035 по краям труб
  // (U-образная труба, вентили) появляются вытянутые полосы фона — карта глубины не знает, что за трубой
  sway: {
    x: 0.026,
    y: 0.032
  },
  pivot: 0.55,
  // глубина «оси»: точки с такой глубиной стоят на месте (0 — фон, 1 — самая ближняя труба)
  stiffness: 5,
  // «жёсткость» пружины, 1/с: больше — быстрее догоняет курсор (90 % пути за ~0,8 с)
  maxWidth: 2048 // холст не шире (рендер в макете — 1920, крупнее рисовать незачем)
};
const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5); // (0,0) — левый верхний угол картинки
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

// Точка картинки q с глубиной d видна на экране в месте q + uShift * (d − uPivot). Для точки экрана vUv ищем
// самую ближнюю q, которая туда попала: идём по слоям глубины от 1 к 0 и останавливаемся, когда глубина
// картинки в проверяемой точке не меньше глубины слоя; место пересечения уточняем между двумя слоями делением пополам.
const FRAG = `
precision highp float;
uniform sampler2D uMap;    // рендер труб (цвет уже умножен на прозрачность)
uniform sampler2D uDepth;  // глубина: 0 — фон, 1 — самая ближняя точка
uniform vec2 uShift;       // сдвиг точки с глубиной 1 относительно точки с глубиной 0, доли картинки
uniform float uPivot;      // глубина, которая стоит на месте
varying vec2 vUv;
const int STEPS = 16;
const int REFINE = 5;
void main() {
  float zPrev = 1.0; // последний слой, на котором точка картинки ещё не дошла до этого места
  float z = 1.0;
  if (texture2D(uDepth, vUv - uShift * (1.0 - uPivot)).r < 1.0) {
    for (int i = 1; i <= STEPS; i++) {
      z = 1.0 - float(i) / float(STEPS);
      if (texture2D(uDepth, vUv - uShift * (z - uPivot)).r >= z) break;
      zPrev = z;
    }
    // между слоями zPrev (ещё не дошла) и z (уже перекрывает) — деление пополам
    float zHit = z;
    for (int i = 0; i < REFINE; i++) {
      z = 0.5 * (zPrev + zHit);
      if (texture2D(uDepth, vUv - uShift * (z - uPivot)).r >= z) zHit = z; else zPrev = z;
    }
    z = zHit;
  }
  gl_FragColor = texture2D(uMap, vUv - uShift * (z - uPivot));
}`;
const loadImage = src => new Promise((resolve, reject) => {
  const im = new Image();
  im.decoding = 'async';
  im.onload = () => resolve(im);
  im.onerror = reject;
  im.src = src;
});

/**
 * @param {HTMLElement} container — блок для холста
 * @param {object} o
 * @param {string} o.map — адрес рендера труб (с прозрачностью)
 * @param {string} o.depth — адрес карты глубины
 * @param {boolean} [o.reduced] — «уменьшение движения»: трубы остаются картинкой
 * @param {Promise} [o.start] — когда раскрылись шторки: с этого момента работает курсор
 * @param {Function} [o.onReady] — вызывается, когда трубы нарисованы (можно прятать картинку)
 * @param {Function} [o.onLost] — видеокарта потеряла контекст: холст пуст, картинку нужно показать снова
 * @returns {object|false} false — трубы остаются картинкой; иначе { set(x, y) } — для проверки и подбора
 */
function initPipes3d(container, {
  map,
  depth,
  reduced = false,
  start = Promise.resolve(),
  onReady,
  onLost
} = {}) {
  if (!container || !map || !depth || reduced) return false;
  // без мыши покачивать нечем — оставляем картинку (и не тратим память на холст)
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return false;
  const C = PIPES3D;
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false
  });
  if (!gl) return false;
  let program = null;
  let uniforms = null;
  let texMap = null;
  let texDepth = null;
  let imgMap = null; // загруженный рендер
  let imgDepth = null; // загруженная карта глубины
  let ready = false;

  // если браузер не дал прочитать картинку (или контекст потерян) — текстуры нет, остаётся картинка-заглушка
  const texture = (img, premultiply) => {
    if (!img || gl.isContextLost()) return null;
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); // цвета — ровно как в файле
    try {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    } catch (e) {
      gl.deleteTexture(t);
      return null;
    }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    // за краем кадра трубы «продолжаются» своим крайним рядом точек — при сдвиге у края не появляется пустота
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  };

  // программа и геометрия; заново — после потери контекста
  const setup = () => {
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    uniforms = {};
    for (const name of ['uMap', 'uDepth', 'uShift', 'uPivot']) uniforms[name] = gl.getUniformLocation(program, name);
    gl.uniform1i(uniforms.uMap, 0);
    gl.uniform1i(uniforms.uDepth, 1);
    gl.clearColor(0, 0, 0, 0);
    texMap = texture(imgMap, true);
    texDepth = texture(imgDepth, false);
    return true;
  };
  if (!setup()) return false;
  container.appendChild(canvas);
  const pointer = {
    x: 0,
    y: 0
  }; // куда смотрит курсор: −1…1 от середины экрана
  const cur = {
    x: 0,
    y: 0
  }; // куда трубы уже довернулись
  const vel = {
    x: 0,
    y: 0
  };
  const render = () => {
    if (!ready || gl.isContextLost()) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texMap);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, texDepth);
    gl.uniform2f(uniforms.uShift, C.sway.x * cur.x, C.sway.y * cur.y);
    gl.uniform1f(uniforms.uPivot, C.pivot);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // пружина с критическим затуханием, точный шаг — одинаково при любой частоте кадров
  const spring = (axis, dt) => {
    const w = C.stiffness;
    const y = cur[axis] - pointer[axis];
    const e = Math.exp(-w * dt);
    const c = vel[axis] + w * y;
    cur[axis] = pointer[axis] + (y + c * dt) * e;
    vel[axis] = (vel[axis] - w * c * dt) * e;
    return Math.abs(cur[axis] - pointer[axis]) + Math.abs(vel[axis]);
  };
  let raf = 0;
  let last = 0;
  let visible = true;
  let started = false;
  const loop = t => {
    const dt = last ? Math.min((t - last) / 1000, 0.1) : 0;
    last = t;
    const moving = spring('x', dt) + spring('y', dt);
    if (moving < 2e-4) {
      // встали — кадры больше не нужны (до следующего движения курсора)
      cur.x = pointer.x;
      cur.y = pointer.y;
      vel.x = 0;
      vel.y = 0;
      render();
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(loop);
    render();
  };
  const run = () => {
    if (!raf && ready && visible && !document.hidden) {
      last = 0;
      raf = requestAnimationFrame(loop);
    }
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  // обе текстуры на месте — рисуем первый кадр и сообщаем, что картинку-заглушку можно прятать
  const begin = () => {
    if (!texMap || !texDepth) return;
    const first = !ready;
    ready = true;
    render();
    if (first && onReady) onReady();
    run();
  };
  const layout = () => {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    const cw = Math.round(Math.min(w * Math.min(window.devicePixelRatio || 1, 2), C.maxWidth));
    const ch = Math.max(1, Math.round(cw * h / w));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
  };
  Promise.all([loadImage(map), loadImage(depth)]).then(([m, d]) => {
    imgMap = m;
    imgDepth = d;
    texMap = texture(m, true);
    texDepth = texture(d, false);
    begin();
  }).catch(() => {});
  const aim = (x, y) => {
    pointer.x = Math.min(1, Math.max(-1, x));
    pointer.y = Math.min(1, Math.max(-1, y));
    run();
  };
  start.then(() => {
    started = true;
  });
  window.addEventListener('pointermove', e => {
    if (!visible || !started || e.pointerType !== 'mouse') return;
    aim(e.clientX / window.innerWidth * 2 - 1, e.clientY / window.innerHeight * 2 - 1);
  }, {
    passive: true
  });
  document.documentElement.addEventListener('pointerleave', () => aim(0, 0));
  new ResizeObserver(() => {
    layout();
    render();
  }).observe(container);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      render();
      run();
    } else stop();
  }).observe(container);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : run());

  // видеокарта «отвалилась» и вернулась (сон, переключение GPU) — собираем всё заново
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    stop();
    ready = false;
    if (onLost) onLost();
  });
  canvas.addEventListener('webglcontextrestored', () => {
    if (setup()) begin();
  });
  layout();
  return {
    // поставить трубы в положение сразу, без пружины (x, y: −1…1) — для проверки и подбора чисел
    config: C,
    // PIPES3D: на about.html?tune числа можно менять из консоли, pipes3d.set(x, y) перерисует
    set(x, y) {
      stop();
      pointer.x = cur.x = x;
      pointer.y = cur.y = y;
      vel.x = vel.y = 0;
      render();
    },
    render
  };
}

/***/ }),

/***/ "./src/js/components/pixel-icon.js":
/*!*****************************************!*\
  !*** ./src/js/components/pixel-icon.js ***!
  \*****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createPixelIcon: function() { return /* binding */ createPixelIcon; }
/* harmony export */ });
/**
 * Пиксельная иконка 12×12 на одном <canvas>.
 *
 * В разметке иконка — 144 элемента-точки (так она видна и без JS). Анимировать их по отдельности дорого:
 * сотни точек на экране одновременно с текстом карточек — браузер не успевал в кадр, и текст «фризил».
 * Поэтому на время работы скриптов точки заменяются одним холстом: вся иконка — один элемент,
 * а анимация — одно число (время), по которому за кадр перерисовываются 144 кружка (это почти бесплатно).
 *
 *   icon.reveal(delay) — иконка «прорисовывается» сверху вниз, ряд за рядом;
 *   icon.wave()        — перерисовка волной от центра (ховер карточки).
 */
const N = 12;
const REVEAL = {
  dot: 0.4,
  spread: 0.8
}; // вместе 1,2 с — как появление карточки (T.base)           // длительность одной точки и разбег по рядам, с
// вся волна — 0,6 с (было 1 с): ховер карточки в общем быстром темпе ховеров сайта (T.hover)
const WAVE = {
  down: 0.15,
  up: 0.3,
  gap: 0.12,
  spread: 0.18,
  min: 0.4
}; // сжатие, возврат, пауза между ними, разбег от центра

function createPixelIcon(el, gsap, {
  lite = false
} = {}) {
  const cells = [...el.querySelectorAll('i')];
  if (cells.length !== N * N) return null;
  const canvas = document.createElement('canvas');
  // оба холста — в памяти процессора (willReadFrequently): холсты маленькие, 144 кружка процессор рисует за доли
  // миллисекунды, а на видеокарте первые кадры появления карточек давали всплеск до 90 мс (рывок при прокрутке)
  const CPU = {
    willReadFrequently: true
  };
  const out = canvas.getContext('2d', CPU);
  // точки рисуем на скрытом холсте крупнее (SS) и уменьшаем на видимый со сглаживанием:
  // кружок в 5 px экрана выходит круглым, с мягким краем, и все точки одинаковые.
  // Обычный экран — вчетверо; Retina (пикселей и так вдвое больше) — вдвое: при вчетверо холст на Retina был
  // в 16 раз больше видимого, и его уменьшение на каждом кадре появления карточек занимало ~0,2 с работы
  // процессора как раз во время ухода первого экрана (подтормаживание в Safari на Mac). Ровно вдвое —
  // обычное сглаживание даёт точное среднее 2×2 пикселей, разницы с «качественным» нет.
  const big = document.createElement('canvas');
  const ctx = big.getContext('2d', CPU);
  let SS = 4;
  if (!ctx) return null;

  // что рисовать — из разметки и стилей (цвета и зазор заданы в SCSS)
  const on = cells.map(c => c.classList.contains('is-on'));
  const color = flag => getComputedStyle(cells[on.indexOf(flag)] || cells[0]).backgroundColor;
  const colors = {
    off: color(false),
    on: color(true)
  };
  const gapRatio = (parseFloat(getComputedStyle(el).columnGap) || 0) / (el.clientWidth || 1);
  const maxDist = Math.hypot((N - 1) / 2, (N - 1) / 2);
  const dist = on.map((_, i) => Math.hypot(i % N - (N - 1) / 2, Math.floor(i / N) - (N - 1) / 2) / maxDist);
  el.classList.add('is-canvas');
  el.replaceChildren(canvas);
  const site = gsap.parseEase('site');
  const back = gsap.parseEase('back.out(3)');
  const clamp01 = x => Math.min(1, Math.max(0, x));
  const state = {
    t: 0,
    h: -1
  }; // t — время появления, h — время волны (−1 — волны нет)

  const revealScale = row => Math.max(0, site(clamp01((state.t - row / (N - 1) * REVEAL.spread) / REVEAL.dot)));
  const fromUp = 1 - (1 - WAVE.min) * site(WAVE.gap / WAVE.down); // с какого размера начинается возврат
  const waveScale = d => {
    if (state.h < 0) return 1;
    const local = state.h - d * WAVE.spread;
    if (local < WAVE.gap) return 1 - (1 - WAVE.min) * site(clamp01(local / WAVE.down));
    return fromUp + (1 - fromUp) * back(clamp01((local - WAVE.gap) / WAVE.up));
  };
  let size = 0; // сторона иконки, px экрана
  let pad = 0; // поле вокруг (точки на волне слегка «перелетают» свой размер)
  let dpr = 1; // пикселей видимого холста на пиксель экрана
  const draw = () => {
    if (!size) return;
    const gap = size * gapRatio;
    const cell = (size - gap * (N - 1)) / N;
    const c = SS === 1 ? out : ctx; // SS = 1 (lite) — точки сразу на видимом холсте
    c.setTransform(dpr * SS, 0, 0, dpr * SS, 0, 0);
    c.clearRect(0, 0, size + pad * 2, size + pad * 2);
    [false, true].forEach(flag => {
      c.beginPath();
      for (let i = 0; i < N * N; i += 1) {
        if (on[i] !== flag) continue;
        const row = Math.floor(i / N);
        const r = cell / 2 * (flag ? revealScale(row) : 1) * waveScale(dist[i]);
        if (r < 0.05) continue;
        const x = pad + i % N * (cell + gap) + cell / 2;
        const y = pad + row * (cell + gap) + cell / 2;
        c.moveTo(x + r, y);
        c.arc(x, y, r, 0, Math.PI * 2);
      }
      c.fillStyle = flag ? colors.on : colors.off;
      c.fill();
    });
    if (SS === 1) return;
    out.setTransform(1, 0, 0, 1, 0, 0);
    out.clearRect(0, 0, canvas.width, canvas.height);
    out.imageSmoothingEnabled = true;
    out.imageSmoothingQuality = SS > 2 ? 'high' : 'low';
    out.drawImage(big, 0, 0, canvas.width, canvas.height);
  };
  const layout = () => {
    size = el.clientWidth;
    if (!size) return;
    pad = Math.ceil(size / N);
    dpr = Math.min(window.devicePixelRatio || 1, 3);
    SS = dpr >= 2 ? 2 : 4;
    // lite (главная на телефоне / планшете): на плотном экране точки рисуются сразу в размер, без холста вдвое
    // больше и его уменьшения — на каждом кадре появления карточек это было основной работой процессора в «Услугах».
    // Кружок в 15–18 пикселей экрана и без этого круглый и с мягким краем
    if (lite && dpr >= 2) SS = 1;
    const full = size + pad * 2;
    canvas.width = Math.round(full * dpr);
    canvas.height = Math.round(full * dpr);
    // lite: промежуточный холст не нужен — 1×1 вместо копии видимого
    big.width = SS === 1 ? 1 : canvas.width * SS;
    big.height = SS === 1 ? 1 : canvas.height * SS;
    // max-width: none — общее правило «не шире блока» (холст с полями шире иконки) сжимало его по ширине, иконка вытягивалась
    canvas.style.cssText = `position:absolute;left:${-pad}px;top:${-pad}px;width:${full}px;height:${full}px;max-width:none;max-height:none;`;
    draw();
  };
  layout();
  new ResizeObserver(layout).observe(el);
  let waveTween = null;
  return {
    /** Мгновенно показать целиком / спрятать синие точки */
    set(shown) {
      state.t = shown ? REVEAL.dot + REVEAL.spread : 0;
      draw();
    },
    reveal(delay = 0) {
      return gsap.fromTo(state, {
        t: 0
      }, {
        t: REVEAL.dot + REVEAL.spread,
        duration: REVEAL.dot + REVEAL.spread,
        ease: 'none',
        delay,
        onUpdate: draw
      });
    },
    wave() {
      if (waveTween && waveTween.isActive()) return;
      const total = WAVE.spread + WAVE.gap + WAVE.up;
      waveTween = gsap.fromTo(state, {
        h: 0
      }, {
        h: total,
        duration: total,
        ease: 'none',
        onUpdate: draw,
        onComplete: () => {
          state.h = -1;
          draw();
        }
      });
    }
  };
}

/***/ }),

/***/ "./src/js/components/projects.js":
/*!***************************************!*\
  !*** ./src/js/components/projects.js ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initProjects: function() { return /* binding */ initProjects; }
/* harmony export */ });
/* harmony import */ var _reveal__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reveal */ "./src/js/components/reveal.js");
/* harmony import */ var _drag_track__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./drag-track */ "./src/js/components/drag-track.js");
/* harmony import */ var _drag_cursor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./drag-cursor */ "./src/js/components/drag-cursor.js");
/* harmony import */ var _utils_motion__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/motion */ "./src/js/utils/motion.js");
/* harmony import */ var _utils_presets__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../utils/presets */ "./src/js/utils/presets.js");
/* harmony import */ var _utils_i18n__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../utils/i18n */ "./src/js/utils/i18n.js");
/**
 * Страница Projects.
 *  — Появление после прелоадера (как первый экран главной): заголовок построчно из-под маски,
 *    «крошки», описание и переключатель вида — снизу, линия прочерчивается, фильтры — по очереди.
 *  — Карточки: поднимаются по очереди, фото «доезжает» из увеличения, текст выезжает из-под маски.
 *  — Фильтры (категория + год): весь список гаснет, состав меняется, список проявляется; высота плавно перетекает
 *    (change). «Show more»: новые карточки выезжают по очереди, кнопка возвращается снизу, когда список встал.
 *  — Вид (строки / плитка): карточки быстро гаснут, вид меняется, и они проявляются уже на новых местах по очереди
 *    (высота списка плавно перетекает).
 *  — Pop-up проекта: затемнение проявляется, панель выезжает справа, текст — из-под маски. Лента фото тянется
 *    мышью, над ней — курсор-кнопка DRAG, как в галерее. «Contact us» открывает pop-up с формой обратной связи.
 * Всё с графиком «site»; ScrollTrigger пересчитывается, когда высота уже устоялась.
 *
 * Тот же список встроен в страницу About Us (sections/projects.pug, projectsEmbed): там нет шапки страницы,
 * года и переключателя вида, на «страницу» — три проекта (data-page-size). Шапка секции появляется общими
 * data-split / data-reveal, вкладки и карточки — когда до них доходит прокрутка.
 */






const PAGE = 6; // карточек на «страницу», если секция не задала своё число (data-page-size); чётное — в плитке 2 колонки, без пустой ячейки
const EASE = 'site';
const IN = {
  duration: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.T.base,
  stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.S.step
}; // появление карточек
// смена фильтра: список целиком гаснет (out), затем проявляется (in), высота тем временем перетекает (move).
// scale и ease — ещё и для смены вида. График без медленного разгона: начинается сразу и плавно дотормаживает
// rise — на сколько пикселей ниже карточки начинают появление
const FILTER = {
  move: 0.45,
  in: 0.5,
  out: 0.2,
  rise: 30,
  scale: 0.92,
  ease: 'power2.out'
};
// смена тега на странице Projects — та же схема, но медленнее и мягче: дольше гаснет, дольше перетекает высота,
// карточки дольше поднимаются и дольше дотормаживают (power3), шаг между ними крупнее. Встроенный вид (About) — прежний FILTER
const TAGS = {
  move: 0.75,
  in: 0.85,
  out: 0.3,
  rise: 30,
  ease: 'power3.out',
  stagger: 0.06
};
const HEIGHT = _utils_motion__WEBPACK_IMPORTED_MODULE_3__.T.mid; // перетекание высоты списка, с
// смена вида: уход карточек (гаснут) и появление на новых местах, с
const VIEW = {
  out: 0.25,
  in: 0.5
};
function initProjects(site) {
  const {
    gsap,
    ScrollTrigger,
    SplitText,
    env
  } = site;
  const root = document.querySelector('[data-projects]');
  if (!root) return;
  const list = root.querySelector('[data-projects-list]');
  const cards = [...root.querySelectorAll('.project-card')];
  const more = root.querySelector('[data-projects-more]');
  const empty = root.querySelector('[data-projects-empty]');
  const aside = root.querySelector('[data-projects-filters]');
  const groups = [...root.querySelectorAll('[data-filter-group]')];
  const viewBtns = [...root.querySelectorAll('[data-view]')];
  const reduced = env.isReduced();
  const pageSize = Number(root.dataset.pageSize) || PAGE;
  const TAG = root.classList.contains('projects--embed') ? {
    ...FILTER,
    stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.S.fine
  } : TAGS;
  const filters = {
    cat: 'all',
    year: 'all'
  };
  // сколько карточек показано: «Show more» подгружает ещё по pageSize — и на странице Projects, и во встроенном виде
  // (About, по 3). Раньше на About он раскрывал все оставшиеся 16 сразу — десятки анимаций текста и фото разом и список
  // в несколько экранов за 0,8 с: появление шло рывками
  const step = pageSize;
  let shown = pageSize;
  let busy = false;
  // Выбор пользователя: вкладка/кнопка вида переключается сразу (заливка — CSS-переходом, он сам плавно
  // разворачивается при быстром перещёлкивании), а список догоняет выбор, как только доиграет текущая анимация.
  // Быстрые клики не теряются и не копятся: выполняется последний выбор.
  const wanted = {
    ...filters
  };
  let wantGrid = list.classList.contains('is-grid');
  let sync = () => {};
  const release = () => {
    busy = false;
    sync();
  };
  const matched = () => cards.filter(c => (filters.cat === 'all' || c.dataset.cat === filters.cat) && (filters.year === 'all' || c.dataset.year === filters.year));
  const visibleNow = () => cards.filter(c => !c.hidden).concat(empty.hidden ? [] : [empty]);
  const apply = () => {
    const found = matched();
    cards.forEach(c => {
      c.hidden = true;
    });
    found.forEach((c, i) => {
      c.hidden = i >= shown;
    });
    empty.hidden = found.length > 0;
    more.hidden = found.length <= shown;
    return visibleNow();
  };

  // --- появление карточек
  let splits = []; // незавершённые разбиения текста: перед новым появлением откатываем
  const clearSplits = () => {
    splits.forEach(s => {
      gsap.killTweensOf(s.parts);
      s.split.revert();
    });
    splits = [];
  };

  // появление по прокрутке и по «Show more» (смена фильтра — своя анимация, change ниже)
  const showCards = (els, delay = 0) => {
    if (!els.length) return;
    (0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.cardsIn)(gsap, els, {
      delay
    }); // общее правило карточек (utils/presets.js)
    els.forEach((card, i) => {
      const at = delay + i * IN.stagger;
      (0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.mediaIn)(gsap, card.querySelector('.project-card__media img'), {
        delay: at
      });
      (0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.cardTextIn)([...card.querySelectorAll('.project-card__title, .project-card__sub, .project-card__years')], {
        delay: at,
        onSplit: sp => splits.push(sp),
        onDone: sp => {
          splits = splits.filter(x => x !== sp);
        }
      });
    });
  };

  // Триггеры секций ниже (галерея, параллакс фона формы, футер): пока высота перетекает,
  // пересчитываем их каждый кадр — иначе в конце, на общем refresh, они прыгают.
  const below = () => ScrollTrigger.getAll().filter(st => !st.pin && st.trigger && root.compareDocumentPosition(st.trigger) & Node.DOCUMENT_POSITION_FOLLOWING && !root.contains(st.trigger));

  /** Место, которое занимает кнопка «Show more» (0, если скрыта). */
  const moreSpace = () => more.hidden ? 0 : more.offsetHeight + parseFloat(getComputedStyle(more).marginTop);
  // На десктопе рядом колонка фильтров: если список короче неё, высоту секции задаёт она —
  // ниже этой высоты список не сжимаем, иначе секции под ним останавливались бы рывком.
  // Высота колонки — по её содержимому: сама колонка — ячейка сетки и растягивается вместе со списком
  // (так было в About: «откуда» и «куда» совпадали с полной высотой, и Show more раскрывал список скачком).
  const asideH = () => {
    const top = aside.getBoundingClientRect().top;
    return Math.max(0, ...[...aside.children].map(k => k.getBoundingClientRect().bottom - top));
  };
  const floor = () => env.mq.tablet.matches ? 0 : Math.max(0, asideH() - moreSpace());

  // триггеры первого появления (карточки пачками, кнопка): после первой же смены списка они не нужны
  let introTriggers = [];
  const dropIntro = () => {
    introTriggers.forEach(t => t.kill());
    introTriggers = [];
  };
  let flow = null;
  // Высота списка перетекает от прежней к новой. Триггеры секций ниже пересчитываем один раз, в конце: раньше их
  // refresh() шёл каждый кадр (перемер страницы ~60 раз в секунду) — на MacBook анимация на середине «стопорилась».
  // Каждый кадр подтягиваем только те, что сейчас рядом с экраном (обычно ни одного — они ниже списка).
  const flowHeight = (from, to, duration = HEIGHT, ease = EASE) => {
    if (flow) flow.kill(); // прежнее перетекание не должно спорить с новым
    const near = below().filter(st => st.trigger.getBoundingClientRect().top < window.innerHeight * 1.5);
    const min = floor();
    flow = gsap.fromTo(list, {
      height: Math.max(from, min),
      overflow: 'hidden',
      alignContent: 'start'
    }, {
      height: Math.max(to, min),
      duration,
      ease,
      onUpdate: near.length ? () => near.forEach(st => {
        st.refresh();
        st.update();
      }) : undefined,
      onComplete: () => {
        flow = null;
        gsap.set(list, {
          clearProps: 'height,overflow,alignContent'
        });
        ScrollTrigger.refresh();
      }
    });
    return flow;
  };

  // «Show more» при смене состава: сразу гаснет, а когда список встал на место — выезжает снизу уже на новом месте
  // (раньше проявлялся, пока высота ещё перетекала, и съезжал вниз вместе с краем списка)
  // Гаснет копия на старом месте: сама кнопка сразу прячется (в новом списке её может не быть — тогда она исчезла бы
  // мгновенно) и потом возвращается через moreBack
  const moreOut = () => {
    gsap.killTweensOf(more);
    if (more.hidden || Number(gsap.getProperty(more, 'opacity')) < 0.05) return;
    const host = more.offsetParent || document.body;
    const ghost = more.cloneNode(true);
    ghost.removeAttribute('data-projects-more');
    ghost.setAttribute('aria-hidden', 'true');
    ghost.inert = true;
    Object.assign(ghost.style, {
      position: 'absolute',
      left: `${more.offsetLeft}px`,
      top: `${more.offsetTop}px`,
      width: `${more.offsetWidth}px`,
      margin: '0',
      pointerEvents: 'none'
    });
    host.append(ghost);
    gsap.set(more, {
      autoAlpha: 0
    });
    gsap.to(ghost, {
      autoAlpha: 0,
      duration: FILTER.out,
      ease: 'power1.out',
      onComplete: () => ghost.remove()
    });
  };
  const moreBack = delay => {
    gsap.killTweensOf(more);
    if (more.hidden) {
      gsap.set(more, {
        clearProps: 'opacity,visibility,transform'
      });
      return;
    }
    gsap.set(more, {
      autoAlpha: 0,
      y: _utils_presets__WEBPACK_IMPORTED_MODULE_4__.SHIFT.more
    });
    (0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.moreIn)(gsap, more, {
      delay
    });
  };

  /**
   * Смена фильтра. Сделано заново по самой простой схеме (правки заказчика: карточки наезжали друг на друга,
   * моргали по одной и ехали): весь список целиком гаснет на месте → состав меняется, пока его не видно →
   * высота плавно перетекает к новой, и карточки проявляются, чуть поднимаясь снизу. Копий нет —
   * накладываться нечему. Клик во время угасания просто меняет, что покажется; клик во время проявления
   * гасит список от текущей прозрачности и начинает заново — выбор всегда последний.
   */
  let phase = 'idle'; // 'out' — список гаснет, 'in' — проявляется
  const change = () => {
    busy = true;
    dropIntro();
    clearSplits();
    if (reduced) {
      Object.assign(filters, wanted);
      shown = pageSize;
      apply();
      ScrollTrigger.refresh();
      release();
      return;
    }
    phase = 'out';
    // высоту держим ровно такой, какая сейчас на экране (даже посреди прежнего перетекания)
    const hold = list.offsetHeight;
    if (flow) {
      flow.kill();
      flow = null;
    }
    // карточки прижаты к верху: иначе сетка растягивает их на всю удерживаемую высоту и они «разъезжаются»
    gsap.set(list, {
      height: hold,
      overflow: 'hidden',
      alignContent: 'start'
    });
    // недоигравшее появление карточек останавливаем: иначе оно доигрывает поверх угасания (и раньше времени
    // снимает «занятость» списка)
    gsap.killTweensOf([list, more, ...cards]);
    const a = Number(gsap.getProperty(list, 'opacity'));
    gsap.to([list, more], {
      opacity: 0,
      duration: TAG.out * a,
      ease: 'power1.out',
      onComplete: swap
    });
  };
  const swap = () => {
    const from = list.offsetHeight + moreSpace();
    Object.assign(filters, wanted);
    shown = pageSize;
    const now = apply();
    // новые карточки — сразу в конечном виде (без сдвигов и масок первого появления)
    const imgs = cards.map(c => c.querySelector('.project-card__media img')).filter(Boolean);
    gsap.killTweensOf([...cards, ...imgs]);
    gsap.set(now, {
      clearProps: 'opacity,visibility,transform'
    });
    gsap.set(imgs, {
      clearProps: 'transform'
    });
    gsap.set(list, {
      clearProps: 'height'
    });
    const to = list.offsetHeight;
    flowHeight(Math.max(0, from - moreSpace()), to, TAG.move, TAG.ease);
    gsap.set(more, {
      opacity: 1
    });
    moreBack(TAG.move);
    phase = 'in';
    // карточки проявляются, чуть поднимаясь снизу, мелким шагом сверху вниз (просьба заказчика)
    gsap.set(list, {
      clearProps: 'opacity'
    });
    gsap.fromTo(now, {
      y: TAG.rise,
      autoAlpha: 0
    }, {
      y: 0,
      autoAlpha: 1,
      duration: TAG.in,
      ease: TAG.ease,
      stagger: TAG.stagger,
      force3D: true,
      clearProps: 'transform,opacity,visibility',
      onComplete: () => {
        phase = 'idle';
        release();
      }
    });
  };

  // --- фильтры
  groups.forEach(group => {
    const key = group.dataset.filterGroup;
    const tabs = [...group.querySelectorAll('[data-filter]')];
    tabs.forEach(tab => tab.addEventListener('click', () => {
      if (tab.dataset.filter === wanted[key]) return;
      tabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-pressed', String(on));
      });
      wanted[key] = tab.dataset.filter;
      sync();
    }));
  });

  // --- вид: строки / плитка
  // Карточки не «перетекают» плашками на новые места (Flip): плашки разного размера наезжали друг на друга белыми
  // квадратами (правки заказчика). Теперь карточки быстро гаснут, вид меняется, и они проявляются уже на новых местах —
  // так же, как новые карточки при смене фильтра; высота списка тем временем плавно перетекает.
  const switchView = grid => {
    const els = cards.filter(c => !c.hidden);
    if (reduced || !els.length) {
      list.classList.toggle('is-grid', grid);
      ScrollTrigger.refresh();
      return;
    }
    busy = true;
    // первое появление больше не нужно: всё, что ещё не показалось, показываем вместе с новым видом
    dropIntro();
    clearSplits();
    const imgs = els.map(c => c.querySelector('.project-card__media img')).filter(Boolean);
    gsap.killTweensOf([...els, ...imgs]);
    gsap.set(imgs, {
      clearProps: 'transform'
    });
    moreOut();
    let freed = false;
    const free = () => {
      if (!freed) {
        freed = true;
        release();
      }
    };

    // 1) карточки гаснут на месте, с лёгким уменьшением
    gsap.to(els, {
      autoAlpha: 0,
      scale: FILTER.scale,
      duration: VIEW.out,
      ease: 'power1.in',
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.S.word,
      overwrite: true,
      onComplete: () => {
        // 2) вид меняется, высота списка перетекает к новой
        const from = list.offsetHeight;
        list.classList.toggle('is-grid', grid);
        flowHeight(from, list.offsetHeight, VIEW.in, FILTER.ease);
        // 3) карточки проявляются на новых местах по очереди
        gsap.fromTo(els, {
          autoAlpha: 0,
          scale: FILTER.scale
        }, {
          autoAlpha: 1,
          scale: 1,
          duration: VIEW.in,
          ease: FILTER.ease,
          stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.S.fine,
          clearProps: 'transform',
          onComplete: free
        });
        moreBack(VIEW.in);
        gsap.delayedCall(VIEW.in + _utils_motion__WEBPACK_IMPORTED_MODULE_3__.S.fine * els.length + 0.1, free); // запасной: выбор не «застревает»
      }
    });
  };
  // кнопки вида: заливка снизу вверх и «разъезд» точек на ховере — в CSS (.view-toggle, _projects.scss)
  viewBtns.forEach(btn => btn.addEventListener('click', () => {
    if (btn.classList.contains('is-active')) return;
    viewBtns.forEach(b => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    wantGrid = btn.dataset.view === 'grid';
    sync();
  }));

  // список догоняет последний выбор: сначала фильтры, потом вид (по одной анимации за раз)
  // (новый фильтр, выбранный, пока список проявляется, — сразу: список гаснет от текущей прозрачности)
  sync = () => {
    const filt = wanted.cat !== filters.cat || wanted.year !== filters.year;
    if (busy && !(filt && phase === 'in')) return;
    if (filt) {
      change();
    } else if (wantGrid !== list.classList.contains('is-grid')) {
      switchView(wantGrid);
    }
  };

  // --- Show more: кнопка гаснет, список плавно вытягивается вниз, новые карточки выезжают
  more.addEventListener('click', () => {
    if (busy) return;
    if (reduced) {
      shown += step;
      apply();
      ScrollTrigger.refresh();
      return;
    }
    busy = true;
    const before = new Set(visibleNow());
    gsap.to(more, {
      autoAlpha: 0,
      y: 10,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.T.fast,
      ease: EASE,
      onComplete: () => {
        // старт — ровно прежняя высота «список + кнопка»: кнопка (погасшая) остаётся в потоке, её место не прибавляем
        // к списку, иначе в первом кадре всё ниже прыгало вниз на высоту кнопки (~85 px). Если кнопка после этой
        // «страницы» исчезла, её место отдаёт список — общая высота в первом кадре та же
        const fromList = list.offsetHeight;
        const fromMore = moreSpace();
        shown += step;
        const added = apply().filter(c => !before.has(c));
        gsap.set(added, {
          autoAlpha: 0
        });
        flowHeight(Math.min(fromList + fromMore - moreSpace(), list.offsetHeight), list.offsetHeight);
        showCards(added, 0.05);
        // кнопка (если ещё есть что показать) — снизу на новом месте, когда список уже вытянулся
        moreBack(HEIGHT);
        release();
      }
    });
  });
  apply();
  initPopup(site, root);
  if (reduced) return;

  // --- появление страницы после раскрытия шторок прелоадера
  const title = root.querySelector('[data-projects-title]');
  const lead = root.querySelector('[data-projects-lead]');
  const divider = root.querySelector('[data-projects-divider]');
  const crumbs = root.querySelectorAll('[data-projects-crumbs] > *');
  const filterParts = groups.flatMap(g => [g.querySelector('.filter__label'), ...g.querySelectorAll('.filter__tab')]).filter(Boolean);
  const gpu = {
    force3D: true
  };
  const first = cards.filter(c => !c.hidden);
  // карточки: те, что уже на экране, выезжают сразу, остальные — пачками по мере прокрутки
  const watchCards = () => {
    introTriggers = ScrollTrigger.batch(first, {
      start: 'top 95%',
      once: true,
      onEnter: batch => showCards(batch.filter(c => !c.hidden))
    });
    introTriggers.push(ScrollTrigger.create({
      trigger: more,
      start: 'top 96%',
      once: true,
      onEnter: () => (0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.moreIn)(gsap, more)
    }));
  };

  // --- встроенный список (About Us): шапки страницы нет — вкладки и карточки появляются по прокрутке
  if (!title) {
    (0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.tabsHide)(gsap, filterParts);
    gsap.set(first, {
      autoAlpha: 0
    });
    (0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.moreHide)(gsap, more);
    ScrollTrigger.create({
      trigger: aside,
      start: 'top 92%',
      once: true,
      onEnter: () => (0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.tabsIn)(gsap, filterParts)
    });
    watchCards();
    return;
  }
  const titleSplit = SplitText.create(title, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line'
  });
  const leadParts = (0,_reveal__WEBPACK_IMPORTED_MODULE_0__.maskText)(lead).parts;
  gsap.set(titleSplit.lines, {
    yPercent: 140,
    ...gpu
  });
  (0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.tabsHide)(gsap, [...crumbs, ...viewBtns, ...filterParts]);
  gsap.set(divider, {
    scaleX: 0
  });
  gsap.set(first, {
    autoAlpha: 0
  });
  (0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.moreHide)(gsap, more);
  const opened = new Promise(resolve => {
    if (document.documentElement.classList.contains('is-loaded')) {
      resolve();
      return;
    }
    document.addEventListener('site:reveal', e => {
      if (e.detail === 'open') resolve();
    });
  });
  opened.then(() => {
    gsap.timeline({
      defaults: {
        ease: EASE
      }
    }).to(titleSplit.lines, {
      yPercent: 0,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.T.slow,
      ease: 'soft',
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.S.step,
      ...gpu
    }, 0.4).to(crumbs, {
      y: 0,
      autoAlpha: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.T.base,
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.S.step,
      clearProps: 'transform'
    }, 0.5).to(divider, {
      scaleX: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.T.slow
    }, 0.55).add((0,_reveal__WEBPACK_IMPORTED_MODULE_0__.showText)(leadParts), 0.65).to(viewBtns, {
      y: 0,
      autoAlpha: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.T.base,
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.S.step,
      clearProps: 'transform'
    }, 0.8).add((0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.tabsIn)(gsap, filterParts), 0.85).add(watchCards, 0.9);
    // заголовок: разбиение не откатываем сразу (revert менял бы вёрстку), только при смене ширины окна
    env.onWidthChange(() => {
      if (titleSplit.isSplit) titleSplit.revert();
    });
  });
}

/** Pop-up проекта: данные — из data-project карточки. */
function initPopup(site, root) {
  const {
    gsap,
    env,
    scroll
  } = site;
  const popup = root.querySelector('[data-project-popup]');
  if (!popup) return;
  const overlay = popup.querySelector('.project-popup__overlay');
  const backdrop = popup.querySelector('.project-popup__backdrop');
  const closeBtn = popup.querySelector('.project-popup__close');
  const panel = popup.querySelector('[data-popup-panel]');
  const galleryBox = popup.querySelector('[data-popup-gallery]');
  const track = popup.querySelector('[data-popup-track]');
  const meta = popup.querySelector('[data-popup-meta]');
  const title = popup.querySelector('[data-popup-title]');
  const text = popup.querySelector('[data-popup-text]');
  const cta = popup.querySelector('[data-popup-cta]');
  const reduced = env.isReduced();
  // курсор DRAG — только если есть что тянуть (одно фото помещается целиком — обычный курсор)
  const cursor = (0,_drag_cursor__WEBPACK_IMPORTED_MODULE_2__.dragCursor)({
    gsap,
    env
  }, galleryBox, popup.querySelector('[data-popup-drag]'), {
    enabled: () => !drag.range || drag.range() > 1
  });
  const drag = (0,_drag_track__WEBPACK_IMPORTED_MODULE_1__.dragTrack)({
    gsap,
    env
  }, galleryBox, track, {
    onDrag: cursor.press
  });
  let isOpen = false;
  let opener = null;
  let tl = null;
  let splits = [];
  const el = (tag, cls, txt) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt) n.textContent = txt;
    return n;
  };
  const fill = card => {
    const data = JSON.parse(card.dataset.project);
    track.replaceChildren(...(data.imgs.length ? data.imgs : [null]).map(item => {
      const slide = el('div', 'project-popup__slide');
      if (!item) {
        slide.append(card.querySelector('.project-card__placeholder').cloneNode(true));
        return slide;
      }
      const [name, widths] = item;
      const img = el('img');
      img.src = `${_utils_i18n__WEBPACK_IMPORTED_MODULE_5__.ROOT}images/${name}-${widths[0]}.webp`;
      img.srcset = widths.map(w => `${_utils_i18n__WEBPACK_IMPORTED_MODULE_5__.ROOT}images/${name}-${w}.webp ${w}w`).join(', ');
      img.sizes = '(max-width: 991px) 75vw, 48vw';
      img.alt = data.title;
      img.decoding = 'async';
      img.draggable = false;
      slide.append(img);
      return slide;
    }));
    meta.replaceChildren(...[data.sub, data.years, data.client].filter(Boolean).map(t => el('span', '', t)));
    title.textContent = data.title;
    text.textContent = data.text || '';
  };
  const revertSplits = () => {
    splits.forEach(s => s.split.revert());
    splits = [];
  };

  // tablet / mobile: панель — шторка по высоте содержимого, крестик стоит над ней (CSS берёт её высоту из --sheet-h)
  const syncSheet = () => popup.style.setProperty('--sheet-h', `${panel.offsetHeight}px`);
  new ResizeObserver(syncSheet).observe(panel);
  const open = card => {
    if (isOpen) return;
    isOpen = true;
    opener = card.querySelector('[data-project-open]');
    // стрелка карточки — как при наведении (синяя, повёрнута), пока pop-up открыт: на телефоне и планшете наведения нет
    card.classList.add('is-opened');
    fill(card);
    syncSheet();
    drag.reset();
    panel.scrollTop = 0;
    scroll.stop();
    if (tl) tl.kill();
    gsap.set(popup, {
      visibility: 'visible'
    });
    document.documentElement.classList.add('is-panel-open'); // полоса прокрутки рядом с панелью — серая (base/_base.scss)
    closeBtn.focus({
      preventScroll: true
    });
    if (reduced) return;
    revertSplits();
    splits = [title, text].filter(n => n.textContent).map(n => (0,_reveal__WEBPACK_IMPORTED_MODULE_0__.maskText)(n));
    const lines = splits.flatMap(s => s.parts);
    const horizontal = !env.mq.tablet.matches; // на планшете и мобильном панель выезжает снизу
    // общая боковая панель (utils/presets.js): так же открываются pop-up инициативы и «Contact us»
    tl = (0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.panelIn)(gsap, {
      backdrop,
      panel,
      closeBtn,
      horizontal
    }).add((0,_utils_motion__WEBPACK_IMPORTED_MODULE_3__.popupMediaIn)(gsap, track.children, {
      horizontal
    }), _utils_presets__WEBPACK_IMPORTED_MODULE_4__.POPUP.media).add((0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.panelBlocksIn)(gsap, meta.children), _utils_presets__WEBPACK_IMPORTED_MODULE_4__.POPUP.meta).add((0,_reveal__WEBPACK_IMPORTED_MODULE_0__.showText)(lines, {
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_3__.S.step
    }), _utils_presets__WEBPACK_IMPORTED_MODULE_4__.POPUP.title).add((0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.panelBlocksIn)(gsap, cta), _utils_presets__WEBPACK_IMPORTED_MODULE_4__.POPUP.cta);
  };

  // handoff — окно уступает место pop-up «Contact us»: тот уже открывается поверх (скролл остановил он, фокус — у него),
  // эта панель уезжает под ним, а затемнение гаснет ровно так, чтобы общее не «моргало» (см. ниже)
  const close = ({
    handoff = false
  } = {}) => new Promise(resolve => {
    if (!isOpen) {
      resolve();
      return;
    }
    isOpen = false;
    cursor.hide();
    if (opener) opener.closest('.project-card').classList.remove('is-opened');
    const finish = () => {
      gsap.set(popup, {
        visibility: 'hidden',
        clearProps: 'zIndex'
      });
      gsap.set(backdrop, {
        clearProps: 'opacity,visibility'
      });
      document.documentElement.classList.remove('is-panel-open');
      revertSplits();
      if (!handoff) {
        scroll.start();
        if (opener) opener.focus({
          preventScroll: true
        });
      }
      resolve();
    };
    if (reduced) {
      finish();
      return;
    }
    if (tl) tl.kill();
    const horizontal = !env.mq.tablet.matches;
    tl = (0,_utils_presets__WEBPACK_IMPORTED_MODULE_4__.panelOut)(gsap, {
      backdrop: handoff ? null : backdrop,
      panel,
      closeBtn,
      horizontal
    }, finish);
    if (!handoff) return;
    // Затемнение: это окно — 70 % чёрного, «Contact us» — 88 %. Пока то проявляется поверх, общее затемнение
    // плавно идёт от 70 % к 88 % (вместе с ним), а это гаснет на столько, на сколько нужно: без провала и без
    // лишней темноты в конце.
    gsap.set(popup, {
      zIndex: 199
    }); // «Contact us» (200) — сверху
    const other = document.querySelector('.contact-popup__backdrop');
    const A = 0.7;
    const B = 0.88;
    tl.eventCallback('onUpdate', () => {
      const p = other ? Number(gsap.getProperty(other, 'opacity')) || 0 : tl.progress();
      const total = A + (B - A) * p;
      const b = B * p;
      const a = b < 1 ? Math.max(0, 1 - (1 - total) / (1 - b)) : 0;
      gsap.set(backdrop, {
        opacity: a / A
      });
    });
  });
  root.addEventListener('click', e => {
    const btn = e.target.closest('[data-project-open]');
    if (btn) open(btn.closest('.project-card'));
  });
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (!isOpen) return;
    if (e.key === 'Escape') close();
    // фокус не уходит за пределы окна
    if (e.key === 'Tab') {
      const focusable = [closeBtn, cta];
      const i = focusable.indexOf(document.activeElement);
      e.preventDefault();
      focusable[(i + (e.shiftKey ? -1 : 1) + focusable.length) % focusable.length].focus();
    }
  });
  // «Contact us»: поверх открывается pop-up с формой обратной связи, окно проекта уезжает под ним;
  // после закрытия формы фокус вернётся на карточку проекта
  cta.addEventListener('click', () => {
    if (!isOpen) return;
    document.dispatchEvent(new CustomEvent('contact:open', {
      detail: opener
    }));
    close({
      handoff: true
    });
  });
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

/***/ "./src/js/components/services.js":
/*!***************************************!*\
  !*** ./src/js/components/services.js ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initServices: function() { return /* binding */ initServices; }
/* harmony export */ });
/* harmony import */ var _pixel_icon__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pixel-icon */ "./src/js/components/pixel-icon.js");
/* harmony import */ var _utils_motion__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/motion */ "./src/js/utils/motion.js");
/* harmony import */ var _utils_presets__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/presets */ "./src/js/utils/presets.js");
/* harmony import */ var _reveal__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./reveal */ "./src/js/components/reveal.js");
/* harmony import */ var _utils_next_task__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../utils/next-task */ "./src/js/utils/next-task.js");






/**
 * Услуги: карточки появляются по общему правилу карточек (utils/presets.js, как Projects и Social responsibility):
 * поднимаются по очереди, текст внутри построчно выезжает из-под маски; пиксельные иконки «прорисовываются» ряд за рядом.
 * На ховере иконка перерисовывается волной от центра.
 * Иконка — один холст (pixel-icon.js): так её анимация не мешает тексту идти плавно.
 * Тексты карточек режутся на строки заранее, когда браузер свободен: 15 разбиений разом в момент появления
 * карточек стоили ~12 мс одного кадра (на слабом компьютере — втрое больше), а на About это случалось прямо
 * перед закреплением ленты, и вход в него дёргался.
 */
const TEXT = ['.service-card__title', '.service-card__text', '.service-card__num'];

// liteIcons — иконки без сглаживающего холста на плотных экранах (pixel-icon.js, lite); сейчас — главная на тач-экранах
function initServices({
  gsap,
  ScrollTrigger,
  env
}, {
  liteIcons = false
} = {}) {
  const cards = gsap.utils.toArray('[data-service-card]');
  if (!cards.length || env.isReduced()) return;
  const icons = new Map();
  const shown = new Set(); // карточки, которые уже появились
  const pre = new Map(); // элемент текста → заранее сделанное разбиение
  // режем порциями: пока у браузера есть свободное время (или ~8 мс, где requestIdleCallback нет), остальное —
  // в следующую свободную минуту. Все 15 разом — одна долгая задача (на телефоне ~0,1 с)
  const prepare = deadline => {
    const t0 = performance.now();
    const left = () => deadline && deadline.timeRemaining ? deadline.timeRemaining() > 2 : performance.now() - t0 < 8;
    for (const card of cards) {
      if (shown.has(card)) continue;
      for (const q of TEXT) {
        const el = card.querySelector(q);
        if (!el || pre.has(el) || (0,_utils_presets__WEBPACK_IMPORTED_MODULE_2__.clamped)(el)) continue;
        if (!left()) {
          idle(prepare);
          return;
        }
        pre.set(el, (0,_reveal__WEBPACK_IMPORTED_MODULE_3__.maskText)(el));
      }
    }
  };
  const idle = fn => window.requestIdleCallback ? window.requestIdleCallback(fn, {
    timeout: 2000
  }) : setTimeout(fn, 300);
  // строки — по окончательным шрифтам
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => idle(prepare));
  // ширина сменилась — строки уже другие: заготовки откатываем и режем заново, когда браузер освободится
  env.onWidthChange(() => {
    pre.forEach(s => s.split.revert());
    pre.clear();
    idle(prepare);
  });
  cards.forEach(card => gsap.set(card, {
    y: _utils_presets__WEBPACK_IMPORTED_MODULE_2__.SHIFT.card,
    autoAlpha: 0
  }));
  // иконки — по три карточки за задачу (холсты и первая отрисовка; все разом — ~35 мс одним куском, на телефоне вчетверо дольше).
  // Если карточка успела появиться раньше своей иконки — иконка прорисовывается сразу
  (async () => {
    for (let i = 0; i < cards.length; i += 1) {
      if (i && i % 3 === 0) await (0,_utils_next_task__WEBPACK_IMPORTED_MODULE_4__.nextTask)();
      const card = cards[i];
      const icon = (0,_pixel_icon__WEBPACK_IMPORTED_MODULE_0__.createPixelIcon)(card.querySelector('[data-pixel-icon]'), gsap, {
        lite: liteIcons
      });
      if (!icon) continue;
      icons.set(card, icon);
      if (shown.has(card)) icon.reveal(0);else icon.set(false);
    }
  })();
  ScrollTrigger.batch(cards, {
    start: 'top 95%',
    once: true,
    onEnter: batch => {
      (0,_utils_presets__WEBPACK_IMPORTED_MODULE_2__.cardsIn)(gsap, batch);
      batch.forEach((card, i) => {
        shown.add(card);
        (0,_utils_presets__WEBPACK_IMPORTED_MODULE_2__.cardTextIn)(TEXT.map(q => card.querySelector(q)), {
          delay: i * _utils_motion__WEBPACK_IMPORTED_MODULE_1__.S.step,
          pre
        });
        if (icons.has(card)) icons.get(card).reveal(0.2 + i * _utils_motion__WEBPACK_IMPORTED_MODULE_1__.S.step);
      });
    }
  });
  if (env.isTouch()) return;
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      if (icons.has(card)) icons.get(card).wave();
    });
  });
}

/***/ }),

/***/ "./src/js/components/waves-3d.js":
/*!***************************************!*\
  !*** ./src/js/components/waves-3d.js ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WAVES3D: function() { return /* binding */ WAVES3D; },
/* harmony export */   initWaves3d: function() { return /* binding */ initWaves3d; }
/* harmony export */ });
/**
 * Фон блока Services на About Us: объёмные «шёлковые» волны в цветах 3D-моделей сайта
 * (резервуар на Projects, глобус на главной): склоны, повёрнутые к свету, — синие, остальное в тени.
 *
 * Это настоящая поверхность: сетка точек, высота которых задаётся суммой четырёх плавных складок и меняется
 * со временем. Камера смотрит на неё почти вскользь, поэтому ближние складки перекрывают дальние.
 *
 *  — Волны медленно перекатываются сами; за курсором слегка смещается камера (только мышь), с плавным догоном.
 *  — Рисует WebGL напрямую, без three.js. Кадры идут, только пока блок на экране и вкладка активна.
 *  — «Уменьшение движения»: один неподвижный кадр.
 *
 * Лёгкость (объект простой — страницу почти не нагружает):
 *  — наклон поверхности в каждой точке считается формулой (производная суммы складок), а не тремя замерами
 *    высоты: в каждой точке экрана 8 тригонометрических операций вместо 24;
 *  — складки движутся медленно, поэтому кадров 30 в секунду, а не 60 (прокрутка страницы от этого не зависит);
 *  — холст не плотнее обычного пикселя (на «ретине» — вдвое меньше точек: фон мягкий, разницы не видно);
 *  — сетка 200 × 480 точек: этого хватает на ровные кромки складок (свет считается по формуле, а не по сетке).
 *
 * Все числа — в WAVES3D; с ?tune в адресе about.html объект доступен как window.waves3d.
 */

const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255);
const WAVES3D = {
  speed: 1,
  // скорость перекатывания (0 — стоят)
  fps: 30,
  // кадров в секунду
  sway: {
    x: 0.55,
    y: 0.22
  },
  // на сколько смещается камера, когда курсор у края экрана
  stiffness: 3.2,
  // скорость догона за курсором
  camera: {
    pos: [0, 1.15, 4.6],
    look: [0, -0.1, 0],
    fov: 34
  },
  turn: 0.2,
  // поворот складок в плоскости, радианы (линии идут слегка по диагонали)
  far: 9.5,
  // дальше этого расстояния поверхность уходит в темноту
  grid: [200, 480],
  // точек сетки поперёк и вглубь
  maxDpr: 1,
  // видеокарта не успевает (интервал после кадра с волнами дольше slow мс в среднем за window кадров) — холст
  // становится реже (×step, не ниже min от обычного); снова успевает up секунд подряд — плотнее. Фон мягкий:
  // уменьшение до половины на глаз не видно, а на слабой видеокарте кадры с волнами чередовались с пустыми
  // и прокрутка закреплённого блока шла рывками
  adapt: {
    slow: 21,
    fast: 17.6,
    window: 8,
    step: 0.75,
    min: 0.4,
    up: 4
  },
  edgeSoft: 0.28,
  // насколько гасится свечение на самой кромке складки (0 — яркая линия по краю)
  base: hex('#0059ff'),
  // поверхность на свету
  back: hex('#000314'),
  // тень и фон
  specColor: hex('#7387ff'),
  // блик
  color: hex('#0b3dff'),
  // кромка складок
  light: [0.5, 0.12, 0.85],
  // откуда свет (x вправо, y вверх, z к зрителю)
  diffuse: 0.9,
  // яркость освещённых склонов
  focus: 6,
  // чем больше, тем уже освещённые полосы
  spec: 0.7,
  // яркость блика
  glow: 0.5 // яркость кромки
};

// Складки: h = Σ A·sin(K·q.y + B·sin(M·q.x + фаза1) + фаза2); фазы двигаются со временем (считаются в скрипте).
// q — точка, повёрнутая на turn. Одни и те же числа в шейдерах и в phases().
const WAVE = `
const vec4 A = vec4(0.44, 0.17, 0.09, 0.034);
const vec4 K = vec4(1.15, 3.1, 7.3, 15.0);
const vec4 B = vec4(0.9, 1.6, 2.2, 2.5);
const vec4 M = vec4(0.42, 0.63, 0.5, 0.8);
uniform vec4 uIn;   // фаза внутренней складки
uniform vec4 uOut;  // фаза основной складки
uniform vec2 uTurn; // cos, sin
vec2 turned(vec2 p) { return vec2(p.x * uTurn.x - p.y * uTurn.y, p.x * uTurn.y + p.y * uTurn.x); }`;
const IN_SPEED = [0.21, -0.17, 0.11, -0.15];
const IN_SHIFT = [0, 1.3, 4.0, 2.0];
const OUT_SPEED = [0.13, -0.19, 0.23, -0.2];
const TAU = Math.PI * 2;
const VERT = `
attribute vec2 aPos;
uniform mat4 uViewProj;
varying vec2 vP;
varying float vH;
${WAVE}
void main() {
  vec2 q = turned(aPos);
  float h = dot(A, sin(K * q.y + B * sin(M * q.x + uIn) + uOut));
  vP = aPos;
  vH = h;
  gl_Position = uViewProj * vec4(aPos.x, h, aPos.y, 1.0);
}`;
const FRAG = `
precision highp float;
uniform vec3 uCam;
uniform vec3 uColor;
uniform vec3 uBack;
uniform float uGlow;
uniform float uFar;
uniform float uSoft;
uniform vec3 uBase;
uniform vec3 uSpecColor;
uniform vec3 uLight; // уже нормирован
uniform vec3 uK;     // яркость склонов, узость полос, яркость блика
varying vec2 vP;
varying float vH;
${WAVE}
void main() {
  // наклон поверхности — производная суммы складок (по повёрнутым координатам, затем обратно)
  vec2 q = turned(vP);
  vec4 inner = M * q.x + uIn;
  vec4 c = cos(K * q.y + B * sin(inner) + uOut);
  float dy = dot(A * K, c);
  float dx = dot(A * B * M, c * cos(inner));
  vec2 g = vec2(dx * uTurn.x + dy * uTurn.y, dy * uTurn.x - dx * uTurn.y);
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 toCam = uCam - vec3(vP.x, vH, vP.y);
  float dist = length(toCam);
  vec3 v = toCam / dist;
  // кромка: чем сильнее поверхность повёрнута ребром к зрителю, тем ярче; на самой кромке свечение гасится,
  // иначе по краю идёт яркая линия в один пиксель, и она рябит
  float ndv = abs(dot(n, v));
  float rim = pow(1.0 - ndv, 2.6) * smoothstep(0.0, uSoft, ndv);
  float d = pow(max(dot(n, uLight), 0.0), uK.y);
  float sp = pow(max(dot(n, normalize(uLight + v)), 0.0), 60.0);
  vec3 col = uBase * d * uK.x + uSpecColor * sp * uK.z + uColor * rim * uGlow;
  // вдаль и к краям сетки — в темноту
  float fade = (1.0 - smoothstep(uFar * 0.45, uFar, dist)) * (1.0 - smoothstep(5.5, 7.0, abs(vP.x)));
  gl_FragColor = vec4(uBack + col * fade, 1.0);
}`;
const nextFrame = () => new Promise(r => requestAnimationFrame(() => r()));

// матрица «проекция × вид» (по столбцам, как ждёт WebGL)
function viewProj(eye, look, fovDeg, aspect) {
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const norm = a => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const z = norm(sub(eye, look));
  const x = norm(cross([0, 1, 0], z));
  const y = cross(z, x);
  const f = 1 / Math.tan(fovDeg * Math.PI / 360);
  const near = 0.1;
  const far = 40;
  const a = (far + near) / (near - far);
  const b = 2 * far * near / (near - far);
  // строки вида
  const V = [[x[0], x[1], x[2], -dot(x, eye)], [y[0], y[1], y[2], -dot(y, eye)], [z[0], z[1], z[2], -dot(z, eye)]];
  const sx = f / aspect;
  return new Float32Array([sx * V[0][0], f * V[1][0], a * V[2][0], -V[2][0], sx * V[0][1], f * V[1][1], a * V[2][1], -V[2][1], sx * V[0][2], f * V[1][2], a * V[2][2], -V[2][2], sx * V[0][3], f * V[1][3], a * V[2][3] + b, -V[2][3]]);
}

/**
 * @param {HTMLElement} container блок, который холст заполняет целиком
 * @param {{reduced?: boolean, mouse?: boolean}} opts
 * @returns {Promise<{start: Function, stop: Function, render: Function, set: Function}|false>}
 *
 * Шейдеры собираются в фоне (KHR_parallel_shader_compile): раньше проверка сборки останавливала страницу на
 * 50–150 мс прямо во время прокрутки к блоку. Пока сборка идёт, ждём кадрами; где расширения нет — один простой.
 */
async function initWaves3d(container, {
  reduced = false,
  mouse = true
} = {}) {
  const C = WAVES3D;
  const canvas = document.createElement('canvas');
  // размер — до создания контекста: буфер со сглаживанием выделяется один раз (перевыделение стоило ~45 мс)
  {
    const r = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, C.maxDpr);
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
  }
  const gl = canvas.getContext('webgl', {
    antialias: true,
    alpha: false,
    depth: true,
    stencil: false,
    preserveDrawingBuffer: false
  });
  if (!gl) return false;
  let prog;
  try {
    const par = gl.getExtension('KHR_parallel_shader_compile');
    prog = gl.createProgram();
    const vs = gl.createShader(gl.VERTEX_SHADER);
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(vs, VERT);
    gl.compileShader(vs);
    gl.shaderSource(fs, FRAG);
    gl.compileShader(fs);
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    // статус спрашиваем, только когда сборка закончилась, — иначе браузер ждёт её на месте
    if (par) {
      while (!gl.getProgramParameter(prog, par.COMPLETION_STATUS_KHR)) {
        await new Promise(r => requestAnimationFrame(r));
        if (gl.isContextLost()) return false;
      }
    } else {
      await new Promise(r => window.requestIdleCallback ? window.requestIdleCallback(r, {
        timeout: 500
      }) : setTimeout(r, 50));
    }
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      throw new Error(gl.getShaderInfoLog(vs) || gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(prog));
    }
  } catch (e) {
    console.warn('waves-3d:', e.message);
    return false;
  }
  gl.useProgram(prog);
  // дальше — по шагам в разных кадрах: каждый шаг короткий, прокрутка не спотыкается
  await nextFrame();

  // сетка: x — −7…7, z — −7.5…3.6 (ближний край уходит под камеру); к зрителю точки гуще — там складки крупнее.
  // Больше 65 536 точек — нужны 32-битные номера вершин (есть почти везде); без них сетка реже
  const wide = !!gl.getExtension('OES_element_index_uint');
  const N = wide ? C.grid[0] : 96;
  const M = wide ? C.grid[1] : 680;
  const pos = new Float32Array(N * M * 2);
  for (let j = 0; j < M; j++) {
    for (let i = 0; i < N; i++) {
      const v = j / (M - 1);
      pos[(j * N + i) * 2] = -7 + 14 * i / (N - 1);
      pos[(j * N + i) * 2 + 1] = 3.6 - 11.1 * v * (0.45 + 0.55 * v);
    }
  }
  const idx = new (wide ? Uint32Array : Uint16Array)((N - 1) * (M - 1) * 6);
  let k = 0;
  for (let j = 0; j < M - 1; j++) {
    for (let i = 0; i < N - 1; i++) {
      const a = j * N + i;
      idx[k++] = a;
      idx[k++] = a + 1;
      idx[k++] = a + N;
      idx[k++] = a + 1;
      idx[k++] = a + N + 1;
      idx[k++] = a + N;
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  const U = {};
  ['uIn', 'uOut', 'uTurn', 'uViewProj', 'uCam', 'uColor', 'uBack', 'uGlow', 'uFar', 'uSoft', 'uBase', 'uSpecColor', 'uLight', 'uK'].forEach(n => {
    U[n] = gl.getUniformLocation(prog, n);
  });
  // постоянные числа — один раз (и заново, если их поменяли из консоли: render(true))
  const statics = () => {
    const L = C.light;
    const l = Math.hypot(L[0], L[1], L[2]) || 1;
    gl.uniform2f(U.uTurn, Math.cos(C.turn), Math.sin(C.turn));
    gl.uniform3fv(U.uColor, C.color);
    gl.uniform3fv(U.uBack, C.back);
    gl.uniform1f(U.uGlow, C.glow);
    gl.uniform1f(U.uFar, C.far);
    gl.uniform1f(U.uSoft, Math.max(0.001, C.edgeSoft));
    gl.uniform3fv(U.uBase, C.base);
    gl.uniform3fv(U.uSpecColor, C.specColor);
    gl.uniform3f(U.uLight, L[0] / l, L[1] / l, L[2] / l);
    gl.uniform3f(U.uK, C.diffuse, C.focus, C.spec);
    gl.clearColor(C.back[0], C.back[1], C.back[2], 1);
  };
  statics();
  container.appendChild(canvas);
  let budget = 1; // доля обычной плотности холста (adapt)
  let w = canvas.width; // буфер уже нужного размера (см. выше): повторная запись width его бы перевыделила
  let h = canvas.height;
  let sized = false; // размер блока меняется редко — меряем по ResizeObserver, а не в каждом кадре
  function resize() {
    sized = true;
    const r = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, C.maxDpr) * budget;
    const nw = Math.max(1, Math.round(r.width * dpr));
    const nh = Math.max(1, Math.round(r.height * dpr));
    if (nw === w && nh === h) return;
    w = nw;
    h = nh;
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
  }
  new ResizeObserver(() => {
    sized = false;
    if (reduced && on) render();
  }).observe(container);
  const cur = {
    x: 0,
    y: 0
  };
  const target = {
    x: 0,
    y: 0
  };
  let time = 0;
  const ph = new Float32Array(4);
  function render(tuned = false) {
    if (!sized) resize();
    if (tuned === true) statics();
    const t = time;
    // фазы — по модулю 2π: синус тот же, а число не растёт со временем (иначе через час-другой теряется точность)
    for (let i = 0; i < 4; i++) ph[i] = (IN_SPEED[i] * t + IN_SHIFT[i]) % TAU;
    gl.uniform4fv(U.uIn, ph);
    for (let i = 0; i < 4; i++) ph[i] = OUT_SPEED[i] * t % TAU;
    gl.uniform4fv(U.uOut, ph);
    const eye = [C.camera.pos[0] + cur.x * C.sway.x, C.camera.pos[1] - cur.y * C.sway.y, C.camera.pos[2]];
    gl.uniformMatrix4fv(U.uViewProj, false, viewProj(eye, C.camera.look, C.camera.fov, w / h));
    gl.uniform3fv(U.uCam, eye);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, idx.length, wide ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, 0);
  }
  let on = false; // включён
  let visible = false; // блок на экране
  let raf = 0;
  let last = 0; // время прошлого нарисованного кадра
  const gap = 1000 / C.fps - 4; // запас: кадр браузера приходит не ровно через 16,7 мс
  // adapt: интервалы от кадра, в котором рисовали волны, до следующего кадра браузера
  const gaps = [];
  let prev = 0; // время прошлого кадра браузера
  let drew = false; // в прошлом кадре браузера рисовали волны
  let fastSince = 0;
  function adapt(now, d) {
    const A = C.adapt;
    gaps.push(d);
    if (gaps.length > A.window) gaps.shift();
    if (gaps.length < A.window) return;
    const mean = gaps.reduce((a, b) => a + b, 0) / gaps.length;
    let next = budget;
    if (mean > A.slow && budget > A.min) {
      next = Math.max(A.min, budget * A.step);
      fastSince = 0;
    } else if (mean < A.fast && budget < 1) {
      if (!fastSince) fastSince = now;else if (now - fastSince > A.up * 1000) {
        next = Math.min(1, budget / A.step);
        fastSince = 0;
      }
    } else fastSince = 0;
    if (next !== budget) {
      budget = next;
      gaps.length = 0;
      sized = false;
    }
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!on || !visible || document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
      prev = 0;
      drew = false;
      return;
    }
    if (prev && drew && now > prev) adapt(now, now - prev);
    prev = now;
    drew = false;
    if (last && now - last < gap) return;
    drew = true;
    const dt = Math.min(0.1, last ? (now - last) / 1000 : 0.033);
    last = now;
    time += dt * C.speed;
    const kf = 1 - Math.exp(-C.stiffness * dt);
    cur.x += (target.x - cur.x) * kf;
    cur.y += (target.y - cur.y) * kf;
    render();
  }
  function kick() {
    if (reduced) {
      if (on) render();
      return;
    }
    if (!raf && on && visible && !document.hidden) {
      last = 0;
      prev = 0;
      drew = false;
      raf = requestAnimationFrame(frame);
    }
  }
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    kick();
  }, {
    rootMargin: '100px'
  }).observe(container);
  document.addEventListener('visibilitychange', kick);
  if (mouse && !reduced) {
    window.addEventListener('pointermove', e => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      target.x = e.clientX / window.innerWidth * 2 - 1;
      target.y = e.clientY / window.innerHeight * 2 - 1;
    }, {
      passive: true
    });
    document.documentElement.addEventListener('mouseleave', () => {
      target.x = 0;
      target.y = 0;
    });
  }

  // буфер холста (со сглаживанием) — отдельным кадром, первый кадр рисует вызывающий — в следующем
  await nextFrame();
  resize();
  await nextFrame();
  return {
    start() {
      on = true;
      kick();
    },
    stop() {
      on = false;
    },
    render,
    // для проверок: поставить время и положение курсора и нарисовать кадр
    set(t, x = 0, y = 0) {
      time = t;
      cur.x = target.x = x;
      cur.y = target.y = y;
      render();
    },
    get budget() {
      return budget;
    }
  };
}

/***/ }),

/***/ "./src/js/utils/hero-exit.js":
/*!***********************************!*\
  !*** ./src/js/utils/hero-exit.js ***!
  \***********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HERO_EXIT: function() { return /* binding */ HERO_EXIT; },
/* harmony export */   heroExit: function() { return /* binding */ heroExit; },
/* harmony export */   lineMasks: function() { return /* binding */ lineMasks; }
/* harmony export */ });
/**
 * Уход текста первого экрана при скролле — один для всех страниц с 3D на первом экране
 * (главная — hero.js, About / Career / Social — page-hero.js).
 *
 * Уходит построчно, сверху вниз: строки заголовка, строки описания, затем кнопка (и часы / «крошки»).
 * Каждая строка поднимается чуть быстрее страницы, размывается и гаснет; следующая стартует с небольшим
 * отставанием. К HERO_EXIT.end высоты первого экрана исчезает всё. Фон (3D) здесь не участвует.
 *
 *   heroExit(gsap, hero, groups, { warmAfter }) → { rebuild() }
 *     groups() — функция, возвращает список групп по порядку ухода; группа — элемент или массив элементов,
 *     которые уходят одновременно. Строки — их маски (.split-line-mask): у самой строки внутри маски размытие
 *     и подъём обрезались бы краями маски. Пока строк нет (разбиение откатили при смене ширины) — элемент целиком.
 *     rebuild() — пересобрать после смены разбиения (прежние значения сбрасываются).
 *     warmAfter — Promise: копии растеризуются не раньше (конец появления первого экрана). Первая растеризация
 *     размытых копий — ~180 мс работы видеокарты одним куском: посреди появления (шторки, наезд картинки)
 *     это была заметная остановка кадра (планшет, Windows). Теперь — после появления и по одной копии;
 *     заметна только первая копия каждого уровня (~100 мс: видеокарта готовит размытие этого радиуса,
 *     при следующих заходах — из кэша браузера).
 * Прозрачность — у каждого элемента своя, не у общего родителя: opacity < 1 у родителя отключает
 * backdrop-filter стеклянной кнопки.
 *
 * Размытие — не filter: blur(), который меняется на каждом кадре: так браузер на каждом кадре заново рисовал
 * размытый текст, и на видеокарте это занимало 40–140 мс (рывки в первые полэкрана прокрутки на всех страницах
 * с таким экраном). Вместо этого у каждого элемента есть «призраки» — копии с постоянным размытием
 * HERO_EXIT.levels (по возрастанию) в слое поверх первого экрана. Размытие растёт по прежнему графику (power1.in),
 * а на экране в каждый момент видны два соседних уровня: четкий → 3 px → 7 px → 14 px. Меняется только
 * прозрачность — это бесплатно. Одна копия с 14 px поверх четкого текста давала не размытие, а ореол («свечение»).
 * Копии рисуются один раз — заранее, когда браузер свободен.
 * Стеклянная кнопка: у копий нет backdrop-filter (иначе ещё по тяжёлому слою на каждую) — под размытием разницы не видно.
 * Часы тикают — текст копий обновляется вместе с ними.
 */
const HERO_EXIT = {
  end: 0.5,
  // к какой доле высоты первого экрана исчезло всё
  item: 0.55,
  // сколько длится уход одной строки, доля всего отрезка (остальное — разбег между строками)
  shift: 0.1,
  // насколько строка поднимается сверх прокрутки, доля высоты экрана
  levels: [3, 7, 14] // уровни размытия копий, px; последний — размытие в конце
};

/** Маски строк SplitText (родители строк); если разбиения нет — сам элемент. */
const lineMasks = (el, lines) => {
  const masks = (lines || []).map(l => l.parentElement).filter(m => m && m.isConnected && el.contains(m));
  return masks.length ? masks : [el];
};

// наследуемые свойства текста: копия стоит вне своего родителя (например, вне h1) и сама их не получит
const TEXT = ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'lineHeight', 'letterSpacing', 'wordSpacing', 'color', 'textTransform', 'textAlign', 'whiteSpace', 'fontFeatureSettings', 'fontVariationSettings'];
// Тач-экран: палец бросает страницу на полэкрана за пару кадров — строки, привязанные к прокрутке один в один,
// исчезали рывком (правки заказчика: «резко уходят при быстром скролле»). Там отрезок прокрутки длиннее
// (TOUCH_END высоты экрана), а уход идёт за пальцем с короткой плавной задержкой (TOUCH_LAG, с): при обычном
// движении — синхронно с пальцем, при броске — не за один кадр. (Уход «по времени», 0,8 с, отставал от пальца.)
const TOUCH = typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches;
const TOUCH_END = 0.75;
const TOUCH_LAG = 0.25;
const idle = fn => window.requestIdleCallback ? window.requestIdleCallback(fn, {
  timeout: 2500
}) : setTimeout(fn, 1500);
const WARM = 0.002; // невидимая прозрачность: слой призрака уже нарисован, первый кадр прокрутки ничего не рисует

const ghostOf = (el, blur) => {
  const g = el.cloneNode(true);
  [g, ...g.querySelectorAll('*')].forEach(n => {
    n.removeAttribute('id');
    if (n.matches('a, button')) n.setAttribute('tabindex', '-1');
    // копия — конечное состояние: без сдвигов и прозрачности, оставшихся от анимации появления
    if (n.style) ['transform', 'translate', 'opacity', 'visibility', 'filter'].forEach(p => n.style.removeProperty(p));
    // стекло: копия без backdrop-filter — фон тот же полупрозрачный
    if (n.classList && n.classList.contains('btn--glass')) {
      n.style.backdropFilter = 'none';
      n.style.webkitBackdropFilter = 'none';
    }
  });
  const cs = getComputedStyle(el);
  TEXT.forEach(p => {
    g.style[p] = cs[p];
  });
  Object.assign(g.style, {
    position: 'absolute',
    left: '0',
    top: '0',
    margin: '0',
    boxSizing: 'border-box',
    filter: `blur(${blur}px)`,
    opacity: '0',
    pointerEvents: 'none',
    willChange: 'opacity, transform'
  });
  return g;
};
function heroExit(gsap, hero, groups, {
  warmAfter = null,
  levelsFirst = false
} = {}) {
  let tl = null;
  let layer = null; // слой призраков поверх первого экрана
  let pairs = []; // [элемент, [призраки по уровням]]
  let states = []; // группы ухода: { p — сколько ушла (0…1), pairs }
  let watch = null; // часы: текст копий вслед за оригиналом
  let trig = null; // ScrollTrigger ухода

  // место призрака — место элемента без его сдвига при уходе (сдвиг у призрака свой, тот же)
  const place = () => {
    if (!layer) return;
    const box = layer.getBoundingClientRect();
    pairs.forEach(([el, gs]) => {
      if (!gs.length) return;
      const r = el.getBoundingClientRect();
      // сдвиг элемента — и уход (y), и появление (yPercent: кнопка, пока не выехала из-под маски, стоит ниже).
      // Без yPercent копии кнопки, расставленные до конца её появления, оставались ниже неё, и при прокрутке
      // внизу на мгновение проявлялась почти чёткая «вторая кнопка» (Яндекс Браузер)
      const y = (parseFloat(gsap.getProperty(el, 'y')) || 0) + (parseFloat(gsap.getProperty(el, 'yPercent')) || 0) * r.height / 100;
      gs.forEach(g => Object.assign(g.style, {
        left: `${r.left - box.left}px`,
        top: `${r.top - y - box.top}px`,
        width: `${r.width}px`,
        height: `${r.height}px`
      }));
    });
  };
  const LV = [0, ...HERO_EXIT.levels]; // 0 — сам четкий элемент
  const MAX = LV[LV.length - 1];
  const paint = state => {
    const p = state.p;
    const a = 1 - p * p; // общая прозрачность — power1.in, как раньше
    const b = MAX * p * p; // размытие — тоже power1.in, как было у filter: blur()
    let i = 0;
    while (i < LV.length - 2 && b > LV[i + 1]) i += 1;
    const f = Math.min(1, Math.max(0, (b - LV[i]) / (LV[i + 1] - LV[i])));
    // видны два соседних уровня; верхний (более размытый, он выше в слое) — a·f, нижний — столько, чтобы
    // вместе они давали ровно a: иначе на полпути между уровнями текст заметно бледнел бы
    const top = a * f;
    const low = top < 1 ? (a - top) / (1 - top) : 0;
    const op = lv => lv === i ? low : lv === i + 1 ? top : 0;
    state.pairs.forEach(([el, gs]) => {
      const sharp = gs.length ? op(0) : a;
      el.style.opacity = sharp;
      el.style.visibility = sharp > 0.001 ? '' : 'hidden';
      gs.forEach((g, j) => {
        g.style.opacity = p >= 1 ? 0 : op(j + 1);
        g.style.visibility = p >= 1 ? 'hidden' : '';
      });
    });
  };
  const build = () => {
    if (tl) {
      tl.scrollTrigger && tl.scrollTrigger.kill();
      tl.revert();
    }
    pairs.forEach(([el]) => {
      el.style.removeProperty('opacity');
      el.style.removeProperty('visibility');
    });
    if (layer) layer.remove();
    if (watch) watch.disconnect();
    layer = null;
    pairs = [];
    watch = null;
    const list = groups().map(g => [].concat(g).filter(Boolean)).filter(g => g.length);
    // слой призраков: поверх содержимого первого экрана (первый экран — position: relative)
    if (getComputedStyle(hero).position !== 'static') {
      layer = document.createElement('div');
      layer.setAttribute('aria-hidden', 'true');
      layer.inert = true;
      Object.assign(layer.style, {
        position: 'absolute',
        inset: '0',
        pointerEvents: 'none'
      });
    }
    states = list.map(els => {
      const own = els.map(el => [el, layer ? HERO_EXIT.levels.map(bl => ghostOf(el, bl)) : []]);
      own.forEach(([, gs]) => gs.forEach(g => layer.appendChild(g)));
      pairs.push(...own);
      return {
        p: 0,
        pairs: own
      };
    });
    if (layer) {
      hero.appendChild(layer);
      place();
      // заранее, когда браузер свободен, — один раз нарисовать размытые копии (невидимыми)
      const mine = layer;
      // копии показываем почти невидимыми на полсекунды — браузер их растеризует — и снова прячем: висящие всё время
      // (даже с прозрачностью 0.002) они пересчитывали размытие на каждом кадре 3D-сцены
      // По одной копии за раз (с паузой): все сразу — ~200 мс работы видеокарты одним кадром, на планшете это
      // заметная остановка 3D-знака; по одной — короткие кусочки.
      const warm = (list, i) => {
        if (layer !== mine || i >= list.length) return;
        const g = list[i];
        if (g.style.opacity === '0' && g.style.visibility !== 'hidden') {
          g.style.opacity = WARM;
          setTimeout(() => {
            if (g.style.opacity === String(WARM)) g.style.opacity = '0';
          }, 600);
        }
        setTimeout(() => idle(() => warm(list, i + 1)), 120);
      };
      // появление закончилось — места копий ещё раз по итоговому положению элементов
      Promise.resolve(warmAfter).then(() => {
        if (layer === mine) place();
      });
      Promise.resolve(warmAfter).then(() => idle(() => {
        // по уровням размытия: сначала все 3 px, потом 7, потом 14
        const order = HERO_EXIT.levels.flatMap((_, j) => pairs.map(([, gs]) => gs[j]).filter(Boolean));
        // levelsFirst (главная): сначала по одной копии каждого уровня, потом остальные. Дорогая только первая копия
        // уровня (видеокарта готовит размытие этого радиуса) — при порядке «все 3 px, потом 7…» уровни 7 и 14 px
        // готовились через 5–8 с после появления, и если листали раньше, уход текста запинался на 40–70 мс
        const firsts = levelsFirst ? HERO_EXIT.levels.map((_, j) => pairs.map(([, gs]) => gs[j]).find(Boolean)).filter(Boolean) : [];
        warm([...firsts, ...order.filter(g => !firsts.includes(g))], 0);
      }));
      // текст, который меняется сам (часы), — копии повторяют его
      watch = new MutationObserver(list => {
        const seen = new Set();
        list.forEach(m => {
          const pair = pairs.find(([el]) => el.contains(m.target));
          if (!pair || seen.has(pair)) return;
          seen.add(pair);
          const src = [...pair[0].querySelectorAll('[data-clock]')];
          pair[1].forEach(g => g.querySelectorAll('[data-clock]').forEach((n, k) => {
            if (src[k]) n.textContent = src[k].textContent;
          }));
        });
      });
      pairs.forEach(([el, gs]) => gs.length && el.querySelector('[data-clock]') && watch.observe(el, {
        childList: true,
        characterData: true,
        subtree: true
      }));
    }
    const n = list.length;
    const gap = n > 1 ? (1 - HERO_EXIT.item) / (n - 1) : 0;
    const dur = n > 1 ? HERO_EXIT.item : 1;
    const trigger = {
      trigger: hero,
      start: 'top top',
      end: () => `+=${hero.offsetHeight * (TOUCH ? TOUCH_END : HERO_EXIT.end)}`,
      invalidateOnRefresh: true,
      // после пересчёта — заново в положение текущей прокрутки (см. sync ниже)
      onRefresh: () => sync()
    };
    tl = gsap.timeline({
      scrollTrigger: {
        ...trigger,
        scrub: TOUCH ? TOUCH_LAG : true
      }
    });
    trig = tl.scrollTrigger;
    // Начальные значения — явно (fromTo). С invalidateOnRefresh обычный to() при каждом ScrollTrigger.refresh()
    // записывал «откуда» заново — из текущего, уже наполовину ушедшего состояния. Пересчёт идёт через ~2 с после
    // загрузки (шрифты, картинки, соседние блоки), и если страница к этому времени уже прокручена (первая прокрутка
    // сразу после загрузки, обновление страницы посреди экрана), уход сбивался: часть строк чёткая, часть
    // размыта, не по порядку (правки заказчика: «только при первом скролле»).
    states.forEach((state, i) => {
      const at = i * gap;
      const moving = state.pairs.flatMap(([el, gs]) => [el, ...gs]);
      tl.fromTo(moving, {
        y: 0
      }, {
        y: () => -window.innerHeight * HERO_EXIT.shift,
        ease: 'none',
        duration: dur,
        force3D: true
      }, at)
      // гаснет и размывается с плавным стартом: в начале своего отрезка строка ещё читается
      .fromTo(state, {
        p: 0
      }, {
        p: 1,
        ease: 'none',
        duration: dur,
        onUpdate: () => paint(state)
      }, at);
    });
    tl.to({}, {
      duration: Math.max(0, 1 - tl.duration())
    }); // ровно 1 — весь отрезок прокрутки
    // Новая пересборка — сразу в положение текущей прокрутки. Иначе, если страница уже прокручена (обновили её
    // посреди первого экрана — браузер вернул прокрутку; сменилась ширина окна, в том числе когда после прелоадера
    // появляется полоса прокрутки), текст стоял целиком, как в самом начале, а копии — как попало, пока не прокрутишь:
    // часть строк чёткая, часть размытая (правки заказчика, 576 px).
    if (trig) {
      trig.refresh();
      sync();
    }
  };
  // уход — ровно в положение текущей прокрутки: прозрачность и размытие всех строк, места копий
  function sync() {
    if (!tl || !trig) return;
    tl.progress(trig.progress);
    states.forEach(paint);
    place();
  }
  build();
  return {
    rebuild: build
  };
}

/***/ }),

/***/ "./src/js/utils/i18n.js":
/*!******************************!*\
  !*** ./src/js/utils/i18n.js ***!
  \******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ROOT: function() { return /* binding */ ROOT; },
/* harmony export */   tr: function() { return /* binding */ tr; }
/* harmony export */ });
/* harmony import */ var _nbsp_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./nbsp.mjs */ "./src/js/utils/nbsp.mjs");
/**
 * Язык страницы. Сайт собирается в трёх версиях: EN — в корне, RU — /ru, KZ — /kz (gulpfile.js, LOCALES).
 * Тексты в разметке переведены при сборке; строки, которые показывают скрипты (формы, кнопка меню), приходят
 * на страницу как window.SITE_I18N: ключ — английский текст, значение — перевод (список — src/pug/i18n/dict.js, js).
 *   tr('Send')  — перевод строки (на EN и если перевода нет — сама строка)
 *   ROOT        — путь к корню сайта от текущей страницы: '' или '../' (для картинок, которые вставляет скрипт)
 */

const dict = window.SITE_I18N || {};
// предлог или союз не остаётся в конце строки (правило сайта — utils/nbsp.mjs)
const tr = s => (0,_nbsp_mjs__WEBPACK_IMPORTED_MODULE_0__.nbsp)(dict[s] || s);
const ROOT = document.documentElement.dataset.root || '';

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


/***/ }),

/***/ "./src/images/about/pipes-1920.webp?inline":
/*!*************************************************!*\
  !*** ./src/images/about/pipes-1920.webp?inline ***!
  \*************************************************/
/***/ (function(module) {

module.exports = "data:image/webp;base64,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";

/***/ }),

/***/ "./src/js/data/pipes-depth.png?inline":
/*!********************************************!*\
  !*** ./src/js/data/pipes-depth.png?inline ***!
  \********************************************/
/***/ (function(module) {

module.exports = "data:image/png;base64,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";

/***/ }),

/***/ "./src/js/utils/nbsp.mjs":
/*!*******************************!*\
  !*** ./src/js/utils/nbsp.mjs ***!
  \*******************************/
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   nbsp: function() { return /* binding */ nbsp; },
/* harmony export */   nbspHtml: function() { return /* binding */ nbspHtml; }
/* harmony export */ });
/**
 * Висячие предлоги и союзы — правило для всего сайта и всех языков (раунд 2 правок):
 * предлог, короткий союз или артикль не остаётся в конце строки, а переходит на следующую вместе со словом —
 * после него ставится неразрывный пробел (U+00A0).
 *
 * Применяется:
 *   - к готовому HTML каждой страницы при сборке (gulpfile.js, htmlFor) — все тексты EN / RU / KZ, включая документы;
 *   - к строкам, которые выводят скрипты (js/utils/i18n.js, tr()).
 * SplitText (анимации строк) делит текст только по обычному пробелу, поэтому слово с предлогом остаётся вместе
 * (для этого SplitText.create в js/common.js настроен не сводить U+00A0 к обычному пробелу).
 * Список слов — WORDS; регистр не важен («В», «И» в начале предложения тоже).
 */
const WORDS = [
  // RU: предлоги, короткие союзы и частица «не»
  'из-за', 'из-под', 'без', 'в', 'во', 'для', 'до', 'за', 'из', 'к', 'ко', 'на', 'над', 'о', 'об', 'обо', 'от', 'по', 'под',
  'при', 'про', 'с', 'со', 'у', 'через', 'перед', 'между', 'и', 'а', 'но', 'да', 'или', 'ни', 'не', 'как', 'что',
  // EN: предлоги, короткие союзы, артикли
  'a', 'an', 'the', 'and', 'or', 'but', 'nor', 'of', 'to', 'in', 'on', 'at', 'by', 'for', 'from', 'with', 'into', 'onto',
  'as', 'per', 'via',
  // KZ: союзы, которые стоят перед словом (послелоги — үшін, дейін, туралы — стоят после слова и правилу не подлежат)
  'және', 'мен', 'бен', 'пен', 'әрі', 'не', 'немесе', 'бірақ',
];

const NB = ' ';
const LIST = [...new Set(WORDS)].sort((a, b) => b.length - a.length).join('|');
// Слово целиком: перед ним начало текста или не буква/цифра/дефис/апостроф (захватывается в $1); после — пробелы
// и начало следующего слова. Без lookbehind «(?<!…)»: Safari до 16.4 его не знает, и весь скрипт падал бы.
// Поэтому соседние предлоги («и в доме») — за второй проход: пробел перед «в» съедает первое совпадение.
const BEFORE = String.raw`(^|[^\p{L}\p{N}\-’'&])`;
const INNER = new RegExp(String.raw`${BEFORE}(${LIST})[ \t\r\n]+(?=[\p{L}\p{N}«"“„(\[&])`, 'giu');
const TAIL = new RegExp(String.raw`${BEFORE}(${LIST})[ \t\r\n]+$`, 'iu');
const glue = (s) => {
  let prev;
  let out = s;
  do { prev = out; out = out.replace(INNER, `$1$2${NB}`); } while (out !== prev);
  return out;
};

/** Строка без разметки (текст, который вставляет скрипт). */
function nbsp(text) {
  return typeof text === 'string' ? glue(text) : text;
}

// Строчные теги: предлог в конце текста перед ними тоже приклеиваем («согласен с <a>политикой</a>»)
const INLINE = /^<(a|span|strong|b|em|i|u|mark|small|sup|sub|abbr|time)\b/i;
// эти блоки целиком (с содержимым) не трогаем: в скриптах бывает «<», и разбор по тегам внутри них сбивался
const RAW = /<(script|style|textarea|pre|code|svg|title)\b[\s\S]*?<\/\1\s*>|<!--[\s\S]*?-->/gi;

/** Кусок HTML без RAW-блоков: меняются только текстовые узлы. */
function textNodes(html) {
  const parts = html.split(/(<[^>]+>)/);
  for (let i = 0; i < parts.length; i += 2) {
    if (!parts[i]) continue;
    let s = glue(parts[i]);
    if (INLINE.test(parts[i + 1] || '')) s = s.replace(TAIL, `$1$2${NB}`);
    parts[i] = s;
  }
  return parts.join('');
}

/** Готовый HTML: меняются только текстовые узлы, теги, атрибуты, скрипты, стили и svg не трогаются. */
function nbspHtml(html) {
  let out = '';
  let last = 0;
  for (const m of html.matchAll(RAW)) {
    out += textNodes(html.slice(last, m.index)) + m[0];
    last = m.index + m[0].length;
  }
  return out + textNodes(html.slice(last));
}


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
/*!*******************************!*\
  !*** ./src/js/pages/about.js ***!
  \*******************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _components_page_hero__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../components/page-hero */ "./src/js/components/page-hero.js");
/* harmony import */ var _components_about__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/about */ "./src/js/components/about.js");
/* harmony import */ var _components_services__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/services */ "./src/js/components/services.js");
/* harmony import */ var _components_projects__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/projects */ "./src/js/components/projects.js");
/* harmony import */ var _components_gallery__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/gallery */ "./src/js/components/gallery.js");
/* harmony import */ var _components_licenses__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/licenses */ "./src/js/components/licenses.js");
/* harmony import */ var _components_footer__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../components/footer */ "./src/js/components/footer.js");
/* harmony import */ var _components_reveal__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../components/reveal */ "./src/js/components/reveal.js");
/**
 * Страница About Us. GSAP, ScrollTrigger, SplitText и скролл — из common.bundle.js (window.SITE).
 * Порядок инициализации = порядок секций.
 */








const site = window.SITE;

// Переносы «как в макете» (<br class="d-br">) нужны только на десктопе (см. pages/home.js)
if (site.env.mq.tablet.matches) document.querySelectorAll('.d-br').forEach(br => br.remove());

// Первый экран: трубы — рендер из макета с объёмом (components/pipes-3d.js), остальное делает общий page-hero.js
(0,_components_page_hero__WEBPACK_IMPORTED_MODULE_0__.initPageHero)(site);
(0,_components_about__WEBPACK_IMPORTED_MODULE_1__.initAboutHero)(site);

// Когда шрифты загружены: разбиение на строки должно идти по финальной вёрстке
(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
  (0,_components_about__WEBPACK_IMPORTED_MODULE_1__.initAboutIntro)(site);
  (0,_components_about__WEBPACK_IMPORTED_MODULE_1__.initAdvantages)(site);
  (0,_components_about__WEBPACK_IMPORTED_MODULE_1__.initAboutServices)(site);
  (0,_components_services__WEBPACK_IMPORTED_MODULE_2__.initServices)(site);
  (0,_components_projects__WEBPACK_IMPORTED_MODULE_3__.initProjects)(site);
  (0,_components_gallery__WEBPACK_IMPORTED_MODULE_4__.initGallery)(site);
  (0,_components_licenses__WEBPACK_IMPORTED_MODULE_5__.initLicenses)(site);
  (0,_components_footer__WEBPACK_IMPORTED_MODULE_6__.initFooter)(site);
  (0,_components_reveal__WEBPACK_IMPORTED_MODULE_7__.initReveal)(site); // тексты появляются один раз: при прокрутке вверх обратно не прячутся
  site.ScrollTrigger.refresh();
});
}();
/******/ })()
;
//# sourceMappingURL=about.bundle.js.map