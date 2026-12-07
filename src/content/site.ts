/**
 * All personal content for the portfolio lives in this file.
 *
 * Anything wrapped in [square brackets] is a placeholder: replace it with your
 * own details, or delete the entry. Empty strings ("") hide the related link.
 */
import type { StaticImageData } from "next/image";

import type { LogoName } from "@/components/logo";

import atomControl from "./images/atom-control.png";
import atomControlLight from "./images/atom-control-light.png";
import atomControlSettings from "./images/atom-control-settings.png";
import glint from "./images/glint.png";
import glintEditor from "./images/glint-editor.png";
import glintSettings from "./images/glint-settings.png";
import senseDark from "./images/sense-dark.png";
import senseLight from "./images/sense-light.png";
import tokenBar from "./images/tokenbar.png";
import ula from "./images/ula.png";

/* -------------------------------------------------------------------------- */
/* Profile                                                                     */
/* -------------------------------------------------------------------------- */

export const profile = {
  name: "Mohan",
  /** Short role used in the header, metadata and structured data. */
  role: "Full-stack developer",
  /** Home page <title> keyword part; the name is added after it. Keep the full title 50–60 characters. */
  seoTitle: "Full-stack Web Developer in Chennai, India",
  location: "Chennai, India",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  email: "mohanavenkatesh.work@gmail.com",
  /** Set to false to hide the “Available for work” indicator. */
  available: true,
  availability: "Open to freelance and full-time roles",
  /** Public URL of the deployed site. Can be overridden with NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mohanavenkatesh.in",
  /** Path or URL to a PDF résumé. Leave empty to hide the link. */
  resumeUrl: "",
  /** Meta description: aim for 140–160 characters. */
  description:
    "Mohan is a full-stack developer in Chennai, India, building fast, accessible web apps with Next.js, React, TypeScript, Node.js and MongoDB. Open to work.",
} as const;

export type SocialLink = { label: string; href: string; handle: string };

/** Links with an empty href are hidden. */
export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/mohan-codebase", handle: "mohan-codebase" },
  { label: "LinkedIn", href: "", handle: "[your-linkedin-handle]" },
  { label: "Instagram", href: "https://instagram.com/mohan.code", handle: "@mohan.code" },
];

/* -------------------------------------------------------------------------- */
/* Hero & about                                                                */
/* -------------------------------------------------------------------------- */

export const hero = {
  /** Shown above the headline, followed by `profile.name`. */
  greeting: "Hi, I’m",
  headline: ["Full-stack", "developer"],
  intro: "I build full-stack web apps.",
};

export const about = {
  /** The first sentence is set in full contrast, the rest is muted. */
  lead: "I build apps end to end.",
  body: "Frontend to backend.",
  facts: [
    { label: "Based in", value: "Chennai, India" },
    { label: "Focus", value: "Full-stack web" },
    { label: "Status", value: "Open to work" },
  ],
};

/* -------------------------------------------------------------------------- */
/* Projects                                                                    */
/* -------------------------------------------------------------------------- */

export type ProjectImage = {
  light: StaticImageData;
  /** Optional dark-mode variant, shown when the site is in dark mode. */
  dark?: StaticImageData;
  alt: string;
  /** Use "full" for composed screenshots that need their original aspect ratio. */
  fit: "cover" | "device" | "full";
  /** Short caption, used in a project page's gallery. */
  caption?: string;
};

export type Project = {
  title: string;
  summary: string;
  category: string;
  year: string;
  platforms: string[];
  stack: string[];
  /** Public link. Leave empty for private work. */
  href?: string;
  linkLabel?: string;
  /** Shown instead of a link when the project isn't public. */
  note?: string;
  image?: ProjectImage;
};

export type Walkthrough = {
  duration: number;
  width: number;
  height: number;
  chapters: { start: number; label: string; description: string }[];
};

/** Featured projects get their own page at /projects/[slug]. */
export type FeaturedProject = Project & {
  slug: string;
  /** Release page with installers and platform requirements. */
  releaseUrl?: string;
  /** The video and poster live in public/walkthroughs under the project slug. */
  walkthrough?: Walkthrough;
  /** One or two sentences that open the project page. */
  overview: string;
  /** Short lines listing what the project does. */
  features: string[];
  /** Extra screenshots shown on the project page. */
  gallery?: ProjectImage[];
  /** Small print at the end of the project page. */
  footnote?: string;
  /** Optional <title> text when "Name: summary" would be too long or short (aim for 40–52 characters; the name is added). */
  seoTitle?: string;
};

/** Featured projects are shown large with imagery, in this order. */
export const featuredProjects: FeaturedProject[] = [
  {
    slug: "atom-control",
    seoTitle: "Atom Control for Atomberg fans on local Wi-Fi",
    title: "Atom Control",
    summary: "Control an Atomberg fan from your phone or computer over local Wi-Fi.",
    overview:
      "Atom Control finds a Renesa Elite fan on your home network. Everyone on the same Wi-Fi can use the dial without creating an account.",
    features: [
      "Choose one of five speeds or turn on Boost",
      "Dim the light, enable sleep mode or set a shutoff timer",
      "Adjust the fan from the Mac menu bar or Windows system tray",
      "See how many devices are connected to the fan",
    ],
    category: "Cross-platform app",
    year: "2026",
    platforms: ["macOS", "Windows", "Android", "iOS"],
    stack: ["SwiftUI", "Java", "Electron"],
    href: "https://github.com/mohan-codebase/atom-home",
    linkLabel: "View source",
    releaseUrl: "https://github.com/mohan-codebase/atom-home/releases/latest",
    walkthrough: {
      duration: 24,
      width: 1280,
      height: 720,
      chapters: [
        { start: 0, label: "Fan speed", description: "Open the speed slider and move the fan from speed 3 to 5." },
        { start: 6, label: "Light", description: "Switch on the light in Settings and lower the brightness to 40%." },
        { start: 12, label: "Timer", description: "Set the fan to turn off in two hours." },
        {
          start: 18,
          label: "Colour",
          description: "Choose Sage in Settings and return to the dial to see the new colour.",
        },
      ],
    },
    image: {
      light: atomControl,
      alt: "Atom Control showing the Renesa Elite speed dial on desktop, iPhone and Android",
      fit: "full",
    },
    gallery: [
      {
        light: atomControlLight,
        alt: "Desktop and iPhone fan controls in light mode",
        fit: "full",
        caption: "Speed dial in light mode",
      },
      {
        light: atomControlSettings,
        alt: "Atom Control settings for connectivity, lighting, timers and accent colours",
        fit: "full",
        caption: "Settings on Windows and iPhone",
      },
    ],
    footnote:
      "The walkthrough uses a simulated fan. Downloads are available for Mac, Windows and Android. The iPhone app builds from source in Xcode. This is an independent project with no affiliation to Atomberg.",
  },
  {
    slug: "sense",
    seoTitle: "Sense system monitor for the macOS menu bar",
    title: "Sense",
    summary: "Check your Mac’s performance from the menu bar.",
    overview:
      "Sense shows what’s keeping your Mac busy. Open the menu bar to check live readings, inspect a spike or find the processes using the most resources.",
    features: [
      "Track CPU, GPU, memory, storage, network traffic, temperature and battery",
      "Hover over a chart to read a past value",
      "Choose which readings appear in compact mode and set alerts",
      "Keep readings and history on your Mac",
    ],
    category: "macOS app",
    year: "2026",
    platforms: ["macOS 13 or later"],
    stack: ["Swift", "AppKit"],
    href: "https://github.com/mohan-codebase/sense",
    linkLabel: "View source",
    releaseUrl: "https://github.com/mohan-codebase/sense/releases/latest",
    walkthrough: {
      duration: 24,
      width: 960,
      height: 600,
      chapters: [
        {
          start: 0,
          label: "Dashboard",
          description: "Follow live network traffic and hover over the chart to inspect an earlier reading.",
        },
        {
          start: 8,
          label: "Memory",
          description: "Expand Memory to see memory pressure and how your Mac is using RAM.",
        },
        {
          start: 16,
          label: "Compact mode",
          description: "Turn on compact mode and choose which readings stay visible.",
        },
      ],
    },
    image: {
      light: senseLight,
      dark: senseDark,
      alt: "Sense dashboard with network charts, battery health, temperature and memory usage",
      fit: "device",
    },
  },
  {
    slug: "glint",
    seoTitle: "Glint window snapping and layouts for macOS",
    title: "Glint",
    summary: "Snap Mac windows into custom layouts on each display.",
    overview:
      "Glint lets you arrange windows by dragging them to a screen edge, picking a zone from the menu bar or using the keyboard.",
    features: [
      "Snap windows into halves, quarters or a full display",
      "Draw custom zones on a grid and set the gap between windows",
      "Save a different layout for each display",
      "Open the picker with a shortcut and choose a zone with the arrow keys",
      "Hold Shift while dragging to skip snapping",
    ],
    category: "macOS app",
    year: "2026",
    platforms: ["macOS 13 or later"],
    stack: ["Swift", "SwiftUI", "AppKit"],
    href: "https://github.com/mohan-codebase/glint",
    linkLabel: "View source",
    releaseUrl: "https://github.com/mohan-codebase/glint/releases/latest",
    walkthrough: {
      duration: 32,
      width: 1280,
      height: 720,
      chapters: [
        { start: 0, label: "Setup", description: "Allow Accessibility access so Glint can move and resize windows." },
        {
          start: 8,
          label: "Snap zones",
          description: "Choose a zone from the menu bar to position the active window.",
        },
        {
          start: 16,
          label: "Drag to snap",
          description: "Drag a window to the screen edge and release it inside the preview.",
        },
        { start: 24, label: "Layouts", description: "Draw zones on the grid and save a custom layout." },
      ],
    },
    image: {
      light: glint,
      alt: "Glint window picker with preset zones and a custom sidebar layout",
      fit: "device",
    },
    gallery: [
      {
        light: glintSettings,
        alt: "Glint settings for display layouts and the picker shortcut",
        fit: "device",
        caption: "Settings",
      },
      {
        light: glintEditor,
        alt: "A main window and sidebar drawn on the layout grid",
        fit: "device",
        caption: "Layout editor",
      },
    ],
  },
  {
    slug: "tokenbar",
    seoTitle: "TokenBar for Claude Code and ChatGPT usage on Mac",
    title: "TokenBar",
    summary: "Check Claude Code and ChatGPT limits in the Mac menu bar.",
    overview:
      "TokenBar shows how much of each session and weekly allowance you’ve used and when it resets. Two menu bar rings let you check both providers while you work.",
    features: [
      "Check either provider on its own or follow both together",
      "Switch between the percentage used and the percentage left",
      "Refresh readings with Command-R and hover to see the exact reset time",
      "Choose a menu bar icon and get an alert at 90% usage",
    ],
    category: "macOS app",
    year: "2026",
    platforms: ["macOS 13 or later"],
    stack: ["Swift", "SwiftUI", "AppKit"],
    note: "Private",
    walkthrough: {
      duration: 32,
      width: 1280,
      height: 720,
      chapters: [
        { start: 0, label: "Limits", description: "Check session and weekly usage for Claude Code and ChatGPT." },
        {
          start: 8,
          label: "Refresh",
          description: "Refresh the readings and hover over the update time to see their source.",
        },
        { start: 16, label: "Remaining", description: "Switch the panel to show how much of each allowance is left." },
        { start: 24, label: "Menu bar", description: "Pick an icon style to compare both providers at a glance." },
      ],
    },
    image: {
      light: tokenBar,
      alt: "TokenBar showing sample usage in dark mode and remaining limits in light mode",
      fit: "full",
    },
    footnote: "The walkthrough and screenshots use sample readings.",
  },
  {
    slug: "ula",
    title: "Ula",
    summary: "Tamil Nadu travel guide with a trip planner.",
    overview: "A travel showcase for Tamil Nadu, with destination guides, detailed trips and local stories.",
    features: [
      "Six destination guides and three detailed trips",
      "A trip planner that saves your choices and downloads a guide",
      "Journal stories and a practical travel guide",
      "Readable without JavaScript, with reduced-motion support",
    ],
    category: "Website",
    year: "2026",
    platforms: ["Web"],
    stack: ["Astro", "TypeScript", "GSAP", "Lenis"],
    href: "https://elsewhere-jet.vercel.app/",
    linkLabel: "Visit site",
    image: {
      light: ula,
      alt: "Ula homepage",
      fit: "cover",
    },
  },
];

/** Looks up a featured project by its page slug. */
export function getProject(slug: string) {
  return featuredProjects.find((project) => project.slug === slug);
}

/** The project after this one, wrapping round to the first. */
export function getNextProject(slug: string) {
  const index = featuredProjects.findIndex((project) => project.slug === slug);
  return featuredProjects[(index + 1) % featuredProjects.length];
}

/** The rest of the work, shown as a compact index. */
export const moreProjects: Project[] = [
  {
    title: "Roamers",
    summary: "Group travel booking website.",
    category: "Website",
    year: "2025",
    platforms: ["Web"],
    stack: [],
    href: "https://www.roamers.in/",
    linkLabel: "Visit site",
  },
  {
    title: "Isaiora",
    summary: "Play local music offline, including lossless FLAC files.",
    category: "Cross-platform app",
    year: "2026",
    platforms: ["Android", "iOS", "macOS", "Windows"],
    stack: [],
    note: "Private",
  },
  {
    title: "Portable Browser",
    summary: "Browse with built-in ad blocking, bookmark shortcuts and a desktop site mode.",
    category: "Browser",
    year: "2026",
    platforms: ["Android", "macOS"],
    stack: [],
    note: "Private",
  },
  {
    title: "Attendance App",
    summary: "Team attendance tracker.",
    category: "Full-stack app",
    year: "2025",
    platforms: ["Web"],
    stack: ["React", "Express", "MongoDB"],
    href: "https://github.com/mohan-codebase/attendance-app",
    linkLabel: "Source",
  },
];

/* -------------------------------------------------------------------------- */
/* Skills                                                                      */
/* -------------------------------------------------------------------------- */

export type Tech = { name: string; logo: LogoName };

/** Grouped technologies, each shown with its logo. Logos live in components/logo.tsx. */
export const skills: { group: string; items: Tech[] }[] = [
  {
    group: "Languages",
    items: [
      { name: "TypeScript", logo: "typescript" },
      { name: "JavaScript", logo: "javascript" },
      { name: "HTML", logo: "html" },
      { name: "CSS", logo: "css" },
    ],
  },
  {
    group: "Web",
    items: [
      { name: "React", logo: "react" },
      { name: "Next.js", logo: "nextjs" },
      { name: "Tailwind CSS", logo: "tailwind" },
      { name: "GSAP", logo: "gsap" },
      { name: "Bootstrap", logo: "bootstrap" },
    ],
  },
  {
    group: "Backend & data",
    items: [
      { name: "Node.js", logo: "node" },
      { name: "Express", logo: "express" },
      { name: "MongoDB", logo: "mongodb" },
      { name: "Supabase", logo: "supabase" },
    ],
  },
  {
    group: "Tooling",
    items: [
      { name: "Git", logo: "git" },
      { name: "Vercel", logo: "vercel" },
    ],
  },
  {
    group: "AI tools",
    items: [
      { name: "Claude", logo: "claude" },
      { name: "Codex", logo: "codex" },
      { name: "Antigravity", logo: "antigravity" },
      { name: "Copilot", logo: "copilot" },
      { name: "Cursor", logo: "cursor" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Experience                                                                  */
/* -------------------------------------------------------------------------- */

export type Experience = {
  /** Optional, e.g. "2024 — 2025". */
  period?: string;
  role: string;
  organisation: string;
  description: string;
  /** Optional link to the organisation. */
  href?: string;
};

export const experience: Experience[] = [
  {
    period: "2025 — Now",
    role: "Full-stack developer",
    organisation: "Independent",
    description: "Full-stack web apps.",
  },
  {
    role: "Web development",
    organisation: "Schools of Techies",
    description: "Built the Attendance App in a team.",
  },
];
