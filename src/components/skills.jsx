import { skills } from "../data/skills";

function Skills() {

  return (
    <section id="skills" className="section skills-section">

      <div className="section-title center">

        <span>02 — SKILLS</span>

        <h2>
          My technology
          <strong> stack.</strong>
        </h2>

      </div>


      <div className="skills-wrapper">

        {skills.map((skill, index) => (

          <div
            className="skill-card"
            key={skill.name}
            style={{
              animationDelay: `${index * 0.08}s`
            }}
          >

            <div className="skill-number">
              {(index + 1).toString().padStart(2, "0")}
            </div>

            <h3>
              {skill.name}
            </h3>

            <span>
              {skill.category}
            </span>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Skills;