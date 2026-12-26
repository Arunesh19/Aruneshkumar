
import { useState } from "react";
import { Menu, X } from "lucide-react";

import ThemeToggle from "./ThemeToggle";
import navLinks from "../data/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <nav className="navbar-container">

        {/* Navigation Links */}
        <div
          id="primary-navigation"
          className={`navbar-links ${menuOpen ? "active" : ""}`}
        >
          {navLinks.map((link) => {
            const Icon = link.icon;

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="navbar-link"
              >
                <Icon size={16} strokeWidth={2} />
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Navbar Actions */}
        <div className="navbar-actions">
          <ThemeToggle />

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

      </nav>
    </header>
  );
}
