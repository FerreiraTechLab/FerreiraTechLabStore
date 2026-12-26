import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="ftl-page ftl-wrap">
      <header className="ftl-intro">
        <h1>Página não encontrada</h1>
        <p>O endereço mudou ou não existe mais.</p>
        <p><Link className="ftl-action" to="/projects">Ver os projetos</Link></p>
      </header>
    </main>
  );
}

export default NotFound;
