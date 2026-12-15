import "./Navbar.scss";

function Navbar() {
  return (
    <header className="header">
      <div className="link-box">
        <h2>inkvelo.</h2>
      </div>

      <nav className="nav-links">
        <a href="" className="nav-link">
          features
        </a>
        <a href="" className="nav-link">
          showcase
        </a>
        <a href="" className="nav-link">
          resources
        </a>
      </nav>

      <div className="nav-buttons-block">
        <button className="log-in-btn">log in</button>
        <button className="start-btn">get started</button>
      </div>
    </header>
  );
}

export default Navbar;
