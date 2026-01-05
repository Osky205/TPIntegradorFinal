import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css";

function Layout() {
  return (
    <>
      <header className="header">
        <nav className="nav">
          <h2 className="nav__logo">React + API</h2>

          <div className="nav__links">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "nav__link nav__link--active" : "nav__link"
              }
            >
              Inicio
            </NavLink>

            <NavLink
              to="/character"
              className={({ isActive }) =>
                isActive ? "nav__link nav__link--active" : "nav__link"
              }
            >
              Personajes
            </NavLink>
          </div>
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <p>Proyecto educativo con React y consumo de API</p>
      </footer>
    </>
  );
}

export default Layout;



