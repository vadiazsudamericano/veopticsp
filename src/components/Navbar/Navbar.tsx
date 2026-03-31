import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">VEOPTICS</div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#contact" className="nav-btn">Contáctanos</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;