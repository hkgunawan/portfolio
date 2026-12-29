// Single source of truth for site content.
// The page is public, so it carries no internal figures, and government work is
// described by sector, not by name.

import type { StaticImageData } from "next/image";
import gameRankerImage from "@/assets/game-ranker.webp";
import marketsImage from "@/assets/markets.webp";
import shopLedgerImage from "@/assets/shop-ledger.webp";

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  periodNote?: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  /** What came later, in its own row, so it doesn't look as old as the job. */
  newerStack?: { since: string; items: string[] };
};

export type WorkItem = {
  title: string;
  context: string;
  problem: string;
  solution: string;
  /** How it ended, or how far it is for work still going on. */
  result?: string;
  /** Label in front of `result`. Defaults to "result"; use "so far" for work in progress. */
  resultLabel?: string;
  stack: string[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type Project = {
  title: string;
  blurb: string;
  highlights?: string[];
  stack: string[];
  image: StaticImageData;
  /** Address of the running app. A project without one shows its code only. */
  live?: string;
  repo: string;
  links?: { label: string; href: string }[];
};

export const profile = {
  name: "Hendra Gunawan",
  role: "Senior Software Engineer",
  tagline:
    "I build and integrate production fintech and public-sector platforms — full-stack, from API to UI.",
  badges: ["East Java, Indonesia · UTC+7", "Remote since 2021", "Builds with Claude Code"],
  email: "hendra@hendragunawan.com",
  linkedin: "https://www.linkedin.com/in/hendra-gunawan-73b04517a",
  github: "https://github.com/hkgunawan",
  summary:
    "Senior full-stack engineer with nearly 8 years in fintech, e-commerce and the public sector. Main stack: TypeScript, Node.js (NestJS, Express), React / Next.js, PHP / Laravel, PostgreSQL and MySQL. Strongest at connecting systems that were not built to work together.",
};

export const terminalLines: { cmd: string; out: string }[] = [
  { cmd: "whoami", out: "Hendra Gunawan — Senior Software Engineer" },
  {
    cmd: "cat stack.txt",
    out: "TypeScript · Node.js · NestJS · React · Next.js · PHP · Laravel · PostgreSQL · MySQL",
  },
  { cmd: "cat focus.txt", out: "Fintech · public-sector · nearly 8 years shipping production systems" },
  { cmd: "cat strengths.txt", out: "Connecting systems that were not built to work together" },
  { cmd: "cat workflow.txt", out: "Written spec → Claude Code builds → tests, CI and evals decide" },
];

export const experience: ExperienceItem[] = [
  {
    company: "AutoWealth",
    role: "Senior Software Engineer",
    period: "Jun 2021 — Present",
    periodNote: "Senior since Aug 2025",
    location: "Singapore · Remote",
    summary:
      "MAS-licensed robo-advisory platform in Singapore, serving retail and corporate investors.",
    highlights: [
      "Core platform team on a company-wide modernization, from an established PHP platform to an event-driven architecture.",
      "Main author of the broker integrations that almost every client action runs on, from the first API test to production; also e-signatures and client onboarding.",
      "Build and maintain the web and mobile apps that retail and corporate investors use.",
    ],
    stack: ["PHP", "Laravel", "JavaScript", "React", "React Native", "MySQL", "Oracle", "AWS", "Docker"],
    newerStack: { since: "since Aug 2026", items: ["TypeScript", "NestJS", "PostgreSQL", "Kafka"] },
  },
  {
    company: "Asia Commerce Network",
    role: "Backend Engineer",
    period: "Mar 2019 — Jun 2021",
    location: "Surabaya, Indonesia",
    summary:
      "E-commerce platform serving web and mobile clients across merchant and order flows.",
    highlights: [
      "Designed, built, and maintained RESTful APIs in Laravel powering Vue.js web and Flutter mobile clients.",
      "Built third-party integrations with WooCommerce and Xendit (payments) supporting merchant and order workflows.",
    ],
    stack: ["PHP", "Laravel", "Vue.js", "Flutter", "MySQL"],
  },
];

export const selectedWork: WorkItem[] = [
  {
    title: "Brokerage & Investment Integrations",
    context: "AutoWealth · fintech",
    problem:
      "Automated investing only works if trades execute reliably across several brokers, each with a different API and different ways to fail.",
    solution:
      "Main author of the API integrations with Moomoo, iFAST and Phillip Securities that almost every client action runs on: account opening, deposits, withdrawals, currency exchange, and fund and ETF orders. Plus legally binding e-signatures through Dropbox Sign, which replaced manual signing.",
    result:
      "iFAST's API didn't match its documentation, so I tested every parameter with automated tests, logged hundreds of gaps in a tracker shared with their team, and chased them daily until it shipped. Both companies then used that tracker as the API's real documentation.",
    stack: ["Node.js", "PHP", "REST", "AWS"],
  },
  {
    title: "Recommendation Engine for a Careers Platform",
    context: "Public sector · microservices",
    problem:
      "A government careers platform wanted to show each job seeker the most relevant articles and events, but the data was spread across four separate services.",
    solution:
      "Sole person in charge of the recommendation engine: agreed the matching rules with stakeholders, built the backend and the screens, and took it to production. Also integrated an external identity API and kept persona updates separate from it, so its errors could not break them.",
    result:
      "Live after the client's formal acceptance testing. I checked the data before designing, so it recommends from the whole catalogue, not only the small part the outside system tracked.",
    stack: ["TypeScript", "Next.js", "Node.js", "MongoDB", "RabbitMQ", "AWS ECS"],
  },
  {
    title: "Connecting Two Architectures",
    context: "AutoWealth · modernization",
    problem:
      "A mature, revenue-critical PHP platform has to keep serving live clients while a new event-driven system is built next to it.",
    solution:
      "Helped build the integration service that connects the two, and contributed to the new domain services, so the move can happen step by step instead of in one risky switch.",
    result: "Parts of the integration service, and work in six of the new domain services.",
    resultLabel: "so far",
    stack: ["TypeScript", "NestJS", "PostgreSQL", "Kafka", "PHP"],
  },
];

export const projects: Project[] = [
  {
    title: "Markets",
    blurb:
      "A live dashboard for gold, crypto, indices and stocks: candlestick and Heikin-Ashi charts, a signals view, a stock screener, an earnings calendar, and real SEC data on insider buys (Form 4) and fund holdings (13F).",
    highlights: [
      "An LLM writes a short daily brief about insider buys. It goes live only if code confirms every ticker and dollar figure, and that “the largest” really is the largest. If not, the last good brief stays up.",
      "The evals are public, and so are the mistakes. With the first prompt, the model added numbers up by itself. With the second, the numbers were real but “the largest” was wrong. Now code works out the ranking.",
      "360+ tests run on every push. The scheduled data jobs open an alert when they fail and close it when they recover.",
      "Supertrend and Ultimate-MACD indicators ported from their TradingView Pine scripts as pure, unit-tested functions.",
    ],
    stack: [
      "TypeScript",
      "Next.js 16",
      "React 19",
      "Google Gemini",
      "lightweight-charts",
      "GitHub Actions",
      "Vitest",
    ],
    image: marketsImage,
    live: "https://markets.hendragunawan.com",
    repo: "https://github.com/hkgunawan/market-dashboard",
    links: [
      { label: "Today’s AI brief", href: "https://markets.hendragunawan.com/insiders" },
      { label: "How it is tested", href: "https://github.com/hkgunawan/market-dashboard/tree/main/evals" },
    ],
  },
  {
    title: "Game Ranker",
    blurb:
      "A leaderboard of about 800 PC and PlayStation games (2015 to today), found through RAWG and scored by blending Metacritic critics with Steam player reviews. You choose how much each side counts, and filter by year, platform, genre and mode.",
    highlights: [
      "A weekly GitHub Actions job rebuilds the data. The site is fully static, with no API calls at runtime.",
      "When an upstream API was retired, that job kept passing with empty data. Now it checks the data itself: below a 60% match rate it stops and raises an alert, and the site keeps the last good version.",
      "Transparent, unit-tested ranking model with sample-size confidence weighting.",
      "Shareable “best of” pages per year and genre, with generated social-preview cards.",
    ],
    stack: ["TypeScript", "Next.js 16", "React 19", "Tailwind", "GitHub Actions", "Vitest"],
    image: gameRankerImage,
    live: "https://games.hendragunawan.com",
    repo: "https://github.com/hkgunawan/game-ranker",
  },
  {
    title: "Shop Ledger",
    blurb:
      "Sales, stock, credit and cash records for a small shop: a counter screen with 58 mm receipts, customer and supplier debts, returns, stock cards and daily reports, in Indonesian and English. It rebuilds a shop system I first wrote in 2018.",
    highlights: [
      "I reviewed my own 2018 code, found 8 security holes and 12 bugs, and fixed each one with tests to prove it. The README lists every problem with its test.",
      "Nothing is edited or deleted: a wrong sale is voided and stays on record. Every change runs in one transaction that locks the rows it changes.",
      "When two devices sell the last item at the same moment, one sale goes through and the other cashier is told it’s sold out. A test checks this with two real PHP processes on one database.",
      "290+ Pest tests, Larastan at level 7 and Pint run on every push.",
    ],
    stack: ["PHP 8.4", "Laravel 13", "Livewire 4", "SQLite", "Pest", "Larastan", "GitHub Actions"],
    image: shopLedgerImage,
    repo: "https://github.com/hkgunawan/shop-ledger",
    links: [
      {
        label: "What I fixed from 2018",
        href: "https://github.com/hkgunawan/shop-ledger#what-i-fixed-from-my-2018-version",
      },
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    label: "Backend",
    items: [
      "TypeScript",
      "JavaScript",
      "Node.js",
      "NestJS",
      "Express",
      "PHP",
      "Laravel",
      "REST APIs",
      "Event-driven APIs",
      "Microservices",
      "Kafka",
      "RabbitMQ",
      "WebSockets",
    ],
  },
  { label: "Frontend", items: ["React", "Next.js", "React Native", "Vue.js", "Tailwind CSS", "HTML / CSS"] },
  { label: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Oracle"] },
  {
    label: "AI",
    items: ["Claude Code", "LLM APIs", "Prompt design", "Grounding checks", "Evals"],
  },
  { label: "Cloud & Tooling", items: ["AWS (ECS)", "Docker", "GitHub Actions", "Vercel", "Vitest", "Git"] },
];

export const education = {
  school: "Petra Christian University, Surabaya",
  degree: "Bachelor’s in Information Technology",
  year: "2018",
};

export const languages = [
  "English — professional working proficiency",
  "Indonesian — native",
];
