/* Anonymous totals, shared by the app and the reels page, e.g. "sets finished: 41". No names, ids or cookies are sent. Set COUNTER to "" to switch off. */
const COUNTER = "https://abacus.jasoncameron.dev/hit/gyan-scroll-8318/";
const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function counts(get, save) { // get: the saved progress, save: write it back
  let mine = false; try { mine = !!localStorage.getItem("gyan-scroll-owner"); } catch (e) {} // set on the totals page, so your own visits stay out
  const counting = COUNTER && !mine && !window.PREVIEW && location.protocol === "https:" && !navigator.globalPrivacyControl && navigator.doNotTrack !== "1";
  const count = key => { if (counting) fetch(COUNTER + key, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", keepalive: true }).catch(() => {}); };
  const countOnce = (key, every) => { // every: "day" = once a day on this device, "ever" = once on this device
    const S = get(), stamp = every === "day" ? today() : "ever"; if (S.hits[key] === stamp) return; S.hits[key] = stamp; save(); count(key);
  };
  const countVisit = () => {
    const S = get(), d = today(), since = x => Math.round((new Date(d + "T12:00") - new Date(x + "T12:00")) / 864e5); if (S.hits.visits === d) return;
    if (!S.first) { S.first = d; countOnce("people", "ever"); }
    countOnce("visits", "day"); count("visits-" + d);
    const age = since(S.first);
    if (age === 1) countOnce("back-next-day", "ever");
    if (age >= 7 && age <= 13) countOnce("back-next-week", "ever");
    if (S.fin && since(S.fin) === 1) countOnce("finback-" + S.fin, "ever"); // of the people who first finished a set that day, who came back the next
  };
  return { count, countOnce, countVisit };
}
