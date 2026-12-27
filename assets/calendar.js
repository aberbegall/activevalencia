// Public availability calendar. Shows only counts: no names, no personal data.
// Source: a Google Sheet tab published as CSV (SHEET_CSV_URL). If that is empty or fails, data/sessions.json.
(function () {
  // Google Sheets > File > Share > Publish to web > choose ONLY the calendar tab > "Comma-separated values (.csv)".
  // Paste the link here. Columns (first row): date, time, experience, title, capacity, booked
  var SHEET_CSV_URL = "";

  var root = document.getElementById("calendar");
  if (!root) return;

  var EXPERIENCES = { padel: "Padel Social", tapas: "Tapas Tour", boat: "Boat trip", surf: "Surf" };
  var LAST_SPOTS = 2;
  var MAX_PILLS = 3;
  var state = { sessions: [], filter: "all", year: 0, month: 0, selected: "" };

  var els = {
    title: document.getElementById("cal-title"),
    grid: document.getElementById("cal-grid"),
    month: document.getElementById("cal-month"),
    detail: document.getElementById("cal-detail"),
    upcoming: document.getElementById("cal-upcoming"),
    sample: document.getElementById("cal-sample"),
    error: document.getElementById("cal-error")
  };

  function pad(n) { return String(n).padStart(2, "0"); }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parse(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2], 12); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function longDate(s) { return parse(s).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }); }
  function status(s) { return s.free === 0 ? "full" : s.free <= LAST_SPOTS ? "last" : "free"; }
  function statusText(s) {
    if (s.free === 0) return "Full";
    if (s.free === 1) return "1 spot left";
    return s.free + " of " + s.capacity + " spots free";
  }

  function normalise(raw) {
    var today = new Date(); today.setHours(12, 0, 0, 0);
    return (raw.sessions || []).map(function (s) {
      var date = s.date;
      if (!date && typeof s.inDays === "number") { var d = new Date(today); d.setDate(d.getDate() + s.inDays); date = iso(d); }
      var capacity = Number(s.capacity), booked = Number(s.booked) || 0;
      return { date: date, time: s.time || "", experience: s.experience, title: s.title || "", capacity: capacity, booked: booked, free: Math.max(0, capacity - booked) };
    }).filter(function (s) {
      return /^\d{4}-\d{2}-\d{2}$/.test(s.date || "") && s.date >= iso(today) && EXPERIENCES[s.experience] && s.capacity > 0;
    }).sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); });
  }

  // Minimal CSV parser (handles quotes, commas and line breaks inside quotes).
  function parseCSV(text) {
    var rows = [], row = [], field = "", q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
        else if (c === '"') q = false;
        else field += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(field); field = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(field); rows.push(row); row = []; field = "";
      } else field += c;
    }
    if (field || row.length) { row.push(field); rows.push(row); }
    return rows;
  }

  var ALIASES = { padel: "padel", "padel social": "padel", "pádel": "padel", tapas: "tapas", "tapas tour": "tapas",
    boat: "boat", "boat trip": "boat", barco: "boat", surf: "surf", "surf lesson": "surf" };

  // Accepts 2026-12-31, 31/12/2026 or 31-12-2026 (how Spanish-locale sheets show dates).
  function sheetDate(v) {
    v = (v || "").trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
    var m = v.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);
    return m ? m[3] + "-" + pad(+m[2]) + "-" + pad(+m[1]) : "";
  }

  function fromSheet(text) {
    var rows = parseCSV(text).filter(function (r) { return r.join("").trim(); });
    if (rows.length < 1) return { sessions: [] };
    var head = rows[0].map(function (h) { return h.trim().toLowerCase(); });
    function col(r, name) { var i = head.indexOf(name); return i < 0 ? "" : (r[i] || "").trim(); }
    return { sessions: rows.slice(1).map(function (r) {
      return { date: sheetDate(col(r, "date")), time: col(r, "time"), experience: ALIASES[col(r, "experience").toLowerCase()] || "",
        title: col(r, "title"), capacity: col(r, "capacity"), booked: col(r, "booked") };
    }) };
  }

  function load() {
    var json = function () {
      return fetch("data/sessions.json", { cache: "no-store" })
        .then(function (r) { if (!r.ok) throw new Error("status " + r.status); return r.json(); });
    };
    if (!SHEET_CSV_URL) return json();
    return fetch(SHEET_CSV_URL, { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("status " + r.status); return r.text(); })
      .then(fromSheet)
      .catch(json);
  }

  function visible() {
    return state.sessions.filter(function (s) { return state.filter === "all" || s.experience === state.filter; });
  }

  function requestLink(s) {
    var a = el("a", "btn btn-small", s.free === 0 ? "Ask about a place" : "Request this session");
    a.href = "contact.html?experience=" + encodeURIComponent(s.experience) + "&date=" + encodeURIComponent(s.date);
    return a;
  }

  function sessionCard(s, withDate) {
    var card = el("div", "session " + status(s));
    var head = el("div", "session-head");
    head.appendChild(el("span", "dot " + s.experience));
    head.appendChild(el("strong", "", (withDate ? longDate(s.date) + " · " : "") + (s.time || "")));
    card.appendChild(head);
    card.appendChild(el("p", "session-title", s.title + " (" + EXPERIENCES[s.experience] + ")"));
    var bar = el("div", "meter"); bar.setAttribute("aria-hidden", "true");
    var fill = el("span"); fill.style.width = Math.round(100 * s.booked / s.capacity) + "%"; bar.appendChild(fill);
    card.appendChild(bar);
    card.appendChild(el("p", "badge " + status(s), statusText(s)));
    card.appendChild(requestLink(s));
    return card;
  }

  function renderGrid() {
    var first = new Date(state.year, state.month, 1, 12);
    els.title.textContent = first.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
    els.grid.textContent = "";
    ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach(function (d) { els.grid.appendChild(el("div", "dow", d)); });
    var offset = (first.getDay() + 6) % 7;
    for (var i = 0; i < offset; i++) els.grid.appendChild(el("div", "cell empty"));
    var days = new Date(state.year, state.month + 1, 0).getDate();
    var todayIso = iso(new Date());
    var list = visible();
    for (var day = 1; day <= days; day++) {
      var date = state.year + "-" + pad(state.month + 1) + "-" + pad(day);
      var here = list.filter(function (s) { return s.date === date; });
      var cell = el("button", "cell" + (date < todayIso ? " past" : "") + (date === state.selected ? " selected" : "") + (date === todayIso ? " today" : ""));
      cell.type = "button";
      cell.dataset.date = date;
      cell.setAttribute("aria-pressed", String(date === state.selected));
      cell.setAttribute("aria-label", longDate(date) + ": " + (here.length ? here.map(spokenSession).join(", ") : "no sessions"));
      cell.appendChild(el("span", "num", String(day)));
      here.slice(0, MAX_PILLS).forEach(function (s) { cell.appendChild(pill(s)); });
      if (here.length > MAX_PILLS) cell.appendChild(el("span", "more-pills", "+" + (here.length - MAX_PILLS) + " more"));
      els.grid.appendChild(cell);
    }
  }

  function spokenSession(s) { return s.time + " " + s.title + ", " + EXPERIENCES[s.experience] + ", " + statusText(s); }

  function pill(s) {
    var p = el("span", "pill " + status(s) + " " + s.experience);
    p.title = spokenSession(s);
    p.appendChild(el("span", "lbl", EXPERIENCES[s.experience]));
    p.appendChild(el("span", "cnt", s.free === 0 ? "Full" : s.free === 1 ? "1 left" : s.free + " free"));
    return p;
  }

  function renderMonthAgenda() {
    els.month.textContent = "";
    var prefix = state.year + "-" + pad(state.month + 1) + "-";
    var inMonth = visible().filter(function (s) { return s.date.indexOf(prefix) === 0; });
    if (!inMonth.length) { els.month.appendChild(el("p", "", "No sessions this month for this filter.")); return; }
    var currentDate = "", group = null;
    inMonth.forEach(function (s) {
      if (s.date !== currentDate) {
        currentDate = s.date;
        els.month.appendChild(el("h3", "agenda-day", longDate(s.date)));
        group = el("div", "sessions");
        els.month.appendChild(group);
      }
      group.appendChild(sessionCard(s, false));
    });
  }

  function renderDetail() {
    els.detail.textContent = "";
    els.detail.appendChild(el("h3", "", longDate(state.selected)));
    var here = visible().filter(function (s) { return s.date === state.selected; });
    if (!here.length) {
      els.detail.appendChild(el("p", "", "No sessions listed for this day. Tell us what you would like and we will see what we can arrange."));
      var a = el("a", "btn btn-small", "Plan my visit"); a.href = "contact.html?date=" + encodeURIComponent(state.selected);
      els.detail.appendChild(a);
      return;
    }
    var wrap = el("div", "sessions");
    here.forEach(function (s) { wrap.appendChild(sessionCard(s, false)); });
    els.detail.appendChild(wrap);
  }

  function renderUpcoming() {
    els.upcoming.textContent = "";
    var today = iso(new Date());
    var next = visible().filter(function (s) { return s.date >= today; }).slice(0, 6);
    if (!next.length) { els.upcoming.appendChild(el("p", "", "No upcoming sessions match this filter.")); return; }
    next.forEach(function (s) { els.upcoming.appendChild(sessionCard(s, true)); });
  }

  function render() { renderGrid(); renderMonthAgenda(); renderDetail(); renderUpcoming(); }

  function select(date) {
    state.selected = date;
    var d = parse(date); state.year = d.getFullYear(); state.month = d.getMonth();
    render();
  }

  root.addEventListener("click", function (event) {
    var cell = event.target.closest(".cell[data-date]");
    if (cell) { state.selected = cell.dataset.date; render(); return; }
    var chip = event.target.closest("[data-filter]");
    if (chip) {
      state.filter = chip.dataset.filter;
      root.querySelectorAll("[data-filter]").forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
      render();
      return;
    }
    var nav = event.target.closest("[data-nav]");
    if (nav) {
      var m = state.month + Number(nav.dataset.nav);
      state.year += Math.floor(m / 12); state.month = ((m % 12) + 12) % 12;
      renderGrid();
      renderMonthAgenda();
    }
  });

  load()
    .then(function (raw) {
      state.sessions = normalise(raw);
      els.sample.hidden = !raw.sample;
      var today = iso(new Date());
      var upcoming = state.sessions.filter(function (s) { return s.date >= today; })[0];
      select(upcoming ? upcoming.date : today);
    })
    .catch(function () {
      els.error.hidden = false;
      els.grid.parentElement.hidden = true;
    });
})();
