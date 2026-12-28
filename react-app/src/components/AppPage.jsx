import { Link } from 'react-router-dom';
import { donoDoCodigo } from '../data/linkSeguro';
import Atualizacao from './Atualizacao';
import Baixar from './Baixar';
import SeloVirusTotal from './SeloVirusTotal';
import Sistemas from './Sistemas';
import Suspensos from './Suspensos';
import Telas from './Telas';

const List = ({ title, items }) =>
  items?.length > 0 && (
    <section>
      <h2>{title}</h2>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );

// Página de um aplicativo. Só mostra os blocos que têm conteúdo.
// facts: [rótulo, valor]; screenshots (celular) e pcScreenshots: { src, alt }; downloads: veja plataformas.js.
function AppPage({ name, developer, atualizacao, logo, summary, sistemas, downloads = [], repoUrl, notice, screenshots, pcScreenshots, features, requirements, permissions, changelog, facts = [] }) {
  const dono = donoDoCodigo(repoUrl);
  const knownFacts = facts.filter(([, value]) => value);

  return (
    <main className="ftl-page ftl-wrap">
      <header className="ftl-intro ftl-intro-store ftl-app-intro">
        <img src={logo} alt="" />
        <div>
          <p className="ftl-byline"><Link to="/store">← Loja</Link></p>
          <h1>{name}</h1>
          {(developer || dono) && (
            <p className="ftl-developer">
              {developer && <span>por <strong>{developer}</strong></span>}
              {dono && <span>código de <a href={dono.link} target="_blank" rel="noopener noreferrer">{dono.usuario}&nbsp;↗</a></span>}
            </p>
          )}
          <SeloVirusTotal downloads={downloads} detalhes />
          <Suspensos downloads={downloads} motivos />
          {summary && <p>{summary}</p>}
          <Sistemas sistemas={sistemas} />
          <Atualizacao atualizacao={atualizacao} completa />
          {(downloads.length > 0 || repoUrl) && (
            <div className="ftl-buttons">
              <Baixar nome={name} downloads={downloads} />
              {repoUrl && (
                <a className="ftl-button ftl-button-quiet" href={repoUrl} target="_blank" rel="noopener noreferrer">Ver código ↗</a>
              )}
            </div>
          )}
          {!downloads.length && notice && <p className="ftl-notice">{notice}</p>}
        </div>
      </header>

      <Telas nome={name} celular={screenshots} pc={pcScreenshots} />

      <div className="ftl-section ftl-app-info">
        <List title="O que faz" items={features} />
        <List title="Requisitos" items={requirements} />
        <List title="Permissões" items={permissions} />
        {knownFacts.length > 0 && (
          <section>
            <h2>Ficha técnica</h2>
            <dl className="ftl-skills">
              {knownFacts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        <List title="Mudanças" items={changelog} />
      </div>
    </main>
  );
}

export default AppPage;
