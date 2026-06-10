import { Award, BookOpen, Scroll } from "lucide-react";

function ResearchAchievements({ data }) {
  return (
    <section id="research" className="section-research">
      <div className="section-header reveal">
        <div className="section-label">Scholarly Work</div>
        <h2>Research, achievements and certifications</h2>
      </div>

      <div className="rac-grid">
        <article className="rac-card reveal">
          <div className="rac-card-title">
            <BookOpen size={18} /> Research
          </div>
          <ul>
            {data.research.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="rac-card reveal">
          <div className="rac-card-title">
            <Award size={18} /> Achievements
          </div>
          <div className="achievement-list">
            {data.achievements.map((item) => (
              <div key={item.title} className="achievement-item">
                <span className="achievement-medal">{item.medal}</span>
                <p>{item.title}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="rac-card reveal">
          <div className="rac-card-title">
            <Scroll size={18} /> Certifications
          </div>

          <div className="certifications-row">
            {data.certifications.map((item) => (
              <a
                key={item.title}
                className="certification-link"
                href={item.link || item.img}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${item.title}`}
              >
                {item.title}
              </a>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

export default ResearchAchievements;
