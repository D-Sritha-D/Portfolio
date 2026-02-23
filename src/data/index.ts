import { Project, Skill, Experience, NavLink } from "@/types";

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Project One",
    description: "A brief description of your project and what problem it solves.",
    tags: ["React", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/yourusername/project-one",
    liveUrl: "https://project-one.vercel.app",
  },
  {
    id: 2,
    title: "Project Two",
    description: "Another awesome project showcasing your skills.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/yourusername/project-two",
  },
];

export const skills: Skill[] = [
  { name: "React", level: 90, category: "frontend" },
  { name: "Next.js", level: 85, category: "frontend" },
  { name: "TypeScript", level: 80, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },
  { name: "Node.js", level: 80, category: "backend" },
  { name: "Express.js", level: 75, category: "backend" },
  { name: "MongoDB", level: 70, category: "backend" },
  { name: "PostgreSQL", level: 65, category: "backend" },
  { name: "Git", level: 85, category: "tools" },
  { name: "Docker", level: 60, category: "tools" },
];

export const experiences: Experience[] = [
  {
    company: "Company Name",
    role: "Software Engineer",
    duration: "Jan 2023 – Present",
    description: [
      "Built and maintained scalable web applications using React and Node.js.",
      "Collaborated with cross-functional teams to ship features on time.",
      "Improved application performance by 30% through code optimization.",
    ],
  },
];
