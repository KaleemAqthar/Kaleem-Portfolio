


import {
  ArrowUpRight,
} from "lucide-react";

import {
  FaGithub,
} from "react-icons/fa";

const projects = [

  {
    title: "AI Resume Screener & Career Advisor",

    year: "2026",

    description:
      "A Generative AI-powered application that analyzes resumes against job descriptions to generate a compatibility score, identify matching and missing skills, highlight candidate strengths, and provide actionable improvement suggestions. Features a document-grounded Career Advisor using Retrieval-Augmented Generation (RAG), Sentence Transformers embeddings, FAISS vector search, Gemini API integration, PDF text extraction, and structured JSON outputs. Built with Streamlit to deliver an interactive resume analysis and career guidance experience.",

    note: 'Click "Yes, get this app back up!" to start the app.',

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

    github:
      "https://github.com/KaleemAqthar/AI-Resume-Screener-career-advisor",

    live:
      "https://ai-resume-screener-career-advisor.streamlit.app/",
  },

  {
    title: "Shopii – Full Stack E-Commerce Platform",

    year: "2026",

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

    github:
      "https://github.com/KaleemAqthar/shopii_frontend",

    live:
      "https://shopii-m.vercel.app",
  },
  {
    title: "EasyRental – Property Rental Web Application",

    year: "2026",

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

    github:
      "https://github.com/KaleemAqthar/Easyrental-frontend-",

    live:
      "https://easyrentalkaleem.netlify.app/",
  },


  {
    title:
      "Notes Management System",

    year: "2026",

    description:
      "A Flask-based notes management application supporting notes, file uploads, searching, file previews, authentication and password recovery.",

    technologies: [
      "Python",
      "Flask",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],

    github:
      "https://github.com/KaleemAqthar/Simple-Notes-Mnanagement-Sysytem.git",

    live: "https://github.com/KaleemAqthar/Simple-Notes-Mnanagement-Sysytem.git",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative px-5 py-28"
    >

      <div className="mx-auto max-w-5xl">

        <div
          className="
            mb-8
            flex
            items-center
            gap-5
          "
        >
          <div className="h-px flex-1 bg-white/10" />

          <span
            className="
              whitespace-nowrap
              rounded-full
              bg-neutral-200
              px-7
              py-3
              font-semibold
              text-black
            "
          >
            My Projects
          </span>

          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="mb-14 text-center">

          <h2
            className="
              text-4xl
              font-bold
              tracking-[-0.04em]
              md:text-6xl
            "
          >
            Check out my latest work
          </h2>

          <p
            className="
              mx-auto
              mt-5
              max-w-2xl
              text-base
              leading-8
              text-neutral-400
              md:text-lg
            "
          >
            I've built a range of full-stack projects, combining responsive frontend interfaces, scalable backend systems, REST APIs, and databases to create complete, real-world web applications. Here are a few of my favorites.

          </p>

        </div>

        <div
          className="
            grid
            grid-cols-1
            gap-6
            md:grid-cols-2
          "
        >

          {projects.map(
            (project) => (
              <article
                key={project.title}
                className="
                  group
                  flex
                  min-h-[430px]
                  flex-col
                  rounded-3xl
                  border
                  border-neutral-200/80
                  bg-white/85
                  text-neutral-900
                  p-7
                  shadow-sm
                  transition
                  duration-300
                  hover:-translate-y-1
                  hover:border-purple-500/40
                  hover:shadow-md
                  dark:border-[#262626]
                  dark:bg-[#121212]/80
                  dark:text-white
                  dark:shadow-none
                  dark:hover:border-purple-500/40
                  dark:hover:bg-[#181818]
                "
              >

                <div
                  className="
                    flex
                    items-start
                    justify-between
                    gap-4
                  "
                >

                  <h3
                    className="
                      max-w-[85%]
                      text-xl
                      font-semibold
                      leading-snug
                      text-neutral-900
                      dark:text-white
                      md:text-2xl
                    "
                  >
                    {project.title}
                  </h3>

                  <a
                    href={
                      project.live
                    }
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open live demo of ${project.title}`}
                  >
                    <ArrowUpRight
                      className="
                        text-neutral-400
                        transition
                        group-hover:text-purple-600
                        dark:group-hover:text-purple-400
                      "
                      size={24}
                    />
                  </a>

                </div>

                <p className="mt-2 text-lg text-neutral-500 dark:text-neutral-400">
                  {project.year}
                </p>

                <p
                  className="
                    mt-6
                    leading-7
                    text-neutral-600
                    dark:text-neutral-300
                  "
                >
                  {
                    project.description
                  }
                </p>

                {project.note && (
                  <p className="mt-3.5 flex items-center gap-2 text-xs sm:text-sm font-medium text-amber-600 dark:text-amber-400">
                    <span className="inline-flex items-center px-1.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider rounded border border-amber-500/30 bg-amber-500/10">
                      Note
                    </span>
                    <span>{project.note}</span>
                  </p>
                )}

                <div className="mt-auto pt-8">

                  <div className="flex flex-wrap gap-2">

                    {project.technologies.map(
                      (technology) => (
                        <span
                          key={
                            technology
                          }
                          className="
                            rounded-xl
                            border
                            border-neutral-200/80
                            bg-neutral-100/70
                            px-3
                            py-1.5
                            text-sm
                            font-medium
                            text-neutral-700
                            dark:border-white/10
                            dark:bg-white/[0.04]
                            dark:text-neutral-300
                          "
                        >
                          {
                            technology
                          }
                        </span>
                      )
                    )}

                  </div>

                  <div
                    className="
                      mt-5
                      flex
                      flex-wrap
                      gap-3
                    "
                  >

                    {project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="
                          inline-flex
                          items-center
                          gap-2
                          rounded-xl
                          bg-purple-600
                          hover:bg-purple-700
                          px-4.5
                          py-2.5
                          text-sm
                          font-semibold
                          text-white
                          shadow-sm
                          transition
                          hover:shadow-purple-500/25
                        "
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={16} />
                      </a>
                    )}

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        border
                        border-neutral-300/80
                        bg-neutral-100/80
                        hover:bg-neutral-200/80
                        text-neutral-800
                        dark:border-white/10
                        dark:bg-white/[0.05]
                        dark:hover:bg-white/10
                        dark:text-neutral-200
                        px-4.5
                        py-2.5
                        text-sm
                        font-semibold
                        transition
                      "
                    >
                      <FaGithub size={17} />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}