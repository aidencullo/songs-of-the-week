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

  function iconFor(label) {
    const k = (label || "").toLowerCase();
    if (k.includes("youtube")) return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.11-2.13C19.55 3.57 12 3.57 12 3.57s-7.55 0-9.39.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .61 5.8 3 3 0 0 0 2.11 2.13c1.84.5 9.39.5 9.39.5s7.55 0 9.39-.5a3 3 0 0 0 2.11-2.13A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z"/></svg>';
    if (k.includes("spotify")) return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0Zm5.503 17.308a.748.748 0 0 1-1.03.249c-2.82-1.723-6.37-2.113-10.55-1.158a.75.75 0 1 1-.334-1.463c4.575-1.045 8.5-.595 11.665 1.34a.75.75 0 0 1 .249 1.032Zm1.47-3.27a.937.937 0 0 1-1.29.31c-3.228-1.984-8.148-2.559-11.965-1.4a.938.938 0 0 1-.544-1.794c4.36-1.323 9.78-.682 13.49 1.598a.937.937 0 0 1 .309 1.286Zm.126-3.405C15.227 8.34 8.83 8.128 5.118 9.255a1.125 1.125 0 1 1-.654-2.153c4.262-1.294 11.35-1.044 15.83 1.616a1.125 1.125 0 0 1-1.195 1.905Z"/></svg>';
    if (k.includes("tidal")) return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.01 3 8.5 6.52l3.51 3.51 3.52-3.51L12.01 3Zm-7.03 3.52L1.47 10.03l3.51 3.52 3.52-3.52-3.52-3.51Zm14.06 0-3.52 3.51 3.52 3.52 3.51-3.52-3.51-3.51ZM12.01 10.03 8.5 13.55l3.51 7.02 3.52-7.02-3.52-3.52Z"/></svg>';
    if (k.includes("bandcamp")) return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M2 18.5 8.1 5.5H22l-6.1 13H2Z"/></svg>';
    if (k.includes("deezer")) return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M3 16.5h3V18H3v-1.5Zm0-2h3V16H3v-1.5Zm3.75 2h3V18h-3v-1.5Zm0-2h3V16h-3v-1.5Zm0-2h3V14h-3v-1.5Zm3.75 4h3V18h-3v-1.5Zm0-2h3V16h-3v-1.5Zm0-2h3V14h-3v-1.5Zm0-2h3V12h-3v-1.5Zm3.75 6h3V18h-3v-1.5Zm0-2h3V16h-3v-1.5Zm0-2h3V14h-3v-1.5Zm0-2h3V12h-3v-1.5Zm0-2h3V10h-3v-1.5Zm3.75 8h3V18h-3v-1.5Zm0-2h3V16h-3v-1.5Zm0-2h3V14h-3v-1.5Zm0-2h3V12h-3v-1.5Zm0-2h3V10h-3v-1.5Zm0-2h3V8h-3v-1.5Z"/></svg>';
    if (k.includes("soundcloud")) return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M1 18.5a.5.5 0 0 1-.5-.5v-3.2a.5.5 0 0 1 1 0V18a.5.5 0 0 1-.5.5Zm2.2.3a.5.5 0 0 1-.5-.5v-5.1a.5.5 0 0 1 1 0v5.1a.5.5 0 0 1-.5.5Zm2.2.2a.5.5 0 0 1-.5-.5v-6.8a.5.5 0 0 1 1 0V18.5a.5.5 0 0 1-.5.5Zm2.2 0a.5.5 0 0 1-.5-.5v-7.2a.5.5 0 0 1 1 0v7.2a.5.5 0 0 1-.5.5Zm2.2 0a.5.5 0 0 1-.5-.5V9.2c0-.2.12-.38.3-.46a4.8 4.8 0 0 1 6.67 3.86 2.9 2.9 0 0 1 3.03 2.9A3.4 3.4 0 0 1 16 19H9.8a.5.5 0 0 1-.5-.5Z"/></svg>';
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3ZM5 5h6v2H7v10h10v-4h2v6H5V5Z"/></svg>';
  }

  function renderLinks(links, primaryUrl) {
    const arr = Array.isArray(links) && links.length ? links : (primaryUrl ? [{ label: linkLabel(primaryUrl), url: primaryUrl }] : []);
    if (!arr.length) return "";
    return '<div class="song-links">' + arr.map(function (l) {
      const label = l.label || linkLabel(l.url);
      return '<a class="icon-link" href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + escapeHtml(label) + '" title="' + escapeHtml(label) + '">' + iconFor(label) + '<span class="sr-only">' + escapeHtml(label) + '</span></a>';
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
          (songs.length ? '<span class="week-count">' + songs.length + ' song' + (songs.length === 1 ? '' : 's') + '</span>' : '') +
        '</div>' +
        vibe +
        (songs.length ? '<ul class="songs-grid">' + songsHtml + '</ul>' : '<p class="coming-soon">Coming soon.</p>') +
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
