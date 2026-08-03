import avatar from "../assets/formal-pic.jpg";
import resume from "../assets/SwapnilShingne__Resume.pdf";
import AI_Recruitment from "../assets/AI-Powered-Recruitment-Platform.png";
import Hostel_Management from "../assets/Hostel-Management-System.png";
import CampusNet from "../assets/Campus-Network.png";
import Vision_Assistant from "../assets/AI-Vision-Assistant.png";

export const profile = {
  name: "Swapnil Shingne",
  role: "Software Engineer | Full-Stack Developer | AI Engineer",
  tagline:
    "Building scalable software with modern web technologies and AI-powered solutions.",
  summary:
    "Recent Information Technology graduate passionate about Full-Stack Development, Backend Engineering, and AI. Experienced in building production-ready MERN applications, RAG-based LLM systems, and scalable REST APIs. Strong foundation in Data Structures, System Design, and problem solving with 1000+ coding problems solved.",
  location: "Pune, Maharashtra, India",
  status: "Open to Software Engineer, Backend Developer & AI/ML Roles",
  avatar,
  resumeUrl: resume,
};

export const education = {
  degree: "Bachelor of Engineering in Information Technology",
  institution: "Pune Institute of Computer Technology (PICT)",
  duration: "2022 – 2026",
  };

export const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Swapnil-008",
    icon: "Github",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/swapnil-shingne-b00572260",
    icon: "Linkedin",
  },
  {
    label: "Email",
    href: "mailto:swapnilshingne155@gmail.com",
    icon: "Mail",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/SwapnilShingne8/",
    icon: "Code2",
  },
];

export const skills = [
  {
    category: "Languages",
    items: [
      "Java",
      "Python",
      "C++",
      "JavaScript",
      "SQL",
    ],
  },
  {
    category: "Frontend",
    items: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "HTML",
      "CSS",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Socket.IO",
    ],
  },
  {
    category: "AI / ML",
    items: [
      "LLMs",
      "RAG",
      "LangChain",
      "LangGraph",
      "FAISS",
      "Prompt Engineering",
    ],
  },
  {
    category: "Developer Tools",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "VS Code",
      "Postman",
      "Apache Kafka",
    ],
  },
  {
    category: "Relevant Courseworks",
    items: [
      "DSA",
      "OOP",
      "DBMS",
      "OS",
      "GenAI",
      "System Design (LLD)",
    ],
  },,
  {
    category: "Databases",
    items: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
    ],
  }
];

export const projects = [
  {
    title: "AI-Powered Recruitment Platform",
    description:
      "An intelligent recruitment platform that leverages RAG and Large Language Models to evaluate candidates, analyze resumes, compare job descriptions, identify skill gaps, and generate personalized interview insights.",
    image: AI_Recruitment,
    stack: [
      "Python",
      "FastAPI",
      "React",
      "LangChain",
      "RAG",
      "Vector DB",
      "LLMs",
    ],
    github: "https://github.com/Swapnil-008/AI-Interview-Assistance",
    demo: null,
  },
  {
    title: "Hostel Management System",
    description:
      "A production-ready MERN application that digitized hostel operations including seat booking, complaints, attendance, leave management, payments, and real-time admin monitoring.",
    image: Hostel_Management,
    stack: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Socket.IO",
      "Docker",
      "Razorpay",
    ],
    github: "https://github.com/Swapnil-008/Hostel-Management",
    demo: null,
  },
  {
    title: "CampusNet",
    description:
      "Full-stack college collaboration platform with role-based access, real-time chat, announcements, placement management, and secure JWT authentication. Built using the MERN stack with Socket.IO for live communication and an admin dashboard for user and platform management.",
    image: CampusNet,
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "JWT",
      "Tailwind CSS",
    ],
    github: "https://github.com/Swapnil-008/Campus-Network",
    demo: null,
  },
  {
    title: "AI Vision Assistant for Visually Impaired",
    description:
      "An AI-powered assistive vision system that combines YOLOv8, SAM2, and Large Language Models to provide real-time object detection, scene understanding, voice assistance, object segmentation, currency recognition, and emergency support for visually impaired users.",
    image: Vision_Assistant,
    stack: [
      "Python",
      "YOLOv8",
      "SAM2",
      "LangChain",
      "LangGraph",
      "LLMs",
      "OpenCV",
      "PyTorch",
    ],
    github: "https://github.com/Swapnil-008",
    demo: null,
  }
];

export const experience = [
  {
    type: "work",
    title: "Full-Stack Developer Intern",
    org: "Hostel Management System (In-House Internship)",
    duration: "January 2025",
    description:
      "Built a MERN + PostgreSQL application that automated hostel operations for 100+ students, integrated Razorpay payments, implemented Socket.IO real-time notifications, optimized PostgreSQL queries, and Dockerized the complete application.",
  },
  {
    type: "achievement",
    title: "1000+ Coding Problems Solved",
    org: "LeetCode & GeeksforGeeks",
    duration: "2023 – Present",
    description:
      "Solved over 1000 DSA problems covering arrays, trees, graphs, dynamic programming, backtracking, greedy algorithms, and advanced data structures.",
  },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];