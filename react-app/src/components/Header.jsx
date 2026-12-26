import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const PROJECT_PATHS = ['/projects', '/symphony', '/horus', '/microbotpy'];
const STORE_PATHS = ['/store', '/project/', '/sharexpress', '/rules'];

function Header() {
  const { pathname, hash } = useLocation();
  const inContact = pathname === '/contact';
  const links = [
    { label: 'Projetos', to: '/projects', active: PROJECT_PATHS.some((path) => pathname.startsWith(path)) },
    { label: 'Loja', to: '/store', active: STORE_PATHS.some((path) => pathname.startsWith(path)) },
    { label: 'Sobre', to: '/contact', active: inContact && hash !== '#contato' },
    { label: 'Contato', to: '/contact#contato', active: inContact && hash === '#contato' },
  ];

  return (
    <header className="ftl-header">
      <div className="ftl-wrap">
        <Link className="ftl-brand" to="/">
          <span className="ftl-mark" aria-hidden="true"></span>
          FerreiraTechLab
        </Link>
        <nav aria-label="Principal">
          {links.map((link) => (
            <Link key={link.label} to={link.to} aria-current={link.active ? 'page' : undefined}>
              {link.label}
            </Link>
          ))}
          <a href="https://github.com/FerreiraTechLab" target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
