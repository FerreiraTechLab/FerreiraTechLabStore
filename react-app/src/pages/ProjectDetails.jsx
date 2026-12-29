import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { doc, getDocFromServer } from 'firebase/firestore';
import { db } from '../services/firebaseConfig';
import AppPage from '../components/AppPage';
import { atualizacaoDe } from '../data/atualizacao';
import { descontinuados } from '../data/descontinuados';
import { linkSeguro } from '../data/linkSeguro';
import { listarPermissoes } from '../data/permissoes';
import { downloadsDe, sistemasDe } from '../data/plataformas';

// O portal novo grava listas; os apps antigos têm tudo em um texto só.
const split = (text, separator) =>
  Array.isArray(text) ? text : (text || '').split(separator).map((item) => item.trim().replace(/,$/, '')).filter(Boolean);

// A lista vem em um texto só; vírgula seguida de minúscula faz parte da frase.
const ITEM = /,\s*(?=\p{Lu})/u;

const size = (value) => value && `~${value} MiB`;

// Um app só de Android tem a ficha de sempre; com PC, cada arquivo tem a própria versão
const fichaDe = (app, downloads) =>
  sistemasDe(app).some((sistema) => sistema !== 'android')
    ? downloads.map(({ nome, dados }) => [nome, dados])
    : [
        ['Versão', app.versao],
        ['Arquitetura', Array.isArray(app.arquiteturaSuportada) && app.arquiteturaSuportada.join(', ')],
        ['Download', size(app.tamanhoDownload)],
        ['Instalado', size(app.tamanhoInstalado)],
      ];

const telas = (urls, nome, onde = '') => (urls || []).map((src, index) => ({ src, alt: `Tela ${index + 1} do ${nome}${onde}` }));

function Message({ title, children, ...props }) {
  return (
    <main className="ftl-page ftl-wrap">
      <header className="ftl-intro" {...props}>
        <h1>{title}</h1>
        {children}
      </header>
    </main>
  );
}

function ProjectDetails() {
  const { appId } = useParams();
  const [result, setResult] = useState({});

  useEffect(() => {
    let active = true;

    const fetchApp = async () => {
      try {
        const snapshot = await getDocFromServer(doc(db, 'apps', appId));
        if (active) setResult({ appId, app: snapshot.data() });
      } catch (error) {
        console.error('Erro ao buscar detalhes:', error);
        if (active) setResult({ appId, error: true });
      }
    };

    fetchApp();
    return () => {
      active = false;
    };
  }, [appId]);

  if (result.appId !== appId) {
    return <Message title="Carregando aplicativo…" role="status" />;
  }

  const back = <p><Link className="ftl-action" to="/store">Ver todos os aplicativos</Link></p>;

  if (result.error) {
    return (
      <Message title="Não foi possível carregar o aplicativo" role="alert">
        <p>Verifique sua conexão e recarregue a página.</p>
        {back}
      </Message>
    );
  }

  const { app } = result;

  if (!app) {
    return (
      <Message title="Aplicativo não encontrado">
        <p>Ele não existe ou foi removido.</p>
        {back}
      </Message>
    );
  }

  const substituto = descontinuados[appId];
  const downloads = substituto ? [] : downloadsDe(app);
  return (
    <AppPage
      name={app.nome}
      developer={app.userNome}
      atualizacao={atualizacaoDe(app)}
      logo={app.logoUrl || '/assets/img/logo.png'}
      summary={app.descricaoCurta}
      sistemas={sistemasDe(app)}
      downloads={downloads}
      substituto={substituto}
      repoUrl={linkSeguro(app.repoLink || app.repoUrl)}
      notice="O download ainda não está disponível."
      screenshots={telas(app.screenshotsUrls, app.nome)}
      pcScreenshots={telas(app.telasPcUrls, app.nome, ' no computador')}
      features={split(app.funcionalidades, ITEM)}
      requirements={split(app.requisitos, /\n|,\s*(?=\p{Lu})/u)}
      permissions={listarPermissoes(app.permissoes)}
      changelog={split(app.changelog, '\n')}
      facts={[
        ...fichaDe(app, downloads),
        ['Licença', app.licenca],
      ]}
    />
  );
}

export default ProjectDetails;
