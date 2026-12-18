export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const faqData: FaqItem[] = [
  {
    category: "SERVICES & STACK",
    question: "What core services do you specialize in?",
    answer:
      "We focus on eight main areas: custom web development (Next.js, React, TypeScript), online stores (Shopify Plus and headless), mobile apps (React Native, iOS, Android), 3D WebGL and browser games, branding and Figma design systems, AI automation, growth marketing and SEO, and cloud infrastructure.",
  },
  {
    category: "TIMELINE & PROCESS",
    question: "How long does a typical project take?",
    answer:
      "Most custom websites and online stores launch in 6 to 10 weeks. Smaller marketing sites can be ready in 2 to 4 weeks. Larger web applications, mobile apps, or custom AI tools usually take 10 to 14 weeks. We share a week-by-week plan before we start so you always know what's coming.",
  },
  {
    category: "ENGINEERING",
    question: "Why do you build primarily with Next.js and Tailwind CSS?",
    answer:
      "We use Next.js to render product pages and articles on the server. Tailwind helps keep spacing, colour and typography consistent across the site. We test page speed with your actual images and integrations.",
  },
  {
    category: "PRICING & ENGAGEMENT",
    question: "How do you handle pricing?",
    answer:
      "We work with fixed milestone pricing so there are never surprise bills. Smaller sprint projects and focused tools start at AED 5,000 to AED 15,000 (~$1,400 to $4,000 USD). Full custom websites and flagship Shopify stores usually fall between AED 15,000 and AED 35,000 (~$4,000 to $9,500 USD). Advanced platforms and mobile apps range between AED 35,000 and AED 75,000 (~$9,500 to $20,000 USD), with large enterprise systems starting at AED 75,000+ (~$20,000+ USD). We also offer dedicated monthly support starting at AED 6,500 (~$1,800 USD) per month. We agree the handover terms before work starts and transfer the project files at launch.",
  },
  {
    category: "E-COMMERCE & SHOPIFY",
    question: "Do you build custom Shopify themes or headless stores?",
    answer:
      "We build both. A Liquid theme lets you manage page sections in the Shopify editor. We consider a separate Next.js storefront when you need features such as a custom 3D configurator or a specific integration.",
  },
  {
    category: "AI & INTEGRATION",
    question: "How do you help companies with AI?",
    answer:
      "We build practical tools that save your team real time. That includes private search across your internal company docs, smart customer service assistants, automated document processing, and custom workflow automations. We make sure your company data stays private and secure.",
  },
];
