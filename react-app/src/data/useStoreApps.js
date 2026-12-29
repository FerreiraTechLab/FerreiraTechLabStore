import { useState, useEffect } from 'react';
import { collection, getDocsFromServer } from 'firebase/firestore';
import { db } from '../services/firebaseConfig';
import { apps as localApps } from './projects';
import { atualizacaoDe } from './atualizacao';
import { descontinuados } from './descontinuados';
import { downloadsDe, sistemasDe } from './plataformas';

const corrigirTexto = (texto) => texto?.replace(/\butilitario\b/gi, 'Utilitário');
const chave = (nome) => (nome || '').toLowerCase().replace(/\s+/g, '');

// Junta os apps do Firestore com os locais. Se o mesmo app estiver nos dois, vale o do Firestore.
function useStoreApps() {
  const [remoteApps, setRemoteApps] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const fetchApps = async () => {
      try {
        // getDocs() devolve uma lista vazia quando está offline; esta versão lança erro
        const snapshot = await getDocsFromServer(collection(db, 'apps'));
        setRemoteApps(
          snapshot.docs.map((doc) => {
            const data = doc.data();
            const local = localApps.find((app) => chave(app.name) === chave(data.nome));
            return {
              id: doc.id,
              name: corrigirTexto(data.nome),
              logo: data.logoUrl || local?.logo,
              screenshot: data.screenshotsUrls?.[0] || local?.screenshot || data.telasPcUrls?.[0],
              // Sem tela de celular, a capa é uma captura do computador, que é deitada
              wide: !data.screenshotsUrls?.length && !local?.screenshot && data.telasPcUrls?.length > 0,
              developer: data.userNome,
              atualizacao: atualizacaoDe(data),
              category: corrigirTexto(data.categoria) || 'Outros',
              summary: corrigirTexto(data.descricaoCurta),
              sistemas: sistemasDe(data),
              downloads: descontinuados[doc.id] ? [] : downloadsDe(data),
              substituto: descontinuados[doc.id],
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

  const remoteNames = remoteApps.map((app) => chave(app.name));
  const apps = [...remoteApps, ...localApps.filter((app) => !remoteNames.includes(chave(app.name)))];
  return { apps, status };
}

export default useStoreApps;
