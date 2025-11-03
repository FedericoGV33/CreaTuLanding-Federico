import CartWidget from "./CartWidget";

export default function NavBar() {
  return (
    <nav className="navbar navbar-expand-md navbar-light bg-white border-bottom sticky-top">
      <div className="container-fluid px-3">
        <a
          className="navbar-brand fw-bold d-flex align-items-center gap-2"
          href="#"
        >
          <img src="/logo.svg" alt="Aurel" height="24" />
          <span>Aurel</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto me-3 gap-2">
            <li className="nav-item">
              <a className="nav-link" href="#">
                Rings
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Necklaces
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Gems
              </a>
            </li>
          </ul>

          <CartWidget />
        </div>
      </div>
    </nav>
  );
}
