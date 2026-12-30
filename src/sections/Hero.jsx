import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Smartphone,
  Database,
  Sparkles,
  MapPin,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="hero section-pad" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="availability">
            <span className="status-dot" />
            AVAILABLE FOR SELECT PROJECTS
          </div>

          <p className="eyebrow">SOFTWARE DEVELOPER · GHANA</p>

          <h1>
            Building digital solutions that{" "}
            <span>move businesses forward.</span>
          </h1>

          <p className="hero-lede">
            I'm Ilyas Ahmed, founder of IA TECH CENTER. I build modern websites,
            mobile applications, and backend systems that help businesses grow,
            serve their customers, and bring ideas to life.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work
              <ArrowUpRight size={18} />
            </a>

            <a className="button button-secondary" href="#contact">
              Let's talk
            </a>
          </div>

          <div className="hero-meta">
            <span>
              <span className="meta-line" />
              Web · Mobile · Backend
            </span>

            <a href="#about">
              More about me
              <ArrowDown size={15} />
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Ilyas Ahmed developer profile">
          <div className="visual-glow" />

          <div className="profile-card">
            <div className="profile-card-top">
              <span>IA / TECH CENTER</span>
              <span className="window-dots">•••</span>
            </div>

            <div className="profile-monogram">
              <img
                src="/images/profile.jpg"
                alt="Ilyas Ahmed, founder of IA TECH CENTER"
                className="hero-profile-image"
              />
            </div>

            <p className="profile-name">Ilyas Ahmed</p>

            <p className="profile-role"> · Software Developer</p>

            <div className="profile-divider" />

            <div className="profile-stats">
              <div>
                <strong>WEB</strong>
                <small>DEVELOPMENT</small>
              </div>

              <div>
                <strong>APP</strong>
                <small>DEVELOPMENT</small>
              </div>
            </div>
          </div>

          <div className="floating-chip chip-code">
            <Code2 size={17} />
            Web development
          </div>

          <div className="floating-chip chip-mobile">
            <Smartphone size={17} />
            Mobile apps
          </div>

          <div className="floating-chip chip-video">
            <Database size={17} />
            Backend systems
          </div>

          <div className="hero-spark">
            <Sparkles size={23} />
          </div>

          <span className="visual-index">
            <MapPin size={13} />
            GH / 247
          </span>
        </div>
      </div>

      <div className="container hero-bottom-line">
        <span>IDEAS INTO DIGITAL REALITY</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}
