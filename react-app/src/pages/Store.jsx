import { useState } from 'react';
import { Link } from 'react-router-dom';
import Atualizacao from '../components/Atualizacao';
import Baixar from '../components/Baixar';
import IconeSistema from '../components/IconeSistema';
import Phones from '../components/Phones';
import Selo from '../components/Selo';
import SeloVirusTotal from '../components/SeloVirusTotal';
import Sistemas from '../components/Sistemas';
import Suspensos from '../components/Suspensos';
import { SISTEMAS } from '../data/plataformas';
import useStoreApps from '../data/useStoreApps';

function StoreCard({ app }) {
  return (
    <li className="ftl-store-card">
      <div className={`ftl-store-media${app.screenshot ? '' : ' is-logo'}${app.wide ? ' is-pc' : ''}`}>
        <img src={app.screenshot || app.logo || '/assets/img/logo.png'} alt="" loading="lazy" />
      </div>
      <div className="ftl-store-body">
        <div className="ftl-store-name">
          <img src={app.logo || '/assets/img/logo.png'} alt="" loading="lazy" />
          <div>
            <h3>{app.name}</h3>
            {app.developer && <p className="ftl-developer">por {app.developer}</p>}
            <p>{app.category}</p>
          </div>
        </div>
        {app.substituto && <div><Selo estado="descontinuado">Descontinuado</Selo></div>}
        <SeloVirusTotal downloads={app.downloads} />
        <Suspensos downloads={app.downloads} />
        <p>{app.summary}</p>
        <Sistemas sistemas={app.sistemas} />
        <Atualizacao atualizacao={app.atualizacao} />
        {app.to ? (
          <div className="ftl-buttons">
            <Baixar nome={app.name} downloads={app.downloads} />
            {app.substituto && <Link className="ftl-button" to={app.substituto.to}>Ver o {app.substituto.nome}</Link>}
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

// opcoes: [valor, rótulo]
function Filtro({ rotulo, opcoes, valor, mudar, icones }) {
  return (
    <div className="ftl-filters" role="group" aria-label={`Filtrar por ${rotulo}`}>
      {opcoes.map(([chave, nome]) => (
        <button key={chave} type="button" aria-pressed={chave === valor} onClick={() => mudar(chave)}>
          {icones && chave !== 'Todos' && <IconeSistema sistema={chave} />}{nome}
        </button>
      ))}
    </div>
  );
}

function Store() {
  const { apps, status } = useStoreApps();
  const [category, setCategory] = useState('Todos');
  const categories = ['Todos', ...new Set(apps.map((app) => app.category))];
  const [sistema, setSistema] = useState('Todos');
  const sistemas = SISTEMAS.filter(([chave]) => apps.some((app) => app.sistemas?.includes(chave)));
  const visible = apps.filter((app) =>
    (category === 'Todos' || app.category === category) && (sistema === 'Todos' || app.sistemas?.includes(sistema)));

  return (
    <main className="ftl-page ftl-wrap">
      <header className="ftl-intro ftl-intro-store ftl-intro-phones">
        <div>
          <h1>Loja de aplicativos</h1>
          <p>Aplicativos de código aberto, para baixar direto no seu aparelho.</p>
        </div>
        <Phones />
      </header>

      <section className="ftl-section" aria-label="Aplicativos">
        {sistemas.length > 1 && (
          <Filtro rotulo="sistema" opcoes={[['Todos', 'Todos os sistemas'], ...sistemas]} valor={sistema} mudar={setSistema} icones />
        )}
        <Filtro rotulo="categoria" opcoes={categories.map((name) => [name, name])} valor={category} mudar={setCategory} />

        {status === 'loading' && <p className="ftl-notice" role="status">Carregando aplicativos…</p>}
        {status === 'error' && (
          <p className="ftl-notice" role="alert">
            Não foi possível carregar todos os aplicativos. Verifique sua conexão e recarregue a página.
          </p>
        )}

        {status === 'ready' && !visible.length && <p className="ftl-notice" role="status">Nenhum aplicativo com esses filtros.</p>}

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
