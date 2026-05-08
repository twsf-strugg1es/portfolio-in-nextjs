export type Project = {
  title: string;
  description: string;
  skills: string[];
  githubLink: string;
};

export type PersonalInfo = {
  name: string;
  email: string;
  github: string;
  university: string;
  skills: string[];
};

export const personalInfo: PersonalInfo = {
  name: "Ahmad Farruk Towsif",
  email: "towsif2000@gmail.com",
  github: "https://github.com/twsf-strugg1es",
  university: "BRAC University, BSc CS, graduated in 2026",
  skills: ["Python", "MySQL", "React.js", "Tailwind CSS", "Docker", "Linux", "Figma"],
};

export const projects: Project[] = [
  {
    title: "CourseKori",
    description: "AI tutoring system",
    skills: ["React.js", "MySQL", "Git"],
    githubLink: "https://github.com/twsf-strugg1es/A-Web-Based-AI-Tutoring-System",
  },
  {
    title: "Blood Donation Camp",
    description: "Donor management system",
    skills: ["HTML", "CSS", "MySQL", "Django"],
    githubLink: "https://github.com/twsf-strugg1es/Blood-Donation-Camp",
  }
];
