import { works, type Work } from "@/lib/site";

export const chapters = [
  {
    id: "web", title: "Full-stack developer", role: "Full-stack developer",
    intro: "I design websites and build the interfaces, APIs, and databases behind them. I also develop mobile apps, desktop software, games, and AI tools that automate everyday tasks.",
    formats: "Web design, web development, mobile apps, software, games, and AI automation",
    tools: ["Figma", "Next.js", "React Native", "TypeScript", "Node.js", "Python", "PostgreSQL", "Godot"],
    pitch: "I’m a full-stack developer building web and mobile apps, desktop software, games, and AI tools.",
  },
  {
    id: "video-editor", title: "Video Editing", role: "Video editor",
    intro: "I write scripts and cut ads, demos, and short videos for the feed. I start with a strong hook, then use pacing, sound, and captions to keep the story clear.",
    formats: "TikTok, YouTube Shorts, Instagram Reels, ads, and podcasts",
    tools: ["Premiere Pro", "CapCut", "ElevenLabs", "Higgsfield", "Claude"],
    pitch: "I turn scripts and footage into ads, demos, and short films.",
  },
  {
    id: "art", title: "Graphic Design & Social Content", role: "Graphic designer & digital artist",
    intro: "I design carousels that teach, posts that introduce product features, and banners that carry a brand across platforms. I also use AI image generation for characters and concepts.",
    formats: "Carousels, launch posts, banners, packaging, and brand graphics",
    tools: ["Canva", "Figma", "Higgsfield", "Claude"],
    pitch: "I design launch posts, brand graphics, and social campaigns.",
  },
  {
    id: "marketing", title: "Marketing, Analytics & Email", role: "Digital marketer",
    intro: "I set up tracking to see where people drop off, then use that data to improve campaigns. I plan emails around who the audience is and what they already buy.",
    formats: "Event tracking, reporting dashboards, audience personas, and email campaigns",
    tools: ["Google Analytics 4", "Tag Manager", "Canva", "Figma", "Claude"],
    pitch: "",
  },
] as const;

export type Discipline = Exclude<typeof chapters[number]["id"], "marketing">;

export const developmentSkills = [
  {
    title: "Web design & development",
    intro: "I design responsive sites and build everything from the interface to the database. For Camel House, I turned a property listing into a tour that unfolds as you scroll.",
    tools: ["Figma", "Next.js", "React", "Node.js", "PostgreSQL"],
  },
  {
    title: "Mobile apps & software development",
    intro: "I build mobile and desktop apps. Tambay brings voice rooms, screen sharing, and a shared music queue to Android, Windows, and the web from one codebase.",
    tools: ["React Native", "Expo", "Capacitor", "Tauri"],
  },
  {
    title: "AI-native development",
    intro: "I build products around AI. Wisker turns study materials into quizzes and flashcards. Foxtrot Mind runs a language model directly on an Android phone so it works offline.",
    tools: ["AI development", "LLM integration", "On-device inference"],
  },
  {
    title: "AI-assisted development",
    intro: "I use Claude Code and Codex to plan features, write code, and test changes. I also built BetaCode, a local coding agent that shows its edits for review.",
    tools: ["Claude Code", "Codex", "BetaCode"],
  },
  {
    title: "AI automations",
    intro: "I connect AI models to APIs and content management systems. For Gintex AI, I built a workflow that turns a list of topics into posts and publishes them automatically.",
    tools: ["APIs", "CMS integration", "Automated publishing"],
  },
  {
    title: "Game development",
    intro: "I built Habal-Habal Simulator, a 3D motorcycle taxi game set in Bacolod City. Players take bookings, navigate traffic, and manage a driver’s daily expenses.",
    tools: ["Godot 4", "GDScript", "Windows"],
  },
];

const websites: Work[] = [
  ["The Rise Collective", "rise", "rise-collective.com", "Real estate investing, lending, and tax strategy."],
  ["Paradiso Homes", "paradiso", "paradiso-homes.com", "Luxury private homes with a stay search."],
  ["BNB Turnkey", "bnb", "bnb-turnkey.com", "Short-term rental investing service."],
  ["The STR Report", "str", "thestrreport.com", "Short-term rental community and newsletter."],
  ["Cedar Run Resort", "cedar", "cedarrunresort.com", "Booking site for a Florida resort."],
  ["CopyUp AI", "copyup", "copyup-landing.vercel.app", "Landing page built around the product interface."],
].map(([title, file, domain, description]) => ({
  title, description, category: "web development & design",
  liveUrl: `https://${domain}/`, image: `/portfolio/${file}.png`,
}));

export const collection = {
  web: [...websites, ...works.filter(w => w.category === "web development & design" || w.category === "game development")]
    .map(w => w.title === "camelback road" ? { ...w, title: "Camel House" } : w),
  "video-editor": works.filter(w => w.category === "video editing").map(w => {
    if (w.title.startsWith("still here")) return { ...w, image: "/portfolio/still.jpeg" };
    if (w.title.startsWith("aniwhatda")) return { ...w, image: "/portfolio/shorts.jpeg" };
    if (!w.title.startsWith("airi chwan")) return w;
    return {
      ...w, image: "/portfolio/airi0.jpeg",
      links: ["7708092786272177428", "7708549320890486017", "7709127359441489173",
        "7711135947076685076", "7711744474296241428", "7713225538101333269"].map((id, i) => ({
        label: ["Meet Airi", "You don’t have to fix everything", "Keyboard upgrade", "Attack Shark X85 Pro", "Momo’s keyboard now", "One small revision"][i],
        href: `https://www.tiktok.com/@airi_chwan/video/${id}`,
      })),
    };
  }),
  art: works.filter(w => w.category === "digital art"),
};

export const highlights = {
  web: [
    ["tambay", "Tambay", "Give Filipino friend groups a place to hang out online.", "I designed and built the app and its launch posts.", "Keep voice rooms, screen sharing, and shared video running from one codebase.", "I launched on the web, Windows, and Android with a shared music queue and custom themes.", "336", "signups in the first three days"],
    ["daryl fitness gym", "Daryl Fitness Gym", "Replace the gym’s paper sign-in sheet and membership whiteboard.", "I designed and built the app in exchange for a lifetime membership.", "Members needed to check in even without a phone or mobile data.", "Members scan a QR code. Front desk staff can also check people in, renew plans, and log walk-ins."],
    ["The Rise Collective", "The Rise Collective", "Bring investing, tax strategy, lending, and real estate together in one place.", "I built the sites from Figma and Canva designs and managed tracking and updates.", "Keep pages fast and consistent across devices as the brand grew.", "I built over 15 responsive sites and improved load times by more than 30%.", "30–40%", "increase in engagement across the sites I built"],
  ],
  "video-editor": [
    ["georepute ai video ads", "GeoRepute AI video ads", "Show how GeoRepute tracks what search engines and AI say about a business.", "I wrote the scripts, edited the series, and designed the website and social posts.", "Explain AI search reputation in a few seconds.", "Three ads share a visual identity with the website, banner, and social post."],
  ],
};
