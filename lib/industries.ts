export type IndustryOffering = {
  name: string;
  description: string;
  idealFor: string;
};

export type Industry = {
  id: string;
  name: string;
  description: string;
  region: string;
  offerings: IndustryOffering[];
};

export const industries: Industry[] = [
  {
    id: "education",
    name: "Education",
    description:
      "An MPS platform for DepEd division offices, now used across 600+ schools.",
    region: "PH",
    offerings: [
      {
        name: "Schools",
        description:
          "An MPS platform for DepEd division offices, now used across 600+ schools.",
        idealFor:
          "Division offices and schools still tracking scores across spreadsheets and paper forms.",
      },
    ],
  },
  {
    id: "agriculture",
    name: "Agriculture",
    description:
      "A web-based geographic information system, showcasing coconut-related resources.",
    region: "PH",
    offerings: [
      {
        name: "GIS",
        description:
          "A web-based geographic information system that puts coconut-related resources on a map anyone can explore.",
        idealFor:
          "Agencies and groups that need location data people can browse without GIS software.",
      },
      {
        name: "Mapping",
        description:
          "Interactive maps that layer farms, resources, and regions so patterns show up at a glance.",
        idealFor:
          "Teams still sharing location data as spreadsheets or static PDFs.",
      },
    ],
  },
  {
    id: "operations",
    name: "Operations",
    description:
      "An internal HRIS for government agencies and private companies, from attendance and payroll to employee records.",
    region: "PH",
    offerings: [
      {
        name: "HR System",
        description:
          "An HR system built around how your team actually hires, schedules, and keeps records, not a generic employee portal.",
        idealFor:
          "Operators still running payroll, attendance, and personnel files out of spreadsheets.",
      },
      {
        name: "ERP",
        description:
          "Custom ERP for operators whose spreadsheets and off-the-shelf tools no longer fit the business.",
        idealFor:
          "Teams ready to replace a stack of spreadsheets with a system shaped around their own process.",
      },
      {
        name: "Logistics",
        description:
          "Software for moving goods from one place to the next, scoped to the handoffs your team already makes.",
        idealFor:
          "Operators tracking shipments, routes, or warehouse moves by hand.",
      },
    ],
  },
  {
    id: "product",
    name: "Product",
    description:
      "Tools for product brands in the US, built so a team can use them without a manual.",
    region: "US",
    offerings: [
      {
        name: "Brands",
        description:
          "Tools for product brands, built so a team can use them without a manual.",
        idealFor:
          "Product companies that need software their own team can pick up on day one.",
      },
      {
        name: "SaaS",
        description:
          "Product software customers log into, from the first account through the workflow they repeat every day.",
        idealFor:
          "Teams shipping a product people subscribe to, not a one-off internal tool.",
      },
      {
        name: "Startup",
        description:
          "A first version built fast and scoped tight, so founders can put a working product in front of real users.",
        idealFor:
          "Founders going from idea to MVP who need a team that can design, build, and ship.",
      },
    ],
  },
];
