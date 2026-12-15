# Songs of the Week

One song log, every week. Static site (GitHub Pages).

## Structure

- 1 week = 5 songs (aim)
- Each week has a short **vibe** and a **featured artist**
- Site auto-selects the current calendar week (when an entry for it exists)
- Previous weeks stay in the archive and are selectable

## Add a new week

Edit `weeks.js` and add a new entry at the **top** of `WEEKS`:

```js
{
  weekOf: "2026-12-22", // week start (YYYY-MM-DD)
  vibe: "Short vibe description for the week.",
  featuredArtist: {
    name: "Artist Name",
    image: "https://...",
    note: "Short note.",
    links: [
      { label: "Spotify", url: "https://..." },
      { label: "YouTube", url: "https://..." }
    ]
  },
  songs: [
    {
      title: "Song",
      artist: "Artist",
      url: "https://...",
      image: "https://...",
      links: [
        { label: "YouTube", url: "https://..." },
        { label: "Spotify", url: "https://..." },
        { label: "Apple Music", url: "https://..." }
      ]
    }
    // ...up to 5 songs
  ]
}
```

Commit and push — GitHub Pages updates the site.
