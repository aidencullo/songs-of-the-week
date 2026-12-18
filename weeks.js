/**
 * Songs of the Week
 * Add new entries at the TOP of the list (newest first).
 *
 * Each week:
 *   weekOf         - week start date (YYYY-MM-DD)
 *   vibe           - short description of the week's vibe
 *   featuredArtist - { name, image, note, links: [{label,url}] }
 *   songs          - array of songs (aim for 5 each week)
 *
 * Each song:
 *   title, artist, url, image, links: [{label,url}]
 */
const WEEKS = [
  {
    weekOf: "2026-12-21",
    vibe: "New week — picking the five now.",
    featuredArtist: null,
    songs: []
  },
  {
    weekOf: "2026-12-15",
    vibe: "Dark, hypnotic, and raw — TIF on repeat with a sharp Baby Keem twist. Late-night energy.",
    featuredArtist: {
      name: "TIF",
      image: "https://i.scdn.co/image/ab67616100005174743f2c0ddd0604477aad1866",
      note: "Algerian artist blending rap, raï, and melodic pain with real atmosphere.",
      links: [
        { label: "Spotify", url: "https://open.spotify.com/artist/2NgTPluNpfsoYZnoeU2VsH" },
        { label: "YouTube", url: "https://www.youtube.com/channel/UCXMi2HTig52VAex8P5WaFUw" },
        { label: "TIDAL", url: "https://listen.tidal.com/artist/18000836" },
        { label: "SoundCloud", url: "https://soundcloud.com/search?q=TIF" }
      ]
    },
    songs: [
      {
        title: "DEMAIN C'EST B3ID (LIVE SESSION)",
        artist: "TIF",
        url: "https://www.youtube.com/watch?v=yytAXS0b4S4",
        image: "https://i.ytimg.com/vi/yytAXS0b4S4/hqdefault.jpg",
        links: [
          { label: "YouTube", url: "https://www.youtube.com/watch?v=yytAXS0b4S4" },
          { label: "Spotify", url: "https://open.spotify.com/track/45AV64cd7sQug01Ws39Xay" },
          { label: "TIDAL", url: "https://listen.tidal.com/search?q=TIF%20DEMAIN%20C%27EST%20B3ID%20LIVE%20SESSION" },
      { label: "SoundCloud", url: "https://soundcloud.com/search?q=TIF%20DEMAIN%20C%27EST%20B3ID" }
        ]
      },
      {
        title: "HSH",
        artist: "TIF",
        url: "https://www.youtube.com/watch?v=6DOvy33conI",
        image: "https://i.ytimg.com/vi/6DOvy33conI/hqdefault.jpg",
        links: [
          { label: "YouTube", url: "https://www.youtube.com/watch?v=6DOvy33conI" },
          { label: "Spotify", url: "https://open.spotify.com/track/2TGYuRTey2zmIyntItEZi5" },
          { label: "TIDAL", url: "https://listen.tidal.com/search?q=TIF%20HSH" },
      { label: "SoundCloud", url: "https://soundcloud.com/search?q=TIF%20HSH" }
        ]
      },
      {
        title: "MATHUSALEM (LIVE SESSION)",
        artist: "TIF",
        url: "https://www.youtube.com/watch?v=tiM5fOgtXXc",
        image: "https://i.ytimg.com/vi/tiM5fOgtXXc/hqdefault.jpg",
        links: [
          { label: "YouTube", url: "https://www.youtube.com/watch?v=tiM5fOgtXXc" },
          { label: "Spotify", url: "https://open.spotify.com/track/0K7RrcTOdaRY0pz8TSwxnh" },
          { label: "TIDAL", url: "https://listen.tidal.com/search?q=TIF%20MATHUSALEM%20LIVE%20SESSION" },
          { label: "SoundCloud", url: "https://soundcloud.com/search?q=TIF%20MATHUSALEM" }
        ]
      },
      {
        title: "PEACE & LOVE",
        artist: "TIF",
        url: "https://www.youtube.com/watch?v=z-sBV8LBVwI",
        image: "https://i.ytimg.com/vi/z-sBV8LBVwI/hqdefault.jpg",
        links: [
          { label: "YouTube", url: "https://www.youtube.com/watch?v=z-sBV8LBVwI" },
          { label: "Spotify", url: "https://open.spotify.com/track/1GHIWNnUX7wyZjDhihyVze" },
          { label: "TIDAL", url: "https://listen.tidal.com/search?q=TIF%20PEACE%20%26%20LOVE" },
          { label: "SoundCloud", url: "https://soundcloud.com/search?q=TIF%20PEACE%20%26%20LOVE" }
        ]
      },
      {
        title: "booman",
        artist: "Baby Keem",
        url: "https://www.youtube.com/watch?v=Q3oIiiCFCSw",
        image: "https://i.ytimg.com/vi/Q3oIiiCFCSw/hqdefault.jpg",
        links: [
          { label: "YouTube", url: "https://www.youtube.com/watch?v=Q3oIiiCFCSw" },
          { label: "Spotify", url: "https://open.spotify.com/track/7m7zZuRVyRsQunMbcTc4e6" },
          { label: "TIDAL", url: "https://listen.tidal.com/search?q=Baby%20Keem%20booman" },
          { label: "SoundCloud", url: "https://soundcloud.com/search?q=Baby%20Keem%20booman" }
        ]
      }
    ]
  }
];
