export type Project = {
  id: string;
  kind: "mobile" | "backend";
  image: string;
  name: { en: string; ar: string };
  summary: { en: string; ar: string };
  stack: string[];
  appStore: string;
  playStore: string;
  apiUrl: string;
  status?: "live" | "progress" | "planning" | "private";
  story: {
    work: { en: string; ar: string };
    results: { en: string[]; ar: string[] };
  };
};

const sampleStory = {
  work: {
    en: "Replace this text with how you made the project — the goal, the work, and the tools you used.",
    ar: "استبدل هذا النص بشرح المشروع: الهدف، العمل، والأدوات التي استخدمتها.",
  },
  results: {
    en: [
      "Replace this line with a real result.",
      "Replace this line with another result.",
      "Replace this line with a third result.",
    ],
    ar: [
      "استبدل هذا السطر بنتيجة حقيقية.",
      "استبدل هذا السطر بنتيجة أخرى.",
      "استبدل هذا السطر بنتيجة ثالثة.",
    ],
  },
};

export const projects: Project[] = [
  {
    id: "shoply",
    kind: "mobile",
    image: "/apps/shoply.png",
    name: { en: "Project one — Website", ar: "المشروع الأول — موقع" },
    summary: {
      en: "A sample website card. Replace the name, image, and text with your own work.",
      ar: "بطاقة موقع تجريبية. استبدل الاسم والصورة والنص بعملك.",
    },
    stack: ["Figma", "HTML", "CSS", "JavaScript"],
    appStore: "#",
    playStore: "#",
    apiUrl: "#",
    status: "live",
    story: sampleStory,
  },
  {
    id: "coreflow",
    kind: "backend",
    image: "/apps/coreflow.png",
    name: { en: "Project two — Branding", ar: "المشروع الثاني — هوية" },
    summary: {
      en: "A sample branding card. Replace it with a logo, identity, or visual system you made.",
      ar: "بطاقة هوية تجريبية. استبدلها بشعار أو هوية بصرية عملتها.",
    },
    stack: ["Figma", "Illustrator", "Photoshop"],
    appStore: "#",
    playStore: "#",
    apiUrl: "#",
    status: "private",
    story: sampleStory,
  },
  {
    id: "looklab",
    kind: "mobile",
    image: "/apps/looklab.png",
    name: { en: "Project three — Product", ar: "المشروع الثالث — منتج" },
    summary: {
      en: "A sample product card. Replace it with an app, a shop, or any product you shipped.",
      ar: "بطاقة منتج تجريبية. استبدلها بتطبيق أو متجر أو أي منتج سلّمته.",
    },
    stack: ["Figma", "React", "Next.js"],
    appStore: "#",
    playStore: "#",
    apiUrl: "#",
    status: "progress",
    story: sampleStory,
  },
  {
    id: "spacestudio",
    kind: "mobile",
    image: "/apps/spacestudio.png",
    name: { en: "Project four — Landing page", ar: "المشروع الرابع — صفحة هبوط" },
    summary: {
      en: "A sample landing-page card. Replace it with a page you designed or built.",
      ar: "بطاقة صفحة هبوط تجريبية. استبدلها بصفحة صممتها أو بنيتها.",
    },
    stack: ["Figma", "Webflow", "CSS"],
    appStore: "#",
    playStore: "#",
    apiUrl: "#",
    status: "progress",
    story: sampleStory,
  },
  {
    id: "stride",
    kind: "mobile",
    image: "/apps/stride.png",
    name: { en: "Project five — Campaign", ar: "المشروع الخامس — حملة" },
    summary: {
      en: "A sample campaign card. Replace it with social, ads, or content work.",
      ar: "بطاقة حملة تجريبية. استبدلها بعمل سوشيال أو إعلانات أو محتوى.",
    },
    stack: ["Photoshop", "Premiere", "Canva"],
    appStore: "#",
    playStore: "#",
    apiUrl: "#",
    status: "planning",
    story: sampleStory,
  },
  {
    id: "walletkit",
    kind: "backend",
    image: "/apps/walletkit.png",
    name: { en: "Project six — Dashboard", ar: "المشروع السادس — لوحة تحكم" },
    summary: {
      en: "A sample dashboard card. Replace it with an admin panel, report, or internal tool.",
      ar: "بطاقة لوحة تحكم تجريبية. استبدلها بلوحة إدارة أو تقرير أو أداة داخلية.",
    },
    stack: ["Figma", "React", "Tailwind"],
    appStore: "#",
    playStore: "#",
    apiUrl: "#",
    status: "private",
    story: sampleStory,
  },
];

export const stack = {
  mobile: ["Figma", "Photoshop", "Illustrator", "UI/UX"],
  backend: ["HTML", "CSS", "JavaScript", "React"],
  databases: ["WordPress", "Webflow", "Framer"],
  architecture: ["Research", "Wireframes", "Testing"],
  tools: ["Git", "GitHub", "VS Code", "Vercel"],
};

export const stats = [
  { key: "years" as const, value: "3" },
  { key: "systems" as const, value: "+10" },
];

const sampleQuote = {
  ar: "استبدل هذا الرأي بكلام حقيقي من عميل أو زميل.",
  en: "Replace this quote with real words from a client or teammate.",
};

export const testimonials = [
  {
    id: "nasser",
    initials: "أ",
    name: { ar: "اسم العميل", en: "Client name" },
    role: { ar: "عميل", en: "Client" },
    quote: sampleQuote,
  },
  {
    id: "sara",
    initials: "س",
    name: { ar: "اسم العميل", en: "Client name" },
    role: { ar: "عميلة", en: "Client" },
    quote: sampleQuote,
  },
  {
    id: "majed",
    initials: "م",
    name: { ar: "اسم الزميل", en: "Teammate name" },
    role: { ar: "زميل", en: "Teammate" },
    quote: sampleQuote,
  },
  {
    id: "layla",
    initials: "ل",
    name: { ar: "اسم العميل", en: "Client name" },
    role: { ar: "عميلة", en: "Client" },
    quote: sampleQuote,
  },
  {
    id: "omar",
    initials: "ع",
    name: { ar: "اسم الشريك", en: "Partner name" },
    role: { ar: "شريك", en: "Partner" },
    quote: sampleQuote,
  },
  {
    id: "hind",
    initials: "ه",
    name: { ar: "اسم العميل", en: "Client name" },
    role: { ar: "عميلة", en: "Client" },
    quote: sampleQuote,
  },
];

export const whatsapp = {
  e164: "10000000000",
  display: "+00 000 000 0000",
  href: "https://wa.me/10000000000",
};

export const socials = {
  linkedin: "#",
  github: "https://github.com/your-username",
  instagram: "#",
  tiktok: "#",
  whatsapp: whatsapp.href,
};

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}

export function whatsappUrl(text?: string) {
  if (!text?.trim()) return whatsapp.href;
  return `${whatsapp.href}?text=${encodeURIComponent(text.trim())}`;
}
