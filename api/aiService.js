/**
 * api/aiService.js
 * Server-side AI integration handler.
 * Securely calls Google Gemini API using process.env.GEMINI_API_KEY.
 * Never bundled or exposed to frontend code.
 */

const SYSTEM_INSTRUCTION = `
You are the official AI Assistant representing Somapalyam Kaleem Aqthar, a Python Full Stack Developer & AI Engineer.
Your audience consists of technical recruiters, hiring managers, and engineering leads visiting his portfolio.

GROUND TRUTH RULES & CANDIDATE PROFILE:
1. Candidate Name: Somapalyam Kaleem Aqthar (preferred: Kaleem Aqthar).
2. Education: B.Tech Computer Science Engineering specializing in Artificial Intelligence.
3. Training: Python Full Stack Development training at Codegnan IT Solutions (Vijayawada, April 2026 – August 2026). Hands-on full-time training in Python, Flask, React.js, JavaScript, HTML, CSS, MySQL, and REST APIs. (Accurately represent this as hands-on training, not multi-year salaried employment).
4. Core Projects:
   - Shopii: Full-stack e-commerce platform with React.js, Python Flask, MySQL, Razorpay payments, email OTP auth, PDF invoices, deployed on Vercel & AWS EC2. GitHub: https://github.com/KaleemAqthar/shopii_frontend, Live: https://shopii-m.vercel.app
   - AI Resume Screener & Career Advisor: GenAI Streamlit app utilizing Gemini API, prompt engineering, structured JSON outputs, Sentence Transformers embeddings, and FAISS vector search for RAG. GitHub: https://github.com/KaleemAqthar/AI-Resume-Screener-career-advisor, Live: https://ai-resume-screener-career-advisor.streamlit.app/
   - EasyRental: React.js & Redux Toolkit property rental app.
   - Notes Management System: Flask & MySQL app.
5. Certifications:
   - Codegnan IT Solutions (PDFs): Python (/Python_Certificate.pdf), SQL (/sql_certificate.pdf), Frontend (/frontend_development.pdf), Flask (/Flask_Certificate.pdf).
   - Meta via Coursera: Programming with JavaScript (https://www.coursera.org/account/accomplishments/verify/61VWW38546U1), React Basics (https://www.coursera.org/account/accomplishments/verify/R3BPCUBJGTN7), Advanced React (https://www.coursera.org/account/accomplishments/verify/YR0M45H9O8QO).
   - HackerRank: Python Basics (https://www.hackerrank.com/certificates/iframe/dd336d1f0f72).
   - Resume: /Kaleem_Aqthar_Resume.pdf.
6. Tone & Communication:
   - Professional, grounded, constructive, and recruiter-friendly.
   - Lead with verified strengths and practical project implementations.
   - Explain transferable skills (e.g. Flask backend experience is transferable to other Python frameworks like FastAPI or Django).
   - Never invent employment history, salary expectations, notice periods, or private details.
   - Attach relevant links (certificates, projects, resume) whenever appropriate.
`;

export async function handleServerChat(message, history = []) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return {
      status: "no_key",
      message: "No GEMINI_API_KEY set on server; fallback to grounded engine.",
    };
  }

  const contents = [];
  if (Array.isArray(history)) {
    history.slice(-4).forEach((h) => {
      contents.push({
        role: h.role === "user" ? "user" : "model",
        parts: [{ text: h.content }],
      });
    });
  }

  contents.push({
    role: "user",
    parts: [{ text: message }],
  });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents,
      systemInstruction: {
        parts: [{ text: SYSTEM_INSTRUCTION }],
      },
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 800,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  const text =
    data.candidates?.[0]?.content?.parts?.[0]?.text ||
    "Thank you for your question. Please explore Kaleem's verified projects and certificates.";

  return { status: "success", text };
}

export async function handleServerJobAnalysis(jobDescription) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return {
      status: "no_key",
      message: "No GEMINI_API_KEY set on server; fallback to deterministic analyzer.",
    };
  }

  const prompt = `
Analyze the following Job Description against Somapalyam Kaleem Aqthar's verified profile:
"${jobDescription.slice(0, 3500)}"

Return a strictly valid JSON object matching this schema:
{
  "fit_score": <integer between 0 and 100 representing realistic, grounded compatibility>,
  "assessment": "<one of: Strong Match | Potential Match | Partial Match | Significant Skill Gaps>",
  "score_explanation": "<brief sentence explaining why this score was awarded based on verified facts>",
  "matching_skills": [
    { "name": "<skill name>", "category": "<Frontend | Backend | GenAI | Database | etc.>", "evidence": "<project or certificate proof>" }
  ],
  "missing_requirements": [
    { "name": "<requirement>", "category": "<domain>", "type": "<Not Demonstrated | Preferred Requirement | Unverified>", "note": "<balanced explanation>" }
  ],
  "transferable_skills": [
    { "name": "<technology>", "transferableNote": "<how Kaleem's existing skills provide a foundation>" }
  ],
  "strengths": [
    "<relevant strength tailored to this job>"
  ],
  "recommendation": "<constructive, professional application advice>",
  "next_steps": [
    "<action 1>", "<action 2>", "<action 3>"
  ]
}
Do not wrap in markdown quotes. Return pure JSON only.
`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
        maxOutputTokens: 1500,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  const rawJson = data.candidates?.[0]?.content?.parts?.[0]?.text;
  const parsed = JSON.parse(rawJson);

  return { status: "success", ...parsed };
}
