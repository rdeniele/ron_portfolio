export const siteConfig = {
  // set NEXT_PUBLIC_SITE_URL (or edit this) once you have your real domain
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rondeniele.vercel.app",
  name: "ron deniele d. paragoso",
  alternateName: "ronddpixels",
  initials: "rdp",
  title: "ron deniele d. paragoso, digital marketer, web & app developer",
  description:
    "portfolio of ron deniele d. paragoso, digital marketing specialist and content creator, web developer and designer, video editor, and digital artist. explore projects, services, and creative work.",
  email: "work.rparagoso@gmail.com",
  ogImage: "/works/ron_hero_image.png",
  keywords: [
    "ron deniele paragoso",
    "ron paragoso",
    "ron deniele",
    "rond paragoso",
    "ronddpixels",
    "rdp portfolio",
    "digital marketing",
    "digital marketer",
    "content creation",
    "content creator",
    "content strategist",
    "web development",
    "web developer",
    "software developer",
    "ai developer",
    "creative web developer",
    "web design",
    "web designer",
    "app developer",
    "mobile app developer",
    "android app developer",
    "windows app developer",
    "desktop app developer",
    "frontend developer",
    "full-stack marketer",
    "ui ux designer",
    "video editing",
    "video editor",
    "motion graphics",
    "graphic design",
    "digital art",
    "digital artist",
    "brand identity design",
    "landing page design",
    "google analytics",
    "google tag manager",
    "ai image generation",
    "portfolio",
    "freelance digital marketer",
    "freelance web developer",
    "freelance video editor",
    "hire web developer",
    "hire digital marketer",
    "hire video editor",
  ],
  sameAs: [
    "https://www.linkedin.com/in/rondparagoso",
    "https://github.com/rdeniele",
    "https://www.tiktok.com/@ronddpixels",
    "https://www.instagram.com/ronddpixels/?hl=en",
  ],
};

export type WorkCategory =
  | "digital marketing and content creation"
  | "web development & design"
  | "game development"
  | "video editing"
  | "digital art";

export const workCategories: WorkCategory[] = [
  "web development & design",
  "video editing",
  "digital art",
];

export type Work = {
  title: string;
  category: WorkCategory;
  description: string;
  /** path under /public, e.g. /works/wisker.jpg */
  image?: string;
  /** two or more images shown side by side instead of a single thumbnail */
  images?: string[];
  /** blur the thumbnail - for confidential client work */
  blurImage?: boolean;
  /**
   * the project's real, reachable production url. set only where a live site
   * exists - it is what the in-portfolio browser preview loads, so design-only
   * work deliberately leaves it undefined.
   */
  liveUrl?: string;
  links?: { label: string; href: string }[];
  /** what i did on the project */
  role?: string;
  /** stack verified from the live site, never guessed */
  technologies?: string[];
};

/** a live web project - keeps the entries below compact */
function webProject(
  title: string,
  description: string,
  image: string,
  liveUrl: string,
  technologies: string[],
): Work {
  return {
    title,
    category: "web development & design",
    role: "web developer",
    description,
    image: `/works/web development and design/${image}.webp`,
    liveUrl,
    technologies,
    links: [{ label: "visit site", href: liveUrl }],
  };
}

const STATIC_SITE = ["html", "css", "javascript"];

export const works: Work[] = [
  // web development & design
  {
    title: "tambay",
    category: "web development & design",
    role: "web developer",
    description:
      "community app for filipino barkadas, built when discord was banned: tambayans with text rooms and voice huts, screen share, watch-together video, and a shared music queue. one codebase running on the web, windows, and android. 336 signups in its first three days.",
    image: "/works/web development and design/live-tambay.webp",
    liveUrl: "https://www.tambay.site",
    technologies: [
      "next.js",
      "react",
      "postgresql",
      "prisma",
      "supabase",
      "livekit",
      "capacitor",
      "tauri",
      "vercel",
    ],
    links: [
      { label: "visit site", href: "https://www.tambay.site" },
      { label: "read the story", href: "/blog/how-i-built-tambay" },
    ],
  },
  webProject(
    "vi+cola store",
    "storefront for vi+cola, a concept cola with b-complex vitamins and electrolytes and no caffeine. a shakeable can hero over a fizzing cola wave, scroll-driven sections for the strength, recovery, and glow flavors, an athletes section, and a fridge cart for ordering 12-packs.",
    "live-vicola-store",
    "https://vitcola-store.vercel.app/index.html",
    [...STATIC_SITE, "gsap", "lenis", "vercel"],
  ),
  {
    title: "wisker",
    category: "web development & design",
    description:
      "ai-assisted study platform that turns pdfs, slides, and images into summaries, quizzes, and flashcards for active recall.",
    image: "/works/web development and design/live-wisker.webp",
    liveUrl: "https://wisker-web.vercel.app",
    links: [{ label: "visit site", href: "https://wisker-web.vercel.app" }],
  },
  {
    ...webProject(
      "daryl fitness gym",
      "membership system that replaced a gym's paper sign-in sheet and whiteboard, built in exchange for a lifetime free membership. members register with their phone number and a pin, check whether they're active, expiring, or expired, and clock in with a qr code; the front desk renews plans, logs walk-ins, and can clock in members who have no phone or data.",
      "live-daryl-fitness-gym",
      "https://darylfitnessgym.vercel.app",
      ["next.js", "typescript", "tailwind css", "supabase", "vercel"],
    ),
    links: [
      { label: "visit site", href: "https://darylfitnessgym.vercel.app" },
      {
        label: "read the story",
        href: "/blog/trading-code-for-a-free-gym-membership",
      },
    ],
  },
  webProject(
    "ufabox",
    "muay thai betting landing page for ufabox - fight card, live odds, schedule, results, fighter profiles, and tournaments.",
    "hsd-muay-thai",
    "https://muaythai-page.vercel.app",
    [...STATIC_SITE, "vercel"],
  ),
  webProject(
    "georepute ai",
    "site for a business and marketing intelligence platform that maps how ai engines and search talk about a business - multilingual routes, a theme toggle, and interactive product sections.",
    "gintex-georepute",
    "https://georeputeshowcase.vercel.app",
    ["next.js", "tailwind css", "vercel"],
  ),
  {
    title: "animedelta",
    category: "web development & design",
    role: "web developer",
    description:
      "personal, original anime streaming app: an expo/react native mobile client plus a standalone rest api. a provider layer separates metadata, video and subtitles, and a resolver layer normalizes every source into a consistent shape - no scraping or drm bypass, only media you have the rights to use.",
    image: "/works/web development and design/screenshot-animedelta.webp",
    technologies: [
      "expo",
      "react native",
      "nativewind",
      "zustand",
      "tanstack query",
      "express",
      "prisma",
      "postgresql",
      "supabase",
    ],
    links: [
      { label: "view code", href: "https://github.com/rdeniele/AnimeDelta" },
    ],
  },
  {
    title: "otter lane",
    category: "web development & design",
    role: "app developer",
    description:
      "a group-ride app for cyclists and bike clubs in bacolod city, with runs as a second sport. riders host or join rides filtered by sport, time, and pace, chat with each ride's group, share live location during the ride, and add friends and groups. ollie the otter, the app's mascot, cheers you on. in development, built solo.",
    image: "/works/web development and design/otter-lane-home.webp",
    technologies: [
      "expo",
      "react native",
      "typescript",
      "supabase",
      "prisma",
      "react native maps",
    ],
  },
  {
    title: "alphadron",
    category: "web development & design",
    role: "web developer",
    description:
      "offline-first personal ai assistant for android (\"alphadex\"): voice or text goes through on-device whisper for speech-to-text, a local qwen3 model for reasoning and tool calls, sqlite for memory, and kokoro for speech back out. everything runs on the phone after the models are downloaded once.",
    image: "/works/web development and design/alphadron-today.png",
    technologies: [
      "expo",
      "react native",
      "llama.rn",
      "whisper.rn",
      "sherpa-onnx",
      "sqlite",
    ],
    links: [
      { label: "view code", href: "https://github.com/rdeniele/Alphadron" },
    ],
  },
  {
    title: "betacode",
    category: "web development & design",
    role: "web developer",
    description:
      "open-source, local-first ai coding agent: open a project, describe what you want, and it inspects the code, edits files, runs your tests, reads the failures, and fixes them - every change shown as a diff, every risky action behind an approval. desktop app and cli, talking to any openai-compatible endpoint (local models included, no api key needed).",
    image: "/works/web development and design/screenshot-betacode.webp",
    technologies: [
      "react",
      "tauri",
      "vite",
      "typescript",
      "prisma",
      "sqlite",
    ],
    links: [
      { label: "view code", href: "https://github.com/rdeniele/betacode" },
    ],
  },
  {
    title: "echolite",
    category: "web development & design",
    role: "web developer",
    description:
      "minimal android launcher and its product website: a clean app list, favorites dock, and custom themes, presented through an interactive theme preview, feature walkthroughs, a user guide, and a purchase flow.",
    image: "/works/web development and design/screenshot-echolite.webp",
    liveUrl: "https://echolite-launcher.vercel.app/web",
    technologies: ["kotlin", "android", "html", "css", "javascript", "vercel"],
    links: [
      { label: "visit site", href: "https://echolite-launcher.vercel.app/web" },
      { label: "view code", href: "https://github.com/rdeniele/Echolite" },
      { label: "download apk", href: "/downloads/EchoLite.apk" },
    ],
  },
  {
    title: "foxtrot mind",
    category: "web development & design",
    role: "web developer",
    description:
      "private, offline ai companion for android, with spaces to read, learn, and talk. runs a qwen3 model on the phone through llama.rn, with streamed replies and companion modes in a calm, dark-first interface.",
    image: "/works/web development and design/screenshot-foxtrot-mind.webp",
    technologies: ["expo", "react native", "typescript", "llama.rn"],
  },
  {
    title: "glooblet",
    category: "web development & design",
    role: "web developer",
    description:
      "product website for a windows mouse customization app: a character-led landing page with feature walkthroughs, practical guides to sensitivity and pointer settings, and a free installer download.",
    image: "/works/web development and design/screenshot-glooblet.webp",
    liveUrl: "https://glooblet.vercel.app",
    technologies: ["html", "css", "vercel"],
    links: [{ label: "visit site", href: "https://glooblet.vercel.app" }],
  },
  {
    title: "emerald horizons",
    category: "web development & design",
    role: "web developer",
    description:
      "pokemon-inspired auto-battle rpg prototype: explore a hoenn-style world, catch pokemon, drag your team onto a battle grid, press start, and call skills while the fight plays out in real time. unofficial, non-commercial fan project.",
    image: "/works/web development and design/pokemon-emerald-horizons-littleroot.png",
    technologies: ["next.js", "phaser", "tailwind css", "prisma", "supabase"],
  },
  {
    title: "home team capital",
    category: "web development & design",
    description: "landing page for a real estate investing brand.",
    image: "/works/web development and design/live-home-team-capital.webp",
    liveUrl: "https://hometeamcapital.vercel.app",
    links: [
      { label: "visit site", href: "https://hometeamcapital.vercel.app" },
    ],
  },
  {
    title: "coastal haven design + build",
    category: "web development & design",
    description:
      "landing page showcasing a gallery of designs for real estate projects.",
    image:
      "/works/web development and design/live-coastal-haven.webp",
    liveUrl: "https://www.coastalhaven-design-build.com",
    links: [
      {
        label: "visit site",
        href: "https://www.coastalhaven-design-build.com",
      },
    ],
  },
  {
    title: "dwell luxury rentals",
    category: "web development & design",
    description: "landing page for a luxury rentals real estate brand.",
    image: "/works/web development and design/live-dwell-luxury-rentals.webp",
    liveUrl: "https://www.dwelluxuryrentals.com",
    links: [{ label: "visit site", href: "https://www.dwelluxuryrentals.com" }],
  },
  {
    title: "home team luxury rentals",
    category: "web development & design",
    description: "landing page for a luxury rentals real estate brand.",
    image: "/works/web development and design/live-home-team-luxury-rentals.webp",
    liveUrl: "https://hometeamluxuryrentals.com",
    links: [{ label: "visit site", href: "https://hometeamluxuryrentals.com" }],
  },
  {
    title: "home team vacation rentals",
    category: "web development & design",
    description: "landing page for a vacation rentals real estate brand.",
    image: "/works/web development and design/HTVR-B4hj3Yjo.png",
  },
  {
    title: "camelback road",
    category: "web development & design",
    description:
      "scroll-driven listing page for a luxury estate at the foot of camelback mountain - a cinematic property tour for a real estate brokerage.",
    image: "/works/web development and design/live-camelback-road.webp",
    liveUrl: "https://camelbackroad.vercel.app",
    links: [{ label: "visit site", href: "https://camelbackroad.vercel.app" }],
  },
  {
    title: "artbliss hotel",
    category: "web development & design",
    description:
      "landing page for a nature-friendly hotel and real estate brand.",
    image: "/works/web development and design/live-artbliss-hotel.webp",
    liveUrl: "https://www.artblisshotel.com",
    links: [{ label: "visit site", href: "https://www.artblisshotel.com" }],
  },
  {
    title: "rise collective",
    category: "web development & design",
    description:
      "site for a fast-growing private real estate brand - investing, tax strategy, lending, and real estate under one roof.",
    image: "/works/web development and design/live-rise-collective.webp",
    liveUrl: "https://rise-collective.com",
    links: [{ label: "visit site", href: "https://rise-collective.com" }],
  },
  {
    title: "bnb turnkey",
    category: "web development & design",
    description:
      "site for a done-for-you short-term rental investing and management service, from sourcing the property to running it.",
    image: "/works/web development and design/live-bnb-turnkey.webp",
    liveUrl: "https://bnb-turnkey.com",
    links: [{ label: "visit site", href: "https://bnb-turnkey.com" }],
  },
  {
    title: "paradiso homes",
    category: "web development & design",
    description:
      "site for an ultra-luxury private homes brand covering second-home acquisition, design, management, and lifestyle experiences, with a built-in stay search.",
    image: "/works/web development and design/live-paradiso-homes.webp",
    liveUrl: "https://paradiso-homes.com",
    links: [{ label: "visit site", href: "https://paradiso-homes.com" }],
  },
  {
    title: "the str report",
    category: "web development & design",
    description:
      "site for a free short-term rental community - newsletter signup, investing tools, and resources for hosts and investors.",
    image: "/works/web development and design/live-the-str-report.webp",
    liveUrl: "https://thestrreport.com",
    links: [{ label: "visit site", href: "https://thestrreport.com" }],
  },
  {
    title: "sand key vacation rentals",
    category: "web development & design",
    description:
      "vacation rentals site for texas gulf coast homes and condos in port aransas, with availability search and owner management inquiries.",
    image: "/works/web development and design/live-sand-key-vacation-rentals.webp",
    liveUrl: "https://www.sandkeyvacationrentals.com",
    links: [{ label: "visit site", href: "https://www.sandkeyvacationrentals.com" }],
  },
  {
    title: "bnb construction",
    category: "web development & design",
    description:
      "site for a short-term rental renovation and new construction company, built around project showcases and a get-started flow.",
    image: "/works/web development and design/live-bnb-construction.webp",
    liveUrl: "https://bnbconstruction.co",
    links: [{ label: "visit site", href: "https://bnbconstruction.co" }],
  },
  {
    title: "cedar run resort",
    category: "web development & design",
    description:
      "booking site for a family-friendly resort condominium near the gulf beaches in bradenton, florida.",
    image: "/works/web development and design/live-cedar-run-resort.webp",
    liveUrl: "https://cedarrunresort.com",
    links: [{ label: "visit site", href: "https://cedarrunresort.com" }],
  },
  webProject(
    "mental health thailand",
    "informational hub on mental health in thailand - conditions, treatment approaches, recovery, and how to find professional support.",
    "hsd-mental-health-thailand",
    "https://mentalhealththailand.vercel.app",
    [...STATIC_SITE, "vercel"],
  ),
  webProject(
    "the cabin amsterdam",
    "dutch-language landing page for the cabin's amsterdam addiction rehab center - trust stats, a callback form, treatment methods, locations, and costs.",
    "hsd-cabin-rehab-amsterdam",
    "https://thecabin-rehab-amsterdam.vercel.app",
    [...STATIC_SITE, "vercel"],
  ),
  webProject(
    "5 letter words finder",
    "five-letter word finder with positional letter inputs, include and exclude filters, playable challenges with stats, and long-form guide content.",
    "hsd-five-letter-words",
    "https://five-letter-words.vercel.app",
    [...STATIC_SITE, "gsap", "vercel"],
  ),
  webProject(
    "wordarcade",
    "daily crossword answers page for unscramblex - tap-to-reveal clue previews, the full clue list, and solver faqs.",
    "hsd-nyt-crossword",
    "https://nyt-crossword-six.vercel.app",
    [...STATIC_SITE, "vercel"],
  ),
  webProject(
    "wordsprint",
    "daily wordle answer page for unscramblex - a spoiler-sealed reveal, progressive hints, and letter-frequency stats.",
    "hsd-wordle-answers",
    "https://wordle-answer-three.vercel.app",
    [...STATIC_SITE, "vercel"],
  ),
  {
    title: "simplabots",
    category: "web development & design",
    description:
      "ai platform with multiple agents and bots that help businesses automate and scale.",
    image: "/works/web development and design/live-simplabots.webp",
    liveUrl: "https://simplabots.com",
    links: [{ label: "visit site", href: "https://simplabots.com" }],
  },
  webProject(
    "anaphylaxis health",
    "clinical reference page on anaphylaxis - an emergency banner, at-a-glance facts, symptoms, treatment, prevention, and an interactive globe visualization.",
    "hsd-anaphylaxis-health",
    "https://anaphylaxishealth.netlify.app",
    [...STATIC_SITE, "globe.gl", "netlify"],
  ),
  {
    title: "budyet",
    category: "web development & design",
    description: "design and build for a budgeting web app.",
    image: "/works/web development and design/BudYet.png",
  },
  webProject(
    "copyup ai",
    "landing page for copyup.ai, an organic marketing operating system - seo, ai search, content, and multi-platform publishing, told through product ui mockups.",
    "gintex-copyup",
    "https://copyup-landing.vercel.app",
    ["next.js", "tailwind css", "vercel"],
  ),
  {
    title: "finsensei chat ai",
    category: "web development & design",
    description: "web app design for an ai finance chat assistant.",
    image: "/works/web development and design/finsenseichatAI.png",
  },
  {
    title: "mybot",
    category: "web development & design",
    description: "web app design for a chatbot platform.",
    image: "/works/web development and design/myBot.png",
  },
  {
    title: "notejewel ai",
    category: "web development & design",
    description: "web app design for an ai note-taking tool.",
    image: "/works/web development and design/noteJewel_AI.png",
  },
  {
    title: "signiton",
    category: "web development & design",
    description: "design for an e-signature web app.",
    image: "/works/web development and design/SignItOn.jpg",
  },
  webProject(
    "the cabin thailand",
    "long-form landing page for a depression and mental health retreat in thailand, with scrollable section navigation, therapy content, and consultation calls to action.",
    "hsd-the-cabin-mental-health",
    "https://thecabinmentalhealth.vercel.app",
    [...STATIC_SITE, "vercel"],
  ),
  {
    title: "thoughts",
    category: "web development & design",
    description: "website design for thoughts.",
    image: "/works/web development and design/thoughts.png",
  },

  // game development
  {
    title: "habal-habal simulator",
    category: "game development",
    role: "game developer",
    description:
      "low-poly 3d motorcycle-taxi simulator for pc, set in bacolod city. take bookings on sakay, a fictional rider app, follow the gps to each passenger, ride smoothly for a good rating, and get home before the day ends. there is a story mode with driving school and a license, a motor shop to buy, rent, or repair, daily needs, and passenger dialogue in hiligaynon.",
    images: [
      "/works/game development/habal-habal-city.webp",
      "/works/game development/habal-habal-nanay.webp",
    ],
    technologies: ["godot 4", "gdscript", "windows"],
  },

  // video editing
  {
    title: "still here - higgsfield talent contest",
    category: "video editing",
    description:
      "still here, a short animated film i made for the higgsfield talent contest.",
    image: "https://i.ytimg.com/vi/oyucquso8hY/hqdefault.jpg",
    links: [
      {
        label: "watch",
        href: "https://youtu.be/oyucquso8hY",
      },
    ],
  },
  {
    title: "glass skeleton - ai explainer",
    category: "video editing",
    description:
      "short-form explainer starring an ai-generated glass-body character whose skeleton shows through, cut with bold word-by-word captions.",
    image: "/works/video/glass-skeleton.webp",
    links: [
      {
        label: "watch",
        href: "https://drive.google.com/file/d/1iQ7lCwKsWPkpJQF4dF35IiOx828l6waI/view?usp=sharing",
      },
    ],
  },
  {
    title: "ronddpixels - my tiktok",
    category: "video editing",
    description:
      "short-form videos i shoot and edit for my own tiktok, @ronddpixels_, including the daryl fitness gym build series.",
    links: [
      {
        label: "watch 1",
        href: "https://www.tiktok.com/@ronddpixels_/video/7709349721466244372",
      },
      {
        label: "watch 2",
        href: "https://www.tiktok.com/@ronddpixels_/video/7709448963807530261",
      },
      {
        label: "watch 3",
        href: "https://www.tiktok.com/@ronddpixels_/video/7708809663436918022",
      },
    ],
  },
  {
    title: "airi chwan - tiktok edits",
    category: "video editing",
    description:
      "short-form vertical edits for the tiktok creator @airi_chwan - hooks, captions, and pacing built for the feed.",
    links: [
      {
        label: "watch 1",
        href: "https://www.tiktok.com/@airi_chwan/video/7709127359441489173",
      },
      {
        label: "watch 2",
        href: "https://www.tiktok.com/@airi_chwan/video/7708549320890486017",
      },
      {
        label: "watch 3",
        href: "https://www.tiktok.com/@airi_chwan/video/7708092786272177428",
      },
    ],
  },
  {
    title: "aniwhatda - anime shorts",
    category: "video editing",
    description:
      "anime edits for aniwhatda on tiktok and youtube shorts: toji's aura in jujutsu kaisen, the maquia scene that hits different, and a ranking of the most insane fight animation.",
    image: "https://i.ytimg.com/vi/8zG1o03a9aE/hqdefault.jpg",
    links: [
      {
        label: "watch 1",
        href: "https://www.tiktok.com/@aniwhatda/video/7705011739812793608",
      },
      {
        label: "watch 2",
        href: "https://www.youtube.com/shorts/8zG1o03a9aE",
      },
      {
        label: "watch 3",
        href: "https://www.youtube.com/shorts/Lpf0Ajr0RSs",
      },
      {
        label: "watch 4",
        href: "https://www.youtube.com/shorts/794j14rn3xc",
      },
    ],
  },
  {
    title: "georepute ai video ads",
    category: "video editing",
    description:
      "series of video ads for georepute.ai, the platform that maps how ai engines and search talk about a business.",
    image: "/works/video/georepute-ad-1.webp",
    links: [
      {
        label: "watch 1",
        href: "https://drive.google.com/file/d/1MYGDACWYMmr-s0XJxbql6ZsS_ZixDNE_/view?usp=sharing",
      },
      {
        label: "watch 2",
        href: "https://drive.google.com/file/d/1mubGpTKOgaDKl8BcsLsXNj7aDSM5bPNc/view?usp=sharing",
      },
      {
        label: "watch 3",
        href: "https://drive.google.com/file/d/1gJ6349wgxX34xLVZ9eAsYAAF7C_bBTHI/view?usp=sharing",
      },
    ],
  },
  {
    title: "wisker app demo ad",
    category: "video editing",
    description: "app demo ad walking through the wisker experience.",
    image: "/works/video/wisker-demo.webp",
    links: [
      {
        label: "watch",
        href: "https://drive.google.com/file/d/1x5e0d1rkHDghiSXku-f5odrZiXcWmaQi/view?usp=sharing",
      },
    ],
  },
  {
    title: "wisker app demo ad 2",
    category: "video editing",
    description: "follow-up demo ad for the wisker app.",
    image: "/works/video/wisker-demo-2.webp",
    links: [
      {
        label: "watch",
        href: "https://drive.google.com/file/d/10_RWf2oZj4SInH-FPBJLYDVNfFDvyU_u/view?usp=sharing",
      },
    ],
  },
  {
    title: "podcast",
    category: "video editing",
    description: "podcast episode edit - pacing, cuts, and polish.",
    image: "/works/video/podcast.webp",
    links: [
      {
        label: "watch",
        href: "https://drive.google.com/file/d/1D4mXrkCRrOo98vIfYKnTaL7s3grNKIwQ/view?usp=sharing",
      },
    ],
  },
  {
    title: "real estate marketing ad",
    category: "video editing",
    description: "marketing ad edit for a real estate brand.",
    image: "/works/video/real-estate.webp",
    links: [
      {
        label: "watch",
        href: "https://drive.google.com/file/d/1IurR70QbXLRynB_Wagbt2D12st5BkAZ0/view?usp=sharing",
      },
    ],
  },
  {
    title: "psychology brand",
    category: "video editing",
    description: "video edit for a psychology brand.",
    image: "/works/video/psychology.webp",
    links: [
      {
        label: "watch",
        href: "https://drive.google.com/file/d/1AD7BrXsZHovCRug_BGZ4Vg6g9S1Hx4oT/view?usp=sharing",
      },
    ],
  },
  {
    title: "sticker brand - ai ugc",
    category: "video editing",
    description: "ai-generated ugc-style ad for a sticker brand.",
    image: "/works/video/sticker.webp",
    links: [
      {
        label: "watch",
        href: "https://drive.google.com/file/d/1KyIar_4wH6d8mC-YwM0-k0uv7xpuC8lv/view?usp=sharing",
      },
    ],
  },
  {
    title: "ointment brand - ai ugc",
    category: "video editing",
    description: "ai-generated ugc-style ad for a skincare ointment brand.",
    image: "/works/video/ointment.webp",
    blurImage: true,
    links: [
      {
        label: "watch",
        href: "https://drive.google.com/file/d/1diYrC55z3HnEEkIPQu_kjse1OBfvHOl7/view?usp=sharing",
      },
    ],
  },
  {
    title: "paint brand",
    category: "video editing",
    description: "series of video ads edited for a paint brand.",
    image: "/works/video/paint.webp",
    blurImage: true,
    links: [
      {
        label: "watch 1",
        href: "https://drive.google.com/file/d/1_pWsPxmW8y6EUEOzMhUjlnt8HARxUyO-/view?usp=sharing",
      },
      {
        label: "watch 2",
        href: "https://drive.google.com/file/d/11yrpjC4uPG-C7PbXeTNTcXGIPcBL0k8s/view?usp=sharing",
      },
      {
        label: "watch 3",
        href: "https://drive.google.com/file/d/1ygLauzZ6PC5UIeSMzcvWGqKBgJH2J05Y/view?usp=sharing",
      },
    ],
  },
  {
    title: "ai saas company",
    category: "video editing",
    description:
      "series of video ads for an ai saas company, where i worked as a full-stack marketer.",
    image: "/works/video/saas.webp",
    blurImage: true,
    links: [
      {
        label: "watch 1",
        href: "https://drive.google.com/file/d/1w2vr-BchDMX5H9TzNdEos_e30ST770PJ/view?usp=sharing",
      },
      {
        label: "watch 2",
        href: "https://drive.google.com/file/d/1s4Qnsqa_MblC_0IAw548l6OoEDG6q_X-/view?usp=sharing",
      },
      {
        label: "watch 3",
        href: "https://drive.google.com/file/d/15gKuDvTUfBUCoZ3r223w-PKzqWNpC8_y/view?usp=sharing",
      },
      {
        label: "watch 4",
        href: "https://drive.google.com/file/d/1qcqOdgKBZX7YttknwdnAPaFEB0lVaacq/view?usp=sharing",
      },
      {
        label: "watch 5",
        href: "https://drive.google.com/file/d/17rI_WEqtyqzFPMLBkS2RNvxMuccarK2I/view?usp=sharing",
      },
      {
        label: "watch 6",
        href: "https://drive.google.com/file/d/1aj9sDpyMTYYg_wXG8yWiPVDbm7hlyk2E/view?usp=sharing",
      },
      {
        label: "watch 7",
        href: "https://drive.google.com/file/d/1GOKdOzVG7z_9dPohuyxYcyFNekvepjyB/view?usp=sharing",
      },
    ],
  },

  // digital art
  {
    title: "vi+cola new year poster",
    category: "digital art",
    description:
      "new year poster for vi+cola: a three can gift box of the flavor line under red spotlights and fireworks, with the headline taste the new beginnings and a 20% off badge.",
    image: "/works/graphics/vi-cola-new-year/poster.webp",
  },
  {
    title: "vi+cola logo",
    category: "digital art",
    description:
      "logo for vi+cola, a concept cola with vitamin b complex: the wordmark with a yellow plus sign and an orange cola, shown horizontal and as a vertical version for the can.",
    images: [
      "/works/graphics/vi-cola-logo/horizontal.webp",
      "/works/graphics/vi-cola-logo/vertical.webp",
    ],
  },
  {
    title: "vi+cola glow poster",
    category: "digital art",
    description:
      "poster for the vi+cola glow flavor, enriched with collagen: a pink poster with the headline taste the glow in every sip, a can splashing out of a cola wave, and the flavor's benefit list.",
    image: "/works/graphics/vi-cola-posters/glow.webp",
  },
  {
    title: "vi+cola recovery poster",
    category: "digital art",
    description:
      "poster for the vi+cola recovery flavor, enriched with magnesium glycinate: a teal poster with the headline taste the recovery in every sip and the line recharge your day.",
    image: "/works/graphics/vi-cola-posters/recovery.webp",
  },
  {
    title: "vi+cola strength poster",
    category: "digital art",
    description:
      "poster for the vi+cola strength flavor, enriched with b-complex vitamins and electrolytes: a charcoal poster with the headline taste the vitality in every sip and the line unleash your power.",
    image: "/works/graphics/vi-cola-posters/strength.webp",
  },
  {
    title: "vi+cola flavor line",
    category: "digital art",
    description:
      "packaging design for the vi+cola flavor line: strength, recovery, and glow. each flavor gets its own wraparound can label on the same black base, with its own accent color and one benefit icon: magnesium glycinate for recovery, collagen for glow. shown as three wraps and a three can mockup of the full line.",
    images: [
      "/works/graphics/vi-cola-flavors/mockup.webp",
      "/works/graphics/vi-cola-flavors/strength.webp",
      "/works/graphics/vi-cola-flavors/recovery.webp",
      "/works/graphics/vi-cola-flavors/glow.webp",
    ],
  },
  {
    title: "pulse cola can label",
    category: "digital art",
    description:
      "packaging design for pulse cola, a concept sports soda with vitamin b complex for athletes 18 to 35: a wraparound can label and a three view can mockup.",
    images: [
      "/works/graphics/pulse-cola/can-mockup.webp",
      "/works/graphics/pulse-cola/label.webp",
    ],
  },
  {
    title: "glass skeleton character - ai image generation",
    category: "digital art",
    description:
      "ai-generated character model for a short-form explainer series: a translucent glass body with the full skeleton visible, shown plain and in a lab coat.",
    images: [
      "/works/graphics/glass-skeleton/glass-body.webp",
      "/works/graphics/glass-skeleton/lab-coat.webp",
    ],
  },
  {
    title: "copyup ai carousel",
    category: "digital art",
    description:
      "carousel post for copyup.ai: five slides on why customers trust the business that shows up consistently, closing on a call-to-action slide.",
    images: [
      "/works/graphics/carousel/slide-1.webp",
      "/works/graphics/carousel/slide-2.webp",
      "/works/graphics/carousel/slide-3.webp",
      "/works/graphics/carousel/slide-4.webp",
      "/works/graphics/carousel/slide-5.webp",
      "/works/graphics/carousel/slide-6.webp",
    ],
  },
  {
    title: "tambay feature posts",
    category: "digital art",
    description:
      "set of twelve launch posts for tambay, one per feature: apps, themes, meowp3 and its shared queue, mung the cat, profiles, stickers, the soundboard, and voice messages.",
    images: [
      "apps-take-tambayan-with-you",
      "barkada-your-look",
      "meowp3-1-play-together",
      "meowp3-2-queue",
      "mung-1-meet-mung",
      "mung-2-vibing",
      "mung-feed-him-or-else",
      "profile-pick-your-cat",
      "soundboard-hit-the-air-horn",
      "stickers-say-it-with-a-cat",
      "themes-make-it-yours",
      "voice-messages-say-it-out-loud",
    ].map((name) => `/works/graphics/tambay/${name}.webp`),
  },
  {
    title: "georepute pre-marketing review",
    category: "digital art",
    description:
      "social post for georepute.ai promoting its pre-marketing review: see what google shows, see what ai says, and know the gap before you spend.",
    image: "/works/graphics/gintex/banner1.png",
  },
  {
    title: "georepute banner",
    category: "digital art",
    description:
      "wide brand banner for georepute.ai built around its logo mark and the line: see where your business is recognized, recommended and chosen.",
    image: "/works/graphics/gintex/gintexbanner.png",
  },
  {
    title: "wisker pubmat",
    category: "digital art",
    description: "publication material designed for wisker.",
    image: "/works/graphics/wiskerpubmat.png",
  },
  {
    title: "wisker",
    category: "digital art",
    description: "social media graphic for wisker.",
    image: "/works/graphics/wisker2.jpg",
  },
  {
    title: "handyranie",
    category: "digital art",
    description: "brand graphic for handyranie.",
    image: "/works/graphics/handyranie.png",
  },
  {
    title: "haulivo",
    category: "digital art",
    description: "brand graphic for haulivo.",
    image: "/works/graphics/haulivo.png",
  },
  {
    title: "hayde park hotel",
    category: "digital art",
    description: "graphic design for hayde park hotel.",
    image: "/works/graphics/haydeparkhotel.png",
  },
  {
    title: "legality",
    category: "digital art",
    description: "graphic design for legality.",
    image: "/works/graphics/legality.png",
  },
  {
    title: "thoughts",
    category: "digital art",
    description: "brand graphic for thoughts.",
    image: "/works/graphics/thoughts.png",
  },
  {
    title: "vireonest",
    category: "digital art",
    description: "brand graphic for vireonest.",
    image: "/works/graphics/vireonest.png",
  },
];

export type ExperienceRole = {
  title: string;
  period: string;
  type?: string;
  current?: boolean;
  bullets: string[];
};

export type Experience = {
  company: string;
  location: string;
  roles: ExperienceRole[];
};

export const experience: Experience[] = [
  {
    company: "gintex.ai",
    location: "remote",
    roles: [
      {
        title: "video editor, web developer & marketing",
        period: "jun 2026 - sep 2026",
        type: "part-time",
        bullets: [
          "cut product marketing videos with a mixed toolkit: capcut for the edit, elevenlabs for voice, and higgsfield and claude for generated shots and design.",
          "built two kinds of web projects: straight marketing landing pages, and landing pages wired to a cms, ai, and a backend that keep publishing on their own, turning a fed list of topics into seo-tuned posts.",
          "ideated the marketing angles for reaching and holding the audience, and automated the workflows behind them.",
        ],
      },
    ],
  },
  {
    company: "holistic seo digital",
    location: "remote",
    roles: [
      {
        title: "web developer",
        period: "jul 2026 - sep 2026",
        type: "part-time",
        bullets: [
          "built landing pages and handled the technical side of web projects, including domains, dns, and nameserver configuration.",
          "worked across figma, figma-to-code, codepen, claude, and website builders to move quickly from design to a finished page.",
        ],
      },
    ],
  },
  {
    company: "the rise collective",
    location: "florida, usa - remote",
    roles: [
      {
        title: "technical marketing & web systems specialist",
        period: "jan 2026 - mar 2026",
        bullets: [
          "built and optimized responsive web applications and landing pages, translating figma and canva designs into high-quality ui with strong ux consistency across devices.",
          "developed 5+ responsive websites from figma and canva designs, contributing to a 30-40% improvement in engagement.",
        ],
      },
      {
        title: "marketing data & analytics specialist",
        period: "dec 2025 - jan 2026",
        type: "contract",
        bullets: [
          "implemented google analytics and google tag manager for full tracking coverage across key user events, building reporting dashboards that cut manual reporting time by 50%.",
          "analyzed performance data to identify bottlenecks, driving a 20% improvement in conversion-related metrics.",
        ],
      },
      {
        title: "technical marketing & web systems specialist",
        period: "jan 2024 - feb 2025",
        bullets: [
          "designed and developed 10+ responsive websites with user-focused ui, improving load times by 30%+ and core web vitals.",
          "managed ongoing maintenance, including bug fixes, updates, and performance improvements.",
        ],
      },
    ],
  },
  {
    company: "outrank strategy",
    location: "centerville, ut - remote",
    roles: [
      {
        title: "front-end and ai developer",
        period: "jun 2025 - feb 2026",
        type: "full-time",
        bullets: [
          "developed and maintained responsive front-end interfaces for ai-powered saas platforms using next.js and tailwind css, as part of a 3-person front-end team within a 6-developer team.",
          "ensured ui quality through front-end testing, debugging, and git-based version control, working closely with back-end developers for smooth integration and deployment.",
        ],
      },
    ],
  },
  {
    company: "green module systems",
    location: "bacolod city, philippines",
    roles: [
      {
        title: "software developer",
        period: "jun 2024 - aug 2024",
        type: "intern",
        bullets: [
          "developed and deployed finance and hr systems using laravel and codeigniter, improving operational efficiency by 60%.",
          "managed application deployment and server environments, handling maintenance and debugging for internal tools.",
        ],
      },
    ],
  },
];

export const skillGroups = [
  {
    group: "development",
    skills: [
      "frontend development",
      "backend development",
      "web development",
      "web design",
      "ui design",
      "ux design",
      "landing page design",
      "conversion-focused design",
    ],
  },
  {
    group: "marketing & content",
    skills: [
      "digital marketing",
      "content creation",
      "content strategy",
      "social media content creation",
      "short-form video content",
      "ugc-style content creation",
      "marketing campaign support",
      "paid ads management (boosted posts)",
    ],
  },
  {
    group: "analytics",
    skills: ["google analytics", "google tag manager", "analytics tracking"],
  },
  {
    group: "design & video",
    skills: [
      "digital art",
      "graphic design",
      "brand identity design",
      "ai image generation",
      "video editing",
      "motion graphics",
    ],
  },
];

export const services = [
  {
    title: "digital marketing and content creation",
    description:
      "social media management, seo, content creation, and campaigns that grow your brand.",
  },
  {
    title: "web development & design",
    description:
      "modern, responsive, and fast websites, designed and built from the ground up.",
  },
  {
    title: "web apps & dashboards",
    description: "custom web applications, admin dashboards, and tools that make everyday workflows easier.",
  },
  {
    title: "mobile & desktop apps",
    description: "cross-platform applications for android, windows, and the web, built around your product and its users.",
  },
  {
    title: "backend & api development",
    description: "databases, authentication, custom apis, and third-party integrations that connect your product together.",
  },
  {
    title: "website improvements & maintenance",
    description: "responsive fixes, performance improvements, accessibility updates, and ongoing care for existing websites.",
  },
  {
    title: "video editing",
    description:
      "engaging edits for promos, socials, and events, from raw footage to final cut.",
  },
  {
    title: "digital art",
    description:
      "illustrations, posters, and custom artwork with a distinct personal style.",
  },
];

/* ---------------------------------------------------------------------------
 * dashboard content
 * ------------------------------------------------------------------------- */

export const identity = {
  greeting: "hi, i'm",
  name: "ron deniele d. paragoso",
  /** cycled by the typewriter, and listed in full on the identity card */
  roles: ["web developer", "web designer", "video editor", "marketer"],
  /** one-line positioning statement shown on the identity card */
  statement: "i build brands and experiences that feel simple and work beautifully.",
  /** compact role line used in the sidebar under the portrait */
  roleLine: "web developer · web designer · video editor · marketer",
  portrait: "/works/ron_hero_image.png",
};

/** the about story, broken into short readable sections rather than one block */
export const about = {
  lede:
    "i'm ron, a multidisciplinary creative working across digital marketing and content creation, web development and design, video editing, and digital art.",
  sections: [
    {
      label: "origin",
      body:
        "it started young, with a love for drawing that grew into painting, digital art, and every creative discipline i could get my hands on.",
    },
    {
      label: "grit",
      body:
        "i also grew up gaming, especially mmorpgs and strategy games. years of grinding taught me patience and grit, and a mindset of never giving up, something that shows up in how i approach every project today.",
    },
    {
      label: "craft",
      body:
        "in college i took up computer science, which let me merge that technical foundation with my creative side, building websites and web designs where art and code work together. from there i expanded into video editing, graphics design, and logo design.",
    },
    {
      label: "ai",
      body:
        "more recently, i've been learning and working with ai, using it to assist my workflow, increase efficiency, and raise the quality of what i deliver, without losing the human creativity behind it.",
    },
    {
      label: "philosophy",
      body:
        "through it all, i love keeping things minimal: clear messaging, clean layouts, and work that speaks for itself. whether it's growing a brand online, building a website, cutting a video, or painting something from scratch, i bring the same care to every project.",
    },
  ],
};

export const contact = {
  prompt: "have a project in mind or just want to say hi?",
  email: siteConfig.email,
  typeformId: "01KY00H0BEYVDEVT9K7ZZ3DKT6",
  socials: [
    { label: "linkedin", href: "https://www.linkedin.com/in/rondparagoso" },
    { label: "github", href: "https://github.com/rdeniele" },
  ],
};

export const careerBlurb =
  "the roles that shaped how i work today, from interning on backend systems to building web apps, running marketing analytics, to working across development and marketing at once.";

/**
 * the dev persona's pitch and stack. shown on /web and fed to its metadata and
 * structured data, so the page and what search and answer engines read agree.
 */
export const devProfile = {
  role: "full stack & AI-native developer",
  jobTitle: "Full Stack Web, Mobile and Desktop App Developer",
  pitch:
    "Multidisciplinary developer, designer, and creator. I plan, architect, design, build, and ship products end to end, then market them with video and content.",
  process: ["plan", "architect", "design", "build", "ship", "manage"],
  availability: "open to full-time, contract, and freelance work",
  stack: [
    "next.js",
    "react",
    "react native",
    "typescript",
    "node.js",
    "laravel",
    "php",
    "python",
    "django",
    ".net",
    "supabase",
    "postgresql",
    "mysql",
    "tailwind css",
    "html & css",
    "PERN stack",
    "claude code",
    "codex",
  ],
};
