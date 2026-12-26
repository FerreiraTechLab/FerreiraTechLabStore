import { useState, useEffect } from 'react';
import { collection, getDocsFromServer } from 'firebase/firestore';
import { db } from '../services/firebaseConfig';
import { ResearchSection, HandheldSection, AppsSection } from '../components/ProjectSections';

const corrigirTexto = (texto) => texto?.replace(/\butilitario\b/gi, 'Utilitário');

function Projects() {
  const [storeApps, setStoreApps] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const fetchApps = async () => {
      try {
        // getDocs() devolve uma lista vazia quando está offline; esta versão lança erro
        const snapshot = await getDocsFromServer(collection(db, 'apps'));
        setStoreApps(
          snapshot.docs.map((doc) => {
            const data = doc.data();
            const categoria = corrigirTexto(data.categoria);
            const descricao = corrigirTexto(data.descricaoCurta);
            return {
              id: doc.id,
              name: corrigirTexto(data.nome),
              logo: data.logoUrl,
              summary: [categoria, descricao].filter(Boolean).join(' · '),
              to: `/project/${doc.id}`,
            };
          })
        );
        setStatus('ready');
      } catch (error) {
        console.error('Erro ao buscar apps:', error);
        setStatus('error');
      }
    };

    fetchApps();
  }, []);

  return (
    <main className="ftl-page ftl-wrap">
      <header className="ftl-intro">
        <h1>Projetos</h1>
        <p>Pesquisa acadêmica, ferramentas para portáteis retrô e aplicativos.</p>
      </header>

      <ResearchSection />
      <HandheldSection />
      <AppsSection extraApps={storeApps}>
        {status === 'loading' && <p className="ftl-notice" role="status">Carregando os outros aplicativos…</p>}
        {status === 'error' && (
          <p className="ftl-notice" role="alert">
            Não foi possível carregar os outros aplicativos. Verifique sua conexão e recarregue a página.
          </p>
        )}
      </AppsSection>
    </main>
  );
}

export default Projects;
