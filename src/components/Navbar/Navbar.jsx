
import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

import heroImage from "../../assets/jsol.jpg";
import "./Navbar.css";

function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar whenever the page changes
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Prevent background scrolling when sidebar is open
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Product", path: "/product" },
    { name: "Price", path: "/price" },
    { name: "Team", path: "/team" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header className="navbar">
        <div className="navbar-container">

          {/* LOGO */}
          <NavLink to="/" className="navbar-logo">
            <img
              src={heroImage}
              alt="Jothi Software Solutions"
              className="logo-mark-img"
            />

            <span className="logo-text">
              <b>Jothi</b> Software Solutions
            </span>
          </NavLink>

          {/* DESKTOP NAVIGATION */}
          <nav className="navbar-menu">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* DESKTOP BUTTON */}
          <NavLink to="/contact" className="navbar-button">
            Get Started
          </NavLink>

          {/* MOBILE MENU BUTTON */}
          <button
            className="menu-toggle"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={sidebarOpen}
          >
            <Menu size={27} />
          </button>
        </div>
      </header>

      {/* OVERLAY */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? "show" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* MOBILE SIDEBAR */}
      <aside
        className={`mobile-sidebar ${sidebarOpen ? "open" : ""}`}
        aria-hidden={!sidebarOpen}
      >
        <div className="sidebar-header">

          <NavLink to="/" className="navbar-logo">
            <img
              src={heroImage}
              alt="Jothi Software Solutions"
              className="logo-mark-img"
            />

            <span className="logo-text">
              <b>Jothi</b> Software Solutions
            </span>
          </NavLink>

          <button
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={27} />
          </button>
        </div>

        <nav className="sidebar-menu">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/contact"
          className="sidebar-button"
        >
          Get Started
        </NavLink>
      </aside>
    </>
  );
}

export default Navbar;
