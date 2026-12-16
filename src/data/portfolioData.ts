export interface SkillItem {
  name: string;
  level?: number; // 0-100 optional proficiency indicator
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName:
    | 'Cpu'
    | 'Code2'
    | 'Wrench'
    | 'MessageSquare'
    | 'Crown'
    | 'Lightbulb'
    | 'Users'
    | 'Sparkles';
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  type: 'Work' | 'Internship' | 'Volunteering' | 'Freelance' | 'Academic';
  jobTitle: string;
  company: string;
  duration: string;
  location: string;
  responsibilities: string[];
  accomplishments: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  yearOfStudy: string;
  graduationYear: string;
  grade: string;
  coursework: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl?: string;
  githubUrl: string;
  liveUrl: string;
  category: string;
}

export interface AchievementItem {
  id: string;
  category:
    | 'Academic'
    | 'Award'
    | 'Certification'
    | 'Workshop'
    | 'Competition'
    | 'Extracurricular';
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export const portfolioData = {
  personal: {
    name: 'Jiya James',
    headline: 'Aspiring Professional | Creative Thinker | Lifelong Learner',
    shortIntro:
      '[Editable Placeholder: Add a 1–2 sentence introduction highlighting your current focus, strengths, and what excites you most about your field.]',
    profileImageUrl: '', // Leave empty to show the elegant monogram/placeholder, or add '/images/profile.jpg'
    email: 'jiya.james@example.com',
    phone: '+1 (000) 000-0000',
    location: '[City, Country]',
    linkedin: 'https://linkedin.com/in/your-profile',
    github: 'https://github.com/your-username',
    resumeUrl: '/resume-placeholder.pdf',
  },

  about: {
    introduction:
      '[Editable Placeholder: Write a concise professional introduction about yourself—your background, what drives your work, and the value you bring to teams and projects.]',
    interestsAndGoals:
      '[Editable Placeholder: Share your personal interests, areas of curiosity, and short- to long-term career goals.]',
    strengths: [
      '[Strength 1 — e.g., Analytical Thinking]',
      '[Strength 2 — e.g., Creative Problem Solving]',
      '[Strength 3 — e.g., Clear Communication]',
      '[Strength 4 — e.g., Adaptability & Ownership]',
    ],
    growthStatement:
      'Committed to continuous learning, thoughtful execution, and meaningful collaboration—always seeking opportunities to grow, contribute, and build work that makes a lasting impact.',
  },

  skills: [
    {
      id: 'technical',
      title: 'Technical Skills',
      iconName: 'Cpu',
      skills: [
        { name: '[Technical Skill 1]', level: 85 },
        { name: '[Technical Skill 2]', level: 80 },
        { name: '[Technical Skill 3]', level: 75 },
      ],
    },
    {
      id: 'languages',
      title: 'Programming Languages',
      iconName: 'Code2',
      skills: [
        { name: '[Language 1]', level: 85 },
        { name: '[Language 2]', level: 80 },
        { name: '[Language 3]', level: 70 },
      ],
    },
    {
      id: 'tools',
      title: 'Software and Tools',
      iconName: 'Wrench',
      skills: [
        { name: '[Software / Tool 1]', level: 90 },
        { name: '[Software / Tool 2]', level: 80 },
        { name: '[Software / Tool 3]', level: 75 },
      ],
    },
    {
      id: 'communication',
      title: 'Communication Skills',
      iconName: 'MessageSquare',
      skills: [
        { name: '[Written & Verbal Communication]', level: 90 },
        { name: '[Presentation & Storytelling]', level: 85 },
        { name: '[Active Listening]', level: 90 },
      ],
    },
    {
      id: 'leadership',
      title: 'Leadership Skills',
      iconName: 'Crown',
      skills: [
        { name: '[Initiative & Ownership]', level: 85 },
        { name: '[Team Coordination]', level: 80 },
        { name: '[Decision Making]', level: 80 },
      ],
    },
    {
      id: 'problem-solving',
      title: 'Problem-Solving Skills',
      iconName: 'Lightbulb',
      skills: [
        { name: '[Critical Thinking]', level: 88 },
        { name: '[Root-Cause Analysis]', level: 82 },
        { name: '[Creative Ideation]', level: 85 },
      ],
    },
    {
      id: 'teamwork',
      title: 'Teamwork and Collaboration',
      iconName: 'Users',
      skills: [
        { name: '[Cross-Functional Collaboration]', level: 88 },
        { name: '[Peer Feedback & Mentoring]', level: 82 },
        { name: '[Agile / Group Workflows]', level: 80 },
      ],
    },
    {
      id: 'other',
      title: 'Other Professional Skills',
      iconName: 'Sparkles',
      skills: [
        { name: '[Time Management]', level: 90 },
        { name: '[Research & Documentation]', level: 85 },
        { name: '[Adaptability]', level: 88 },
      ],
    },
  ] as SkillCategory[],

  experience: [
    {
      id: 'exp-1',
      type: 'Internship',
      jobTitle: '[Role / Position Title — e.g., Intern or Volunteer]',
      company: '[Organization / Company Name]',
      duration: '[Month Year – Month Year]',
      location: '[City, Country / Remote]',
      responsibilities: [
        '[Editable Placeholder: Describe a key responsibility or day-to-day contribution.]',
        '[Editable Placeholder: Describe collaboration with team members or stakeholders.]',
      ],
      accomplishments: [
        '[Editable Placeholder: Highlight a measurable outcome, improvement, or project delivered.]',
      ],
    },
    {
      id: 'exp-2',
      type: 'Academic',
      jobTitle: '[Relevant Academic / Freelance / Volunteering Role]',
      company: '[University / Club / Client Name]',
      duration: '[Month Year – Month Year]',
      location: '[City, Country]',
      responsibilities: [
        '[Editable Placeholder: Describe your role in an academic project, club, or freelance engagement.]',
      ],
      accomplishments: [
        '[Editable Placeholder: Note what you learned, built, or achieved.]',
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      id: 'edu-1',
      degree: '[Degree or Course Name — e.g., B.S. / B.Tech / B.A.]',
      institution: '[College or University Name]',
      yearOfStudy: '[Current Year / Status — e.g., Final Year]',
      graduationYear: '[Expected / Graduation Year]',
      grade: '[CGPA / Percentage — e.g., 3.8/4.0 or 88%]',
      coursework: [
        '[Relevant Coursework 1]',
        '[Relevant Coursework 2]',
        '[Specialization / Track]',
      ],
    },
    {
      id: 'edu-2',
      degree: '[Higher Secondary / Pre-University / Diploma]',
      institution: '[School or Institution Name]',
      yearOfStudy: '[Completed]',
      graduationYear: '[Year]',
      grade: '[Grade / Percentage]',
      coursework: ['[Major Subjects / Stream]'],
    },
  ] as EducationItem[],

  projects: [
    {
      id: 'proj-1',
      title: '[Project Title 1]',
      description:
        '[Editable Placeholder: Briefly describe the problem this project solves, your approach, and the outcome.]',
      technologies: ['[Tech 1]', '[Tech 2]', '[Tool 3]'],
      imageUrl: '',
      githubUrl: 'https://github.com/your-username/project-1',
      liveUrl: 'https://your-project-1-demo.com',
      category: 'Featured',
    },
    {
      id: 'proj-2',
      title: '[Project Title 2]',
      description:
        '[Editable Placeholder: Summarize what you built, your role, and any notable features or results.]',
      technologies: ['[Tech 1]', '[Tech 2]', '[Tool 3]'],
      imageUrl: '',
      githubUrl: 'https://github.com/your-username/project-2',
      liveUrl: 'https://your-project-2-demo.com',
      category: 'Web / Design',
    },
    {
      id: 'proj-3',
      title: '[Project Title 3]',
      description:
        '[Editable Placeholder: Highlight an academic, personal, or collaborative project you are proud of.]',
      technologies: ['[Tech 1]', '[Tech 2]', '[Tool 3]'],
      imageUrl: '',
      githubUrl: 'https://github.com/your-username/project-3',
      liveUrl: 'https://your-project-3-demo.com',
      category: 'Research / Case Study',
    },
  ] as ProjectItem[],

  achievements: [
    {
      id: 'ach-1',
      category: 'Academic',
      title: '[Academic Achievement / Honor]',
      issuer: '[University / Institution]',
      date: '[Year]',
      description:
        '[Editable Placeholder: Brief context about the academic recognition or merit list.]',
    },
    {
      id: 'ach-2',
      category: 'Award',
      title: '[Award or Recognition Title]',
      issuer: '[Issuing Organization]',
      date: '[Year]',
      description:
        '[Editable Placeholder: Details about the award and why it was presented.]',
    },
    {
      id: 'ach-3',
      category: 'Certification',
      title: '[Certification Name]',
      issuer: '[Platform / Organization]',
      date: '[Month Year]',
      description:
        '[Editable Placeholder: Key skills or competencies validated by this certification.]',
    },
    {
      id: 'ach-4',
      category: 'Workshop',
      title: '[Workshop or Seminar Title]',
      issuer: '[Host / Institution]',
      date: '[Month Year]',
      description:
        '[Editable Placeholder: Summary of the workshop, seminar, or training attended.]',
    },
    {
      id: 'ach-5',
      category: 'Competition',
      title: '[Competition / Hackathon Participation]',
      issuer: '[Event Organizer]',
      date: '[Year]',
      description:
        '[Editable Placeholder: Your role, team effort, or placement in the competition.]',
    },
    {
      id: 'ach-6',
      category: 'Extracurricular',
      title: '[Extracurricular Achievement / Leadership]',
      issuer: '[Club / Community]',
      date: '[Year]',
      description:
        '[Editable Placeholder: Contribution to student clubs, volunteering, or community initiatives.]',
    },
  ] as AchievementItem[],

  resume: {
    summary:
      '[Editable Placeholder: A concise 2–3 sentence executive summary of your profile, core strengths, academic background, and readiness to contribute in a professional environment.]',
  },
};
