import { useState } from "react";
import { FileDown, FileText, Send, CheckCircle2 } from "lucide-react";
import { jsPDF } from "jspdf";
import SectionTitle from "../components/SectionTitle";

const WHATSAPP_NUMBER = "233552944425";
const BUSINESS_EMAIL = "ia3353511@gmail.com";

const initial = {
  client: "",
  business: "",
  email: "",
  service: "Website development",
  budget: "Let's discuss",
  timeline: "Open to recommendations",
  goals: "",
};

const services = [
  "Website development",
  "Mobile app development",
  "Backend / API development",
  "Digital business solution",
  "E-commerce development",
  "Other / not sure",
];

export default function Proposals() {
  const [form, setForm] = useState(initial);
  const [downloaded, setDownloaded] = useState(false);

  const update = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setDownloaded(false);
  };

  const downloadProposal = () => {
    const doc = new jsPDF();
    const margin = 18;
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const contentWidth = pageWidth - margin * 2;
    const dark = [15, 18, 25];
    const gold = [205, 170, 111];
    const textColor = [45, 49, 59];
    const muted = [100, 104, 114];

    let y = 0;

    function addPage() {
      doc.addPage();
      y = 24;
      addHeaderFooter();
    }

    function addHeaderFooter() {
      const pageNumber = doc.internal.getNumberOfPages();

      doc.setFillColor(...dark);
      doc.rect(0, 0, pageWidth, 13, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(255, 255, 255);
      doc.text("IA TECH CENTER", margin, 8.5);

      doc.setFont("helvetica", "normal");
      doc.text("PROJECT BRIEF", pageWidth - margin, 8.5, { align: "right" });

      doc.setDrawColor(...gold);
      doc.line(margin, pageHeight - 17, pageWidth - margin, pageHeight - 17);

      doc.setFontSize(8);
      doc.setTextColor(...muted);
      doc.text("IA TECH CENTER · Ghana", margin, pageHeight - 10);

      doc.text(`Page ${pageNumber}`, pageWidth - margin, pageHeight - 10, {
        align: "right",
      });
    }

    function ensureSpace(height) {
      if (y + height > pageHeight - 25) {
        addPage();
      }
    }

    function addParagraph(text, options = {}) {
      const {
        bold = false,
        color = textColor,
        size = 10,
        indent = 0,
        gap = 5,
      } = options;

      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setFontSize(size);
      doc.setTextColor(...color);

      const lines = doc.splitTextToSize(String(text), contentWidth - indent);

      const lineHeight = size * 0.48 + 1.5;
      let offset = 0;

      while (offset < lines.length) {
        const availableLines = Math.max(
          1,
          Math.floor((pageHeight - 25 - y) / lineHeight),
        );

        if (availableLines < 1 || y >= pageHeight - 25) {
          addPage();
          continue;
        }

        const chunk = lines.slice(offset, offset + availableLines);

        doc.text(chunk, margin + indent, y);

        y += chunk.length * lineHeight;
        offset += chunk.length;

        if (offset < lines.length) {
          addPage();
        }
      }

      y += gap;
    }

    function addSectionHeading(title) {
      ensureSpace(14);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(...dark);
      doc.text(title, margin, y);

      y += 7;

      doc.setDrawColor(...gold);
      doc.line(margin, y, margin + 18, y);

      y += 8;
    }

    // Cover header
    doc.setFillColor(...dark);
    doc.rect(0, 0, pageWidth, 52, "F");

    doc.setFillColor(...gold);
    doc.rect(margin, 14, 2, 24, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(255, 255, 255);
    doc.text("IA TECH CENTER", margin + 7, 23);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("WEB · MOBILE · DIGITAL SOLUTIONS", margin + 7, 31);

    doc.setFontSize(9);
    doc.setTextColor(...gold);
    doc.text("PROJECT PROPOSAL BRIEF", margin + 7, 40);

    y = 65;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(...dark);
    doc.text("Let's plan your project.", margin, y);

    y += 10;

    addParagraph(
      "This document records the initial requirements supplied for discussion. It helps establish project priorities before a final scope, quotation, and delivery schedule are agreed.",
      { color: muted, size: 10, gap: 8 },
    );

    // Client information
    addSectionHeading("01. Client information");

    const fields = [
      ["Client name", form.client || "Not provided"],
      ["Business / organisation", form.business || "Not provided"],
      ["Email address", form.email || "Not provided"],
    ];

    fields.forEach(([label, value]) => {
      ensureSpace(14);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(...textColor);
      doc.text(label, margin, y);

      y += 5;

      addParagraph(value, {
        color: muted,
        size: 10,
        gap: 4,
      });
    });

    // Project requirements
    addSectionHeading("02. Project requirements");

    [
      ["Requested service", form.service],
      ["Estimated budget", form.budget],
      ["Preferred timeline", form.timeline],
    ].forEach(([label, value]) => {
      ensureSpace(13);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(...textColor);
      doc.text(`${label}:`, margin, y);

      doc.setFont("helvetica", "normal");
      doc.setTextColor(...muted);

      const labelWidth = doc.getTextWidth(`${label}:`) + 3;

      const valueLines = doc.splitTextToSize(value, contentWidth - labelWidth);

      const lineHeight = 5;

      if (y + valueLines.length * lineHeight > pageHeight - 25) {
        addPage();
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(...muted);
      }

      doc.text(valueLines, margin + labelWidth, y);

      y += Math.max(8, valueLines.length * lineHeight + 3);
    });

    addSectionHeading("03. Goals and requirements");

    addParagraph(
      form.goals.trim() ||
        "Project goals and detailed requirements are to be discussed.",
      { color: muted, size: 10, gap: 8 },
    );

    addSectionHeading("04. Next steps");

    [
      "Review the project goals and priorities.",
      "Discuss the requirements and confirm deliverables.",
      "Agree on the quotation, milestones, and payment terms.",
      "Begin work after the agreed terms receive written approval.",
    ].forEach((step, index) => {
      addParagraph(`${index + 1}. ${step}`, {
        color: textColor,
        size: 9,
        indent: 2,
        gap: 3,
      });
    });

    addSectionHeading("05. Contact IA TECH CENTER");

    addParagraph(`WhatsApp: +${WHATSAPP_NUMBER}`, {
      size: 9,
      gap: 3,
    });

    addParagraph(`Email: ${BUSINESS_EMAIL}`, {
      size: 9,
      gap: 3,
    });

    addParagraph("Prepared by IA TECH CENTER (@IA_TECH_CENTER247) · Ghana", {
      bold: true,
      size: 9,
      gap: 5,
    });

    addParagraph(
      "Important: This document is an initial project brief. It is not a binding quotation, invoice, contract, or guarantee of availability. Final deliverables, pricing, timelines, and payment terms must be agreed separately.",
      { color: muted, size: 8, gap: 3 },
    );

    // Add consistent header and footer to every page.
    const pageCount = doc.internal.getNumberOfPages();

    for (let page = 2; page <= pageCount; page += 1) {
      doc.setPage(page);
      addHeaderFooter();
    }

    const safeName =
      (form.business || form.client || "Project")
        .trim()
        .replace(/[^a-z0-9]+/gi, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 40) || "Project";

    doc.save(`IA-Tech-Center-${safeName}-Project-Brief.pdf`);

    setDownloaded(true);
  };

  const sendEnquiry = () => {
    const message = [
      "Hello IA TECH CENTER! I'd like to discuss a project.",
      "",
      `Name: ${form.client || "Not provided"}`,
      `Business: ${form.business || "Not provided"}`,
      `Email: ${form.email || "Not provided"}`,
      `Service: ${form.service}`,
      `Budget: ${form.budget}`,
      `Timeline: ${form.timeline}`,
      "",
      `Goals and requirements: ${form.goals.trim() || "To be discussed"}`,
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}` +
      `?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="section-pad" id="proposals">
      <div className="container proposal-grid">
        <div className="proposal-intro">
          <SectionTitle
            eyebrow="LET'S PLAN IT PROPERLY"
            title={
              <>
                Your idea deserves
                <br />
                <span>a clear plan.</span>
              </>
            }
            description="Share a few details about your project. Generate a professional PDF brief to keep for your records or discuss with IA TECH CENTER."
          />

          <div className="proposal-benefits">
            <div>
              <span className="benefit-icon">
                <FileText size={20} />
              </span>

              <div>
                <h3>Clear project brief</h3>
                <p>
                  Organise your service, budget, timeline, and requirements in
                  one document.
                </p>
              </div>
            </div>

            <div>
              <span className="benefit-icon">
                <CheckCircle2 size={20} />
              </span>

              <div>
                <h3>Quotation after discovery</h3>
                <p>
                  Final scope, deliverables, and pricing are agreed after
                  discussing your needs.
                </p>
              </div>
            </div>
          </div>

          <div className="proposal-download-note">
            <FileDown size={20} />

            <span>
              Your PDF is generated in your browser. Your form details are not
              uploaded to a server by this feature.
            </span>
          </div>
        </div>

        <form
          className="proposal-form"
          onSubmit={(event) => {
            event.preventDefault();
            downloadProposal();
          }}
        >
          <div className="form-head">
            <span>PROJECT STARTER</span>
            <span>01 — 06</span>
          </div>

          <h3>Tell me about your project</h3>

          <div className="form-grid">
            <label>
              Your name
              <input
                name="client"
                value={form.client}
                onChange={update}
                placeholder="Full name"
                autoComplete="name"
              />
            </label>

            <label>
              Business name
              <input
                name="business"
                value={form.business}
                onChange={update}
                placeholder="Company / brand"
                autoComplete="organization"
              />
            </label>

            <label>
              Email address
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </label>

            <label>
              Service needed
              <select name="service" value={form.service} onChange={update}>
                {services.map((service) => (
                  <option key={service}>{service}</option>
                ))}
              </select>
            </label>

            <label>
              Estimated budget
              <select name="budget" value={form.budget} onChange={update}>
                <option>Let's discuss</option>
                <option>Under GH₵1,000</option>
                <option>GH₵1,000–3,000</option>
                <option>GH₵3,000–7,000</option>
                <option>GH₵7,000+</option>
              </select>
            </label>

            <label>
              Preferred timeline
              <select name="timeline" value={form.timeline} onChange={update}>
                <option>Open to recommendations</option>
                <option>Within 1–2 weeks</option>
                <option>Within 1 month</option>
                <option>1–3 months</option>
                <option>Flexible</option>
              </select>
            </label>
          </div>

          <label>
            What would you like to build?
            <textarea
              name="goals"
              rows="4"
              value={form.goals}
              onChange={update}
              placeholder="Describe your idea, the problem to solve, important features, or the result you want."
            />
          </label>

          <div className="form-actions">
            <button type="submit" className="button button-primary">
              <FileDown size={17} />
              Download proposal PDF
            </button>

            <button
              type="button"
              className="button button-secondary"
              onClick={sendEnquiry}
            >
              <Send size={16} />
              Send enquiry
            </button>
          </div>

          {downloaded && (
            <p className="form-success" role="status">
              <CheckCircle2 size={16} />
              Your project brief has been generated.
            </p>
          )}

          <p className="form-footnote">
            This brief does not confirm a price or deadline. Final project terms
            are agreed separately.
          </p>
        </form>
      </div>
    </section>
  );
}
