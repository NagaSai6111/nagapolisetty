import {
  BarChart3,
  Blocks,
  Boxes,
  Braces,
  BriefcaseBusiness,
  Code2,
  Database,
  Gauge,
  Globe2,
  GraduationCap,
  LineChart,
  Megaphone,
  MonitorSmartphone,
  Orbit,
  Palette,
  Rocket,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  UsersRound
} from "lucide-react";

export const RESUME_PATH =
  "/assets/resume/Naga_Sai_Chandra_Prasad_Professional_CV.pdf";

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Campaigns", href: "#campaigns" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

export const identity = {
  name: "Naga Sai Chandra Prasad Polisetty",
  title: "Digital Lead & Web Strategist",
  email: "nagasai1602@gmail.com",
  phone: "+91 9494251947",
  linkedin: "https://www.linkedin.com/in/naga-sai-chandra-prasad-polisetty",
  location: "India",
  headline:
    "Building high-performance digital experiences, campaigns, and scalable e-commerce brands.",
  summary:
    "Results-driven Digital Strategist and Web Developer with experience in website development, e-commerce management, digital campaigns, and brand growth strategies. Skilled in React.js, Shopify, SEO, Meta advertising, and UI/UX optimization."
};

export const heroSignals = [
  { label: "Campaign Reach", value: "4+ Cr", icon: TrendingUp },
  { label: "Commerce Systems", value: "Shopify + Amazon", icon: Store },
  { label: "Frontend Stack", value: "React + UI/UX", icon: Code2 }
];

export const metrics = [
  {
    value: "4+ Cr",
    label: "Campaign Reach",
    description:
      "Multi-crore audience impact across high-engagement brand campaigns.",
    icon: UsersRound
  },
  {
    value: "Multi-platform",
    label: "Campaign Experience",
    description:
      "Meta, YouTube, Google reviews, marketplace, quick commerce, and D2C touchpoints.",
    icon: Megaphone
  },
  {
    value: "Shopify + Amazon",
    label: "Commerce Expertise",
    description:
      "Storefront optimization, marketplace listings, merchandising, and conversion-focused UX.",
    icon: ShoppingBag
  },
  {
    value: "React + UI/UX",
    label: "Development Capability",
    description:
      "Responsive interfaces, API-integrated applications, and performance-minded frontends.",
    icon: MonitorSmartphone
  }
];

export const experience = [
  {
    company: "Tenali Double Horse",
    role: "Digital Lead & Web Strategist",
    period: "Feb 2025 - Present",
    icon: Rocket,
    highlights: [
      "Leading end-to-end digital transformation initiatives across corporate web, e-commerce, and campaign systems.",
      "Managing tdhmillets.com and tenalidoublehorse.com with SEO, UX, category, and digital storefront improvements.",
      "Handling Amazon marketplace listings, Meta campaigns, customer acquisition, and brand engagement activities.",
      "Leading development initiatives for the corporate website of Tenali Double Horse Group.",
      "Managing Sweets & Savories category visibility, digital merchandising, creative campaigns, and customer engagement.",
      "Supported Swiggy Instamart launch initiatives and quick-commerce growth for the newly introduced Savories category."
    ],
    tags: [
      "Digital Strategy",
      "SEO",
      "Amazon",
      "Meta Ads",
      "Shopify",
      "Quick Commerce",
      "Category Growth"
    ]
  },
  {
    company: "CHS Software Solutions",
    role: "Junior React Developer",
    period: "Sep 2024 - Jan 2025",
    icon: Braces,
    highlights: [
      "Built and maintained responsive web applications using React.js.",
      "Developed dynamic UI components with cross-device compatibility.",
      "Integrated APIs and improved application performance.",
      "Delivered projects including Coin Math and CHS Dynamic Website."
    ],
    tags: ["React.js", "API Integration", "Responsive UI", "Performance"]
  }
];

export const campaigns = [
  {
    title: "Ashada Gorintaku Campaign",
    eyebrow: "Cultural engagement engine",
    image: "/assets/campaigns/gorintaku-winners.jpg",
    video: "/assets/campaigns/gorintaku-contest.mp4",
    stats: [
      { value: 2.95, suffix: " Cr", label: "Reach" },
      { value: 52, suffix: "K+", label: "Likes" },
      { value: 559, suffix: "+", label: "Entries" }
    ],
    description:
      "A festive participation campaign blending community storytelling, selfie entries, winner moments, and branded digital distribution.",
    tags: ["UGC", "Meta", "Community", "Engagement"]
  },
  {
    title: "Women's Day Campaign",
    eyebrow: "Brand love at scale",
    image: "/assets/campaigns/womens-day.jpg",
    stats: [
      { value: 4, suffix: "+ Cr", label: "Instagram Reach" },
      { value: 2, suffix: " Cr", label: "YouTube Views" },
      { value: 6, suffix: "+ Cr", label: "Total Views" }
    ],
    description:
      "A high-reach social-first campaign celebrating women while building strong brand recall across Instagram and YouTube.",
    tags: ["Instagram", "YouTube", "Reach", "Branding"]
  },
  {
    title: "Rakhi Campaign",
    eyebrow: "Review growth activation",
    image: "/assets/campaigns/rakhi-contest.jpg",
    stats: [
      { value: 4017, suffix: "", label: "Google Reviews" },
      { value: 276, suffix: "+", label: "Review Lift" },
      { value: 7.4, suffix: "%", label: "Growth" }
    ],
    description:
      "A festive conversion campaign that turned participation into measurable Google review growth and stronger local trust.",
    tags: ["Festive", "Reviews", "WhatsApp", "Trust"]
  },
  {
    title: "Cricket ODI Campaign",
    eyebrow: "Multi-city participation",
    stats: [
      { value: 12, suffix: "+", label: "Cities" },
      { value: 1, suffix: " India", label: "Audience Market" },
      { value: 360, suffix: "deg", label: "Fan Touchpoints" }
    ],
    description:
      "A cricket-led participation campaign designed around national fan energy, city-level participation, and real-time digital engagement.",
    tags: ["Sports", "Participation", "India", "Engagement"]
  },
  {
    title: "Independence Day Campaign",
    eyebrow: "Coupon redemption system",
    stats: [
      { value: 33, suffix: "+ Lakh", label: "Users Reached" },
      { value: 100, suffix: "%", label: "Coupon Redemption" },
      { value: 1, suffix: " Campaign", label: "Conversion Loop" }
    ],
    description:
      "A national moment converted into a measurable growth loop with complete coupon redemption and broad campaign distribution.",
    tags: ["Performance", "Coupons", "Reach", "Conversion"]
  }
];

export const projects = [
  {
    title: "Tenali Double Horse Corporate Website",
    category: "Corporate Web Platform",
    image: "/assets/projects/tdh-corporate.png",
    liveUrl: "https://tenalidoublehorsegroup.com",
    summary:
      "A corporate website showcasing brand portfolio, product ecosystem, legacy, exports, and global presence with performance-minded UI.",
    stack: ["Next-ready UI", "SEO", "Corporate UX", "Brand Systems"],
    details: [
      "Developed and managed brand-first corporate presentation flow.",
      "Structured content around product categories, exports, and trust signals.",
      "Optimized visual hierarchy and performance-focused user journeys."
    ]
  },
  {
    title: "TDH Food Products Shopify Website",
    category: "E-Commerce Experience",
    image: "/assets/projects/tdh-shopify.png",
    liveUrl: "https://tdhmillets.com",
    summary:
      "A Shopify storefront for TDH products focused on merchandising, responsive UX, conversion-oriented layouts, and customer engagement.",
    stack: ["Shopify", "Liquid", "E-Commerce", "Conversion UX"],
    details: [
      "Implemented custom interactive sections and responsive product discovery flows.",
      "Improved collection presentation, mobile usability, and brand consistency.",
      "Supported e-commerce operations with campaign-ready storefront updates."
    ]
  },
  {
    title: "D3 Sarada Service Society",
    category: "Nonprofit Website",
    image: "/assets/projects/d3-sarada.png",
    liveUrl: "https://d3saradaservicesociety.org",
    summary:
      "A complete website built from design to deployment for a social initiative, with clear mission storytelling and accessible navigation.",
    stack: ["Web Design", "Deployment", "Responsive UI", "Content Strategy"],
    details: [
      "Delivered complete web presence from structure to launch.",
      "Created a calm, mission-led design language for community audiences.",
      "Built responsive layouts for discovery, involvement, and contact flows."
    ]
  },
  {
    title: "Coin Math",
    category: "Financial Tooling Platform",
    summary:
      "A financial calculation platform for planning, conversions, and decision-support tools with clean, dynamic user interfaces.",
    stack: ["React.js", "Calculators", "State Logic", "Responsive UI"],
    details: [
      "Built modular UI patterns for finance-focused calculation flows.",
      "Structured dynamic interactions for quick input, output, and comparison.",
      "Focused on clarity, responsiveness, and practical decision support."
    ]
  },
  {
    title: "CHS Dynamic Website",
    category: "API-Integrated Web App",
    summary:
      "A responsive dynamic website delivered at CHS Software Solutions with API integrations, modern UI/UX, and performance improvements.",
    stack: ["React.js", "APIs", "Dynamic UI", "Performance"],
    details: [
      "Developed reusable React components for dynamic web application views.",
      "Integrated APIs and improved cross-device compatibility.",
      "Refined page performance and interaction quality."
    ]
  }
];

export const skillGroups = [
  {
    title: "Technical Skills",
    icon: Code2,
    skills: [
      { name: "React.js", icon: Blocks },
      { name: "TypeScript", icon: Code2 },
      { name: "JavaScript", icon: Braces },
      { name: "Python", icon: Orbit },
      { name: "Django", icon: Boxes },
      { name: "SQL", icon: Database },
      { name: "Bootstrap", icon: Palette },
      { name: "Git", icon: Gauge }
    ]
  },
  {
    title: "Digital & Business Skills",
    icon: LineChart,
    skills: [
      { name: "Shopify", icon: Store },
      { name: "SEO", icon: Search },
      { name: "Meta Ads", icon: Target },
      { name: "Amazon Marketplace", icon: ShoppingBag },
      { name: "Branding", icon: Sparkles },
      { name: "Analytics", icon: BarChart3 },
      { name: "E-Commerce", icon: BriefcaseBusiness },
      { name: "UI/UX", icon: MonitorSmartphone }
    ]
  }
];

export const education = [
  {
    icon: GraduationCap,
    title: "B.Tech, Computer Science Engineering",
    meta: "Amity University, Lucknow | 2024 | CGPA 7.44"
  },
  {
    icon: Globe2,
    title: "Intermediate",
    meta: "FIITJEE Junior College | 2020 | CGPA 8.8"
  },
  {
    icon: Sparkles,
    title: "SSC",
    meta: "Shikhara School | 2018 | CGPA 9.3"
  }
];
