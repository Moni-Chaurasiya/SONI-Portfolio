import { Linkedin, Mail, Phone, MapPin } from "lucide-react";

function Contact({ contact }) {
  const items = [
    {
      label: "Phone",
      value: contact.phone,
      icon: Phone,
      href: `tel:${contact.phone.replace(/\s+/g, "")}`,
    },
    {
      label: "Email",
      value: contact.email,
      icon: Mail,
      href: `mailto:${contact.email}`,
    },
    {
      label: "LinkedIn",
      value: contact.linkedin,
      icon: Linkedin,
      href: `https://${contact.linkedin}`,
    },
    { label: "Location", value: contact.location, icon: MapPin },
  ];

  return (
    <section id="contact" className="section-contact">
      <div className="section-header reveal">
        <div className="section-label">Reach out</div>
        <h2>Let&apos;s build the next learning experience</h2>
      </div>

      <div className="contact-grid">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.label} className="contact-card reveal">
              <span className="contact-icon">
                <Icon size={20} />
              </span>
              <div>
                <h3>{item.label}</h3>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.value}
                  </a>
                ) : (
                  <span>{item.value}</span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Contact;
