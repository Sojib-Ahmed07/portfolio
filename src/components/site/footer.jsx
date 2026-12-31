// src/components/site/footer.jsx
import { ContactForm } from "./contact-form";

export function Contact({ p }) {
  const links = [
    p.whatsapp && ["WhatsApp", `https://wa.me/${p.whatsapp.replace(/\D/g, "")}`],
    p.linkedinUrl && ["LinkedIn", p.linkedinUrl],
    p.githubUrl && ["GitHub", p.githubUrl],
    p.cvUrl && ["CV", p.cvUrl],
  ].filter(Boolean);
  return (
    <footer className="contact" id="contact">
      <div className="contact-lead">
        <h2>Tell me what you’re building.</h2>
        {p.email && <a className="contact-mail" href={`mailto:${p.email}`}>{p.email}</a>}
        <ul>{links.map(([label, href]) => <li key={label}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>)}</ul>
        {p.location && <p className="contact-place">{p.location}</p>}
      </div>
      <ContactForm />
    </footer>
  );
}
