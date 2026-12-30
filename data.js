// All the words and pictures on the home page. Edit this file to update the site.
// Pictures are in public/assets; write their path from there.

export const profile = {
  name: "Shakthi M",
  email: "shakthi2603@gmail.com",
  phone: "+91 84388 39759",
  phoneHref: "tel:+918438839759",
  resume: "Shakthi-M-Resume.pdf",
  linkedin: "https://www.linkedin.com/in/shakthi-m/",
  behance: "https://www.behance.net/gallery/219941115/My-casestudy-Fit-Flex",
};

export const nav = [
  { id: "process", label: "Process" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

// The headline is built from words (soft: true makes them grey) and moving picture chips.
export const hero = {
  status: "UX/UI Developer, 1+ year experience",
  headline: [
    [{ text: "Every design" }],
    [{ text: "starts with", soft: true }, { chip: "tools" }],
    [{ text: "EMPATHIZE." }],
  ],
  greeting: "Hi, I'm Shakthi",
  tools: ["Figma", "FigJam", "Claude", "Framer", "React"],
  text: "I'm Shakthi, a UX/UI Developer with an experience designing web & mobile applications and digital products. I turn complex requirements into simple, easy-to-use experiences.",
};

// The moving wall of screens: two rows that travel in opposite directions, eight screens from each project.
// A name is a file in public/assets. The ones in `wide` are web screens, the rest are phones.
export const wall = {
  label: "See my projects",
  wide: ["arm/owner-dashboard", "arm/fees-web", "arm/whatsapp", "arm/student-web", "arm/timetable", "arm/faculty"],
  rows: [
    [
      "arm/owner-dashboard", "voyagex/app-home", "fitflex/app-start", "heaven/home",
      "arm/app-home", "voyagex/app-london", "fitflex/app-coach", "heaven/product",
      "arm/fees-web", "voyagex/app-flights", "fitflex/app-goals", "heaven/login",
      "arm/whatsapp", "voyagex/app-messages", "fitflex/app-goal", "heaven/orders",
    ],
    [
      "voyagex/app-welcome", "fitflex/app-classes", "heaven/browse", "arm/student-web",
      "voyagex/app-hotels", "fitflex/app-trainers", "heaven/checkout", "arm/app-attendance",
      "voyagex/app-flight", "fitflex/app-profile", "heaven/splash", "arm/timetable",
      "voyagex/app-boarding", "fitflex/app-sign-in", "heaven/filter-sort", "arm/faculty",
    ],
  ],
};

// The text fills in as you scroll. Each tag lights up its own words in it.
export const intro = {
  label: "A little about me",
  text: "I started as a finance analyst with having 1+ year experience. Now I research & design websites and digital products like CRM & SAAS, from user interviews to tested prototypes. I enjoy turning complex ideas into simple, practical experiences that work well for users and businesses and I'm learning to build them in React.",
  tags: [
    { icon: "search", label: "User research", words: "user interviews" },
    { icon: "layout", label: "UX/UI design", words: "research & design websites and digital products" },
    { icon: "chart", label: "Analysis", words: "finance analyst" },
    { icon: "play", label: "Prototyping", words: "prototypes" },
    { icon: "check", label: "Usability testing", words: "tested" },
    { icon: "code", label: "Design to code", words: "build them in react" },
  ],
};

export const process = {
  label: "My process",
  title: "How I take a design from UX to implement code from UI",
  hint: "Pull a card. The line holds on.",
  steps: [
    { title: "Understand the people", text: "I start with the people and the business goal. Interviews, competitor audits and journey maps turn guesses into a clear problem to solve." },
    { title: "Design and test", text: "User flows and wireframes grow into high-fidelity screens. I put prototypes in front of real users early, then improve them." },
    { title: "Build with developers", text: "I work closely with developers, and I convert my design to code, so the design reaches production intact." },
  ],
};

export const beliefs = [
  { text: "Great digital products are not just visually appealing but also intuitive, accessible, and technically well-crafted.", about: "What I believe" },
  { text: "Finance Analyst role taught me how well-structured processes make a difference. I design & develop with the same care.", about: "What my first job gave me" },
];

// `case` opens a case study on this site; `link` goes to another site.
// `front` is the main picture; `sides` slide out from behind it. kind: web, screen (a bare phone screen) or device (a phone already drawn).
export const work = {
  label: "Projects",
  title: "One live product and three case studies",
  items: [
    { key: "arm", id: "product", title: "ARM", line: "Runs a whole institute, from the first enquiry to the final result.", tags: ["B2B, SaaS, CRM", "Live on Google Play"], case: "arm",
      front: { img: "arm/owner-dashboard", kind: "web" }, sides: [{ img: "arm/m-owner", kind: "screen" }, { img: "arm/m-student", kind: "screen" }] },
    { key: "heaven", title: "Heaven", line: "An Amazon shopping app redesign where prices are clear at a glance.", tags: ["Mobile app", "Concept redesign"], case: "heaven",
      front: { img: "heaven/home", kind: "screen" }, sides: [{ img: "heaven/product", kind: "screen" }, { img: "heaven/checkout", kind: "screen" }] },
    { key: "fit", title: "Fit&Flex", line: "Gym booking in a few clear taps, without the overcrowded sessions.", tags: ["Mobile app", "Case study"], link: "https://www.behance.net/gallery/219941115/My-casestudy-Fit-Flex",
      front: { img: "fitflex/home", kind: "device" }, sides: [] },
    { key: "voyage", title: "VoyageX", line: "Travel booking that feels calm from search to checkout.", tags: ["Mobile app", "Case study"], link: "https://www.behance.net/gallery/223165117/VoyageX-Travel-Agency-Mobile-Application",
      front: { img: "voyagex/welcome", kind: "device" }, sides: [{ img: "voyagex/sign-in", kind: "device" }] },
  ],
};

export const about = {
  label: "About me",
  title: "From finance Analyst",
  titleSoft: "to UX/UI Developer",
  paragraphs: [
    "My professional journey began at Eaton, where I spent 1+ year as a Finance Analyst, managing SAP order data and collaborating with procurement and logistics teams. That experience shaped my analytical thinking, problem-solving abilities, and understanding of how well-structured processes make a difference.",
    "Now working in a startup environment, where I lead on end-to-end design of web and mobile applications, CRM systems & SAAS product of user research, journey mapping, wireframes, interface design, prototypes and usability testing. I also collaborate closely with developers to translate design concepts into functional digital products.",
    "Beyond design, I'm actively expanding my technical expertise in JavaScript, TypeScript, and React to bridge the gap between design and development. I believe great digital products are not just visually appealing but also intuitive, accessible, and technically well-crafted. I'm driven by curiosity, continuous learning, and a passion for solving real-world problems.",
    "I'm looking to grow as a UX Engineer, contributing to innovative products where design, technology, and human experiences come together.",
  ],
  journeyHint: "Open a row to read more.",
  journey: [
    { title: "UX/UI Developer", org: "Clarozul Next-Gen Infotech", when: "Apr 2026 – Present", text: "I lead the end-to-end UX process on a flagship academic software CRM product, from research to interface design, prototyping and usability testing, and keep improving it from real user feedback." },
    { title: "Finance Analyst", org: "Eaton Power Quality", when: "Sept 2024 – Oct 2025", text: "I ran the full customer report lifecycle in SAP SD, and worked with procurement and logistics to tighten inventory tracking and cut order delays." },
    { title: "UX/UI Design Bootcamp", org: "GUVI, IIT Madras incubated", when: "June 2024 – Oct 2024", text: "I learned the full design workflow, from research and wireframes to tested prototypes." },
    { title: "B.Tech, Electronics and Communication", org: "Sri Manakula Vinayagar Engineering College", when: "Sept 2020 – May 2024", text: "My engineering degree, Puducherry." },
  ],
};

// Skills and tools, drawn as an open design file. Each name in `tools` must also be in `toolbox`.
// `icon` is a file in public/assets/tools; a tool without one shows its letters.
export const toolbox = {
  "Claude": { icon: "claude" },
  "MS Word": { icon: "word" },
  "FigJam": { short: "FJ", bg: "#2b1f12", fg: "#ffc531" },
  "Figma": { icon: "figma" },
  "Mobbin": { short: "M", bg: "#0a0a0a", fg: "#ffffff" },
  "VS Code": { icon: "vscode" },
};
export const skills = {
  label: "What I use",
  title: "Skills and tools",
  text: "The five stages I take every project through, and what I use at each one.",
  hint: "Pull a note, slide across the phone, or pick a tool.",
  cursor: "Shakthi",
  // `icons` go beside the skills, in the same order (see Icon.jsx)
  stages: [
    { kind: "notes", title: "Discover", line: "Find out what people need and why.", skills: ["User research", "User interviews", "Competitive analysis", "PRD"], tools: ["Claude", "MS Word"] },
    { kind: "flow", icons: ["person", "journey", "frames", "flow"], title: "Define", line: "Turn findings into a clear problem.", skills: ["User personas", "Journey mapping", "Storyboards", "User flows"], tools: ["FigJam"] },
    { kind: "make", icons: ["wire", "layers", "drop", "type", "phone", "parts", "check"], title: "Design", line: "Shape screens that feel obvious.", skills: ["Low & high-fidelity wireframes", "Visual design", "Colour psychology", "Typography", "Mockups", "Design systems", "UI/UX principles"], tools: ["Figma", "Mobbin", "Claude"] },
    { kind: "proto", icons: ["play", "tap", "person"], title: "Prototype & test", line: "Put it in people's hands early.", skills: ["Interactive prototypes", "Interaction design", "Usability testing"], tools: ["Figma"] },
    { kind: "code", title: "Build", line: "Ship it as a real, responsive page.", skills: ["Responsive design", "JavaScript", "TypeScript", "React"], tools: ["VS Code", "Figma", "Claude"] },
  ],
};

export const certificates = {
  label: "Certificates",
  title: "What I've studied, with proof",
  items: [
    { file: "google", title: "Google AI Essentials", issuer: "Google on Coursera", date: "Sept 2026", action: "Verify on Coursera", link: "https://coursera.org/share/a087895488b22432534e67bc1181d34f" },
    { file: "meta", title: "Introduction to Front-End Development", issuer: "Meta on Coursera", date: "Feb 2026", action: "Verify on Coursera", link: "https://coursera.org/share/c8492191b9c11cc5a6d51ce21fe8c04e" },
    { file: "guvi", title: "UX/UI Design", issuer: "GUVI, IIT Madras incubated", date: "Oct 2024", action: "Open the original", link: "https://drive.google.com/file/d/1OpbwRXWhoktrfzzpYgeLwaX8aAe_MOQw/view?usp=sharing" },
    { file: "power", title: "Power Platform Fundamentals", issuer: "Microsoft", date: "May 2023", action: "Verify on Credly", link: "https://www.credly.com/badges/7e0a77ce-d8df-4341-a371-5e1c72ee9e01/public_url" },
    { file: "azure", title: "Azure Fundamentals", issuer: "Microsoft", date: "May 2023", action: "Verify on Credly", link: "https://www.credly.com/badges/c1918d8c-f2f4-4a92-8940-80a7681a1670/public_url" },
  ],
};

export const faq = {
  label: "FAQ",
  title: "Your questions, answered",
  card: "Have more questions. Let's Connect!",
  items: [
    { q: "What type of projects have you worked on?", a: "I work on websites, mobile apps, web applications, CRM systems, and SaaS products. My experience covers e-commerce, education, and other booking experiences." },
    { q: "Do you design, or do you build too?", a: "Both, with design first. I take a product from research to a tested prototype, and convert design to development. And also, I'm learning JavaScript, TypeScript and React to implement." },
    { q: "Do you handle UX as well as UI design?", a: "Yes. My process includes understanding requirements, competitor analysis, user flows, wireframes, interface design, prototyping, and design refinement." },
    { q: "How do you work with developers?", a: "I have experience working with development team to turn the screens into a working product and improve it from user feedback. My knowledge of HTML and CSS, also helps me understand implementation requirements." },
    { q: "How do you use AI in your work?", a: "I integrate with Claude, so designs reach working code faster. I also completed Google AI Essentials in 2026." },
    { q: "Why did you move from Finance Analyst to UX/UI ?", a: "At Eaton, I saw how much a well-structured process helps client to do their business goals. Design lets me build that clarity into the products themselves." },
    { q: "Are you available for freelance projects and full-time opportunities?", a: "Yes. I'm open to freelance collaborations, interesting design projects, and full-time UI/UX Developer opportunities." },
  ],
};

export const contact = {
  label: "Let's build something people love",
  title: "Let's",
  titleSoft: "Connect",
  text: "Looking for a UX/UI Developer or a product designer, or simply want to say hello? My inbox is open.",
  button: "Say hello",
};
