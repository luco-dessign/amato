/* KFZ-Meisterbetrieb Amato: preloader, DE/RU, opening status, pinned service rail,
   parallax, reveals, request form, quick bar. No dependencies. */
(function () {
  "use strict";
  var doc = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Preloader ---------- */
  var pre = $("#pre");
  var t0 = Date.now();
  function hidePre() {
    if (!pre) return;
    var wait = reduce ? 0 : Math.max(0, 1100 - (Date.now() - t0));
    setTimeout(function () { pre.classList.add("done"); }, wait);
  }
  if (document.readyState === "complete") hidePre(); else window.addEventListener("load", hidePre);
  setTimeout(hidePre, 2200);

  /* ---------- Wordmark draw lengths ---------- */
  $$("#bigmark polyline, #bigmark line, #bigmark circle").forEach(function (el) {
    try { el.style.setProperty("--len", Math.ceil(el.getTotalLength()) + 1); } catch (e) {}
  });

  /* ---------- Marquee: duplicate for a seamless loop ---------- */
  var mq = $("#mq");
  if (mq) mq.innerHTML += mq.innerHTML;

  /* ---------- i18n ---------- */
  var RU = {
    "skip": "Перейти к содержанию",
    "nav1": "Услуги", "nav2": "Гарантия", "nav3": "Семья", "nav4": "Вопросы", "nav5": "Контакты",
    "cta": "Записаться",
    "h-eye": "Независимая мастерская · Варендорф · с апреля 2016",
    "h-title": "Ваша <b>автомастерская с мастером</b> для всех марок в Варендорфе.",
    "h-sub": "Небольшое семейное предприятие на улице Am Holzbach. Мы работаем тщательно, по предписаниям производителя и с оригинальными запчастями, чтобы машина оставалась безопасной, а гарантия сохранялась.",
    "h-cta2": "Смотреть услуги",
    "m-now": "Сейчас", "m-tel": "Телефон", "m-adr": "Адрес",
    "fam-cap": "Фото: KFZ-Meisterbetrieb Amato",
    "fam-eye": "Семья Amato",
    "fam-h": "Достаточно маленькие, чтобы <em>знать</em> вас.",
    "fam-q": "«Мы независимая мастерская в Варендорфе, небольшое семейное предприятие. Все автомобили должны ездить безопасно и сохранять полную заводскую гарантию».",
    "fam-p": "С апреля 2016 года мы работаем на Am Holzbach с автомобилями всех марок: тщательно, с упором на результат и по предписаниям производителя. Выполняем любой ремонт.",
    "f1": "основана как семейная мастерская", "f2b": "Все", "f2": "марки, без привязки к бренду", "f3": "проводит техосмотр у нас",
    "s-eye": "Услуги",
    "s-h": "От диагностики до <em>кузова</em>.",
    "c1h": "Диагностика", "c1p": "Считываем память ошибок и находим причину до замены деталей. Для всех марок.",
    "c2h": "Ремонт и механика", "c2p": "Любой ремонт: тормоза, ходовая, двигатель и трансмиссия.",
    "c3h": "Электрика", "c3p": "Аккумулятор, свет, блоки управления и проводка: ищем неисправность в электрике.",
    "c4h": "Сервис и ТО", "c4p": "ТО по предписаниям производителя с оригинальными запчастями, в том числе для новых машин.",
    "c5h": "Техосмотр (TÜV / HU)", "c5p": "Основной техосмотр прямо у нас: в мастерской проверяет GTÜ. Время согласуйте по телефону.",
    "c6h": "Шины", "c6p": "Замена шин и монтаж колёс.",
    "c7h": "Кузов и стёкла", "c7p": "Работы по кузову и автостёклам.",
    "c8h": "И другое", "c8p": "Нужной услуги нет в списке? Позвоните и спросите.",
    "g-eye": "Новая машина?",
    "g-h": "Гарантия <b>сохраняется.</b>",
    "g-p": "Обслуживание и ремонт новых автомобилей для нас не проблема. Мы работаем по предписаниям производителя и ставим оригинальные запчасти, чтобы у вас сохранилась полная гарантия.",
    "g1s": "Детали", "g1": "Оригинальные запчасти", "g2s": "Работа", "g2": "По предписаниям производителя", "g3s": "Марки", "g3": "Все, без привязки к бренду",
    "ws-eye": "Как нас найти",
    "ws-p": "Светлый ангар с вывеской AMATO над большими воротами.",
    "ws-cap": "Фото: KFZ-Meisterbetrieb Amato",
    "q-eye": "Частые вопросы", "q-h": "Коротко о <em>главном</em>.",
    "q1": "Вы ремонтируете все марки?", "a1": "Да. Мы независимая мастерская, не привязанная к марке, и работаем по предписаниям каждого производителя.",
    "q2": "Не потеряю ли я гарантию на новую машину?", "a2": "Нет. Мы обслуживаем по предписаниям производителя и ставим оригинальные запчасти, чтобы полная гарантия сохранилась.",
    "q3": "Можно ли пройти у вас техосмотр (TÜV)?", "a3": "В нашей мастерской проверяет GTÜ. Позвоните, и мы назовём ближайшую дату основного техосмотра.",
    "q4": "Когда вы работаете?", "a4": "С понедельника по пятницу с 8 до 17, в субботу с 9 до 12. В воскресенье закрыто.",
    "q5": "Как записаться?", "a5": "Быстрее всего по телефону 02581 9283800. Можно также написать на Kfz-amato@t-online.de или заполнить форму ниже.",
    "k-eye": "Контакты", "k-h": "Позвоните или <em>приезжайте</em>.",
    "copy": "Скопировать номер", "copy2": "Скопировать адрес", "route": "Построить маршрут", "k-hours": "Часы работы",
    "d1": "Понедельник", "d2": "Вторник", "d3": "Среда", "d4": "Четверг", "d5": "Пятница", "d6": "Суббота", "d0": "Воскресенье", "closed": "закрыто",
    "r-h": "Заявка на запись", "r-p": "Коротко опишите, в чём дело. Быстрее всего с нами связаться по телефону.",
    "r-name": "Имя", "r-tel": "Телефон", "r-car": "Автомобиль (марка, модель)", "r-date": "Желаемая дата", "r-what": "Что нужно",
    "ch2": "ТО", "ch5": "Ремонт", "r-msg": "Сообщение", "r-msg-ph": "Что вы заметили?",
    "r-ok": "Я согласен, что мои данные будут использованы для обработки заявки.",
    "r-send": "Подготовить заявку",
    "r-done": "Заявка готова. Отправьте её на Kfz-amato@t-online.de или продиктуйте по телефону.",
    "r-copy": "Скопировать текст", "r-mail": "Открыть почту",
    "ft-imp": "Импрессум и защита данных: данные предоставит мастерская.",
    "ft-cr": "Фото: команда, здание и логотип: KFZ-Meisterbetrieb Amato. Остальные фото с Unsplash (Unsplash License):",
    "qb1": "Позвонить", "qb2": "Маршрут", "qb3": "Запись"
  };
  var ST = {
    de: { open: "Geöffnet bis ", closed: "Geschlossen", opens: "Öffnet ", today: "heute ", at: "um ", day: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"], err: "Bitte Name, Telefon und Einverständnis ausfüllen.", copied: "Kopiert", place: "z. B. VW Golf 7" },
    ru: { open: "Открыто до ", closed: "Закрыто", opens: "Откроется ", today: "сегодня ", at: "в ", day: ["вс", "пн", "вт", "ср", "чт", "пт", "сб"], err: "Заполните имя, телефон и согласие.", copied: "Скопировано", place: "например, VW Golf 7" }
  };
  var DE = {};
  $$("[data-i18n]").forEach(function (el) { DE[el.dataset.i18n] = el.textContent; });
  $$("[data-i18n-html]").forEach(function (el) { DE[el.dataset.i18nHtml] = el.innerHTML; });
  $$("[data-i18n-ph]").forEach(function (el) { DE[el.dataset.i18nPh] = el.placeholder; });
  var lang = "de";
  try { if (localStorage.getItem("amato-lang") === "ru") lang = "ru"; } catch (e) {}

  function setLang(l) {
    lang = l;
    var d = l === "ru" ? RU : DE;
    $$("[data-i18n]").forEach(function (el) { var v = d[el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$("[data-i18n-html]").forEach(function (el) { var v = d[el.dataset.i18nHtml]; if (v != null) el.innerHTML = v; });
    $$("[data-i18n-ph]").forEach(function (el) { var v = d[el.dataset.i18nPh]; if (v != null) el.placeholder = v; });
    var car = $("#r-car"); if (car) car.placeholder = ST[l].place;
    doc.lang = l;
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
    try { localStorage.setItem("amato-lang", l); } catch (e) {}
    status();
  }
  $$(".lang button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });

  /* ---------- Opening status (Europe/Berlin) ---------- */
  var HOURS = { 1: [8, 17], 2: [8, 17], 3: [8, 17], 4: [8, 17], 5: [8, 17], 6: [9, 12], 0: null };
  function berlinNow() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
      var wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday);
      return { d: wd, h: (+o.hour % 24) + (+o.minute) / 60 };
    } catch (e) { var n = new Date(); return { d: n.getDay(), h: n.getHours() + n.getMinutes() / 60 }; }
  }
  function status() {
    var s = ST[lang], n = berlinNow(), el = $("#status"), tx = $("#status-t");
    $$("#hours tr").forEach(function (tr) { tr.classList.toggle("today", +tr.dataset.d === n.d); });
    if (!el || !tx) return;
    var h = HOURS[n.d];
    if (h && n.h >= h[0] && n.h < h[1]) { el.classList.add("open"); tx.textContent = s.open + h[1] + ":00"; return; }
    el.classList.remove("open");
    if (h && n.h < h[0]) { tx.textContent = s.closed + " · " + s.opens + s.today + s.at + pad(h[0]) + ":00"; return; }
    for (var i = 1; i <= 7; i++) {
      var d = (n.d + i) % 7;
      if (HOURS[d]) { tx.textContent = s.closed + " · " + s.opens + s.day[d] + " " + pad(HOURS[d][0]) + ":00"; return; }
    }
  }
  function pad(x) { return (x < 10 ? "0" : "") + x; }

  /* ---------- Mobile menu ---------- */
  var burger = $("#burger"), mm = $("#mm");
  function menu(open) {
    mm.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("lock", open);
  }
  if (burger && mm) {
    burger.addEventListener("click", function () { menu(!mm.classList.contains("open")); });
    $$("a", mm).forEach(function (a) { a.addEventListener("click", function () { menu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu(false); });
  }

  /* ---------- Copy buttons ---------- */
  function copy(text, btn) {
    var done = function () { var o = btn.textContent; btn.textContent = ST[lang].copied; setTimeout(function () { btn.textContent = o; }, 1400); };
    try {
      navigator.clipboard.writeText(text).then(done, function () { select(btn); });
    } catch (e) { select(btn); }
  }
  function select(btn) {
    var t = btn.previousElementSibling; if (!t) return;
    var r = document.createRange(); r.selectNodeContents(t);
    var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
  }
  $$("[data-copy]").forEach(function (b) { b.addEventListener("click", function () { copy(b.dataset.copy, b); }); });

  /* ---------- Service rail: pinned on desktop, swipe on mobile ---------- */
  var rail = $("#rail"), svc = $("#leistungen"), pin = $("#svcpin"), sp = $("#sp"), sc = $("#sc");
  var cards = rail ? $$(".card", rail) : [];
  var pinned = false, dist = 0;
  function setupPin() {
    var want = !reduce && window.innerWidth >= 1040 && window.innerHeight >= 640;
    doc.classList.toggle("pin-on", want);
    pinned = want;
    if (!rail) return;
    rail.style.transform = "";
    cur = -1;
    if (want) {
      dist = Math.max(0, rail.scrollWidth - window.innerWidth);
      svc.style.setProperty("--pin-h", (pin.offsetHeight + dist) + "px");
    } else {
      svc.style.removeProperty("--pin-h");
    }
    onScroll();
  }
  function railProgress() {
    if (pinned) {
      var r = svc.getBoundingClientRect();
      var total = svc.offsetHeight - pin.offsetHeight;
      return total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
    }
    var max = rail.scrollWidth - rail.clientWidth;
    return max > 0 ? rail.scrollLeft / max : 0;
  }
  /* Eased rail: the visible position glides toward the scroll target
     (frame-rate independent exponential smoothing), so wheel steps and
     trackpad flicks turn into one soft, continuous horizontal motion. */
  var cur = -1, tgt = 0, raf = 0, last = 0, lastIdx = -1;
  function drawRail(p) {
    if (pinned) rail.style.transform = "translate3d(" + (-p * dist).toFixed(2) + "px,0,0)";
    if (sp) sp.style.transform = "scaleX(" + p.toFixed(4) + ")";
    if (sc) {
      var i = Math.min(cards.length, Math.round(p * (cards.length - 1)) + 1);
      if (i !== lastIdx) { lastIdx = i; sc.textContent = pad(i); }
    }
  }
  function tick(now) {
    var dt = last ? Math.min(64, now - last) : 16; last = now;
    cur += (tgt - cur) * (1 - Math.exp(-dt / 140));
    if (Math.abs(tgt - cur) * Math.max(dist, 1) < 0.25) { cur = tgt; raf = 0; last = 0; drawRail(cur); return; }
    drawRail(cur);
    raf = requestAnimationFrame(tick);
  }
  function paintRail() {
    if (!rail) return;
    tgt = railProgress();
    // Native swipe (mobile) and reduced motion: follow directly, no easing.
    if (!pinned || reduce || cur < 0) { cur = tgt; drawRail(cur); return; }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  if (rail) {
    rail.addEventListener("scroll", paintRail, { passive: true });
    var step = function (dir) { var w = cards[0] ? cards[0].getBoundingClientRect().width + 20 : 300; rail.scrollBy({ left: dir * w, behavior: reduce ? "auto" : "smooth" }); };
    $("#rl").addEventListener("click", function () { step(-1); });
    $("#rr").addEventListener("click", function () { step(1); });
  }

  /* ---------- Parallax + quick bar ---------- */
  var heroImg = $("#heroimg"), wsImg = $("#wsimg"), qb = $("#qb");
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY;
      if (!reduce) {
        if (heroImg && y < window.innerHeight * 1.2) heroImg.style.transform = "translate3d(0," + (y * 0.18) + "px,0)";
        if (wsImg) {
          var r = wsImg.parentNode.getBoundingClientRect();
          if (r.bottom > 0 && r.top < window.innerHeight) {
            var k = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
            wsImg.style.transform = "translate3d(0," + (-8 + k * -10) + "%,0)";
          }
        }
      }
      if (qb) qb.classList.toggle("on", y > 420);
      paintRail();
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  var rs; window.addEventListener("resize", function () { clearTimeout(rs); rs = setTimeout(setupPin, 150); });

  /* ---------- Reveal (only for content that starts below the fold) ---------- */
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove("wait"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".rv").forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add("wait"); io.observe(el); }
    });
  }

  /* ---------- Request form (prepares text; the page itself sends nothing) ---------- */
  var form = $("#rq");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("#r-name").value.trim(), tel = $("#r-tel").value.trim(), ok = $("#r-ok").checked, err = $("#r-err");
    if (!name || !tel || !ok) { err.textContent = ST[lang].err; err.hidden = false; (!name ? $("#r-name") : !tel ? $("#r-tel") : $("#r-ok")).focus(); return; }
    err.hidden = true;
    var what = $$("#chips input:checked").map(function (c) { return c.value; }).join(", ");
    var lines = [
      "Terminanfrage an KFZ-Meisterbetrieb Amato",
      "Name: " + name, "Telefon: " + tel,
      $("#r-car").value.trim() ? "Fahrzeug: " + $("#r-car").value.trim() : "",
      $("#r-date").value ? "Wunschtermin: " + $("#r-date").value : "",
      what ? "Anliegen: " + what : "",
      $("#r-msg").value.trim() ? "\n" + $("#r-msg").value.trim() : ""
    ].filter(Boolean).join("\n");
    $("#r-text").textContent = lines;
    $("#r-mail").href = "mailto:Kfz-amato@t-online.de?subject=" + encodeURIComponent("Terminanfrage " + name) + "&body=" + encodeURIComponent(lines);
    $("#r-out").hidden = false;
  });
  var rc = $("#r-copy");
  if (rc) rc.addEventListener("click", function () {
    var t = $("#r-text").textContent;
    var done = function () { var o = rc.textContent; rc.textContent = ST[lang].copied; setTimeout(function () { rc.textContent = o; }, 1400); };
    try { navigator.clipboard.writeText(t).then(done, function () { var r = document.createRange(); r.selectNodeContents($("#r-text")); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }); } catch (x) {}
  });

  /* ---------- Init ---------- */
  setLang(lang);
  setupPin();
  window.addEventListener("load", setupPin);
  setInterval(status, 60000);
})();
