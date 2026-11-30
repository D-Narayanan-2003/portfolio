/**
 * Per-Project Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to add your own films, slideshows, extra gallery stills,
 * and case-study metadata without touching any animation or layout code.
 *
 * Media modes:
 *   1. Video:
 *      media: {
 *        type: "video",
 *        src: "assets/projects/ghost-wire/film.mp4",
 *        webm: "assets/projects/ghost-wire/film.webm", // optional WebM first
 *        poster: "assets/projects/ghost-wire/poster.jpg"
 *      }
 *
 *   2. Slideshow (4 s crossfade + subtle 1 -> 1.06 Ken Burns zoom):
 *      media: {
 *        type: "slides",
 *        images: [
 *          "assets/projects/agora/01.jpg",
 *          "assets/projects/agora/02.jpg",
 *          "assets/projects/agora/03.jpg"
 *        ]
 *      }
 *
 * Optional post-sequence gallery row (2–3 extra images below the pinned block):
 *   gallery: [
 *     "assets/projects/ghost-wire/still-01.jpg",
 *     "assets/projects/ghost-wire/still-02.jpg"
 *   ]
 *
 * Until media files exist at those relative paths, the site automatically
 * displays a quiet dark placeholder frame. Empty text fields ("") display
 * neutral bracketed placeholders.
 */

export const PROJECTS = [
  {
    id: "ghost-wire",
    number: "EP 1",
    label: "Chapter 01",
    title: "Ghost Wire",
    subtitle: "Season 1: Circuit City",
    tagline: "Every light is an eye.",
    oneLiner: "Opening title sequence for a four-season surveillance anthology.",
    media: {
      type: "video",
      // Muted, looping teaser for the full-screen episode beat
      src: "assets/projects/ghost-wire/flash.mp4",
      webm: "assets/projects/ghost-wire/flash.webm",
      poster: "assets/projects/ghost-wire/flash-poster.jpg",
      posterWidth: 1920,
      posterHeight: 1080,
      // Full 65-second sequence WITH sound, for a "Watch the full sequence (sound on)" button
      full: "assets/projects/ghost-wire/film.mp4"
    },
    gallery: [
      { src: "assets/projects/ghost-wire/frame-01.jpg", alt: "Styleframe 1: surveillance camera parts under the Lyceum Films title", width: 2400, height: 1350 },
      { src: "assets/projects/ghost-wire/frame-02.jpg", alt: "Styleframe 2: a brutalist tower against a storm sky", width: 2400, height: 1350 },
      { src: "assets/projects/ghost-wire/frame-03.jpg", alt: "Styleframe 3: worm's-eye view of skyscrapers bending around a dark ring", width: 2400, height: 1350 },
      { src: "assets/projects/ghost-wire/frame-04.jpg", alt: "Styleframe 4: a circular tunnel of apartment windows lighting up", width: 2400, height: 1350 },
      { src: "assets/projects/ghost-wire/frame-05.jpg", alt: "Styleframe 5: a ribbed moth-like head surrounded by moths before an amber disc", width: 2400, height: 1350 },
      { src: "assets/projects/ghost-wire/frame-06.jpg", alt: "Styleframe 6: a classical statue lit in amber in a dark arched hall", width: 2400, height: 1350 },
      { src: "assets/projects/ghost-wire/frame-07.jpg", alt: "Styleframe 7: a lone butterfly in amber light beside the creative direction credit", width: 2400, height: 1350 },
      { src: "assets/projects/ghost-wire/frame-08.jpg", alt: "Styleframe 8: the Ghost Wire: Circuit City title over overgrown circuitry", width: 2400, height: 1350 },
      { src: "assets/projects/ghost-wire/frame-09.jpg", alt: "Styleframe 9: end card reading Episode One, Every light is an eye", width: 2400, height: 1350 }
    ],
    role: "Season 1 creative direction, 3D, edit, grade and sound (team of 4)",
    tools: "Blender, After Effects, generative AI (see note)",
    year: "2026",
    summary: "Ghost Wire is a four-season anthology about surveillance. Our team of four set the shared brand rules (title card, type, motion grammar, sound and colour), and I owned Season 1, Circuit City: the moodboard, storyline, visual motifs, sound and the 3D statue scene. I pushed everything I'd learned in Blender, stitched and colour-graded the sequence in After Effects, and shaped the sound with inspiration from Ghost in the Shell.",
    aiNote: "Process transparency: two shots were generated with Google Flow, the soundtrack was generated with Gemini and edited by me, and some Blender scenes were built with AI assistance under my direction. The concept, story, shot selection, edit, colour grade, titles and compositing are my own. Full AI log available on request.",
    caseStudyUrl: "#"
  },
  {
    id: "midnight",
    number: "EP 2",
    label: "Chapter 02",
    title: "Midnight",
    subtitle: "Offline music app",
    tagline: "Your music. Offline. Anywhere.",
    oneLiner: "A focused, offline-first music player for the library you already own.",
    media: {
      type: "video",
      src: "assets/projects/midnight/episode.mp4",
      webm: "assets/projects/midnight/episode.webm",
      poster: "assets/projects/midnight/episode-poster.jpg",
      posterWidth: 1920,
      posterHeight: 1080
    },
    gallery: [
      { src: "assets/projects/midnight/frame-01.jpg", alt: "Midnight landing page hero: Discover and My Library phones on stepped blue panels with the tagline Your Music. Offline. Anywhere.", width: 2400, height: 1707 },
      { src: "assets/projects/midnight/frame-02.jpg", alt: "Angled phone showing the Discover screen's artists and recently played albums", width: 2400, height: 1196 },
      { src: "assets/projects/midnight/frame-03.jpg", alt: "Angled phone showing custom mixes on the Discover screen", width: 2400, height: 1196 },
      { src: "assets/projects/midnight/frame-04.jpg", alt: "Midnight screens floating in 3D space", width: 2400, height: 1196 },
      { src: "assets/projects/midnight/frame-05.jpg", alt: "Five core screens: My Library, Player, Favourites, Add Song and Settings", width: 2400, height: 1020 },
      { src: "assets/projects/midnight/frame-06.jpg", alt: "Two phones showing the album grid and liked songs in My Library", width: 2400, height: 1801 },
      { src: "assets/projects/midnight/frame-07.jpg", alt: "Landing page shown on a tablet", width: 2400, height: 1196 },
      { src: "assets/projects/midnight/frame-08.jpg", alt: "Custom 3D Midnight wordmark on a dotted black grid", width: 2400, height: 1255 },
      { src: "assets/projects/midnight/frame-09.jpg", alt: "Custom 3D abstract logo in basic and carbon materials", width: 2400, height: 1255 },
      { src: "assets/projects/midnight/frame-10.jpg", alt: "Two phones showing My Library on an orange stepped background", width: 2400, height: 1280 },
      { src: "assets/projects/midnight/frame-11.jpg", alt: "Interaction states for navigation icons, buttons and the favourite toggle", width: 2400, height: 1255 },
      { src: "assets/projects/midnight/frame-12.jpg", alt: "Midnight colour palette: deep blues, teal and white", width: 2400, height: 1255 }
    ],
    role: "Solo: research, UX, UI, icon set, prototype, 3D brand elements and landing page",
    tools: "Figma, Spline, endlesstools.io, contentcore.xyz",
    year: "2025",
    summary: "Midnight is a music player for people who keep their own library offline: no data, no streaming limits. I studied YouTube Music, Apple Music and Spotify, then designed a calm, dark interface where the album art brings all the colour. I designed the Discover, Library, Player, Add Song, Favourites and Settings screens, a custom icon set on a 24px grid, and a landing page. I also built the 3D wordmark and abstract logo in Spline. I first explored three experimental directions (retro, space and soundwaves, and a Souls-like game feel) before choosing familiar patterns, so there is almost no learning curve.",
    aiNote: "Process transparency: the ad campaign imagery was generated with Gemini, and ChatGPT helped refine the wording of the process book. All UI, wireframes, sketches, prototype, animation, 3D and visuals are my own.",
    caseStudyUrl: "#"
  },
  {
    id: "agora-grill-co",
    number: "EP 3",
    label: "Chapter 03",
    title: "Agora Grill Co",
    subtitle: "Brand identity and motion",
    tagline: "It's your turn.",
    oneLiner: "A brand identity for a Greek drive-thru grill launching across suburban Melbourne.",
    media: {
      type: "video",
      src: "assets/projects/agora-grill-co/episode.mp4",
      webm: "assets/projects/agora-grill-co/episode.webm",
      poster: "assets/projects/agora-grill-co/episode-poster.jpg",
      posterWidth: 1920,
      posterHeight: 1080,
      full: "assets/projects/agora-grill-co/film.mp4"
    },
    gallery: [
      { src: "assets/projects/agora-grill-co/frame-01.jpg", alt: "Agora Grill Co logo in brass on indigo", width: 2397, height: 1694 },
      { src: "assets/projects/agora-grill-co/frame-02.jpg", alt: "Stylescape, part one: moodboard, logo, typography, colour palette and patterns", width: 3000, height: 732 },
      { src: "assets/projects/agora-grill-co/frame-03.jpg", alt: "Stylescape, part two: advertising, assets, brand idea and packaging", width: 3000, height: 732 },
      { src: "assets/projects/agora-grill-co/frame-04.jpg", alt: "The logomark: two mirrored meander units forming a gateway, in linen on clay", width: 2397, height: 1694 },
      { src: "assets/projects/agora-grill-co/frame-05.jpg", alt: "Logo lockups on indigo, brass, linen and clay", width: 2397, height: 1694 },
      { src: "assets/projects/agora-grill-co/frame-06.jpg", alt: "Colour palette: Indigo, Brass, Linen and Clay with Greek names", width: 2397, height: 1694 },
      { src: "assets/projects/agora-grill-co/frame-07.jpg", alt: "Meander pattern system: four-unit cross motif tiled across the brand colours", width: 2400, height: 1696 },
      { src: "assets/projects/agora-grill-co/frame-08.jpg", alt: "Meander pattern system: interlocking unit tiled across the brand colours", width: 2400, height: 1696 },
      { src: "assets/projects/agora-grill-co/frame-09.jpg", alt: "Underground billboard: It's your turn to try the grill", width: 2397, height: 1694 },
      { src: "assets/projects/agora-grill-co/frame-10.jpg", alt: "Bus shelter poster: It's your turn to try the grill", width: 2397, height: 1694 },
      { src: "assets/projects/agora-grill-co/frame-11.jpg", alt: "Indigo takeaway bag with a clay meander pattern", width: 2397, height: 1694 },
      { src: "assets/projects/agora-grill-co/frame-12.jpg", alt: "Classical painted relief frieze with the Agora logomark set into it", width: 2400, height: 1696 },
      { src: "assets/projects/agora-grill-co/frame-13.jpg", alt: "Four takeaway bags in the brand colours", width: 2397, height: 1694 },
      { src: "assets/projects/agora-grill-co/frame-14.jpg", alt: "Six circular meander seals in the brand colours", width: 2397, height: 1694 }
    ],
    role: "Solo: brand strategy, identity, logomark, pattern system, packaging, advertising and motion",
    tools: "Illustrator, Figma Slides, Figma, After Effects, Blender, Google Flow",
    year: "2026",
    summary: "Agora Grill Co is a gyro and souvlaki chain launching across five suburban Melbourne sites, each one a drive-thru building on an arterial road. Greek food in Melbourne is usually a late-night takeaway shop with no system, so the challenge was to bring in a repeatable drive-thru format without letting speed flatten the culture. The idea comes from the agora, the open square where everyone ate. I skipped the obvious Santorini blue and white and built the palette from the culture's actual pigments: indigo, brass, unbleached linen and fired clay. The logomark is two mirrored meander units that read as a gateway, drawn from geometry so the pattern tiles at any size. The tagline, \"It's your turn\", runs across packaging, posters, the ordering kiosk and the motion film.",
    aiNote: "Process transparency: the motion video was generated with Google Flow, as the brief allowed. Its soundtrack came from Google Flow too, and I mixed the final track from three or four generated pieces. The drive-thru venue image and the relief frieze are AI-generated, the product mockups use Envato and free templates, and the people in the ads are free stock photos. The colour palette, logo, logo combinations, packaging design and every layout in the brief and stylescape are my own.",
    caseStudyUrl: "#"
  },
  {
    id: "echo",
    number: "EP 4",
    label: "Chapter 04",
    title: "ECHO",
    subtitle: "Design research: stress, wearables and data privacy",
    tagline: "Support, not surveillance.",
    oneLiner: "A research project asking what a stress-sensing wearable would need to do to support students instead of surveilling them.",
    media: {
      type: "video",
      src: "assets/projects/echo/episode.mp4",
      webm: "assets/projects/echo/episode.webm",
      poster: "assets/projects/echo/episode-poster.jpg",
      posterWidth: 1920,
      posterHeight: 1080
    },
    gallery: [
      { src: "assets/projects/echo/frame-01.jpg", alt: "A1 research poster: ECHO, Body Blindness and Haptic Design, with the research statement, literature summaries and precedent analysis", width: 3000, height: 2119 },
      { src: "assets/projects/echo/frame-02.jpg", alt: "ECHO concept poster: a figure under stress framed by haptic waveform diagrams labelled stress, fatigue, anxiety and burnout", width: 2400, height: 1350 },
      { src: "assets/projects/echo/frame-03.jpg", alt: "Research question: how do Monash students experience stress awareness through wearables, and what ethical framework should ECHO adopt?", width: 2400, height: 1350 },
      { src: "assets/projects/echo/frame-04.jpg", alt: "Affinity map of interview quotes grouped into chronic stress, wearable usage, ECHO reception and coping", width: 2400, height: 1350 },
      { src: "assets/projects/echo/frame-05.jpg", alt: "Persona: Maya, 24, a postgraduate student who is always stressed and resigned to cloud data storage", width: 2400, height: 1350 },
      { src: "assets/projects/echo/frame-06.jpg", alt: "Platform analysis of Apple Health: architecture, where it succeeds and where it fails", width: 2400, height: 1350 },
      { src: "assets/projects/echo/frame-07.jpg", alt: "Weighted privacy matrix scoring Apple Health, Google Fitbit, Samsung Health and Oura Ring", width: 2400, height: 1350 },
      { src: "assets/projects/echo/frame-08.jpg", alt: "Four design implications for ECHO", width: 2400, height: 1350 },
      { src: "assets/projects/echo/frame-09.jpg", alt: "What ECHO is and what it is not", width: 2400, height: 1350 },
      { src: "assets/projects/echo/frame-11.jpg", alt: "Design brief: how heart rate variability, muscle tension and skin response map to haptic patterns, and ECHO's two-phase framework", width: 2400, height: 1350 },
      { src: "assets/projects/echo/frame-10.jpg", alt: "Self-reflection: how the research changed my understanding", width: 2400, height: 1350 }
    ],
    role: "Solo: research design, interviews, privacy policy analysis, synthesis and visual design",
    tools: "Figma, Endless Tools, Photoshop, InDesign, Figma Slides",
    year: "2026",
    summary: "Smartwatches already measure the signals of stress, but they send that data to company dashboards and clouds instead of back to the person wearing them. ECHO is my concept for a wearable that turns those signals into gentle vibrations the wearer can feel. This research asked whether it should exist, not just whether it could. I interviewed Monash students about stress and their smartwatches, and compared the privacy policies of Apple Health, Fitbit, Samsung Health and Oura Ring in a weighted matrix. None of the four platforms showed stress back to the wearer in real time, and their consent language consistently favoured the company. The interviews changed the design: one student said a stress alert would only make her more tired. So ECHO became passive instead of interruptive, private by architecture with all processing on the device, and refuses employer and insurer access outright. The biggest lesson was that good research looks for evidence that complicates your idea, not just evidence that confirms it.",
    aiNote: "Process transparency: I used Claude and NotebookLM to plan the report structure, refine my writing and help synthesise secondary sources. Every AI-assisted passage was reviewed and checked against the original sources. The concept poster uses a free stock photo that I edited and filtered in Photoshop. The research question, method choices, interviews, policy analysis, privacy matrix, ECHO concept and all visual design are my own.",
    caseStudyUrl: "#"
  },
];

export default PROJECTS;

/*
 * Saved for Side Stories later:
 * {
 *   id: 'apothesis',
 *   number: 'EP 4',
 *   ariaLabel: 'Episode 4',
 *   label: 'Chapter 04',
 *   title: 'Apothesis',
 *   media: {
 *     type: 'video',
 *     src: 'assets/projects/apothesis/film.mp4',
 *     poster: 'assets/projects/apothesis/poster.jpg',
 *   },
 *   gallery: [],
 *   role: '',
 *   tools: '',
 *   year: '',
 *   summary: '',
 *   caseStudyUrl: '#',
 * }
 */
