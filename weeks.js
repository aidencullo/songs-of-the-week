/**
 * Songs of the Week
 * Add new entries at the TOP of the list (newest first).
 *
 * Fields:
 *   weekOf  - Monday/start date label for the week (YYYY-MM-DD)
 *   title   - song title
 *   artist  - artist name
 *   url     - primary link to the song (YouTube etc.)
 *   image   - image/cover URL (optional)
 *   vibe    - short description of the vibe
 *   links   - optional array of {label, url} for other platforms
 */
const WEEKS = [
  {
    weekOf: "2026-12-15",
    title: "DEMAIN C'EST B3ID (LIVE SESSION)",
    artist: "TIF",
    url: "https://www.youtube.com/watch?v=yytAXS0b4S4",
    image: "https://i.ytimg.com/vi/yytAXS0b4S4/hqdefault.jpg",
    vibe: "Raw live-session emotion — smoky, urgent, and intimate, like a late-night confession.",
    links: [
      { label: "YouTube", url: "https://www.youtube.com/watch?v=yytAXS0b4S4" },
      { label: "Spotify", url: "https://open.spotify.com/track/45AV64cd7sQug01Ws39Xay" },
      { label: "Apple Music", url: "https://music.apple.com/fr/song/demain-cest-b3id-live-session/1714822054" }
    ]
  },
  {
    weekOf: "2026-12-08",
    title: "HSH",
    artist: "TIF",
    url: "https://www.youtube.com/watch?v=6DOvy33conI",
    image: "https://i.ytimg.com/vi/6DOvy33conI/hqdefault.jpg",
    vibe: "Dark, hypnotic, and cold — a steady nocturnal drive that keeps you locked in.",
    links: [
      { label: "YouTube", url: "https://www.youtube.com/watch?v=6DOvy33conI" },
      { label: "Spotify", url: "https://open.spotify.com/track/2TGYuRTey2zmIyntItEZi5" },
      { label: "Apple Music", url: "https://music.apple.com/us/album/houma-sweet-houma/1622667043" }
    ]
  }
];
