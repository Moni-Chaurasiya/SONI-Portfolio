function Footer({ quote }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-copy">
        © {year} Soni Chaurasiya | Biology and Science Educator | Researcher |
        Mentor
      </div>
      <div className="footer-quote">
        “{quote.text}” <span>{quote.author}</span>
      </div>
    </footer>
  );
}

export default Footer;
