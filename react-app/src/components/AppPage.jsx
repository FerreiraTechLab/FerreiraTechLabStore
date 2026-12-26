import { Link } from 'react-router-dom';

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
// facts: [rótulo, valor]; screenshots: { src, alt }.
function AppPage({ name, logo, summary, downloadUrl, repoUrl, notice, screenshots = [], features, requirements, permissions, changelog, facts = [] }) {
  const knownFacts = facts.filter(([, value]) => value);

  return (
    <main className="ftl-page ftl-wrap">
      <header className="ftl-intro ftl-intro-store ftl-app-intro">
        <img src={logo} alt="" />
        <div>
          <p className="ftl-byline"><Link to="/store">← Loja</Link></p>
          <h1>{name}</h1>
          {summary && <p>{summary}</p>}
          {(downloadUrl || repoUrl) && (
            <div className="ftl-buttons">
              {downloadUrl && (
                <a className="ftl-button" href={downloadUrl} target="_blank" rel="noopener noreferrer">Baixar APK</a>
              )}
              {repoUrl && (
                <a className="ftl-button ftl-button-quiet" href={repoUrl} target="_blank" rel="noopener noreferrer">Ver código ↗</a>
              )}
            </div>
          )}
          {!downloadUrl && notice && <p className="ftl-notice">{notice}</p>}
        </div>
      </header>

      {screenshots.length > 0 && (
        <section className="ftl-section">
          <h2>Telas</h2>
          <div className="ftl-screens" role="region" aria-label={`Telas do ${name}`} tabIndex={0}>
            {screenshots.map(({ src, alt }) => (
              <a key={src} href={src} target="_blank" rel="noopener noreferrer">
                <img src={src} alt={alt} />
              </a>
            ))}
          </div>
        </section>
      )}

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
