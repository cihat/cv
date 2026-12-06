import { JotformLogo, SayprLogo, UpworkLogo } from "@/images/logos";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";
import { WebsiteIcon } from "@/components/icons/WebsiteIcon";
import {
  AppWindow,
  Bot,
  Layers,
  Workflow,
  Bluetooth,
  BookOpen,
  Bookmark,
  Briefcase,
  CalendarCheck,
  Clapperboard,
  Feather,
  GitCommitHorizontal,
  Globe2,
  GraduationCap,
  HeartPulse,
  Mic,
  Music,
  Palette,
  PenLine,
  Rocket,
  Star,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";

export const RESUME_DATA = {
  name: "Cihat SALİK",
  headline: "Frontend Engineer · React, TypeScript, Next.js",
  location: "Istanbul, Turkey",
  summary:
    "Frontend engineer with 4.5 years at Jotform, the last two on Jotform Apps, where I built the AI Creation Flow and worked across the builder, data, publishing and push notifications. I turn designs into fast, responsive interfaces and own features from idea to release. On the side I build and ship my own apps with AI coding agents: 66,000+ downloads in 154 countries.",
  jotformLastDay: "2026-12-11",
  updated: "December 2026",
  avatarUrl: "https://cv.cihat.dev/avatar.jpg",
  personalWebsiteUrl: "https://cihat.dev",
  contact: {
    email: "cihatsalik1@gmail.com",
    social: [
      { name: "GitHub", tone: "violet", url: "https://github.com/cihat", icon: GitHubIcon },
      { name: "Website", tone: "green", url: "https://cihat.dev", icon: WebsiteIcon },
      { name: "Apps", tone: "rose", url: "https://apps.cihat.dev", icon: AppWindow },
      { name: "LinkedIn", tone: "sky", url: "https://www.linkedin.com/in/cihatsalik/", icon: LinkedInIcon },
      { name: "X", tone: "teal", url: "https://x.com/cet1nbey", icon: XIcon },
    ],
  },
  highlights: [
    { icon: Briefcase, tone: "violet", value: "4.5 yrs", label: "frontend at Jotform" },
    { icon: Rocket, tone: "amber", value: "66K+", label: "downloads of my own apps" },
    { icon: Globe2, tone: "sky", value: "154", label: "countries reached" },
    { icon: Trophy, tone: "rose", value: "#1", label: "App Store category rank" },
  ],
  strengths: [
    { icon: Layers, tone: "violet", title: "Design to production", detail: "Responsive, spec-faithful interfaces with motion that feels right" },
    { icon: Workflow, tone: "teal", title: "End-to-end ownership", detail: "Frontend and backend, from first idea to release and fixes" },
    { icon: Bot, tone: "amber", title: "AI-native workflow", detail: "Claude Code and Cursor with spec and review in the loop" },
    { icon: TrendingUp, tone: "green", title: "Product and growth sense", detail: "Grew my apps 168% quarter over quarter through store optimization" },
  ],
  work: [
    {
      company: "Jotform",
      link: "https://jotform.com",
      logo: JotformLogo,
      location: "Istanbul",
      start: "June 2022",
      end: "December 2026",
      roles: [
        {
          title: "Software Engineer · Jotform Apps",
          start: "January 2025",
          end: "December 2026",
          product: {
            name: "Jotform Apps",
            logo: "/jotform-apps/logo.svg",
            href: "https://www.jotform.com/products/apps/",
          },
          points: [
            "Built the **AI Creation Flow** interface: animations, layouts built to the design spec, responsive on mobile and desktop",
            "Worked across the app **builder, data, publish and push notification** features",
            "Took on **frontend and backend** work: new features and production bug fixes",
          ],
          gallery: {
            kind: "screens",
            mascot: true,
            images: [
            { src: "/jotform-apps/ai-app-generator.webp", width: 960, height: 504, alt: "Jotform AI App Generator: build apps with AI in seconds" },
            { src: "/jotform-apps/responsive-app.webp", width: 720, height: 594, alt: "A Jotform app running on desktop" },
            ],
          },
        },
        {
          title: "Junior Software Engineer",
          start: "August 2023",
          end: "January 2025",
          points: [
            "Extended a **data visualization product** with React and Highcharts",
            "Rewrote its editor on **Monaco Editor** with JSON editing and calculation tools, cutting manual dashboard work",
          ],
        },
        {
          title: "Frontend Support Engineer · part-time",
          start: "October 2022",
          end: "May 2023",
          points: ["Fixed live-product bugs **directly with customers**"],
        },
        {
          title: "Frontend Developer Intern",
          start: "June 2022",
          end: "September 2022",
          points: ["Built **frontend-gui**, an internal tool that replaced the CLI for running and building monorepo projects"],
        },
      ],
    },
    {
      company: "Independent",
      link: "https://apps.cihat.dev",
      logo: null,
      location: "Istanbul",
      start: "June 2025",
      end: "Present",
      roles: [
        {
          title: "Product Engineer · own iOS and macOS apps",
          start: "June 2025",
          end: "Present",
          points: [
            "Build and run a portfolio of apps alone: **product, design, engineering, release and growth**, with AI coding agents",
            "**66,000+ downloads** in 154 countries, 97% outside Turkey, in up to 34 languages",
            "Took a niche art app to **#1 in its App Store category**, with #1 search ranks in the US and China",
            "Grew downloads **168% quarter over quarter** through store optimization, localization and cross-promotion",
            "**Paying customers in 51 countries** with StoreKit 2 subscriptions; 4.5 average from 135 ratings",
          ],
          gallery: {
            kind: "phones",
            images: [
              { src: "/independent/ebru.webp", width: 300, height: 652, alt: "Paper marbling app" },
              { src: "/independent/taskcard.webp", width: 300, height: 652, alt: "Visual timer planner" },
              { src: "/independent/quellcut.webp", width: 300, height: 652, alt: "Video silence remover" },
              { src: "/independent/meshk.webp", width: 300, height: 652, alt: "Handwriting tutor" },
              { src: "/independent/mena.webp", width: 300, height: 652, alt: "Mind map app" },
              { src: "/independent/mecmua.webp", width: 300, height: 652, alt: "Mandala drawing app" },
            ],
          },
        },
      ],
    },
    {
      company: "Upwork",
      link: "https://upwork.com",
      logo: UpworkLogo,
      location: "Remote",
      start: "March 2022",
      end: "August 2022",
      roles: [
        {
          title: "Frontend Developer · freelance",
          start: "March 2022",
          end: "August 2022",
          points: ["Built React features for **Odincity**, a marketplace for booking experts and tutors, while finishing university"],
          gallery: {
            kind: "browser",
            images: [{ src: "/work/odincity.webp", width: 720, height: 450, alt: "Odincity home page, 2022", url: "odincity.com" }],
          },
        },
      ],
    },
    {
      company: "Saypr",
      link: "https://saypr.com",
      logo: SayprLogo,
      location: "Remote",
      start: "March 2021",
      end: "October 2021",
      roles: [
        {
          title: "Junior Frontend Developer",
          start: "March 2021",
          end: "October 2021",
          points: ["Built the **CabinPanda** data collection platform and the **Riot Forge Games** site with React, Next.js and Gatsby"],
          gallery: {
            kind: "browser",
            images: [
              { src: "/work/cabinpanda.webp", width: 720, height: 405, alt: "CabinPanda home page, 2021", url: "cabinpanda.com" },
              { src: "/work/riot-forge.webp", width: 720, height: 450, alt: "Riot Forge Games home page, 2021", url: "riotforgegames.com" },
            ],
          },
        },
      ],
    },
  ],
  fields: [
    { icon: GraduationCap, tone: "sky", name: "Education" },
    { icon: Palette, tone: "rose", name: "Art and design" },
    { icon: CalendarCheck, tone: "green", name: "Productivity" },
    { icon: Music, tone: "violet", name: "Music and audio" },
    { icon: Clapperboard, tone: "amber", name: "Video" },
    { icon: Briefcase, tone: "teal", name: "Business and finance" },
    { icon: Bluetooth, tone: "sky", name: "Bluetooth hardware" },
    { icon: HeartPulse, tone: "rose", name: "Health and home" },
  ],
  github: [
    { icon: Star, tone: "amber", value: "317", label: "stars" },
    { icon: Users, tone: "sky", value: "304", label: "followers" },
    { icon: GitCommitHorizontal, tone: "green", value: "9.5K", label: "contributions last year" },
  ],
  projects: [
    {
      title: "full-stack-twitter-clone",
      description: "Vue and Node.js social app · 108 stars",
      href: "https://github.com/cihat/full-stack-twitter-clone",
    },
    {
      title: "DataStructure",
      description: "Data structures notes and examples · 65 stars",
      href: "https://github.com/cihat/DataStructure",
    },
    {
      title: "Texus",
      description: "Rust terminal UI for frontend monorepos",
      href: "https://github.com/cihat/texus",
    },
  ],
  writing: [
    { icon: PenLine, tone: "amber", title: "Essays", detail: "Stoicism, discipline, system design", href: "https://cihat.dev" },
    { icon: Mic, tone: "rose", title: "Aphorisms", detail: "Spoken reflections on work and meaning", href: "https://cihat.dev/aphorisms" },
    { icon: Feather, tone: "violet", title: "Yazgı Sayfaları", detail: "Fate and existentialism, long form", href: "https://cihat.dev/burden" },
    { icon: BookOpen, tone: "green", title: "Reading", detail: "Seneca to Saramago", href: "https://cihat.dev/reading" },
    { icon: Bookmark, tone: "sky", title: "Bookmarks", detail: "Essays and tools I return to", href: "https://cihat.dev/bookmarks" },
  ],
  skills: {
    Frontend: ["TypeScript", "React", "Next.js", "Redux", "Vue", "Svelte", "Tailwind CSS", "SCSS", "Highcharts", "Monaco Editor"],
    Backend: ["Node.js", "Express", "GraphQL", "MongoDB"],
    "AI workflow": ["Claude Code", "Cursor", "spec-driven development", "agent review loops"],
    "iOS, AI-assisted": ["Swift", "SwiftUI", "StoreKit 2", "CloudKit", "App Store Connect"],
    Tools: ["Git", "Docker", "Cloudflare Workers", "Rust", "Vim"],
  },
  education: [
    {
      school: "Firat University",
      degree: "B.Sc. Computer Engineering",
      start: "2018",
      end: "2023",
    },
  ],
} as const;
