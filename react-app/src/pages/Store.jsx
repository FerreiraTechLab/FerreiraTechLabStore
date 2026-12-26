import { useState } from 'react';
import { Link } from 'react-router-dom';
import Phones from '../components/Phones';
import useStoreApps from '../data/useStoreApps';

function StoreCard({ app }) {
  return (
    <li className="ftl-store-card">
      <div className={`ftl-store-media${app.screenshot ? '' : ' is-logo'}`}>
        <img src={app.screenshot || app.logo || '/assets/img/logo.png'} alt="" loading="lazy" />
      </div>
      <div className="ftl-store-body">
        <div className="ftl-store-name">
          <img src={app.logo || '/assets/img/logo.png'} alt="" loading="lazy" />
          <div>
            <h3>{app.name}</h3>
            <p>{app.category}</p>
          </div>
        </div>
        <p>{app.summary}</p>
        {app.to ? (
          <div className="ftl-buttons">
            {app.downloadUrl && (
              <a className="ftl-button" href={app.downloadUrl} target="_blank" rel="noopener noreferrer">
                Baixar APK<span className="visually-hidden">: {app.name}</span>
              </a>
            )}
            <Link className="ftl-button ftl-button-quiet" to={app.to}>
              Detalhes<span className="visually-hidden">: {app.name}</span>
            </Link>
          </div>
        ) : (
          <p className="ftl-soon">Em desenvolvimento</p>
        )}
      </div>
    </li>
  );
}

function Store() {
  const { apps, status } = useStoreApps();
  const [category, setCategory] = useState('Todos');
  const categories = ['Todos', ...new Set(apps.map((app) => app.category))];
  const visible = apps.filter((app) => category === 'Todos' || app.category === category);

  return (
    <main className="ftl-page ftl-wrap">
      <header className="ftl-intro ftl-intro-store ftl-intro-phones">
        <div>
          <h1>Loja de aplicativos</h1>
          <p>Aplicativos Android do laboratório, para baixar direto no celular.</p>
        </div>
        <Phones />
      </header>

      <section className="ftl-section" aria-label="Aplicativos">
        <div className="ftl-filters" role="group" aria-label="Filtrar por categoria">
          {categories.map((name) => (
            <button key={name} type="button" aria-pressed={name === category} onClick={() => setCategory(name)}>
              {name}
            </button>
          ))}
        </div>

        {status === 'loading' && <p className="ftl-notice" role="status">Carregando aplicativos…</p>}
        {status === 'error' && (
          <p className="ftl-notice" role="alert">
            Não foi possível carregar todos os aplicativos. Verifique sua conexão e recarregue a página.
          </p>
        )}

        <ul className="ftl-store">
          {visible.map((app) => <StoreCard key={app.id} app={app} />)}
        </ul>
      </section>

      <section className="ftl-section ftl-invite">
        <div>
          <h2>Tem um app de código aberto?</h2>
          <p>Ele também pode entrar na loja.</p>
        </div>
        <Link className="ftl-button" to="/rules">Envie seu app</Link>
      </section>
    </main>
  );
}

export default Store;
