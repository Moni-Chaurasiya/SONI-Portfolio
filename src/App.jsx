import { useEffect, useRef, useState } from "react";
import * as I from "lucide-react";
import { DATA as D } from "./data";

const Title = ({ children }) => <h2 className="title" data-r>{children}</h2>;
const delay = (i) => ({ "--d": `${(i % 6) * 90}ms` });
const Ext = (p) => <a target="_blank" rel="noreferrer" {...p} />;
const CV = "https://drive.google.com/file/d/1F23H3s80BkzSkklNlLdMnFa56WssIcTn/view?usp=sharing";
const ICONS = { BookOpen: I.BookOpen, Video: I.Presentation, TrendingUp: I.TrendingUp, Microscope: I.Microscope, Beaker: I.FlaskConical, Cpu: I.Cpu, MessageCircle: I.MessageCircle, Briefcase: I.GraduationCap, HeartPulse: I.HeartHandshake, Activity: I.Activity, Feather: I.Bird, DNA: I.Dna };
const Icon = ({ n, ...p }) => { const C = ICONS[n] || I.Star; return <C {...p} />; };

export default function App() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("hero");
  const [dark, setDark] = useState(() => { try { return localStorage.theme === "dark"; } catch { return false; } });
  const [photo, setPhoto] = useState(null);
  const [paused, setPaused] = useState(false);
  const track = useRef(null), box = useRef(null);
  const job = D.experience[0];

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.theme = dark ? "dark" : "light"; } catch {}
  }, [dark]);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.dataset.in = "1"; io.unobserve(e.target); }
    }), { threshold: 0.08 });
    document.querySelectorAll("[data-r]").forEach((el) => io.observe(el));
    const onScroll = () => {
      const h = document.documentElement;
      h.style.setProperty("--p", h.scrollTop / (h.scrollHeight - h.clientHeight || 1));
      let cur = "hero";
      D.sections.forEach((s) => { if (document.getElementById(s.id)?.getBoundingClientRect().top < 160) cur = s.id; });
      setActive(cur);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); };
  }, []);

  const slide = (dir) => {
    const t = track.current;
    const end = t.scrollLeft + t.clientWidth >= t.scrollWidth - 8;
    if (dir > 0 && end) t.scrollTo({ left: 0, behavior: "smooth" });
    else t.scrollBy({ left: dir * (t.firstChild.offsetWidth + 18), behavior: "smooth" });
  };
  useEffect(() => {
    if (paused || photo || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => slide(1), 3500);
    return () => clearInterval(id);
  }, [paused, photo]);
  useEffect(() => { if (photo) box.current.showModal(); }, [photo]);

  const contacts = [
    [I.Phone, "Phone", D.contact.phone, `tel:${D.contact.phone.replace(/\s/g, "")}`],
    [I.Mail, "Email", D.contact.email, `mailto:${D.contact.email}`],
    [I.Linkedin, "LinkedIn", D.contact.linkedin, `https://${D.contact.linkedin}`],
    [I.MapPin, "Location", D.contact.location],
  ];

  return (
    <>
      <div className="progress" />
      <header className="nav">
        <a className="logo" href="#hero"><I.GraduationCap />{D.name}</a>
        <nav className={menu ? "open" : ""}>
          {D.sections.map((s) => <a key={s.id} href={`#${s.id}`} className={active === s.id ? "on" : ""} onClick={() => setMenu(false)}>{s.label}</a>)}
        </nav>
        <button className="ib" onClick={() => setDark(!dark)} aria-label="Toggle dark mode">{dark ? <I.Sun size={18} /> : <I.Moon size={18} />}</button>
        <button className="ib burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>{menu ? <I.X /> : <I.Menu />}</button>
      </header>

      <section id="hero" className="hero">
        <div className="wrap split">
          <div className="intro">
            <p className="hello">Hello, I’m</p>
            <h1>{D.name}</h1>
            <p className="roles">{D.roles.join("  |  ")}</p>
            <p className="now"><I.GraduationCap size={18} />{job.role}, Department of Zoology</p>
            <p className="motto">{D.about[0]}</p>
            <div className="actions">
              <Ext className="btn" href={CV}><I.Download size={17} />Download CV</Ext>
              <a className="btn line" href="#contact">Contact Me<I.ArrowRight size={17} /></a>
            </div>
          </div>
          <div className="portrait">
            <span className="ring" />
            <img src={D.heroImage} alt={`Portrait of ${D.name}`} />
            <I.Leaf className="leaf l1" /><I.Leaf className="leaf l2" /><I.Dna className="leaf l3" />
          </div>
        </div>
        <ul className="wrap facts">
          {[["M.Sc Zoology", "University of Mumbai, Grade A"], ["MH-SET", "Life Science, June 2025"], ["CTET Paper-2", "Qualified, February 2026"], ["BARC", "Research Project Trainee"]].map(([a, b], i) =>
            <li key={a} style={delay(i)}><b>{a}</b><span>{b}</span></li>)}
        </ul>
      </section>

      <main className="wrap">
        <section id="about" className="card about" data-r>
          <div className="rail">
            {[[I.GraduationCap, "Education", "#education"], [I.Microscope, "Research", "#research"], [I.Lightbulb, "Teaching", "#experience"]].map(([C, t, h]) =>
              <a key={t} href={h}><C size={30} />{t}</a>)}
          </div>
          <div>
            <p className="hello">About Me</p>
            <h2>Biology and Science educator with research depth</h2>
            {D.about.map((p) => <p key={p}>{p}</p>)}
            <a className="btn" href="#experience">Know More<I.ArrowRight size={17} /></a>
          </div>
          <img src="/assets/practical-work.jpeg" alt="Soni working in a laboratory" loading="lazy" />
        </section>

        <section id="education">
          <Title>Education</Title>
          <ol className="timeline">
            {D.education.map((e, i) =>
              <li key={e.degree} className="card lift" data-r style={delay(i)}>
                <span className="year">{e.years}</span><h3>{e.degree}</h3><b>{e.field}</b><p>{e.institution}</p><em>{e.grade}</em>
              </li>)}
          </ol>
        </section>

        <section id="experience">
          <Title>Professional Roles and Projects</Title>
          <div className="grid">
            {D.experience.map((x, i) =>
              <article key={x.role} className={`card lift job ${i ? "" : "main"}`} data-r style={delay(i)}>
                <span className="badge"><Icon n={x.icon} /></span>
                <div>
                  <h3>{x.role}</h3><p>{x.org}</p><span className="year">{x.period}</span>
                  <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  {x.certificate && <Ext className="more" href={x.certificate}>View certificate<I.ExternalLink size={14} /></Ext>}
                </div>
              </article>)}
          </div>
        </section>

        <section id="research">
          <Title>Research, Achievements and Certifications</Title>
          <div className="trio">
            <div className="card trophy" data-r><I.Trophy size={96} strokeWidth={1.2} />
              <ul>{D.achievements.map((a) => <li key={a.title}><I.Award size={18} />{a.title}</li>)}</ul></div>
            <ul className="card checks" data-r style={delay(1)}>
              {D.research.map((r) => <li key={r}><I.CheckCircle2 size={20} />{r.replace(/^-\s*/, "")}</li>)}
            </ul>
            <blockquote className="card" data-r style={delay(2)}><I.Quote size={34} />{D.quote.text}<cite>{D.quote.author}</cite></blockquote>
          </div>
          <div className="pills center">
            {D.certifications.map((c, i) => <Ext key={c.title} className="pill lift" href={c.link} data-r style={delay(i)}><I.ScrollText size={17} />{c.title}</Ext>)}
          </div>
        </section>

        <section id="skills">
          <Title>Skills and Research Interests</Title>
          <div className="split skills">
            <div className="pills">
              {D.skills.map((s, i) => <span key={s.label} className="pill lift" data-r style={delay(i)}><Icon n={s.icon} size={18} />{s.label}</span>)}
            </div>
            <div className="interests">
              <h3>Research Interests</h3>
              {D.researchInterests.map((r, i) => <div key={r.title} data-r style={delay(i)}><span className="badge"><Icon n={r.icon} size={20} /></span><p><b>{r.title}</b>{r.desc}</p></div>)}
            </div>
          </div>
          <div className="grid">
            {D.skillCategories.map((c) =>
              <details key={c.title} className="card" data-r open>
                <summary>{c.title}</summary>
                <ul>{c.skills.map((s) => <li key={s}>{s}</li>)}</ul>
              </details>)}
          </div>
        </section>

        <section id="gallery" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <Title>My Projects and Highlights</Title>
          <div className="carousel" data-r>
            <button className="ib" onClick={() => slide(-1)} aria-label="Previous"><I.ChevronLeft /></button>
            <div className="track" ref={track}>
              {D.gallery.map((g) => <button key={g.label} className="shot" onClick={() => setPhoto(g)}><img src={g.img} alt="" loading="lazy" /><span>{g.label}</span></button>)}
            </div>
            <button className="ib" onClick={() => slide(1)} aria-label="Next"><I.ChevronRight /></button>
          </div>
        </section>

        <section id="contact">
          <div className="card cta" data-r>
            <I.Send size={46} className="plane" />
            <div><h2>Let’s Build the Next Learning Experience</h2><p>{D.about[2]}</p></div>
            <a className="btn" href={`mailto:${D.contact.email}`}>Contact Me<I.ArrowRight size={17} /></a>
          </div>
          <div className="contacts">
            {contacts.map(([C, l, v, h], i) => {
              const Tag = h ? Ext : "div";
              return <Tag key={l} className="card lift" {...(h && { href: h })} data-r style={delay(i)}><C /><span><b>{l}</b>{v}</span></Tag>;
            })}
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} {D.name}. All Rights Reserved.</span>
        <span>{D.roles.join(" • ")}</span>
        <a href="#hero" aria-label="Back to top"><I.ArrowUp /></a>
      </footer>

      {photo && <dialog ref={box} onClose={() => setPhoto(null)} onClick={() => box.current.close()}>
        <img src={photo.img} alt={photo.label} /><p>{photo.label}</p><button className="ib" aria-label="Close"><I.X /></button>
      </dialog>}
    </>
  );
}
