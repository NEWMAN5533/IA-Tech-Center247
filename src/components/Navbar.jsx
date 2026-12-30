import { ArrowUpRight, Menu, X } from "lucide-react";


const links = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Projects", "#projects"],
  ["Proposals", "#proposals"],
  ["Contact", "#contact"],
];

export default function Navbar({ menuOpen, setMenuOpen }) {
  return (
    <header className="site-header">
      <nav className="nav-shell container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">IA<span>.</span></span>
          <span className="brand-copy">TECH CENTER<small>BUILD • CREATE • GROW</small></span>
        </a>

   
        <button
          className="mobile-menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
            Start a project <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>
    </header>
  );
}
