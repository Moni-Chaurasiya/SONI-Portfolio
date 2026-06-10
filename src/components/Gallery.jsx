import { ChevronLeft, ChevronRight, Image } from "lucide-react";
import { useRef } from "react";

function Gallery({ gallery }) {
  const trackRef = useRef(null);

  const scrollBy = (direction) => {
    if (!trackRef.current) return;
    const offset = direction * 320;
    trackRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section id="gallery" className="section-gallery">
      <div className="gallery-header reveal">
        <div className="section-label">Portfolio</div>
        <h2>Visual highlights from teaching and research</h2>
      </div>

      <div className="gallery-toolbar reveal">
        <div className="gallery-actions">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Scroll previous"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Scroll next"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="gallery-track reveal" ref={trackRef}>
        {gallery.map((item) => (
          <article
            key={item.label}
            className="gallery-card"
            style={{ background: item.bg }}
          >
            <div className="gallery-image">
              <img src={item.img} alt={item.label} />
            </div>
            <div className="gallery-copy">
              <Image size={16} />
              <span>{item.label}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
