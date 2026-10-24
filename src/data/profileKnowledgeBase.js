/**
 * profileKnowledgeBase.js
 * Centralized, verified knowledge base for Somapalyam Kaleem Aqthar.
 * All details are grounded in existing portfolio projects, certificates, and training.
 */

export const PROFILE_DATA = {
  name: "Somapalyam Kaleem Aqthar",
  preferredName: "Kaleem Aqthar",
  title: "Python Full Stack Developer & AI Engineer",
  education: {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    specialization: "Artificial Intelligence",
    status: "Graduate / Entry-Level Engineer",
    summary:
      "Computer Science Engineering graduate specializing in Artificial Intelligence, with hands-on training in Python Full Stack Development and Generative AI.",
  },

  training: {
    role: "Python Full Stack Developer Trainee",
    organization: "Codegnan IT Solutions",
    location: "Vijayawada, Andhra Pradesh",
    period: "April 2026 – August 2026",
    nature:
      "Intensive full-time hands-on technical training curriculum covering client-side engineering, Python server-side architecture, relational database management, and REST APIs. (Note: Accurately represented as professional training, not multi-year salaried employment).",
    responsibilities: [
      "Developed full-stack web applications using Python, Flask, React.js, JavaScript, HTML, CSS, and MySQL.",
      "Built and integrated REST APIs for reliable communication between frontend applications and backend services.",
      "Implemented secure user authentication, database CRUD operations, and responsive web interfaces.",
      "Utilized Git and GitHub for version control, branching, and code management.",
    ],
  },

  skills: {
    fullStack: [
      { name: "Python", category: "Backend", level: "Demonstrated in Projects & Training" },
      { name: "Flask", category: "Backend", level: "Demonstrated in Projects & Training" },
      { name: "Django", category: "Backend", level: "Studied / Academic Foundation" },
      { name: "React.js", category: "Frontend", level: "Demonstrated in Projects & Meta Certified" },
      { name: "JavaScript (ES6+)", category: "Frontend", level: "Demonstrated in Projects & Meta Certified" },
      { name: "HTML5 & CSS3", category: "Frontend", level: "Demonstrated in Projects & Certified" },
      { name: "Bootstrap", category: "Frontend", level: "Demonstrated in Shopii & Training" },
      { name: "Tailwind CSS", category: "Frontend", level: "Used in Portfolio" },
      { name: "MySQL", category: "Database", level: "Demonstrated in Projects & Certified" },
      { name: "REST APIs", category: "Backend", level: "Demonstrated in Projects & Training" },
    ],

    generativeAI: [
      { name: "Google Gemini API", category: "GenAI", level: "Implemented in AI Resume Screener" },
      { name: "Large Language Model (LLM) Integration", category: "GenAI", level: "Implemented in Projects" },
      { name: "Prompt Engineering & Structured Outputs", category: "GenAI", level: "Implemented in Projects" },
      { name: "Retrieval-Augmented Generation (RAG)", category: "GenAI", level: "Implemented with FAISS & Embeddings" },
      { name: "Text Embeddings", category: "GenAI", level: "Sentence Transformers" },
      { name: "Sentence Transformers", category: "GenAI", level: "Implemented in Projects" },
      { name: "FAISS Vector Search", category: "GenAI", level: "Implemented in Projects" },
      { name: "PDF Text Extraction", category: "GenAI", level: "PyPDF in AI Resume Screener" },
      { name: "Streamlit", category: "Frontend/AI UI", level: "Deployed Live Application" },
    ],

    toolsAndCloud: [
      { name: "Git & GitHub", category: "Version Control", level: "Daily Workflow & Project Repositories" },
      { name: "AWS EC2", category: "Cloud Deployment", level: "Shopii Backend Deployment" },
      { name: "Gunicorn & Nginx", category: "Web Server", level: "Configured for Production Backend" },
      { name: "Vercel", category: "Frontend Hosting", level: "Shopii & Portfolio Deployment" },
      { name: "Netlify", category: "Frontend Hosting", level: "EasyRental Deployment" },
    ],

    computerVisionAndML: [
      { name: "YOLOv8 & OpenCV", category: "Computer Vision", level: "Explored / Academic Projects" },
      { name: "Machine Learning (Scikit-Learn, Pandas, NumPy)", category: "ML", level: "Foundational & Academic" },
    ],
  },

  projects: [
    {
      id: "ai-resume-screener",
      title: "AI Resume Screener & Career Advisor",
      year: "2026",
      tagline: "GenAI Application with RAG, Gemini API, and FAISS Vector Search",
      description:
        "A Generative AI-powered application that analyzes resumes against job descriptions to generate a compatibility score, identify matching and missing skills, highlight candidate strengths, and provide actionable improvement suggestions. Features a document-grounded Career Advisor using Retrieval-Augmented Generation (RAG), Sentence Transformers embeddings, FAISS vector search, Gemini API integration, PDF text extraction, and structured JSON outputs. Built with Streamlit to deliver an interactive resume analysis and career guidance experience.",
      technologies: [
        "Python",
        "Streamlit",
        "Google Gemini API",
        "Generative AI",
        "LLM Integration",
        "Prompt Engineering",
        "Retrieval-Augmented Generation (RAG)",
        "Sentence Transformers",
        "Text Embeddings",
        "FAISS",
        "LangChain",
        "PyPDF",
        "Python-dotenv",
        "JSON Processing",
        "Git",
        "GitHub",
      ],
      github: "https://github.com/KaleemAqthar/AI-Resume-Screener-career-advisor",
      live: "https://ai-resume-screener-career-advisor.streamlit.app/",
      note: 'Click "Yes, get this app back up!" to start the app.',
      keyHighlights: [
        "Resume PDF text extraction and parsing using PyPDF.",
        "Gemini API integration with structured JSON schema outputs.",
        "Automated resume-to-job fit score with matching and missing skills breakdown.",
        "RAG-based Career Advisor with Sentence Transformers embeddings and FAISS index for document-grounded advice.",
      ],
    },
    {
      id: "shopii",
      title: "Shopii – Full Stack E-Commerce Platform",
      year: "2026",
      tagline: "Full-Stack E-Commerce Platform with React.js, Python Flask, and MySQL",
      description:
        "A production-ready full-stack e-commerce platform with secure authentication, email OTP verification, product search and filtering, dynamic cart management, Razorpay payments, order tracking, PDF invoice generation, automated email notifications, and admin inventory management. Deployed with Vercel and AWS EC2.",
      technologies: [
        "React.js",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Bootstrap",
        "Python",
        "Flask",
        "MySQL",
        "REST APIs",
        "Razorpay",
        "AWS EC2",
        "Gunicorn",
        "Nginx",
        "Vercel",
      ],
      github: "https://github.com/KaleemAqthar/shopii_frontend",
      live: "https://shopii-m.vercel.app",
      keyHighlights: [
        "React.js frontend paired with Python Flask REST backend.",
        "Relational database design and queries in MySQL.",
        "Secure user auth with email OTP verification.",
        "Razorpay payment gateway integration with dynamic checkout.",
        "Automated order tracking, PDF invoice generation, and email alerts.",
        "Production deployment on Vercel (frontend) and AWS EC2 with Gunicorn & Nginx (backend).",
      ],
    },
    {
      id: "easyrental",
      title: "EasyRental – Property Rental Web Application",
      year: "2026",
      tagline: "Property Rental Web Application with React.js & Redux Toolkit",
      description:
        "A responsive property rental web application that enables users to browse, search, filter, and manage property listings with authentication, favorites, protected routes, and complete CRUD functionality.",
      technologies: [
        "React.js",
        "JavaScript",
        "Redux Toolkit",
        "React Router",
        "Axios",
        "JSON Server",
        "HTML5",
        "CSS3",
        "React Toastify",
        "Netlify",
      ],
      github: "https://github.com/KaleemAqthar/Easyrental-frontend-",
      live: "https://easyrentalkaleem.netlify.app/",
      keyHighlights: [
        "Client-side state management with Redux Toolkit.",
        "Interactive property search, filtering, and favorites.",
        "CRUD property management and protected routes.",
      ],
    },
    {
      id: "notes-management",
      title: "Notes Management System",
      year: "2026",
      tagline: "Flask & MySQL Notes & Document Management Application",
      description:
        "A Flask-based notes management application supporting notes, file uploads, searching, file previews, authentication and password recovery.",
      technologies: ["Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/KaleemAqthar/Simple-Notes-Mnanagement-Sysytem.git",
      live: "https://github.com/KaleemAqthar/Simple-Notes-Mnanagement-Sysytem.git",
      keyHighlights: [
        "Python Flask server-side architecture.",
        "File upload handling, previews, and database persistence in MySQL.",
        "Authentication and password recovery workflows.",
      ],
    },
  ],

  certifications: [
    {
      id: "codegnan-python",
      title: "Python Programming",
      organization: "Codegnan IT Solutions",
      issueDate: "10 July 2026",
      type: "Full-Stack Trainee Milestone",
      url: "/Python_Certificate.pdf",
      isLocalPdf: true,
      coverage:
        "Fundamentals through advanced Python concepts, object-oriented programming (OOP), modular problem-solving, and core Data Structures and Algorithms (DSA).",
      skills: ["Python 3", "OOP", "DSA", "Problem Solving", "File I/O"],
    },
    {
      id: "codegnan-sql",
      title: "SQL & Database Management",
      organization: "Codegnan IT Solutions",
      issueDate: "10 July 2026",
      type: "Relational Database Milestone",
      url: "/sql_certificate.pdf",
      isLocalPdf: true,
      coverage:
        "Relational database design, complex SQL queries, JOINs, indexing, schema design, constraints, and data integrity.",
      skills: ["MySQL", "Relational Schema", "Complex Joins", "Data Integrity", "CRUD"],
    },
    {
      id: "codegnan-frontend",
      title: "Frontend Development",
      organization: "Codegnan IT Solutions",
      issueDate: "10 July 2026",
      type: "Client-Side Engineering Milestone",
      url: "/frontend_development.pdf",
      isLocalPdf: true,
      coverage:
        "Modern client-side engineering covering HTML5, CSS3, Bootstrap, modern JavaScript (ES6+), React.js component architectures, and state management.",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Bootstrap"],
    },
    {
      id: "codegnan-flask",
      title: "Flask & Backend Development",
      organization: "Codegnan IT Solutions",
      issueDate: "7 September 2026",
      type: "Server-Side & API Milestone",
      url: "/Flask_Certificate.pdf",
      isLocalPdf: true,
      coverage:
        "Python backend development with Flask, building robust RESTful APIs, request handling, user authentication, session management, and database integration.",
      skills: ["Python", "Flask", "REST APIs", "Authentication", "DB Integration"],
    },
    {
      id: "meta-js",
      title: "Programming with JavaScript",
      organization: "Meta via Coursera",
      issueDate: "6 October 2025",
      duration: "Approx. 47 hours",
      type: "Professional Certificate Course",
      url: "https://www.coursera.org/account/accomplishments/verify/61VWW38546U1",
      isLocalPdf: false,
      coverage:
        "Core JavaScript syntax, data types, loops, functional programming, OOP, unit testing with Jest, and interactive DOM manipulation.",
      skills: ["JavaScript (ES6+)", "Unit Testing (Jest)", "DOM API", "OOP"],
    },
    {
      id: "meta-react-basics",
      title: "React Basics",
      organization: "Meta via Coursera",
      issueDate: "12 October 2025",
      duration: "Approx. 29 hours",
      type: "Professional Certificate Course",
      url: "https://www.coursera.org/account/accomplishments/verify/R3BPCUBJGTN7",
      isLocalPdf: false,
      coverage:
        "Fundamental principles of React component architecture, JSX, props, state management, event handling, component hierarchies, and conditional rendering.",
      skills: ["React.js", "JSX", "Props & State", "Component Hierarchy", "Event Handling"],
    },
    {
      id: "meta-react-advanced",
      title: "Advanced React",
      organization: "Meta via Coursera",
      issueDate: "23 October 2025",
      duration: "Approx. 26 hours",
      type: "Professional Certificate Course",
      url: "https://www.coursera.org/account/accomplishments/verify/YR0M45H9O8QO",
      isLocalPdf: false,
      coverage:
        "Advanced React design patterns, custom hooks, React Context API, component composition, integration testing, render optimization, and scalable client architecture.",
      skills: ["Advanced React", "Custom Hooks", "Context API", "Component Composition", "Optimization"],
    },
    {
      id: "hackerrank-python",
      title: "Python Basics",
      organization: "HackerRank",
      issueDate: "Completed Assessment",
      type: "Skill Verification Assessment",
      url: "https://www.hackerrank.com/certificates/iframe/dd336d1f0f72",
      isLocalPdf: false,
      coverage:
        "Foundational Python programming syntax, control flow statements, data types, collections, list comprehensions, and algorithmic problem-solving.",
      skills: ["Python", "Algorithm Solving", "Control Flow", "Data Structures"],
    },
  ],

  resumeUrl: "/Kaleem_Aqthar_Resume.pdf",
  links: {
    github: "https://github.com/KaleemAqthar",
    linkedin: "https://www.linkedin.com/in/kaleem-aqthar-0230562b0/",
    portfolio: "https://kaleemaqthar.vercel.app",
    email: "somapalyamkaleemaqthar@gmail.com",
  },
};

export const profileKnowledgeBase = PROFILE_DATA;
export default PROFILE_DATA;
