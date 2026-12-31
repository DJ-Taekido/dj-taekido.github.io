/*
 * ─────────────────────────────────────────────────────────────
 *  DJ TAEKIDO — SITE SETTINGS
 *  This is the only file you need to edit.
 * ─────────────────────────────────────────────────────────────
 */
window.TAEKIDO = {
  // The music. Put the MP3s in site/assets/showcase/ and list them here
  // in the order they should appear. Only "title" and "file" are required.
  //   cover: optional square image (SVG, JPG or PNG), e.g. "assets/covers/tropical-edm.svg"
  //   genre: optional label shown under the title
  tracks: [
    { title: "Tropical EDM",              file: "assets/showcase/Tropical_EDM.mp3",            cover: "assets/covers/tropical-edm.svg" },
    { title: "Sky Full of Stars (Remix)", file: "assets/showcase/Sky_full_of_stars_remix.mp3", cover: "assets/covers/sky-full-of-stars.svg" },
    { title: "90s House Beat",            file: "assets/showcase/90s_house_beat.mp3",          cover: "assets/covers/90s-house-beat.svg" },
    { title: "EDM Chariots",              file: "assets/showcase/EDM_Chariots.mp3",            cover: "assets/covers/edm-chariots.svg" },
    { title: "Nouveau Art",               file: "assets/showcase/Nouveau_art.mp3",             cover: "assets/covers/nouveau-art.svg" },
    { title: "Xmas Upbeat (WIP)",         file: "assets/showcase/Xmas_upbeat_WIP.mp3",         cover: "assets/covers/xmas-upbeat.svg", genre: "Work in progress" },
  ],

  // Which track plays first (its title or file name). After it, the list
  // continues in order. Leave empty ("") to start with the top track.
  startTrack: "Tropical EDM",

  // Start playing as soon as the visitor taps "Drop the beat",
  // then keep going to the next track automatically.
  autoplay: true,

  // Go back to the first track after the last one finishes.
  loop: true,

  // Play tracks in random order.
  shuffle: false,

  // Show the "Drop the beat" welcome screen. Browsers only allow
  // music to start after a tap or click, so this screen makes autoplay work.
  showIntro: true,

  // The Beat Lab (the beat maker at the bottom of the page).
  beatLab: {
    // Taekido's own beats, shown under "Taekido's picks" in the Style menu.
    // Make a beat in the Beat Lab, press Share, and paste the link here:
    //   { name: "Dragon Kick", link: "https://djtaekido.com/#beat=..." },
    picks: [
    ],

    // The current challenge. Change it whenever you like, or set text to "" to hide it.
    // "sounds" picks the starting sounds when someone presses "Try it":
    //   drums:  808, house, lofi            bass:   sub, reese, pluck
    //   piano:  grand, electric, marimba, organ
    //   guitar: acoustic, clean, rock, funk
    challenge: {
      text: "Make a beat using only 808s and marimba.",
      sounds: { drums: "808", bass: "sub", piano: "marimba" },
    },
  },

  // Optional. Leave empty ("") to hide the button.
  contactEmail: "",          // e.g. a parent's address for bookings
};
