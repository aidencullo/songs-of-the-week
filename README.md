# Songs of the Week

One song, every week. Static site.

## Add a new week

Edit `weeks.js` and add a new entry at the **top** of the `WEEKS` array:

```js
{
  weekOf: "2026-12-22",
  title: "Song Title",
  artist: "Artist Name",
  url: "https://...",
  note: "" // optional
}
```

Commit and push — the site updates automatically.
