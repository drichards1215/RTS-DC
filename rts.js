/* Shared helpers for every page: Roman numerals, statue ids,
   Quest progress (saved only in this browser) and the phone menu. */
window.RTS = {
  STORE_KEY: "rts-badges",

  // 42 -> "XLII"
  roman(n) {
    const map = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],
                 [50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
    let out = "";
    for (const [v, s] of map) while (n >= v) { out += s; n -= v; }
    return out;
  },

  // Same id the statue pages use, e.g. "Andrew Jackson" -> "andrew-jackson"
  slug(item) {
    if (item.page) return item.page.split("/").pop().replace(/\.html$/, "");
    return item.title.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  },

  progress() {
    try { return JSON.parse(localStorage.getItem(this.STORE_KEY)) || {}; } catch { return {}; }
  },

  // "" (not visited), "visited" or "badge": also the stamp's CSS class
  stampState(item, progress) {
    const p = progress[this.slug(item)] || {};
    return p.visited && p.quizPassed ? "badge" : p.visited ? "visited" : "";
  }
};

// Close the phone "More" menu when tapping anywhere else
document.addEventListener("click", e => {
  document.querySelectorAll("details.tab-more[open]").forEach(d => {
    if (!d.contains(e.target)) d.removeAttribute("open");
  });
});
