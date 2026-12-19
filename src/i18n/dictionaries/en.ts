/*
 * Тексти сайту англійською. Українська версія — uk.ts: та сама структура, перевіряється типом Dictionary.
 * Заголовки з золотим словом записані частинами: `start` — звичайний текст, `accent` — золотий (text-accent-ink),
 * `end` — те, що після нього (якщо є).
 * Кейси сюди не входять: їхні тексти (обидві мови) — у Keystatic.
 */

export interface Accented {
  start: string;
  accent: string;
  end?: string;
}

const en = {
  meta: {
    siteTitle: "Svitlana — UI designer",
    siteDescription:
      "Svitlana, UI/UX designer: interfaces for websites and web products, including admin panels and dashboards.",
    siteName: "Svitlana Design",
    /** Додається до назви сторінки: «About me — Svitlana, UI designer». */
    titleSuffix: " — Svitlana, UI designer",
    about: {
      title: "About me",
      description:
        "Svitlana, UI/UX designer at the start of her career: studied at GoIT, learning and personal projects, and how she uses AI.",
    },
    contact: {
      title: "Contacts",
      description: "Tell Svitlana about your project or just say hi. Replies within one business day.",
    },
    works: {
      title: "Works",
      description: "Case studies by Svitlana, UI/UX designer: interfaces for websites and web products.",
    },
    ogImage: {
      alt: "Svitlana, UI/UX designer: interfaces for websites and web products",
      heading: "Design that makes sense.",
      text: "UI/UX designer: websites and web products, admin panels and dashboards.",
    },
  },

  common: {
    newTab: "(opens in a new tab)",
    portraitAlt: "Svitlana, UI/UX designer",
  },

  header: {
    logo: "Svitlana Design",
    navLabel: "Main",
    menu: "Menu",
    close: "Close",
    languageLabel: "Language",
  },

  nav: {
    home: "Home",
    about: "About me",
    services: "Services",
    works: "Works",
    contacts: "Contacts",
  },

  footer: {
    navLabel: "Footer",
    tagline: "Design that makes sense",
    clients: "Clients in Ukraine and worldwide",
    contactsTitle: "Contacts",
    backToTop: "Back to top",
  },

  home: {
    hero: {
      greeting: "Hello, I'm Svitlana",
      role: "UI/UX Designer",
      title: ["Design", "that", "makes sense."],
      text: "I design interfaces for websites and web products, including admin panels and dashboards. AI helps me explore options faster; the decisions and the final design are mine.",
      viewWork: "View my work",
      workTogether: "Let's work together",
      badge: ["Design", "Creativity", "Strategy"],
    },
    servicesLabel: "What I do",
    services: [
      { title: "UX/UI design", text: "Websites & web products" },
      { title: "Dashboards", text: "Admin panels & data views" },
      { title: "AI-assisted design", text: "Faster ideas, my decisions" },
      { title: "Design systems", text: "Consistent & scalable UI" },
    ],
    audience:
      "For owners and teams of websites and web products who need a clear interface, including B2B SaaS products with admin pages.",
    about: {
      script: "Nice to meet you",
      label: "About me",
      title: { start: "From learning to ", accent: "real projects" } as Accented,
      text: "A UI/UX designer at the start of my career. I studied UI/UX design at GoIT, and my work so far is learning and personal projects — no client work yet.",
      didLabel: "What I did myself",
      did: [
        "Clinic360 admin page, end to end: tables, dashboard, charts",
        "Visual direction: colors and typography",
        "Page structure and block ideas",
      ],
      more: "More about me",
    },
    facts: [
      { value: "3", label: "learning and personal projects" },
      { value: "2", label: "projects at a time, max" },
    ],
    process: {
      script: "How I work",
      label: "Services and process",
      title: { start: "From first message to ready ", accent: "layouts" } as Accented,
      text: "Clear steps, no surprises: you always know what happens next.",
      steps: [
        { title: "Message", text: "You tell me about the task. I reply within a day." },
        { title: "Brief", text: "Goals, users, scope. I estimate the hours and timeline." },
        { title: "Design", text: "Structure, visuals, layouts. Review rounds with you." },
        { title: "Handoff", text: "Figma files with components and states, ready for developers." },
      ],
      aiNote: "AI: faster variants",
      terms: [
        { title: "Hourly", text: "Rate after we discuss the task" },
        { title: "Up to 2 projects", text: "So yours gets real focus" },
        { title: "Timelines", text: "Screen [TBD] · project [TBD] · reply within a day" },
      ],
      cta: "Discuss your project",
    },
    works: {
      script: "Selected work",
      label: "Works",
      title: { start: "Recent ", accent: "projects" } as Accented,
      text: "Learning and personal projects: what the task was and what I did myself.",
      viewAll: "View all works",
    },
    contacts: {
      script: "Let's talk",
      label: "Contacts",
      title: { start: "Tell me about your ", accent: "project" } as Accented,
      text: "Write a few lines about your task, and I'll reply with questions and a time estimate. I'm also open to related requests.",
    },
  },

  about: {
    intro: {
      script: "Nice to meet you",
      label: "About me",
      title: { start: "I'm ", accent: "Svitlana" } as Accented,
      lead: "A UI/UX designer at the start of my career. I design interfaces for websites and web products, including admin panels and dashboards.",
      text: "I studied UI/UX design at GoIT. My work so far is learning and personal projects: I don't have commercial experience yet, and I'd rather say that upfront. Below is what I worked on and what exactly I did myself.",
    },
    projects: {
      label: "Experience",
      title: { start: "What I've ", accent: "worked on" } as Accented,
      text: "Three learning and personal projects. Detailed case studies are on the Works page.",
      didLabel: "What I did",
      items: [
        {
          label: "Learning team project",
          title: "Clinic360",
          text: "A medical website with three personas. The team designed the site; I designed the admin page end to end.",
          mine: [
            "Tables, a dashboard and charts",
            "Schedule, appointments and workload at a glance",
            "Patient card with visits, payments and next appointments",
          ],
        },
        {
          label: "Learning redesign, not commissioned",
          title: "Children's centre website",
          text: "A redesign of a small business website that lacked photos and a consistent visual system.",
          mine: ["A consistent colour system", "More expressive typography", "A clearer page structure"],
        },
        {
          label: "Personal project",
          title: "My own website",
          text: "A site I designed and built together with a developer to find my own clients.",
          mine: ["Design and visual direction", "Colours and typography", "Page structure and block ideas"],
        },
      ],
    },
    tools: {
      label: "Tools",
      title: { start: "What I ", accent: "work with" } as Accented,
      items: [
        { name: "Figma", text: "Layouts, prototypes and components" },
        { name: "Adobe Illustrator", text: "Icons and vector graphics" },
        { name: "Google Analytics", text: "Website visitor data" },
        { name: "Claude Code", text: "Building websites without writing code" },
      ],
    },
    ai: {
      label: "AI in my process",
      title: { start: "AI suggests, ", accent: "I decide" } as Accented,
      text: "AI is more than a source of ideas for me: with it I can build a working website without writing code. The decisions and the final design are mine.",
      helpsTitle: "AI helps me with",
      helps: ["Ideas for page blocks", "Page layout variants", "Colour palette options", "Building a website without writing code"],
      decideTitle: "I decide on",
      decide: ["Structure and user flow", "The final visual design", "Every detail that goes to developers"],
    },
    cta: {
      title: { start: "Have a project ", accent: "in mind?" } as Accented,
      text: "I work hourly and take up to two projects at a time, so yours gets real focus. I reply within a day.",
      discuss: "Discuss your project",
      howIWork: "How I work",
    },
  },

  contact: {
    intro: {
      script: "Let's talk",
      title: "Contacts",
      text: "Tell me about your project or just say hi. I reply within one business day.",
    },
    channels: {
      title: "Ways to reach me",
      email: "Email",
      resume: "Resume (PDF)",
      copyLabel: "Or copy my email:",
      copy: "Copy",
      copied: "Copied",
      copiedStatus: "Email address copied to the clipboard.",
      failedStatus: "Couldn't copy. Select the email address instead.",
      failed: "Couldn't copy. Select the address instead.",
    },
    form: {
      title: { start: "Or write ", accent: "here" } as Accented,
    },
  },

  form: {
    name: "Name",
    email: "Email",
    message: "About your task",
    honeypot: "Leave this field empty",
    summaryTitle: "There is a problem with your request",
    /** {max} заміниться на найбільшу довжину повідомлення. */
    hintMessage: "Up to {max} characters",
    nameEmpty: "Enter your name",
    emailEmpty: "Enter your email address",
    emailFormat: "Enter an email address in the format name@example.com",
    messageEmpty: "Tell me about your task",
    messageTooLong: "Your message must be {max} characters or fewer",
    submit: "Send request",
    submitting: "Sending…",
    success: "Thank you, your request has been sent. I'll reply within a day.",
    /** Перед адресою пошти, яка йде посиланням. */
    sendFailed: "Your request wasn't sent. Please try again or email me at",
  },

  works: {
    script: "Selected projects",
    label: "Case studies",
    title: { start: "Works with", accent: "a story" } as Accented,
    text: "Learning and personal projects: the task, my part in it, the process and the decisions behind the design.",
    tocLabel: "Projects on this page",
    tocTitle: "In this section",
    listLabel: "Case studies",
    draft: "Draft",
    role: "Role",
    year: "Year",
    view: "View case study",
    emptyTitle: "Case studies are on their way",
    emptyText: "I'm writing them up right now. Meanwhile, I'm happy to tell you about my projects.",
    emptyCta: "Get in touch",
    ctaScript: "Let's talk",
    ctaTitle: { start: "Have a project ", accent: "in mind?" } as Accented,
    ctaText: "Tell me about it, and I'll reply with the next steps.",
    cta: "Get in touch",
  },

  case: {
    allWorks: "All works",
    label: "Case study",
    role: "Role",
    year: "Year",
    tags: "Tags",
    ctaTitle: { start: "Have a project ", accent: "in mind?" } as Accented,
    cta: "Discuss your project",
    more: "More works",
  },
};

export type Dictionary = typeof en;
export default en;
