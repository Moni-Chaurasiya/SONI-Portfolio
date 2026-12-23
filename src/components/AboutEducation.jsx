import { BookOpen, GraduationCap } from "lucide-react";

function AboutEducation({ data }) {
  return (
    <section id="about" className="section-about">
      <div className="section-header reveal">
        <div className="section-label">About</div>
        <h2>Biology and Science educator with research depth</h2>
      </div>

      <div className="about-grid">
        <div className="about-panel reveal">
          <div className="about-card">
            <img src={data.aboutImage} alt="About Soni" />
          </div>
          <div className="about-copy">
            <p className="about-intro">{data.about[1]}</p>
            <p>{data.about[2]}</p>
            <div className="about-meta">
              <div>
                <BookOpen size={18} />
                <span>Research-led teaching</span>
              </div>
              <div>
                <GraduationCap size={18} />
                <span>Experienced educator</span>
              </div>
            </div>
          </div>
        </div>

        <div className="education-panel reveal">
          <div className="education-card">
            <div className="education-header">
              <span className="education-title">Education</span>
              <span className="education-subtitle">Academic milestones</span>
            </div>
            <div className="education-list">
              {data.education.map((item, index) => (
                <div key={item.degree} className="education-item">
                  <div
                    className="education-badge"
                    style={{ background: item.color }}
                  >
                    <span
                      className="education-dot"
                      style={{ background: item.dot }}
                    />
                    <strong>{item.degree}</strong>
                  </div>
                  <div className="education-details">
                    <span className="education-field">{item.field}</span>
                    <span className="education-institution">
                      {item.institution}
                    </span>
                    <div className="education-meta-row">
                      <span>{item.years}</span>
                      <strong>{item.grade}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutEducation;
