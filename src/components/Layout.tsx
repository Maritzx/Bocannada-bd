import { NavLink, Outlet } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/readings', label: 'Parámetros ambientales' },
  { to: '/pests', label: 'Control preventivo' },
  { to: '/genetics', label: 'Genéticas' },
  { to: '/history', label: 'Historial y filtros' },
];

export function Layout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1>SEGUIMIENTO BOCANNADA<br />DEFINITIVO</h1>
        <p className="small">Salas vegetativo, carpa 1x1 y floración</p>
        <div className="nav-links">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              end={link.to === '/'}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </aside>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
