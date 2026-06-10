import { useState } from "react";
import { Menu, X } from "lucide-react";

function Nav({ sections }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-nav">
      <div className="nav-inner">
        <a className="nav-logo" href="#hero">
          Soni Chaurasiya
        </a>
        <nav className={`nav-links ${isOpen ? "open" : ""}`}>
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={() => setIsOpen(false)}
            >
              {section.label}
            </a>
          ))}
        </nav>
        <button
          className="nav-toggle"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

export default Nav;
