// Edit your details, skills, projects, and links here.

export const portfolioData = {
  personal: {
    name: "Dharmendra Sahu",
    role: "Aspiring Java Full Stack Developer",
    location: "Indore, Madhya Pradesh, India",
    email: "dharmendrasahu0017@gmail.com",
    status: "Open to Entry-Level Developer Roles",
    bio: "I am a Computer Science graduate (2026) based in Indore, India. I enjoy building practical web and backend applications using Java, React, and SQL while continuously improving my problem-solving skills.",
    social: {
      github: "https://github.com/dharmendraa17",
      linkedin: "https://linkedin.com/in/dharmendrasahu17/",
      email: "mailto:dharmendrasahu0017@gmail.com",
    },
    resume: {
      filePath: "/resume/Dharmendra_Sahu_Resume.pdf",
      isAvailable: false,
    },
  },

  about: {
    paragraphs: [
      "Hi! I'm Dharmendra Sahu, a B.Sc. Computer Science graduate (2026) from Jiwaji University. Currently, I am pursuing Java Full Stack Development training at Infoviaan Technologies, Indore.",
      "I have hands-on knowledge of Core Java, OOP, Collections, Exception Handling, basic JDBC & Servlets, along with frontend and backend web development using React.js, Node.js, Express.js, MySQL, and MongoDB.",
      "My goal is to start my career as an entry-level software / Java full stack developer where I can contribute to real-world projects and keep learning from experienced engineers."
    ],
  },

  skills: [
    {
      category: "Java & Backend",
      items: [
        "Core Java",
        "OOP",
        "Collections Framework",
        "Exception Handling",
        "Java 8",
        "JDBC (Basic)",
        "Servlets (Basic)",
        "Node.js",
        "Express.js",
        "REST APIs",
      ],
    },
    {
      category: "Frontend",
      items: ["HTML5", "CSS3", "JavaScript", "React.js"],
    },
    {
      category: "Databases & Tools",
      items: ["MySQL", "MongoDB", "SQL", "Git", "GitHub", "Eclipse IDE"],
    },
    {
      category: "Currently Learning",
      items: ["Spring Framework", "Spring Boot", "Hibernate", "JPA", "TypeScript"],
    },
  ],

  projects: [
    {
      id: "banking-system",
      name: "Banking System",
      status: "Completed",
      description:
        "A console-based banking application developed using Core Java to practice OOP, encapsulation, collections, and exception handling.",
      highlights: [
        "Customer registration and login functionality",
        "Account creation, deposits, and withdrawals",
        "CRUD operations for managing customer records",
      ],
      techStack: ["Core Java", "OOP", "Collections"],
      githubUrl: "https://github.com/dharmendraa17/Banking-System",
      liveDemoUrl: null,
    },
    {
      id: "greencart",
      name: "GreenCart – Online Grocery Store",
      status: "Completed",
      description:
        "A full-stack grocery shopping web application built with the MERN stack featuring a clean responsive UI and database connectivity.",
      highlights: [
        "Responsive product browsing interface built with React.js",
        "Backend API integration with Node.js and Express.js",
        "MongoDB database integration for store data",
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
      githubUrl: "https://github.com/dharmendraa17/GreenCart",
      liveDemoUrl: "https://online-grocery-frontend-chi.vercel.app",
    },
    {
      id: "hospital-management-system",
      name: "Hospital Management System",
      status: "In Progress",
      description:
        "A Java full-stack web application designed to manage patients, doctors, appointments, and hospital departments.",
      highlights: [
        "Patient, doctor, and appointment management modules",
        "Backend built with Java 8, Servlets, JDBC, and MySQL",
        "Frontend interface powered by React.js",
      ],
      techStack: ["Java 8", "Servlets", "JDBC", "MySQL", "React.js"],
      githubUrl: null,
      liveDemoUrl: null,
    },
  ],

  education: [
    {
      degree: "B.Sc. in Computer Science",
      institution: "Malwa College of Education, Binaganj (Jiwaji University)",
      year: "2026",
      score: "75%",
    },
    {
      degree: "Higher Secondary (Class XII)",
      institution: "Govt. Model Higher Secondary School, Chachaura (MP Board)",
      year: "2023",
      score: "67%",
    },
  ],

  certifications: [
    {
      title: "Java Programming for Beginners",
      issuer: "Simplilearn",
      id: "f45bb964-55dc-4b3e-a8a5-5f2b6b7a7d2b",
    },
    {
      title: "Neo4j Certified Professional",
      issuer: "Neo4j",
      id: null,
    },
    {
      title: "Tata GenAI Powered Data Analytics Job Simulation",
      issuer: "Tata (Forage)",
      id: "bP6Wi68CsHq7y5Jqh",
    },
    {
      title: "Deloitte Australia Technology Job Simulation",
      issuer: "Deloitte Australia (Forage)",
      id: "36LDxxQ9JWWjwGczo",
    },
  ],
};
