/* ============================================================
   dashboard.js — hydrates the student dashboard from data.js.
   Today panel, sessions list, schedule grid, news, tab switching.
   ============================================================ */

(function () {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------- Date helpers ----------------
  function pad(n) { return String(n).padStart(2, '0'); }
  function fmtDateLong(d) {
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  }
  function fmtDateShort(d) {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
  function ymd(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function parseYMD(s) {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  // Class window — 5:00 AM to 7:30 AM EAT.
  // For the prototype, treat the *local* clock as if it were EAT.
  function classWindow(forDate) {
    const start = new Date(forDate); start.setHours(5, 0, 0, 0);
    const end   = new Date(forDate); end.setHours(7, 30, 0, 0);
    return { start, end };
  }

  function classStatus(now, session) {
    if (!session) return { state: 'none' };
    const day = parseYMD(session.date);
    const { start, end } = classWindow(day);
    if (now < start) {
      const ms = start - now;
      const min = Math.floor(ms / 60000);
      if (min <= 30) return { state: 'soon', minutes: min };
      return { state: 'upcoming', minutes: min };
    }
    if (now <= end)   return { state: 'live', endsInMin: Math.ceil((end - now) / 60000) };
    return { state: 'ended', minutesAgo: Math.floor((now - end) / 60000) };
  }

  // ---------------- Find today's session ----------------
  // window.DASH_SELECTED_IDX, when set, overrides the auto-pick so prev/next
  // adjacent cards can navigate the Today panel without leaving the tab.
  function pickToday(now) {
    if (Number.isInteger(window.DASH_SELECTED_IDX)) {
      const i = window.DASH_SELECTED_IDX;
      if (i >= 0 && i < window.SESSIONS.length) {
        return { session: window.SESSIONS[i], idx: i, exact: ymd(now) === window.SESSIONS[i].date };
      }
    }
    const today = ymd(now);
    const exact = window.SESSIONS.find(s => s.date === today);
    if (exact) return { session: exact, idx: window.SESSIONS.indexOf(exact), exact: true };
    // not in window — pick the next upcoming
    const upcoming = window.SESSIONS.find(s => s.date >= today);
    if (upcoming) return { session: upcoming, idx: window.SESSIONS.indexOf(upcoming), exact: false };
    // course done — show last
    return { session: window.SESSIONS[window.SESSIONS.length - 1], idx: window.SESSIONS.length - 1, exact: false };
  }

  // ---------------- TODAY panel ----------------
  function renderToday() {
    const root = document.querySelector('[data-panel="today"]');
    if (!root) return;
    const now = window.getNow();
    const pick = pickToday(now);
    const s = pick.session;
    const meta = window.SUBJECT_META[s.subject];

    const card = root.querySelector('.today-card');
    // reset subject classes
    card.classList.remove('subject-cvs', 'subject-resp', 'subject-path', 'subject-epi');
    card.classList.add('subject-' + s.subject);

    root.querySelector('[data-today-day]').textContent  = 'Day ' + s.day;
    root.querySelector('[data-today-date]').textContent = fmtDateLong(parseYMD(s.date));
    root.querySelector('[data-today-title]').textContent = s.title;
    root.querySelector('[data-today-sub]').textContent   = s.sub;

    // Heading prefix says "Today's session" if it's the actual day, else "Up next"
    const headPrefix = root.querySelector('[data-today-prefix]');
    if (headPrefix) headPrefix.textContent = pick.exact ? "Today's session" : "Up next";

    // Status pill + countdown line
    const status = classStatus(now, s);
    const pill = root.querySelector('[data-live-pill]');
    pill.classList.remove('is-live', 'is-soon');
    let pillText = '';
    let countdownLine = '';
    if (status.state === 'live') {
      pill.classList.add('is-live');
      pillText = 'Class is live now';
      countdownLine = 'Class ends in ' + status.endsInMin + ' min · 5:00 – 7:30 AM EAT';
    } else if (status.state === 'soon') {
      pill.classList.add('is-soon');
      pillText = 'Starting soon';
      countdownLine = 'Class starts in ' + status.minutes + ' min';
    } else if (status.state === 'upcoming') {
      pillText = 'Not yet live';
      const h = Math.floor(status.minutes / 60);
      const m = status.minutes % 60;
      countdownLine = 'Class starts in ' + (h ? h + ' hr ' : '') + m + ' min';
    } else if (status.state === 'ended') {
      pillText = 'Class ended';
      const min = status.minutesAgo;
      const ago = min < 60 ? min + ' min' : Math.floor(min / 60) + ' hr ' + (min % 60) + ' min';
      countdownLine = 'Class ended ' + ago + ' ago. Recording uploading shortly.';
    } else {
      pillText = 'Scheduled';
      countdownLine = 'Class window: 5:00 – 7:30 AM EAT';
    }
    pill.querySelector('.lab').textContent = pillText;
    root.querySelector('[data-countdown-line]').textContent = countdownLine;

    // Live-pulse on primary join tile (the shared Zoom tile was removed, so
    // guard against it being absent).
    const joinTile = root.querySelector('.action-tile.primary');
    if (joinTile) joinTile.classList.toggle('live', status.state === 'live');

    // Dynamic resource tiles (one per item in session.resources)
    renderResourceTiles(root, s);

    // Course outline / FA read-ahead (one block per session that has one)
    renderOutline(root, s);

    // Adjacent cards — clickable to navigate the Today panel without leaving the tab
    const prev = window.SESSIONS[pick.idx - 1];
    const next = window.SESSIONS[pick.idx + 1];
    const prevEl = root.querySelector('[data-prev-card]');
    const nextEl = root.querySelector('[data-next-card]');
    // helper: label is "Previous · Day N" / "Next · Day N" except when the
    // user is on the auto-pick (then yesterday/tomorrow read naturally).
    function adjLabel(side, day) {
      if (pick.exact && side === 'prev') return 'Yesterday · Day ' + day;
      if (pick.exact && side === 'next') return 'Tomorrow · Day '  + day;
      return (side === 'prev' ? 'Previous · Day ' : 'Next · Day ') + day;
    }
    if (prev) {
      prevEl.style.display = '';
      prevEl.className = 'adj-card subject-' + prev.subject;
      prevEl.dataset.dir = 'prev';
      prevEl.dataset.sessionIdx = String(pick.idx - 1);
      prevEl.setAttribute('role', 'button');
      prevEl.setAttribute('href', '#today');
      prevEl.querySelector('[data-prev-title]').textContent = prev.title;
      prevEl.querySelector('[data-prev-label]').textContent = adjLabel('prev', prev.day);
    } else { prevEl.style.display = 'none'; }
    if (next) {
      nextEl.style.display = '';
      nextEl.className = 'adj-card subject-' + next.subject;
      nextEl.dataset.dir = 'next';
      nextEl.dataset.sessionIdx = String(pick.idx + 1);
      nextEl.setAttribute('role', 'button');
      nextEl.setAttribute('href', '#today');
      nextEl.querySelector('[data-next-title]').textContent = next.title;
      nextEl.querySelector('[data-next-label]').textContent = adjLabel('next', next.day);
    } else { nextEl.style.display = 'none'; }

    // Add a small "Back to today" link if the user is viewing a non-today session
    let backLink = root.querySelector('[data-back-to-today]');
    if (!pick.exact && Number.isInteger(window.DASH_SELECTED_IDX)) {
      if (!backLink) {
        backLink = document.createElement('a');
        backLink.setAttribute('data-back-to-today', '');
        backLink.href = '#today';
        backLink.className = 'back-to-today';
        backLink.textContent = '← Back to today';
        const card = root.querySelector('.today-card');
        if (card && card.parentNode) card.parentNode.insertBefore(backLink, card);
      }
      backLink.hidden = false;
    } else if (backLink) {
      backLink.hidden = true;
    }

    // Top bar Zoom chip removed (students use their own personal links).
    // Guard kept in case a future shared chip is reintroduced.
    const chip = document.querySelector('.chip-zoom');
    if (chip) chip.classList.toggle('live', status.state === 'live' || status.state === 'soon');

    // Side rail presence
    renderSideRail(now, pick);
  }

  // ---------------- Resource tiles (driven by session.resources) ----------------
  // Icons per resource kind — kept inline so we don't ship an extra SVG file
  const RESOURCE_ICONS = {
    highYield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="13" y2="17"/></svg>',
    flashcards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="13" height="14" rx="2"/><path d="M8 9h13v10a2 2 0 0 1-2 2H8a2 2 0 0 1 0-4z"/></svg>',
    slides:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    notes:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z"/><line x1="8" y1="9"  x2="16" y2="9"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
    link:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg>'
  };

  function renderResourceTiles(root, session) {
    const actions = root.querySelector('[data-today-actions]');
    if (!actions) return;
    // Remove any tiles we previously appended
    actions.querySelectorAll('.action-tile.resource-tile').forEach(el => el.remove());
    const list = (session.resources || []);
    list.forEach(res => {
      const a = document.createElement('a');
      a.className = 'action-tile resource-tile';
      a.href = res.url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.innerHTML =
        '<span class="action-icon">' + (RESOURCE_ICONS[res.kind] || RESOURCE_ICONS.link) + '</span>' +
        '<span class="action-text">' + res.label +
          '<small>' + (res.meta || 'Open in Drive') + '</small>' +
        '</span>';
      actions.appendChild(a);
    });
  }

  // ---------------- Course outline / FA read-ahead ----------------
  function renderOutline(root, session) {
    const card = root.querySelector('[data-outline-card]');
    if (!card) return;
    const outline = session.outline;
    if (!outline || !Array.isArray(outline.items) || outline.items.length === 0) {
      card.hidden = true;
      return;
    }
    card.hidden = false;
    // Use the session's subject for the accent
    card.className = 'outline-card subject-' + session.subject;
    const eyebrow = card.querySelector('[data-outline-eyebrow]');
    if (eyebrow) {
      eyebrow.textContent = 'Read ahead · ' + (outline.edition || 'First Aid');
    }
    const intro = card.querySelector('[data-outline-intro]');
    if (intro) intro.textContent = outline.intro || '';
    const list = card.querySelector('[data-outline-list]');
    if (!list) return;
    list.innerHTML = '';
    outline.items.forEach((it, idx) => {
      const li = document.createElement('li');
      li.className = 'outline-item';
      const pagesHtml = it.pages
        ? '<span class="outline-pages">' + it.pages + '</span>'
        : '<span class="outline-pages outline-pages-blank">pp. — </span>';
      li.innerHTML =
        '<span class="outline-num">' + String(idx + 1).padStart(2, '0') + '</span>' +
        '<span class="outline-body">' +
          '<span class="outline-topic">' + it.topic + '</span>' +
          '<span class="outline-section">' + (it.section || '') + '</span>' +
        '</span>' +
        pagesHtml;
      list.appendChild(li);
    });
  }

  // ---------------- Side rail ----------------
  function renderSideRail(now, pick) {
    // Allan presence
    const status = classStatus(now, pick.session);
    const presence = document.querySelector('[data-allan-presence]');
    const online = status.state === 'live' || status.state === 'soon';
    presence.classList.toggle('online', online);
    presence.querySelector('[data-presence-text]').textContent =
      online ? 'Allan is here · in class' : 'Offline · next at 5:00 AM EAT';

  }

  // Greet the signed-in student by first name. Falls back gracefully so the
  // heading never reads "Welcome back, undefined".
  function paintWelcome() {
    var el = document.querySelector('[data-welcome-name]');
    if (!el) return;
    var name = '';
    try {
      var sess = JSON.parse(localStorage.getItem('usmle.session.v2') || 'null');
      if (sess) name = sess.name || '';
    } catch (e) {}
    if (!name || name.indexOf('@') > -1) { el.textContent = 'there'; return; }
    el.textContent = name.trim().split(/\s+/)[0];
  }

  // ---------------- SIDE RAIL: countdown + cohort position ----------------
  // Counts down to the next class, 05:00 East Africa Time (UTC+3 => 02:00 UTC).
  //
  // Class days used to be every day, so the countdown just aimed at the next
  // 05:00. The NBME phase breaks that: the sit days are the student's own, with
  // no class, and the dashboard must not promise one. A day the month plan
  // marks noClass is skipped. Dates the plan does not cover count as class
  // days, so behaviour outside the current month is unchanged.

  // The calendar date in East Africa of a UTC instant. Every class target is
  // 02:00 UTC, which is 05:00 the same day in EAT, so the UTC date is the
  // East African one. Reading local date parts here would be wrong for any
  // student west of UTC.
  function eatYmd(ms) {
    var d = new Date(ms + 3 * 3600000);
    var p2 = function (n) { return String(n).padStart(2, '0'); };
    return d.getUTCFullYear() + '-' + p2(d.getUTCMonth() + 1) + '-' + p2(d.getUTCDate());
  }

  function planNoClass(iso) {
    var days = (window.PLAN && window.PLAN.days) || [];
    var hit = days.filter(function (d) { return d.date === iso; });
    // Only a day the plan covers and marks throughout counts as a day off, so
    // an extra class scheduled onto a sit day still brings the countdown back.
    return hit.length > 0 && hit.every(function (d) { return d.noClass; });
  }

  function nextClassUTC(now) {
    var t = new Date(now.getTime());
    // 02:00 UTC today
    var target = Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate(), 2, 0, 0, 0);
    if (target <= now.getTime()) target += 86400000;   // already passed, aim at tomorrow
    // Bounded, so a plan that is somehow all days off can never spin.
    for (var i = 0; i < 21 && planNoClass(eatYmd(target)); i++) target += 86400000;
    return target;
  }

  function paintCountdown() {
    var el = document.querySelector('[data-countdown]');
    if (!el) return;
    var now = new Date();
    var ms = nextClassUTC(now) - now.getTime();
    if (ms < 0) ms = 0;
    var h = Math.floor(ms / 3600000);
    var m = Math.floor((ms % 3600000) / 60000);
    var sec = Math.floor((ms % 60000) / 1000);
    var pad2 = function (n) { return String(n).padStart(2, '0'); };
    el.textContent = pad2(h) + ':' + pad2(m) + ':' + pad2(sec);

    var lab = document.querySelector('[data-countdown-label]');
    if (lab) {
      // Named against the East African calendar, the one the class runs on, and
      // by weekday once the next class is further off than tomorrow.
      var dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
      var tgt = eatYmd(nextClassUTC(now));
      var todayEat = eatYmd(now.getTime());
      var tomorrowEat = eatYmd(now.getTime() + 86400000);
      var when = tgt === todayEat ? 'Today'
               : tgt === tomorrowEat ? 'Tomorrow'
               : dayNames[new Date(tgt + 'T00:00:00Z').getUTCDay()];
      lab.textContent = when + ', 5:00 AM EAT';
    }
  }

  function paintRailPosition() {
    var blocks = window.BLOCKS || [];
    var upcoming = window.UPCOMING || [];
    var curId = currentBlockId();
    var cur = blocks.filter(function (b) { return b.id === curId; })[0];

    var sessions = 0, systemsDone = 0;
    blocks.forEach(function (b) {
      if (blockRecordingsLocked(b)) return;
      sessions += visibleRecordings(b).length;
      if (b.id !== curId) systemsDone++;
    });

    var monthEl = document.querySelector('[data-rail-month]');
    var subsEl  = document.querySelector('[data-rail-subjects]');
    var sEl     = document.querySelector('[data-rail-sessions]');
    var yEl     = document.querySelector('[data-rail-systems]');

    if (monthEl) {
      var start = new Date(2026, 5, 1);                 // cohort began June 2026
      var now = window.getNow();
      var monthNo = (now.getFullYear() - start.getFullYear()) * 12
                  + (now.getMonth() - start.getMonth()) + 1;
      var names = ['January','February','March','April','May','June','July',
                   'August','September','October','November','December'];
      monthEl.innerHTML = 'Month ' + monthNo + ' &middot; ' + names[now.getMonth()];
    }
    if (subsEl) {
      // What is running now, or what is next if the block has not opened.
      var line = cur ? cur.label
               : (upcoming.length ? upcoming[0].label : '');
      var sameMonth = upcoming.filter(function (u, i) { return i < 4; })
                              .map(function (u) { return u.label; });
      subsEl.textContent = cur ? cur.label : sameMonth.join(', ');
    }
    if (sEl) sEl.textContent = sessions;
    if (yEl) yEl.textContent = systemsDone;
  }

  // Repaint the side rail on its own clock (the Today panel that used to drive
  // it was retired). Safe to call any time; all targets live in the side rail.
  function paintSideRail() {
    const now = window.getNow();
    renderSideRail(now, pickToday(now));
    paintRailPosition();
  }

  // ---------------- SESSIONS hierarchy (Block / Sub-block / Day) ----------------
  // currentBlockView: 'all' (Level 1), '<blockId>' (Level 2),
  // '<blockId>/<subBlockId>' (Level 3).
  let currentBlockView = 'all';

  function findBlock(blockId) {
    return (window.BLOCKS || []).find(b => b.id === blockId) || null;
  }
  function findSubBlock(block, subBlockId) {
    if (!block) return null;
    return (block.subBlocks || []).find(sb => sb.id === subBlockId) || null;
  }
  function dayRangeLabel(days) {
    if (!days || !days.length) return '';
    if (days.length === 1) return 'Day ' + days[0];
    return 'Days ' + days[0] + ' to ' + days[days.length - 1];
  }

  // ---- Per-student recording access gate ----
  // A student with an accessFrom date sees class recordings only from blocks
  // that start on/after that date (blocks before they joined are locked).
  // No accessFrom => full back-access (existing/founding students). Reads the
  // live allowlist cache first so an accessFrom edit applies on next load
  // without forcing a re-login; falls back to the stored session.
  function studentAccessFrom() {
    let email = null, fromSession = null;
    try {
      const sess = JSON.parse(localStorage.getItem('usmle.session.v2') || 'null');
      if (sess) { email = sess.email; fromSession = sess.accessFrom || null; }
    } catch (e) {}
    if (!email) return null;
    try {
      const cache = JSON.parse(sessionStorage.getItem('usmle.allowlist.v2') || '[]');
      const live = cache.find(s => s.email === email);
      if (live) return live.accessFrom || null;
    } catch (e) {}
    return fromSession;
  }
  // Mirror of studentAccessFrom for the optional whole-block lock.
  function studentLockedBlocks() {
    let email = null, fromSession = null;
    try {
      const sess = JSON.parse(localStorage.getItem('usmle.session.v2') || 'null');
      if (sess) { email = sess.email; fromSession = sess.lockedBlocks || null; }
    } catch (e) {}
    if (!email) return null;
    try {
      const cache = JSON.parse(sessionStorage.getItem('usmle.allowlist.v2') || '[]');
      const live = cache.find(s => s.email === email);
      if (live) return live.lockedBlocks || null;
    } catch (e) {}
    return fromSession;
  }
  // Mirror of studentAccessFrom for the whole-account recording pause. Unlike
  // lockedBlocks this needs no per-block list, so blocks added later are
  // covered automatically and the student keeps seeing the rest of the site.
  function studentRecordingsPaused() {
    let email = null, fromSession = false;
    try {
      const sess = JSON.parse(localStorage.getItem('usmle.session.v2') || 'null');
      if (sess) { email = sess.email; fromSession = !!sess.recordingsPaused; }
    } catch (e) {}
    if (!email) return false;
    try {
      const cache = JSON.parse(sessionStorage.getItem('usmle.allowlist.v2') || '[]');
      const live = cache.find(s => s.email === email);
      if (live) return !!live.recordingsPaused;
    } catch (e) {}
    return fromSession;
  }
  // Mirror of studentAccessFrom for the NBME phase. It is a separate monthly
  // subscription, so the flag is an opt-in: absent means no. Tutors are let
  // through by nbmeEntitled, not by this.
  function studentNbme() {
    let email = null, fromSession = false;
    try {
      const sess = JSON.parse(localStorage.getItem('usmle.session.v2') || 'null');
      if (sess) { email = sess.email; fromSession = sess.nbme === true; }
    } catch (e) {}
    if (!email) return false;
    try {
      const cache = JSON.parse(sessionStorage.getItem('usmle.allowlist.v2') || '[]');
      const live = cache.find(s => s.email === email);
      if (live) return live.nbme === true;
    } catch (e) {}
    return fromSession;
  }
  // Mirror of studentNbme for a student who joined the corrections phase
  // partway through. Returns a YYYY-MM-DD, or null for the whole phase.
  function studentNbmeFrom() {
    let email = null, fromSession = null;
    try {
      const sess = JSON.parse(localStorage.getItem('usmle.session.v2') || 'null');
      if (sess) { email = sess.email; fromSession = sess.nbmeFrom || null; }
    } catch (e) {}
    if (!email) return null;
    try {
      const cache = JSON.parse(sessionStorage.getItem('usmle.allowlist.v2') || '[]');
      const live = cache.find(s => s.email === email);
      if (live) return live.nbmeFrom || null;
    } catch (e) {}
    return fromSession;
  }
  // The student's own join links for the NBME phase, or null. Read live
  // first like every other per-student field, so a link issued this morning
  // reaches them on their next page load without signing out and back in.
  // Whether this submission was marked by the student rather than by the
  // page: the form has no answer key, or the paper was sent before that
  // form's key was loaded, which a key cannot reach back and undo because
  // the answers were never kept. Mirrors the same pair in js/tutor.js.
  function nbmeSelfMarked(formId, r) {
    var N = window.NBME || {};
    var k = (N.key || {})[formId];
    if (!(Array.isArray(k) && k.length === 200)) return true;
    var from = (N.keyFrom || {})[formId];
    if (!from || !r || !r.at) return false;
    var t = new Date(r.at).getTime(), f = new Date(from).getTime();
    return !isNaN(t) && !isNaN(f) && t < f;
  }

  // Sat but never marked: self-marked with nothing ticked. Reporting that
  // as 200 out of 200 is what had students saying they had scored 100%.
  function nbmeUnmarked(formId, r) {
    if (!r || !Array.isArray(r.wrong) || r.wrong.length) return false;
    return nbmeSelfMarked(formId, r);
  }

  function studentNbmeZoom() {
    let email = null, fromSession = null;
    try {
      const sess = JSON.parse(localStorage.getItem('usmle.session.v2') || 'null');
      if (sess) { email = sess.email; fromSession = sess.nbmeZoom || null; }
    } catch (e) {}
    if (!email) return null;
    try {
      const cache = JSON.parse(sessionStorage.getItem('usmle.allowlist.v2') || '[]');
      const live = cache.find(s => s.email === email);
      // Only let the live entry win when it actually carries links. A cache
      // written by an older auth.js has no nbmeZoom field at all, and reading
      // that absence as "no links" would blank out links we already hold.
      if (live && live.nbmeZoom) return live.nbmeZoom;
    } catch (e) {}
    return fromSession;
  }
  // The student's own Zoom join link, or null. Read live-first like the other
  // per-student fields, so issuing a link does not require them to sign out.
  function studentZoomLink() {
    let email = null, fromSession = null;
    try {
      const sess = JSON.parse(localStorage.getItem('usmle.session.v2') || 'null');
      if (sess) { email = sess.email; fromSession = sess.zoomLink || null; }
    } catch (e) {}
    if (!email) return null;
    try {
      const cache = JSON.parse(sessionStorage.getItem('usmle.allowlist.v2') || '[]');
      const live = cache.find(s => s.email === email);
      // Only let the live entry win when it actually carries a link. A cache
      // written by an older auth.js has no zoomLink field at all, and treating
      // that absence as "no link" would blank out a link we already hold.
      if (live && live.zoomLink) return live.zoomLink;
    } catch (e) {}
    return fromSession;
  }

  function blockRecordingsLocked(block) {
    if (studentRecordingsPaused()) return true;
    const locked = studentLockedBlocks();
    if (locked && block && locked.indexOf(block.id) !== -1) return true;
    const from = studentAccessFrom();
    return !!(from && block && block.start && block.start < from);
  }

  // Mirror of studentAccessFrom for the optional upper-bound date gate.
  function studentAccessUntil() {
    let email = null, fromSession = null;
    try {
      const sess = JSON.parse(localStorage.getItem('usmle.session.v2') || 'null');
      if (sess) { email = sess.email; fromSession = sess.accessUntil || null; }
    } catch (e) {}
    if (!email) return null;
    try {
      const cache = JSON.parse(sessionStorage.getItem('usmle.allowlist.v2') || '[]');
      const live = cache.find(s => s.email === email);
      if (live) return live.accessUntil || null;
    } catch (e) {}
    return fromSession;
  }
  // A recording dated after the cutoff is locked. Recordings without their
  // own "date" fall back to the block's start date, which only matters for
  // blocks whose entire run is unambiguously on one side of the cutoff.
  function recordingPastAccessUntil(block, rec) {
    const until = studentAccessUntil();
    if (!until) return false;
    const date = (rec && rec.date) ? rec.date : (block && block.start) || null;
    return !!(date && date > until);
  }

  // Optional per-recording gate. A student may be entitled to only some
  // recordings inside a block they can otherwise see (e.g. paid mid-block).
  // Returns a { blockId: [titleSubstring] } map, or null when there is no
  // filter. Blocks missing from the map are unrestricted.
  function studentOnlyRecordings() {
    let email = null, fromSession = null;
    try {
      const sess = JSON.parse(localStorage.getItem('usmle.session.v2') || 'null');
      if (sess) { email = sess.email; fromSession = sess.onlyRecordings || null; }
    } catch (e) {}
    if (!email) return null;
    try {
      const cache = JSON.parse(sessionStorage.getItem('usmle.allowlist.v2') || '[]');
      const live = cache.find(s => s.email === email);
      if (live) return live.onlyRecordings || null;
    } catch (e) {}
    return fromSession;
  }
  function blockRecordingList(block) {
    const out = [];
    ((block && block.subBlocks) || []).forEach(sb => {
      (sb.recordings || []).forEach(r => out.push(r));
    });
    return out;
  }
  function recordingLocked(block, rec) {
    if (blockRecordingsLocked(block)) return true;
    if (recordingPastAccessUntil(block, rec)) return true;
    const map = studentOnlyRecordings();
    if (!map || !block) return false;
    const rule = map[block.id];
    if (!rule) return false;
    // { from: "..." } => that recording and everything after it in the block,
    // so classes added later are picked up automatically.
    if (rule.from) {
      const list = blockRecordingList(block);
      const cut = list.findIndex(r => ((r && r.title) || '').indexOf(rule.from) !== -1);
      if (cut < 0) return false;
      const idx = list.indexOf(rec);
      return idx > -1 && idx < cut;
    }
    if (Array.isArray(rule) && rule.length) {
      const title = (rec && rec.title) ? rec.title : '';
      return !rule.some(t => title.indexOf(t) !== -1);
    }
    return false;
  }

  // Level 1: root grid of 4 Block tiles
  function renderBlocksRoot() {
    const root = document.querySelector('[data-blocks-root]');
    if (!root) return;
    const blocks = window.BLOCKS || [];
    const wrap = document.createElement('div');
    wrap.className = 'blocks-grid';
    blocks.forEach(b => {
      const dayCount = (b.dayRange ? (b.dayRange[1] - b.dayRange[0] + 1) : 0);
      const subCount = (b.subBlocks || []).length;
      const locked = blockRecordingsLocked(b);
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'block-tile subject-' + b.subject + (locked ? ' is-locked' : '');
      tile.dataset.blockId = b.id;
      const recCount = visibleRecordings(b).length;
      tile.innerHTML =
        '<span class="tile-count"><b>' + recCount + '</b><span>classes</span></span>' +
        '<span class="tile-name">' + esc(b.label) + '</span>' +
        '<span class="tile-range">' + esc(b.dateRange || '') +
          (locked ? ' <span class="lock-pill">locked</span>' : '') + '</span>' +
        '<span class="tile-open">Open system' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>' +
        '</span>';
      wrap.appendChild(tile);
    });
    root.innerHTML = '';
    root.appendChild(wrap);
  }

  // Level 2: sub-block tiles for one Block
  function renderBlocksOfBlock(blockId) {
    const root = document.querySelector('[data-blocks-root]');
    if (!root) return;
    const block = findBlock(blockId);
    if (!block) { renderBlocksRoot(); return; }
    const locked = blockRecordingsLocked(block);

    const header = document.createElement('div');
    header.className = 'block-detail-head subject-' + block.subject;
    header.innerHTML =
      '<button type="button" class="block-back" data-back-target="all">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' +
        'Back to all blocks' +
      '</button>' +
      '<div class="block-detail-titlerow">' +
        '<span class="block-detail-badge">' + block.short + '</span>' +
        '<h2 class="block-detail-title">' + block.label + '</h2>' +
        '<span class="block-detail-range">' + block.dateRange + '</span>' +
      '</div>';

    const grid = document.createElement('div');
    grid.className = 'subblocks-grid';
    (block.subBlocks || []).forEach(sb => {
      const hasDays = sb.days && sb.days.length > 0;
      const recN = (sb.recordings || []).length;
      const resN = (sb.resources || []).length;
      const clickable = hasDays || recN > 0 || resN > 0;
      const el = document.createElement(clickable ? 'button' : 'div');
      if (clickable) el.type = 'button';
      el.className = 'subblock-tile subject-' + block.subject + (clickable ? '' : ' is-empty');
      if (clickable) {
        el.dataset.blockId = block.id;
        el.dataset.subBlockId = sb.id;
      }
      const bits = [];
      if (hasDays) bits.push(dayRangeLabel(sb.days) + ' · ' + sb.days.length + ' day' + (sb.days.length === 1 ? '' : 's'));
      else if (!recN && !resN) bits.push('Coming soon');
      if (recN) bits.push(recN + ' recording' + (recN === 1 ? '' : 's') + (locked ? ' (locked)' : ''));
      el.innerHTML =
        '<span class="subblock-title">' + sb.label + '</span>' +
        '<span class="subblock-meta">' + bits.join(' · ') + '</span>' +
        (clickable ?
          '<span class="subblock-chevron" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
          '</span>' : '');
      grid.appendChild(el);
    });

    root.innerHTML = '';
    root.appendChild(header);
    root.appendChild(grid);
  }

  // Level 3: day list for one sub-block
  function renderSubBlock(blockId, subBlockId) {
    const root = document.querySelector('[data-blocks-root]');
    if (!root) return;
    const block = findBlock(blockId);
    const sub = findSubBlock(block, subBlockId);
    if (!block || !sub) { renderBlocksRoot(); return; }

    const now = window.getNow();
    const todayStr = ymd(now);

    const header = document.createElement('div');
    header.className = 'block-detail-head subject-' + block.subject;
    header.innerHTML =
      '<button type="button" class="block-back" data-back-target="' + block.id + '">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' +
        'Back to ' + block.label +
      '</button>' +
      '<div class="block-detail-titlerow">' +
        '<span class="block-detail-badge">' + block.short + '</span>' +
        '<h2 class="block-detail-title">' + block.label + ' · ' + sub.label + '</h2>' +
        '<span class="block-detail-range">' + dayRangeLabel(sub.days) + '</span>' +
      '</div>';

    const list = document.createElement('div');
    list.className = 'subblock-days';

    (sub.days || []).forEach(dayNum => {
      const session = window.SESSIONS.find(s => s.day === dayNum);
      if (!session) return;
      const idx = window.SESSIONS.indexOf(session);
      let status = 'upcoming';
      if (session.date === todayStr) status = 'today';
      else if (session.date < todayStr) status = 'done';
      const d = parseYMD(session.date);
      const row = document.createElement('div');
      row.className = 'sess-row subject-' + session.subject + (status === 'today' ? ' today-row' : '');
      row.dataset.sessionIdx = idx;
      row.setAttribute('role', 'link');
      row.setAttribute('tabindex', '0');
      row.title = 'Day ' + session.day + ': ' + session.title;
      row.innerHTML =
        '<div class="sess-day"><span class="num">Day ' + session.day + '</span></div>' +
        '<div class="sess-date">' + fmtDateShort(d) + '</div>' +
        '<div class="sess-topic">' +
          '<small>' + window.SUBJECT_META[session.subject].name + '</small>' +
          '<strong>' + session.title + '</strong>' +
        '</div>' +
        '<div class="sess-status ' + status + '">' + status + '</div>';
      list.appendChild(row);
    });

    root.innerHTML = '';
    root.appendChild(header);
    root.appendChild(list);

    // Class recordings for this sub-block
    if (sub.recordings && sub.recordings.length > 0) {
      const recHeader = document.createElement('h3');
      recHeader.className = 'block-recordings-h';
      recHeader.textContent = 'Class recordings';
      root.appendChild(recHeader);

      const recList = document.createElement('div');
      recList.className = 'block-recordings-list subject-' + block.subject;
      sub.recordings.forEach(rec => {
        if (recordingLocked(block, rec)) {
          // Pre-join block: show the recording exists but lock it (no link).
          const card = document.createElement('div');
          card.className = 'block-recording-card is-locked';
          card.setAttribute('aria-disabled', 'true');
          card.innerHTML =
            '<span class="block-recording-icon">' +
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' +
            '</span>' +
            '<div class="block-recording-body">' +
              '<span class="block-recording-title">' + rec.title + '</span>' +
              '<span class="block-recording-meta">Not included in your plan</span>' +
            '</div>';
          recList.appendChild(card);
        } else {
          const link = document.createElement('a');
          link.className = 'block-recording-card';
          link.href = rec.url;
          link.target = '_blank';
          link.rel = 'noopener';
          link.innerHTML =
            '<span class="block-recording-icon">' +
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>' +
            '</span>' +
            '<div class="block-recording-body">' +
              '<span class="block-recording-title">' + rec.title + '</span>' +
              '<span class="block-recording-meta">Open recording on Zoom</span>' +
            '</div>';
          recList.appendChild(link);
        }
      });
      root.appendChild(recList);
    }

    // Resources for this sub-block (Drive folders, question banks, etc.)
    if (sub.resources && sub.resources.length > 0) {
      const resHeader = document.createElement('h3');
      resHeader.className = 'block-recordings-h';
      resHeader.textContent = 'Resources';
      root.appendChild(resHeader);

      const resListEl = document.createElement('div');
      resListEl.className = 'block-recordings-list subject-' + block.subject;
      sub.resources.forEach(r => {
        const link = document.createElement('a');
        link.className = 'block-recording-card';
        link.href = r.url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.innerHTML =
          '<span class="block-recording-icon">' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>' +
          '</span>' +
          '<div class="block-recording-body">' +
            '<span class="block-recording-title">' + r.label + '</span>' +
            '<span class="block-recording-meta">' + (r.meta || 'Open resource') + '</span>' +
          '</div>';
        resListEl.appendChild(link);
      });
      root.appendChild(resListEl);
    }
  }

  function renderSessions() {
    // Dispatch based on currentBlockView state
    if (currentBlockView === 'all') return renderBlocksRoot();
    const parts = currentBlockView.split('/');
    if (parts.length === 1) return renderBlocksOfBlock(parts[0]);
    return renderSubBlock(parts[0], parts[1]);
  }

  function setBlockView(view) {
    currentBlockView = view || 'all';
    renderSessions();
  }

  // Event delegation on the blocks-root container.
  function bindBlocksRoot() {
    const root = document.querySelector('[data-blocks-root]');
    if (!root) return;
    root.addEventListener('click', e => {
      // Back link
      const back = e.target.closest('[data-back-target]');
      if (back) {
        e.preventDefault();
        setBlockView(back.dataset.backTarget);
        return;
      }
      // Sub-block tile drill-in (Level 2 -> Level 3)
      const subTile = e.target.closest('.subblock-tile:not(.is-empty)');
      if (subTile && subTile.dataset.subBlockId) {
        e.preventDefault();
        setBlockView(subTile.dataset.blockId + '/' + subTile.dataset.subBlockId);
        return;
      }
      // Block tile drill-in (Level 1 -> Level 2)
      const blockTile = e.target.closest('.block-tile');
      if (blockTile && blockTile.dataset.blockId) {
        e.preventDefault();
        setBlockView(blockTile.dataset.blockId);
        return;
      }
      // Day row -> Today panel (handled here too so day clicks always work)
      const dayRow = e.target.closest('[data-session-idx]');
      if (dayRow) {
        e.preventDefault();
        const idx = parseInt(dayRow.dataset.sessionIdx, 10);
        if (Number.isInteger(idx)) jumpToSession(idx);
      }
    });
    root.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const dayRow = e.target.closest('[data-session-idx]');
      if (dayRow) {
        e.preventDefault();
        const idx = parseInt(dayRow.dataset.sessionIdx, 10);
        if (Number.isInteger(idx)) jumpToSession(idx);
      }
    });
  }

  // ---------------- PROGRESS ----------------
  // Derived entirely from BLOCKS, so it can never go stale the way the old
  // hardcoded June calendar did. Respects the same access gates as Sessions:
  // a locked block contributes nothing to the student's totals.
  // Recordings in a block this student is actually entitled to see.
  function visibleRecordings(block) {
    if (blockRecordingsLocked(block)) return [];
    var out = [];
    (block.subBlocks || []).forEach(function (sb) {
      (sb.recordings || []).forEach(function (r) {
        if (!recordingLocked(block, r)) out.push(r);
      });
    });
    return out;
  }

  // The block the cohort is currently in: latest block whose start has passed.
  function currentBlockId() {
    var today = ymd(window.getNow());
    var id = null;
    var blocks = window.BLOCKS || [];
    blocks.forEach(function (b) {
      if (b.start && b.start <= today) id = b.id;
    });
    // A block carrying an "end" already past is finished, so once the last one
    // closes nothing is running: every block reads as covered and the rail
    // points at UPCOMING instead of freezing forever on the final block.
    var last = blocks.filter(function (b) { return b.id === id; })[0];
    if (last && last.end && last.end < today) return null;
    return id;
  }

  // ---------------- MONTH PLAN ----------------
  // The landing view. One row per teaching day, grouped into blocks, with the
  // day the cohort is actually on marked. Purely derived from window.PLAN, so
  // rolling into October means replacing that object and nothing here.
  var WDAY = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  var WDAY_LONG = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  var MON_LONG = ['January','February','March','April','May','June','July',
                  'August','September','October','November','December'];

  function planDayParts(iso) {
    var p = iso.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return {
      num: +p[2],
      wday: WDAY[d.getDay()],
      wdayLong: WDAY_LONG[d.getDay()],
      month: MON_LONG[+p[1] - 1]
    };
  }

  function renderPlan() {
    var root = document.querySelector('[data-plan-root]');
    if (!root) return;
    var plan = window.PLAN;
    if (!plan || !plan.days || !plan.days.length) { root.innerHTML = ''; return; }

    var today = ymd(window.getNow());
    var days = plan.days;
    var first = days[0].date, last = days[days.length - 1].date;
    var dates = [];
    days.forEach(function (d) { if (dates.indexOf(d.date) === -1) dates.push(d.date); });
    var done = dates.filter(function (dt) { return dt < today; }).length;

    // Several sessions can share a date (extra classes); the Today line names them all.
    var todayItems = days.filter(function (d) { return d.date === today; });
    var todayItem = todayItems.length ? {
      title: todayItems.map(function (d) { return d.title; }).join('. Then: ')
    } : null;

    var html = '' +
      '<div class="plan-head">' +
        '<div class="plan-head-l">' +
          '<span class="plan-eyebrow">The month ahead</span>' +
          '<h2 class="plan-h">' + esc(plan.label) + '</h2>' +
        '</div>' +
        '<div class="plan-meter">' +
          '<span class="plan-meter-n">' + done + '<i>/' + dates.length + '</i></span>' +
          '<span class="plan-meter-l">days behind us</span>' +
        '</div>' +
      '</div>';

    if (todayItem) {
      html += '<p class="plan-now"><span class="plan-now-tag">Today</span>' +
              esc(todayItem.title) + '</p>';
    } else if (today < first) {
      var f = planDayParts(first);
      html += '<p class="plan-now"><span class="plan-now-tag">Starts</span>' +
              f.wdayLong + ' ' + f.num + ' ' + f.month + ', with ' +
              esc(days[0].title) + '.</p>';
    } else if (today > last) {
      html += '<p class="plan-now"><span class="plan-now-tag">Done</span>' +
              esc(plan.label) + ' is complete.</p>';
    }

    (plan.blocks || []).forEach(function (b) {
      var items = days.filter(function (d) { return d.block === b.id; });
      if (!items.length) return;
      html += '<section class="plan-group plan-' + esc(b.id) + '">' +
                '<div class="plan-group-head">' +
                  '<span class="plan-rule"></span>' +
                  '<h3 class="plan-group-h">' + esc(b.label) + '</h3>' +
                  '<span class="plan-group-range">' + esc(b.range || '') + '</span>' +
                '</div><ol class="plan-list">';
      items.forEach(function (d) {
        var state = d.date < today ? 'is-done' : (d.date === today ? 'is-now' : '');
        var pt = planDayParts(d.date);
        var tag = d.date === today ? (d.extra ? 'Today, extra' : 'Today') : (d.extra ? 'Extra class' : '');
        html += '<li class="plan-row ' + state + (d.extra ? ' is-extra' : '') + '">' +
                  '<span class="plan-date"><b>' + pt.num + '</b><i>' + pt.wday + '</i></span>' +
                  '<span class="plan-title">' + esc(d.title) + '</span>' +
                  '<span class="plan-state' + (d.extra && d.date !== today ? ' is-extra' : '') + '">' + tag + '</span>' +
                '</li>';
      });
      html += '</ol></section>';
    });

    root.innerHTML = html;
  }

  function renderProgress() {
    var root = document.querySelector('[data-progress-root]');
    if (!root) return;
    var curId = currentBlockId();
    var blocks = window.BLOCKS || [];

    var totalAvail = 0, openBlocks = 0;
    var rows = blocks.map(function (b) {
      var locked = blockRecordingsLocked(b);
      var recs = visibleRecordings(b);
      if (!locked) { openBlocks++; totalAvail += recs.length; }
      return { b: b, locked: locked, total: recs.length };
    });

    var upcoming = window.UPCOMING || [];
    var coveredCount = 0;
    rows.forEach(function (r) { if (!r.locked && r.b.id !== curId) coveredCount++; });

    var now = window.getNow();
    var mAbbr = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][now.getMonth()];
    var cohortStart = new Date(2026, 5, 1);
    var monthNo = (now.getFullYear() - cohortStart.getFullYear()) * 12
                + (now.getMonth() - cohortStart.getMonth()) + 1;

    var html =
      '<div class="stat-row">' +
        '<div class="stat"><div class="stat-n">' + totalAvail + '</div>' +
          '<div class="stat-l">Class recordings in the archive</div></div>' +
        '<div class="stat"><div class="stat-n">' + coveredCount + '</div>' +
          '<div class="stat-l">Systems finished</div></div>' +
        '<div class="stat is-now"><div class="stat-n">' + mAbbr + '</div>' +
          '<div class="stat-l">Month ' + monthNo + ', running now</div></div>' +
      '</div>';

    html += '<h2 class="sec-h">Finished</h2><div class="fin-list">';
    rows.forEach(function (row) {
      var b = row.b;
      if (row.locked || b.id === curId) return;
      var days = b.dayRange ? (b.dayRange[1] - b.dayRange[0] + 1) : row.total;
      html +=
        '<div class="fin-row" data-goto-block="' + b.id + '" role="link" tabindex="0">' +
          '<span class="fin-check">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7"/></svg>' +
          '</span>' +
          '<span class="fin-body">' +
            '<span class="fin-name">' + esc(b.label) + '</span>' +
            '<span class="fin-meta">' + days + ' days &middot; ' + esc(b.dateRange || '') + '</span>' +
          '</span>' +
          '<svg class="fin-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
        '</div>';
    });
    html += '</div>';

    // The system running right now, if it has opened.
    var cur = rows.filter(function (r) { return r.b.id === curId && !r.locked; })[0];
    if (cur) {
      html += '<h2 class="sec-h">Running now</h2><div class="fin-list">' +
        '<div class="fin-row is-now" data-goto-block="' + cur.b.id + '" role="link" tabindex="0">' +
          '<span class="fin-check is-now"><i></i></span>' +
          '<span class="fin-body">' +
            '<span class="fin-name">' + esc(cur.b.label) + '</span>' +
            '<span class="fin-meta">' + cur.total + ' classes so far &middot; ' + esc(cur.b.dateRange || '') + '</span>' +
          '</span>' +
          '<svg class="fin-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
        '</div></div>';
    }

    if (upcoming.length) {
      html += '<h2 class="sec-h">Ahead</h2><div class="ahead-pills">';
      upcoming.forEach(function (u) {
        html += '<span class="ahead-pill">' + esc(u.label) + '</span>';
      });
      html += '</div>';
    }

    root.innerHTML = html;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ============================================================
  // NBME PHASE
  // Schedule for the eight forms, the student's own score trend,
  // and the per-system evaluation. All driven by window.NBME.
  // ============================================================

  function nbmeEmail() {
    try {
      var sess = JSON.parse(localStorage.getItem('usmle.session.v2') || 'null');
      return sess && sess.email ? String(sess.email).toLowerCase().trim() : null;
    } catch (e) { return null; }
  }

  // This student's own results, read live from the submissions sheet.
  //
  // window.NBME.results is empty on purpose and must stay that way: this file
  // is served to anyone who asks for it, so a result typed in there is a
  // published result. The live read is the real source, and it proves who is
  // asking with the student's own signed Google credential, so it can only
  // ever return their row. See js/mine.js.
  var mineState = { loading: false, loaded: false, reason: null, at: null, results: null };

  function ensureMine() {
    if (mineState.loaded || mineState.loading) return;
    if (typeof USMLE_MINE === 'undefined') { mineState.loaded = true; mineState.reason = 'no-reader'; return; }
    mineState.loading = true;
    USMLE_MINE.load().then(function (r) {
      mineState.loading = false;
      mineState.loaded  = true;
      mineState.reason  = r.reason;
      mineState.at      = r.at;
      mineState.results = r.ok ? r.results : null;
      renderMyResults();
    });
  }

  // Said plainly, because "nothing here" and "could not read it" are very
  // different things to a student who knows they sent their form.
  function myStatusBlock() {
    if (mineState.loading) return '<p class="nbme-note">Reading your result from the submissions sheet&hellip;</p>';
    if (mineState.reason === 'signed-out') {
      return '<div class="nbme-reauth"><p class="nbme-note">Your Google sign-in has expired, which is the part that ' +
             'keeps your results yours. Continue with Google and this fills straight back in.</p>' +
             '<div data-mine-signin></div></div>';
    }
    if (mineState.reason === 'offline' || mineState.reason === 'reader-error') {
      return '<p class="nbme-note">Your result is safe in the sheet, but this page cannot read it just now. ' +
             'Try again in a moment.</p>';
    }
    if (mineState.results && mineState.at) {
      return '<p class="nbme-note">Read from your own submission, ' + esc(whenRead(mineState.at)) + '.</p>';
    }
    return '';
  }

  function whenRead(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return 'just now';
    var hh = d.getHours(), mm = d.getMinutes();
    return 'today ' + (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
  }

  // Could the sheet be read at all? Used to tell "you have not sent one yet"
  // apart from "we could not look", which must never be shown as the former.
  function mineUnread() {
    return mineState.loading ||
           mineState.reason === 'signed-out' ||
           mineState.reason === 'offline' ||
           mineState.reason === 'reader-error';
  }

  function mountMineSignIn(root) {
    var el = root.querySelector('[data-mine-signin]');
    if (!el || typeof USMLE_MINE === 'undefined') return;
    USMLE_MINE.mountSignIn(el, function () {
      mineState = { loading: false, loaded: false, reason: null, at: null, results: null };
      ensureMine();
    });
  }

  // The paper numbers each block 1 to 50; only the marking sheet runs 1 to
  // 200. Say it the way the paper says it, the same as the tutor view does.
  var PER_BLOCK = 50;
  function blockOf(q) { return Math.floor((q - 1) / PER_BLOCK) + 1; }
  function inBlock(q) { return ((q - 1) % PER_BLOCK) + 1; }
  function byBlockLabel(list) {
    var groups = {};
    list.map(Number).sort(function (a, b) { return a - b; }).forEach(function (q) {
      var b = blockOf(q);
      (groups[b] = groups[b] || []).push(inBlock(q));
    });
    return Object.keys(groups)
      .sort(function (a, b) { return Number(a) - Number(b); })
      .map(function (b) { return 'Block ' + b + ', Q ' + groups[b].join(', '); })
      .join(' &middot; ');
  }

  function nbmeResults() {
    if (mineState.results) return mineState.results;
    var N = window.NBME || {};
    var email = nbmeEmail();
    if (!email || !N.results) return {};
    return N.results[email] || {};
  }

  // Status of one form relative to today: done | sitting | correcting | ahead
  function nbmeFormStatus(form, now, res) {
    var sitEnd = parseYMD(form.sit[1]);
    var wkStart = parseYMD(form.week[0]);
    var wkEnd = parseYMD(form.week[1]);
    var t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (t < parseYMD(form.sit[0])) return 'ahead';
    if (t <= sitEnd) return 'sitting';
    if (t >= wkStart && t <= wkEnd) return 'correcting';
    return 'done';
  }

  function nbmeDayLabel(ymdStr) {
    var d = parseYMD(ymdStr);
    var mon = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()];
    return d.getDate() + ' ' + mon;
  }

  // A deadline is easier to hold to with the weekday on it: "Wednesday 4 Nov"
  // is a day of your week, "4 Nov" is a date you have to look up.
  function nbmeDueLabel(ymdStr) {
    var d = parseYMD(ymdStr);
    var day = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getDay()];
    return day + ' ' + nbmeDayLabel(ymdStr);
  }

  // ---- Score trend ------------------------------------------------
  // One series, so no legend: the heading names it. Target line is a
  // recessive reference, not a second series.
  function nbmeTrendSvg(forms, pts, target, unit) {
    if (!pts || !pts.length) return '';
    unit = unit || '';

    var W = 680, H = 210, padL = 48, padR = 18, padT = 20, padB = 34;
    var vals = pts.map(function (p) { return p.v; });
    if (target) vals = vals.concat([target]);
    var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    var step = unit === '%' ? 10 : 20;
    lo = Math.floor((lo - step * 0.6) / step) * step;
    hi = Math.ceil((hi + step * 0.6) / step) * step;
    if (unit === '%') { lo = Math.max(0, lo); hi = Math.min(100, hi); }
    if (hi - lo < step * 2) hi = lo + step * 2;

    var x = function (i) { return padL + (forms.length === 1 ? 0 : i * (W - padL - padR) / (forms.length - 1)); };
    var y = function (v) { return padT + (hi - v) * (H - padT - padB) / (hi - lo); };

    var out = '<svg class="nbme-chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Your ' +
      (unit === '%' ? 'percent correct' : 'NBME score') + ' across the forms you have sat">';

    for (var g = lo; g <= hi; g += step) {
      out += '<line class="nb-grid" x1="' + padL + '" y1="' + y(g) + '" x2="' + (W - padR) + '" y2="' + y(g) + '"/>' +
             '<text class="nb-ax" x="' + (padL - 9) + '" y="' + (y(g) + 4) + '" text-anchor="end">' + g + unit + '</text>';
    }

    if (target) {
      out += '<line class="nb-target" x1="' + padL + '" y1="' + y(target) + '" x2="' + (W - padR) + '" y2="' + y(target) + '"/>' +
             '<text class="nb-target-t" x="' + (W - padR) + '" y="' + (y(target) - 7) + '" text-anchor="end">Target ' + target + '</text>';
    }

    forms.forEach(function (f, i) {
      out += '<text class="nb-ax" x="' + x(i) + '" y="' + (H - 11) + '" text-anchor="middle">' + f.n + '</text>';
    });

    if (pts.length > 1) {
      out += '<path class="nb-line" d="' +
        pts.map(function (p, k) { return (k ? 'L' : 'M') + x(p.i) + ' ' + y(p.v); }).join(' ') + '"/>';
    }

    pts.forEach(function (p, k) {
      var last = (k === pts.length - 1);
      out += '<circle class="nb-dot' + (last ? ' is-last' : '') + '" cx="' + x(p.i) + '" cy="' + y(p.v) +
             '" r="' + (last ? 7 : 5) + '"><title>NBME ' + p.n + ': ' + p.v + unit + '</title></circle>';
      if (last || k === 0) {
        var first = (k === 0 && !last);
        out += '<text class="nb-val" x="' + (x(p.i) + (first ? 9 : 0)) + '" y="' + (y(p.v) - 14) +
               '" text-anchor="' + (first ? 'start' : 'middle') + '">' + p.v + unit + '</text>';
      }
    });

    return out + '</svg>';
  }

  // ---- Topic report ------------------------------------------------
  // Joins what the student got wrong against the question->topic map.
  // Everything the student does not list counts as correct, so their
  // form is just the misses.
  // axis is 'system' (the eight score-report systems) or 'discipline'
  // (the ten disciplines). Both are read off the same wrong list.
  function nbmeAxis(axis) {
    var N = window.NBME || {};
    return axis === 'discipline'
      ? { maps: N.disc || {},  table: N.disciplines || {} }
      : { maps: N.map  || {},  table: N.systems     || {} };
  }

  function nbmeTopicReport(formId, rec, axis) {
    var N = window.NBME || {};
    var ax = nbmeAxis(axis);
    var map = ax.maps[formId];
    if (!map || !map.length) return null;
    if (!rec || !Array.isArray(rec.wrong)) return null;

    var missed = {};
    rec.wrong.forEach(function (n) { missed[Number(n)] = true; });

    var agg = {};
    map.forEach(function (topic, i) {
      if (!topic) return;
      if (!agg[topic]) agg[topic] = { id: topic, total: 0, right: 0, missed: [] };
      agg[topic].total++;
      if (missed[i + 1]) agg[topic].missed.push(i + 1); else agg[topic].right++;
    });

    var bands = N.bands || { strong: 75, borderline: 60 };
    var minN = N.minTopicN || 4;
    var byId = {}; (window.BLOCKS || []).forEach(function (b) { byId[b.id] = b; });

    var rows = Object.keys(agg).map(function (id) {
      var a = agg[id];
      var meta = ax.table[id] || {};
      a.pct = a.total ? Math.round(a.right * 100 / a.total) : 0;
      a.thin = a.total < minN;
      a.band = a.pct >= bands.strong ? 'strong' : (a.pct >= bands.borderline ? 'borderline' : 'weak');
      a.label = meta.label || (byId[id] && byId[id].label) || id;
      // Only blocks that actually exist, so a row never offers a dead link.
      a.blocks = (meta.blocks || []).filter(function (b) { return byId[b]; })
                                    .map(function (b) { return byId[b]; });
      a.known = a.blocks.length > 0;
      return a;
    });

    var totalQ = map.filter(Boolean).length;
    var rightQ = totalQ - rec.wrong.filter(function (n) { return map[Number(n) - 1]; }).length;

    return {
      rows: rows,
      totalQ: totalQ,
      rightQ: rightQ,
      pct: totalQ ? Math.round(rightQ * 100 / totalQ) : 0
    };
  }

  // The most recent form that has both a map and a submission.
  // Which form the My results breakdown is showing, plus the context needed
  // to repaint just that block. Null means the most recent form sat.
  var myPick = null, myCtx = null;

  // Every form the student has actually sat, oldest first.
  function nbmeSatForms(forms, res) {
    return forms.filter(function (f) {
      return !!nbmeTopicReport(f.id, res[f.id], 'system');
    });
  }

  function nbmeLatestReport(forms, res, axis) {
    for (var i = forms.length - 1; i >= 0; i--) {
      var rep = nbmeTopicReport(forms[i].id, res[forms[i].id], axis);
      if (rep) return { form: forms[i], rep: rep };
    }
    return null;
  }

  // ---- Per-topic evaluation ---------------------------------------
  // Band is carried by bar length, chip depth on a single-hue ramp,
  // and the word. Never by hue alone: the system's sage and terracotta
  // sit at deltaE 4.8 under protanopia and are not separable.
  var NBME_RANK = { strong: 1, borderline: 2, weak: 3 };

  // One axis rendered as a weakest-first list.
  function nbmeAxisList(rep) {
    var solid = rep.rows.filter(function (r) { return !r.thin; });
    var thin  = rep.rows.filter(function (r) { return r.thin; });
    if (!solid.length && !thin.length) return '';

    // Weakest first: this is a to-do list, not an alphabet.
    solid.sort(function (a, b) {
      return (NBME_RANK[b.band] - NBME_RANK[a.band]) || (a.pct - b.pct) || a.label.localeCompare(b.label);
    });

    var html = '<div class="nbme-sys">';
    solid.forEach(function (r) {
      var word = r.band.charAt(0).toUpperCase() + r.band.slice(1);
      html += '<div class="nbme-sysrow band-' + r.band + '">' +
          '<span class="nbme-sysname">' + esc(r.label) + '</span>' +
          '<span class="nbme-meter" aria-hidden="true"><i style="width:' + Math.max(r.pct, 3) + '%"></i></span>' +
          '<span class="nbme-band">' + r.pct + '% &middot; ' + word + '</span>' +
          // Spelled out, because a bare fraction makes a student do the
          // arithmetic before they know whether to worry.
          '<span class="nbme-say">There were <b>' + r.total + '</b> questions from this section ' +
            'and you passed <b>' + r.right + '</b>. That is <b>' + r.pct + '%</b>.</span>';
      // Weak and borderline rows carry the way back to the lessons.
      if (r.known && r.band !== 'strong') {
        html += '<span class="nbme-goto">Review ' + r.blocks.map(function (b) {
          return '<a class="nbme-gotolink" data-goto-block="' + b.id + '" role="link" tabindex="0">' +
                 esc(b.label) + '</a>';
        }).join(' &middot; ') + '</span>';
      }
      html += '</div>';
    });
    html += '</div>';

    if (thin.length) {
      thin.sort(function (a, b) { return a.label.localeCompare(b.label); });
      html += '<p class="nbme-note nbme-thin">Too few questions on this form to call: ' +
        thin.map(function (r) { return esc(r.label) + ' (' + r.right + '/' + r.total + ')'; }).join(', ') +
        '.</p>';
    }
    return html;
  }

  function nbmeSystemsBlock(res, forms, pickId) {
    var sat = nbmeSatForms(forms, res);
    if (!sat.length) return '';
    // A breakdown is kept for every form sat, not just the newest. Without
    // this the previous form's report disappears the moment the next one
    // lands, which is what students notice and ask about.
    var form = null;
    if (pickId) {
      form = sat.filter(function (f) { return f.id === pickId; })[0] || null;
    }
    if (!form) form = sat[sat.length - 1];

    var rep = nbmeTopicReport(form.id, res[form.id], 'system');
    if (!rep) return '';
    var byDisc = nbmeTopicReport(form.id, res[form.id], 'discipline');

    var sysList = nbmeAxisList(rep);
    if (!sysList) return '';

    var pick = '';
    if (sat.length > 1) {
      pick = '<div class="nbme-pick" role="group" aria-label="Which form to break down">';
      sat.forEach(function (f) {
        var on = f.id === form.id;
        pick += '<button type="button" class="nbme-pickbtn' + (on ? ' is-on' : '') + '" ' +
                'data-pick-form="' + f.id + '"' + (on ? ' aria-current="true"' : '') + '>' +
                'NBME ' + f.n + '</button>';
      });
      pick += '</div>';
    }

    var html = '<h2 class="sec-h">Your systems on NBME ' + form.n + '</h2>' +
      '<p class="nbme-note">The same eight systems your Step 1 score report uses, weakest first, ' +
      'out of the questions on this form.</p>' + pick + sysList;

    var discList = byDisc ? nbmeAxisList(byDisc) : '';
    if (discList) {
      html += '<h2 class="sec-h">And by discipline</h2>' +
        '<p class="nbme-note">The same questions cut the other way. A system can look fine ' +
        'while one discipline inside it is quietly costing you marks.</p>' + discList;
    }
    return html;
  }

  function renderNBME() {
    var root = document.querySelector('[data-nbme-root]');
    if (!root) return;
    var N = window.NBME;
    if (!N || !N.forms) { root.innerHTML = ''; return; }

    var now = window.getNow();
    var res = nbmeResults();
    var forms = N.forms;
    var satCount = forms.filter(function (f) { return !!res[f.id]; }).length;

    // The student's own figures, trend and topic report moved to the My
    // results tab, so this one is the phase and not the person: what is
    // happening this week, the two tools, and the eight forms.
    var html = '';

    // --- Where we are this week ----------------------------------
    var live = null;
    forms.forEach(function (f) {
      var st = nbmeFormStatus(f, now, res);
      if (st === 'sitting' || st === 'correcting') live = { f: f, st: st };
    });
    var nextUp = null;
    for (var i = 0; i < forms.length; i++) {
      if (nbmeFormStatus(forms[i], now, res) === 'ahead') { nextUp = forms[i]; break; }
    }
    if (live) {
      // A form with a "due" date can be split: block 1 on a sitting day, the
      // other three any time before the date. Say so while the date is still
      // ahead, including into the corrections week, which is where the last
      // blocks of a split form actually land.
      var dueLeft = live.f.due &&
        new Date(now.getFullYear(), now.getMonth(), now.getDate()) <= parseYMD(live.f.due)
          ? nbmeDueLabel(live.f.due) : null;
      html += '<div class="nbme-now">' +
        '<span class="nbme-now-k">This week</span>' +
        '<span class="nbme-now-v">' +
          (live.st === 'sitting'
            ? 'Sit <b>NBME ' + live.f.n + '</b> on your own. 200 questions, 4 blocks of 50, 75 minutes a block. ' +
              (dueLeft ? 'You can do block 1 on its own and finish blocks 2 to 4 by <b>' + dueLeft + '</b>. ' : '') +
              'There is no class today.'
            : 'Corrections for <b>NBME ' + live.f.n + '</b>, ' + nbmeDayLabel(live.f.week[0]) + ' to ' + nbmeDayLabel(live.f.week[1]) + '. ' +
              (dueLeft ? 'If you have blocks left on it, finish them by <b>' + dueLeft + '</b>. ' : '') +
              'Send me your report if you have not.') +
        '</span></div>';
    } else if (nextUp) {
      html += '<div class="nbme-now">' +
        '<span class="nbme-now-k">Next up</span>' +
        '<span class="nbme-now-v"><b>NBME ' + nextUp.n + '</b>, sit it ' +
          nbmeDayLabel(nextUp.sit[0]) + ' or ' + nbmeDayLabel(nextUp.sit[1]) + '.</span></div>';
    }

    // --- Links out ------------------------------------------------
    // Sitting it with the timer is the one we want them to take, so it
    // leads; marking afterwards stays for anyone who sat it on paper.
    var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
    html += '<div class="nbme-ctas">' +
      '<a class="nbme-cta" href="nbme-sit.html"><span>Sit one with the timer</span>' + ARROW + '</a>' +
      // The papers themselves, so nobody has to ask where the forms are.
      (N.papers ? '<a class="nbme-cta is-quiet" href="' + N.papers + '" target="_blank" rel="noopener">' +
                  '<span>Open the NBME papers</span>' + ARROW + '</a>' : '') +
      '</div>';

    // --- The eight forms ------------------------------------------
    var selfMarked = forms.filter(function (f) {
      return res[f.id] && nbmeSelfMarked(f.id, res[f.id]);
    }).map(function (f) { return String(f.n); });
    html += '<h2 class="sec-h">All eight forms</h2>' +
      (selfMarked.length
        ? '<p class="nbme-note">NBME ' + selfMarked.join(' and ') + ' ' +
          (selfMarked.length > 1 ? 'were' : 'was') + ' marked by you rather than by the page, ' +
          'so what you see there is your own marking and not a score, and it is not on the ' +
          'chart above. If it says not marked yet, sit it again on the sitting page: the ' +
          'answer key is loaded now, so it will mark itself the moment you finish.</p>'
        : '') +
      '<div class="fin-list nbme-list">';
    forms.forEach(function (f) {
      var st = nbmeFormStatus(f, now, res);
      var r = res[f.id];
      var hasScore = r && typeof r.score === 'number';
      var repq = r ? nbmeTopicReport(f.id, r) : null;
      var pctq = repq ? repq.pct : (r && Array.isArray(r.wrong) ? Math.round((200 - r.wrong.length) * 100 / 200) : null);
      var meta = 'Sit ' + nbmeDayLabel(f.sit[0]) + ' or ' + nbmeDayLabel(f.sit[1]) +
                 (f.due ? ' &middot; finish by ' + nbmeDayLabel(f.due) : '') +
                 ' &middot; corrections ' + nbmeDayLabel(f.week[0]) + ' to ' + nbmeDayLabel(f.week[1]);
      var mark = hasScore
        ? '<span class="nbme-score">' + r.score + '</span>'
        : nbmeUnmarked(f.id, r)
        ? '<span class="nbme-state is-correcting">Not marked yet</span>'
        : pctq !== null
        ? '<span class="nbme-score">' + pctq + '%</span>'
        : '<span class="nbme-state is-' + st + '">' +
            (st === 'ahead' ? 'Ahead' : st === 'sitting' ? 'Sit it now' : st === 'correcting' ? 'In corrections' : 'Awaiting your report') +
          '</span>';
      html += '<div class="fin-row nbme-row' + (st === 'sitting' || st === 'correcting' ? ' is-now' : '') + '">' +
          '<span class="nbme-num">' + f.n + '</span>' +
          '<span class="fin-body">' +
            '<span class="fin-name">NBME ' + f.n + '</span>' +
            '<span class="fin-meta">' + meta + '</span>' +
          '</span>' + mark +
        '</div>';
    });
    html += '</div>';

    if (!satCount) {
      html += '<p class="nbme-note nbme-foot">Mark a form and it is scored the moment you send it. ' +
              'Your own breakdown, system by system, waits for you under ' +
              '<a class="nbme-gotolink" data-goto-tab="results" role="link" tabindex="0">My results</a>.</p>';
    }

    root.innerHTML = html;
  }

  // ---------------- MY RESULTS ----------------
  // The student's own report, split off the NBMEs tab so the two read
  // differently: that tab is the phase, this one is them. Their figures,
  // their trend, both topic axes weakest first, and the questions they
  // actually lost, which is where the review starts.
  function renderMyResults() {
    var root = document.querySelector('[data-results-root]');
    if (!root) return;
    var N = window.NBME;
    if (!N || !N.forms) { root.innerHTML = ''; return; }

    ensureMine();
    var status = myStatusBlock();
    var res = nbmeResults();
    var forms = N.forms;

    // A form counts as sat once a submission exists, with or without a
    // 3-digit score. Plot 3-digit scores if any form carries one;
    // otherwise plot percent correct. Never both on one axis.
    var anyScore = forms.some(function (f) { return res[f.id] && typeof res[f.id].score === 'number'; });
    var series = [];
    forms.forEach(function (f, i) {
      var r = res[f.id];
      if (!r) return;
      // Nothing to plot for a paper nobody has marked. It would plot at
      // 100% and read as the best form they have ever sat.
      if (nbmeUnmarked(f.id, r)) return;
      var v = null;
      if (anyScore) {
        if (typeof r.score === 'number') v = r.score;
      } else {
        var rep = nbmeTopicReport(f.id, r);
        if (rep) v = rep.pct;
        else if (Array.isArray(r.wrong)) v = Math.round((200 - r.wrong.length) * 100 / 200);
      }
      if (v !== null) series.push({ i: i, n: f.n, v: v });
    });

    var satCount = forms.filter(function (f) { return !!res[f.id]; }).length;
    var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';

    // Nothing sent yet: say what will appear and how to make it appear,
    // rather than an empty page with a shrug.
    if (!satCount) {
      // Still reading, or could not read: say so rather than telling someone
      // who sent their form on time that they have not sat one.
      if (mineUnread()) { root.innerHTML = status; mountMineSignIn(root); return; }
      root.innerHTML = status +
        '<p class="nbme-note">This page is yours alone. The moment you send a form, it fills with ' +
        'your score, how you are moving form to form, and the eight systems and ten disciplines ' +
        'your Step 1 score report uses, weakest first, with a link back to the class that covers each one.</p>' +
        '<div class="nbme-ctas">' +
        '<a class="nbme-cta" href="nbme-sit.html"><span>Sit one with the timer</span>' + ARROW + '</a>' +
        (N.papers ? '<a class="nbme-cta is-quiet" href="' + N.papers + '" target="_blank" rel="noopener">' +
                    '<span>Open the NBME papers</span>' + ARROW + '</a>' : '') +
        '</div>';
      return;
    }

    var latest = series.length ? series[series.length - 1].v : null;
    var prev   = series.length > 1 ? series[series.length - 2].v : null;
    var delta  = (latest !== null && prev !== null) ? latest - prev : null;
    var unit   = anyScore ? '' : '%';

    var html = status + '<div class="stat-row">';
    if (latest !== null) {
      html += '<div class="stat is-now"><div class="stat-n">' + latest + unit + '</div>' +
              '<div class="stat-l">' + (anyScore ? 'Your latest NBME' : 'Correct on your latest form') + '</div></div>' +
              '<div class="stat"><div class="stat-n">' +
              (delta === null ? '&mdash;' : (delta > 0 ? '+' + delta : String(delta))) + (delta === null ? '' : unit) + '</div>' +
              '<div class="stat-l">' + (delta === null ? 'No earlier form yet' : 'Since the form before') + '</div></div>';
    }
    html += '<div class="stat"><div class="stat-n">' + satCount + '<span class="stat-of">/8</span></div>' +
            '<div class="stat-l">Sat so far</div></div></div>';

    var chart = nbmeTrendSvg(forms, series, anyScore ? (N.target || 196) : null, unit);
    if (chart) {
      html += '<h2 class="sec-h">' + (anyScore ? 'Your scores' : 'Your percent correct') + '</h2>' +
              '<div class="nbme-chart-wrap">' + chart + '</div>';
    }

    myCtx = { res: res, forms: forms };
    if (myPick && !nbmeSatForms(forms, res).some(function (f) { return f.id === myPick; })) {
      myPick = null;
    }
    html += '<div class="nbme-sysslot">' + nbmeSystemsBlock(res, forms, myPick) + '</div>';
    html += myMissesBlock(res, forms);

    root.innerHTML = html;
    mountMineSignIn(root);
  }

  // The questions they lost on their newest form, gathered under the system
  // each one belongs to. The topic rows above say how they did; this says
  // which items to go back and re-read, which is the part they can act on.
  function myMissesBlock(res, forms) {
    var N = window.NBME || {};
    var hit = null;
    for (var i = forms.length - 1; i >= 0; i--) {
      var r = res[forms[i].id];
      if (r && Array.isArray(r.wrong) && (N.map || {})[forms[i].id]) { hit = { f: forms[i], r: r }; break; }
    }
    if (!hit || !hit.r.wrong.length) return '';

    var map = N.map[hit.f.id] || [];
    var table = N.systems || {};
    var byId = {}; (window.BLOCKS || []).forEach(function (b) { byId[b.id] = b; });

    var groups = {};
    hit.r.wrong.map(Number).sort(function (a, b) { return a - b; }).forEach(function (q) {
      var sid = map[q - 1] || 'unmapped';
      if (!groups[sid]) groups[sid] = [];
      groups[sid].push(q);
    });

    var ids = Object.keys(groups).sort(function (a, b) { return groups[b].length - groups[a].length; });
    var html = '<h2 class="sec-h">Where you lost marks on NBME ' + hit.f.n + '</h2>' +
      '<p class="nbme-note">Your own question numbers, as the paper numbers them, heaviest section first. ' +
      'Open the form again and ' +
      'read these back before the corrections class reaches them.</p><div class="nbme-sys">';

    ids.forEach(function (sid) {
      var qs = groups[sid];
      var meta = table[sid] || {};
      var label = sid === 'unmapped' ? 'Not yet mapped to a section' : (meta.label || sid);
      var blocks = (meta.blocks || []).filter(function (b) { return byId[b]; });
      html += '<div class="nbme-sysrow">' +
        '<span class="nbme-sysname">' + esc(label) + '</span>' +
        '<span class="nbme-band">' + qs.length + ' question' + (qs.length === 1 ? '' : 's') + '</span>' +
        '<span class="nbme-say">' + byBlockLabel(qs) + '</span>';
      if (blocks.length) {
        html += '<span class="nbme-goto">Review ' + blocks.map(function (b) {
          return '<a class="nbme-gotolink" data-goto-block="' + byId[b].id + '" role="link" tabindex="0">' +
                 esc(byId[b].label) + '</a>';
        }).join(' &middot; ') + '</span>';
      }
      html += '</div>';
    });
    return html + '</div>';
  }

  function bindMyResults() {
    var root = document.querySelector('[data-results-root]');
    if (!root) return;
    function go(t) { activateTab('sessions'); setBlockView(t.dataset.gotoBlock); }
    root.addEventListener('click', function (e) {
      var p = e.target.closest('[data-pick-form]');
      if (p) {
        myPick = p.dataset.pickForm;
        var slot = root.querySelector('.nbme-sysslot');
        if (slot && myCtx) slot.innerHTML = nbmeSystemsBlock(myCtx.res, myCtx.forms, myPick);
        return;
      }
      var t = e.target.closest('[data-goto-block]');
      if (t) go(t);
    });
    root.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var t = e.target.closest('[data-goto-block]');
      if (t) { e.preventDefault(); go(t); }
    });
  }

  // The tutor entry in the nav. Removed from the DOM for everyone else, the
  // same treatment the NBME lock gives, so it is not reachable by keyboard
  // or by reading the page source.
  function applyTutorNav() {
    var el = document.querySelector('[data-tutor-only]');
    if (!el) return;
    var who = '';
    try {
      var sess = JSON.parse(localStorage.getItem('usmle.session.v2') || 'null');
      who = (sess && sess.email || '').toLowerCase();
    } catch (e) {}
    var list = ((window.NBME || {}).tutors || []).map(function (x) { return String(x).toLowerCase().trim(); });
    if (list.indexOf(who) === -1) {
      if (el.parentNode) el.parentNode.removeChild(el);
      return;
    }
    el.hidden = false;
  }

  function bindNbme() {
    var root = document.querySelector('[data-nbme-root]');
    if (!root) return;
    function go(t) { activateTab('sessions'); setBlockView(t.dataset.gotoBlock); }
    root.addEventListener('click', function (e) {
      var t = e.target.closest('[data-goto-block]');
      if (t) { go(t); return; }
      // Rendered after bindLauncher has run, so it needs delegation.
      var tab = e.target.closest('[data-goto-tab]');
      if (tab) activateTab(tab.dataset.gotoTab);
    });
    root.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var t = e.target.closest('[data-goto-block]');
      if (t) { e.preventDefault(); go(t); return; }
      var tab = e.target.closest('[data-goto-tab]');
      if (tab) { e.preventDefault(); activateTab(tab.dataset.gotoTab); }
    });
  }

  function bindLauncher() {
    document.querySelectorAll('[data-goto-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () { activateTab(btn.dataset.gotoTab); });
    });
  }

  function bindProgress() {
    var root = document.querySelector('[data-progress-root]');
    if (!root) return;
    root.addEventListener('click', function (e) {
      var t = e.target.closest('[data-goto-block]');
      if (!t) return;
      activateTab('sessions');
      setBlockView(t.dataset.gotoBlock);
    });
  }

  // Kept so older call sites and the tweaks panel keep working.
  function renderCalendar() { renderProgress(); }

  // ---------------- TABS ----------------
  // ---- NBME lock ---------------------------------------------------
  // One flag in data.js closes the whole phase off while it is being
  // built. Addresses in NBME.unlockFor still get through.
  function nbmeLocked() {
    var N = window.NBME || {};
    if (!N.locked) return false;
    var who = '';
    try {
      var s = JSON.parse(localStorage.getItem('usmle.session.v2') || 'null');
      who = (s && s.email || '').toLowerCase();
    } catch (e) {}
    return (N.unlockFor || []).map(String).map(function (x) {
      return x.toLowerCase();
    }).indexOf(who) === -1;
  }

  // ---------------- PHASES ----------------
  // Two courses behind one sign-in: Graham Steell, the taught course that
  // ran June to October, and Carey Coombs, the NBME phase. Landing on a
  // chooser instead of one long rail keeps a student in the one they came
  // for, and keeps the two sets of recordings from being mistaken for each
  // other. 'home' is the chooser itself and holds what belongs to neither.
  var PHASES = { home: 'Dashboard', gs: 'Graham Steell', nbme: 'Carey Coombs' };
  var phase = 'home';

  function setPhase(p, tabKey) {
    if (!PHASES[p]) p = 'home';
    // Assigned before activateTab runs, so the phase check in there sees the
    // new phase and does not call back into this.
    phase = p;
    document.querySelectorAll('.dash-tabs [data-phase]').forEach(function (el) {
      el.hidden = el.dataset.phase !== p || el.dataset.gated === '1';
    });
    var label = document.querySelector('[data-nav-label]');
    if (label) { label.textContent = p === 'home' ? '' : PHASES[p]; label.hidden = p === 'home'; }
    var back = document.querySelector('[data-go-home]');
    if (back) back.hidden = p === 'home';
    var first = document.querySelector('.dash-tabs [data-phase="' + p + '"][data-tab]:not([hidden])');
    activateTab(tabKey || (first && first.dataset.tab) || 'about');
    window.scrollTo(0, 0);
  }

  function activateTab(key) {
    var el = document.querySelector('[data-tab="' + key + '"]');
    // A deep link from inside one phase to a tab in another, or a reload on a
    // tab whose rail is not up, moves the rail first.
    if (el && el.dataset.phase && el.dataset.phase !== phase) { setPhase(el.dataset.phase, key); return; }
    document.querySelectorAll('[data-tab]').forEach(t => t.classList.toggle('active', t.dataset.tab === key));
    document.querySelectorAll('.panel').forEach(p => p.classList.toggle('active', p.dataset.panel === key));
    if (key === 'sessions')   { currentBlockView = 'all'; renderSessions(); }
    // Re-render on entry so a tab left open overnight rolls onto the new day.
    if (key === 'about')      { renderPlan(); paintTiles(); }
    if (key === 'progress')   renderProgress();
    if (key === 'nbme')       { renderNbmeJoin(); renderNBME(); }
    if (key === 'results')    renderMyResults();
    if (key === 'nbmeclasses') renderNbmeClasses();
  }

  // Who may see the NBME phase at all. It is a separate monthly
  // subscription, so this is an opt-in read from the allowlist, plus the
  // tutors, plus whatever the phase-wide lock says.
  function nbmeEntitled() {
    var who = '';
    try {
      var s = JSON.parse(localStorage.getItem('usmle.session.v2') || 'null');
      who = (s && s.email || '').toLowerCase();
    } catch (e) {}
    var tutors = ((window.NBME || {}).tutors || []).map(function (x) { return String(x).toLowerCase(); });
    if (tutors.indexOf(who) !== -1) return true;
    return studentNbme();
  }

  // Two passes. The first runs against whatever allowlist copy the device
  // already held, so it hides rather than deletes: a student whose November
  // payment landed while they were signed in would otherwise have the phase
  // torn out of the page before the fresh list arrived. The second, after
  // the fetch settles, is final and takes it out of the DOM, where it cannot
  // be reached by keyboard, by a stale hash, or by reading the source.
  function applyNbmeGate(final) {
    var ok = !nbmeLocked() && nbmeEntitled();
    document.querySelectorAll('[data-phase="nbme"], [data-tile="nbme"]').forEach(function (el) {
      if (ok) {
        delete el.dataset.gated;
        // The rail's own visibility belongs to setPhase; anything else that
        // was hidden waiting on this answer, the tile, comes back now.
        if (!el.closest('.dash-tabs')) el.hidden = false;
        return;
      }
      if (final && el.parentNode) { el.parentNode.removeChild(el); return; }
      el.dataset.gated = '1';
      el.hidden = true;
    });
    // The sign goes up only on the final pass. On the first, run against
    // whatever allowlist copy the device already held, an entitled student
    // with a stale cache would see it flash before being told it was wrong.
    var shut = document.querySelector('[data-nbme-closed]');
    if (shut && (final || ok)) shut.hidden = ok;
    if (!ok && phase === 'nbme') setPhase('home');
    else if (ok && phase !== 'home') setPhase(phase);
  }

  function bindTabs() {
    document.querySelectorAll('[data-tab]').forEach(tab => {
      tab.addEventListener('click', () => activateTab(tab.dataset.tab));
    });
    document.querySelectorAll('[data-open-phase]').forEach(function (tile) {
      tile.addEventListener('click', function () { setPhase(tile.dataset.openPhase); });
    });
    var back = document.querySelector('[data-go-home]');
    if (back) back.addEventListener('click', function () { setPhase('home'); });
  }

  // What each door is worth, counted rather than claimed.
  function paintTiles() {
    var gs = document.querySelector('[data-tile-meta="gs"]');
    if (gs) {
      var blocks = window.BLOCKS || [], recs = 0;
      blocks.forEach(function (b) {
        (b.subBlocks || []).forEach(function (s) { recs += (s.recordings || []).length; });
      });
      gs.textContent = blocks.length + ' systems, ' + recs + ' recordings';
    }
    var nb = document.querySelector('[data-tile-meta="nbme"]');
    if (nb) {
      var N = window.NBME || {}, forms = N.forms || [];
      var res = nbmeResults();
      var sat = forms.filter(function (f) { return !!res[f.id]; }).length;
      nb.textContent = forms.length + ' forms, ' + (sat ? sat + ' sat so far' : 'none sat yet');
    }
  }

  // ---------------- NBME CORRECTIONS RECORDINGS ----------------
  // The other half of the phase: the week of classes after each form. Kept
  // apart from the Graham Steell recordings because they are a different
  // course taught against a different thing, and mixing them would bury
  // sixteen systems under eight weeks of corrections.
  // The join links at the top of the Carey Coombs panel. Each student's
  // Zoom registration link is personal to them, so these come off their own
  // allowlist entry and never from a shared constant.
  function renderNbmeJoin() {
    var root = document.querySelector('[data-nbme-join]');
    if (!root) return;
    var links = studentNbmeZoom();
    var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
      '<line x1="5" y1="12" x2="19" y2="12"/>' +
      '<polyline points="12 5 19 12 12 19"/></svg>';
    if (!links || !links.length) {
      // Say so rather than render nothing. A panel that is simply missing
      // the join buttons reads as a broken page, and the first student it
      // happens to will report it as a fault instead of asking for a link.
      root.innerHTML = '<p class="nbme-note">Your join links for the daily ' +
        'class are not on your account yet. Message Allan and they go on ' +
        'the same day.</p>';
      return;
    }
    var html = '<p class="nbme-note">Your own links for the daily class. ' +
      'They are issued to you by name, so please do not forward them.</p>' +
      '<div class="nbme-ctas">';
    links.forEach(function (l, i) {
      html += '<a class="nbme-cta' + (i ? ' is-quiet' : '') + '" href="' +
        esc(l.url) + '" target="_blank" rel="noopener"><span>' +
        esc(l.label) + '</span>' + ARROW + '</a>';
    });
    root.innerHTML = html + '</div>';
  }

  function renderNbmeClasses() {
    var root = document.querySelector('[data-nbme-classes-root]');
    if (!root) return;
    if (studentRecordingsPaused()) {
      root.innerHTML = '<p class="ncl-empty">Your recordings are paused at the moment. Message Allan and they come straight back.</p>';
      return;
    }
    var N = window.NBME || {}, forms = N.forms || [], all = N.classes || {};
    var now = window.getNow();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
    function rowHtml(r) {
      return '<a class="ncl-row" href="' + esc(r.url) + '" target="_blank" rel="noopener">' +
        '<span class="ncl-title">' + esc(r.title) + '</span>' +
        '<span class="ncl-date">' + (r.date ? nbmeDayLabel(r.date) : '') + '</span>' +
        '<span class="ncl-go">' + ARROW + '</span>' +
      '</a>';
    }

    // A student who joined the phase partway through sees the corrections
    // classes from their own start date onward. The orientation is deliberately
    // exempt: it carries no date because it is not a corrections class, it is
    // how the phase works, and somebody joining in month two needs it as much
    // as anybody who was here on day one.
    var since = studentNbmeFrom();
    function mine(r) { return !since || !r.date || r.date >= since; }

    var html = '';
    // The phase's own class first. It is not a corrections week, so it
    // is not in the loop below and it does not wait for a date.
    var intro = N.orientation || [];
    if (intro.length) {
      html += '<section class="ncl-form">' +
        '<div class="ncl-head">' +
          '<span class="ncl-n">Start here</span>' +
          '<span class="ncl-when">Before the first form</span>' +
        '</div>';
      intro.forEach(function (r) { html += rowHtml(r); });
      html += '</section>';
    }

    forms.forEach(function (f) {
      var rows = (all[f.id] || []).filter(mine);
      // A week that ran its course before this student joined the phase is not
      // a gap in their list, so it is left out rather than shown empty.
      if (since && f.week[1] < since && !rows.length) return;
      // A week that has not started is not a missing recording, so it stays
      // off the list until there is something to say about it.
      if (!rows.length && parseYMD(f.week[0]) > today) return;
      html += '<section class="ncl-form">' +
        '<div class="ncl-head">' +
          '<span class="ncl-n">NBME ' + f.n + '</span>' +
          '<span class="ncl-when">' + nbmeDayLabel(f.week[0]) + ' to ' + nbmeDayLabel(f.week[1]) + '</span>' +
        '</div>';
      if (!rows.length) {
        html += '<p class="ncl-empty">This week is running. Each class goes up here after it is taught.</p>';
      } else {
        rows.forEach(function (r) { html += rowHtml(r); });
      }
      html += '</section>';
    });
    if (!html) {
      html = '<p class="ncl-empty">Nothing here yet. The first week of corrections starts ' +
             (forms.length ? nbmeDayLabel(forms[0].week[0]) : 'soon') + '.</p>';
    }
    root.innerHTML = html;
  }

  // ---------------- Jump to a day from Sessions or Schedule ----------------
  function jumpToSession(idx) {
    if (!Number.isInteger(idx) || idx < 0 || idx >= window.SESSIONS.length) return;
    const session = window.SESSIONS[idx];
    // The Today panel was retired. Day clicks now deep-link into the Sessions
    // hierarchy: find the block + sub-block whose days[] holds this day and open it.
    let view = 'all';
    (window.BLOCKS || []).some(b =>
      (b.subBlocks || []).some(sb => {
        if ((sb.days || []).includes(session.day)) { view = b.id + '/' + sb.id; return true; }
        return false;
      })
    );
    document.querySelectorAll('[data-tab]').forEach(t => t.classList.toggle('active', t.dataset.tab === 'sessions'));
    document.querySelectorAll('.panel').forEach(p => p.classList.toggle('active', p.dataset.panel === 'sessions'));
    setBlockView(view);
    const panel = document.querySelector('[data-panel="sessions"]');
    if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function bindDayJumps() {
    // Sessions panel is handled in bindBlocksRoot (delegated on the new container).
    [['schedule', '[data-session-idx]']].forEach(([panelKey, selector]) => {
      const panel = document.querySelector(`[data-panel="${panelKey}"]`);
      if (!panel) return;
      panel.addEventListener('click', e => {
        const target = e.target.closest(selector);
        if (!target) return;
        if (e.target.closest('[data-filter]')) return; // don't hijack filter pills
        const idx = parseInt(target.dataset.sessionIdx, 10);
        if (Number.isInteger(idx)) jumpToSession(idx);
      });
      panel.addEventListener('keydown', e => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const target = e.target.closest(selector);
        if (!target) return;
        e.preventDefault();
        const idx = parseInt(target.dataset.sessionIdx, 10);
        if (Number.isInteger(idx)) jumpToSession(idx);
      });
    });
  }

  // ---------------- USER MENU ----------------
  function bindUserMenu() {
    const chip = document.querySelector('.user-chip');
    const menu = document.querySelector('.user-menu');
    if (!chip || !menu) return;
    chip.addEventListener('click', e => {
      e.stopPropagation();
      menu.classList.toggle('open');
    });
    document.addEventListener('click', () => menu.classList.remove('open'));
  }

  // ---------------- Wire chip + action links ----------------
  function wireLinks() {
    const L = window.LINKS;
    // Each student gets their own Zoom join link when we have one, so the
    // button drops them straight into the class instead of the registration
    // form. Falls back to the shared registration URL for anyone not yet
    // registered. Same live-allowlist-then-session lookup as the access gates,
    // so a link added today works on their next load without a re-login.
    const personalZoom = studentZoomLink();
    // In the NBME phase a student has two classes a day, on two different
    // meetings, and the sidebar has one button. It was still pointing at the
    // Graham Steell teaching link while the countdown beside it named the
    // 5.00 am NBME class, so anyone who clicked it landed in the wrong room.
    // Guessing which session they are in would send the other half astray,
    // so when a student is carrying NBME links the button stops guessing and
    // opens Carey Coombs, where both are listed with their times. Everyone
    // else keeps the straight-to-Zoom button they have had since June.
    const nbmeLinks = studentNbmeZoom();
    document.querySelectorAll('[data-link="zoom"]').forEach(a => {
      if (nbmeLinks && nbmeLinks.length) {
        a.href = '#';
        a.removeAttribute('target');
        a.setAttribute('data-personal', '');
        const t = Array.prototype.find.call(a.childNodes, n =>
          n.nodeType === 3 && n.textContent.trim());
        if (t) t.textContent = 'Your class links';
        a.addEventListener('click', e => { e.preventDefault(); setPhase('nbme'); });
        return;
      }
      a.href = personalZoom || L.zoom;
      if (personalZoom) a.setAttribute('data-personal', '');
    });
    document.querySelectorAll('[data-link="whatsapp"]').forEach(a => a.href = L.whatsapp);
    document.querySelectorAll('[data-link="ics"]').forEach(a => a.href = L.ics);
    document.querySelectorAll('[data-link="calendly"]').forEach(a => a.href = L.calendly);
    // Allan himself, not the class group. The one place this is used is the
    // note for a student who is not on the NBME phase, and that conversation
    // is a private one about their own account.
    var cfg = (typeof USMLE_CONFIG !== 'undefined' ? USMLE_CONFIG : {}) || {};
    document.querySelectorAll('[data-link="allan"]').forEach(a => {
      a.href = cfg.WHATSAPP_ALLAN_URL || L.whatsapp;
    });
  }

  // ---------------- Prev/Next session navigation on the Today panel ----------------
  // Click delegation so we don't have to rebind after every renderToday.
  function bindAdjacentNav() {
    const root = document.querySelector('[data-panel="today"]');
    if (!root) return;
    root.addEventListener('click', e => {
      const card = e.target.closest('[data-prev-card], [data-next-card]');
      const back = e.target.closest('[data-back-to-today]');
      if (back) {
        e.preventDefault();
        window.DASH_SELECTED_IDX = null;
        renderToday();
        root.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (!card) return;
      const idxStr = card.dataset.sessionIdx;
      if (!idxStr) return;
      e.preventDefault();
      const idx = parseInt(idxStr, 10);
      if (Number.isInteger(idx) && idx >= 0 && idx < window.SESSIONS.length) {
        window.DASH_SELECTED_IDX = idx;
        renderToday();
        root.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // Expose for tweaks panel re-rendering
  window.__dashRerender = function () {
    renderSessions();
    renderCalendar();
    paintSideRail();
  };

  document.addEventListener('DOMContentLoaded', () => {
    wireLinks();
    paintWelcome();
    applyNbmeGate(false);
    applyTutorNav();
    renderPlan();
    paintTiles();
    bindTabs();
    // Normalise the rail from markup. applyTutorNav has just un-hidden the
    // Cohort link, which belongs to the NBME rail, so the chooser has to be
    // asserted rather than assumed.
    setPhase('home');
    bindBlocksRoot();
    bindProgress();
    bindNbme();
    bindMyResults();
    bindLauncher();
    bindUserMenu();
    bindDayJumps();
    renderSessions();
    renderCalendar();
    // Side rail: instructor presence. Repaint every
    // 30s so the presence state flips live as class start/end times pass.
    paintSideRail();
    setInterval(paintSideRail, 30000);
    paintCountdown();
    setInterval(paintCountdown, 1000);

    // The first pass above ran against whatever allowlist copy the device
    // already held. Once the fresh copy lands, apply it: the Zoom button picks
    // up a corrected personal link and the recording gates any changed access,
    // without the student needing to sign out and in.
    if (typeof USMLE_AUTH !== 'undefined' && USMLE_AUTH.ready && typeof USMLE_AUTH.ready.then === 'function') {
      USMLE_AUTH.ready.then(() => {
        wireLinks();
        renderSessions();
        // Final word on the NBME phase, now that the live allowlist is in.
        applyNbmeGate(true);
        paintTiles();
      }).catch(() => {});
    }
  });
})();
