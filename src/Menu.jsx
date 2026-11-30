import { Link, useLocation } from 'react-router-dom';
import { Nav, NavItem } from 'reactstrap';

function Menu() {
  const { pathname } = useLocation();

  const enlaces = [
    { to: '/', texto: 'Inicio' },
    { to: '/carrusel', texto: 'Carrusel' },
    { to: '/galeria', texto: 'Galería' },
    { to: '/estados', texto: 'Estados' },
    { to: '/libre', texto: 'Especial Navidad' },
  ];

  return (
    <Nav pills className="bg-success p-2 rounded shadow-sm flex-wrap gap-1">
      {enlaces.map((item) => (
        <NavItem key={item.to}>
          <Link
            to={item.to}
            className={`nav-link text-white ${pathname === item.to ? 'active bg-danger fw-bold' : ''}`}
          >
            {item.texto}
          </Link>
        </NavItem>
      ))}
    </Nav>
  );
}

export default Menu;