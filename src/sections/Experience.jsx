import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Check,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";


/* =========================================================
   EXPERIENCE DATA
========================================================= */

const experiences = [
  {
    id: 1,

    role: "Python Full Stack Developer Trainee",

    company: "Codegnan IT Solutions",

    location: "Vijayawada, Andhra Pradesh",

    duration: "April 2026 – August 2026",

    description:
      "Completed hands-on training in full-stack web development, gaining practical experience across frontend development, backend development, databases, REST APIs, debugging, and version control.",

    responsibilities: [
      "Developed full-stack web applications using Python, Flask, React.js, JavaScript, HTML, CSS, and MySQL.",

      "Built and integrated REST APIs for reliable communication between frontend applications and backend services.",

      "Worked with authentication, database operations, API integration, responsive interfaces, and application debugging.",

      "Used Git and GitHub for version control, source-code management, and maintaining project repositories.",
    ],
  },
];


/* =========================================================
   EXPERIENCE COMPONENT
========================================================= */

function Experience() {
  return (
    <section
      id="experience"
      className="experience-section"
    >
      <div className="experience-container">


        {/* =================================================
            SECTION DIVIDER
        ================================================= */}

        <div className="section-divider">

          <div className="section-divider-line"></div>

          <span className="section-divider-label">
            Experience
          </span>

          <div className="section-divider-line"></div>

        </div>


        {/* =================================================
            SECTION HEADING + EXPLORE ACTION
        ================================================= */}

        <div className="experience-header-flex">

          <div className="experience-heading-content">

            <h2>
              Work &amp; Training Experience
            </h2>

            <p>
              Practical development experience supported by
              hands-on training and technical projects.
            </p>

          </div>

          <div className="experience-explore-action">

            <Link
              to="/explore"
              className="explore-work-btn"
              aria-label="Explore my learning journey and verified credentials"
            >
              <span>Explore My Work</span>
              <ArrowRight size={15} />
            </Link>

          </div>

        </div>


        {/* =================================================
            EXPERIENCE CARDS
        ================================================= */}

        <div className="experience-cards">

          {experiences.map((experience) => (

            <article
              className="experience-card"
              key={experience.id}
            >


              {/* ===========================================
                  EXPERIENCE HEADER
              =========================================== */}

              <div className="experience-top">

                <div className="experience-icon">

                  <BriefcaseBusiness size={23} />

                </div>


                <div className="experience-title">

                  <h3>
                    {experience.role}
                  </h3>

                  <h4>
                    {experience.company}
                  </h4>

                </div>

              </div>


              {/* ===========================================
                  DATE + LOCATION
              =========================================== */}

              <div className="experience-meta">

                <span>

                  <CalendarDays size={15} />

                  {experience.duration}

                </span>


                <span>

                  <MapPin size={15} />

                  {experience.location}

                </span>

              </div>


              {/* ===========================================
                  DESCRIPTION
              =========================================== */}

              <p className="experience-description">
                {experience.description}
              </p>


              {/* ===========================================
                  RESPONSIBILITIES
              =========================================== */}

              <ul className="experience-list">

                {experience.responsibilities.map(
                  (responsibility, index) => (

                    <li
                      key={`${experience.id}-${index}`}
                    >

                      <Check size={16} />

                      <span>
                        {responsibility}
                      </span>

                    </li>

                  )
                )}

              </ul>

            </article>

          ))}

        </div>

      </div>
    </section>
  );
}


export default Experience;