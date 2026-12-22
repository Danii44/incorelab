export const offerings = [
  {
    slug: "e-commerce-websites", group: "ecommerce-engineering", name: "E-commerce websites",
    summary: "Plan an online store around the products you sell, the markets you ship to and the tools your team already uses.",
    example: { slug: "urban-noise", label: "Urban Noise storefront" },
    questions: [
      { question: "How should we handle products with several sizes?", answer: "Give each sellable combination its own stock record. In a shoe store, a shopper should see which sizes remain for the selected colour and confirm the same size in the cart." },
      { question: "Can we keep our existing checkout?", answer: "Often, yes. Send us your platform name and a list of payment and delivery integrations. We’ll flag any checkout changes that need a separate estimate." },
    ],
    steps: [
      ["Catalogue planning", "Send a sample product file with variants, stock levels and images. We map collections, filters and product pages before choosing a theme."],
      ["Storefront build", "For a new store, we usually start with Shopify. For an existing platform, we check which integrations and URLs need to survive a migration."],
      ["Test orders", "We check shipping options, discounts and payment test modes with representative baskets. Your team gets a walkthrough of fulfilment and refunds."],
    ],
  },
  {
    slug: "web-development", group: "web-development", name: "Website development",
    summary: "Build a company website your team can update without asking a developer to change every headline.",
    example: { slug: "forma-studio", label: "Forma Studio website" },
    questions: [
      { question: "Do I need WordPress or a custom site?", answer: "For a studio that publishes projects weekly, WordPress can give editors a repeatable page layout. A customer portal with account permissions and live stock may need a custom app." },
      { question: "What happens to the pages people already link to?", answer: "We list existing addresses, keep working URLs and map moved pages to the closest replacement. Before launch we check those links, the sitemap and the enquiry form." },
    ],
    steps: [
      ["Plan the pages", "We start with your most common customer questions and map each one to a page and a next step."],
      ["Set up editing", "We connect reusable page sections to a content editor and agree who can draft, review and publish changes."],
      ["Change sites safely", "We match old URLs to new ones, check enquiries and test key pages on small screens before the switch."],
    ],
  },
  {
    slug: "mobile-app-development", group: "mobile-development", name: "Mobile app development",
    summary: "Turn a recurring customer task into an iOS or Android app, starting with a prototype you can try on your phone.",
    example: { slug: "drivego-mobility", label: "DriveGo mobile app" },
    questions: [
      { question: "What belongs in the first release?", answer: "Choose one task a customer needs to finish. For a rental app that might mean finding a vehicle, checking availability and confirming a reservation. A rewards programme can wait." },
      { question: "What affects the budget?", answer: "Offline access, payments, location services and an admin dashboard add work. Share a sample booking and the systems you already use so we can separate required features from later work." },
    ],
    steps: [
      ["Pick the first task", "We map one complete use case, such as booking a visit, editing an order or checking a delivery."],
      ["Choose the build", "Device features, offline use and existing APIs guide the choice between React Native and native development."],
      ["Test the release", "We check real devices, permission prompts and interrupted sessions, then prepare a build for your store accounts."],
    ],
  },
  {
    slug: "digital-branding", group: "branding-ui-ux", name: "Digital branding",
    summary: "Give your store, website and campaign graphics a consistent identity from the smallest app icon to the widest banner.",
    example: { slug: "nexa-architecture", label: "Nexa Architecture" },
    questions: [
      { question: "Can we keep our logo?", answer: "Yes. We can start with your existing mark and test a new typeface, colour palette and image style on one page before changing other materials." },
      { question: "Which files will our team need?", answer: "A web team usually needs scalable logos and colour values. A social team may also need editable layouts and crop examples. We list the formats, source files and font licences in the quote." },
    ],
    steps: [
      ["Direction", "Bring your existing logo, audience and a few examples. We compare visual directions on your actual product."],
      ["Identity", "We test the chosen type, colours and logo on dark and light backgrounds and at mobile sizes."],
      ["Handoff", "Your team receives export files and usage examples for product images, social posts and web pages."],
    ],
  },
  {
    slug: "ui-ux-design", group: "branding-ui-ux", name: "UI and UX design",
    summary: "Find where customers get stuck and test a clearer path with a clickable prototype before development.",
    example: { slug: "paynex-terminal", label: "Paynex dashboard" },
    questions: [
      { question: "Can you improve a single screen?", answer: "Yes. A useful starting point is one task such as filtering transactions on a dashboard. We compare the current flow with a prototype and test empty, loading and error states." },
      { question: "Can our own developers build it?", answer: "Yes. We can hand over Figma components, responsive layouts, interaction notes and acceptance checks. We quote implementation separately if your team wants us to build it." },
    ],
    steps: [
      ["Trace the task", "We review a real task from the first click to completion, including empty screens and errors."],
      ["Try the change", "We build the proposed flow in Figma so your team can compare it with the original on a phone."],
      ["Prepare for development", "We document component states, keyboard behaviour and responsive layouts alongside the screens."],
    ],
  },
  {
    slug: "artificial-intelligence", group: "ai-automation", name: "AI tools and automation",
    summary: "Choose one repetitive task to test, such as finding a policy, routing a request or drafting a support response.",
    example: { slug: "flowai-automation", label: "FlowAI automation" },
    questions: [
      { question: "How do you check whether an AI tool works?", answer: "We compare its answers with examples your team has approved. For a support workflow, we record correct answers, missed escalations and answers that the supplied documents don’t support." },
      { question: "Can a person approve the output first?", answer: "Yes. A draft can go to a review queue. The reviewer sees the suggested reply and source material before deciding what to send." },
    ],
    steps: [
      ["Define a good answer", "We collect examples of correct answers, common mistakes and cases that need a person."],
      ["Build a small trial", "We connect approved sources and show the team where each answer came from."],
      ["Review errors", "We test unfamiliar requests and missing information. You decide which steps still need approval before release."],
    ],
  },
  {
    slug: "software-solution", group: "web-development", name: "Custom business software",
    summary: "Replace a spreadsheet handoff or repeated data entry with a shared tool built around your day-to-day work.",
    example: { slug: "proerp-suite", label: "ProERP dashboard" },
    questions: [
      { question: "Can a spreadsheet become a shared application?", answer: "Yes. We start with a copy containing sample rows and map formulas, permissions and approval steps. For stock management, two people editing the same order is an important test." },
      { question: "How do we move existing records?", answer: "We run a sample import, compare totals, check duplicates and ask the team to review exceptions. We agree on a backup and a way to reverse the switch before moving live data." },
    ],
    steps: [
      ["Map the work", "We follow one record through each role, decision and approval in your current process."],
      ["Connect the systems", "We check what your CRM, inventory tools and billing software can exchange and how to flag failures."],
      ["Roll out in stages", "A small team tries the first version with sample data. We compare the output with the existing process before switching."],
    ],
  },
  {
    slug: "augmented-reality-development", group: "game-development-webgl", name: "AR and 3D product previews",
    summary: "Help shoppers judge the scale, finish and shape of a product with a 3D preview they can explore on a phone.",
    example: { slug: "pixelforge-3d", label: "PixelForge 3D experience" },
    questions: [
      { question: "What do you need for a product preview?", answer: "Send dimensions, reference photos and any available model files. For a shoe we need to see the sole, heel and stitching as well as the side profile." },
      { question: "What happens on slower phones?", answer: "A product photo can appear first. The shopper can choose to load the 3D model, while colour and size selection remain available if the device cannot display it." },
    ],
    steps: [
      ["Check the assets", "Share available models, photographs and dimensions. We check the scale and agree which finishes need to be shown."],
      ["Build one preview", "We test rotation, zoom and material changes on a single product before applying them to a catalogue."],
      ["Plan device support", "We check which phones support placement in a room and provide a standard viewer or photos for the rest."],
    ],
  },
  {
    slug: "social-media-marketing-smm", group: "growth-marketing", name: "Social media campaigns",
    summary: "Connect a product demonstration or social ad to a page that answers the question behind the click.",
    example: { slug: "octo-smm", label: "Octo social campaign demo" },
    questions: [
      { question: "What should an ad link to?", answer: "Match the landing page to the promise. A free store review ad should show a sample finding and ask for a store URL. A quote request needs a different form." },
      { question: "How will we know which campaign brought a lead?", answer: "We agree on campaign labels before launch, test them with a sample enquiry and compare submissions with real conversations. Ad spend and creative production are separate budget items." },
    ],
    steps: [
      ["Define the offer", "We pick a specific buyer, a product or service and a single action to measure."],
      ["Match the page", "The first screen repeats the offer from the ad and shows what the visitor will receive."],
      ["Check lead quality", "We compare the enquiries from each campaign with booked calls and sales before suggesting where to spend more."],
    ],
  },
  {
    slug: "wordpress-development", group: "web-development", name: "WordPress development",
    summary: "We build editable WordPress sites, redesign existing themes and move content without losing the page addresses your customers use.",
    example: { slug: "aegiscare", label: "Service website layout demo" },
    questions: [
      { question: "Can you redesign a live WordPress site?", answer: "Yes. We work on a staging copy and agree on a launch window. On a busy site we also plan how to keep recent posts, orders and form entries when the design goes live." },
      { question: "What determines the cost of a WordPress build?", answer: "The main factors are the number of distinct templates, content imports, custom blocks and plugin integrations. We list licences, hosting and ongoing updates separately from the build." },
    ],
    steps: [
      ["Review the current site", "Share the public URL, the pages you edit most and the plugins your business needs. We’ll identify what to keep."],
      ["Build reusable blocks", "We design a small set of layouts for your team to edit in WordPress. Try publishing a service page or a new project on the staging site."],
      ["Plan the switch", "We check redirects, backups, mobile layouts and form delivery. Your team gets an editing walkthrough and a list of updates to maintain."],
    ],
  },
  {
    slug: "ai-chatbot-development", group: "ai-automation", name: "AI chatbot development",
    summary: "We build website chatbots that answer product questions from approved documents and pass difficult requests to your support team.",
    example: { slug: "soundai-studio", label: "SoundAI interface" },
    questions: [
      { question: "What should a customer support chatbot know?", answer: "Start with approved answers to frequent questions, such as delivery areas or return windows. If the source is missing or two policies disagree, the bot should ask a person for help." },
      { question: "Can a chatbot change an order?", answer: "We start with read-only answers. Changing an address or cancelling an order needs a separate authenticated workflow with explicit confirmation and a record of the change." },
    ],
    steps: [
      ["Choose the questions", "Bring a short list of common questions with customer details removed. We agree which requests always go to a person."],
      ["Connect trusted answers", "We link selected help pages and product data, check access rules and show a source link alongside the reply."],
      ["Test the handoff", "Try an out-of-stock product, an unclear request and a refund dispute. Check the message that reaches your team in each case."],
    ],
  },
  {
    slug: "cyber-security", group: "cyber-security", name: "Cyber Security",
    summary: "We check who can access your website or store, help staff set up two-step sign-in, review updates and test what you can recover from a backup.",
    example: null,
    questions: [
      { question: "What would you check on a Shopify store?", answer: "Say a designer finished a theme last month. We check their collaborator access with the store owner. If the work is done, the owner can remove access while the fulfilment team keeps the permissions it needs to ship orders." },
      { question: "Do you need my password?", answer: "No. Tell us your platform and what you want checked. We can start with a screen share. If we need access later, we’ll agree on a separate, limited account. Keep passwords, sign-in codes and recovery codes private." },
      { question: "Will a restore affect my live site?", answer: "We only test a restore in a separate environment you approve. Coverage depends on your platform and backup provider. If we can’t run an isolated restore, we’ll mark it as untested and explain why." },
      { question: "What’s outside this review?", answer: "This covers account settings, software maintenance and backup checks. It doesn’t include penetration testing, incident response or compliance certification." },
    ],
    steps: [
      ["Agree on access", "We list staff and contractors with you, check their roles and confirm who still needs access. You approve changes before we make them."],
      ["Check sign-in and updates", "We help staff set up two-step sign-in on their own devices. We agree which updates to install and check key pages and forms afterwards."],
      ["Try a restore", "We test an agreed backup on a separate copy where supported. You get the results, a list of changes and any work still open."],
    ],
  },
];
