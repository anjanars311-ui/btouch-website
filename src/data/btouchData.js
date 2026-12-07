export const siteConfig = {
  brandName: "BTouch",
  tagline: "Transforming Lives Through Technology.",
  googleSheetWebhookUrl: "https://script.google.com/macros/s/AKfycbz7T_SqDCtE2UvPiGEqDNrsyyTVJ4u25AM2DcbKtkq97YgILrUWO0PakYpRI29qzlSy/exec", // <-- Paste your /exec URL here
  heroBadge: "Bionic Prosthetics • Industrial Robotics • Smart Engineering",
  heroTitleLine1: "Building Technology.",
  heroTitleHighlight: "Enabling Possibilities.",
  companyQuote:
    "“Where Technology Meets Human Touch”",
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
    seoTitle: "Bionic Prosthetic Arms, Prosthetic Legs, Smart Wheelchairs & Medical Robotics",
    tagline: "Myoelectric & Voice-Controlled Bionic Limbs, Rehabilitation Tech & Clinical Robots",
    description:
      "Patient-focused bionic prosthetic arms (ORIN series), lower-limb prosthetic legs, kit-based and vehicle-based smart wheelchairs, assistive technology for physical disabilities, and surgical and dental robotic systems.",
    countLabel: "6 Specialized Systems",
  },
  {
    id: "industrial",
    title: "Industrial Products",
    seoTitle: "SPAR COBOT 6-Axis Collaborative Robotic Arm & Smart Home Automation System",
    tagline: "6-Axis Collaborative Industrial Robots & Multilingual Smart Home Automation",
    description:
      "Customisable 6-axis collaborative robotic arms for MSMEs, R&D labs, and manufacturing alongside computer-vision and multilingual voice-controlled smart home automation systems.",
    countLabel: "2 Automation Platforms",
  },
  {
    id: "educational",
    title: "Educational Products",
    seoTitle: "Educational Robotics Kits, STEM Learning Products & Engineering Lab Hardware",
    tagline: "Hands-On Robotics Education, STEM Kits & Practical Engineering Platforms",
    description:
      "Practical educational robotics products and engineering learning kits designed to help students, educators, and institutions build technical skills through hands-on experimentation.",
    countLabel: "STEM & Lab Solutions",
  },
];

export const products = [
  // ================= 1. HEALTHCARE PRODUCTS =================
  {
    id: "prosthetic-arm",
    category: "healthcare",
    title: "Prosthetic Arm",
    seoTitle: "Prosthetic Arm | Advanced Bionic & Upper Limb Prosthesis Solutions",
    sheetName: "Prosthetic Arm",
    tagline: "ORIN Intelligent Upper-Limb Bionic Arm with Voice, Flex, Gyroscope & EMG Control",
    description:
      "ORIN is an accessible bionic prosthetic arm range developed in India for individuals with upper-limb differences. Available in three configurations—ORIN CARE, ORIN PLUS, and ORIN PRIME—it combines intuitive control methods, adaptable movement, and multi-grip functionality.",
    imageUrl: "/assets/products/prosthetic-arm.jpg",
    videoUrl: "/assets/products/prosthetic-arm-demo.mp4",
    features: [
      "Intuitive multi-modal control across voice, flex, gyroscope, and EMG sensors",
      "Ergonomic lightweight upper-limb prosthesis built for everyday grip tasks",
      "Progressive control tiers tailored to beginner, intermediate, and advanced users",
      "Customizable socket fitment and modular maintenance support",
    ],
    variants: [
      {
        name: "ORIN CARE",
        description:
          "Essential Control — Designed for beginner-level users, combining voice and flex-based control with basic movement functionality and selected grip types.",
      },
      {
        name: "ORIN PLUS",
        description:
          "Enhanced Control — Combines voice commands with gyroscope-based control to deliver moderate movement capabilities and improved grip options for intermediate users.",
      },
      {
        name: "ORIN PRIME",
        description:
          "Advanced Control — Integrates voice and EMG-based myoelectric control for highly precise movements and multiple grip types for advanced daily autonomy.",
      },
    ],
  },
  {
    id: "prosthetic-leg",
    category: "healthcare",
    title: "Prosthetic Leg",
    seoTitle: "Prosthetic Leg | Artificial Limb & Lower Limb Prosthesis Technology",
    sheetName: "Prosthetic Leg",
    tagline: "Custom Lower-Limb Artificial Leg Solutions for Everyday Mobility & Independence",
    description:
      "An artificial lower-limb prosthesis engineered to support individuals with lower-limb loss or limb differences—combining functional limb design, user-oriented socket comfort, and practical daily movement support.",
    mediaType: "",
    mediaUrl: "",
    features: [
      "Functional Limb Design — Engineered to support everyday walking and mobility requirements",
      "Movement Support — Developed around natural stride balance and individual gait needs",
      "User-Oriented Fit — Designed with custom socket comfort and all-day usability in mind",
      "Adaptable Configuration — Accommodates varying user levels and mobility requirements",
      "Practical Application — Built to support daily activities and greater mobility independence",
    ],
  },
  {
    id: "smart-wheelchair",
    category: "healthcare",
    subHeading: "Rehabilitation – Assistive Technology",
    title: "Smart Wheelchair",
    seoTitle: "Smart Wheelchair | Electric & Intelligent Assistive Mobility Technology",
    sheetName: "Assistive Technologies",
    tagline: "Intelligent Powered Mobility Available in Kit-Based & Vehicle-Based Configurations",
    description:
      "Categorized under Rehabilitation – Assistive Technology, the BTouch Smart Wheelchair delivers accessible, intelligent mobility control for individuals with physical mobility challenges—offered as both a retrofit kit and a complete vehicle platform.",
    mediaType: "",
    mediaUrl: "",
    features: [
      "Intelligent Control — Smart, accessible control interface for effortless wheelchair operation",
      "Mobility Assistance — Engineered to support independent indoor and outdoor movement",
      "Adaptable Configurations — Available in both Kit-Based and Vehicle-Based setups",
      "Integrated Design — Coordinated mobility hardware, safety sensors, and drive control",
    ],
    subOptions: [
      {
        name: "Kit-Based Smart Wheelchair",
        description:
          "A smart mobility conversion kit designed to integrate intelligent control and powered drive functionality onto a compatible existing wheelchair frame.",
      },
      {
        name: "Vehicle-Based Smart Wheelchair",
        description:
          "An integrated, purpose-built motorized mobility configuration bringing the vehicle platform and intelligent control system together in one dedicated setup.",
      },
    ],
  },
  {
    id: "assistive-technology-disabled",
    category: "healthcare",
    subHeading: "Rehabilitation – Assistive Technology",
    title: "Assistive Technology for Physically Disabled",
    seoTitle: "Assistive Technology & Rehabilitation Devices for Physically Disabled",
    sheetName: "Assistive Technologies",
    tagline: "Adaptive Daily-Living & Accessibility Devices for Physical Independence",
    description:
      "Part of our Rehabilitation – Assistive Technology initiative, these smart assistive devices help people with physical disabilities interact with their surroundings and perform everyday activities with greater independence.",
    mediaType: "",
    mediaUrl: "",
    features: [
      "Mobility Assistance — Technology designed to support movement and daily physical tasks",
      "Accessible Interaction — Alternative interfaces to interact with devices and environments",
      "Adaptive Control — Control methods tailored around different physical abilities",
      "Everyday Activity Support — Practical assistive solutions for routine daily living",
      "User-Centred Design — Developed around individual ergonomics, usability, and accessibility",
    ],
  },
  {
    id: "surgical-robot",
    category: "healthcare",
    title: "Surgical Robot",
    seoTitle: "Surgical Robot | Medical Robotics & Robotic Surgery Systems",
    sheetName: "Surgical Robot",
    tagline: "Precision Medical Robotics & Controlled Instrument Manipulation Systems",
    description:
      "A medical robotics development initiative combining precision robotic mechanisms, controlled instrument positioning, and intelligent operator interfaces for healthcare and surgical applications.",
    mediaType: "",
    mediaUrl: "",
    features: [
      "Robotic Mechanism — Articulated robotic system engineered for surgical precision",
      "Controlled Movement — Smooth, stabilized positioning and fine motion control",
      "Operator Interface — Ergonomic control interface for intuitive system operation",
      "Instrument Integration — Modular mounts built to accommodate specialized surgical tools",
      "Integrated Engineering — Unified mechanical, electronic, and control-system architecture",
    ],
  },
  {
    id: "dental-robot",
    category: "healthcare",
    title: "Dental Robot",
    seoTitle: "Dental Robot | Dental Robotics & Chairside Automation Technology",
    sheetName: "Dental Robot",
    tagline: "Application-Oriented Robotic Positioning & Automation for Dentistry",
    description:
      "A dental robotics and automation initiative combining compact robotic mechanisms, controlled positioning, and intelligent operator interfaces for modern clinical dental applications.",
    mediaType: "",
    mediaUrl: "",
    features: [
      "Robotic System Design — Compact chairside architecture built around dental workflows",
      "Controlled Positioning — Accurate, repeatable movement and trajectory guidance",
      "Operator Interaction — Responsive control interface for clinician operation",
      "Tool Integration — Engineered to support specialized dental instruments",
      "Engineering Integration — Seamless blend of mechanical, electronic, and control systems",
    ],
  },

  // ================= 2. INDUSTRIAL PRODUCTS =================
  {
    id: "home-automation",
    category: "industrial",
    title: "Home Automation",
    seoTitle: "Smart Home Automation System | Multilingual Voice & Computer Vision Control",
    sheetName: "Home Automation",
    tagline: "Intelligent Home Control with Computer Vision & Multilingual Voice Assistance",
    description:
      "BTouch Home Automation combines intelligent device control, computer vision, and multilingual voice assistance (English, Hindi, Tamil, and Malayalam) with customisable room and floor layouts for effortless smart living.",
    mediaType: "",
    mediaUrl: "",
    features: [
      "Computer Vision — Integrates vision-based intelligence into smart home automation",
      "Multilingual Voice Assistance — Voice control in English, Hindi, Tamil, and Malayalam",
      "Customisable Home Layout — Add, edit, and organise rooms and floors to match your home",
      "Intelligent User Interface — Centralised, intuitive interface for managing connected devices",
      "Personalised Configuration — Flexible automation tailored to individual household preferences",
    ],
  },
  {
    id: "industrial-arm-robot",
    category: "industrial",
    title: "Industrial Robot (SPAR COBOT)",
    seoTitle: "SPAR COBOT | 6-Axis Collaborative Industrial Robotic Arm in India",
    sheetName: "Industrial Arm Robot",
    tagline: "Smart, Customisable & Cost-Effective 6-Axis Collaborative Robotic Arm",
    description:
      "SPAR COBOT is an indigenously developed 6-axis collaborative robotic arm built in India for MSMEs, startups, R&D laboratories, educational institutions, and industrial automation—combining easy plug-and-play integration with precision engineering.",
    imageUrl: "/assets/products/spar-cobot.jpg",
    videoUrl: "/assets/products/spar-cobot-demo.MP4",
    features: [
      "6-Axis Collaborative Robotic Arm — Flexible multi-axis articulation for industrial automation",
      "Fully Customisable & Scalable — Adaptable configurations for MSMEs, R&D labs, and factories",
      "Easy Plug-and-Play Integration — Simplified setup with low-maintenance mechanical design",
      "Precision-Focused & Cost-Effective — High repeatability made accessible for Indian industries",
      "Indigenous Development — Made in India for pick-and-place, prototyping, and skill training",
    ],
  },

  // ================= 3. EDUCATIONAL PRODUCTS =================
  {
    id: "educational-robotics-products",
    category: "educational",
    title: "Educational Robotics & Engineering Products",
    seoTitle: "Educational Robotics Products | STEM Learning & Engineering Kits",
    sheetName: "Educational Products",
    tagline: "Learn. Build. Innovate. • Hands-On Robotics & Engineering Learning Kits",
    description:
      "BTouch educational robotics products connect engineering theory with practical exploration—empowering students, educators, and institutions with hands-on robotics, automation, and project-based learning platforms.",
    mediaType: "",
    mediaUrl: "",
    features: [
      "Hands-On Learning — Practical exploration of core electronics, mechanics, and coding concepts",
      "Robotics Education — Structured learning through real robotics and automation applications",
      "Technical Skill Development — Build industry-relevant skills in emerging hardware technologies",
      "Project-Based Learning — Encourages experimentation, prototyping, and practical problem-solving",
      "Learning for Innovation — Designed for engineering students, STEM labs, and academic institutions",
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

export const storyMilestones = [
  {
    id: "the-beginning",
    stepLabel: "MILESTONE 01 • THE BEGINNING",
    title: "The Beginning",
    tagline: "Where the Journey Started",
    description:
      "Behind every product is a person, a challenge, and a story worth hearing. BTouch was born from the desire to listen, understand, and create solutions that address real-world needs rather than assumptions. From community interactions to hands-on testing, every step of our journey has been shaped by the people we aim to support.",
    image: "/assets/story/milestone-01-beginning.jpg",
    imageAlt: "BTouch prosthetic arm beginning",
  },
  {
    id: "the-challenge",
    stepLabel: "MILESTONE 02 • THE CHALLENGE",
    title: "The Challenge",
    tagline: "A Problem Worth Solving",
    description:
      "Millions worldwide live with limb loss, yet most prosthetics remain prohibitively expensive, mechanically rigid, and disconnected from the user's intent. We saw the gap — between what technology could offer and what people actually received. That disparity fueled our mission.",
    image: "/assets/story/milestone-02-challenge.jpg",
    imageAlt: "Real-world prosthetic challenges",
  },
  {
    id: "the-journey",
    stepLabel: "MILESTONE 03 • THE JOURNEY",
    title: "The Journey",
    tagline: "Shaped by Experience",
    description:
      "Every step forward came through learning, testing, and listening. From early concepts to real-world trials, our journey has been guided by the people who use our solutions and the feedback they generously shared. Each interaction revealed new insights, helping us refine our ideas and create products that are more practical, comfortable, and meaningful in everyday life.",
    image: "/assets/story/milestone-03-journey.jpg",
    imageAlt: "BTouch lab development and prototyping",
  },
  {
    id: "the-vision",
    stepLabel: "MILESTONE 04 • THE VISION",
    title: "The Vision",
    tagline: "Empowering Every Ability",
    description:
      "We envision a world where physical challenges never limit potential, and accessibility creates opportunities for everyone to thrive. Inclusive. Empowering. Life-Changing. Innovative assistive solutions that promote independence, confidence, and freedom every day.",
    image: "/assets/story/milestone-04-vision.jpg",
    imageAlt: "BTouch vision for accessible prosthetics",
  },
  {
    id: "the-impact",
    stepLabel: "MILESTONE 05 • THE IMPACT",
    title: "The Impact",
    tagline: "Changing Lives",
    description:
      "Real people. Real transformation. Our prosthetic hands restore not just grip — but confidence, dignity, and the freedom to live fully. From rehabilitation centres to everyday homes, BTouch is making intelligent prosthetics a reality for those who need it most.",
    image: "/assets/story/milestone-05-impact.jpg",
    imageAlt: "BTouch impact changing lives",
  },
];

export const servicesList = [
  {
    id: "software",
    name: "Software",
    seoTitle: "Software Development Services",
    tagline: "Software Development Services • Web, Mobile & Custom Applications",
    description:
      "End-to-end software development services tailored for startups, enterprises, and connected hardware—delivering scalable web platforms, mobile applications, and custom software systems.",
    deliverables: [
      "Website Development — Fast, responsive, SEO-ready corporate and product websites",
      "Web Apps — Full-stack portals, SaaS dashboards, and cloud management platforms",
      "Mobile Apps — Cross-platform Android and iOS applications with clean UI/UX",
      "Custom Software — Tailored automation tools, APIs, and hardware-integrated software",
    ],
  },
  {
    id: "cad",
    name: "CAD",
    seoTitle: "CAD Design Services",
    tagline: "CAD Design Services • 2D Drafting, 3D Modelling & Mechanical Engineering",
    description:
      "Precision CAD design services for mechanical components, robotics assemblies, and commercial product enclosures—engineered for manufacturability, fitment accuracy, and production readiness.",
    deliverables: [
      "2D Drafting — Detailed fabrication drawings, GD&T annotations, and technical blueprints",
      "3D Modelling — Parametric solid parts, surface modelling, and multi-part assemblies",
      "Mechanical Design — Kinematic mechanisms, DFM optimization, and production-ready enclosures",
    ],
  },
  {
    id: "pcb-designing",
    name: "PCB Designing",
    seoTitle: "PCB Design Services",
    tagline: "PCB Design Services • Circuit Schematics, PCB Layout & KiCad Engineering",
    description:
      "Professional PCB design services delivering reliable circuit schematics, clean multi-layer board layouts, and fabrication-ready manufacturing files for consumer, industrial, and embedded electronics.",
    deliverables: [
      "Circuit Schematics — Complete electronic schematic capture, component selection, and ERC validation",
      "PCB Layout — Single, double, and multi-layer board routing optimized for signal and power integrity",
      "KiCad — Open-source KiCad schematic & PCB workflows, custom footprints, BOM, and Gerber packages",
    ],
  },
  {
    id: "3d-printing",
    name: "3D Printing",
    seoTitle: "3D Printing Services",
    tagline: "3D Printing Services • Custom Printing, Rapid Prototyping & Functional Parts",
    description:
      "On-demand 3D printing services delivering high-accuracy prototypes, custom enclosures, and durable end-use printed parts across engineering-grade polymers with fast turnaround.",
    priceCallout: "Starts from ₹3.5 per gram",
    deliverables: [
      "Custom Printing — Tailored part fabrication in PLA, PETG, ABS, ASA, and flexible TPU",
      "Rapid Prototyping — Fast design-iteration prints for fit-checks, form validation, and testing",
      "Printed Parts — Functional brackets, enclosures, jigs, and low-volume production batches",
    ],
  },
  {
    id: "product-development",
    name: "Product Development",
    seoTitle: "Product Development Services",
    tagline: "Product Development Services • Product Design, Industrial Design & Prototyping",
    description:
      "Comprehensive product development services taking hardware and smart devices from initial concept and industrial design through integrated electronics, mechanical engineering, and functional prototyping.",
    deliverables: [
      "Product Design — End-to-end system architecture, mechanical integration, and functional engineering",
      "Industrial Design — Ergonomic form factor development, user-centered aesthetics, and enclosure styling",
      "Prototyping — Working proof-of-concept builds, MVP hardware validation, and pilot-ready iterations",
    ],
  },
  {
    id: "college-projects",
    name: "College Projects",
    seoTitle: "Engineering Project Support",
    tagline: "Engineering Project Support • Final-Year Projects, AI/ML, Robotics & IoT",
    description:
      "Structured engineering project support and technical mentorship for students and academic researchers building working prototypes across AI/ML, robotics, IoT, and embedded systems.",
    deliverables: [
      "Final-Year Projects — Complete architecture planning, working hardware/software builds, and demo prep",
      "AI/ML — Computer vision, predictive models, and edge-AI implementations with clean code walkthroughs",
      "Robotics — Autonomous mobile robots, robotic arms, kinematics, and sensor-driven control builds",
      "IoT — Connected microcontroller systems, cloud telemetry dashboards, and smart automation prototypes",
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