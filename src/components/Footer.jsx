function Footer({ quote }) {
  return (
    <footer className="site-footer">
      <div className="footer-copy">
        © 2025 Soni Chaurasiya | Biology and Science Educator | Researcher | Mentor
      </div>
      <div className="footer-quote">
        “{quote.text}” <span>{quote.author}</span>
      </div>
    </footer>
  );
}

export default Footer;
