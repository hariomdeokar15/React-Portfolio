function Navbar({ theme, toggleTheme }) {
  return (
    <header className="navbar">
      <div className="nav-brand">Hariom.</div>

      <nav className="nav-links">
        <a href="#hero">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === "dark" ? "☀️" : "🌙"}
      </button>
    </header>
  );
}

export default Navbar;
