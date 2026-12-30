import { useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Smartphone,
  Globe2,
  Code2,
} from "lucide-react";

import SectionTitle from "../components/SectionTitle";

const projects = [
  {
    id: "ecodata",
    category: "Web platform",
    icon: Globe2,
    year: "ONGOING",
    title: "EcoData",
    description:
      "A Ghana-focused digital platform for purchasing data bundles and accessing convenient digital services, with online payments and order management.",
    stack: ["React / Web", "Online payments", "Digital services"],
    url: "https://ecodata-app.onrender.com/",
    visual: "ecodata-visual",
    mark: "eco",
    subtitle: "DATA · DIGITAL · CONNECTED",
    action: "Visit live website",
    external: true,
  },
  {
    id: "mobile",
    category: "Mobile application",
    icon: Smartphone,
    year: "IN DEVELOPMENT",
    title: "EcoData Mobile",
    description:
      "A dedicated mobile app for accessing EcoData services, placing data bundle orders, and enjoying a mobile-friendly experience.",
    stack: ["React Native", "Expo", "API integration"],
    url: "https://expo.dev/artifacts/eas/6_7U1hcikVnRjCODBgZ4zy5ITmDdBvFuCgoeS2EqCUI.apk",
    visual: "mobile-visual",
    mark: "E",
    subtitle: "YOUR DIGITAL SERVICES",
    action: "Get Android APK",
    external: true,
  },
  {
    id: "studio",
    category: "Business website",
    icon: Code2,
    year: "SERVICE OFFERING",
    title: "Business Website Development",
    description:
      "Responsive websites and digital storefronts tailored to a business's goals, helping visitors explore services and contact the business.",
    stack: ["React", "Responsive design", "Contact forms"],
    url: "#contact",
    visual: "studio-visual",
    mark: "BRAND",
    subtitle: "BUILT AROUND YOUR BUSINESS",
    action: "Discuss your project",
    external: false,
  },
];

const filters = [
  "All",
  "Web platform",
  "Mobile application",
  "Business website",
];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section className="section-pad section-dark" id="projects">
      <div className="container">
        <div className="projects-heading">
          <SectionTitle
            eyebrow="SELECTED WORK & BUILDS"
            title={
              <>
                Ideas in progress.
                <br />
                <span className="muted-title">Products with purpose.</span>
              </>
            }
            description="Explore my digital products and development work, from live platforms to mobile applications and business websites."
          />

          <div
            className="project-filters"
            role="group"
            aria-label="Filter projects"
          >
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                className={filter === item ? "filter active" : "filter"}
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map(
            ({
              id,
              category,
              icon: Icon,
              year,
              title,
              description,
              stack,
              url,
              visual,
              mark,
              subtitle,
              action,
              external,
            }) => (
              <article className="project-card" key={id}>
                <div className={`project-art ${visual}`}>
                  <div className="project-art-top">
                    <span>{category.toUpperCase()}</span>
                    <span>{year}</span>
                  </div>

                  <div className="project-art-center">
                    <div className="project-mark">{mark}</div>
                    <span>{subtitle}</span>
                  </div>

                  <div className="project-art-bottom">
                    <span>IA TECH CENTER</span>
                    <Icon size={18} />
                  </div>
                </div>

                <div className="project-info">
                  <div className="project-title-row">
                    <div>
                      <p className="eyebrow">{category}</p>
                      <h3>{title}</h3>
                    </div>

                    <span className="project-arrow">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>

                  <p>{description}</p>

                  <div className="tag-list">
                    {stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <a
                    className="text-link"
                    href={url}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                  >
                    {action}
                    <ExternalLink size={15} />
                  </a>
                </div>
              </article>
            ),
          )}
        </div>

        <p className="projects-disclaimer">
          Project previews are illustrative representations. Actual screenshots
          can be added as each project is prepared for showcase.
        </p>
      </div>
    </section>
  );
}
