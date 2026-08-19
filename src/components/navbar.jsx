import { useState } from "react";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">

      <a href="#home" className="nav-logo">
        ANVITH<span>.</span>
      </a>

      <nav className={menuOpen ? "nav-menu active" : "nav-menu"}>

        <a href="#home" onClick={closeMenu}>Home</a>

        <a href="#about" onClick={closeMenu}>About</a>

        <a href="#skills" onClick={closeMenu}>Skills</a>

        <a href="#projects" onClick={closeMenu}>Projects</a>

        <a href="#experience" onClick={closeMenu}>
          Experience
        </a>

        <a href="#education" onClick={closeMenu}>
          Education
        </a>

        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>

      </nav>

      <a href="#contact" className="nav-connect">
        Let's Talk
      </a>

      <button
        className="menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

    </header>
  );
}

export default Navbar;