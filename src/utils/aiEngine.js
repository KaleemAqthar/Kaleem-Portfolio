/**
 * aiEngine.js
 * Intelligent grounded query engine and job description analyzer for Kaleem's AI Assistant.
 * Built to provide evidence-based, recruiter-friendly answers grounded strictly in PROFILE_DATA.
 */

import { PROFILE_DATA } from "../data/profileKnowledgeBase";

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

  // 1. Technical skills & technologies
  if (
    /technolog|skills|languages|stack|what does he work with|tools|framework/i.test(q) &&
    !/resume screener|shopii|certif/i.test(q)
  ) {
    return {
      text:
        "Kaleem is a **Python Full Stack Developer & AI Engineer**. His demonstrated technical skill set includes:\n\n" +
        "• **Backend & Languages:** Python, Flask, REST APIs, MySQL, and academic familiarity with Django.\n" +
        "• **Frontend Development:** React.js, JavaScript (ES6+), HTML5, CSS3, Bootstrap, and Tailwind CSS.\n" +
        "• **Generative AI & LLMs:** Google Gemini API integration, prompt engineering, RAG (Retrieval-Augmented Generation), Sentence Transformers, text embeddings, FAISS vector search, and Streamlit.\n" +
        "• **Tools & Deployment:** Git, GitHub, AWS EC2, Gunicorn, Nginx, and Vercel.\n\n" +
        "Technologies used in his core projects (like Shopii and the AI Resume Screener) represent hands-on implementation, backed by official certifications.",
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

  // 2. AI Resume Screener & Career Advisor
  if (/resume screener|screener|career advisor|rag|vector|faiss|gemini/i.test(q)) {
    return {
      text:
        "Kaleem developed the **AI Resume Screener & Career Advisor**, a GenAI application built with Python and Streamlit:\n\n" +
        "• **Architecture & Workflow:** The app extracts text from resume PDFs using PyPDF, compares candidate profiles against job requirements, and interfaces with the **Google Gemini API** to output structured JSON.\n" +
        "• **Analysis Engine:** Generates an automated compatibility fit score, highlights matching and missing skills, identifies candidate strengths, and produces three actionable improvement tips.\n" +
        "• **RAG Career Advisor:** Uses **Sentence Transformers** to generate semantic embeddings and **FAISS (Facebook AI Similarity Search)** to index career guidance knowledge, enabling document-grounded, context-aware advice.\n" +
        "• **Deployment:** Deployed live on Streamlit Cloud with source code public on GitHub.\n\n" +
        "*(Note: When launching on Streamlit, click 'Yes, get this app back up!' if the container has gone to sleep).* ",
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

  // 3. Shopii E-Commerce Project
  if (/shopii|ecommerce|e-commerce|store/i.test(q)) {
    return {
      text:
        "**Shopii** is a production-ready, full-stack e-commerce web platform developed by Kaleem:\n\n" +
        "• **Frontend:** Responsive React.js client styled with Bootstrap and modern CSS, featuring dynamic product browsing, search, multi-criteria filtering, and shopping cart state management.\n" +
        "• **Backend & Database:** Python Flask RESTful API service connected to a relational MySQL database.\n" +
        "• **Key Features:** Secure authentication with email OTP verification, Razorpay payment gateway integration, automated order tracking, dynamic PDF invoice generation, automated email notifications, and an admin inventory management dashboard.\n" +
        "• **Deployment:** Frontend hosted on Vercel, and backend deployed on an AWS EC2 instance running Gunicorn and Nginx.",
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

  // 4. Certificates & Verification
  if (/certif|verify|credential|coursera|hackerrank|proof/i.test(q)) {
    // Specific certificate checks
    if (/python/i.test(q)) {
      return {
        text:
          "Kaleem has two verified Python credentials:\n\n" +
          "1. **Python Programming Certificate** — issued by **Codegnan IT Solutions** on 10 July 2026, verifying advanced Python concepts, OOP, DSA, and problem-solving.\n" +
          "2. **Python Basics Assessment** — verified via **HackerRank**.",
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
          "1. **Advanced React** (issued 23 October 2025, approx. 26 hours) — covering custom hooks, Context API, render optimization, and testing.\n" +
          "2. **React Basics** (issued 12 October 2025, approx. 29 hours) — component architecture, state management, and props.\n" +
          "3. **Programming with JavaScript** (issued 6 October 2025, approx. 47 hours) — ES6+, functional and OOP paradigms, unit testing with Jest.",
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

    if (/flask/i.test(q)) {
      return {
        text:
          "Kaleem holds a **Flask & Backend Development Certificate** issued by **Codegnan IT Solutions** on 7 September 2026. It verifies his hands-on training in REST API development, request handling, user authentication, and relational database integration.",
        evidence: [
          {
            type: "certificate",
            title: "Flask & Backend Development — Codegnan IT Solutions",
            issueDate: "7 September 2026",
            url: "/Flask_Certificate.pdf",
            isLocalPdf: true,
          },
        ],
      };
    }

    if (/sql|mysql|database/i.test(q)) {
      return {
        text:
          "Kaleem holds a **SQL & Database Management Certificate** issued by **Codegnan IT Solutions** on 10 July 2026, validating relational schema design, complex JOINs, data integrity, and indexing in MySQL.",
        evidence: [
          {
            type: "certificate",
            title: "SQL & Database Management — Codegnan IT Solutions",
            issueDate: "10 July 2026",
            url: "/sql_certificate.pdf",
            isLocalPdf: true,
          },
        ],
      };
    }

    // General certificates response
    return {
      text:
        "All of Kaleem's certifications are 100% authentic and verifiable:\n\n" +
        "• **Codegnan IT Solutions (PDFs):**\n" +
        "  - Python Programming (10 July 2026)\n" +
        "  - SQL & Database Management (10 July 2026)\n" +
        "  - Frontend Development (10 July 2026)\n" +
        "  - Flask & Backend Development (7 September 2026)\n\n" +
        "• **Meta via Coursera:**\n" +
        "  - Advanced React (23 October 2025)\n" +
        "  - React Basics (12 October 2025)\n" +
        "  - Programming with JavaScript (6 October 2025)\n\n" +
        "• **HackerRank:** Python Basics Assessment\n\n" +
        "Click any card below to view or verify the original credential.",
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

  // 5. Experience / Codegnan Training
  if (/experience|codegnan|trainee|job history|employment|work experience/i.test(q)) {
    return {
      text:
        "Kaleem completed intensive hands-on technical training as a **Python Full Stack Developer Trainee** at **Codegnan IT Solutions** (Vijayawada, Andhra Pradesh) from **April 2026 to August 2026**.\n\n" +
        "• **Nature of Experience:** To represent his profile accurately, this was a structured, full-time technical training program rather than salaried multi-year industry employment.\n" +
        "• **Practical Work:** During this training, he developed full-stack web applications using Python, Flask, React.js, JavaScript, and MySQL, designed REST APIs, implemented authentication and email OTP systems, and managed version control with Git and GitHub.\n" +
        "• **Outcome:** He successfully earned four technical milestone certifications in Python, SQL, Frontend, and Flask.",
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

  // 6. Resume
  if (/resume|cv|download cv|curriculum/i.test(q)) {
    return {
      text:
        "You can view and download Kaleem's complete, verified resume in PDF format using the link below. It details his education in Computer Science (Artificial Intelligence), hands-on full-stack projects, training at Codegnan IT Solutions, technical skills, and certifications.",
      evidence: [
        {
          type: "resume",
          title: "Kaleem Aqthar – Official Resume",
          url: PROFILE_DATA.resumeUrl,
        },
      ],
    };
  }

  // 7. Generative AI experience specifically
  if (/genai|generative ai|llm|rag|prompt engineering/i.test(q)) {
    return {
      text:
        "Kaleem has practical hands-on experience in Generative AI demonstrated through his **AI Resume Screener & Career Advisor** project:\n\n" +
        "• **Model Integration:** Connected Google Gemini API for intelligent resume parsing and job description matching.\n" +
        "• **Prompt Engineering & Structured Outputs:** Engineered prompt templates that reliably return structured JSON schema outputs for fit scores, skill matrices, and suggestions.\n" +
        "• **Retrieval-Augmented Generation (RAG):** Built a Career Advisor chatbot that combines **Sentence Transformers** text embeddings with a **FAISS vector database** to retrieve grounded context from career documentation.\n" +
        "• **Distinction:** This is demonstrated personal and technical project experience, distinguishing it from salaried enterprise AI deployment.",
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

  // 8. Why consider / fit for entry level role
  if (/why consider|why hire|fit for this role|value|suitab/i.test(q)) {
    return {
      text:
        "Kaleem is a strong candidate for an **Entry-Level Full Stack Developer or AI Engineer** role for several documented reasons:\n\n" +
        "1. **Proven Full-Stack Capability:** Rather than just theoretical knowledge, he has built and deployed complete applications (e.g. Shopii with React, Flask, MySQL, Razorpay, AWS EC2; AI Resume Screener with RAG & Gemini).\n" +
        "2. **Verified Competency:** He holds external credentials from Meta (Advanced React, React Basics, JavaScript) and Codegnan IT Solutions (Python, SQL, Frontend, Flask).\n" +
        "3. **Modern AI Acumen:** He understands modern GenAI workflows—including prompt engineering, embeddings, and vector search—enabling him to contribute to AI-enhanced web products.\n" +
        "4. **Honest & Grounded:** He represents his training and experience transparently without exaggeration, showing professionalism and integrity.",
      evidence: [
        {
          type: "resume",
          title: "Kaleem Aqthar – Resume",
          url: PROFILE_DATA.resumeUrl,
        },
      ],
    };
  }

  // 9. Contact / Hiring / Email
  if (/contact|email|phone|hire|interview|connect|reach/i.test(q)) {
    return {
      text:
        "You can reach Kaleem Aqthar directly through the following channels:\n\n" +
        `• **Email:** [${PROFILE_DATA.links.email}](mailto:${PROFILE_DATA.links.email})\n` +
        `• **LinkedIn:** [Kaleem's LinkedIn Profile](${PROFILE_DATA.links.linkedin})\n` +
        `• **GitHub:** [github.com/KaleemAqthar](${PROFILE_DATA.links.github})\n` +
        "• **Book a Call:** You can also use the '/book-call' or '/contact-me' pages on this portfolio.",
      evidence: [
        {
          type: "resume",
          title: "View Kaleem's Resume",
          url: PROFILE_DATA.resumeUrl,
        },
      ],
    };
  }

  // 10. Private / Undocumented claims (Salary, Notice period, GPA, Work Authorization, etc.)
  if (/salary|ctc|compensation|notice period|visa|work authoriz|gpa|marks|percentage|phone number/i.test(q)) {
    return {
      text:
        "Specific details regarding salary expectations, exact notice periods, academic marks, or personal work authorization are not published in this public portfolio. \n\n" +
        "For candidate discussions or formal inquiries, please contact Kaleem directly via [LinkedIn](" +
        PROFILE_DATA.links.linkedin +
        ") or [email](mailto:" +
        PROFILE_DATA.links.email +
        "), or view his official resume.",
      evidence: [
        {
          type: "resume",
          title: "View Kaleem's Resume",
          url: PROFILE_DATA.resumeUrl,
        },
      ],
    };
  }

  // 11. General about Kaleem
  if (/tell me about kaleem|who is kaleem|about him|background|intro/i.test(q)) {
    return {
      text:
        "**Somapalyam Kaleem Aqthar** is a Computer Science Engineering graduate specializing in Artificial Intelligence, with hands-on full-stack training in Python and React from Codegnan IT Solutions.\n\n" +
        "He builds end-to-end web applications and AI-powered solutions combining:\n" +
        "• **Full-stack web technologies:** Python, Flask, React.js, JavaScript, MySQL, and REST APIs.\n" +
        "• **Generative AI workflows:** Gemini API integration, prompt engineering, Sentence Transformers, and FAISS vector search.\n\n" +
        "His portfolio features deployed projects such as **Shopii** (an e-commerce platform on AWS EC2 & Vercel) and the **AI Resume Screener & Career Advisor** (a live GenAI app on Streamlit).",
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

  // Fallback for other queries
  return {
    text:
      "I can provide grounded information about Kaleem's technical skills, full-stack projects (Shopii, EasyRental), Generative AI application (AI Resume Screener), Codegnan IT Solutions training, and verified Meta/HackerRank certifications.\n\n" +
      "You can also paste a job description by clicking **'Analyze a Job Description'** to receive a detailed compatibility assessment!",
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

/* =========================================================
   3. HYBRID API / BACKEND WRAPPER
========================================================= */

/**
 * Sends a chat query to the backend API route if available,
 * falling back gracefully to offline grounded analysis.
 */
export async function sendChatMessage(message, conversationHistory = []) {
  if (!message || !message.trim()) {
    throw new Error("Message cannot be empty.");
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000); // 12s timeout

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: message.trim(),
        history: conversationHistory.slice(-6), // Send last 6 turns
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      if (data && data.text) {
        return {
          text: data.text,
          evidence: data.evidence || [],
          source: "gemini",
        };
      }
    }
  } catch (err) {
    console.warn("API chat endpoint unreachable or timed out; using grounded offline engine:", err.message);
  }

  // Graceful grounded offline engine
  const offlineResult = answerRecruiterQueryOffline(message);
  return {
    ...offlineResult,
    source: "grounded-engine",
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
