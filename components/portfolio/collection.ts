import { works, type Work } from "@/lib/site";

export const chapters = {
  web: {
    title: "Full-stack development",
    skills: [
      ["Front end", ["html", "css", "javascript", "react", "nextjs", "tailwind"]],
      ["Back end", ["node", "express", "php", "laravel", "python", "django", "dotnet"]],
      ["Databases", ["postgres", "mysql", "supabase"]],
      ["Design & site builders", ["figma", "wix", "webflow", "wordpress", "shopify"]],
      ["Developer tools & AI", ["vscode", "github", "claude"]],
      ["Marketing analytics", ["analytics", "tagmanager"]],
    ],
  },
  "video-editor": {
    title: "Video editing",
    skills: [
      ["Video editing & generation", ["capcut", "higgsfield"]],
      ["Scripts & voiceovers", ["claude", "elevenlabs"]],
    ],
  },
  art: {
    title: "Art & graphic design",
    skills: [
      ["Graphic design", ["canva", "figma"]],
      ["AI image generation & editing", ["higgsfield"]],
    ],
  },
} as const;

export type Discipline = keyof typeof chapters;

export const toolNames = {
  html: "HTML5", css: "CSS3", javascript: "JavaScript", react: "React", nextjs: "Next.js",
  tailwind: "Tailwind CSS", node: "Node.js", express: "Express", php: "PHP", laravel: "Laravel",
  python: "Python", django: "Django", dotnet: ".NET Core", postgres: "PostgreSQL",
  mysql: "MySQL", supabase: "Supabase", figma: "Figma", wix: "Wix", webflow: "Webflow",
  wordpress: "WordPress", shopify: "Shopify", vscode: "Visual Studio Code", github: "GitHub",
  claude: "Claude", analytics: "Google Analytics", tagmanager: "Google Tag Manager",
  capcut: "CapCut", elevenlabs: "ElevenLabs", higgsfield: "Higgsfield", canva: "Canva",
};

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
