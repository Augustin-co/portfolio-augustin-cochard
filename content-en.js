/* ==========================================================================
   EN content for portfolio v4 — Augustin Cochard
   Shared structure with content-fr.js (same keys, same ids).
   v4 rule: one experience = one card. "learned" is OPTIONAL:
   if omitted, the modal does not display that section.
   ========================================================================== */
window.CONTENT = window.CONTENT || {};
window.CONTENT.en = {
  meta: {
    title: "Augustin Cochard — Tech, management & AI",
    description: "NEOMA (TEMA) student on an immersion semester at Efrei Paris. Tech project management, enterprise AI, founder of the NEOMIA AI club."
  },

  ui: {
    nav: { parcours: "Journey", neomia: "NEOMIA", projets: "Projects", methode: "Method", moi: "About me" },
    exit: "Back to start",
    prev: "Previous step",
    next: "Next step",
    hint: "Scroll, or use the arrow keys →",
    open: "View details",
    close: "Close",
    allProjects: "View all projects",
    allProjectsTitle: "All projects",
    copy: "Copy email",
    copied: "Copied ✓",
    toast: "Email address copied to clipboard",
    modal: { context: "Context", role: "My role", did: "What I did", learned: "What I learned", timeline: "Timeline" },
    replay: "↺ Replay the journey",
    lang: "Language",
    km: "km",
    total: "total"
  },

  hero: {
    kicker: "Augustin Cochard · Tech, management & AI",
    lines: [
      { ink: "Project management", muted: "to frame." },
      { ink: "Tech", muted: "to build." },
      { ink: "People", muted: "to bring on board." }
    ],
    ai: "+ AI, to speed it all up.",
    note: "understand, build, rally.",
    city: "Paris"
  },

  sections: {

    /* ---------------- MY JOURNEY: 5 cards on a single row ---------------- */
    parcours: {
      title: "My journey.",
      start: "Where it started.",
      items: [
        {
          id: "neoma",
          date: "2025 – 2030",
          title: "NEOMA",
          subtitle: "TEMA Program · Tech & Management",
          image: "images/neoma.png",
          note: "Management, tech, and creativity over five years.",
          detail: {
            heading: "NEOMA · TEMA Program",
            date: "2025 – 2030 · Reims, Rouen, Paris",
            image: "images/neoma.png",
            context: "TEMA is NEOMA’s Tech & Management program: five years to build a triple skill set in management, digital, and creativity through hands-on projects. Master’s-level degree, with a six-month immersion semester at another school followed by a six-month international internship.",
            role: "2nd-year student and initiative builder: focused on connecting the program to real-world business challenges.",
            did: [
              "Founded NEOMIA, the school’s AI club, in my first year.",
              "Proposed a framework to the program’s leadership to practice AI with real companies, using NEOMIA as a testing ground."
            ],
            tags: ["Management", "Digital", "Innovation"]
          }
        },
        {
          id: "cnoec",
          date: "April – June 2026",
          title: "CNOEC · IT Dept.",
          subtitle: "Digital Transformation & AI Intern",
          image: "images/cnoec.jpg",
          note: "Ten interviews first. Only then, proposals.",
          detail: {
            heading: "CNOEC · Digital Transformation & AI",
            date: "April – June 2026 · 10 weeks · Paris",
            image: "images/cnoec.jpg",
            context: "CNOEC (France’s National Council of Chartered Accountants) represents the accounting profession nationwide. Its IT department runs over 60 applications for headquarters and sixteen regional councils, under strict security and GDPR constraints.",
            role: "Intern reporting directly to the CIO, serving as digital transformation and AI point person: testing, documentation, code analysis, and Web Services rationalization.",
            did: [
              "Conducted around ten interviews across architecture, QA, infrastructure, and security, all documented in Confluence.",
              "Mapped 368 endpoints and 35 services from 445 pages of documentation, then modeled the IT landscape in ArchiMate.",
              "Prototyped AI agents with Claude Code to generate test plans: completed in 26 minutes, demonstrated live to the IT department.",
              "Built Project Compass, a project-tracking prototype to replace a weekly PowerPoint report."
            ],
            learned: "I initially mistook some endpoints for duplicates, and an AI analysis reinforced that error. The teams showed me why they existed. Since then: AI speeds things up, humans stay at the center. And adoption is won through live demos: the IT architect is still using AI since I left.",
            tags: ["ArchiMate", "Claude Code", "Web Services", "Scoping"]
          }
        },
        {
          id: "smolenice",
          date: "July 2026",
          title: "Summer Camp",
          subtitle: "Counselor · Smolenice, Slovakia",
          image: "",
          flag: "SK",
          note: "Eight kids, 15-hour days, all in English.",
          detail: {
            heading: "English Summer Camp · Counselor",
            date: "July 2026 · Smolenice, Slovakia",
            context: "A non-profit summer camp at the foot of the Carpathians: over 70 children, an international team, and English as the working language.",
            role: "In charge of a cabin of eight campers aged 7 to 17, from wake-up to bedtime.",
            did: [
              "Designed and led two activities a day for groups of 10 to 20 children.",
              "Assisted teachers during English classes and supervised excursions.",
              "“He managed to build an excellent rapport with them in a relatively short time.” — the camp director"
            ],
            tags: ["English", "Leadership", "International"]
          }
        },
        {
          id: "efrei",
          date: "Aug 2026 – Jan 2027",
          title: "Efrei Paris",
          subtitle: "Immersion Semester · Digital Marketing",
          image: "images/efrei.png",
          note: "Six months among engineers: learning their language.",
          detail: {
            heading: "Efrei Paris · Immersion Semester",
            date: "August 2026 – January 2027 · Digital Marketing & Communications",
            image: "images/efrei.png",
            context: "Six months at a digital engineering school: digital strategy, content, data, and agentic AI, immersed alongside technical profiles.",
            role: "Immersion student, often acting as the bridge between technical substance and how to present it.",
            did: [
              "AllergyLab: an AI agent built on open health data in five days as a team of four.",
              "LA BOUCLE: a media podcast created by a team of five, from brand guidelines to the episode 1 script.",
              "Delivered a mock consulting RFP response and an English presentation where I led the Q&A."
            ],
            learned: "Speaking engineers’ language without pretending to be one of them. My value is making the connection.",
            tags: ["Agentic AI", "Data", "Digital Strategy"]
          }
        },
        {
          id: "next",
          date: "April 2027",
          title: "Next step",
          subtitle: "6-month international internship",
          next: true,
          note: "What if it’s with your team?",
          detail: {
            heading: "Next step · International Internship",
            date: "Starting April 2027 · 6 months",
            context: "My 3rd year in the TEMA program starts with a six-month international internship.",
            role: "Looking for a role in tech project or product management, or digital transformation and AI, within a large international group, working in English. Ideally in Asia, though I’m open to other locations.",
            did: [
              "What I bring: understanding an organization quickly, scoping clearly, prototyping with AI, and bringing teams on board.",
              "What I’m looking for: real ownership, and people I can learn from."
            ],
            tags: ["Project Management", "Product", "AI"]
          }
        }
      ]
    },

    /* ---------------- NEOMIA: ONE single card, key figures, the rocket ---------------- */
    neomia: {
      title: "NEOMIA.",
      launch: "Liftoff.",
      image: "images/neomia-ia.png",
      stats: [
        { value: "175+", label: "interested students" },
        { value: "~40", label: "active members" },
        { value: "3", label: "collaborations underway" },
        { value: "195", label: "Talk Times attendees" }
      ],
      item: {
        id: "neomia",
        date: "2025 – present",
        title: "NEOMIA",
        subtitle: "Founder & President · NEOMA’s AI club",
        image: "images/neomia-ia.png",
        note: "A failed first year. Then rebuilding everything.",
        detail: {
          heading: "NEOMIA · NEOMA’s AI Club",
          date: "2025 – present · Founder & President · Reims, Rouen, Paris",
          image: "images/neomia-ia.png",
          context: "I founded NEOMIA to move from the AI everyone talks about to AI put into practice: an AI assessment—and a prototype when relevant—offered to SMEs and delivered by student teams.",
          role: "Founder and President: vision, outreach, and scoping with executives. Division leads drive execution.",
          timeline: [
            "2025 · Launch, a conference that missed the mark, few active members",
            "Summer 2026 · Complete overhaul: autonomous divisions, charter, corporate offering",
            "September 2026 · 178 sign-ups for the kickoff, ~40 active members",
            "Fall 2026 · 3 collaborations underway, 195 attendees at Talk Times",
            "Today · Incorporating as a non-profit association to last"
          ],
          did: [
            "After a disappointing first year, redesigned the club over the summer: funnel-based recruitment, divisions led by autonomous leads, and one simple rule—deliverables and deadlines over hours logged.",
            "Recruited leads through practical case simulations, and created Gastronova, a fictional company with ~150 client emails, so teams could train before taking on real projects.",
            "Initiated three collaborations, including scoping Microsoft Copilot adoption on two pilot construction sites for a major construction group.",
            "Co-organized Talk Times with Jobplay featuring AWS, Salesforce, TikTok, and Revolut Business.",
            "Launched the incorporation of a formal non-profit association (bylaws, governance, presidential handover), since a student club cannot sign NDAs."
          ],
          learned: "Building when nothing exists. When the playing field isn’t there, I don’t wait for it: I create it. And I build it so it keeps going without me.",
          tags: ["Founding", "Management", "Partnerships", "Governance"]
        }
      }
    },

    /* ---------------- PROJECTS: 3 featured projects + "view all" ---------------- */
    projets: {
      title: "Projects.",
      items: [
        {
          id: "compass",
          featured: true,
          kind: "compass",
          color: "#1a5be8",
          title: "Project Compass",
          caption: "Tracking an IT department’s projects, without PowerPoint.",
          detail: {
            heading: "Project Compass · CNOEC",
            date: "2026 · Prototype",
            context: "Every week, the IT department consolidated project progress into a PowerPoint report that was slow to produce and quickly outdated.",
            role: "Requirements gathering, design, and prototyping, iterating closely with users.",
            did: [
              "Identified what project managers and the CIO actually looked at every week.",
              "Prototyped a web app: portfolio overview, statuses, progress, and watch points.",
              "Evolved the tool with every round of feedback."
            ],
            tags: ["Requirements Gathering", "Prototype"]
          }
        },
        {
          id: "agents",
          featured: true,
          kind: "terminal",
          color: "#1a5be8",
          title: "Test Plan Agents",
          caption: "Test plans that never got done, generated in 26 minutes.",
          detail: {
            heading: "AI Test Plan Agents · CNOEC",
            date: "2026 · Prototype demoed to the IT Dept.",
            context: "Writing acceptance test plans took days no one had, so the task simply wasn’t getting done.",
            role: "Designing the workflow, prototyping the agents, and running live demos.",
            did: [
              "Built agents with Claude Code that read an application’s codebase and documentation.",
              "Generated full test plans in 26 minutes, live in front of the IT department.",
              "Left behind a shared prompt library for project managers."
            ],
            learned: "The value isn’t in the tool; it’s in the work it finally makes possible.",
            tags: ["Claude Code", "Testing"]
          }
        },
        {
          id: "allergylab",
          featured: true,
          kind: "chat",
          color: "#1a5be8",
          title: "AllergyLab",
          caption: "An AI agent that knows when to say “I can’t conclude”.",
          detail: {
            heading: "AllergyLab · Efrei",
            date: "November 2026 · 5 days · team of 4",
            context: "An assistant that answers questions in French using open data from 4,271 allergy patients.",
            role: "Interface and feature integration. Core development was led by a teammate.",
            did: [
              "Every number is computed by code, never made up by the model.",
              "Built a seven-case abstention policy, evaluated across 35 questions.",
              "Cut response time from 45 down to 12 seconds. Published on data.gouv.fr."
            ],
            learned: "A reliable agent knows its limits. That’s what makes AI usable in an enterprise setting.",
            tags: ["Agentic AI", "Open Data"]
          }
        },
        {
          id: "map",
          kind: "graph",
          color: "#1a5be8",
          title: "IT Landscape Mapping",
          caption: "368 endpoints, 35 services—a view the IT department didn’t have.",
          detail: {
            heading: "IT Landscape Mapping · CNOEC",
            date: "2026 · ArchiMate",
            context: "Over 60 applications, Web Services accumulated over the years, and no up-to-date overview.",
            role: "Understanding, modeling, and making the map easy to take over.",
            did: [
              "Cross-referenced around ten interviews with 445 pages of documentation.",
              "Cataloged 368 endpoints and 35 services, with a first shortlist of services to rationalize.",
              "Modeled the IT landscape across four layers, with a generation script and a handover guide."
            ],
            tags: ["ArchiMate", "Rationalization"]
          }
        },
        {
          id: "crow",
          kind: "pivots",
          color: "#1a5be8",
          title: "CROW",
          caption: "Two pivots, and a method for working with two AIs.",
          detail: {
            heading: "CROW · Personal Project",
            date: "September 2026 – ongoing",
            context: "It all started with a Chrome extension measuring AI’s footprint (energy, CO₂, water) across ChatGPT, Claude, and Gemini.",
            role: "Project lead: research, design, and prototyping.",
            did: [
              "First pivot, Corvaxis: an AI portfolio management tool for finance teams, prototyped and launched online.",
              "Second pivot, CROW: an investigation engine into how companies actually work, to pinpoint where AI creates value.",
              "A working method: Claude Code and Codex in parallel, with written rules (propose before changing, cross-review), and a strict order: research, design, then code."
            ],
            learned: "Knowing when to question your own work. I coded too fast once; since then, research comes before code.",
            tags: ["Pivot", "Claude Code + Codex"]
          }
        }
      ]
    },

    /* ---------------- METHOD: 3 phases × 3 steps ---------------- */
    methode: {
      title: "How I work.",
      loop: "and loop back.",
      phases: [
        {
          num: "01", title: "Understand", color: "#1a5be8",
          steps: [
            { label: "Observe before acting", note: "Interviews and field work" },
            { label: "Map what exists", note: "✦ accelerated by AI, verified with teams", ai: true },
            { label: "Frame the problem", note: "Defined and prioritized" }
          ]
        },
        {
          num: "02", title: "Build", color: "#1a5be8",
          steps: [
            { label: "Prototype fast", note: "✦ with Claude Code", ai: true },
            { label: "Test with users", note: "Real feedback, often" },
            { label: "Iterate or pivot", note: "Keep what works" }
          ]
        },
        {
          num: "03", title: "Bring on board", color: "#1a5be8",
          steps: [
            { label: "Prove the value", note: "A demo beats a slide deck" },
            { label: "Equip the teams", note: "✦ shared prompts", ai: true },
            { label: "Hand over", note: "So it holds up without me" }
          ]
        }
      ]
    }
  },

  /* ---------------- ENDING SECTION · ABOUT ME ---------------- */
  end: {
    label: "About me",
    headline: "A builder who goes the distance.",
    paragraphs: [
      "I’m not a developer, and I’m not trying to become one. What interests me is the moment technology meets an organization: understanding how a company really works, spotting where AI creates value, and turning it into a project that lasts.",
      "I think out loud, I convince by presenting, and I’d rather launch something imperfect than comment on what others are doing."
    ],
    values: [
      { title: "Builder", text: "A club founded from scratch, prototypes demoed to an IT department, projects that pivot when needed." },
      { title: "Long-term vision", text: "A project should survive the next AI model and the next change of leadership." },
      { title: "Honesty", text: "A prototype is still a prototype. A collaboration underway is not a signed contract." },
      { title: "Discipline", text: "Running, Ironman goal. The same pace as my projects: steady, all the way to the finish." },
      { title: "Openness", text: "Six years in Tunisia, a summer working in English in Slovakia, and the drive to work in Asia." }
    ],
    outside: {
      title: "Outside of work.",
      run: {
        title: "Paris, one run per monument.",
        text: "Starting from Villejuif, I linked Paris’s monuments by running, one by one. Pick a run to replay it in 3D.",
        start: "Villejuif",
        labels: {
          distance: "Distance", pace: "Pace", time: "Time",
          total: "km on the clock", all: "Replay all runs",
          approx: "No screenshot for this one: route redrawn, distance estimated.",
          source: "Figures from Strava. Routes redrawn on real streets; the exact start is hidden.",
          loading: "Loading map…"
        },
        runs: [
          { id: "italie", to: "Place d’Italie", km: 10.03, pace: "5:15 /km", time: "52 min 37 s" },
          { id: "notredame", to: "Notre-Dame", km: 13.55, pace: "5:15 /km", time: "1 h 11 min" },
          { id: "pantheon", to: "Pantheon", km: 13.70, pace: "5:21 /km", time: "1 h 13 min",
            photo: "images/runs/pantheon.jpg", photoAlt: "Augustin in front of the Pantheon at night", photoCaption: "Made it to the Pantheon, at night." },
          { id: "louvre", to: "Louvre" },
          { id: "eiffel", to: "Eiffel Tower", km: 23.64, pace: "6:09 /km", time: "2 h 25 min" },
          { id: "sacrecoeur", to: "Sacré-Cœur" },
          { id: "arc", to: "Arc de Triomphe" }
        ]
      },
      chips: [
        "Ironman goal",
        "Tennis since 2016",
        "Horseback riding · Galop 3",
        "Scouting",
        "Theater",
        "Six years in Tunisia",
        "Aeronautical Initiation Certificate (BIA)"
      ],
      languages: "French (native) · English (professional) · Spanish (B1) · العربية (basics)"
    },
    contact: {
      title: "Let’s build something.",
      hand: "drop me a line",
      email: "augustincochard@yahoo.com",
      linkedin: "https://www.linkedin.com/in/augustin-cochard",
      available: "Available for a 6-month internship starting April 2027"
    },
    footer: "© 2026 Augustin Cochard — Made with care, and a bit of AI."
  }
};
