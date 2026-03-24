export const portfolioData = {
  personal: {
    name: "Yashwin Bisen",
    role: "Computer Science Student | Aspiring Software Developer",
    valueStatement: "I build efficient, scalable solutions and continuously learn to solve real-world problems.",
    email: "yashwinbisen@gmail.com",
    phone: "9285277191",
    github: "https://github.com/yashwinbisen",
    linkedin: "https://linkedin.com/in/yashwinbisen",
    resumeUrl: "#", // Add actual resume link here
  },
  stats: [
    { label: "Projects Completed", value: "10+" },
    { label: "Languages", value: "C, C++, Python" },
    { label: "Education", value: "B.Tech CS (3rd Year)" },
  ],
  about: {
    story: "I am a 3rd-year Computer Science student at Bansal Institute of Science and Technology. I am passionate about software development and constantly exploring new technologies to build impactful solutions. My goal is to leverage my skills in a dynamic developer role where I can contribute to real-world projects and grow as an engineer.",
    strengths: ["Problem Solving", "Data Structures & Algorithms", "Programming Fundamentals"],
  },
  skills: {
    programming: ["C", "C++", "Python", "JavaScript", "SQL"],
    coreCS: ["Data Structures & Algorithms", "Object-Oriented Programming", "Database Management Systems", "Operating Systems"],
    tools: ["Git", "GitHub", "VS Code", "Linux", "Postman"],
  },
  projects: [
    {
      id: "1",
      title: "E-Commerce Platform API",
      description: "A robust backend API for an e-commerce platform with authentication, product management, and order processing.",
      techStack: ["Python", "Django", "PostgreSQL"],
      category: "Web",
      githubUrl: "#",
      liveUrl: "#",
      featured: true,
      learnings: ["RESTful API design", "Database normalization", "JWT Authentication"],
    },
    {
      id: "2",
      title: "Pathfinding Visualizer",
      description: "An interactive web application to visualize various pathfinding algorithms like A* and Dijkstra.",
      techStack: ["JavaScript", "React", "CSS"],
      category: "DSA",
      githubUrl: "#",
      liveUrl: "#",
      featured: true,
      learnings: ["Algorithm implementation", "React state management", "DOM manipulation"],
    },
    {
      id: "3",
      title: "Student Management System",
      description: "A desktop application to manage student records, grades, and attendance.",
      techStack: ["C++", "File Handling"],
      category: "Mini Projects",
      githubUrl: "#",
      liveUrl: "",
      featured: false,
    },
    {
      id: "4",
      title: "Weather Dashboard",
      description: "A responsive web app that fetches and displays real-time weather data using a third-party API.",
      techStack: ["JavaScript", "HTML", "CSS", "REST API"],
      category: "Web",
      githubUrl: "#",
      liveUrl: "#",
      featured: false,
    }
  ],
  education: [
    {
      degree: "B.Tech in Computer Science",
      institution: "Bansal Institute of Science and Technology",
      year: "2022 - 2026 (Expected)",
      coursework: ["Data Structures", "Operating Systems", "Database Management Systems", "Computer Networks"],
    }
  ],
  experience: [
    {
      title: "100 Days of Code Challenge",
      company: "Self-Learning",
      duration: "2024",
      description: "Completed 100 days of consistent coding, focusing on Data Structures and Algorithms in C++ and Python.",
    },
    {
      title: "Open Source Contributor",
      company: "GitHub",
      duration: "2023 - Present",
      description: "Actively contributing to various open-source projects, fixing bugs, and improving documentation.",
    }
  ]
};
