import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Copy,
  Check,
} from "lucide-react";
import { useState } from "react";
import SectionTitle from "../components/SectionTitle";

const WHATSAPP_NUMBER = "233552944424";
const BUSINESS_EMAIL = "iatechcenter247@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const message = [
    "Hello IA TECH CENTER!",
    "",
    "I'd like to discuss a project with you.",
    "",
    "Service I'm interested in: ",
    "Project details: ",
    "",
    "Please let me know how we can proceed.",
  ].join("\n");

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const emailSubject = "Project enquiry — IA TECH CENTER";
  const emailBody = [
    "Hello IA TECH CENTER,",
    "",
    "I'd like to discuss a project.",
    "",
    "Service I'm interested in: ",
    "Project details: ",
    "Budget (optional): ",
    "Preferred timeline: ",
    "",
    "I look forward to hearing from you.",
  ].join("\n");

  const emailUrl =
    `mailto:${BUSINESS_EMAIL}` +
    `?subject=${encodeURIComponent(emailSubject)}` +
    `&body=${encodeURIComponent(emailBody)}`;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(BUSINESS_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${BUSINESS_EMAIL}`;
    }
  }

  return (
    <section className="section-pad section-dark" id="contact">
      <div className="container contact-layout">
        <div>
          <SectionTitle
            eyebrow="HAVE SOMETHING IN MIND?"
            title={
              <>
                Let's build your
                <br />
                <span className="muted-title">next big thing.</span>
              </>
            }
            description="Have an idea for a website, mobile app, or digital system? Tell me what you need, and let's explore how to bring it to life."
          />

          <div className="contact-location">
            <MapPin size={17} />
            <span>Based in Ghana · Open to remote projects</span>
          </div>
        </div>

        <div className="contact-options">
          <a
            className="contact-option"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Discuss a project with IA TECH CENTER on WhatsApp"
          >
            <span className="contact-option-icon">
              <MessageCircle size={22} />
            </span>

            <span>
              <small>QUICK CONVERSATION</small>
              <strong>Chat on WhatsApp</strong>
              <em>Start an enquiry with a prefilled message</em>
            </span>

            <ArrowUpRight size={20} />
          </a>

          <a
            className="contact-option"
            href={emailUrl}
            aria-label="Email IA TECH CENTER about a project"
          >
            <span className="contact-option-icon">
              <Mail size={22} />
            </span>

            <span>
              <small>PROJECT DETAILS</small>
              <strong>Send an email</strong>
              <em>{BUSINESS_EMAIL}</em>
            </span>

            <ArrowUpRight size={20} />
          </a>

          <button
            type="button"
            className="contact-option"
            onClick={copyEmail}
            aria-label="Copy business email address"
          >
            <span className="contact-option-icon">
              {copied ? <Check size={22} /> : <Copy size={22} />}
            </span>

            <span >
              <small>KEEP THE ADDRESS</small>
              <strong className="text-strong">{copied ? "Email copied!" : "Copy email address"}</strong>
              <em className="email-address">{BUSINESS_EMAIL}</em>
            </span>

            <ArrowUpRight size={20} />
          </button>

          <div className="contact-social-note">
            <span className="status-dot" />
            Currently open to selected projects
          </div>
        </div>
      </div>
    </section>
  );
}
