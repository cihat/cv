import { JotformLogo, SayprLogo, UpworkLogo } from "@/images/logos";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";
import { WebsiteIcon } from "@/components/icons/WebsiteIcon";

export const RESUME_DATA = {
  name: "Cihat SALİK",
  headline: "Software Engineer · iOS and macOS app developer",
  location: "Istanbul, Turkey",
  about:
    "Software Engineer specialized in frontend development and cross-platform apps. I design, build and ship my own iOS and macOS apps: 34 are live on the App Store, downloaded 58,000+ times in 152 countries.",
  summary:
    "Four and a half years at Jotform, from frontend intern to Software Engineer, building React products, data visualization and internal developer tools. Since mid-2025 I have also run my own app studio, taking each app from idea to App Store alone: product design, SwiftUI and Metal code, on-device AI, localization into up to 34 languages, App Store optimization and release. Everything I ship runs on the device, with no backend and no accounts.",
  status: "Last day at Jotform: December 11, 2026",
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
    { value: "58K+", label: "downloads since June 2025" },
    { value: "152", label: "countries with downloads" },
    { value: "#1", label: "Ebru in its App Store category" },
  ],
  achievements: [
    {
      title: "Ebru reached #1 in its App Store category",
      detail:
        "A water and paper marbling studio running on a custom Metal fluid engine. It also ranks #1 in US App Store search for “ebru” and “paper marbling”.",
    },
    {
      title: "34 apps shipped to the App Store in 18 months, solo",
      detail:
        "58,000+ downloads in 152 countries across education, productivity, design, music and utilities, most of them localized into 33 or more languages.",
    },
    {
      title: "TaskCard passed 23,000 downloads",
      detail: "A visual timer planner with drag-and-drop time blocks, iCloud sync and widgets, with its largest audience in Germany.",
    },
    {
      title: "QuellCut and Meşk found their audiences abroad",
      detail:
        "QuellCut, a silence remover for video, passed 12,000 downloads and ranks #1 in China for “remove silence”. Meşk, a handwriting and stroke-order tutor, passed 9,500 downloads with a 4.2 rating, in 34 languages.",
    },
    {
      title: "From intern to Software Engineer at Jotform",
      detail:
        "Four roles in four and a half years: an internal monorepo GUI as an intern, customer-facing bug fixing, a data visualization product, then features across Jotform’s product line.",
    },
  ],
  appsIntro:
    "Selected apps. Each one is designed, built, localized and marketed by me, with Apple’s on-device frameworks: Foundation Models, Speech, Vision, Metal, CloudKit, WidgetKit and App Intents. The full list is at",
  apps: [
    {
      title: "Ebru",
      category: "Graphics & Design",
      description: "Water and paper marbling on a real-time Metal fluid simulation",
      note: "#1 in its App Store category",
      icon: "/apps/ebru.png",
      href: "https://apps.apple.com/app/id6758916412",
    },
    {
      title: "TaskCard",
      category: "Productivity",
      description: "Visual timer planner: drag tasks into time blocks, see the day as a card",
      note: "23,000+ downloads",
      icon: "/apps/taskcard.png",
      href: "https://apps.apple.com/app/id6747799762",
    },
    {
      title: "QuellCut",
      category: "Photo & Video",
      description: "Removes silences from video and audio with on-device speech detection",
      note: "12,000+ downloads · 4.5 rating",
      icon: "/apps/quellcut.png",
      href: "https://apps.apple.com/app/id6770347853",
    },
    {
      title: "Meşk",
      category: "Education",
      description: "Handwriting and stroke-order practice with Apple Pencil, in 34 languages",
      note: "9,500+ downloads · 4.2 rating",
      icon: "/apps/meshk.png",
      href: "https://apps.apple.com/app/id6769176875",
    },
    {
      title: "Mena",
      category: "Productivity",
      description: "Mind maps and concept maps with on-device AI and iCloud sync",
      note: "",
      icon: "/apps/mena.png",
      href: "https://apps.apple.com/app/id6801832470",
    },
    {
      title: "Mecmua",
      category: "Graphics & Design",
      description: "Mandala and kaleidoscope drawing rendered in Metal",
      note: "",
      icon: "/apps/mecmua.png",
      href: "https://apps.apple.com/app/id6813692651",
    },
    {
      title: "StarType",
      category: "Utilities",
      description: "Turns your own handwriting into a font and a keyboard",
      note: "",
      icon: "/apps/startype.png",
      href: "https://apps.apple.com/app/id6747320692",
    },
    {
      title: "FrameKit",
      category: "Mac",
      description: "Localized App Store screenshots from raw captures, for developers",
      note: "",
      icon: "/apps/framekit.png",
      href: "https://apps.apple.com/app/id6747322874",
    },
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
          title: "iOS and macOS app developer",
          start: "June 2025",
          end: "Present",
          description:
            "Built and shipped 34 apps to the App Store alongside my Jotform role, with 58,000+ downloads in 152 countries. Own every step: product and interface design, Swift and SwiftUI, Metal rendering, on-device AI with Foundation Models, StoreKit 2 paywalls, localization, App Store optimization, screenshots and release. Wrote a shared analytics and cross-promotion package used by every app, and FrameKit, a Mac app for localized store screenshots.",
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
            "Worked on multiple products in Jotform’s ecosystem: new features, bug fixes and user experience improvements with React, Redux, SCSS, styled-components and in-house tooling. Last day December 11, 2026.",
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
  projects: [
    {
      title: "full-stack-twitter-clone",
      description: "Full-stack Twitter clone with a Vue front end and a Node.js API",
      techStack: ["Vue", "Node.js", "MongoDB"],
      href: "https://github.com/cihat/full-stack-twitter-clone",
    },
    {
      title: "DataStructure",
      description: "Data structures course notes and examples",
      techStack: ["Java", "C++", "Python"],
      href: "https://github.com/cihat/DataStructure",
    },
    {
      title: "Texus",
      description: "Terminal UI for managing frontend monorepos",
      techStack: ["Rust", "Ratatui", "Tokio"],
      href: "https://github.com/cihat/texus",
    },
    {
      title: "sync",
      description: "CLI that pulls, pushes and synchronizes many local repositories at once",
      techStack: ["JavaScript", "Node.js"],
      href: "https://github.com/cihat/sync",
    },
    {
      title: "dictionary",
      description: "A web app that helps you learn English vocabulary",
      techStack: ["TypeScript", "Next.js"],
      href: "https://github.com/cihat/dictionary",
    },
    {
      title: "Contribution Notes",
      description: "Adds notes to your GitHub contribution chart",
      techStack: ["Svelte", "TypeScript"],
      href: "https://github.com/cihat/contribution-notes",
    },
  ],
  skills: {
    "Apple platforms": ["Swift", "SwiftUI", "UIKit", "Metal", "SpriteKit", "AVFoundation", "Vision", "Foundation Models", "Speech", "StoreKit 2", "CloudKit", "WidgetKit", "App Intents"],
    Web: ["TypeScript", "JavaScript", "React", "Next.js", "Vue", "Svelte", "Redux", "Tailwind CSS", "SCSS", "Highcharts"],
    Backend: ["Node.js", "Express", "MongoDB", "GraphQL"],
    "Systems and tools": ["Rust", "Ratatui", "Docker", "Cloudflare Workers", "Git", "Vim"],
    Shipping: ["App Store Connect", "App Store optimization", "Localization", "fastlane"],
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
