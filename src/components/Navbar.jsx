/**
 * Top navigation bar for PocketTrack.
 * Uses simple anchor links so there is no extra routing library needed.
 */
function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#dashboard" className="brand">
          <span className="brand-icon" aria-hidden="true">
            $
          </span>
          <span className="brand-name">PocketTrack</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#dashboard" className="nav-link nav-link-active">
            Dashboard
          </a>
          <a href="#add-transaction" className="nav-link">
            Add Entry
          </a>
          <a href="#history" className="nav-link">
            History
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
