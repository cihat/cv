import { JotformLogo, SayprLogo, UpworkLogo } from "@/images/logos";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";
import { WebsiteIcon } from "@/components/icons/WebsiteIcon";

export const RESUME_DATA = {
  name: "Cihat SALİK",
  headline: "Software Engineer · frontend and Apple platform apps",
  location: "Istanbul, Turkey",
  about:
    "Software Engineer specialized in frontend development and cross-platform apps. Since 2025 I also run a one-person app studio built on vibe coding: 34 iOS and macOS apps live on the App Store, 66,000+ downloads in 154 countries.",
  summary:
    "Four and a half years at Jotform, from frontend intern to Software Engineer, building React products, data visualization and internal developer tools. Alongside it I turned vibe coding into a way of shipping: I decide the product, the scope and the design, write the spec and direct AI coding agents through the Swift, then review, test on device, localize, optimize the store listing and release. That loop produced apps in more than a dozen fields, from education and design to car diagnostics and battery monitoring. Outside code I write about philosophy, keep a reading list and record spoken aphorisms on cihat.dev.",
  jotformLastDay: "2026-12-11",
  updated: "December 2026",
  avatarUrl: "https://cv.cihat.dev/avatar.jpg",
  personalWebsiteUrl: "https://cihat.dev",
  contact: {
    email: "cihatsalik1@gmail.com",
    social: [
      { name: "GitHub", url: "https://github.com/cihat", icon: GitHubIcon },
      { name: "Website", url: "https://cihat.dev", icon: WebsiteIcon },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/cihatsalik/", icon: LinkedInIcon },
      { name: "X", url: "https://x.com/cet1nbey", icon: XIcon },
    ],
  },
  highlights: [
    { value: "34", label: "apps live on the App Store" },
    { value: "66K+", label: "downloads since June 2025" },
    { value: "154", label: "countries with downloads" },
    { value: "4.5", label: "average from 135 App Store ratings" },
  ],
  achievements: [
    {
      date: "2026",
      title: "#1 in an App Store category",
      detail: "A paper marbling art app reached #1 in its category on the App Store, and ranks #1 in US search for its craft.",
    },
    {
      date: "Aug 2026",
      title: "10,900 downloads in a single month",
      detail:
        "A video silence-removal tool took off in Taiwan, China and the US: 6,800 downloads from Taiwan alone that month, 12,000+ in total, #1 in China search for “remove silence”.",
    },
    {
      date: "Jun 2026",
      title: "6,500 downloads in a month for a handwriting tutor",
      detail: "Shipped in 34 languages, with demand from China, the US and Taiwan at once. It now holds 48 ratings from 15 countries, averaging 4.5.",
    },
    {
      date: "Apr 2026",
      title: "3,000 downloads in a month from one country",
      detail: "A visual day planner found its audience in Germany and has passed 23,000 downloads.",
    },
    {
      date: "2025–26",
      title: "34 apps shipped in 18 months, as one person",
      detail: "66,000+ downloads in 154 countries, a 4.5 average rating, most apps localized into 33 or more languages.",
    },
  ],
  fieldsIntro:
    "Every app is vibe coded. I own the idea, the product scope, the interface direction, the review and the release; AI agents write most of the Swift. The apps cover these fields:",
  fields: [
    { name: "Education", detail: "handwriting and stroke order, vocabulary, speed reading, flashcards" },
    { name: "Art and design", detail: "paper marbling, mandalas, light box tracing, knitting patterns, handwriting fonts" },
    { name: "Productivity", detail: "day planning, mind maps, teleprompter, screen-time focus, shift calendars" },
    { name: "Audio and music", detail: "piano tuning, singing voice synthesis, spatial audio, sheet music scanning, read-aloud" },
    { name: "Video and photo", detail: "silence removal, compression, screen recording, camera remote" },
    { name: "Business and finance", detail: "invoices and estimates, mileage logs, construction snag lists" },
    { name: "Hardware over Bluetooth", detail: "OBD2 car diagnostics, LiFePO4 battery monitoring, label printers" },
    { name: "Home and health", detail: "sleep-talk recording, wake-up alarms, bedside clock, home library, knot puzzles" },
    { name: "Developer tools", detail: "a Mac app for localized App Store screenshots" },
  ],
  work: [
    {
      company: "Independent",
      link: "https://apps.cihat.dev",
      logo: null,
      location: "Istanbul",
      start: "June 2025",
      end: "Present",
      roles: [
        {
          title: "Founder of a one-person app studio",
          start: "June 2025",
          end: "Present",
          description:
            "Ship iOS and macOS apps through vibe coding, alongside my Jotform role until December 2026. I set the product and its scope, write the spec, direct AI coding agents, review the result and test it on device, then handle localization, App Store optimization, screenshots, pricing and release. 34 apps are live, with 66,000+ downloads in 154 countries.",
        },
      ],
    },
    {
      company: "Jotform",
      link: "https://jotform.com",
      logo: JotformLogo,
      location: "Istanbul",
      start: "June 2022",
      end: "December 2026",
      roles: [
        {
          title: "Software Engineer",
          start: "January 2025",
          end: "December 2026",
          description:
            "Worked on multiple products in Jotform’s ecosystem: new features, bug fixes and user experience improvements with React, Redux, SCSS, styled-components and in-house tooling.",
        },
        {
          title: "Junior Software Engineer",
          start: "August 2023",
          end: "January 2025",
          description:
            "Extended a data visualization product with React and Highcharts. Rewrote its editor on Monaco Editor with JSON editing and new calculation tools, which cut manual dashboard work for the team.",
        },
        {
          title: "Frontend Support Engineer · part-time, remote",
          start: "October 2022",
          end: "May 2023",
          description: "Fixed bugs across live Jotform products, working one-on-one with customers to reproduce and understand their problems.",
        },
        {
          title: "Frontend Developer Intern · remote",
          start: "June 2022",
          end: "September 2022",
          description:
            "Built frontend-gui, a full-stack tool for running, stopping, building and measuring the bundle size of the frontend monorepo’s projects from a UI instead of the command line.",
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
          title: "Junior Software Engineer · freelance",
          start: "March 2022",
          end: "August 2022",
          description: "Built features for Odincity with React while finishing university.",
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
          title: "Junior Software Engineer",
          start: "March 2021",
          end: "October 2021",
          description:
            "Built responsive pages from Figma with React, Next.js and SCSS. Worked on the CabinPanda data collection platform and the promotion site for Riot Forge Games with Gatsby.",
        },
      ],
    },
  ],
  github: [
    { value: "317", label: "stars on my repositories" },
    { value: "304", label: "followers" },
    { value: "9,500+", label: "contributions in the last year" },
  ],
  githubNote: "Starstruck and Pull Shark achievements. Contributed to awesome-mac (120,000+ stars) and awesome-fsrs.",
  projects: [
    {
      title: "full-stack-twitter-clone",
      description: "Full-stack Twitter clone with a Vue front end and a Node.js API, 108 stars",
      techStack: ["Vue", "Node.js", "MongoDB"],
      href: "https://github.com/cihat/full-stack-twitter-clone",
    },
    {
      title: "DataStructure",
      description: "Data structures course notes and examples, 65 stars",
      techStack: ["Java", "C++", "Python"],
      href: "https://github.com/cihat/DataStructure",
    },
    {
      title: "twitter-clone",
      description: "Twitter interface clone in Vue and SCSS, 51 stars",
      techStack: ["Vue", "SCSS"],
      href: "https://github.com/cihat/twitter-clone",
    },
    {
      title: "dictionary",
      description: "A web app that helps you learn English vocabulary, 39 stars",
      techStack: ["TypeScript", "Next.js"],
      href: "https://github.com/cihat/dictionary",
    },
    {
      title: "Texus",
      description: "Terminal UI for managing frontend monorepos",
      techStack: ["Rust", "Ratatui", "Tokio"],
      href: "https://github.com/cihat/texus",
    },
    {
      title: "sync",
      description: "CLI that pulls, pushes and synchronizes many local repositories at once, 14 stars",
      techStack: ["JavaScript", "Node.js"],
      href: "https://github.com/cihat/sync",
    },
  ],
  writing: [
    {
      title: "Essays",
      detail: "About 40 posts on philosophy, Stoicism, productivity, vibe coding, system design and computer science basics",
      href: "https://cihat.dev",
    },
    {
      title: "Aphorisms",
      detail: "32 short spoken reflections in Turkish, each recorded, denoised and transcribed by a pipeline I built",
      href: "https://cihat.dev/aphorisms",
    },
    {
      title: "Yazgı Sayfaları",
      detail: "Long-form reading pages on fate, existentialism, alienation and meaning",
      href: "https://cihat.dev/burden",
    },
    {
      title: "Reading",
      detail: "33 books, from Seneca, Epictetus and Marcus Aurelius to Dostoevsky, Saramago and Kafka",
      href: "https://cihat.dev/reading",
    },
    {
      title: "Bookmarks",
      detail: "A curated public library of articles and tools",
      href: "https://cihat.dev/bookmarks",
    },
  ],
  skills: {
    Frontend: ["TypeScript", "JavaScript", "React", "Next.js", "Vue", "Svelte", "Redux", "Tailwind CSS", "SCSS", "Highcharts", "Monaco Editor"],
    Backend: ["Node.js", "Express", "MongoDB", "GraphQL"],
    "Systems and tools": ["Rust", "Ratatui", "Docker", "Cloudflare Workers", "Git", "Vim"],
    "Vibe coding": ["Claude Code", "Cursor", "spec-first prompting", "agent review loops", "MVP scoping"],
    "Apple, vibe coded": ["Swift", "SwiftUI", "Metal", "Foundation Models", "Speech", "Vision", "StoreKit 2", "CloudKit", "WidgetKit", "App Intents"],
    Shipping: ["App Store Connect", "App Store optimization", "localization", "fastlane"],
  },
  education: [
    {
      school: "Firat University",
      degree: "Bachelor’s degree in Computer Engineering",
      start: "October 2018",
      end: "March 2023",
    },
  ],
} as const;
