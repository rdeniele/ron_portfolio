import {
  Archivo,
  Bebas_Neue,
  DM_Sans,
  Geist,
  Geist_Mono,
  Pixelify_Sans,
  Press_Start_2P,
  Syne,
} from "next/font/google";

/*
 * Every persona keeps to three typefaces or fewer. Each font exposes a CSS
 * variable; the persona root maps them onto the display / body / meta roles.
 * Only the web fonts preload, because every route shows them first (the blog
 * and the /web page). The others load with the page that uses them.
 */

export const geist = Geist({ subsets: ["latin"], variable: "--f-geist", display: "swap" });
export const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--f-geist-mono", display: "swap" });

export const pixelify = Pixelify_Sans({ subsets: ["latin"], variable: "--f-pixelify", display: "swap", preload: false });
export const pressStart = Press_Start_2P({ subsets: ["latin"], weight: "400", variable: "--f-press", display: "swap", preload: false });

export const bebas = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--f-bebas", display: "swap", preload: false });
export const archivo = Archivo({ subsets: ["latin"], variable: "--f-archivo", display: "swap", preload: false });

export const syne = Syne({ subsets: ["latin"], variable: "--f-syne", display: "swap", preload: false });
export const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-dm", display: "swap", preload: false });

export const webFonts = `${geist.variable} ${geistMono.variable}`;
export const gameFonts = `${pixelify.variable} ${pressStart.variable}`;
export const videoFonts = `${bebas.variable} ${archivo.variable} ${geistMono.variable}`;
export const artFonts = `${syne.variable} ${dmSans.variable}`;

export const stageFonts = syne.variable;
export const handheldFonts = `${pixelify.variable} ${pressStart.variable} ${syne.variable}`;
