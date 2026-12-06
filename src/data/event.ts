export interface EventMeta {
  date?: string;
  time?: string;
  venue?: string;
}

export interface AboutPillar {
  id: string;
  label: string;
  title: string;
  description: string;
}

export interface AboutSectionData {
  heading: string;
  lead: string;
  paragraphs: string[];
  pillars?: AboutPillar[];
}

export interface ProblemStatementItem {
  title: string;
  summary: string;
}

export interface ProblemStatementStep {
  step: string;
  title: string;
  description: string;
}

export interface ProblemStatementsData {
  heading: string;
  description: string;
  statusLabel: string;
  repoUrl?: string;
  repoLabel?: string;
  repoHighlight?: string;
  steps?: ProblemStatementStep[];
  items?: ProblemStatementItem[];
}

export interface FormatRound {
  title: string;
  description: string;
}

export interface FormatSectionData {
  participationMode?: string;
  rounds: FormatRound[];
  rules: string[];
}

export interface PrizeTier {
  place: string;
  reward: string;
  teamReward?: string;
  detail?: string;
}

export interface MembershipPerksData {
  heading: string;
  subtitle?: string;
  items: string[];
}

export interface PrizesSectionData {
  tiers: PrizeTier[];
  note?: string;
  membershipPerks?: MembershipPerksData;
}

export interface ScheduleItem {
  time: string;
  title: string;
  description?: string;
}

export interface SponsorItem {
  name: string;
  url: string;
  /**
   * Path to the sponsor-provided logo asset in `public/logos/`.
   * Do not recreate or alter sponsor logos without approval.
   */
  logoUrl?: string;
  tier?: string;
  description?: string;
  highlights?: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface ContactData {
  email?: string;
  socials?: SocialLink[];
}

export interface RegisterSectionData {
  heading: string;
  description: string;
  buttonLabel: string;
  pendingLabel: string;
}

export interface EventConfig {
  name: string;
  organizer: string;
  description: string;
  registrationUrl: string;
  heroImage?: {
    src: string;
    alt: string;
  };
  meta?: EventMeta;
  about?: AboutSectionData;
  problemStatements?: ProblemStatementsData;
  format?: FormatSectionData;
  prizes?: PrizesSectionData;
  schedule?: ScheduleItem[];
  sponsors?: SponsorItem[];
  faqs?: FaqItem[];
  register: RegisterSectionData;
  contact?: ContactData;
}

const DEFAULT_REGISTRATION_URL = "https://forms.gle/mVJSCwGJM89KLDuFA";
const rawRegistrationUrl = import.meta.env.VITE_REGISTRATION_URL?.trim() ?? "";
const registrationUrl =
  rawRegistrationUrl &&
  rawRegistrationUrl !== "https://your-registration-form-url"
    ? rawRegistrationUrl
    : DEFAULT_REGISTRATION_URL;

export const event: EventConfig = {
  name: "Prompt Wars",
  organizer: "GDG NIT Andhra Pradesh",
  description:
    "A competitive prompt-engineering event hosted by GDG NIT Andhra Pradesh and sponsored by CodeCrafters, where builders and problem-solvers put their AI prompting craft to the test.",
  registrationUrl,
  heroImage: {
    src: "/images/gdg-nit-ap-campus.jpg",
    alt: "Google Developer Groups On Campus · NIT Andhra Pradesh campus banner",
  },

  meta: {
    date: "15 December",
    time: "5:00 PM onwards",
    venue: "MMM022",
  },

  about: {
    heading: "What is Prompt Wars?",
    lead: "Precision, structure, and creative problem-solving with modern AI.",
    paragraphs: [
      "Prompt Wars brings participants together to solve real-world challenges through structured prompt design, iteration, and critical evaluation.",
      "Whether you are competing solo or with a team, the focus is on clear thinking, reliable outputs, and practical craft.",
    ],
    pillars: [
      {
        id: "design",
        label: "Prompt Design",
        title: "Structured & Clear Instructions",
        description:
          "Craft well-scoped prompts with clear constraints, context, and output formatting to guide model behavior reliably.",
      },
      {
        id: "iterate",
        label: "Iteration",
        title: "Systematic Refinement",
        description:
          "Test edge cases, diagnose failure modes, and refine prompts step by step until outputs stay consistent.",
      },
      {
        id: "evaluate",
        label: "Evaluation",
        title: "Critical Output Review",
        description:
          "Assess accuracy, completeness, and adherence to requirements rather than settling for the first plausible response.",
      },
    ],
  },

  problemStatements: {
    heading: "Problem Statements",
    statusLabel: "Present on D-Day",
    description:
      "Build from one of GitHub's most iconic open-source repositories — CodeCrafters' build-your-own-x (the first repo to surpass 500K+ stars on GitHub). Pick any real-world system from the collection, engineer it with prompts, and present your solution live on 15 December, 5:00 PM onwards at MMM022.",
    repoUrl: "https://github.com/codecrafters-io/build-your-own-x",
    repoLabel: "Browse build-your-own-x repo",
    repoHighlight: "500K+ GitHub Stars",
    steps: [
      {
        step: "01",
        title: "Star the Repository",
        description:
          "Head to the build-your-own-x repository on GitHub and give it a star before diving into the challenges.",
      },
      {
        step: "02",
        title: "Explore & Recreate",
        description:
          "Browse the repo, pick a system to build—like an HTTP Server, Shell, Git, Redis, or SQLite—and recreate it using structured prompts and iteration.",
      },
      {
        step: "03",
        title: "Present How It Works",
        description:
          "Demo your project on 15 December, 5:00 PM onwards at MMM022, and walk through how it actually works under the hood.",
      },
    ],
  },

  // Populate once competition format and rules are supplied:
  // format: {
  //   participationMode: "...",
  //   rounds: [],
  //   rules: [],
  // },

  prizes: {
    tiers: [
      {
        place: "1st Place",
        reward: "2-year VIP CodeCrafters membership",
        teamReward: "2-year VIP CodeCrafters membership per member",
        detail: "+ Hoodie, Cap & Badge",
      },
      {
        place: "2nd Place",
        reward: "1-year VIP CodeCrafters membership",
        teamReward: "1-year VIP CodeCrafters membership per member",
        detail: "+ T-Shirt",
      },
      {
        place: "3rd Place",
        reward: "6-month VIP CodeCrafters membership",
        teamReward: "6-month VIP CodeCrafters membership per member",
        detail: "+ T-Shirt",
      },
    ],
    note: "For team winners, each member receives a membership.",
    membershipPerks: {
      heading: "What's included in a CodeCrafters Membership",
      subtitle: "",
      items: [
        "No limits on content",
        "Turbo tests: instant feedback",
        "Code examples",
        "Anonymous mode",
        "Over $1,000 in perks",
        "Priority support",
      ],
    },
  },

  // Populate once event timeline is confirmed:
  // schedule: [],

  sponsors: [
    {
      name: "CodeCrafters",
      url: "https://codecrafters.io",
      logoUrl: "/Lockup-Horizontal-Dark.svg",
      tier: "Prize Sponsor",
      description:
        "The hardest programming challenges on the internet. Rebuild the tools you use every day with your own hands — recreate Redis, Git, SQLite, HTTP servers, Shells, Kafka, or Claude Code from scratch, in your language, in your IDE.",
      highlights: [
        "Backed by YC",
        "First repo with 500K+ stars on GitHub",
        "Sponsoring VIP memberships for 1st, 2nd & 3rd place",
      ],
    },
  ],

  // Populate once FAQs are supplied:
  // faqs: [],

  register: {
    heading: "Ready to compete?",
    description:
      "Registration is handled through our external event form. Reserve your spot for the competition, sponsored by CodeCrafters, and receive updates from GDG NIT Andhra Pradesh as schedule and format details are finalized.",
    buttonLabel: "Register Now",
    pendingLabel: "Registration Opening Soon",
  },

  // Populate once organizer contact and social links are confirmed:
  // contact: {
  //   email: "...",
  //   socials: [],
  // },
};
