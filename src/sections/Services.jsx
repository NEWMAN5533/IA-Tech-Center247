import { ArrowUpRight, Code2, Smartphone, Database, Store } from "lucide-react";

import SectionTitle from "../components/SectionTitle";

const services = [
  {
    n: "01",
    icon: Code2,
    title: "Web Development",
    text: "Modern, responsive websites, business platforms, dashboards, portfolios, and e-commerce experiences built around your goals.",
    tags: ["React", "JavaScript", "Responsive UI"],
  },
  {
    n: "02",
    icon: Smartphone,
    title: "Mobile App Development",
    text: "Mobile applications with intuitive interfaces, user authentication, API integration, and practical features for your business.",
    tags: ["React Native", "Expo", "API Integration"],
  },
  {
    n: "03",
    icon: Database,
    title: "Backend Development & APIs",
    text: "Reliable server-side systems, databases, authentication, payment integrations, and APIs that power digital products.",
    tags: ["Node.js", "Express", "PostgreSQL"],
  },
  {
    n: "04",
    icon: Store,
    title: "Digital Business Solutions",
    text: "Custom digital platforms and business systems that help businesses serve customers, manage operations, and grow online.",
    tags: ["E-commerce", "Integrations", "Automation"],
  },
];

export default function Services() {
  return (
    <section className="section-pad" id="services">
      <div className="container">
        <SectionTitle
          eyebrow="WHAT I CAN HELP WITH"
          title={
            <>
              Skills that move ideas <span>forward.</span>
            </>
          }
          description="From the first concept to a working digital experience, let's build something useful for your business."
        />

        <div className="services-grid">
          {services.map(({ n, icon: Icon, title, text, tags }) => (
            <article className="service-card" key={n}>
              <div className="service-top">
                <span className="service-number">{n} / 04</span>

                <span className="service-icon">
                  <Icon size={22} />
                </span>
              </div>

              <h3>{title}</h3>

              <p>{text}</p>

              <div className="tag-list">
                {tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <a
                href="#contact"
                className="service-link"
                aria-label={`Ask about ${title}`}
              >
                <ArrowUpRight size={18} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
