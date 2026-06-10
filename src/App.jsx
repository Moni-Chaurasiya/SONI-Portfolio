import { useEffect } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import AboutEducation from "./components/AboutEducation";
import Experience from "./components/Experience";
import ResearchAchievements from "./components/ResearchAchievements";
import SkillsInterests from "./components/SkillsInterests";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { DATA } from "./data";

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 },
    );

    document
      .querySelectorAll(".reveal")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Nav sections={DATA.sections} />
      <main>
        <Hero data={DATA} />
        <AboutEducation data={DATA} />
        <Experience experience={DATA.experience} />
        <ResearchAchievements data={DATA} />
        <SkillsInterests data={DATA} />
        <Gallery gallery={DATA.gallery} />
        <Contact contact={DATA.contact} />
      </main>
      <Footer quote={DATA.quote} />
    </div>
  );
}

export default App;
