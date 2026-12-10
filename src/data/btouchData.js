export const siteConfig = {
  brandName: "BTouch",
  tagline: "Transforming Lives Through Technology.",
  googleSheetWebhookUrl:
    "https://script.google.com/macros/s/AKfycbz7T_SqDCtE2UvPiGEqDNrsyyTVJ4u25AM2DcbKtkq97YgILrUWO0PakYpRI29qzlSy/exec",
  heroTitleLine1: "Building Technology.",
  heroTitleHighlight: "Enabling Possibilities.",
  companyQuote: "“Where Technology Meets Human Touch”",
  logoLight: "/assets/logo/btouch-logo-light.png",
  logoDark: "/assets/logo/btouch-logo-dark.png",
  contact: {
    email: "btouchind@gmail.com",
    phone: "+91 78922 49025",
    hours: "Mon – Fri: 9:00 AM – 7:00 PM",
  },
};

export const productCategories = [
  {
    id: "healthcare",
    title: "Healthcare Products",
    shortDescription:
      "Bionic limbs, powered smart wheelchairs, assistive living tech, and surgical & dental robotics.",
    countLabel: "5 Products",
  },
  {
    id: "industrial",
    title: "Industrial Products",
    shortDescription:
      "6-axis collaborative industrial robotic arms and multilingual vision-enabled home automation.",
    countLabel: "2 Products",
  },
  {
    id: "software",
    title: "Software Products",
    shortDescription:
      "Cloud CRM platforms and operational workflow software built for growing teams.",
    countLabel: "1 Platform",
  },
  {
    id: "educational",
    title: "Educational Products",
    shortDescription:
      "Turnkey STEM, robotics, and embedded engineering labs for schools and colleges.",
    countLabel: "Institutional Labs",
  },
];

export const products = [
  // ================= 1. HEALTHCARE PRODUCTS =================
  {
    id: "prosthetic-arm",
    category: "healthcare",
    title: "Prosthetic Arm",
    sheetName: "Prosthetic Arm",
    imageUrl: "/assets/products/prosthetic-arm.jpg",
    shortDescription:
      "Lightweight myoelectric upper-limb bionic prosthesis engineered for intuitive multi-grip autonomy across daily tasks—available in ORIN CARE, ORIN PLUS, and ORIN PRIME.",
    highlights: [
      "Voice, flex, gyroscope & EMG myoelectric control modes",
      "Lightweight ergonomic socket built for all-day comfort",
      "3 progressive tiers: ORIN CARE, PLUS & PRIME",
    ],
    variants: [
      {
        name: "ORIN CARE",
        description: "Voice and flex-sensor control with core daily grip patterns.",
      },
      {
        name: "ORIN PLUS",
        description: "Voice commands combined with gyroscope motion control for versatile tasks.",
      },
      {
        name: "ORIN PRIME",
        description: "High-precision myoelectric EMG and voice control with multi-grip articulation.",
      },
    ],
  },
  {
    id: "smart-wheelchair",
    category: "healthcare",
    title: "Smart Wheelchair",
    sheetName: "Assistive Technologies",
    imageUrl: "/assets/products/smart-wheelchair.jpg",
    shortDescription:
      "Intelligent powered mobility platform engineered for smooth indoor and outdoor navigation, available both as a retrofit conversion kit and a complete motorized vehicle.",
    highlights: [
      "Available as a retrofit kit or complete motorized wheelchair",
      "Smart joystick & accessible assistive control interface",
      "Integrated obstacle safety sensors and smooth drive control",
    ],
    variants: [
      {
        name: "Kit-Based Smart Wheelchair",
        description: "Modular drive and smart control retrofit kit for compatible wheelchair frames.",
      },
      {
        name: "Vehicle-Based Smart Wheelchair",
        description: "Complete purpose-built motorized wheelchair with integrated safety sensors.",
      },
    ],
  },
  {
    id: "assistive-technology-disabled",
    category: "healthcare",
    title: "Assistive Technology for Physically Disabled",
    sheetName: "Assistive Technologies",
    imageUrl: "/assets/products/assistive-tech.jpg",
    shortDescription:
      "Adaptive control interfaces and ergonomic daily-living devices tailored to help individuals with physical disabilities interact effortlessly with their surroundings.",
    highlights: [
      "Custom switch, gesture, and voice-activated device control",
      "Ergonomic hardware adapted to individual mobility needs",
      "Designed for independent home and workplace accessibility",
    ],
  },
  {
    id: "surgical-robot",
    category: "healthcare",
    title: "Surgical Robot",
    sheetName: "Surgical Robot",
    imageUrl: "/assets/products/surgical-robot.jpg",
    shortDescription:
      "Articulated medical robotics platform uniting stabilized instrument positioning, micro-motion control, and an ergonomic clinician console for surgical procedures.",
    highlights: [
      "High-precision multi-axis articulated instrument positioning",
      "Tremor-stabilized micro-motion control architecture",
      "Ergonomic clinician console with modular tool mounts",
    ],
  },
  {
    id: "dental-robot",
    category: "healthcare",
    title: "Dental Robot",
    sheetName: "Dental Robot",
    imageUrl: "/assets/products/dental-robot.jpg",
    shortDescription:
      "Compact chairside dental robotics system delivering repeatable trajectory guidance, specialized handpiece integration, and responsive clinician control for modern dental workflows.",
    highlights: [
      "Compact chairside footprint built for clinical dental suites",
      "Repeatable trajectory guidance and stabilized positioning",
      "Seamless handpiece integration with intuitive operator controls",
    ],
  },

  // ================= 2. INDUSTRIAL PRODUCTS =================
  {
    id: "industrial-arm-robot",
    category: "industrial",
    title: "Industrial Robot (SPAR COBOT)",
    sheetName: "Industrial Arm Robot",
    imageUrl: "/assets/products/spar-cobot.jpg",
    shortDescription:
      "Indigenous 6-axis collaborative robotic arm built for MSMEs, manufacturing lines, and R&D labs—delivering plug-and-play deployment, high repeatability, and cost-effective automation.",
    highlights: [
      "6-axis articulated collaborative arm for safe workspace sharing",
      "Plug-and-play integration for pick-and-place, assembly & testing",
      "Cost-effective Indian engineering for MSMEs & R&D labs",
    ],
  },
  {
    id: "home-automation",
    category: "industrial",
    title: "Home Automation",
    sheetName: "Home Automation",
    imageUrl: "/assets/products/home-automation.jpg",
    shortDescription:
      "Intelligent building and home automation combining computer vision, custom floor/room mapping, and multilingual voice control in English, Hindi, Tamil, and Malayalam.",
    highlights: [
      "Multilingual voice control: English, Hindi, Tamil & Malayalam",
      "Computer-vision intelligence and automated scene triggers",
      "Customisable floor-by-floor and room-by-room dashboard",
    ],
  },

  // ================= 3. SOFTWARE PRODUCTS =================
  {
    id: "btouch-crm",
    category: "software",
    title: "BTouch CRM",
    sheetName: "Software Products",
    imageUrl: "/assets/products/btouch-crm.jpg",
    shortDescription:
      "Cloud Customer Relationship Management software built to capture leads, automate follow-up pipelines, manage client interactions, and track team sales analytics in real time.",
    highlights: [
      "Automated lead capture, deal pipelines & follow-up reminders",
      "WhatsApp, email & workflow triggers with role-based access",
      "Real-time team conversion dashboards and custom API sync",
    ],
    variants: [
      {
        name: "Starter Team CRM",
        description: "Lead capture, visual deal pipelines, and automated task reminders.",
      },
      {
        name: "Enterprise Custom CRM",
        description: "Custom workflows, role permissions, WhatsApp/email triggers, and API sync.",
      },
    ],
  },

  // ================= 4. EDUCATIONAL PRODUCTS =================
  {
    id: "stem-labs-institutions",
    category: "educational",
    title: "STEM Labs for Institutions",
    sheetName: "Educational Products",
    imageUrl: "/assets/products/stem-labs.jpg",
    shortDescription:
      "Turnkey STEM, robotics, IoT, and rapid-prototyping lab setups for schools and engineering colleges—complete with modular hardware kits, workstations, and structured lab manuals.",
    highlights: [
      "Complete lab setup: robotics, IoT, electronics & 3D prototyping",
      "Curriculum-aligned lab manuals and hands-on project kits",
      "Tailored packages for K–12 schools and engineering colleges",
    ],
    variants: [
      {
        name: "School STEM Innovation Lab",
        description: "Hands-on robotics, electronics, and coding kits tailored for K–12 schools.",
      },
      {
        name: "College Robotics & IoT Lab",
        description: "Embedded systems, sensor interfacing, and industrial prototyping lab setup.",
      },
    ],
  },
];

export function getProductSheetName(product) {
  if (!product) return "General Messages";
  if (product.sheetName) return product.sheetName;

  const id = (product.id || "").toString().toLowerCase();
  const title = (product.title || product.name || "").toString().trim();

  if (
    id.includes("wheelchair") ||
    id.includes("assistive") ||
    title.toLowerCase().includes("wheelchair") ||
    title.toLowerCase().includes("assistive")
  ) {
    return "Assistive Technologies";
  }

  if (id.includes("robot") || id.includes("cobot") || title.toLowerCase().includes("robot")) {
    return "Industrial Arm Robot";
  }

  return title || "General Messages";
}

export const aboutSectionContent = {
  eyebrow: "ABOUT & VISION",
  heading: "Disability Should Never Limit Potential",
  subtitle:
    "Inclusive. Empowering. Life-Changing. Every device we engineer combines clinical insight, responsive hardware, and real-world user feedback to make daily independence accessible.",
};

export const aboutPillars = [
  {
    eyebrow: "OUR MISSION",
    title: "Practical Assistive Engineering",
    description:
      "We bridge the gap between robotics research and everyday usability—building reliable, affordable assistive devices shaped by direct user feedback.",
  },
  {
    eyebrow: "OUR VISION",
    title: "Accessible Mobility for All",
    description:
      "We work toward a world where physical limitations never restrict education, career, or daily independence.",
  },
  {
    eyebrow: "OUR IMPACT",
    title: "Tested With Real Users",
    description:
      "In collaboration with clinicians and rehabilitation centres, every prototype is refined for comfort, durability, and intuitive control.",
  },
];

export const servicesList = [
  {
    id: "software",
    name: "Software",
    categoryLabel: "Software Engineering",
    imageUrl: "/assets/services/software.jpg",
    tagline: "Web Development, IoT Platforms, Mobile Apps & Custom Software",
    description:
      "Full-cycle software engineering delivering responsive websites, scalable cloud web apps, Android/iOS mobile applications, and real-time IoT device telemetry platforms.",
    deliverables: [
      "Web Development — High-speed corporate websites, web portals, and e-commerce platforms",
      "IoT & Embedded Software — MQTT/REST device connectivity, edge firmware integration, and live IoT dashboards",
      "Custom Web & SaaS Applications — Full-stack cloud systems, REST APIs, and database architecture",
      "Mobile App Development — Cross-platform Android and iOS apps with Bluetooth/Wi-Fi hardware control",
    ],
  },
  {
    id: "cad",
    name: "CAD",
    categoryLabel: "Mechanical Engineering",
    imageUrl: "/assets/services/cad.jpg",
    tagline: "3D Parametric Modelling, 2D Drafting & Mechanical Assemblies",
    description:
      "Precision mechanical CAD design converting concepts and sketches into tolerance-checked 3D solid models, kinematic assemblies, and fabrication-ready 2D blueprints.",
    showComboBanner: true,
    deliverables: [
      "3D Parametric Modelling — SolidWorks & Fusion 360 part modelling, surfacing, and multi-part assemblies",
      "2D Engineering Drafting — Detailed orthographic drawings, GD&T tolerances, and sheet-metal flat patterns",
      "DFM Enclosure Design — Snap-fit housings, mounting bosses, and CNC/molding-ready mechanical geometry",
    ],
  },
  {
    id: "pcb-designing",
    name: "PCB Designing",
    categoryLabel: "Electronics Hardware",
    imageUrl: "/assets/services/pcb.jpg",
    tagline: "Circuit Schematics, Multi-Layer PCB Layout & KiCad Engineering",
    description:
      "Custom printed circuit board design taking embedded electronics from component selection and circuit schematics to EMI-conscious layouts and fabrication-ready Gerber files.",
    deliverables: [
      "Circuit Schematics & BOM — Microcontroller, power regulation, and sensor interfacing with verified BOM",
      "Multi-Layer PCB Layout — High-density routing, impedance control, and thermal ground-plane design",
      "KiCad Production Packages — Complete Gerber, drill, centroid pick-and-place, and DFM-checked board files",
    ],
  },
  {
    id: "3d-printing",
    name: "3D Printing",
    categoryLabel: "Additive Manufacturing",
    imageUrl: "/assets/services/3d-printing.jpg",
    tagline: "Custom FDM 3D Printing, Rapid Prototyping & Functional Parts",
    description:
      "On-demand 3D printing producing accurate prototypes, custom housings, and durable end-use polymer components directly from your STL or STEP files.",
    priceCallout: "Starts from ₹3.5 per gram",
    showComboBanner: true,
    deliverables: [
      "Multi-Material Printing — High-strength parts printed in PLA, PETG, ABS, and flexible TPU",
      "Rapid Fit & Form Prototypes — Fast turnaround prints to validate mechanical tolerances before tooling",
      "Low-Volume Batch Parts — Repeatable custom brackets, enclosures, and assembly jigs without mold costs",
    ],
  },
  {
    id: "product-development",
    name: "Product Development",
    categoryLabel: "Hardware & MVP Engineering",
    imageUrl: "/assets/services/product-dev.jpg",
    tagline: "Concept-to-Prototype Engineering, Industrial Design & MVP Builds",
    description:
      "End-to-end hardware product development uniting industrial ergonomics, embedded electronics, firmware, and physical prototyping to bring smart devices to market.",
    deliverables: [
      "System Architecture — Component trade-off analysis, BOM optimization, and engineering roadmap",
      "Industrial & Ergonomic Design — Human-centered form factors engineered for usability and manufacturability",
      "Working MVP Prototypes — Functional proof-of-concept builds ready for field testing and pilot runs",
    ],
  },
  {
    id: "academics",
    name: "Academics",
    categoryLabel: "Mentorship & Training",
    imageUrl: "/assets/services/academics.jpg",
    tagline: "Student Project Guidance, Hackathon Support & 1-on-1 Mentoring",
    description:
      "Hands-on technical mentorship helping students and academic teams architect, debug, and build their own projects across robotics, IoT, AI/ML, and embedded systems.",
    deliverables: [
      "Project Development Support — Architecture planning, circuit debugging, and code walkthroughs so students build independently",
      "Hackathon Mentorship — Rapid ideation, prototype structuring, live troubleshooting, and pitch readiness",
      "1-on-1 Technical Mentoring — Personalized coaching sessions on embedded hardware, CAD, robotics, and software",
      "Prototype & Research Reviews — Testing methodology, sensor calibration guidance, and technical documentation feedback",
    ],
  },
  {
    id: "ai-agents",
    name: "AI Agents",
    categoryLabel: "Intelligent Automation",
    imageUrl: "/assets/services/ai-agents.jpg",
    tagline: "AI Voice Calling Agents, Workflow Automation & Business Assistants",
    description:
      "Autonomous AI agents that automate customer calls, lead qualification, internal operations, and business management workflows—connected directly to your existing tools.",
    deliverables: [
      "AI Voice & Calling Agents — Automated inbound and outbound phone agents for scheduling, follow-ups, and support",
      "Business Workflow Automation — Multi-step AI pipelines syncing CRM, WhatsApp, email, and spreadsheets",
      "Custom Knowledge Copilots — Internal AI assistants trained on your company SOPs, catalogs, and documents",
      "Lead Routing & Support Agents — 24/7 conversational agents that qualify enquiries and update records automatically",
    ],
  },
  {
    id: "marketing",
    name: "Marketing",
    categoryLabel: "Digital Growth",
    imageUrl: "/assets/services/marketing.jpg",
    tagline: "Search Engine Optimization (SEO), Paid Ads & Brand Growth",
    description:
      "Data-driven digital marketing engineered to expand organic search visibility, generate qualified leads, and position technology and B2B brands clearly in competitive markets.",
    deliverables: [
      "Search Engine Optimization (SEO) — Technical site audits, keyword strategy, on-page structure, and organic ranking growth",
      "Performance Ads (Google & Meta) — High-intent search and social campaigns optimized for measurable lead generation",
      "Product & B2B Positioning — Conversion-focused landing page messaging and go-to-market launch campaigns",
      "Content & Analytics Strategy — Structured technical content calendars and transparent conversion tracking",
    ],
  },
];

export const careerRoles = [
  "Full Stack Developer",
  "Digital Marketing",
  "CAD",
  "Embedded",
  "Robotics",
  "Software Developer",
];