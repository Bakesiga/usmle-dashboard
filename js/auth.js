/* Google Sign-In + per-student track allowlist.
 * The allowlist lives in data/allowlist.json. Each student has tracks: a subset of ["step1","step2"].
 */
const USMLE_AUTH = (() => {
  const SESSION_KEY = "usmle.session.v2";
  const ALLOW_CACHE_KEY = "usmle.allowlist.v2";

  function decodeJWT(token) {
    const payload = token.split(".")[1];
    const padded = payload.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(decodeURIComponent(escape(atob(padded))));
  }

  // Per-block recording rules. Two forms are accepted:
  //   { heme: { from: "Platelet disorders" } }  everything from that recording
  //                                             onward, including ones added later
  //   { heme: ["Platelet disorders"] }          only titles matching the list
  // Prefer the "from" form for a student who joined mid-block and stays on:
  // it needs no upkeep as new classes are appended.
  function normalizeOnlyRecordings(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const out = {};
    Object.keys(raw).forEach((blockId) => {
      const rule = raw[blockId];
      if (Array.isArray(rule)) {
        const list = rule.map((t) => String(t).trim()).filter(Boolean);
        if (list.length) out[blockId] = list;
      } else if (rule && typeof rule === "object" && rule.from) {
        const from = String(rule.from).trim();
        if (from) out[blockId] = { from: from };
      }
    });
    return Object.keys(out).length ? out : null;
  }

  // Optional whole-block lock, by block id: ["cvs"]. Every recording in a
  // listed block is locked regardless of accessFrom, and the block tile shows
  // as locked. Used when a student is entitled to the cohort but not to one
  // particular block.
  function normalizeLockedBlocks(raw) {
    if (!Array.isArray(raw)) return null;
    const list = raw.map((b) => String(b).trim()).filter(Boolean);
    return list.length ? list : null;
  }

  // The student's own join links for the NBME phase, one per sitting:
  //   "nbmeZoom": [{ "label": "Afternoon class", "url": "https://..." }]
  // A Zoom registration link is issued to one person, so these cannot be
  // shared across the class the way a single meeting URL can, and they are
  // kept apart from zoomLink, which is the taught course's one door.
  // An entry without a url is dropped rather than rendered as a dead button.
  function normalizeNbmeZoom(raw) {
    if (!Array.isArray(raw)) return null;
    const out = raw.map((x) => ({
      label: String((x && x.label) || "Class").trim(),
      url: String((x && x.url) || "").trim(),
    })).filter((x) => /^https?:\/\//i.test(x.url)).slice(0, 4);
    return out.length ? out : null;
  }

  function normalizeAllowlist(json) {
    // Accept v2 ({students:[{email,tracks}]}) or legacy v1 ({emails:[]}, gives all tracks)
    if (Array.isArray(json.students)) {
      return json.students.map((s) => ({
        email: String(s.email || "").toLowerCase().trim(),
        tracks: Array.isArray(s.tracks) && s.tracks.length ? s.tracks : ["step1", "step2"],
        // Optional join-date gate. null => full back-access.
        accessFrom: s.accessFrom ? String(s.accessFrom).trim() : null,
        // Optional end-date gate (YYYY-MM-DD, inclusive). A recording with a
        // "date" past this is locked, regardless of block. Recordings without
        // a "date" field fall back to their block's start date, which is safe
        // for any block that closed out well before the cutoff. null => no
        // upper bound.
        accessUntil: s.accessUntil ? String(s.accessUntil).trim() : null,
        // Optional per-recording gate, keyed by block id:
        //   { heme: ["Platelet disorders"] }
        // Inside a listed block, only recordings whose title contains one of
        // the substrings unlock. Blocks absent from the map are governed by
        // accessFrom alone, so a partial entitlement in one block never leaks
        // out and locks the student out of later blocks. null => no filter.
        onlyRecordings: normalizeOnlyRecordings(s.onlyRecordings),
        // Optional whole-block lock. null => nothing locked.
        lockedBlocks: normalizeLockedBlocks(s.lockedBlocks),
        // Personal Zoom join link from that student's own registration. When
        // present the dashboard's Join button uses it instead of the shared
        // registration URL, so they go straight into the class.
        zoomLink: typeof s.zoomLink === "string" && s.zoomLink ? s.zoomLink.trim() : null,
        // Account-wide recording pause. true => every block's recordings are
        // locked, including blocks added later, while the rest of the
        // dashboard stays visible. Use for a lapsed subscription.
        recordingsPaused: s.recordingsPaused === true,
        // The NBME phase (Carey Coombs) is paid for by the month and sits
        // behind its own gate: only a student with a November payment on the
        // tracker gets it. Absent means no, so a new entry is out until it is
        // paid for, and the same flag drives who the corrections recordings
        // are shared with. Tutors are let in by data.js, not by this.
        nbme: s.nbme === true,
        // Optional start date for the NBME phase, independent of accessFrom.
        // accessFrom cannot do this job: it locks every teaching block that
        // started before it, so putting it on a student who already owns the
        // whole Graham Steell archive would take that archive away. A student
        // who joins the corrections phase late carries nbmeFrom instead, and
        // sees only the corrections classes taught on or after that date.
        // null => the whole phase, which is what a founding member has.
        nbmeFrom: s.nbmeFrom ? String(s.nbmeFrom).trim() : null,
        nbmeZoom: normalizeNbmeZoom(s.nbmeZoom),
      }));
    }
    if (Array.isArray(json.emails)) {
      return json.emails.map((e) => ({ email: String(e).toLowerCase().trim(), tracks: ["step1", "step2"], accessFrom: null, accessUntil: null, onlyRecordings: null, lockedBlocks: null, recordingsPaused: false, zoomLink: null, nbme: false, nbmeFrom: null, nbmeZoom: null }));
    }
    return [];
  }

  async function loadAllowlist() {
    try {
      const res = await fetch(USMLE_CONFIG.DATA.allowlist, { cache: "no-store" });
      if (!res.ok) throw new Error("allowlist fetch failed");
      const json = await res.json();
      const students = normalizeAllowlist(json);
      sessionStorage.setItem(ALLOW_CACHE_KEY, JSON.stringify(students));
      return students;
    } catch (e) {
      const cached = sessionStorage.getItem(ALLOW_CACHE_KEY);
      return cached ? JSON.parse(cached) : [];
    }
  }

  function lookup(email) {
    const cached = sessionStorage.getItem(ALLOW_CACHE_KEY);
    const students = cached ? JSON.parse(cached) : [];
    const e = email.toLowerCase().trim();
    return students.find((s) => s.email === e) || null;
  }

  function handleCredential(jwt) {
    let claims;
    try {
      claims = decodeJWT(jwt);
    } catch (e) {
      return { ok: false, error: "Could not read your Google credential. Try again." };
    }
    if (!claims.email_verified) {
      return { ok: false, error: "Your Google email is not verified." };
    }
    const entry = lookup(claims.email);
    if (!entry) {
      return { ok: false, error: `${claims.email} is not on the class allowlist. Message Allan to be added.` };
    }
    const session = {
      email: entry.email,
      tracks: entry.tracks,
      accessFrom: entry.accessFrom || null,
      accessUntil: entry.accessUntil || null,
      onlyRecordings: entry.onlyRecordings || null,
      lockedBlocks: entry.lockedBlocks || null,
      recordingsPaused: entry.recordingsPaused === true,
      zoomLink: entry.zoomLink || null,
      nbme: entry.nbme === true,
      nbmeFrom: entry.nbmeFrom || null,
      nbmeZoom: entry.nbmeZoom || null,
      name: claims.name || entry.email,
      picture: claims.picture || "",
      signedInAt: Date.now(),
      // The raw Google credential, kept so a page can prove to our own
      // reader which student is asking without ever holding a shared key.
      // The reader hands back that student's NBME results and no one
      // else's. Google signs it, so it cannot be edited into someone
      // else's address, and it expires after about an hour: see idToken().
      idToken: jwt,
      idTokenExp: typeof claims.exp === "number" ? claims.exp : null,
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { ok: true, session };
  }

  // A credential that is still valid, or null. Google's expire after about
  // an hour, and the reader rejects a stale one; returning null instead lets
  // the page ask for a fresh sign-in rather than show an error.
  function idToken() {
    const s = getSession();
    if (!s || !s.idToken) return null;
    if (typeof s.idTokenExp === "number" && Date.now() > (s.idTokenExp - 30) * 1000) return null;
    return s.idToken;
  }

  function getSession() {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }

  function signOut() {
    localStorage.removeItem(SESSION_KEY);
    if (window.google && google.accounts && google.accounts.id) {
      try { google.accounts.id.disableAutoSelect(); } catch (e) {}
    }
    // Sign-out lands on the public home page; sign-in page is for re-entry only.
    location.replace("index.html");
  }

  function requireSession() {
    const s = getSession();
    if (!s) { location.replace("signin.html"); return null; }
    return s;
  }

  // After the fresh allowlist arrives, refresh the stored session from it so the
  // session fallback never carries stale access fields or an old Zoom link. A
  // device that signed in before a fix was pushed would otherwise keep the old
  // values until the student signed out and back in.
  function syncSessionFromAllowlist(students) {
    try {
      const s = getSession();
      if (!s || !Array.isArray(students)) return;
      const live = students.find((x) => x.email === s.email);
      // Taken off the allowlist: end the session instead of letting a stale
      // localStorage entry keep the dashboard open indefinitely. Removal
      // otherwise only blocks a fresh sign-in. Guarded on a non-empty list,
      // because loadAllowlist returns [] when the fetch failed with nothing
      // cached, and that must never sign the whole class out.
      if (!live) {
        if (students.length) signOut();
        return;
      }
      const next = Object.assign({}, s, {
        tracks: live.tracks,
        accessFrom: live.accessFrom || null,
        accessUntil: live.accessUntil || null,
        onlyRecordings: live.onlyRecordings || null,
        lockedBlocks: live.lockedBlocks || null,
        recordingsPaused: live.recordingsPaused === true,
        zoomLink: live.zoomLink || null,
        nbme: live.nbme === true,
        nbmeFrom: live.nbmeFrom || null,
        nbmeZoom: live.nbmeZoom || null,
      });
      if (JSON.stringify(next) !== JSON.stringify(s)) localStorage.setItem(SESSION_KEY, JSON.stringify(next));
    } catch (e) {}
  }

  const ready = loadAllowlist().then((students) => { syncSessionFromAllowlist(students); return students; });

  return { handleCredential, getSession, idToken, signOut, requireSession, loadAllowlist, ready };
})();
