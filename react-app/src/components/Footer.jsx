import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="ftl-footer">
      <div className="ftl-wrap">
        <p>© {new Date().getFullYear()} Ferreira Tech Lab · Weslei Ferreira Santos</p>
        <nav aria-label="Rodapé">
          <Link to="/rules">Envie seu app</Link>
          <a href="https://github.com/FerreiraTechLab" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/weslei-ferreira-64a123208/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
