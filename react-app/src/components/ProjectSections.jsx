import { Link } from 'react-router-dom';
import ProjectArt from './ProjectArt';
import Phones from './Phones';
import { research, handhelds } from '../data/projects';

function ProjectAction({ action, name }) {
  if (action.to) {
    return (
      <Link className="ftl-action" to={action.to}>
        {action.label}<span className="visually-hidden">: {name}</span> →
      </Link>
    );
  }
  return (
    <a className="ftl-action" href={action.href} target="_blank" rel="noopener noreferrer">
      {action.label}<span className="visually-hidden">: {name} (abre em nova aba)</span> ↗
    </a>
  );
}

function ProjectCard({ project }) {
  return (
    <article className={`ftl-card ftl-card-${project.id}`}>
      <ProjectArt id={project.id} />
      <div className="ftl-card-body">
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        {project.result && <p className="ftl-result">{project.result}</p>}
        <ul className="ftl-facts">
          {project.facts.map((fact) => <li key={fact}>{fact}</li>)}
        </ul>
        <ProjectAction action={project.action} name={project.name} />
      </div>
    </article>
  );
}

export function ResearchSection() {
  return (
    <section className="ftl-section" aria-labelledby="pesquisa">
      <h2 id="pesquisa">Pesquisa e educação</h2>
      <div className="ftl-research">
        {research.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  );
}

export function HandheldSection() {
  return (
    <section className="ftl-section" aria-labelledby="portateis">
      <h2 id="portateis">Portáteis retrô</h2>
      <p className="ftl-section-note">
        Três ferramentas para o caminho de um jogo até o console.
      </p>
      <ol className="ftl-steps">
        {handhelds.map((project) => (
          <li key={project.id}>
            <span className="ftl-step">{project.step}</span>
            <ProjectCard project={project} />
          </li>
        ))}
      </ol>
    </section>
  );
}

// Convite para a loja, que tem página própria.
export function StoreTeaser() {
  return (
    <section className="ftl-teaser" aria-labelledby="aplicativos">
      <div>
        <h2 id="aplicativos">Loja de aplicativos</h2>
        <p>Área Salva, PDF Shield, ShareXpress e outros aplicativos Android do laboratório.</p>
        <Link className="ftl-button" to="/store">Abrir a loja</Link>
      </div>
      <Phones />
    </section>
  );
}
