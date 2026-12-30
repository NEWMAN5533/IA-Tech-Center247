import { ArrowUpRight} from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-top">
        <a className="brand" href="#home">
          <span className="brand-mark">
            IA<span>.</span>
          </span>
          <span className="brand-copy">
            TECH CENTER<small>BUILD • CREATE • GROW</small>
          </span>
        </a>
        <p>Digital ideas, built with purpose.</p>
        <a className="back-top" href="#home">
          Back to top <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="container footer-bottom">
        <span>© {year} IA TECH CENTER. All rights reserved.</span>
        <span>Based in Ghana · Working with ambitious people everywhere.</span>
      </div>
    </footer>
  );
}
