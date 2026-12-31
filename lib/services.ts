export type ServiceTag = {
  name: string;
  description: string;
  idealFor: string;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  idealClient: string;
  image: string;
  tags: ServiceTag[];
};

export const services: Service[] = [
  {
    id: "ai-agents",
    name: "AI Agents",
    description:
      "AI agents that answer customers, qualify leads, and get real work done.",
    image: "/services/automation.webp",
    idealClient:
      "Teams buried in repeat requests, follow-ups, and lookups that a well-built agent could own.",
    tags: [
      {
        name: "Customer Agents",
        description:
          "We build agents that answer, qualify, and book for your customers on chat, email, or messaging, with a clean handoff to a person when it matters.",
        idealFor:
          "Businesses losing leads or hours to the same customer questions every day.",
      },
      {
        name: "Internal Agents",
        description:
          "We build agents your team can ask for reports, records, and next steps, grounded in your own docs and data instead of guesses.",
        idealFor:
          "Teams that spend too much time searching for information they already own.",
      },
      {
        name: "Agentic Workflows",
        description:
          "We build agents that use your tools, follow your rules, and finish multi-step tasks, with guardrails, logging, and human review where it counts.",
        idealFor:
          "Operations that want AI doing the work, not just drafting it.",
      },
    ],
  },
  {
    id: "automations",
    name: "AI Automations",
    description:
      "Automate the manual work between your apps, inboxes, and spreadsheets.",
    image: "/services/consultancy.webp",
    idealClient:
      "Teams copying data between tools, chasing approvals, or doing the same process by hand every week.",
    tags: [
      {
        name: "Workflow Automation",
        description:
          "We map the process your team repeats and automate it across the tools you already use, so the work moves without someone pushing it.",
        idealFor:
          "Teams running a process that lives in five tabs and someone's memory.",
      },
      {
        name: "Document Processing",
        description:
          "We use AI to read invoices, forms, emails, and PDFs, pull out what matters, and send it where it belongs.",
        idealFor:
          "Teams typing data from documents into systems by hand.",
      },
      {
        name: "AI Integration",
        description:
          "We connect AI to your CRM, helpdesk, and internal systems, so it shows up inside the workflow instead of as another app to learn.",
        idealFor:
          "Teams that already have a stack and want AI inside it, not beside it.",
      },
    ],
  },
  {
    id: "vibe-code-to-production",
    name: "Vibe Code to Production",
    description:
      "Turn your vibe-coded startup MVP into a secure, production-ready app.",
    image: "/services/vibe-to-production.webp",
    idealClient:
      "Startup founders with an MVP built on Lovable, Bolt, Cursor, v0, or Replit that has traction and now needs to hold up in production.",
    tags: [
      {
        name: "MVP to Production",
        description:
          "We take your MVP from prototype to production-ready: proper auth, a real database, payments, tests, and a clean codebase your next engineer can build on.",
        idealFor:
          "Startups whose MVP proved the idea and now needs to carry paying users.",
      },
      {
        name: "Launch & Scale",
        description:
          "We set up hosting, monitoring, and deployment, then stay on as your engineering team to fix, extend, and scale the product as your startup grows.",
        idealFor:
          "Startups ready to launch that want engineers behind the product after go-live.",
      },
      {
        name: "Code Audit",
        description:
          "We review your vibe-coded MVP, find the security holes, broken logic, and AI shortcuts, and tell you plainly what to keep and what to rebuild before you launch.",
        idealFor:
          "Founders who aren't sure their MVP is safe to put in front of users or investors.",
      },
    ],
  },
  {
    id: "custom-software",
    name: "Custom Software",
    description:
      "Web, mobile, and desktop apps built around how your team works.",
    image: "/services/software.webp",
    idealClient:
      "Businesses ready to replace spreadsheets, legacy systems, or off-the-shelf tools that don't fit.",
    tags: [
      {
        name: "Web Apps",
        description:
          "We build web applications around the way your team already works, so the tool fits the workflow instead of the other way around.",
        idealFor:
          "Teams replacing a spreadsheet or a generic tool with a web app built around their own process.",
      },
      {
        name: "Mobile Apps",
        description:
          "We build iOS and Android apps for the work that happens away from a desk, scoped to what your team and customers actually need on a phone.",
        idealFor:
          "Teams whose work happens in the field, on site, or in a customer's hands.",
      },
      {
        name: "Desktop Apps",
        description:
          "We build desktop apps for Windows and macOS that work offline, connect to local hardware, and handle heavy daily use.",
        idealFor:
          "Teams running counters, workstations, or back-office tools that need to run on their own machines.",
      },
    ],
  },
];
