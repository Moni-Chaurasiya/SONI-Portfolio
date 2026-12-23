import { ArrowRight, Download } from "lucide-react";

function Hero({ data }) {
  return (
    <section id="hero" className="section-hero">
      <img src="/dna.png" className="hero-bg-dna" />

      <img src="/cell.png" className="hero-bg-cell" />
      <div className="hero-grid">
        <div className="hero-copy reveal">
          <p className="eyebrow">Welcome</p>
          {/* <h1 className="hero-title">{data.name}</h1> */}
          <h1 className="hero-title">
            Soni <span>Chaurasiya</span>
          </h1>
          {/* <p className="hero-subtitle">{data.title}</p> */}
          <div className="teacher-badge">🎓 Student Teacher</div>
          <div className="hero-roles">
            {data.roles.map((role, index) => (
              <span key={role} className="hero-role">
                {role}
                {index < data.roles.length - 1 && (
                  <span className="role-separator">|</span>
                )}
              </span>
            ))}
          </div>
          <p className="hero-description">{data.about[0]}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">
              Contact Me <ArrowRight size={16} />
            </a>
            <a
              className="button button-secondary"
              href="https://drive.google.com/file/d/1F23H3s80BkzSkklNlLdMnFa56WssIcTn/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
            >
              Download CV <Download size={16} />
            </a>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="hero-photo-frame">
            <img src={data.heroImage} alt="Portrait of Soni Chaurasiya" />
            <div className="hero-photo-ring" />
          </div>
        </div>

        <div className="floating-dna"></div>
        <div className="floating-leaf"></div>
        <div className="floating-microscope"></div>
      </div>
    </section>
  );
}

export default Hero;
