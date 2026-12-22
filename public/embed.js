/* Birthly × Little Bellies class schedule embed — v1.6 (Little Bellies 2026 design + discounted price) */
(function () {
  "use strict";

  // Second time zone shown next to the main (Eastern) time
  var PACIFIC_TZ = "America/Los_Angeles";

  var FONT_URL = "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap";

  var COPY = {
    English: {
      locale: "en-US",
      english: "English",
      spanish: "Español",
      allShort: "All",
      book: "Book this class",
      pickDate: "Select a highlighted date to see class times",
      noDates: "No dates scheduled right now.",
      loading: "Loading classes…",
      failed: "Class times are unavailable right now.",
      askAbout: "Ask about this class",
      free: "Free",
      wasLabel: "Regular price:",
      nowLabel: "Now:",
      and: "&",
      weekdays: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
    },
    Spanish: {
      locale: "es-US",
      english: "English",
      spanish: "Español",
      allShort: "Todas",
      book: "Reservar esta clase",
      pickDate: "Selecciona una fecha marcada para ver el horario",
      noDates: "No hay fechas programadas.",
      loading: "Cargando clases…",
      failed: "Los horarios no están disponibles en este momento.",
      askAbout: "Consultar sobre esta clase",
      free: "Gratis",
      wasLabel: "Precio regular:",
      nowLabel: "Ahora:",
      and: "y",
      weekdays: ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"]
    }
  };

  var CSS = [
    /* Little Bellies palette:
       ink #5E3F3F · muted #866F6F (ink at ~75%, AA on white) · rose #B8878A
       deep #A2566F · accent #EDE9E3 · button gradient #C9899A → #A2566F */
    ".bec{--ink:#5E3F3F;--muted:#866F6F;--rose:#B8878A;--deep:#A2566F;--accent:#EDE9E3;",
    "--grad:linear-gradient(135deg,#C9899A 0%,#A2566F 100%);",
    "font-family:'Montserrat',sans-serif;font-weight:400;",
    "color:var(--ink);background:#FFFFFF;max-width:940px;margin:0 auto;line-height:1.5;box-sizing:border-box}",
    ".bec *,.bec *::before,.bec *::after{box-sizing:inherit}",

    /* Brand Header */
    ".bec__brand{display:flex;align-items:center;justify-content:center;gap:18px;flex-wrap:wrap;",
    "padding-bottom:18px;border-bottom:1px solid var(--accent);margin-bottom:18px}",
    ".bec__brand img{height:44px;width:auto;display:block}",
    ".bec__x{color:var(--rose);font-size:16px}",

    /* Sticky Two-Tier Navigation */
    ".bec__nav{position:sticky;top:0;z-index:10;background:rgba(255,255,255,0.97);",
    "backdrop-filter:blur(4px);padding:10px 0 20px;margin-bottom:20px}",
    ".bec__filters{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px;padding:0 0 16px;list-style:none;",
    "border-bottom:1px dashed var(--accent)}",
    ".bec__filter{appearance:none;background:#fff;border:1px solid var(--rose);color:var(--ink);",
    "border-radius:999px;padding:8px 20px;font:inherit;font-size:14px;font-weight:500;cursor:pointer;line-height:1.2;transition:all .15s ease}",
    ".bec__filter:hover{border-color:var(--deep);color:var(--deep)}",
    ".bec__filter[aria-pressed=true]{background:var(--grad);border-color:var(--deep);color:#fff}",
    ".bec__filter:focus-visible{outline:2px solid var(--deep);outline-offset:2px}",
    ".bec__count{opacity:.8;margin-left:5px;font-size:12px}",

    /* Class Quick-Jump Pills */
    ".bec__classnav{display:flex;gap:8px;flex-wrap:wrap;margin:0;padding:0}",
    ".bec__cpill{appearance:none;background:var(--accent);border:1px solid var(--accent);color:var(--ink);",
    "border-radius:999px;padding:8px 16px;font:inherit;font-size:13.5px;cursor:pointer;line-height:1.25;transition:all .15s ease}",
    ".bec__cpill:hover{background:#fff;border-color:var(--rose);color:var(--deep)}",
    ".bec__cpill[aria-pressed=true]{background:#fff;border-color:var(--deep);color:var(--deep);font-weight:600}",
    ".bec__cpill:focus-visible{outline:2px solid var(--deep);outline-offset:2px}",

    /* Course Card */
    ".bec__card{border:1px solid var(--accent);border-radius:16px;overflow:hidden;margin-bottom:20px;background:#fff}",

    /* Body: class details (left) + calendar (right) */
    ".bec__body{display:grid;grid-template-columns:1fr 270px;background:#fff}",

    ".bec__head{display:flex;gap:18px;padding:20px 22px;align-items:flex-start}",
    ".bec__thumb{width:128px;height:94px;flex:none;border-radius:10px;object-fit:cover;background:var(--accent)}",
    ".bec__headbody{flex:1;min-width:0}",
    ".bec__title{font-size:19px;line-height:1.3;margin:0;color:var(--ink);font-weight:600}",
    ".bec__tags{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 0}",
    ".bec__tag{font-size:11.5px;padding:3px 10px;border-radius:999px;background:var(--accent);color:var(--ink);font-weight:500}",
    ".bec__tag--lang{background:#fff;border:1px solid var(--rose);color:var(--deep);padding:2px 9px}",
    ".bec__desc{margin:10px 0 0;font-size:13.5px;color:var(--ink);line-height:1.6}",
    ".bec__cat{margin:6px 0 0;font-size:12px;color:var(--muted)}",

    /* Mini Calendar (right column) */
    ".bec__calwrap{padding:16px 18px;border-left:1px solid var(--accent);background:#fff;display:flex;flex-direction:column;justify-content:center}",
    ".bec__calhead{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}",
    ".bec__calmonth{font-size:14.5px;font-weight:600;color:var(--ink);letter-spacing:.01em}",
    ".bec__calnav{display:flex;gap:5px}",
    ".bec__calbtn{appearance:none;background:#fff;border:1px solid var(--accent);color:var(--ink);",
    "width:26px;height:26px;border-radius:50%;font:inherit;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center}",
    ".bec__calbtn:hover:not(:disabled){border-color:var(--rose);color:var(--deep)}",
    ".bec__calbtn:disabled{opacity:.35;cursor:default}",
    ".bec__calgrid{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}",
    ".bec__caldow{font-size:11.5px;color:var(--muted);padding-bottom:4px}",
    ".bec__calday{aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;font-size:12.5px;",
    "border-radius:50%;border:1px solid transparent;background:transparent;color:var(--muted);padding:0;font-family:inherit}",
    ".bec__calday--empty{visibility:hidden}",
    ".bec__calday--has{color:var(--ink);font-weight:700;background:var(--accent);cursor:pointer}",
    ".bec__calday--has:hover{background:#fff;border-color:var(--rose)}",
    ".bec__calday--has:focus-visible{outline:2px solid var(--deep);outline-offset:1px}",
    ".bec__calday--active,.bec__calday--active:hover{background:var(--grad);color:#fff;border-color:transparent}",

    /* Card Footer (full width): time details left, price + button right */
    ".bec__foot{padding:14px 22px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;background:#fff;border-top:1px solid var(--accent)}",
    ".bec__info{flex:1;min-width:0;font-size:14px;color:var(--ink);line-height:1.45}",
    ".bec__info--hint{color:var(--muted);font-size:13px}",
    ".bec__infometa{color:var(--muted);font-size:13px}",
    ".bec__actions{display:flex;align-items:center;gap:16px;flex:none}",
    ".bec__price{display:flex;align-items:baseline;gap:8px;white-space:nowrap}",
    ".bec__was{color:var(--muted);font-size:14px;text-decoration:line-through;text-decoration-color:var(--rose);text-decoration-thickness:1.5px}",
    ".bec__now{color:var(--ink);font-size:20px;font-weight:700;line-height:1}",
    ".bec__cta{display:inline-block;background:var(--grad);color:#fff;text-decoration:none;border:0;",
    "border-radius:999px;padding:13px 28px;font-size:14px;font-weight:600;letter-spacing:.02em;line-height:1;",
    "box-shadow:0 2px 8px rgba(162,86,111,.25);transition:background .15s ease,box-shadow .15s ease;flex:none}",
    ".bec__cta:hover{background:#A2566F;color:#fff;box-shadow:0 3px 12px rgba(162,86,111,.35)}",
    ".bec__cta:focus-visible{outline:2px solid var(--ink);outline-offset:2px}",
    ".bec__cta--quiet{background:#fff;color:var(--deep);border:1px solid var(--deep);box-shadow:none}",
    ".bec__cta--quiet:hover{background:var(--accent);color:var(--deep);box-shadow:none}",
    ".bec__status{padding:28px 0;color:var(--muted);font-size:14px}",
    ".bec__sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",

    /* Mobile Responsive */
    "@media (max-width:720px){",
    ".bec__body{grid-template-columns:1fr}",
    ".bec__calwrap{border-left:0;border-top:1px solid var(--accent)}",
    ".bec__calhead,.bec__calgrid{width:100%;max-width:260px;margin-left:auto;margin-right:auto}",
    ".bec__classnav{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:8px}",
    ".bec__cpill{white-space:nowrap;flex:none}}",
    "@media (max-width:560px){",
    ".bec__head{flex-direction:column;gap:12px;padding:16px}",
    ".bec__thumb{width:100%;height:140px}",
    ".bec__foot{flex-direction:column;align-items:stretch;padding:14px 16px}",
    ".bec__info{text-align:center}",
    ".bec__actions{justify-content:space-between}",
    ".bec__actions .bec__cta{flex:1 1 auto;text-align:center}}"
  ].join("");

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function getDateKey(iso, tz) {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: tz,
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(new Date(iso));
  }

  function fmtDay(iso, tz, locale) {
    return new Intl.DateTimeFormat(locale, {
      weekday: "short", month: "short", day: "numeric", timeZone: tz
    }).format(new Date(iso));
  }

  // Time in the card's language, with an English zone label (EST/EDT, PST/PDT)
  function fmtTime(iso, tz, locale) {
    var d = new Date(iso);
    var time = new Intl.DateTimeFormat(locale, {
      hour: "numeric", minute: "2-digit", timeZone: tz
    }).format(d);

    var zone = "";
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZoneName: "short", timeZone: tz
    }).formatToParts(d);
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].type === "timeZoneName") { zone = parts[i].value; break; }
    }
    return zone ? time + " " + zone : time;
  }

  function fmtMonthYear(year, monthIdx, locale) {
    var d = new Date(Date.UTC(year, monthIdx, 15, 12, 0, 0));
    var str = new Intl.DateTimeFormat(locale, {
      month: "long", year: "numeric", timeZone: "UTC"
    }).format(d);
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  // Price text: numbers are formatted as currency in the card's language
  // ($49 / $49.50); text values like "$49" are shown exactly as entered.
  function fmtPrice(price, currency, copy) {
    if (Array.isArray(price)) price = price[0]; // Airtable lookup fields come as arrays
    if (price == null || price === "" || typeof price === "object") return "";
    var n = typeof price === "number" ? price : Number(String(price).trim());
    if (isNaN(n)) return String(price).trim();
    if (n === 0) return copy.free;
    var whole = n % 1 === 0;
    return new Intl.NumberFormat(copy.locale, {
      style: "currency",
      currency: currency || "USD",
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: whole ? 0 : 2
    }).format(n);
  }

  // Numeric value of a price for comparison (null when not a plain number)
  function toNum(v) {
    if (Array.isArray(v)) v = v[0];
    if (typeof v === "number") return isFinite(v) ? v : null;
    if (typeof v === "string" && v.trim() !== "") {
      var n = Number(v.replace(/[$,\s]/g, ""));
      return isNaN(n) ? null : n;
    }
    return null;
  }

  // Footer price: ~~regular~~ discounted when a lower discounted price exists,
  // otherwise just the regular price. Returns null when there is no price at all.
  function renderPrice(course, copy) {
    var full = fmtPrice(course.price, course.currency, copy);
    var sale = fmtPrice(course.discountedPrice, course.currency, copy);
    if (!full && !sale) return null;

    var fullN = toNum(course.price);
    var saleN = toNum(course.discountedPrice);
    var wrap = el("div", "bec__price");

    if (full && sale && fullN != null && saleN != null && saleN < fullN) {
      wrap.appendChild(el("span", "bec__sr", copy.wasLabel + " "));
      wrap.appendChild(el("s", "bec__was", full));
      wrap.appendChild(el("span", "bec__sr", " " + copy.nowLabel + " "));
      wrap.appendChild(el("span", "bec__now", sale));
    } else {
      wrap.appendChild(el("span", "bec__now", full || sale));
    }
    return wrap;
  }

  function renderCard(course, tz, opts) {
    var copy = COPY[course.language] || COPY.English;
    var card = el("article", "bec__card");
    card.id = "bec-course-" + course.code.replace(/[^a-zA-Z0-9]/g, "-");

    var body = el("div", "bec__body");

    /* Left: class details */
    var head = el("div", "bec__head");
    if (course.image) {
      var img = el("img", "bec__thumb");
      img.src = course.image;
      img.alt = "";
      img.loading = "lazy";
      head.appendChild(img);
    }

    var meta = el("div", "bec__headbody");
    meta.appendChild(el("h3", "bec__title", course.name));

    var tags = el("div", "bec__tags");
    tags.appendChild(el("span", "bec__tag bec__tag--lang",
      course.language === "Spanish" ? copy.spanish : copy.english));
    [course.sessions, course.duration, course.topics].forEach(function (t) {
      if (t) tags.appendChild(el("span", "bec__tag", t));
    });
    meta.appendChild(tags);

    if (course.description) meta.appendChild(el("p", "bec__desc", course.description));
    if (course.category) meta.appendChild(el("p", "bec__cat", course.category));
    head.appendChild(meta);
    body.appendChild(head);

    /* Offerings grouped by day */
    var dayMap = {};
    var allKeys = [];
    course.offerings.forEach(function (o) {
      o.sessions.forEach(function (sIso) {
        var k = getDateKey(sIso, tz);
        if (!dayMap[k]) {
          dayMap[k] = [];
          allKeys.push(k);
        }
        if (dayMap[k].indexOf(o) === -1) dayMap[k].push(o);
      });
    });
    allKeys.sort();

    var startYear, startMonth;
    if (allKeys.length) {
      var parts = allKeys[0].split("-").map(Number);
      startYear = parts[0];
      startMonth = parts[1] - 1;
    } else {
      var now = new Date();
      startYear = now.getFullYear();
      startMonth = now.getMonth();
    }

    var minYM = startYear * 12 + startMonth;
    var maxYM = minYM;
    if (allKeys.length) {
      var lastParts = allKeys[allKeys.length - 1].split("-").map(Number);
      maxYM = lastParts[0] * 12 + (lastParts[1] - 1);
    }

    var viewYear = startYear;
    var viewMonth = startMonth;
    var selectedDayKey = null;

    /* Right: calendar */
    var calWrap = el("div", "bec__calwrap");
    var calHead = el("div", "bec__calhead");
    var calMonthLabel = el("span", "bec__calmonth");
    var calNav = el("div", "bec__calnav");
    var prevBtn = el("button", "bec__calbtn", "‹");
    prevBtn.type = "button";
    prevBtn.setAttribute("aria-label", "Previous month");
    var nextBtn = el("button", "bec__calbtn", "›");
    nextBtn.type = "button";
    nextBtn.setAttribute("aria-label", "Next month");
    calNav.appendChild(prevBtn);
    calNav.appendChild(nextBtn);
    calHead.appendChild(calMonthLabel);
    calHead.appendChild(calNav);
    calWrap.appendChild(calHead);

    var calGrid = el("div", "bec__calgrid");
    calWrap.appendChild(calGrid);
    body.appendChild(calWrap);
    card.appendChild(body);

    /* Footer: selected date's times (left) + price and booking button (right) */
    var foot = el("div", "bec__foot");
    var info = el("div", "bec__info");
    info.setAttribute("aria-live", "polite");
    foot.appendChild(info);

    var actions = el("div", "bec__actions");
    var priceEl = renderPrice(course, copy);
    if (priceEl) actions.appendChild(priceEl);

    var link = course.bookingLink || opts.fallbackHref;
    var isFallback = !course.bookingLink;
    if (link) {
      var a = el("a", "bec__cta" + (isFallback ? " bec__cta--quiet" : ""),
        isFallback ? copy.askAbout : copy.book);
      a.href = link;
      if (!isFallback) { a.target = "_blank"; a.rel = "noopener"; }
      a.appendChild(el("span", "bec__sr", " — " + course.name));
      actions.appendChild(a);
    }
    if (actions.childNodes.length) foot.appendChild(actions);
    card.appendChild(foot);

    function drawInfo() {
      info.innerHTML = "";
      if (!selectedDayKey || !dayMap[selectedDayKey]) {
        info.className = "bec__info bec__info--hint";
        info.textContent = allKeys.length ? copy.pickDate : copy.noDates;
        return;
      }
      info.className = "bec__info";
      dayMap[selectedDayKey].forEach(function (o) {
        var row = el("div");
        var days = o.sessions.map(function (s) { return fmtDay(s, tz, copy.locale); });
        row.appendChild(document.createTextNode(days.join(" " + copy.and + " ")));
        var first = o.sessions[0];
        row.appendChild(el("span", "bec__infometa",
          " · " + fmtTime(first, tz, copy.locale) + " / " + fmtTime(first, PACIFIC_TZ, copy.locale)));
        info.appendChild(row);
      });
    }

    function drawCalendar() {
      calMonthLabel.textContent = fmtMonthYear(viewYear, viewMonth, copy.locale);
      var curYM = viewYear * 12 + viewMonth;
      prevBtn.disabled = curYM <= minYM;
      nextBtn.disabled = curYM >= maxYM;

      calGrid.innerHTML = "";
      copy.weekdays.forEach(function (wd) {
        calGrid.appendChild(el("div", "bec__caldow", wd));
      });

      var firstDow = new Date(Date.UTC(viewYear, viewMonth, 1)).getUTCDay();
      var daysInMonth = new Date(Date.UTC(viewYear, viewMonth + 1, 0)).getUTCDate();

      for (var blank = 0; blank < firstDow; blank++) {
        calGrid.appendChild(el("span", "bec__calday bec__calday--empty", ""));
      }

      for (var d = 1; d <= daysInMonth; d++) {
        var mm = String(viewMonth + 1);
        if (mm.length < 2) mm = "0" + mm;
        var dd = String(d);
        if (dd.length < 2) dd = "0" + dd;
        var key = viewYear + "-" + mm + "-" + dd;

        if (dayMap[key]) {
          var dayBtn = el("button", "bec__calday bec__calday--has", String(d));
          dayBtn.type = "button";
          if (selectedDayKey === key) dayBtn.classList.add("bec__calday--active");
          dayBtn.setAttribute("aria-pressed", String(selectedDayKey === key));
          (function (k) {
            dayBtn.addEventListener("click", function () {
              selectedDayKey = (selectedDayKey === k) ? null : k;
              drawCalendar();
              drawInfo();
            });
          })(key);
          calGrid.appendChild(dayBtn);
        } else {
          calGrid.appendChild(el("span", "bec__calday", String(d)));
        }
      }
    }

    prevBtn.addEventListener("click", function () {
      viewMonth--;
      if (viewMonth < 0) { viewMonth = 11; viewYear--; }
      drawCalendar();
    });

    nextBtn.addEventListener("click", function () {
      viewMonth++;
      if (viewMonth > 11) { viewMonth = 0; viewYear++; }
      drawCalendar();
    });

    drawCalendar();
    drawInfo();
    return card;
  }

  function mount(root) {
    var src = root.getAttribute("data-src") || "classes.json";
    var opts = {
      fallbackHref: root.getAttribute("data-contact") || "",
      logoHost: root.getAttribute("data-logo-host") || "",
      logoBirthly: root.getAttribute("data-logo-birthly") || "",
      defaultLang: root.getAttribute("data-language") || "English"
    };

    root.className = (root.className ? root.className + " " : "") + "bec";

    if (!document.getElementById("bec-font")) {
      var font = el("link");
      font.id = "bec-font";
      font.rel = "stylesheet";
      font.href = FONT_URL;
      document.head.appendChild(font);
    }
    if (!document.getElementById("bec-styles")) {
      var style = el("style");
      style.id = "bec-styles";
      style.textContent = CSS;
      document.head.appendChild(style);
    }

    root.appendChild(el("p", "bec__status", COPY.English.loading));

    fetch(src, { cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (data) {
        root.innerHTML = "";

        if (opts.logoHost || opts.logoBirthly) {
          var brand = el("div", "bec__brand");
          if (opts.logoHost) {
            var l1 = el("img"); l1.src = opts.logoHost; l1.alt = "Little Bellies Spa";
            brand.appendChild(l1);
          }
          if (opts.logoHost && opts.logoBirthly) brand.appendChild(el("span", "bec__x", "×"));
          if (opts.logoBirthly) {
            var l2 = el("img"); l2.src = opts.logoBirthly; l2.alt = "Birthly";
            brand.appendChild(l2);
          }
          root.appendChild(brand);
        }

        var tz = data.timezone || "America/New_York";
        var courses = data.courses || [];
        var counts = {
          English: courses.filter(function (c) { return c.language === "English"; }).length,
          Spanish: courses.filter(function (c) { return c.language === "Spanish"; }).length
        };

        var nav = el("div", "bec__nav");
        var bar = el("div", "bec__filters");
        bar.setAttribute("role", "group");
        bar.setAttribute("aria-label", "Filter classes by language");

        var classNav = el("div", "bec__classnav");
        classNav.setAttribute("role", "group");
        classNav.setAttribute("aria-label", "Select a class");

        nav.appendChild(bar);
        nav.appendChild(classNav);

        var results = el("div");
        var live = el("p", "bec__sr");
        live.setAttribute("role", "status");
        live.setAttribute("aria-live", "polite");

        var currentLang = opts.defaultLang;
        var currentCourse = "all";

        function drawClassPills(langCourses) {
          classNav.innerHTML = "";
          var activeCopy = COPY[currentLang] || COPY.English;

          var allBtn = el("button", "bec__cpill", activeCopy.allShort + " (" + langCourses.length + ")");
          allBtn.type = "button";
          allBtn.setAttribute("aria-pressed", String(currentCourse === "all"));
          allBtn.addEventListener("click", function () {
            currentCourse = "all";
            draw();
          });
          classNav.appendChild(allBtn);

          langCourses.forEach(function (c) {
            var pill = el("button", "bec__cpill", c.name);
            pill.type = "button";
            pill.setAttribute("aria-pressed", String(currentCourse === c.code));
            pill.addEventListener("click", function () {
              currentCourse = (currentCourse === c.code) ? "all" : c.code;
              draw();
            });
            classNav.appendChild(pill);
          });
        }

        function draw() {
          results.innerHTML = "";
          var langFiltered = courses.filter(function (c) {
            return currentLang === "all" || c.language === currentLang;
          });

          if (currentCourse !== "all" && !langFiltered.some(function (c) { return c.code === currentCourse; })) {
            currentCourse = "all";
          }

          drawClassPills(langFiltered);

          var list = langFiltered.filter(function (c) {
            return currentCourse === "all" || c.code === currentCourse;
          });

          if (!list.length) {
            results.appendChild(el("p", "bec__status", COPY.English.noDates));
          } else {
            list.forEach(function (c) { results.appendChild(renderCard(c, tz, opts)); });
          }

          live.textContent = list.length + " classes shown";
          Array.prototype.forEach.call(bar.children, function (b) {
            b.setAttribute("aria-pressed", String(b.dataset.lang === currentLang));
          });
        }

        [["English", COPY.English.english], ["Spanish", COPY.English.spanish]]
          .forEach(function (pair) {
            var key = pair[0];
            var b = el("button", "bec__filter");
            b.type = "button";
            b.dataset.lang = key;
            b.appendChild(document.createTextNode(pair[1]));
            b.appendChild(el("span", "bec__count", String(counts[key])));
            b.addEventListener("click", function () {
              currentLang = key;
              currentCourse = "all";
              draw();
            });
            bar.appendChild(b);
          });

        root.appendChild(nav);
        root.appendChild(live);
        root.appendChild(results);
        draw();
      })
      .catch(function (err) {
        root.innerHTML = "";
        root.appendChild(el("p", "bec__status", COPY.English.failed));
        if (window.console) console.error("[birthly-embed]", err);
      });
  }

  function init() {
    var nodes = document.querySelectorAll("[data-birthly-classes]");
    Array.prototype.forEach.call(nodes, mount);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else init();
})();
