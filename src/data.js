// ============================================
// Abdul Qadeer — Portfolio content
// Single source of truth for every section.
// ============================================

// Webpack bundles these so we get hashed URLs in production.
import fashionphileLogo from "./assets/images/fahionphile.png";
import kiddospaceLogo from "./assets/images/kiddospace.png";
import scrubserLogo from "./assets/images/scrubser.png";
import valleyEyewearLogo from "./assets/images/valleyeyewear.png";
import lumuLogo from "./assets/images/lumu.png";
import uetLogo from "./assets/images/uetlogo.png";
import gcuLogo from "./assets/images/gculogo.png";
import athenaShot from "./assets/images/athena.jpg";
import sisiniShot from "./assets/images/sisini.jpg";
import speakNowShot from "./assets/images/speaknow.jpg";
import blackAugustShot from "./assets/images/augustin.jpg";

export const profile = {
  name: "Abdul Qadeer",
  shortName: "AQ",
  role: "Shopify & WordPress Full Stack Developer",
  tagline: "Shopify Plus · WordPress · React · Node.js",
  location: "Lahore, Pakistan",
  availability: "Available for new projects",
  yearsExperience: "3+",
  email: "mr.developer38@gmail.com",
  phone: "+92 313 4503753",
  whatsapp: "https://wa.me/923134503753",
  linkedin: "https://www.linkedin.com/in/qadeer-ghaffar-665430197/",
  github: "https://github.com/mrdeveloper007-boop",
  resumeUrl: "/Abdul-Qadeer-Shopify-Full-Stack-Developer.pdf",
  resumeFilename: "Abdul-Qadeer-Shopify-Full-Stack-Developer.pdf"
};

export const hero = {
  pitch:
    "I design and engineer Shopify stores and WordPress websites that ship revenue — pixel-perfect themes, custom apps, and Plus-tier checkout customizations.",
  metrics: [
    {value: "3+", label: "Years on Shopify"},
    {value: "100+", label: "Stores & sites delivered"},
    {value: "3", label: "Private apps shipped"},
    {value: "90+", label: "Avg Lighthouse"}
  ]
};

export const clients = [
  {name: "Fashionphile",  logo: fashionphileLogo,  url: "https://www.fashionphile.com/"},
  {name: "The Kiddospace", logo: kiddospaceLogo,   url: "https://thekiddospacestore.com/"},
  {name: "Scrubser",       logo: scrubserLogo,     url: "https://scrubser-shop.com/"},
  {name: "Valley Eyewear", logo: valleyEyewearLogo, url: "https://valleyeyewear.com/"},
  {name: "Lumu",           logo: lumuLogo,         url: "https://lumu.pk/"}
];

// Live websites. Every entry has a public URL and a screenshot taken
// from that URL. Add new work here and it appears in the Live websites section.
export const sites = [
  {
    name: "Athena Medical Headwear",
    platform: "Shopify",
    desc: "Storefront for handmade, satin-lined medical headwear, with shop-by-style navigation and a clear first-order offer.",
    tags: ["Shopify", "Liquid", "Online Store 2.0"],
    image: athenaShot,
    url: "https://athenamedicalheadwear.com/"
  },
  {
    name: "Sisi Ni",
    platform: "WordPress",
    desc: "Nonprofit website supporting refugee families at Dzaleka, Malawi, built around stories and a clear Give Now action.",
    tags: ["WordPress", "Custom design", "Donations"],
    image: sisiniShot,
    url: "https://sisini.org/"
  },
  {
    name: "Speak Now",
    platform: "WordPress",
    desc: "Website for a youth mental health organisation, with programme pages, chapter sign-up and a donate button.",
    tags: ["WordPress", "Custom design", "Multi-level menu"],
    image: speakNowShot,
    url: "https://togetherwespeaknow.org/"
  },
  {
    name: "Black August in the Park",
    platform: "WordPress",
    desc: "Event website with ticket and hotel booking calls to action, FAQ, album and events pages.",
    tags: ["WordPress", "Events", "Ticketing links"],
    image: blackAugustShot,
    url: "https://blackaugustinthepark.com/"
  }
];

export const services = [
  {
    icon: "fab fa-shopify",
    title: "Shopify Plus Themes",
    desc: "Dynamic sections, blocks, metafields and metaobjects on Dawn or Horizon. Pixel-perfect Figma-to-Liquid with merchant-editable architecture."
  },
  {
    icon: "fas fa-cube",
    title: "Custom Shopify Apps",
    desc: "Embedded private apps on Remix + Polaris + App Bridge with Admin GraphQL API, OAuth and webhooks. Three apps shipped to live stores."
  },
  {
    icon: "fas fa-code-branch",
    title: "Functions & Checkout",
    desc: "TypeScript Shopify Functions (discount, cart-transform, delivery), Checkout UI extensions and Branding API customizations on Plus."
  },
  {
    icon: "fab fa-wordpress",
    title: "Custom WordPress Themes",
    desc: "Design-to-code WordPress sites built around the client brand: custom templates, flexible page layouts and editors your team can actually use."
  },
  {
    icon: "fas fa-puzzle-piece",
    title: "WordPress Plugins & Custom Fields",
    desc: "Advanced Custom Fields, custom post types and small plugins that turn a brochure site into something a team can manage without a developer."
  },
  {
    icon: "fas fa-shield-alt",
    title: "WordPress Care & Speed",
    desc: "Migrations, fixes, cleanup, caching and image optimisation for existing WordPress sites that are slow, broken or hard to edit."
  },
  {
    icon: "fas fa-layer-group",
    title: "Full Stack Web",
    desc: "Production React / Next.js frontends backed by Node.js and GraphQL/REST APIs. Auth, payments, dashboards, deployed to Vercel."
  },
  {
    icon: "fas fa-plug",
    title: "APIs & Integrations",
    desc: "REST and GraphQL API design, third-party integrations, webhook handlers, ERP / CRM sync and payment gateway wiring."
  },
  {
    icon: "fas fa-tachometer-alt",
    title: "Performance Tuning",
    desc: "Lighthouse audits, lazy loading, WebP/AVIF, code splitting, render profiling — measurable Core Web Vitals improvements."
  }
];

export const apps = [
  {
    name: "CartSense",
    sub: "Cart Abandonment Insight",
    desc: "Injects a lightweight feedback prompt into the cart and surfaces structured drop-off reasons (price, shipping, payment) in an embedded Admin dashboard.",
    stack: ["Remix", "Polaris", "App Bridge", "Admin GraphQL", "Theme App Ext."],
    accent: "#10b981",
    icon: "fas fa-shopping-cart",
    cta: "https://wa.me/923134503753?text=Hi%20Abdul%20Qadeer,%20I%20want%20a%20demo%20of%20CartSense."
  },
  {
    name: "Low Stock Tracker",
    sub: "Inventory Watcher",
    desc: "Background watcher on inventory_levels/update webhooks across the whole catalog. Pings the merchant the moment a SKU dips below a configurable threshold.",
    stack: ["Node.js", "Remix", "Polaris", "Webhooks", "Cron"],
    accent: "#f59e0b",
    icon: "fas fa-boxes",
    cta: "https://wa.me/923134503753?text=Hi%20Abdul%20Qadeer,%20I%20want%20a%20demo%20of%20Low%20Stock%20Tracker."
  },
  {
    name: "CronPilot",
    sub: "Scheduled Store Automations",
    desc: "Cron-job runner built natively for Shopify. Schedule recurring store operations — inventory syncs, scheduled publishing, metafield refreshes — from a single Admin dashboard.",
    stack: ["Remix", "Node.js", "Polaris", "Admin GraphQL", "Queues"],
    accent: "#6366f1",
    icon: "fas fa-clock",
    cta: "https://wa.me/923134503753?text=Hi%20Abdul%20Qadeer,%20I%20want%20a%20demo%20of%20CronPilot."
  }
];

export const experience = [
  {
    role: "Shopify Full Stack Developer — Dawn Custom Pages",
    company: "Fashionphile",
    location: "Global · Fashion Resale",
    date: "Dec 2025 – Feb 2026",
    url: "https://www.fashionphile.com/",
    bullets: [
      "Built 12+ custom Dawn pages on Online Store 2.0 — reusable sections and blocks",
      "Shipped “Is This Authentic?” interactive game in vanilla JS — event-driven, dynamic DOM",
      "Implemented section-within-section rendering via Section Rendering API"
    ]
  },
  {
    role: "Shopify Full Stack Developer — International Storefront",
    company: "The Kiddospace",
    location: "42+ stores worldwide",
    date: "Mar 2025 – Oct 2025",
    url: "https://thekiddospacestore.com/",
    bullets: [
      "Full storefront revamp powered by metafields and metaobjects",
      "Pixel-perfect Figma → Liquid translation with advanced filtering",
      "Lifted AOV via ReConvert / AfterSell; cut load times with lazy loading and WebP"
    ]
  },
  {
    role: "Shopify Full Stack Developer — Dawn From Scratch",
    company: "Scrubser",
    location: "Premium scrubs brand",
    date: "Mar 2024 – Dec 2024",
    url: "https://scrubser-shop.com/",
    bullets: [
      "Built the Dawn-based storefront from scratch — branding, layout, navigation, architecture",
      "Multi-level brand-based navigation + dynamic homepage sections",
      "Shopify-native filtering/facets; minimal third-party app dependency"
    ]
  },
  {
    role: "Shopify Full Stack Developer — Custom Product Page",
    company: "Valley Eyewear",
    location: "Premium eyewear · Australia",
    date: "Freelance",
    url: "https://valleyeyewear.com/",
    bullets: [
      "Pixel-perfect header + hover-triggered mega menu across desktop and mobile",
      "Custom product page with metafield lens bundles + dynamic pricing logic",
      "Integrated third-party virtual try-on tool with seamless UI placement"
    ]
  },
  {
    role: "WordPress Developer — Nonprofit Website",
    company: "Sisi Ni",
    location: "Refugee-support nonprofit · Malawi",
    date: "Freelance",
    url: "https://sisini.org/",
    bullets: [
      "Built the website around the organisation’s stories, with menu links for Ways To Give, Our Story and Their Stories",
      "Added a Give Now button in the header so supporters can donate from any page"
    ]
  },
  {
    role: "WordPress Developer — Organisation Website",
    company: "Speak Now",
    location: "Youth mental health organisation",
    date: "Freelance",
    url: "https://togetherwespeaknow.org/",
    bullets: [
      "Multi-level menu for About, Programs, Resources and Press, with a Donate button always visible",
      "Chapter sign-up announcement bar, social links and cookie-consent banner"
    ]
  },
  {
    role: "WordPress Developer — Event Website",
    company: "Black August in the Park",
    location: "Live music event",
    date: "Freelance",
    url: "https://blackaugustinthepark.com/",
    bullets: [
      "Full-width event homepage with Book Your Hotel and Get Your Pass buttons in the header",
      "Pages for About, FAQ, Album and Events"
    ]
  },
  {
    role: "Shopify Full Stack Developer",
    company: "Lumu.pk",
    location: "Lifestyle brand",
    date: "2022 – 2023",
    url: "https://lumu.pk/",
    bullets: [
      "Custom homepage sections and collection layouts with reusable blocks",
      "Improved store speed, UX and mobile-first responsiveness",
      "Configured product structure, navigation and marketing integrations"
    ]
  }
];

export const stack = [
  {
    label: "Frontend",
    icon: "fas fa-paint-brush",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "SCSS",
      "Web Components",
      "Vite",
      "Figma to Code"
    ]
  },
  {
    label: "Backend",
    icon: "fas fa-server",
    items: [
      "Node.js",
      "Remix",
      "Express",
      "REST APIs",
      "GraphQL",
      "WebSockets",
      "OAuth / JWT",
      "Webhooks"
    ]
  },
  {
    label: "Shopify",
    icon: "fab fa-shopify",
    items: [
      "Liquid",
      "Online Store 2.0",
      "Dawn & Horizon",
      "Shopify Functions",
      "Checkout Extensibility",
      "Polaris · App Bridge",
      "Admin GraphQL API",
      "Storefront API"
    ]
  },
  {
    label: "WordPress",
    icon: "fab fa-wordpress",
    items: [
      "Custom themes",
      "PHP",
      "Advanced Custom Fields",
      "Custom post types",
      "Gutenberg blocks",
      "Elementor",
      "Migrations",
      "Speed optimisation"
    ]
  },
  {
    label: "DevOps & Tools",
    icon: "fas fa-cogs",
    items: [
      "Git · GitHub",
      "GitHub Actions",
      "Vercel",
      "Docker",
      "npm · pnpm",
      "ESLint · Prettier",
      "Lighthouse",
      "Postman"
    ]
  }
];

export const education = [
  {
    school: "University of Engineering and Technology (UET), Lahore",
    short: "UET Lahore",
    degree: "BS Computer Science",
    date: "2019 – 2023",
    logo: uetLogo,
    url: "https://www.uet.edu.pk/",
    note:
      "Focus on web development, eCommerce architecture and software engineering."
  },
  {
    school: "Government College University (GCU), Lahore",
    short: "GCU Lahore",
    degree: "Intermediate · Pre-Engineering",
    date: "2016 – 2018",
    logo: gcuLogo,
    url: "https://gcu.edu.pk/",
    note: "Early exposure to programming and web technologies."
  }
];

export const faqs = [
  {
    q: "What is your typical turnaround time?",
    a: "A custom Shopify theme section or a WordPress page template usually lands in 3–5 business days. A small private Shopify app or Function takes 1–3 weeks depending on scope. I scope realistically up-front and give a fixed delivery date."
  },
  {
    q: "Do you work hourly or fixed-price?",
    a: "Both. For well-defined work I prefer fixed-price with clear deliverables. For exploratory R&D, audits or open-ended retainer work, hourly makes sense. We pick the model that fits the work."
  },
  {
    q: "Who owns the code?",
    a: "You do. On project sign-off you receive the full source, a clean Git history and a walkthrough document. No vendor lock-in, no hidden licensing."
  },
  {
    q: "Will you sign an NDA?",
    a: "Yes, gladly. I have shipped three private Shopify apps to live stores under NDA, and I am comfortable signing one for WordPress work too. A mutual NDA before scoping is normal in my workflow."
  },
  {
    q: "How do we communicate during the project?",
    a: "Async-first: Slack, WhatsApp or email for daily updates, plus a shared task board (Linear, Notion or Trello — your choice). One short weekly sync call. I post end-of-day progress every working day."
  },
  {
    q: "Do you offer post-launch support?",
    a: "Yes. Every project includes a 14-day post-launch support window for bug fixes and tweaks at no extra cost. After that, a flexible retainer is available if you want me on standby."
  }
];

export const nav = [
  {label: "Work", href: "#work"},
  {label: "Websites", href: "#websites"},
  {label: "Services", href: "#services"},
  {label: "Experience", href: "#experience"},
  {label: "Stack", href: "#stack"},
  {label: "FAQ", href: "#faq"},
  {label: "Contact", href: "#contact"}
];
