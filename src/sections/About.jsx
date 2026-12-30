import { ArrowUpRight, Target, Lightbulb, Workflow } from "lucide-react";
import SectionTitle from "../components/SectionTitle";

const values = [
  {
    icon: Target,
    title: "Purpose first",
    text: "Every project starts with a real problem, a clear goal, and the people the solution is designed to serve.",
  },
  {
    icon: Lightbulb,
    title: "Always learning",
    text: "I keep learning, exploring new technologies, and improving my ability to build useful digital products.",
  },
  {
    icon: Workflow,
    title: "Built to be useful",
    text: "I focus on practical features, smooth user experiences, and reliable systems that work beyond the interface.",
  },
];

export default function About() {
  return (
    <section className="section-pad section-dark" id="about">
      <div className="container about-grid">
        <div>
          <SectionTitle
            eyebrow="A LITTLE ABOUT ME"
            title={
              <>
                A builder's mindset.
                <br />
                <span className="muted-title">A business-first approach.</span>
              </>
            }
          />

          <p className="body-copy">
            I'm Il-yas Ahmed, the founder of (IA_TECH_CENTER247).
            I'm focused on software development, building modern websites,
            mobile applications, backend systems, and digital solutions that
            solve real-world problems.
          </p>

          <p className="body-copy">
            One of my main projects is EcoData, a Ghana-focused digital platform
            for data bundles and digital services. Developing EcoData has given
            me practical experience in building products, integrating payments,
            managing orders, and connecting technology with real business needs.
          </p>

          <p className="body-copy">
            My goal is to keep improving as a developer and build digital
            products that are useful, reliable, and capable of growing into
            something bigger.
          </p>

          <a className="text-link" href="#projects">
            Explore my projects <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="values-list">
          {values.map(({ icon: Icon, title, text }, index) => (
            <article className="value-item" key={title}>
              <div className="value-number">0{index + 1}</div>

              <div className="value-icon">
                <Icon size={21} />
              </div>

              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}

          <div className="about-note">
            <span className="note-mark">“</span>
            <p>Technology should make good ideas easier to bring to life.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
