import { Link, useLocation } from "react-router-dom";
import "./Navigation.css";

function Navigation() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          📚 Library
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
            >
              📖 My Books
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              to="/add" 
              className={`nav-link ${location.pathname === "/add" ? "active" : ""}`}
            >
              ➕ Add Book
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
