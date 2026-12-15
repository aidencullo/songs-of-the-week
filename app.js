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

  function formatWeek(dateStr) {
    const d = new Date(dateStr + "T00:00:00");
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  }

  function weekLabel(index, total) {
    if (index === 0) return "This Week";
    const n = total - index;
    return "Week " + n;
  }

  function linkLabel(url) {
    try {
      const u = new URL(url);
      if (u.hostname.includes("youtube.com") || u.hostname.includes("youtu.be")) return "YouTube";
      if (u.hostname.includes("spotify.com")) return "Spotify";
      if (u.hostname.includes("soundcloud.com")) return "SoundCloud";
      if (u.hostname.includes("bandcamp.com")) return "Bandcamp";
      if (u.hostname.includes("apple.com")) return "Apple Music";
      return "Listen";
    } catch (e) {
      return "Listen";
    }
  }

  function renderCurrent(entry, index, total) {
    if (!entry) {
      currentEl.innerHTML = '<p class="empty">No song picked yet. Add one to <code>weeks.js</code>.</p>';
      return;
    }
    const note = entry.note
      ? '<p class="song-note">' + escapeHtml(entry.note) + '</p>'
      : "";
    const url = entry.url
      ? '<div class="song-links"><a href="' + escapeHtml(entry.url) + '" target="_blank" rel="noopener noreferrer">Listen on ' + escapeHtml(linkLabel(entry.url)) + ' &rarr;</a></div>'
      : "";
    const image = entry.image
      ? '<a class="cover-link" href="' + escapeHtml(entry.url || "#") + '" target="_blank" rel="noopener noreferrer">' +
          '<img class="cover" src="' + escapeHtml(entry.image) + '" alt="' + escapeHtml(entry.title) + ' cover" loading="lazy">' +
        '</a>'
      : "";

    currentEl.innerHTML =
      '<article class="week-card current-card">' +
        '<div class="week-card-inner">' +
          (image ? '<div class="cover-wrap">' + image + '</div>' : '') +
          '<div class="week-card-body">' +
            '<div class="week-meta">' +
              '<span class="week-label">' + escapeHtml(weekLabel(index, total)) + '</span>' +
              '<span class="week-date">Week of ' + escapeHtml(formatWeek(entry.weekOf)) + '</span>' +
            '</div>' +
            '<h2 class="song-title">' + escapeHtml(entry.title) + '</h2>' +
            '<p class="song-artist">' + escapeHtml(entry.artist) + '</p>' +
            note +
            url +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderList(entries) {
    if (!entries.length) {
      listEl.innerHTML = '<li class="empty">No weeks saved yet.</li>';
      return;
    }
    const total = entries.length;
    listEl.innerHTML = entries
      .map(function (entry, index) {
        const url = entry.url
          ? '<a href="' + escapeHtml(entry.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(linkLabel(entry.url)) + ' &nearr;</a>'
          : "";
        const thumb = entry.image
          ? '<img class="row-thumb" src="' + escapeHtml(entry.image) + '" alt="" loading="lazy">'
          : '<div class="row-thumb row-thumb-empty"></div>';
        return (
          '<li class="week-row">' +
            '<div class="week-row-main">' +
              thumb +
              '<div class="week-row-date">' +
                '<span class="week-row-num">' + escapeHtml(weekLabel(index, total)) + '</span>' +
                '<span class="week-row-date-text">' + escapeHtml(formatWeek(entry.weekOf)) + '</span>' +
              '</div>' +
              '<div class="week-row-song">' +
                '<span class="week-row-title">' + escapeHtml(entry.title) + '</span>' +
                '<span class="week-row-artist">' + escapeHtml(entry.artist) + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="week-row-link">' + url + '</div>' +
          '</li>'
        );
      })
      .join("");
  }

  countEl.textContent = weeks.length + (weeks.length === 1 ? " week" : " weeks");
  renderCurrent(weeks[0], 0, weeks.length);
  renderList(weeks);
})();
