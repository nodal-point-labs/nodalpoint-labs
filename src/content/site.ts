// All site copy lives here. Edit words in this file, not in the components.
// Wording comes from the NodalPoint Labs prototype (owner-approved story), set in the v6 design.

export type Step = [label: string, text: string];

export type Solution = {
  id: string;
  title: string;
  body: string;
  tag: string;
  workflow: { title: string; desc: string; steps: [Step, Step, Step, Step] };
};

export type Node = { id: string; name: string; desc: string; x: number; y: number };

export const site = {
  name: "NodalPoint",
  suffix: "Labs",
  full: "NodalPoint Labs",
  title: "NodalPoint Labs — Where Intelligent Automation is Engineered",
  description:
    "NodalPoint Labs engineers intelligent automation, AI agents, and connected systems for real-world operations.",

  nav: [
    { href: "#solutions", label: "Solutions" },
    { href: "#approach", label: "Our approach" },
    { href: "#principles", label: "Principles" },
  ],

  // The story, chapter by chapter (side index on desktop, menu on mobile).
  index: [
    { id: "solutions", label: "What we engineer" },
    { id: "systems", label: "Architecture" },
    { id: "approach", label: "How we work" },
    { id: "principles", label: "Principles" },
    { id: "contact", label: "Start a project" },
  ],

  cta: "Start a project",

  hero: {
    eyebrow: "Where Intelligent Automation is Engineered",
    lines: [
      { text: "From complex" },
      { text: "work to" },
      { text: "intelligent", dim: true },
      { text: "systems", dim: true, dot: true },
    ],
    sub: "We design and engineer AI agents, workflow automation, and connected systems that help organizations work with greater clarity, speed, and control.",
    primary: { href: "#solutions", label: "Explore our solutions" },
    secondary: { href: "#systems", label: "See how it works" },
    footnote: "African-founded. Built for real-world complexity.",
  },

  moment: {
    hud: "Illustration · one organization, one night",
    clockLabel: "Local time",
    lines: [
      { at: 0.08, text: "Messages. Documents. Requests." },
      { at: 0.34, text: "One point", big: true },
      { at: 0.6, text: "Where every request finds its next step." },
    ],
  },

  solutions: {
    eyebrow: "01 / What we engineer",
    title: "Automation designed around the work that matters.",
    sub: "Different challenges require different systems. We bring AI, software engineering, and process design together around real operational needs.",
    note: "Illustrative workflow, not live data",
    items: [
      { id: "cx", title: "Customer experience automation", tag: "Engagement and service",
        body: "Responsive customer conversations, orders, bookings, reminders, and intelligent handoffs — including WhatsApp workflows.",
        workflow: { title: "Customer conversations", desc: "See how a customer request becomes a structured next action.", steps: [
          ["Input", "A customer sends a WhatsApp enquiry."],
          ["Understand", "An agent identifies the request and checks approved information."],
          ["Act", "The system replies or starts a booking workflow."],
          ["Human oversight", "Exceptions reach a person with the conversation context."]] } },
      { id: "ops", title: "Workflow and process automation", tag: "Operations and efficiency",
        body: "Connect scattered tools and repetitive tasks into reliable flows — with approvals and exception handling where needed.",
        workflow: { title: "Internal operations", desc: "See how an incoming document moves through a workflow.", steps: [
          ["Input", "A supplier invoice is received."],
          ["Understand", "Key fields are extracted and checked against rules."],
          ["Act", "Verified details are prepared for the finance system."],
          ["Human oversight", "Unclear or mismatched items are flagged for review."]] } },
      { id: "ai", title: "AI agents and knowledge systems", tag: "Knowledge and intelligence",
        body: "Build task-focused assistants and retrieval systems that work with approved information and support sound decisions.",
        workflow: { title: "Organizational knowledge", desc: "See how an employee finds an answer without searching scattered folders.", steps: [
          ["Input", "A team member asks a policy question."],
          ["Understand", "Approved documents are retrieved for relevant context."],
          ["Act", "A grounded response points back to the source."],
          ["Human oversight", "Sensitive or unresolved cases follow an escalation path."]] } },
    ] satisfies Solution[],
  },

  featured: {
    eyebrow: "Featured use case / WhatsApp",
    title: "Every conversation deserves a clear next step.",
    body: "Customer messaging is one place where thoughtful automation can have an immediate operational impact: identify intent, handle routine questions, coordinate orders and bookings, and escalate difficult situations to your team.",
    day: { open: [9, 18] as [number, number], keyOpen: "Your team is in", keyOff: "Messages still arriving" },
    compare: {
      head: "One request / two paths",
      run: "Run example", running: "Running…", replay: "Replay example",
      manual: { title: "Before / manual", steps: ["Read the message", "Check availability", "Reply manually"], line: "Messages arrive. Teams chase. Work stalls." },
      engineered: { title: "After / engineered", steps: ["Identify the request", "Check trusted data", "Respond or hand off"], line: "Requests move. Systems respond. People decide." },
      idle: "Select “Run example” to follow the same enquiry through both approaches.",
      narration: [
        "A customer asks about availability. Both approaches start with the same request.",
        "Manual: someone opens the inbox. Engineered: the system recognizes the enquiry.",
        "Manual: a person checks availability. Engineered: approved data is consulted.",
        "Manual: a person sends the reply. Engineered: a response or human handoff is prepared.",
      ],
    },
  },

  systems: {
    eyebrow: "02 / Architecture made visible",
    lead: "One request.",
    rest: "A coordinated system.",
    body: "Good automation isn't a single magic box. It's a series of deliberate connections between information, logic, action, and human judgment.",
    tip: "Select any point in the diagram to explore its role.",
    head: ["System model / illustrative", "Input → intelligence → action"],
    initial: "orchestrate",
    nodes: [
      { id: "intake", name: "Intake", x: 10, y: 50, desc: "A customer message, document, form, or event enters through a defined channel." },
      { id: "orchestrate", name: "Orchestration", x: 31, y: 50, desc: "The workflow routes a request to the correct process, with clear rules for what happens next." },
      { id: "context", name: "Trusted context", x: 50, y: 18, desc: "Relevant approved data and instructions are retrieved before any decision is made." },
      { id: "action", name: "Action", x: 69, y: 50, desc: "The system carries out a permitted task — such as creating a booking or preparing a response." },
      { id: "review", name: "Human oversight", x: 50, y: 82, desc: "Uncertain, sensitive, or exceptional cases follow a clear route to a responsible person." },
      { id: "measure", name: "Observability", x: 90, y: 50, desc: "Outcomes and exceptions are logged so people can understand and improve the process." },
    ] satisfies Node[],
    links: [["intake", "orchestrate"], ["orchestrate", "context"], ["context", "action"], ["orchestrate", "review"], ["review", "action"], ["action", "measure"]] as [string, string][],
  },

  approach: {
    eyebrow: "03 / How we work",
    title: "Thoughtful systems don't happen by accident.",
    sub: "We don't start with the model. We start with the problem, the process, and the people relying on the result.",
    steps: [
      { k: "Discover", title: "Understand the work", body: "Map the current process, the bottlenecks, and what success should actually look like." },
      { k: "Design", title: "Architect the system", body: "Choose the right blend of automation, AI, integration, and human review." },
      { k: "Engineer", title: "Build and validate", body: "Implement, test against realistic scenarios, and make the behavior understandable." },
      { k: "Improve", title: "Measure and refine", body: "Observe what the system does, address failure cases, and improve it as needs evolve." },
    ],
    values: [
      { title: "Purpose before novelty", body: "We recommend AI when it creates value — not when simpler engineering would solve the problem better." },
      { title: "Human judgment matters", body: "Important decisions and unusual situations should have clear paths to responsible people." },
      { title: "Built for real conditions", body: "Technical elegance means little without reliability, context, adoption, and maintainability." },
    ],
  },

  principles: {
    eyebrow: "04 / Our principles",
    title: "Intelligence is only useful when it's dependable.",
    body: "We want organizations to understand and trust the systems they use — not just be impressed by them. That's why our approach values clear engineering, accountable automation, and practical outcomes.",
    footnote: "NodalPoint Labs · African-founded, globally minded",
    items: [
      { title: "Security by design", body: "Access, data boundaries, and operational safeguards are considered early rather than added as an afterthought." },
      { title: "Clarity over complexity", body: "Systems should be easier to use and explain after we work on them — not harder." },
      { title: "Responsibility where it counts", body: "Automation should have observable behavior, clear ownership, and sensible escalation paths." },
    ],
  },

  contact: {
    eyebrow: "05 / Let's build something useful",
    title: "What shouldn't your team have to do manually?",
    lede: "Tell us where work gets stuck. We'll help you frame the problem and explore what an intelligent system could do differently.",
    fields: [
      { id: "name", label: "Name", placeholder: "Your name", required: true },
      { id: "organization", label: "Organization", placeholder: "Company or team" },
      { id: "email", label: "Email", placeholder: "you@company.com", type: "email", required: true },
    ],
    message: { id: "challenge", label: "The work", placeholder: "e.g., routine customer messages, approvals, document processing…" },
    submit: "Send project brief",
    sent: "Thanks. We’ll be in touch.",
  },

  footer: { tagline: "Where Intelligent Automation is Engineered", top: "Back to top ↑" },
};
