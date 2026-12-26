// Fonte única dos projetos exibidos na home, em /projects e na loja (/store).
// action.to = página deste site; action.href = endereço externo.

export const research = [
  {
    id: 'symphony',
    name: 'Symphony',
    summary:
      'Decide onde executar cada aplicação entre dispositivos IoT, borda e nuvem, usando aprendizado por reforço para cumprir prazos.',
    facts: ['Mestrado · PGCOMP/UFBA', 'Em andamento'],
    result: 'Cumpre 80,1% dos prazos em simulação, contra 68,7% da melhor regra simples.',
    action: { label: 'Ver projeto', to: '/symphony' },
  },
  {
    id: 'horus',
    name: 'Hórus-CDS',
    summary:
      'Detecta ataques DDoS em redes elétricas inteligentes com redes neurais e mostra o tráfego em um painel.',
    facts: ['TCC · UESB', 'INPI BR512026003147-8'],
    action: { label: 'Ver projeto', to: '/horus' },
  },
  {
    id: 'microbotpy',
    name: 'MicroBotPy',
    summary:
      'Framework em MicroPython para quem está começando a programar robôs com ESP32.',
    facts: ['Iniciação científica · UESB', 'INPI BR512023003083-0'],
    action: { label: 'Ver projeto', to: '/microbotpy' },
  },
];

// A ordem importa: é o caminho de um jogo até o console.
export const handhelds = [
  {
    id: 'portbench',
    step: 'Testar',
    name: 'PortBench',
    summary: 'Roda o firmware de portáteis em uma VM no PC, para testar ports sem ter o aparelho.',
    facts: ['Linux', 'GPL-2.0'],
    action: { label: 'Visitar site', href: 'https://portbench-ferreiratechlab.web.app/pt-br/' },
  },
  {
    id: 'kpm',
    step: 'Distribuir',
    name: 'KPM',
    summary: 'Publica e instala ports de console para console, com BitTorrent e catálogo assinado.',
    facts: ['Consoles com PortMaster', 'Alfa fechada'],
    action: { label: 'Visitar site', href: 'https://kpm-ferreiratechlab.web.app/' },
  },
  {
    id: 'romsplitter',
    step: 'Organizar',
    name: 'ROM Splitter',
    summary: 'Divide os jogos entre dois cartões SD, e o console continua vendo uma só biblioteca.',
    facts: ['ArkOS e dArkOS', '1.0.0-rc19 · GPL-3.0'],
    // Trocar pelo site do projeto quando ele for publicado.
    action: {
      label: 'Baixar no GitHub',
      href: 'https://github.com/FerreiraTechLab/ArkOs-DarkOS-ROM-Splitter/releases',
    },
  },
];

// Os demais aplicativos da loja vêm do Firestore (useStoreApps.js).
export const apps = [
  {
    id: 'sharexpress',
    name: 'ShareXpress',
    logo: '/assets/img/sharexpress/app-logo.png',
    screenshot: '/assets/img/sharexpress/captura1.png',
    category: 'Multiplataforma',
    summary: 'Compartilha arquivos e textos entre dispositivos e sistemas diferentes.',
    to: '/sharexpress',
  },
  {
    id: 'torrentwave',
    name: 'TorrentWave',
    logo: '/assets/img/torrentwave/app-logo.png',
    category: 'Em breve',
    summary: 'Cliente torrent para dispositivos móveis.',
  },
];
