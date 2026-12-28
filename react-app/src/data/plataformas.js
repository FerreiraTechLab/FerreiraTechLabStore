import { linkSeguro } from './linkSeguro';

// As chaves são as mesmas do portal e do painel (formatos.js)
export const SISTEMAS = [['android', 'Android'], ['linux', 'Linux'], ['windows', 'Windows']];

const FORMATOS = {
  apk: { sistema: 'android', nome: 'APK', ajuda: 'Celulares e tablets Android' },
  appimage: { sistema: 'linux', nome: 'AppImage', ajuda: 'Qualquer Linux. Marque como executável e abra, sem instalar' },
  deb: { sistema: 'linux', nome: 'DEB', ajuda: 'Ubuntu, Debian, Mint' },
  rpm: { sistema: 'linux', nome: 'RPM', ajuda: 'Fedora, openSUSE' },
  exe: { sistema: 'windows', nome: 'EXE', ajuda: 'O Windows pode mostrar um aviso se o programa não tiver assinatura digital' },
};

const ARQUITETURAS = { x86_64: '64 bits', x86: '32 bits', arm64: 'ARM 64 bits', arm: 'ARM 32 bits' };

// Apps de antes da loja multiplataforma não têm "sistemas": são todos de Android
export const sistemasDe = (app) => (app.sistemas?.length ? app.sistemas : ['android']);

const megas = (valor) => Number(valor) > 0 && `${Math.max(Number(valor), 0.1).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} MB`;

// Resultado do VirusTotal gravado pelo painel para um arquivo.
// Devolve null se não houver, ou se for de outro arquivo que não o da loja.
function analiseDe({ sha256, acusaram, total, quando } = {}, doArquivo) {
  if (!/^[0-9a-f]{64}$/.test(sha256) || !(acusaram >= 0) || !(total > 0) || (doArquivo && doArquivo !== sha256)) return null;
  return {
    estado: acusaram ? 'acusado' : 'limpo',
    texto: acusaram ? `${acusaram} de ${total} antivírus ${acusaram === 1 ? 'acusou' : 'acusaram'}` : `Nenhum de ${total} antivírus acusou`,
    quando,
    link: `https://www.virustotal.com/gui/file/${sha256}`,
  };
}

// Os arquivos que dá para baixar, na ordem de FORMATOS
export function downloadsDe(app) {
  const apk = { url: app.apkUrl, versao: app.versao, tamanho: app.tamanhoDownload };
  return Object.entries(FORMATOS)
    .map(([formato, info]) => {
      const { url, versao, tamanho, arquitetura } = (formato === 'apk' ? apk : app.pc?.[formato]) || {};
      return {
        ...info,
        formato,
        url: linkSeguro(url),
        // Bloqueado pelo painel: o link gravado já não funciona
        suspenso: app.bloqueados?.[formato],
        analise: analiseDe(app.virustotal?.[formato], app.pc?.[formato]?.sha256),
        dados: [versao && `Versão ${versao}`, ARQUITETURAS[arquitetura], megas(tamanho)].filter(Boolean).join(' · '),
      };
    })
    .filter(({ url, sistema }) => url && sistemasDe(app).includes(sistema));
}

// O sistema de quem está visitando, ou undefined se a loja não tiver nada para ele (iPhone, Mac…)
export function sistemaDoVisitante(agente = navigator.userAgent) {
  if (/Android/i.test(agente)) return 'android'; // vem antes: o Android também se diz Linux
  if (/Windows NT/i.test(agente)) return 'windows';
  return /Linux/i.test(agente) ? 'linux' : undefined;
}
export const visitanteNoCelular = (agente = navigator.userAgent) => /Android|iPhone|iPad|Mobile/i.test(agente);
