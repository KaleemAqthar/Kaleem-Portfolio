/**
 * aiEngine.js
 * Intelligent grounded query engine and job description analyzer for Kaleem's AI Assistant.
 * Built to provide evidence-based, recruiter-friendly answers grounded strictly in PROFILE_DATA.
 */

import { PROFILE_DATA } from "../data/profileKnowledgeBase.js";

/* =========================================================
   1. JOB DESCRIPTION ANALYZER (Deterministic & Explainable)
========================================================= */

// Catalog of known technical skills and their aliases for reliable extraction
const TECH_TAXONOMY = {
  python: { label: "Python", verified: true, evidence: "Demonstrated in AI Resume Screener, Shopii, Notes App; Codegnan & HackerRank Certified", category: "Backend / Language" },
  flask: { label: "Flask", verified: true, evidence: "Built Shopii and Notes Management System backends; Codegnan Certified", category: "Backend Framework" },
  django: { label: "Django", verified: false, transferable: "Documented Python backend & Flask REST API architecture experience provides strong transferable foundation", category: "Backend Framework" },
  fastapi: { label: "FastAPI", verified: false, transferable: "Strong Python REST API design experience with Flask translates directly to ASGI/FastAPI patterns", category: "Backend Framework" },
  react: { label: "React.js", verified: true, evidence: "Used in Shopii & EasyRental; Meta Certified (React Basics & Advanced React)", category: "Frontend" },
  javascript: { label: "JavaScript (ES6+)", verified: true, evidence: "Used in Shopii & EasyRental; Meta Certified in Programming with JavaScript", category: "Frontend / Language" },
  html: { label: "HTML5", verified: true, evidence: "Used across all web projects; Codegnan Certified", category: "Frontend" },
  css: { label: "CSS3", verified: true, evidence: "Used across all web projects; Codegnan Certified", category: "Frontend" },
  bootstrap: { label: "Bootstrap", verified: true, evidence: "Used in Shopii e-commerce frontend & Codegnan training", category: "Frontend" },
  tailwind: { label: "Tailwind CSS", verified: true, evidence: "Used in Portfolio design system", category: "Frontend" },
  mysql: { label: "MySQL", verified: true, evidence: "Primary database for Shopii and Notes App; Codegnan SQL Certified", category: "Database" },
  postgresql: { label: "PostgreSQL", verified: false, transferable: "Deep SQL query, schema design, and relational database experience in MySQL applies directly", category: "Database" },
  sql: { label: "SQL & Relational Databases", verified: true, evidence: "Codegnan SQL & Database Management Certificate (10 July 2026); MySQL in projects", category: "Database" },
  mongodb: { label: "MongoDB / NoSQL", verified: false, unverified: true, category: "Database" },
  rest: { label: "REST APIs", verified: true, evidence: "Built RESTful endpoints with Flask for Shopii, handling auth, orders, and CRUD", category: "Backend" },
  gemini: { label: "Google Gemini API", verified: true, evidence: "Integrated in AI Resume Screener & Career Advisor for structured LLM parsing", category: "GenAI" },
  genai: { label: "Generative AI & LLMs", verified: true, evidence: "Built AI Resume Screener with prompt engineering and structured JSON output", category: "GenAI" },
  rag: { label: "Retrieval-Augmented Generation (RAG)", verified: true, evidence: "Implemented in Career Advisor using Sentence Transformers & FAISS", category: "GenAI" },
  faiss: { label: "FAISS Vector Search", verified: true, evidence: "Implemented vector index for career document similarity in AI Resume Screener", category: "GenAI" },
  embeddings: { label: "Text Embeddings & Sentence Transformers", verified: true, evidence: "Implemented for career knowledge embeddings in AI Resume Screener", category: "GenAI" },
  streamlit: { label: "Streamlit", verified: true, evidence: "Built and deployed live AI Resume Screener on Streamlit Cloud", category: "GenAI / UI" },
  git: { label: "Git & GitHub", verified: true, evidence: "Active repositories for Shopii, AI Resume Screener, EasyRental, and Portfolio", category: "Version Control" },
  aws: { label: "AWS EC2", verified: true, evidence: "Configured and deployed Shopii Flask backend on AWS EC2", category: "Cloud" },
  docker: { label: "Docker / Containerization", verified: false, unverified: true, category: "DevOps" },
  kubernetes: { label: "Kubernetes", verified: false, unverified: true, category: "DevOps" },
  cicd: { label: "CI/CD", verified: false, unverified: true, category: "DevOps" },
  yolo: { label: "Computer Vision / YOLOv8 & OpenCV", verified: true, evidence: "Explored in AI engineering curriculum", category: "Computer Vision" },
  node: { label: "Node.js / Express", verified: false, transferable: "Full-stack web concepts, asynchronous JavaScript, and REST architecture are transferable", category: "Backend" },
  typescript: { label: "TypeScript", verified: false, transferable: "Strong JavaScript (Meta certified) and OOP background provides quick ramp-up to TypeScript", category: "Frontend" },
  redux: { label: "Redux / State Management", verified: true, evidence: "Implemented in EasyRental property rental web application", category: "Frontend" },
};

/**
 * Deterministically analyzes a job description against Kaleem's verified profile.
 */
export function analyzeJobDescriptionOffline(jobDescriptionText) {
  if (!jobDescriptionText || jobDescriptionText.trim().length < 20) {
    throw new Error("Please paste a meaningful job description (at least 20 characters).");
  }

  const normalizedText = jobDescriptionText.toLowerCase();

  const detectedRequirements = [];
  const matchedSkills = [];
  const missingRequirements = [];
  const transferableSkills = [];

  // Match against known taxonomy
  for (const [key, tech] of Object.entries(TECH_TAXONOMY)) {
    // Regex boundary check for words
    const regex = new RegExp(`\\b${key}\\b`, "i");
    if (regex.test(normalizedText)) {
      detectedRequirements.push(tech);

      if (tech.verified) {
        matchedSkills.push({
          name: tech.label,
          category: tech.category,
          evidence: tech.evidence,
        });
      } else if (tech.transferable) {
        transferableSkills.push({
          name: tech.label,
          category: tech.category,
          transferableNote: tech.transferable,
        });
        missingRequirements.push({
          name: tech.label,
          category: tech.category,
          type: "Adjacent Skill / Transferable",
          note: tech.transferable,
        });
      } else {
        missingRequirements.push({
          name: tech.label,
          category: tech.category,
          type: "Not Demonstrated in Profile",
          note: "This skill is not evidenced in the available portfolio data.",
        });
      }
    }
  }

  // Check general domain tags
  const isFullStack = /full[\s-]stack|fullstack/i.test(normalizedText);
  const isFrontend = /front[\s-]end|frontend|react/i.test(normalizedText);
  const isBackend = /back[\s-]end|backend|python|flask|django|api/i.test(normalizedText);
  const isGenAI = /generative ai|genai|llm|rag|prompt|langchain|rag/i.test(normalizedText);

  // If few specific keywords matched, add domain matches
  if (matchedSkills.length === 0) {
    if (isPythonRole(normalizedText)) {
      matchedSkills.push({
        name: "Python",
        category: "Backend",
        evidence: TECH_TAXONOMY.python.evidence,
      });
    }
    if (isReactRole(normalizedText)) {
      matchedSkills.push({
        name: "React.js",
        category: "Frontend",
        evidence: TECH_TAXONOMY.react.evidence,
      });
    }
  }

  // Calculate explainable score
  let totalRequirementsCount = detectedRequirements.length;
  let score = 50; // base calibration

  if (totalRequirementsCount > 0) {
    const matchedCount = matchedSkills.length;
    const transferableCount = transferableSkills.length;
    const missingCount = missingRequirements.length - transferableCount;

    // Weighting: 1.0 for matched, 0.4 for transferable, 0.0 for unverified
    const weightedPoints = (matchedCount * 1.0) + (transferableCount * 0.4);
    score = Math.round((weightedPoints / totalRequirementsCount) * 80) + 15;
  } else {
    // Keyword-based fallback estimation if job description has unusual phrasing
    if (isFullStack || isBackend || isFrontend || isGenAI) {
      score = 70;
      matchedSkills.push({
        name: "Full Stack Development (Python & React)",
        category: "General",
        evidence: "Demonstrated across multiple full-stack projects (Shopii, EasyRental, AI Resume Screener)",
      });
    } else {
      score = 45;
    }
  }

  // Bound score between 10 and 96 (avoid unrealistic 100% or 0%)
  score = Math.min(Math.max(score, 18), 95);

  // Determine overall assessment outcome
  let assessment = "Partial Match";
  if (score >= 75) {
    assessment = "Strong Match";
  } else if (score >= 55) {
    assessment = "Potential Match";
  } else if (score >= 35) {
    assessment = "Partial Match";
  } else {
    assessment = "Significant Skill Gaps";
  }

  // Identify relevant strengths
  const relevantStrengths = [];
  if (isFullStack || isBackend || matchedSkills.some((s) => s.category.includes("Backend"))) {
    relevantStrengths.push(
      "End-to-End Web Development: Proven ability to connect React.js frontends with Python Flask backends, REST APIs, and MySQL databases."
    );
  }
  if (isGenAI || matchedSkills.some((s) => s.name.includes("Gemini") || s.name.includes("RAG") || s.name.includes("Generative"))) {
    relevantStrengths.push(
      "Hands-On GenAI & RAG Implementation: Experience integrating Google Gemini API, sentence embeddings, FAISS vector search, and structured outputs."
    );
  }
  if (isFrontend || matchedSkills.some((s) => s.category.includes("Frontend"))) {
    relevantStrengths.push(
      "Verified Frontend Competency: Holds Meta Professional Certifications in JavaScript, React Basics, and Advanced React."
    );
  }
  relevantStrengths.push(
    "Practical Project Implementation: Demonstrated deployments on Vercel, Streamlit, and AWS EC2 with Gunicorn/Nginx."
  );

  // Application recommendation
  let recommendation = "";
  if (assessment === "Strong Match") {
    recommendation =
      "Kaleem's documented skills in Python full-stack engineering, React, REST APIs, and Generative AI align closely with the core requirements of this role. His hands-on projects (Shopii, AI Resume Screener) and verified Meta and Codegnan certifications provide concrete evidence of his capabilities. Recommended for interview consideration.";
  } else if (assessment === "Potential Match") {
    recommendation =
      "Kaleem possesses solid demonstrated fundamentals in Python, React, and REST API architecture that match the primary responsibilities. While certain specific frameworks or tools in the job description are unverified in his profile, his existing project architecture demonstrates relevant transferable capability. Worth exploring in an introductory technical conversation.";
  } else if (assessment === "Partial Match") {
    recommendation =
      "The role presents a partial match. Kaleem meets foundational software engineering and programming requirements, but the job description emphasizes specific technologies or senior-level qualifications not currently evidenced in his public profile. Consider him if the team values strong foundational Python/React skills with rapid capacity to ramp up.";
  } else {
    recommendation =
      "The job description has substantial mandatory requirements that diverge from Kaleem's documented focus in Python, React, and GenAI. Unless the hiring team is open to cross-training from full-stack Python/web engineering, this position may require more specialized prior domain experience.";
  }

  // Next steps (up to 3 actions)
  const nextSteps = [
    "Highlight relevant live project demos (Shopii for full-stack workflows; AI Resume Screener for LLM/RAG pipelines).",
    "Share verified Meta and Codegnan certification credentials to substantiate foundational technical competency.",
    missingRequirements.length > 0
      ? `Be prepared to discuss transferable experience related to ${missingRequirements.slice(0, 2).map((m) => m.name).join(" and ")} during interviews.`
      : "Provide GitHub repository links to demonstrate clean code architecture, Git commit hygiene, and database schema design.",
  ].slice(0, 3);

  // Evidence links
  const evidenceCards = [];
  if (isGenAI || matchedSkills.some((s) => s.category.includes("GenAI"))) {
    const aiProj = PROFILE_DATA.projects.find((p) => p.id === "ai-resume-screener");
    if (aiProj) evidenceCards.push({ type: "project", ...aiProj });
  }
  if (isFullStack || isBackend || matchedSkills.some((s) => s.category.includes("Backend"))) {
    const shopii = PROFILE_DATA.projects.find((p) => p.id === "shopii");
    if (shopii) evidenceCards.push({ type: "project", ...shopii });
  }
  if (isFrontend || matchedSkills.some((s) => s.name.includes("React"))) {
    const reactCert = PROFILE_DATA.certifications.find((c) => c.id === "meta-react-advanced");
    if (reactCert) evidenceCards.push({ type: "certificate", ...reactCert });
  }
  const pythonCert = PROFILE_DATA.certifications.find((c) => c.id === "codegnan-python");
  if (pythonCert && evidenceCards.length < 3) {
    evidenceCards.push({ type: "certificate", ...pythonCert });
  }

  return {
    fit_score: score,
    assessment,
    score_explanation: `Score calculated by evaluating ${matchedSkills.length} verified matching skill(s), ${transferableSkills.length} transferable skill area(s), and ${missingRequirements.length} gap(s) against Kaleem's documented portfolio.`,
    matching_skills: matchedSkills,
    missing_requirements: missingRequirements,
    transferable_skills: transferableSkills,
    strengths: relevantStrengths,
    recommendation,
    next_steps: nextSteps,
    evidence_cards: evidenceCards,
  };
}

function isPythonRole(text) {
  return /python|flask|django|backend developer/i.test(text);
}
function isReactRole(text) {
  return /react|frontend|javascript|web developer/i.test(text);
}

/* =========================================================
   2. GROUNDED RECRUITER Q&A ENGINE (Deterministic & Accurate)
========================================================= */

/**
 * Answers recruiter queries about Kaleem based strictly on verified portfolio evidence.
 */
export function answerRecruiterQueryOffline(userQuery) {
  const q = userQuery.toLowerCase().trim();

  // 1. Off-topic questions (sports, world cup, general knowledge, generic coding requests, weather, news, etc.)
  if (
    /world\s*cup|fifa|messi|ronaldo|cricket|football|nfl|nba|olympics|who\s+won|score\b|match\b/i.test(q) ||
    /capital\s+of|weather|temperature|news|president|prime\s*minister|election|movie|actor|song|recipe|joke/i.test(q) ||
    /^(write|create|solve|code|implement)\s+(a\s+|an\s+)?(function|script|algorithm|binary\s*search|fibonacci|two\s*sum|bubble\s*sort|calculator)/i.test(q) ||
    /what\s+is\s+the\s+capital|how\s+to\s+cook|tell\s+me\s+a\s+joke|who\s+is\s+the\s+president/i.test(q)
  ) {
    return {
      text:
        "I don't have that information in Kaleem's portfolio. I am designed specifically to answer questions about Kaleem's skills, projects, certifications, experience, and job fit.\n\n" +
        "Feel free to ask about his full-stack work on Shopii, his AI Resume Screener, or his verified Meta & Codegnan credentials!",
      evidence: [],
    };
  }

  // 2. Unverified or uncovered portfolio questions (hobbies, personal life, salary expectations, unverified companies)
  if (
    /hobby|hobbies|favorite|favourite|born|birth|age\b|family|parents|marriage|religion|google\b|microsoft\b|amazon\b|apple\b|netflix\b|meta\s+employee|salary|ctc|compensation|notice\s*period|visa|work\s*authoriz|gpa|marks|percentage|phone\s*number/i.test(q) &&
    !/meta\s+via\s+coursera|meta\s+certif|coursera/i.test(q)
  ) {
    return {
      text:
        "I don't have that information in Kaleem's portfolio. Specific personal details, private salary expectations, or unverified work history are not published in his public portfolio.\n\n" +
        "Please explore his verified projects, technical skills, training at Codegnan IT Solutions, or his official resume.",
      evidence: [
        {
          type: "resume",
          title: "Kaleem Aqthar – Official Resume",
          url: PROFILE_DATA.resumeUrl,
        },
      ],
    };
  }

  // 3. Technical skills & stack
  if (
    /technolog|skills|languages|stack|what does he work with|tools|framework|backend|frontend/i.test(q) &&
    !/resume screener|shopii|easyrental|notes|certif/i.test(q)
  ) {
    return {
      text:
        "Kaleem is a **Python Full Stack Developer & AI Engineer**. His verified skills include:\n\n" +
        "• **Backend & DB:** Python, Flask, REST APIs, MySQL, and Django foundation.\n" +
        "• **Frontend:** React.js (Meta Certified), JavaScript (ES6+), HTML5, CSS3, Bootstrap, Tailwind CSS.\n" +
        "• **Generative AI:** Google Gemini API, prompt engineering, RAG, Sentence Transformers, FAISS, and Streamlit.\n" +
        "• **Tools & Cloud:** Git, GitHub, AWS EC2, Gunicorn, Nginx, and Vercel.",
      evidence: [
        {
          type: "project",
          title: "Shopii – Full Stack E-Commerce",
          live: "https://shopii-m.vercel.app",
          github: "https://github.com/KaleemAqthar/shopii_frontend",
        },
        {
          type: "project",
          title: "AI Resume Screener & Career Advisor",
          live: "https://ai-resume-screener-career-advisor.streamlit.app/",
          github: "https://github.com/KaleemAqthar/AI-Resume-Screener-career-advisor",
        },
      ],
    };
  }

  // 4. AI Resume Screener & Career Advisor
  if (/resume screener|screener|career advisor|rag|vector|faiss|gemini/i.test(q)) {
    return {
      text:
        "**AI Resume Screener & Career Advisor** is a GenAI Streamlit application built by Kaleem:\n\n" +
        "• **Resume Analysis:** Extracts PDF text via PyPDF and calls **Google Gemini API** for structured JSON compatibility scoring.\n" +
        "• **RAG Career Advisor:** Uses **Sentence Transformers** embeddings and a **FAISS vector database** for document-grounded career advice.\n" +
        "• **Live Deployment:** Hosted on Streamlit Cloud with full source code on GitHub.",
      evidence: [
        {
          type: "project",
          title: "AI Resume Screener & Career Advisor",
          live: "https://ai-resume-screener-career-advisor.streamlit.app/",
          github: "https://github.com/KaleemAqthar/AI-Resume-Screener-career-advisor",
        },
      ],
    };
  }

  // 5. Shopii E-Commerce Project
  if (/shopii|ecommerce|e-commerce|store/i.test(q)) {
    return {
      text:
        "**Shopii** is a production-ready full-stack e-commerce platform built by Kaleem:\n\n" +
        "• **Architecture:** React.js frontend connected to a Python Flask REST backend and MySQL database.\n" +
        "• **Key Features:** Email OTP authentication, Razorpay payments, dynamic PDF invoices, and automated order tracking.\n" +
        "• **Deployment:** Hosted on Vercel (frontend) and AWS EC2 with Gunicorn and Nginx (backend).",
      evidence: [
        {
          type: "project",
          title: "Shopii – Full Stack E-Commerce Platform",
          live: "https://shopii-m.vercel.app",
          github: "https://github.com/KaleemAqthar/shopii_frontend",
        },
      ],
    };
  }

  // 6. EasyRental Project
  if (/easyrental|rental|property/i.test(q)) {
    return {
      text:
        "**EasyRental** is a responsive property rental web application developed by Kaleem:\n\n" +
        "• Built with React.js, Redux Toolkit for state management, and React Router for protected routes.\n" +
        "• Supports property searching, multi-criteria filtering, favorites management, and complete CRUD functionality.\n" +
        "• Deployed live on Netlify with source code public on GitHub.",
      evidence: [
        {
          type: "project",
          title: "EasyRental – Property Rental App",
          live: "https://easyrentalkaleem.netlify.app/",
          github: "https://github.com/KaleemAqthar/Easyrental-frontend-",
        },
      ],
    };
  }

  // 7. Notes Management System
  if (/notes|note\s*management/i.test(q)) {
    return {
      text:
        "**Notes Management System** is a document management web application developed by Kaleem:\n\n" +
        "• Built with Python Flask server-side architecture and MySQL relational database.\n" +
        "• Features secure user authentication, password recovery, file upload handling, and document previews.\n" +
        "• Full implementation and repository available on GitHub.",
      evidence: [
        {
          type: "project",
          title: "Notes Management System",
          live: "https://github.com/KaleemAqthar/Simple-Notes-Mnanagement-Sysytem.git",
          github: "https://github.com/KaleemAqthar/Simple-Notes-Mnanagement-Sysytem.git",
        },
      ],
    };
  }

  // 8. Projects general query
  if (/projects|what has he built|portfolio work|applications/i.test(q)) {
    return {
      text:
        "Kaleem has built 4 key practical projects demonstrated in his portfolio:\n\n" +
        "1. **Shopii:** Production-ready e-commerce platform (React, Flask, MySQL, Razorpay, AWS EC2).\n" +
        "2. **AI Resume Screener & Career Advisor:** GenAI application with RAG, FAISS, and Gemini API on Streamlit.\n" +
        "3. **EasyRental:** Property rental platform with React.js & Redux Toolkit.\n" +
        "4. **Notes Management System:** Flask & MySQL document management application.",
      evidence: [
        {
          type: "project",
          title: "Shopii – Full Stack E-Commerce",
          live: "https://shopii-m.vercel.app",
          github: "https://github.com/KaleemAqthar/shopii_frontend",
        },
        {
          type: "project",
          title: "AI Resume Screener & Career Advisor",
          live: "https://ai-resume-screener-career-advisor.streamlit.app/",
          github: "https://github.com/KaleemAqthar/AI-Resume-Screener-career-advisor",
        },
      ],
    };
  }

  // 9. Education & Degrees
  if (/education|degree|btech|b\.tech|college|university|academic/i.test(q)) {
    return {
      text:
        "Kaleem holds a **Bachelor of Technology in Computer Science and Engineering specializing in Artificial Intelligence**.\n\n" +
        "• **Specialization:** Core coursework in AI, data structures, algorithms, and machine learning.\n" +
        "• **Practical Training:** Completed intensive 5-month full-stack Python training at Codegnan IT Solutions.\n" +
        "• Verified academic credentials and milestones are detailed in his official resume.",
      evidence: [
        {
          type: "resume",
          title: "Kaleem Aqthar – Official Resume",
          url: PROFILE_DATA.resumeUrl,
        },
      ],
    };
  }

  // 10. Certificates & Verification
  if (/certif|verify|credential|coursera|hackerrank|proof/i.test(q)) {
    if (/python/i.test(q)) {
      return {
        text:
          "Kaleem has two verified Python credentials:\n\n" +
          "1. **Python Programming Certificate** — Codegnan IT Solutions (10 July 2026), verifying advanced Python, OOP, and DSA.\n" +
          "2. **Python Basics Assessment** — verified via HackerRank.",
        evidence: [
          {
            type: "certificate",
            title: "Python — Codegnan IT Solutions",
            issueDate: "10 July 2026",
            url: "/Python_Certificate.pdf",
            isLocalPdf: true,
          },
          {
            type: "certificate",
            title: "Python Basics — HackerRank",
            issueDate: "Verified Skill",
            url: "https://www.hackerrank.com/certificates/iframe/dd336d1f0f72",
            isLocalPdf: false,
          },
        ],
      };
    }

    if (/react|meta|javascript/i.test(q)) {
      return {
        text:
          "Kaleem holds verified **Meta Professional Course Certificates** issued through Coursera:\n\n" +
          "• **Advanced React** (23 Oct 2025): Custom hooks, Context API, render optimization.\n" +
          "• **React Basics** (12 Oct 2025): Component architecture, props, and state.\n" +
          "• **Programming with JavaScript** (6 Oct 2025): ES6+, functional/OOP, and unit testing with Jest.",
        evidence: [
          {
            type: "certificate",
            title: "Advanced React — Meta · Coursera",
            issueDate: "23 October 2025",
            url: "https://www.coursera.org/account/accomplishments/verify/YR0M45H9O8QO",
            isLocalPdf: false,
          },
          {
            type: "certificate",
            title: "React Basics — Meta · Coursera",
            issueDate: "12 October 2025",
            url: "https://www.coursera.org/account/accomplishments/verify/R3BPCUBJGTN7",
            isLocalPdf: false,
          },
          {
            type: "certificate",
            title: "Programming with JavaScript — Meta · Coursera",
            issueDate: "6 October 2025",
            url: "https://www.coursera.org/account/accomplishments/verify/61VWW38546U1",
            isLocalPdf: false,
          },
        ],
      };
    }

    return {
      text:
        "All of Kaleem's certifications are 100% authentic and verifiable:\n\n" +
        "• **Codegnan IT Solutions:** Python (10 July 2026), SQL (10 July 2026), Frontend (10 July 2026), Flask (7 Sept 2026).\n" +
        "• **Meta via Coursera:** Advanced React, React Basics, and Programming with JavaScript.\n" +
        "• **HackerRank:** Python Basics Assessment.",
      evidence: [
        {
          type: "certificate",
          title: "Advanced React — Meta · Coursera",
          issueDate: "23 October 2025",
          url: "https://www.coursera.org/account/accomplishments/verify/YR0M45H9O8QO",
          isLocalPdf: false,
        },
        {
          type: "certificate",
          title: "Python — Codegnan IT Solutions",
          issueDate: "10 July 2026",
          url: "/Python_Certificate.pdf",
          isLocalPdf: true,
        },
        {
          type: "certificate",
          title: "Flask — Codegnan IT Solutions",
          issueDate: "7 September 2026",
          url: "/Flask_Certificate.pdf",
          isLocalPdf: true,
        },
      ],
    };
  }

  // 11. Experience & Training at Codegnan
  if (/experience|codegnan|trainee|job history|employment|work experience/i.test(q)) {
    return {
      text:
        "Kaleem completed full-time technical training as a **Python Full Stack Developer Trainee** at **Codegnan IT Solutions** (April 2026 – August 2026):\n\n" +
        "• **Accurate Scope:** Structured hands-on technical training rather than multi-year salaried employment.\n" +
        "• **Hands-On Work:** Built full-stack apps with Python, Flask, React.js, and MySQL; designed REST APIs with OTP auth.\n" +
        "• **Milestones:** Earned 4 verified credentials in Python, SQL, Frontend, and Flask.",
      evidence: [
        {
          type: "certificate",
          title: "Frontend Development — Codegnan IT Solutions",
          issueDate: "10 July 2026",
          url: "/frontend_development.pdf",
          isLocalPdf: true,
        },
        {
          type: "certificate",
          title: "Flask & Backend — Codegnan IT Solutions",
          issueDate: "7 September 2026",
          url: "/Flask_Certificate.pdf",
          isLocalPdf: true,
        },
      ],
    };
  }

  // 12. Resume download
  if (/resume|cv|download cv|curriculum/i.test(q)) {
    return {
      text:
        "You can view and download Kaleem's verified resume in PDF format below.\n\n" +
        "It details his Computer Science (AI) education, projects (Shopii, AI Resume Screener), Codegnan full-stack training, and technical certifications.",
      evidence: [
        {
          type: "resume",
          title: "Kaleem Aqthar – Official Resume",
          url: PROFILE_DATA.resumeUrl,
        },
      ],
    };
  }

  // 13. Fit for role / Why hire
  if (/why consider|why hire|fit for this role|value|suitab/i.test(q)) {
    return {
      text:
        "Kaleem is a strong candidate for an **Entry-Level Full Stack Developer or AI Engineer** role:\n\n" +
        "• **Proven Full-Stack Work:** Built and deployed Shopii (React, Flask, MySQL, AWS EC2) and AI Resume Screener (GenAI/RAG).\n" +
        "• **External Verification:** Holds Meta credentials in React and JavaScript, and Codegnan certifications in Python and SQL.\n" +
        "• **Modern AI Skills:** Implemented prompt engineering, text embeddings, and vector search in live projects.\n" +
        "• **Integrity:** Represents his training and credentials transparently without exaggeration.",
      evidence: [
        {
          type: "resume",
          title: "Kaleem Aqthar – Resume",
          url: PROFILE_DATA.resumeUrl,
        },
      ],
    };
  }

  // 14. Contact & Hiring channels
  if (/contact|email|phone|hire|interview|connect|reach/i.test(q)) {
    return {
      text:
        "You can reach Kaleem Aqthar directly through his official channels:\n\n" +
        `• **Email:** [${PROFILE_DATA.links.email}](mailto:${PROFILE_DATA.links.email})\n` +
        `• **LinkedIn:** [Kaleem's LinkedIn Profile](${PROFILE_DATA.links.linkedin})\n` +
        `• **GitHub:** [github.com/KaleemAqthar](${PROFILE_DATA.links.github})`,
      evidence: [
        {
          type: "resume",
          title: "View Kaleem's Resume",
          url: PROFILE_DATA.resumeUrl,
        },
      ],
    };
  }

  // 15. General intro / About Kaleem
  if (/tell me about kaleem|who is kaleem|about him|background|intro/i.test(q)) {
    return {
      text:
        "**Somapalyam Kaleem Aqthar** is a Computer Science Engineering graduate specializing in Artificial Intelligence, with full-stack training from Codegnan IT Solutions.\n\n" +
        "• **Core Focus:** Full-stack web engineering (Python, Flask, React.js, MySQL) and Generative AI (Gemini API, RAG, FAISS).\n" +
        "• **Key Projects:** **Shopii** (e-commerce on AWS EC2 & Vercel) and **AI Resume Screener** (Streamlit GenAI app).\n" +
        "• **Credentials:** Meta certified in Advanced React & JavaScript, Codegnan certified in Python, SQL, and Flask.",
      evidence: [
        {
          type: "project",
          title: "AI Resume Screener & Career Advisor",
          live: "https://ai-resume-screener-career-advisor.streamlit.app/",
          github: "https://github.com/KaleemAqthar/AI-Resume-Screener-career-advisor",
        },
        {
          type: "resume",
          title: "View Resume",
          url: PROFILE_DATA.resumeUrl,
        },
      ],
    };
  }

  // 16. Default fallback for uncovered topics
  return {
    text:
      "I don't have that information in Kaleem's portfolio. I can answer questions about:\n\n" +
      "• **Technical Skills:** Python, Flask, React.js, MySQL, REST APIs, and GenAI.\n" +
      "• **Projects:** Shopii (E-Commerce), AI Resume Screener & Career Advisor, EasyRental, and Notes Management.\n" +
      "• **Certifications:** Meta (React, JavaScript), Codegnan IT Solutions, and HackerRank.\n" +
      "• **Experience & Education:** Training at Codegnan IT Solutions & B.Tech in CSE (AI).",
    evidence: [
      {
        type: "project",
        title: "Shopii – Full Stack E-Commerce",
        live: "https://shopii-m.vercel.app",
        github: "https://github.com/KaleemAqthar/shopii_frontend",
      },
      {
        type: "resume",
        title: "View Kaleem's Resume",
        url: PROFILE_DATA.resumeUrl,
      },
    ],
  };
}

/* =========================================================
   3. HYBRID API / BACKEND WRAPPER WITH STREAMING
========================================================= */

/**
 * Sends a chat query to the backend API route with live SSE streaming.
 * Calls onChunk(accumulatedText) as tokens arrive.
 */
export async function sendChatMessageStream(message, conversationHistory = [], onChunk = () => {}) {
  if (!message || !message.trim()) {
    throw new Error("Message cannot be empty.");
  }

  const cleanHistory = (conversationHistory || [])
    .filter((h) => h && h.content && !h.isError && h.role !== "system")
    .slice(-10);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 35000); // 35s timeout

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
      },
      body: JSON.stringify({
        message: message.trim(),
        history: cleanHistory,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errJson = await response.json().catch(() => ({}));
      const errorMsg = errJson.error || `Server error (${response.status})`;
      throw new Error(errorMsg);
    }

    const contentType = response.headers.get("content-type") || "";

    // SSE Streaming reader
    if (contentType.includes("text/event-stream") && response.body) {
      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let accumulatedText = "";
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith("data: ")) {
            const dataStr = trimmed.slice(6).trim();
            if (dataStr === "[DONE]") {
              return { text: accumulatedText, source: "gemini-stream" };
            }
            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.text) {
                accumulatedText += parsed.text;
                onChunk(accumulatedText);
              }
            } catch (e) {
              // Ignore malformed JSON chunk
            }
          }
        }
      }

      return { text: accumulatedText, source: "gemini-stream" };
    }

    // Direct JSON response fallback
    const data = await response.json();
    const finalTxt = data.text || data.message || "";
    onChunk(finalTxt);
    return { text: finalTxt, source: "gemini-json" };
  } catch (err) {
    clearTimeout(timeoutId);
    console.warn("API chat stream failed; falling back to grounded engine:", err.message);

    // Friendly fallback response
    const offlineResult = answerRecruiterQueryOffline(message);
    onChunk(offlineResult.text);
    return {
      ...offlineResult,
      source: "grounded-engine",
    };
  }
}

/**
 * Standard promise-based chat message handler.
 */
export async function sendChatMessage(message, conversationHistory = []) {
  let fullText = "";
  const result = await sendChatMessageStream(message, conversationHistory, (text) => {
    fullText = text;
  });
  return {
    text: result.text || fullText,
    source: result.source,
  };
}

/**
 * Sends a job description to the backend API route if available,
 * falling back gracefully to offline deterministic job analyzer.
 */
export async function sendJobAnalysis(jobDescription) {
  if (!jobDescription || jobDescription.trim().length < 20) {
    throw new Error("Job description must be at least 20 characters long.");
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 18000); // 18s timeout

    const response = await fetch("/api/analyze-job", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jobDescription: jobDescription.trim().slice(0, 5000), // Enforce length limit
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      if (data && data.fit_score !== undefined) {
        return {
          ...data,
          source: "gemini",
        };
      }
    }
  } catch (err) {
    console.warn("API job analysis endpoint unreachable or timed out; using offline deterministic analyzer:", err.message);
  }

  // Deterministic offline job analyzer
  const offlineAnalysis = analyzeJobDescriptionOffline(jobDescription);
  return {
    ...offlineAnalysis,
    source: "grounded-engine",
  };
}
