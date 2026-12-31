export type ProjectCategory =
  | "Web App"
  | "Website"
  | "Mobile"
  | "Branding"
  | "Internal Tools";

export type Project = {
  slug: string;
  title: string;
  tagline?: string;
  client: string;
  industry: string;
  category: ProjectCategory;
  description: string;
  featured: boolean;
  impactMetrics: { value: string; label: string; description: string }[];
  coverImage?: string;
  coverGradient: string;
  liveUrl?: string;
  challenge: string;
  approach: string;
  outcome: string;
  projectTypes: string[];
};

export const projects: Project[] = [
  {
    slug: "depedmps",
    title: "DEPEDMPS — Digital DAIS Infrastructure for DepEd Divisions",
    client: "Department of Education (DepEd)",
    industry: "Education",
    category: "Web App",
    description:
      "A centralized Division Assessment Information System (DAIS) purpose-built for DepEd Division Offices. Serving 600+ schools, improving data accessibility by 98% and reducing manual paperwork and spreadsheet work by 95%.",
    featured: true,
    impactMetrics: [
      {
        value: "600+",
        label: "Schools served",
        description: "Connected through one centralized assessment platform.",
      },
      {
        value: "98%",
        label: "Improved data accessibility",
        description: "School and division assessment data, easier to access.",
      },
      {
        value: "95%",
        label: "Less manual work",
        description: "Less time spent on paperwork and manual spreadsheet tasks.",
      },
    ],
    coverImage: "/video/depedmps_vid.gif",
    coverGradient: "from-[#1a237e] to-[#3D35B0]",
    challenge:
      "Schools and division offices tracked Mean Percentage Scores across disconnected spreadsheets and paper forms, making it hard to compare performance or spot trends early.",
    approach:
      "We built a single workspace shaped around how DepEd divisions and schools actually encode scores, manage sections, and review results without fighting existing workflows.",
    outcome:
      "Teams can encode learner scores with clear section context and review division-wide performance from one place instead of reconciling multiple files.",
    projectTypes: ["Performance Dashboard", "Internal Tool", "Data Management"],
  },
  {
    slug: "kleros-philippines",
    title: "Kleros Philippines Organization",
    tagline: "Website for a Philippine NGO",
    client: "Kleros Philippines Organization",
    industry: "NGO · Holistic Development",
    category: "Website",
    description:
      "Kleros Philippines is a non-governmental organization offering trainings, coaching, psychosocial support, retreats, and mentoring for churches, schools, families, and communities.",
    featured: true,
    impactMetrics: [],
    coverImage: "/projects/kleros.jpg",
    coverGradient: "from-[#1f4e79] to-[#e8702a]",
    liveUrl: "https://www.klerosph.org/",
    challenge:
      "The Listening Hub had grown into Kleros Philippines, an NGO with a broader focus on holistic development, well-being, and resilience. The organization needed a home online that carried the new name, explained a wide range of programs in plain terms, and gave churches, schools, and families an easy way to ask for help.",
    approach:
      "We grouped the programs under the four pillars the organization works by: Educate, Empower, Equip, and Restore. We laid out a simple three-step process that starts with being heard, then added the story of the move from The Listening Hub, founder profiles, and a gallery of past sessions so visitors can see the people behind the work.",
    outcome:
      "Visitors can find the program that fits, see the work in action, and reach out through a short inquiry form, Facebook, Messenger, email, or phone. The form reminds people not to share health or other private details, keeping first contact simple and safe.",
    projectTypes: ["NGO Website", "Content Structure", "Inquiry Form"],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getNextProject(slug: string): Project | undefined {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return undefined;
  return projects[(index + 1) % projects.length];
}
