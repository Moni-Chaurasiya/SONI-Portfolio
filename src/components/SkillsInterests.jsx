import * as Icons from "lucide-react";

const iconMap = {
  BookOpen: Icons.BookOpen,
  Beaker: Icons.Beaker,
  Microscope: Icons.Microscope,
  Video: Icons.Video,
  MessageCircle: Icons.MessageCircle,
  Cpu: Icons.Cpu,
  TrendingUp: Icons.TrendingUp,
  Activity: Icons.Activity,
  Feather: Icons.Feather,
  DNA: Icons.Dna,
};

function SkillsInterests({ data }) {
  return (
    <section id="skills" className="section-skills">
      <div className="section-header reveal">
        <div className="section-label">Capabilities</div>
        <h2>Skills and research interests</h2>
      </div>

      <div className="skills-grid reveal">
        {data.skills.map((skill) => {
          const Icon = iconMap[skill.icon] || Icons.Star;
          return (
            <div key={skill.label} className="skill-card">
              <span className="skill-icon">
                <Icon size={20} />
              </span>
              <span>{skill.label}</span>
            </div>
          );
        })}
      </div>

      {data.skillCategories && (
        <div className="skill-categories reveal">
          {data.skillCategories.map((category) => (
            <article key={category.title} className="skill-category-card">
              <h3>{category.title}</h3>
              <ul>
                {category.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}

      <div className="interests-grid">
        {data.researchInterests.map((item) => {
          const Icon = iconMap[item.icon] || Icons.Circle;
          return (
            <article key={item.title} className="interest-card reveal">
              <div
                className="interest-image"
                style={{ backgroundImage: `url(${item.img})` }}
              >
                <span className="interest-icon">
                  <Icon size={18} />
                </span>
              </div>
              <div className="interest-copy">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default SkillsInterests;
