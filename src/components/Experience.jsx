import { Briefcase, CheckCircle2 } from "lucide-react";
import * as Icons from "lucide-react";

function Experience({ experience }) {
  const iconMap = {
    Briefcase: Icons.Briefcase,
    Microscope: Icons.Microscope,
    HeartPulse: Icons.HeartPulse,
    Beaker: Icons.Beaker,
  };

  return (
    <section id="experience" className="section-experience">
      <div className="section-header reveal">
        <div className="section-label">Experience</div>
        <h2>Professional roles and projects</h2>
      </div>

      <div className="experience-grid">
        {experience.map((item) => {
          const Icon = iconMap[item.icon] || Briefcase;
          return (
            <article key={item.role} className="experience-card reveal">
              <div className="experience-card-top">
                <span className="experience-icon">
                  <Icon size={20} />
                </span>
                <div>
                  <h3>{item.role}</h3>
                  <p className="experience-org">{item.org}</p>
                </div>
              </div>
              <div className="experience-period-row">
                <span className="experience-period">{item.period}</span>
                {item.certificate && (
                  <a
                    className="experience-certificate"
                    href={item.certificate}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Certificate
                  </a>
                )}
              </div>
              <ul className="experience-points">
                {item.points.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={14} />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Experience;
