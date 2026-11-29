import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <div className="section-divider">
          <div className="section-divider-line" />

          <span className="section-divider-label">
            My Skills
          </span>

          <div className="section-divider-line" />
        </div>

        <div className="skills-heading-area">
          <span className="skills-mini-label">
            TECH STACK
          </span>

          <h2 className="skills-title">
            Tools I Build With
          </h2>

          <p className="skills-description">
            From full-stack development to Generative AI, I use modern
            technologies to build responsive web applications and
            intelligent, AI-powered solutions.
          </p>
        </div>

        <div className="skills-pills">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <div
                key={skill.name}
                className="skill-pill"
                title={skill.name}
              >
                <Icon
                  size={16}
                  className="skill-pill-icon"
                  style={{ color: skill.color }}
                  aria-hidden="true"
                />

                <span className="skill-pill-name">
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
