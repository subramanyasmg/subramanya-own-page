// All structured resume content lives here so later passes can restyle
// components without touching the underlying facts.

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  languages: string[];
}

export interface Profile {
  name: string;
  title: string;
  intro: string;
  summary: string;
  contact: ContactInfo;
}

export interface TechCategory {
  category: string;
  items: string[];
}

export interface Skills {
  keyImpactAreas: string[];
  softSkills: string[];
  technicalPurview: TechCategory[];
}

export interface ExperienceItem {
  company: string;
  project: string;
  role: string;
  team?: string;
  tech: string[];
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  affiliation?: string;
  year: string;
}

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const profile: Profile = {
  name: "Subramanya M",
  title: "Advance Engineer — Application Design & Development",
  intro:
    "16+ years building web and mobile applications end-to-end, from concept to delivery.",
  summary:
    "Leveraging 16+ years of experience in web and mobile application development, from concept through delivery of next generation applications and customizable solutions specializing in NodeJS, Python, Java, and PHP technologies. Currently serving as an Advance Engineer at Full Value Technologies Private Limited, responsible for architectural design, UI development, and testing, ensuring end-to-end development of projects. Domain expertise in Healthcare, Insurance, Real Estate, and Banking, with a strong focus on research and development. Led and managed the full Software Development Lifecycle (SDLC) — requirement analysis, documentation, and maintenance. Led the development and deployment of multiple CRM applications, resolved complex technical issues, optimized application performance, and implemented enhancements. Implemented Agile/Scrum methodology, managed release lifecycles, and provided technical design and architectural leadership to multiple teams.",
  contact: {
    email: "subramanya.smg@gmail.com",
    phone: "+91 9880694144",
    location: "Mysore - 570017, India",
    languages: ["English", "Hindi", "Kannada"],
  },
};

export const skills: Skills = {
  keyImpactAreas: [
    "Application Design & Development",
    "Full Stack Development",
    "UI Design & Development",
    "Application Maintenance",
    "Software Architectural Design",
    "Software Development Lifecycle",
    "Requirement Gathering & Analysis",
    "Project Planning & Execution",
    "Agile Methodology",
    "Code Review & Enhancement",
    "Troubleshooting",
    "Production Support",
    "Automation Testing",
    "Technical Leadership",
    "Research & Development",
    "Team Management & Leadership",
  ],
  softSkills: ["Interpersonal", "Leadership", "Conflict Resolution", "Critical Thinking"],
  technicalPurview: [
    {
      category: "Web Technologies",
      items: [
        "NodeJS",
        "Python",
        "JAVA",
        "PHP",
        "JavaScript",
        "CSS",
        "jQuery",
        "Angular",
        "Cordova",
        "HTML5",
        "SASS",
        "React",
        "AWS (EC2)",
        "Azure",
      ],
    },
    {
      category: "Secondary Skills",
      items: ["Asterisk", "Selenium", "VueJS"],
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MySQL", "MongoDB"],
    },
    {
      category: "Frameworks",
      items: ["Express.js", "Next.js", "Laravel"],
    },
    {
      category: "CI/CD",
      items: ["Jenkins", "Bamboo"],
    },
  ],
};

export const experience: ExperienceItem[] = [
  {
    company: "JMA Wireless",
    project: 'Project "kelp" (jmawireless.com)',
    role: "Advance Engineer",
    team: "6",
    tech: ["Angular", "Python", "KeyCloak", "JAVA"],
    description:
      "JMA Wireless specializes in advanced wireless network infrastructure including 5G and private networks. Built modular, configurable operations and decision-support tooling that surfaces actionable insights via visual dashboards and automates workflows across the network lifecycle.",
  },
  {
    company: "Full Value Technologies Pvt Ltd",
    project: 'Project "kelp" (kelpglobal.com)',
    role: "Sr. Tech Lead",
    team: "12",
    tech: ["Angular", "ReactJS", "NodeJS", "PostgreSQL", "NestJS", "Azure", "MS Blob"],
    description:
      "An enterprise SaaS front-office operating system for the alternative investment ecosystem, automating time-consuming data analysis and structuring workflows to drive high-quality decision-making.",
  },
  {
    company: "Virtulive Technologies",
    project: 'Project "roombr.com"',
    role: "Architect / Sr. Tech Lead",
    team: "6",
    tech: ["Angular", "ReactJS", "NodeJS", "PostgreSQL", "Janus", "AWS (EC2)"],
    description:
      "A smart classroom and real-time collaboration platform bringing video collaboration, interactive whiteboarding, and community-developer APIs into one device.",
  },
  {
    company: "Anthem.com",
    project: 'Project "Anthem Anywhere"',
    role: "Module Lead",
    tech: ["Angular6", "Cordova", "Java"],
    description:
      "Hybrid Android/iOS/Web app letting insurance members find nearby urgent care, doctors, and pharmacies, and access digital ID cards.",
  },
  {
    company: "Belden.com",
    project: "Project catalog.belden.com / tools.belden.com",
    role: "Module Lead",
    team: "6",
    tech: ["Angular", "Bootstrap4", "SASS", "jQuery"],
    description:
      "B2B product catalog and comparison portal, fully responsive across devices.",
  },
  {
    company: "TekSystems (Dominion Enterprises)",
    project: 'Project "homes.com"',
    role: "Lead Developer",
    team: "6",
    tech: ["AngularJS", "NodeJS"],
    description:
      "Real estate advertising/marketing platform connecting agents with homebuyers and sellers, with Android/iOS apps.",
  },
  {
    company: "TekSystems (AARP)",
    project: 'Project "aarp.org"',
    role: "Senior UI Developer",
    team: "9",
    tech: ["JAVA", "AngularJS", "jQuery", "Oracle SQL"],
    description:
      "Suite of applications (locators, DisruptAging, Volunteer app) serving benefits to aged/retired members across the US.",
  },
  {
    company: "Smart & Geek",
    project: 'Project "Dynamic-cover.com"',
    role: "Senior Lead Developer",
    tech: ["PHP", "MySQL"],
    description:
      "Tool for social media admins to manage Facebook page covers, contests, polls, and fan counters.",
  },
  {
    company: "Smart & Geek (GE)",
    project: 'Project "EJCE"',
    role: "Senior JAVA Developer",
    tech: ["Play", "JAVA", "AngularJS", "jQuery", "Oracle SQL"],
    description:
      "Web-based job cost estimator for power generation service outages, replacing an Excel-based tool.",
  },
  {
    company: "Smart & Geek (andiast.com)",
    project: 'Projects "barebars.com" & "makessense.ch"',
    role: "Senior Developer",
    team: "5",
    tech: ["PHP", "jQuery", "MySQL"],
    description:
      "Global company rating/comparison tool and an insurance comparison tool with REST APIs and reporting.",
  },
  {
    company: "Smart & Geek",
    project: 'Project "Paramantra ERP CRM"',
    role: "Team Lead",
    team: "6",
    tech: ["PHP", "Flex", "Asterisk", "MySQL", "CodeIgniter"],
    description:
      "Multi-industry ERP CRM (Real Estate, Education, Manufacturing, Services) with database portability, Asterisk telephony integration, and SMS/email integration.",
  },
];

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Computer Science",
    institution: "Atria Institute of Technology, Bangalore",
    affiliation: "VTU, Belgaum",
    year: "2007",
  },
  {
    degree: "Diploma in Computer Science",
    institution: "Sanjay Memorial Polytechnic",
    affiliation: "Sagar Board of Technical Education, Bangalore",
    year: "2003",
  },
];
