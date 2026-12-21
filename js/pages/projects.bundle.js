/******/ (function() { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/js/components/btn-text.js":
/*!***************************************!*\
  !*** ./src/js/components/btn-text.js ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initBtnText: function() { return /* binding */ initBtnText; },
/* harmony export */   splitBtnText: function() { return /* binding */ splitBtnText; },
/* harmony export */   swapBtnText: function() { return /* binding */ swapBtnText; }
/* harmony export */ });
/* harmony import */ var _utils_motion__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/motion */ "./src/js/utils/motion.js");
/**
 * Текст кнопок «по буквам»: на ховере каждая буква уезжает вверх, а её копия поднимается снизу.
 * Буквы стартуют друг за другом с небольшой задержкой (--glyph-in при наведении, --glyph-out при уходе).
 * Задержка на букву зависит от длины слова, чтобы длинные надписи не тянулись слишком долго.
 * Стрелка в квадрате кнопки получает копию и «перекатывается» с тем же графиком, что и буквы.
 * Стили — scss/components/_btn.scss (.btn__char, .btn__glyph, .btn__icon-copy).
 */
// GSAP — общий экземпляр сайта (window.SITE, common.js), а не свой импорт: модуль подключают и страничные скрипты
// (форма обратной связи), и прямой импорт тянул в них вторую копию GSAP (~70 КБ) — без графиков «site» и др.
// swapBtnText вызывается только по действию пользователя, когда window.SITE уже есть.
const lib = () => window.SITE.gsap;

function splitBtnText(el) {
  const text = el.textContent.replace(/\s+/g, ' ').trim();
  const count = text.replace(/ /g, '').length;
  if (!count) return;
  // волна по слову — не дольше 0,12 с (уход — 0,08): иначе на длинных надписях ховер тянулся до 0,7 с
  const stepIn = Math.min(18, 120 / Math.max(1, count - 1)); // мс между буквами при наведении
  const stepOut = Math.min(12, 80 / Math.max(1, count - 1)); // мс между буквами при уходе курсора

  const frag = document.createDocumentFragment();
  let i = 0;
  text.split(' ').forEach((word, w) => {
    if (w) frag.append(' ');
    const wordEl = document.createElement('span');
    wordEl.className = 'btn__word';
    for (const ch of word) {
      const char = document.createElement('span');
      char.className = 'btn__char';
      const glyph = document.createElement('span');
      glyph.className = 'btn__glyph';
      glyph.dataset.char = ch;
      glyph.textContent = ch;
      glyph.style.setProperty('--glyph-in', (i * stepIn).toFixed(1));
      glyph.style.setProperty('--glyph-out', (i * stepOut).toFixed(1));
      // место буквы в слове, 0…1 — для кнопок шапки, где буквы катятся от общей величины (_header.scss)
      glyph.style.setProperty('--glyph-k', (count > 1 ? i / (count - 1) : 0).toFixed(3));
      char.append(glyph);
      wordEl.append(char);
      i += 1;
    }
    frag.append(wordEl);
  });
  // буквы скрыты от скринридеров, поэтому название отдаём самой кнопке
  const btn = el.closest('a, button');
  if (btn && (!btn.hasAttribute('aria-label') || btn.dataset.autoLabel)) {
    btn.setAttribute('aria-label', text);
    btn.dataset.autoLabel = '1';
  }
  // хост без ссылки / кнопки (подпись чипа в label): название — скрытым текстом рядом с буквами
  if (!btn) {
    const sr = document.createElement('span');
    sr.className = 'visually-hidden';
    sr.textContent = text;
    frag.append(sr);
  }
  el.replaceChildren(frag);
  [...el.querySelectorAll('.btn__word')].forEach(n => n.setAttribute('aria-hidden', 'true'));
}

/**
 * Смена подписи кнопки (MENU ↔ CLOSE, EN → RU в выборе языка): старые буквы по очереди уезжают вверх,
 * новые поднимаются снизу, ширина кнопки плавно подстраивается под новое слово. Двигаются обёртки букв
 * (.btn__char), а не сами буквы — у тех свой «перекат» на ховере; пока подпись меняется, он выключен
 * (класс is-swapping), иначе курсор уходит с кнопки, буквы катятся обратно поверх смены — текст дёргается.
 * Копия старой подписи на это время лежит поверх и скрыта от экранного диктора (aria-hidden) —
 * по этому признаку её пропускает и «перекат» букв шапки (header-roll.js).
 */
const swaps = new WeakMap();
function swapBtnText(btn, label, text) {
  const prev = swaps.get(label);
  if (prev) prev.progress(1); // быстрый повторный клик — прошлую смену доводим до конца сразу
  btn.classList.add('is-swapping');
  const from = label.offsetWidth;
  const ghost = label.cloneNode(true);
  [...ghost.attributes].forEach(a => {
    if (a.name.startsWith('data-')) ghost.removeAttribute(a.name);
  });
  ghost.setAttribute('aria-hidden', 'true');
  // right: 0 — копия во всю ширину подписи: если у подписи есть запас ширины и текст по центру (кнопка меню),
  // старое слово уходит с того же места, где стояло
  Object.assign(ghost.style, {
    position: 'absolute',
    left: '0',
    right: '0',
    top: '0',
    whiteSpace: 'nowrap'
  });
  label.textContent = text;
  if (label.hasAttribute('data-text')) label.dataset.text = text;
  splitBtnText(label);
  const to = label.offsetWidth;
  const fresh = [...label.querySelectorAll('.btn__char')];
  label.append(ghost);
  const gsap = lib();
  gsap.set(label, {
    position: 'relative',
    display: 'inline-block',
    verticalAlign: 'top',
    overflow: 'hidden',
    whiteSpace: 'nowrap'
  });
  const tl = gsap.timeline({
    defaults: {
      ease: 'site'
    },
    onComplete: () => {
      ghost.remove();
      gsap.set(label, {
        clearProps: 'position,display,verticalAlign,overflow,whiteSpace,width'
      });
      // ховер возвращаем мгновенно: буквы сразу встают в положение «курсор на кнопке / нет»,
      // без лишнего переката (копия буквы такая же, поэтому смена не видна)
      const glyphs = label.querySelectorAll('.btn__glyph');
      glyphs.forEach(g => {
        g.style.transition = 'none';
      });
      btn.classList.remove('is-swapping');
      label.getBoundingClientRect(); // применить без перехода
      glyphs.forEach(g => {
        g.style.transition = '';
      });
      swaps.delete(label);
    }
  }).fromTo(label, {
    width: from
  }, {
    width: to,
    duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.mid
  }, 0).to(ghost.querySelectorAll('.btn__char'), {
    yPercent: -110,
    duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.mid,
    stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.S.fine
  }, 0).fromTo(fresh, {
    yPercent: 110
  }, {
    yPercent: 0,
    duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.mid,
    stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.S.fine,
    clearProps: 'transform'
  }, 0.12);
  swaps.set(label, tl);
  return tl;
}
function initBtnText(root = document) {
  root.querySelectorAll('.btn__text').forEach(splitBtnText);
  // копия стрелки для «переката» иконки вместе с текстом
  root.querySelectorAll('.btn__icon > svg:only-child').forEach(svg => {
    const copy = svg.cloneNode(true);
    copy.classList.add('btn__icon-copy');
    svg.after(copy);
  });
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

/***/ "./src/js/components/feedback.js":
/*!***************************************!*\
  !*** ./src/js/components/feedback.js ***!
  \***************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initFeedback: function() { return /* binding */ initFeedback; }
/* harmony export */ });
/* harmony import */ var _form__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./form */ "./src/js/components/form.js");
/* harmony import */ var _utils_motion__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/motion */ "./src/js/utils/motion.js");



/**
 * Секция обратной связи: параллакс фона, точки по углам; форма — общая логика из form.js
 * (подписи полей, проверка, отправка заявки в send.php и её состояния).
 */
function initFeedback({
  gsap,
  env,
  scroll
}, {
  touchParallax = true
} = {}) {
  const root = document.querySelector('[data-feedback]');
  if (!root) return;
  // «Thank you!» — в начале формы: если оно выше экрана (под шапкой), прокручиваем к нему
  const reveal = el => {
    const header = document.querySelector('.header');
    const gap = (header ? header.offsetHeight : 0) + 30;
    if (!scroll || el.getBoundingClientRect().top >= gap - 30) return;
    scroll.to(el, {
      offset: -gap
    });
  };
  (0,_form__WEBPACK_IMPORTED_MODULE_0__.initForm)(root.querySelector('[data-form]'), {
    gsap,
    env,
    reveal
  });
  if (env.isReduced()) return;

  // touchParallax: false (главная) — на телефоне / планшете фон без параллакса, стоит посередине своего хода:
  // сдвиг скриптом отставал от прокрутки браузера (на iPhone она идёт в отдельном потоке), и фон подёргивался
  if (touchParallax || !env.isTouch()) {
    gsap.fromTo(root.querySelector('[data-feedback-bg]'), {
      yPercent: -8
    }, {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  }
  root.querySelectorAll('[data-feedback-dots]').forEach(row => {
    gsap.from(row.children, {
      scale: 0,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.T.base,
      ease: 'site',
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_1__.S.step,
      scrollTrigger: {
        trigger: root,
        start: 'top 60%',
        once: true
      }
    });
  });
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

/***/ "./src/js/components/form.js":
/*!***********************************!*\
  !*** ./src/js/components/form.js ***!
  \***********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initForm: function() { return /* binding */ initForm; }
/* harmony export */ });
/* harmony import */ var _utils_motion__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/motion */ "./src/js/utils/motion.js");
/* harmony import */ var _btn_text__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./btn-text */ "./src/js/components/btn-text.js");
/* harmony import */ var _utils_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/i18n */ "./src/js/utils/i18n.js");




/**
 * Общая логика форм обратной связи (секция Feedback и pop-up «Contact us», в т. ч. вакансии Career).
 * Стили состояний — scss/components/_form.scss; приём заявок — send.php (пишет их в leads/leads.csv).
 *
 * Поля: обязательные отмечены звёздочкой, комментарий — «(optional)». Ошибка поля: красная линия
 * прочерчивается слева направо, подпись краснеет, под линией появляется текст, поле «встряхивается».
 * Пока заполняют — не мешаем: проверяем поле, когда из него ушли (если в нём что-то есть),
 * а ошибка исчезает, как только значение стало правильным или поле очистили. «Не заполнено» — только при отправке.
 *
 * Резюме (pop-up Career, [data-file]): необязательное; выбранный файл показывается названием и размером, крестик
 * его убирает. Не тот формат или слишком большой — файл не берём, показываем ошибку, как у поля; с этой ошибкой
 * форма не уходит (крестик или другой файл её снимают).
 *
 * Отправка: поля приглушаются, надпись кнопки сменяется на «Sending» (буквы перекатываются, как в меню),
 * точки стрелки бегут от хвоста к острию. Загрузка видна не меньше MIN_WAIT, чтобы не мигала.
 *   успех  — форма уходит вверх, на её месте галочка из точек (прорисовывается по точкам, как иконки услуг),
 *            «Thank you!» и кнопка «Send another request» (возвращает пустую форму);
 *   ошибка — введённое остаётся, кнопка становится «Try again» и встряхивается, под ней — красное сообщение;
 *            если сервер вернул ошибки полей — они подсвечиваются, как при обычной проверке.
 *
 * Без сервера (сайт открыт файлом, GitHub Pages, npm run dev) отправить некуда — там отправка показывается
 * понарошку: загрузка и «Thank you!». Посмотреть состояние ошибки можно где угодно: адрес с ?form=error.
 */
const MIN_WAIT = _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.base; // загрузка на кнопке — не короче, с
const TIMEOUT = 20000; // ответа сервера ждём не дольше, мс
const SHAKE = {
  x: [0, -10, 8, -6, 4, -2, 0],
  duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.fast,
  ease: 'none'
};
const TEXT = {
  send: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Send'),
  sending: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Sending'),
  retry: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Try again'),
  name: {
    missing: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Please enter your name')
  },
  phone: {
    missing: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Please enter your phone number'),
    invalid: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Please enter a valid phone number')
  },
  email: {
    missing: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Please enter your email'),
    invalid: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Please enter a valid email address')
  },
  resume: {
    type: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Please attach a PDF, DOC, DOCX, RTF or ODT file'),
    size: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('The file is too large: up to %s MB'),
    invalid: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('The file could not be uploaded. Please try another one')
  },
  agree: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Please accept the privacy policy'),
  fail: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Your request was not sent. Please check your connection and try again.'),
  doneTitle: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Thank you!'),
  doneText: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Your request has been sent. We will contact you shortly.'),
  again: (0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Send another request')
};
const params = new URLSearchParams(location.search);
const FORCE_FAIL = params.get('form') === 'error';
const DEMO = location.protocol === 'file:' || /\.github\.io$/.test(location.hostname) || location.port === '3000';

// Галочка из точек 7×7 (как пиксельные иконки сайта): точки галочки — по ходу штриха, снизу слева вверх направо
const GRID = 7;
const CHECK = [[3, 0], [4, 1], [5, 2], [4, 3], [3, 4], [2, 5], [1, 6]];
const checkSvg = () => {
  let dots = '';
  for (let r = 0; r < GRID; r += 1) {
    for (let c = 0; c < GRID; c += 1) {
      const k = CHECK.findIndex(([y, x]) => y === r && x === c);
      dots += `<circle class="form-done__dot${k >= 0 ? ' is-on' : ''}"${k >= 0 ? ` data-k="${k}"` : ''} cx="${c * 12 + 6}" cy="${r * 12 + 6}" r="4.2"/>`;
    }
  }
  return `<svg class="form-done__icon" viewBox="0 0 84 84" aria-hidden="true">${dots}</svg>`;
};
const wait = s => new Promise(ok => {
  setTimeout(ok, s * 1000);
});
const FILE_EXT = /\.(pdf|docx?|rtf|odt)$/i;
const fileSize = b => b < 1048576 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1048576).toFixed(1)} MB`;

// правило поля: '' — всё хорошо, иначе ключ ошибки (missing / invalid)
function check(input) {
  const v = input.value.trim();
  if (!v) return input.required ? 'missing' : '';
  if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'invalid';
  if (input.type === 'tel') {
    const digits = v.replace(/\D/g, '').length;
    if (digits < 7 || digits > 15) return 'invalid';
  }
  return '';
}

// отправка на сервер: { ok } или { ok: false, errors } (ошибки полей) или { ok: false } (сеть, сервер)
async function post(form, data) {
  if (FORCE_FAIL) return {
    ok: false
  };
  if (DEMO) return {
    ok: true
  };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT);
  try {
    const res = await fetch(form.getAttribute('action') || 'send.php', {
      method: 'POST',
      body: data,
      headers: {
        Accept: 'application/json'
      },
      signal: ctrl.signal
    });
    const json = await res.json().catch(() => ({}));
    return res.ok && json.ok ? {
      ok: true
    } : {
      ok: false,
      errors: json.errors
    };
  } catch (err) {
    return {
      ok: false
    };
  } finally {
    clearTimeout(timer);
  }
}
function initForm(form, {
  gsap,
  env,
  reveal
}) {
  if (!form) return null;
  const body = form.querySelector('[data-form-body]') || form;
  const status = form.querySelector('[data-form-status]');
  const btn = form.querySelector('[type="submit"]');
  const btnText = btn && btn.querySelector('.btn__text');
  const agree = form.querySelector('[name="agree"]');
  const agreeBox = agree && agree.closest('.checkbox');
  // текст ошибки под линией поля
  const addError = (el, input, i) => {
    const error = document.createElement('span');
    error.className = 'field__error';
    error.id = `${form.dataset.form || 'form'}-${input.name}-error-${i}`;
    error.setAttribute('aria-hidden', 'true'); // не попадает в название поля, читается через aria-describedby
    el.append(error);
    input.setAttribute('aria-describedby', error.id);
    return error;
  };
  const fields = [...form.querySelectorAll('.field')].map((el, i) => {
    const input = el.querySelector('input, textarea');
    return {
      el,
      input,
      error: addError(el, input, i),
      key: ''
    };
  });
  const files = [...form.querySelectorAll('[data-file]')].map((el, i) => {
    const input = el.querySelector('input[type="file"]');
    return {
      el,
      input,
      error: addError(el, input, `file-${i}`),
      key: '',
      file: true,
      maxMb: parseFloat(input.dataset.maxMb) || 5,
      label: el.querySelector('[data-file-label]'),
      name: el.querySelector('[data-file-name]'),
      remove: el.querySelector('[data-file-remove]')
    };
  });
  const still = () => env.isReduced();
  let busy = false;
  let done = null; // блок «Thank you!», пока он показан

  const shake = targets => {
    if (still() || !targets.length) return;
    gsap.to(targets, {
      keyframes: {
        x: SHAKE.x
      },
      duration: SHAKE.duration,
      ease: SHAKE.ease,
      overwrite: 'auto',
      clearProps: 'transform'
    });
  };

  // --- ошибки полей
  const showError = (f, key) => {
    const text = ((TEXT[f.input.name] || TEXT.name)[key] || TEXT.email.invalid).replace('%s', f.maxMb);
    const was = f.key;
    f.key = key;
    f.el.classList.add('is-invalid');
    f.input.setAttribute('aria-invalid', 'true');
    f.error.removeAttribute('aria-hidden');
    if (was === key && f.error.textContent === text) return;
    f.error.textContent = text;
    if (still()) {
      gsap.set(f.error, {
        autoAlpha: 1
      });
      return;
    }
    gsap.fromTo(f.error, {
      y: -8,
      autoAlpha: 0
    }, {
      y: 0,
      autoAlpha: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.mid,
      ease: 'site',
      overwrite: true
    });
  };
  const clearError = f => {
    if (!f.key) return;
    f.key = '';
    f.el.classList.remove('is-invalid');
    f.input.removeAttribute('aria-invalid');
    f.error.setAttribute('aria-hidden', 'true');
    if (still()) {
      gsap.set(f.error, {
        autoAlpha: 0
      });
      return;
    }
    gsap.to(f.error, {
      y: -6,
      autoAlpha: 0,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.fast,
      ease: 'site',
      overwrite: true
    });
  };

  // --- строка статуса под кнопкой
  const setStatus = (text, isError) => {
    if (!status) return;
    if (status.textContent === text && status.classList.contains('is-error') === !!isError) return;
    status.textContent = text;
    status.classList.toggle('is-error', !!isError);
    if (text && !still()) gsap.fromTo(status, {
      y: 10,
      autoAlpha: 0
    }, {
      y: 0,
      autoAlpha: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.mid,
      ease: 'site',
      overwrite: true,
      clearProps: 'transform'
    });
  };
  const setAgreeError = on => {
    if (!agreeBox) return;
    agreeBox.classList.toggle('is-invalid', on);
    if (on) setStatus(TEXT.agree, true);else if (status && status.textContent === TEXT.agree) setStatus('');
  };

  // подписи: класс is-filled, если поле не пустое
  fields.forEach(f => {
    const sync = () => f.el.classList.toggle('is-filled', f.input.value.trim() !== '');
    f.input.addEventListener('input', () => {
      sync();
      // ошибка уходит, как только значение стало правильным или поле очистили
      // (пустое обязательное поле ругаем только при отправке)
      if (f.key && (!check(f.input) || !f.input.value.trim())) clearError(f);
    });
    // браузер подставил значение из подсказки (без события ввода) — поднимаем подпись и снимаем ошибку
    f.input.addEventListener('animationstart', e => {
      if (e.animationName !== 'field-autofill') return;
      sync();
      if (f.key && !check(f.input)) clearError(f);
    });
    f.input.addEventListener('blur', () => {
      sync();
      // ушли из заполненного поля — проверяем; пустое не ругаем (это делает отправка) и снимаем с него ошибку
      if (busy || done) return;
      const key = check(f.input);
      if (key && f.input.value.trim()) showError(f, key);else clearError(f);
    });
    sync();
  });
  if (agree) agree.addEventListener('change', () => {
    if (agree.checked) setAgreeError(false);
  });

  // --- резюме: выбранный файл — название и размер; крестик — убрать файл (или ошибку)
  const syncFile = f => {
    const file = f.input.files && f.input.files[0];
    f.el.classList.toggle('is-chosen', !!file);
    f.label.hidden = !!file;
    f.name.hidden = !file;
    f.remove.hidden = !file && !f.key;
    if (file) {
      const size = document.createElement('span');
      size.className = 'file__size';
      size.textContent = fileSize(file.size);
      f.name.replaceChildren(document.createTextNode(file.name), size);
      f.remove.setAttribute('aria-label', `${(0,_utils_i18n__WEBPACK_IMPORTED_MODULE_2__.tr)('Remove file')} ${file.name}`);
    } else f.name.textContent = '';
  };
  const clearFile = f => {
    f.input.value = '';
    clearError(f);
    syncFile(f);
  };
  files.forEach(f => {
    f.input.addEventListener('change', () => {
      const file = f.input.files[0];
      const key = !file ? '' : !FILE_EXT.test(file.name) ? 'type' : file.size > f.maxMb * 1048576 ? 'size' : '';
      if (key) {
        f.input.value = ''; // неподходящий файл не берём
        showError(f, key);
        shake([f.el]);
      } else clearError(f);
      syncFile(f);
    });
    f.remove.addEventListener('click', () => {
      clearFile(f);
      f.input.focus({
        preventScroll: true
      });
    });
  });

  // телефон: только цифры, +, пробелы, скобки и дефисы
  const phone = form.querySelector('[name="phone"]');
  if (phone) phone.addEventListener('input', () => {
    phone.value = phone.value.replace(/[^\d+()\-\s]/g, '');
  });

  // --- кнопка
  const setBtn = text => {
    if (!btn || !btnText) return;
    const now = btnText.dataset.text || btnText.textContent.trim();
    if (now !== text) (0,_btn_text__WEBPACK_IMPORTED_MODULE_1__.swapBtnText)(btn, btnText, text);
  };
  const setBusy = on => {
    busy = on;
    form.classList.toggle('is-busy', on);
    form.setAttribute('aria-busy', on ? 'true' : 'false');
    fields.forEach(f => {
      f.input.readOnly = on;
    });
    if (btn) {
      btn.classList.toggle('is-loading', on);
      btn.setAttribute('aria-disabled', on ? 'true' : 'false');
    }
  };

  // --- «Thank you!»
  const showDone = () => {
    done = document.createElement('div');
    done.className = 'form-done';
    done.setAttribute('role', 'status');
    done.innerHTML = `${checkSvg()}<p class="form-done__title h3" tabindex="-1">${TEXT.doneTitle}</p>` + `<p class="form-done__text p1">${TEXT.doneText}</p>` + `<button class="form-done__again p1" type="button">${TEXT.again}</button>`;
    form.append(done);
    // «Thank you!» встаёт на место начала формы. Отправляли снизу длинной формы (телефон: pop-up Career
    // прокручивается) — начало формы выше видимой области, и казалось, что экран просто опустел.
    // Прокручиваем к сообщению вместе с уходом формы (reveal — от pop-up или секции)
    if (reveal) reveal(done);
    done.querySelector('.form-done__again').addEventListener('click', hideDone);
    const title = done.querySelector('.form-done__title');
    const parts = [title, done.querySelector('.form-done__text'), done.querySelector('.form-done__again')];
    const on = [...done.querySelectorAll('.is-on')].sort((a, b) => a.dataset.k - b.dataset.k);
    const off = done.querySelectorAll('.form-done__dot:not(.is-on)');
    const swap = () => {
      gsap.set(body, {
        autoAlpha: 0
      });
      gsap.set(done, {
        autoAlpha: 1
      });
      title.focus({
        preventScroll: true
      });
    };
    if (still()) {
      swap();
      return;
    }
    gsap.timeline({
      defaults: {
        ease: 'site'
      }
    }).to(body, {
      y: -30,
      autoAlpha: 0,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.mid
    }, 0).add(swap, _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.mid * 0.75).fromTo(off, {
      scale: 0,
      transformOrigin: '50% 50%'
    }, {
      scale: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.mid,
      stagger: {
        each: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.S.fine / 4,
        from: 'center'
      }
    }, _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.mid * 0.75).fromTo(on, {
      scale: 0,
      transformOrigin: '50% 50%'
    }, {
      scale: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.fast,
      ease: 'back.out(3)',
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.S.step
    }, _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.mid).fromTo(parts, {
      y: 40,
      autoAlpha: 0
    }, {
      y: 0,
      autoAlpha: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.base,
      stagger: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.S.step,
      clearProps: 'transform'
    }, _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.mid);
  };

  // вернуть пустую форму (кнопка «Send another request»; pop-up — при закрытии)
  function hideDone(e, instant) {
    if (!done) return;
    const box = done;
    done = null;
    setBtn(TEXT.send);
    const finish = () => box.remove();
    if (instant || still()) {
      finish();
      gsap.set(body, {
        autoAlpha: 1,
        y: 0,
        clearProps: 'transform'
      });
      if (e) fields[0].input.focus({
        preventScroll: true
      });
      return;
    }
    gsap.timeline({
      defaults: {
        ease: 'site'
      }
    }).to(box, {
      y: -20,
      autoAlpha: 0,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.fast,
      onComplete: finish
    }, 0).fromTo(body, {
      y: 40,
      autoAlpha: 0
    }, {
      y: 0,
      autoAlpha: 1,
      duration: _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.base,
      clearProps: 'transform'
    }, _utils_motion__WEBPACK_IMPORTED_MODULE_0__.T.fast * 0.75);
    fields[0].input.focus({
      preventScroll: true
    });
  }
  const resetFields = () => {
    // сбрасываем только поля ввода: выбор услуги и согласие остаются как были
    fields.forEach(f => {
      f.input.value = '';
      f.el.classList.remove('is-filled');
      clearError(f);
    });
    files.forEach(clearFile);
  };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (busy || done) return;

    // проверка: подсвечиваем все ошибки сразу, встряхиваем поля с ошибкой, фокус — на первое
    const bad = fields.filter(f => {
      const key = check(f.input);
      if (key) showError(f, key);else clearError(f);
      return key;
    }).concat(files.filter(f => f.key && !f.input.disabled)); // не подошёл файл резюме
    const agreeBad = agree && !agree.checked;
    setAgreeError(!!agreeBad);
    if (bad.length || agreeBad) {
      if (!agreeBad && status && status.classList.contains('is-error')) setStatus('');
      shake([...bad.map(f => f.el), ...(agreeBad ? [agreeBox.querySelector('.checkbox__box')] : [])]);
      const first = bad[0] ? bad[0].input : agree;
      if (first) first.focus({
        preventScroll: true
      });
      return;
    }
    const data = new FormData(form);
    const career = data.has('vacancy');
    data.append('form', form.dataset.form === 'popup' ? career ? 'Career pop-up' : 'Contact us pop-up' : 'Feedback section');
    // страница с языком: «ru/career.html»
    const lang = document.documentElement.lang;
    data.append('page', (lang && lang !== 'en' ? `${lang}/` : '') + (decodeURIComponent(location.pathname.split('/').pop()) || 'index.html'));
    setStatus('');
    setBusy(true);
    setBtn(TEXT.sending);
    const [res] = await Promise.all([post(form, data), wait(MIN_WAIT)]);
    setBusy(false);
    if (res.ok) {
      setBtn(TEXT.send);
      showDone();
      resetFields();
      return;
    }
    // сервер не принял данные полей — показываем, как при обычной проверке
    const errs = res.errors || {};
    const serverBad = [...fields, ...files].filter(f => errs[f.input.name]);
    if (serverBad.length || errs.agree) {
      setBtn(TEXT.send);
      serverBad.forEach(f => {
        const k = errs[f.input.name];
        if (f.file) {
          f.input.value = '';
          showError(f, TEXT.resume[k] ? k : 'invalid');
          syncFile(f);
        } else showError(f, k === 'invalid' ? 'invalid' : 'missing');
      });
      if (errs.agree) setAgreeError(true);
      shake(serverBad.map(f => f.el));
      return;
    }
    // не дошло (нет сети, сервер не ответил): введённое остаётся, кнопка — «Try again»
    setBtn(TEXT.retry);
    setStatus(TEXT.fail, true);
    shake(btn ? [btn] : []);
  });
  return {
    /** вернуть форму из состояния «Thank you!» без анимации (pop-up — при закрытии) */
    reset() {
      hideDone(null, true);
    }
  };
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
/*!**********************************!*\
  !*** ./src/js/pages/projects.js ***!
  \**********************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _components_projects__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../components/projects */ "./src/js/components/projects.js");
/* harmony import */ var _components_gallery__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/gallery */ "./src/js/components/gallery.js");
/* harmony import */ var _components_feedback__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/feedback */ "./src/js/components/feedback.js");
/* harmony import */ var _components_footer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/footer */ "./src/js/components/footer.js");
/* harmony import */ var _components_reveal__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/reveal */ "./src/js/components/reveal.js");
/**
 * Страница Projects. GSAP, ScrollTrigger, SplitText и скролл — из common.bundle.js (window.SITE).
 * Порядок инициализации = порядок секций.
 */





const site = window.SITE;

// Переносы «как в макете» (<br class="d-br">) нужны только на десктопе (см. pages/home.js)
if (site.env.mq.tablet.matches) document.querySelectorAll('.d-br').forEach(br => br.remove());

// Когда шрифты загружены: разбиение на строки должно идти по финальной вёрстке
(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
  (0,_components_projects__WEBPACK_IMPORTED_MODULE_0__.initProjects)(site);
  (0,_components_gallery__WEBPACK_IMPORTED_MODULE_1__.initGallery)(site);
  (0,_components_feedback__WEBPACK_IMPORTED_MODULE_2__.initFeedback)(site);
  (0,_components_footer__WEBPACK_IMPORTED_MODULE_3__.initFooter)(site);
  (0,_components_reveal__WEBPACK_IMPORTED_MODULE_4__.initReveal)(site);
  site.ScrollTrigger.refresh();
});
}();
/******/ })()
;
//# sourceMappingURL=projects.bundle.js.map