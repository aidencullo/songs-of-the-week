(function () {
  const weeks = (typeof WEEKS !== "undefined" ? WEEKS : []).slice();

  const currentEl = document.getElementById("current");
  const listEl = document.getElementById("week-list");
  const countEl = document.getElementById("count");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseDate(dateStr) {
    const d = new Date(dateStr + "T00:00:00");
    return isNaN(d.getTime()) ? null : d;
  }

  function formatWeek(dateStr) {
    const d = parseDate(dateStr);
    if (!d) return dateStr;
    return d.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  }

  function startOfWeek(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const day = d.getDay(); // 0 Sun ... 6 Sat
    const diff = (day === 0 ? -6 : 1) - day; // Monday start
    d.setDate(d.getDate() + diff);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function sameWeek(a, b) {
    return startOfWeek(a).getTime() === startOfWeek(b).getTime();
  }

  function isCurrentWeek(entry) {
    const d = parseDate(entry.weekOf);
    if (!d) return false;
    return sameWeek(d, new Date());
  }

  function getDefaultIndex() {
    // Prefer an entry that falls in the current calendar week.
    const idx = weeks.findIndex(isCurrentWeek);
    if (idx !== -1) return idx;
    // Otherwise pick the most recent entry that is not in the future.
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const idxPast = weeks.findIndex(function (w) {
      const d = parseDate(w.weekOf);
      return d && d.getTime() <= today.getTime();
    });
    if (idxPast !== -1) return idxPast;
    return 0;
  }

  function linkLabel(url) {
    try {
      const u = new URL(url);
      if (u.hostname.includes("youtube.com") || u.hostname.includes("youtu.be")) return "YouTube";
      if (u.hostname.includes("spotify.com")) return "Spotify";
      if (u.hostname.includes("soundcloud.com")) return "SoundCloud";
      if (u.hostname.includes("bandcamp.com")) return "Bandcamp";
      if (u.hostname.includes("apple.com") || u.hostname.includes("music.apple")) return "Apple Music";
      if (u.hostname.includes("deezer.com")) return "Deezer";
      return "Listen";
    } catch (e) {
      return "Listen";
    }
  }

  function renderLinks(entry) {
    const links = Array.isArray(entry.links) && entry.links.length
      ? entry.links
      : (entry.url ? [{ label: linkLabel(entry.url), url: entry.url }] : []);
    if (!links.length) return "";
    return '<div class="song-links">' + links.map(function (l) {
      const label = l.label || linkLabel(l.url);
      return '<a href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(label) + ' &nearr;</a>';
    }).join('') + '</div>';
  }

  let selectedIndex = getDefaultIndex();

  function weekLabel(entry, index) {
    if (isCurrentWeek(entry)) return "This Week";
    if (index === selectedIndex) return "Selected Week";
    return "Week of";
  }

  function metaLabel(entry) {
    if (isCurrentWeek(entry)) return "This Week";
    // Show relative position for saved weeks
    return "Saved Week";
  }

  function renderCurrent(entry, index) {
    if (!entry) {
      currentEl.innerHTML = '<p class="empty">No song picked yet. Add one to <code>weeks.js</code>.</p>';
      return;
    }
    const vibeText = entry.vibe || entry.note || "";
    const vibe = vibeText
      ? '<p class="song-note"><span class="vibe-label">Vibe</span>' + escapeHtml(vibeText) + '</p>'
      : "";
    const links = renderLinks(entry);
    const image = entry.image
      ? '<a class="cover-link" href="' + escapeHtml(entry.url || "#") + '" target="_blank" rel="noopener noreferrer">' +
          '<img class="cover" src="' + escapeHtml(entry.image) + '" alt="' + escapeHtml(entry.title) + ' cover" loading="lazy">' +
        '</a>'
      : "";
    const badge = isCurrentWeek(entry) ? "This Week" : "Saved Week";

    currentEl.innerHTML =
      '<article class="week-card current-card">' +
        '<div class="week-card-inner">' +
          (image ? '<div class="cover-wrap">' + image + '</div>' : '') +
          '<div class="week-card-body">' +
            '<div class="week-meta">' +
              '<span class="week-label">' + escapeHtml(badge) + '</span>' +
              '<span class="week-date">Week of ' + escapeHtml(formatWeek(entry.weekOf)) + '</span>' +
            '</div>' +
            '<h2 class="song-title">' + escapeHtml(entry.title) + '</h2>' +
            '<p class="song-artist">' + escapeHtml(entry.artist) + '</p>' +
            vibe +
            links +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderList(entries) {
    if (!entries.length) {
      listEl.innerHTML = '<li class="empty">No weeks saved yet.</li>';
      return;
    }
    listEl.innerHTML = entries
      .map(function (entry, index) {
        const url = entry.url
          ? '<a class="row-link" href="' + escapeHtml(entry.url) + '" target="_blank" rel="noopener noreferrer" data-no-select="true">' + escapeHtml(linkLabel(entry.url)) + ' &nearr;</a>'
          : "";
        const vibe = (entry.vibe || entry.note) ? '<div class="week-row-vibe">' + escapeHtml(entry.vibe || entry.note) + '</div>' : '';
        const thumb = entry.image
          ? '<img class="row-thumb" src="' + escapeHtml(entry.image) + '" alt="" loading="lazy">'
          : '<div class="row-thumb row-thumb-empty"></div>';
        const active = index === selectedIndex ? " is-active" : "";
        const currentTag = isCurrentWeek(entry) ? '<span class="row-tag">This week</span>' : '';
        return (
          '<li class="week-row' + active + '" data-index="' + index + '" tabindex="0" role="button" aria-pressed="' + (index === selectedIndex) + '" aria-label="Show week of ' + escapeHtml(formatWeek(entry.weekOf)) + '">' +
            '<div class="week-row-main">' +
              thumb +
              '<div class="week-row-date">' +
                '<span class="week-row-num">Week of ' + escapeHtml(formatWeek(entry.weekOf)) + '</span>' +
                currentTag +
              '</div>' +
              '<div class="week-row-song">' +
                '<div class="week-row-songline">' +
                  '<span class="week-row-title">' + escapeHtml(entry.title) + '</span>' +
                  '<span class="week-row-artist">' + escapeHtml(entry.artist) + '</span>' +
                '</div>' +
                vibe +
              '</div>' +
            '</div>' +
            '<div class="week-row-link">' + url + '</div>' +
          '</li>'
        );
      })
      .join("");

    Array.prototype.forEach.call(listEl.querySelectorAll(".week-row[data-index]"), function (row) {
      function select() {
        const idx = Number(row.getAttribute("data-index"));
        if (Number.isNaN(idx)) return;
        selectedIndex = idx;
        renderCurrent(weeks[selectedIndex], selectedIndex);
        renderList(weeks);
        // keep focus on the newly rendered active row
        const active = listEl.querySelector('.week-row.is-active');
        if (active) active.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      row.addEventListener("click", function (e) {
        if (e.target && e.target.closest('[data-no-select="true"]')) return;
        select();
      });
      row.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        }
      });
    });
  }

  countEl.textContent = weeks.length + (weeks.length === 1 ? " week" : " weeks");
  renderCurrent(weeks[selectedIndex], selectedIndex);
  renderList(weeks);
})();
