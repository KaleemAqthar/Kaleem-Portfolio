import LogoLoop from "../components/ui/LogoLoop";
import { skills } from "../data/skills";
import "./SkillsMarquee.css";

const rows = [0, 1].map((row) =>
  skills.filter((_, index) => index % 2 === row),
);

function renderSkill({ name, icon: Icon, color }) {
  return (
    <span className="skills-marquee-skill">
      <Icon size={18} aria-hidden="true" style={{ color: color === "#FFFFFF" ? undefined : color }} />
      <span>{name}</span>
    </span>
  );
}

export default function SkillsMarquee() {
  return (
    <section className="skills-marquee" aria-label="Skills">
      {rows.map((items, index) => (
        <LogoLoop
          key={index}
          logos={items}
          renderItem={renderSkill}
          ariaLabel={`Skills row ${index + 1}`}
          direction="left"
          speed={60}
          gap={16}
          logoHeight={18}
          layout="line"
          pauseOnHover={false}
          draggable={false}
          intro={false}
        />
      ))}
    </section>
  );
}
