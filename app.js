(function () {
  const weeks = (typeof WEEKS !== "undefined" ? WEEKS : []).slice();

  const currentEl = document.getElementById("current");
  const featuredEl = document.getElementById("featured-artist");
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
    return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  }

  function startOfWeek(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const day = d.getDay();
    const diff = (day === 0 ? -6 : 1) - day; // Monday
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
    const idx = weeks.findIndex(isCurrentWeek);
    if (idx !== -1) return idx;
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
      const h = u.hostname;
      if (h.includes("youtube.com") || h.includes("youtu.be")) return "YouTube";
      if (h.includes("spotify.com")) return "Spotify";
      if (h.includes("soundcloud.com")) return "SoundCloud";
      if (h.includes("bandcamp.com")) return "Bandcamp";
      if (h.includes("apple.com")) return "Apple Music";
      if (h.includes("deezer.com")) return "Deezer";
      return "Listen";
    } catch (e) {
      return "Listen";
    }
  }

  function renderLinks(links, primaryUrl) {
    const arr = Array.isArray(links) && links.length ? links : (primaryUrl ? [{ label: linkLabel(primaryUrl), url: primaryUrl }] : []);
    if (!arr.length) return "";
    return '<div class="song-links">' + arr.map(function (l) {
      const label = l.label || linkLabel(l.url);
      return '<a href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(label) + ' &nearr;</a>';
    }).join("") + '</div>';
  }

  function getSongs(entry) {
    if (!entry) return [];
    if (Array.isArray(entry.songs) && entry.songs.length) return entry.songs;
    // backward compat: single-song entry
    if (entry.title) {
      return [{ title: entry.title, artist: entry.artist, url: entry.url, image: entry.image, links: entry.links }];
    }
    return [];
  }

  let selectedIndex = getDefaultIndex();

  function renderCurrent(entry) {
    if (!entry) {
      currentEl.innerHTML = '<p class="empty">No week saved yet. Add one to <code>weeks.js</code>.</p>';
      featuredEl.innerHTML = "";
      return;
    }
    const songs = getSongs(entry);
    const badge = isCurrentWeek(entry) ? "This Week" : "Saved Week";
    const vibe = entry.vibe ? '<p class="week-vibe"><span class="vibe-label">Vibe</span>' + escapeHtml(entry.vibe) + '</p>' : "";

    const songsHtml = songs.map(function (song, i) {
      const img = song.image
        ? '<a class="song-cover-link" href="' + escapeHtml(song.url || "#") + '" target="_blank" rel="noopener noreferrer">' +
            '<img class="song-cover" src="' + escapeHtml(song.image) + '" alt="' + escapeHtml(song.title) + ' cover" loading="lazy">' +
          '</a>'
        : '<div class="song-cover song-cover-empty"></div>';
      return (
        '<li class="song-item">' +
          img +
          '<div class="song-body">' +
            '<div class="song-num">' + String(i + 1).padStart(2, "0") + '</div>' +
            '<h3 class="song-title">' + escapeHtml(song.title) + '</h3>' +
            '<p class="song-artist">' + escapeHtml(song.artist) + '</p>' +
            renderLinks(song.links, song.url) +
          '</div>' +
        '</li>'
      );
    }).join("");

    currentEl.innerHTML =
      '<article class="week-card current-card">' +
        '<div class="week-meta">' +
          '<span class="week-label">' + escapeHtml(badge) + '</span>' +
          '<span class="week-date">Week of ' + escapeHtml(formatWeek(entry.weekOf)) + '</span>' +
          '<span class="week-count">' + songs.length + ' song' + (songs.length === 1 ? '' : 's') + '</span>' +
        '</div>' +
        vibe +
        '<ul class="songs-grid">' + songsHtml + '</ul>' +
      '</article>';

    renderFeatured(entry);
  }

  function renderFeatured(entry) {
    const fa = entry && entry.featuredArtist;
    if (!fa) { featuredEl.innerHTML = ""; return; }
    const img = fa.image
      ? '<img class="featured-artist-image" src="' + escapeHtml(fa.image) + '" alt="' + escapeHtml(fa.name) + '" loading="lazy">'
      : '';
    const note = fa.note ? '<p class="featured-artist-note">' + escapeHtml(fa.note) + '</p>' : '';
    featuredEl.innerHTML =
      '<div class="section-head">' +
        '<h2>Featured Artist</h2>' +
        '<p class="count">This week</p>' +
      '</div>' +
      '<div class="featured-artist-card">' +
        (img ? '<div class="featured-artist-media">' + img + '</div>' : '') +
        '<div class="featured-artist-body">' +
          '<p class="featured-artist-label">Featured Artist</p>' +
          '<h3 class="featured-artist-name">' + escapeHtml(fa.name) + '</h3>' +
          note +
          renderLinks(fa.links, null) +
        '</div>' +
      '</div>';
  }

  function renderList(entries) {
    if (!entries.length) {
      listEl.innerHTML = '<li class="empty">No weeks saved yet.</li>';
      return;
    }
    listEl.innerHTML = entries.map(function (entry, index) {
      const songs = getSongs(entry);
      const active = index === selectedIndex ? " is-active" : "";
      const currentTag = isCurrentWeek(entry) ? '<span class="row-tag">This week</span>' : '';
      const thumbs = songs.slice(0, 4).map(function (s) {
        return s.image
          ? '<img class="row-thumb" src="' + escapeHtml(s.image) + '" alt="" loading="lazy">'
          : '<div class="row-thumb row-thumb-empty"></div>';
      }).join("");
      const summary = songs.map(function (s) { return s.title; }).slice(0, 3).join(" · ") + (songs.length > 3 ? " · +" + (songs.length - 3) : "");
      return (
        '<li class="week-row' + active + '" data-index="' + index + '" tabindex="0" role="button" aria-pressed="' + (index === selectedIndex) + '" aria-label="Show week of ' + escapeHtml(formatWeek(entry.weekOf)) + '">' +
          '<div class="week-row-main">' +
            '<div class="row-thumbs">' + thumbs + '</div>' +
            '<div class="week-row-meta">' +
              '<span class="week-row-num">Week of ' + escapeHtml(formatWeek(entry.weekOf)) + '</span>' +
              currentTag +
            '</div>' +
            '<div class="week-row-song">' +
              '<div class="week-row-songline"><span class="week-row-title">' + songs.length + ' song' + (songs.length === 1 ? '' : 's') + '</span>' +
              (entry.featuredArtist ? '<span class="week-row-artist">ft. ' + escapeHtml(entry.featuredArtist.name) + '</span>' : '') + '</div>' +
              '<div class="week-row-vibe">' + escapeHtml(summary) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="week-row-link"><span class="row-open">View &rarr;</span></div>' +
        '</li>'
      );
    }).join("");

    Array.prototype.forEach.call(listEl.querySelectorAll(".week-row[data-index]"), function (row) {
      function select() {
        const idx = Number(row.getAttribute("data-index"));
        if (Number.isNaN(idx)) return;
        selectedIndex = idx;
        renderCurrent(weeks[selectedIndex]);
        renderList(weeks);
        const active = listEl.querySelector('.week-row.is-active');
        if (active) active.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      row.addEventListener("click", select);
      row.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(); }
      });
    });
  }

  countEl.textContent = weeks.length + (weeks.length === 1 ? " week" : " weeks");
  renderCurrent(weeks[selectedIndex]);
  renderList(weeks);
})();
