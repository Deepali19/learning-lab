/* Browser-only progress helper shared by the home page and project pages. */
(function () {
  function canonicalSlug(slug) {
    // Older project pages used "All ages-" while the registry uses "grade2-".
    return String(slug || "").replace(/^All ages-/, "grade2-");
  }
  function legacyKey(slug) {
    return "lab-progress:All ages-" + String(slug || "").replace(/^grade2-/, "");
  }
  window.Progress = {
    key(slug) { return "lab-progress:" + canonicalSlug(slug); },
    get(slug) {
      const key = this.key(slug);
      try {
        const current = localStorage.getItem(key);
        if (current) return JSON.parse(current) || { done: [] };
        const oldKey = legacyKey(slug);
        const legacy = localStorage.getItem(oldKey);
        if (legacy) {
          const parsed = JSON.parse(legacy) || { done: [] };
          localStorage.setItem(key, JSON.stringify(parsed));
          localStorage.removeItem(oldKey);
          return parsed;
        }
        return { done: [] };
      } catch (e) { return { done: [] }; }
    },
    save(slug, data) {
      try {
        data.updated = new Date().toISOString();
        localStorage.setItem(this.key(slug), JSON.stringify(data));
      } catch (e) { /* Storage may be unavailable in restricted contexts. */ }
    },
    toggle(slug, stepIndex) {
      const progress = this.get(slug);
      const index = progress.done.indexOf(stepIndex);
      if (index >= 0) progress.done.splice(index, 1);
      else progress.done.push(stepIndex);
      this.save(slug, progress);
      return progress;
    },
    setLast(slug, stepIndex) {
      const progress = this.get(slug);
      progress.last = stepIndex;
      this.save(slug, progress);
    },
    reset(slug) {
      try {
        localStorage.removeItem(this.key(slug));
        localStorage.removeItem(legacyKey(slug));
      } catch (e) { /* Ignore unavailable storage. */ }
    }
  };
})();
