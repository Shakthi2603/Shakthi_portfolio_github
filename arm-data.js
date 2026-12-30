// ARM by Clarozul: live product case study, drawn by the "brief" layout
// (react/src/components/CaseBrief.jsx and html/js/case-brief.js).
// Sources: Shakthi's product notes, the "CLAROZUL CRM" Figma file and the
// Google Play listing (com.clarozul.app, read in December 2026).
// This file is shared: the HTML version keeps a copy at html/js/arm-data.js.
// `img` names are files in assets/arm/.

const PLAY = "https://play.google.com/store/apps/details?id=com.clarozul.app";

const arm = {
  slug: "arm",
  layout: "brief",
  home: "product", // section on the home page this case study belongs to

  // The "Industry project" section on the home page
  live: {
    type: "Industry project",
    title: "ARM, live on Google Play",
    lede: "At Clarozul, a startup, I design ARM: B2B SaaS that runs a whole institute, from the first enquiry to the final result. Owners work on the web. Teachers and students get their own portals and phone screens.",
    category: "B2B SaaS for education",
    name: "ARM Academic Platform",
    store: "Open on Google Play",
    poster: {
      title: ["Enquiry", "to exam,", "in one place"], // one line each; the last one is amber
      text: "Web for the desk. Apps for everywhere else.",
      left: [
        { icon: "funnel", label: "Admissions", text: "Enquiry to enrolment" },
        { icon: "rupee", label: "Fees", text: "Collections and dues", warm: true },
        { icon: "chat", label: "WhatsApp", text: "Updates to parents" },
      ],
      right: [
        { icon: "cap", label: "Built-in LMS", text: "Tests and classes" },
        { icon: "sync", label: "Real-time sync", text: "Admin and staff" },
        { icon: "branches", label: "Many branches", text: "One head office", warm: true },
      ],
      owner: { img: "owner-dashboard", alt: "Owner dashboard on the web with active students, today's collection, the enrolment pipeline and the revenue trend" },
      teacher: { img: "app-home", alt: "Teacher home in the released app with four quick actions" },
      student: { img: "m-student", alt: "Student home on the phone with the current programme and four shortcuts" },
    },
  },

  // ---- Top of the page ----
  tags: ["EdTech", "Web and mobile", "Live product"],
  title: "ARM - Academic Relationship Management",
  titleAccent: "One academic platform for the whole institute",
  lede: "A full academic platform that takes an institute & school from the first enquiry to the final result. I design it at Clarozul for the people who run it, teach in it and study in it.",
  meta: [
    { label: "Role", value: "UX/UI Developer: research, user flows, UI design, prototyping, usability testing" },
    { label: "Category", value: "Education CRM and learning management" },
    { label: "Tools", value: "Figma" },
  ],
  links: [{ label: "Android", href: PLAY, title: "Open ARM on Google Play" }],

  banner: {
    title: ["Enquiry to exam,", "in one place"],
    text: "Web for the admin desk. Apps for everywhere else.",
    phones: [
      { img: "m-student", alt: "Student home in ARM" },
      { img: "app-home", alt: "Teacher home in ARM" },
      { img: "m-mark", alt: "Marking attendance in ARM" },
    ],
  },

  // ---- Numbered story ----
  story: [
    {
      title: "The challenge",
      text: "An institute runs on enquiries, classes, fees, messages and results. When each one lives in a different tool, staff type the same thing twice, parents miss circulars and the owner can't see the whole picture. More branches make every gap wider.",
    },
    {
      title: "What I owned",
      text: "I lead the UX, from understanding how the business works to interface design, prototypes, usability testing and the improvements that follow. That covers the web portals for owners, teachers and students, and the phone screens that go with them.",
    },
    {
      title: "What shaped the design",
      text: "Everyone in an institute depends on the same records, but nobody needs the same screen.",
      points: [
        "Owners want the state of every branch before they open a single report",
        "Teachers have minutes between classes, so common tasks have to be one tap away",
        "Students and parents want to know what is next and what is due",
        "Admin and staff can't work from two versions of the same record",
      ],
    },
    {
      title: "The solution",
      text: "One system with a short, complete product for each role. The menu keeps the same groups everywhere, each home screen opens on today, and a change made by one person reaches the others straight away.",
    },
  ],

  // ---- The solution, piece by piece ----
  ops: {
    title: "One platform, every operation",
    text: "Learning is built in, and so is everything around it. Pick an area to see what it covers.",
    // `art` is the inside of a 400 x 160 drawing; its colours are in case-brief.css
    items: [
      { label: "Admissions", icon: "M4 5h16l-6 8v6l-4-2v-4z", text: "Every lead is tracked from the first enquiry to enrollment.", points: ["Lead integrations", "Automated follow-ups", "Admission pipeline"],
        art: '<path class="n" d="M24 22 L352 66 M24 138 L352 94"/><circle class="s" cx="44" cy="44" r="6"/><circle class="s" cx="44" cy="68" r="6"/><circle class="s" cx="44" cy="92" r="6"/><circle class="s" cx="44" cy="116" r="6"/><circle class="s" cx="76" cy="54" r="6"/><circle class="s" cx="76" cy="80" r="6"/><circle class="s" cx="76" cy="106" r="6"/><circle class="s" cx="108" cy="58" r="6"/><circle class="s" cx="108" cy="80" r="6"/><circle class="s" cx="108" cy="102" r="6"/><circle class="s" cx="168" cy="56" r="6"/><circle class="s" cx="168" cy="80" r="6"/><circle class="s" cx="168" cy="104" r="6"/><circle class="s" cx="200" cy="66" r="6"/><circle class="s" cx="200" cy="94" r="6"/><circle class="s" cx="256" cy="70" r="6"/><circle class="s" cx="256" cy="90" r="6"/><circle class="f" cx="348" cy="80" r="26"/><path class="w" d="m337 80 8 8 14-16"/>' },
      { label: "Learning", icon: "M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zm0 0v14", text: "The LMS holds courses and tests, and shows how each student is doing.", points: ["Online tests", "Live and recorded classes", "Doubt clearing", "Progress tracking"],
        art: '<rect class="s" x="32" y="26" width="196" height="20" rx="10"/><rect class="f" x="32" y="56" width="196" height="20" rx="10"/><rect class="s" x="32" y="86" width="196" height="20" rx="10"/><rect class="s" x="32" y="116" width="196" height="20" rx="10"/><circle class="n" cx="316" cy="80" r="44" style="stroke-width:12"/><path class="a" style="stroke-width:12" d="M316 36a44 44 0 1 1-43 35"/>' },
      { label: "Campus", icon: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4", text: "The daily work, kept short enough to do at the start of a class.", points: ["Attendance", "Timetables", "ID cards", "Exam scheduling"],
        art: '<rect class="s" x="32" y="22" width="60" height="32" rx="8"/><rect class="s" x="170" y="22" width="60" height="32" rx="8"/><rect class="s" x="239" y="22" width="60" height="32" rx="8"/><rect class="s" x="308" y="22" width="60" height="32" rx="8"/><rect class="s" x="32" y="63" width="60" height="32" rx="8"/><rect class="s" x="101" y="63" width="60" height="32" rx="8"/><rect class="f" x="170" y="63" width="60" height="32" rx="8"/><rect class="s" x="308" y="63" width="60" height="32" rx="8"/><rect class="s" x="101" y="104" width="60" height="32" rx="8"/><rect class="s" x="170" y="104" width="60" height="32" rx="8"/><rect class="s" x="239" y="104" width="60" height="32" rx="8"/>' },
      { label: "Finance", icon: "M7 5h10M7 9h10M7 5c8 0 8 8 0 8l8 7", text: "Money in and money out, with the status of each invoice in plain words.", points: ["Fees", "Payroll", "Invoicing", "Accounting"],
        art: '<path class="n" d="M28 88h344"/><rect class="f" x="40" y="52" width="22" height="30" rx="6"/><rect class="s" x="66" y="94" width="22" height="22" rx="6"/><rect class="f" x="96" y="38" width="22" height="44" rx="6"/><rect class="s" x="122" y="94" width="22" height="30" rx="6"/><rect class="f" x="152" y="46" width="22" height="36" rx="6"/><rect class="s" x="178" y="94" width="22" height="18" rx="6"/><rect class="f" x="208" y="26" width="22" height="56" rx="6"/><rect class="s" x="234" y="94" width="22" height="38" rx="6"/><rect class="f" x="264" y="34" width="22" height="48" rx="6"/><rect class="s" x="290" y="94" width="22" height="26" rx="6"/><rect class="f" x="320" y="20" width="22" height="62" rx="6"/><rect class="s" x="346" y="94" width="22" height="32" rx="6"/>' },
      { label: "WhatsApp", icon: "M4 20l1.5-4A8 8 0 1 1 9 19z", text: "A WhatsApp Business suite, because parents are already there.", points: ["Broadcasts", "Campaigns", "Automations", "Analytics"],
        art: '<path class="n" d="M152 80h60m0 0c40 0 30-48 72-48m-72 48h72m-72 0c40 0 30 48 72 48"/><path class="f" d="M50 46h84a18 18 0 0 1 18 18v32a18 18 0 0 1-18 18H70l-24 18v-18a18 18 0 0 1-14-18V64a18 18 0 0 1 18-18z"/><path class="w" d="M56 70h70M56 90h42"/><rect class="s" x="284" y="16" width="84" height="32" rx="12"/><rect class="s" x="284" y="64" width="84" height="32" rx="12"/><rect class="s" x="284" y="112" width="84" height="32" rx="12"/>' },
      { label: "Insights", icon: "M4 20h16M7 16v-5M12 16V6M17 16v-8", text: "Dashboards for the owner, and alerts when a student may be about to drop out.", points: ["BI dashboards", "At-risk student alerts", "Collections and dues"],
        art: '<path class="n" d="M32 136h336M32 98h336M32 60h336M32 22h336"/><path class="a" d="M36 58c40-20 62 10 100-8s62-18 98 14 56 50 98 50"/><circle class="s" cx="334" cy="114" r="20"/><circle class="f" cx="334" cy="114" r="9"/>' },
    ],
  },

  sync: {
    title: "Change it once, everyone has it",
    text: "Admin and staff work on the same live record. When one side updates it, the other sees it at once. Try it from either side: pick an empty slot to move the class.",
    claim: "To the team's knowledge, no other education CRM in India offers this level of real-time sync today.",
    note: "A small demo of the idea, not a product screen.",
    admin: "Admin, on the web",
    staff: "Staff, on the phone",
    subject: "Maths",
    batch: "Evening Batch",
    record: "One live record",
    rooms: ["Room 204", "Lab 1"],
    times: ["5:00 pm", "6:30 pm"],
  },

  branches: {
    title: "Every branch apart, all of them in view",
    text: "Each branch keeps its own data, staff and students. The head office compares them side by side and settles franchise royalties from the same system.",
    ask: "Who is looking?",
    head: { label: "Head office", does: ["Compares every branch", "Settles franchise royalties"], text: "The head office reads the same three measures for every branch, side by side." },
    // bar lengths are only there to show a comparison
    items: [
      { label: "Branch A", bars: [82, 64, 90] },
      { label: "Branch B", bars: [56, 78, 72] },
      { label: "Branch C", bars: [38, 46, 84] },
    ],
    measures: ["Students", "Collections", "Attendance"],
    own: "sees only its own data, staff and students. The other branches stay closed to it.",
    closed: "Kept apart",
    note: "An illustration, not real figures.",
  },

  apps: {
    title: "Two apps, for life away from the desk",
    text: "Institutes don't stop at the office door, so the phone screens keep only what someone needs on the move.",
    groups: [
      {
        label: "For staff",
        text: "Classes, attendance and updates to parents, on the go.",
        phones: [
          { img: "app-home", alt: "Teacher home with four quick actions" },
          { img: "m-mark", alt: "Mark Attendance with a batch picker and a student list" },
          { img: "m-broadcast", alt: "Parent Broadcast with SMS, WhatsApp and email channels" },
        ],
      },
      {
        label: "For students and parents",
        text: "What is next, what is due and what was said, as it happens.",
        phones: [
          { img: "m-student", alt: "Student home with the current programme and shortcuts" },
          { img: "m-fees", alt: "My Fees with the outstanding amount and payment history" },
          { img: "app-tests", alt: "Online tests, available and completed" },
        ],
      },
    ],
  },

  cost: {
    title: "Built to stay affordable",
    text: "ARM runs on Edgestack, Clarozul's cloud infrastructure and its alternative to providers such as AWS, Azure and Oracle. The saving goes into the price, so institutes and schools can afford the full product.",
    figure: "40% to 70%",
    caption: "infrastructure cost for institutes and schools, by Clarozul's own figures",
    bars: [
      // { label: "Traditional cloud", from: 100 },
      { label: "Edgestack", from: 95, to: 100 },
    ],
  },

  outcomes: ["Live on Google Play", "One system for web and mobile", "Real-time admin and staff sync", "Ready for many branches"],
  disclaimer: "Names, marks and amounts on these screens are sample data.",

  prev: { label: "Fit&Flex gym booking app", href: "https://www.behance.net/gallery/219941115/My-casestudy-Fit-Flex" },
  next: { label: "Heaven, honest prices in the Amazon India app", slug: "heaven", thumb: "heaven/product" },
};

window.caseStudies = Object.assign(window.caseStudies || {}, { arm });
