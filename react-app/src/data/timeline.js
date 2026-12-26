// Trajetória exibida em /contact, do ano mais recente para o mais antigo.
// Cada item é um texto, ou { when, text, link } quando o mês ou um link importam.

export const timeline = [
  {
    year: 2026,
    summary: 'Primeiro ano completo do mestrado e início dos projetos para portáteis retrô.',
    items: [
      { when: 'mar', text: 'Registro de software do Hórus-CDS publicado no INPI (BR512026003147-8).' },
      { when: 'mai', text: 'SBRC’26, na Praia do Forte (BA), com trabalho aceito na categoria CTA.' },
      { when: 'jun–jul', text: 'Trabalho aceito no SBSeg’26, também na categoria CTA.' },
      { when: 'ago', text: 'Criação do ROM Splitter, que divide os jogos entre dois cartões SD.' },
      { when: 'out', text: 'Criação do KPM, que distribui ports entre consoles com BitTorrent.' },
      { when: '10 out', text: 'AWS Community Day Nordeste, no SENAI CIMATEC, em Salvador.' },
      { when: 'nov', text: 'Qualificação do mestrado e criação do PortBench, que virtualiza firmwares de portáteis no PC.' },
      { when: '5–7 dez', text: 'Bahia Tech Experience (BTX), em Salvador.' },
      { when: '12 dez', text: 'DevFest Salvador, na UCSal.' },
      {
        when: 'ano todo',
        text: 'Symphony: segunda geração, com redes neurais em grafos, e o Symphony Studio, interface web para os experimentos. Também estágio docente, pesquisa aplicada no projeto PGFN/UnB e inglês no PROFICI/UFBA.',
      },
    ],
  },
  {
    year: 2025,
    items: [
      'Ingresso no mestrado em Ciência da Computação (PGCOMP/UFBA), na linha de Ciência de Dados.',
      'Início do Symphony, orquestrador para ambientes IoT, borda e nuvem com aprendizado por reforço.',
      'Hórus-CDS com quatro versões do agente de detecção (RNN, LSTM, GRU e TCN), API Flask e interfaces desktop e web.',
      'Professor de Robótica Educacional do 6º ao 9º ano, com material próprio e uma plataforma de interpretação de pseudocódigo.',
      'Aplicativos Android de código aberto para segurança, utilidades e produtividade.',
      'Colaboração com a Integra Service e a PGFN-SERPRO em ingestão de dados e busca semântica.',
    ],
  },
  {
    year: 2024,
    items: [
      'Início do TCC em segurança de redes elétricas.',
      'Residência de software RESTIC 36, na trilha de Ciência de Dados.',
      'Conclusão do estágio na OPSS.',
    ],
  },
  {
    year: 2023,
    items: [
      'Estágio na OPSS (Otimização, Programação e Simulação de Sistemas), desenvolvendo aplicativos mobile.',
      'Minicursos de Python e desenvolvimento web na SeComp 2023 e de Linux na Semana de Integração 2023.1.',
      'Conclusão do estágio na CNSFS.',
    ],
  },
  { year: 2022, items: ['Apresentação de um projeto de carro autônomo na SeComp 2022.'] },
  {
    year: 2021,
    items: [
      {
        text: 'Iniciação científica no LARA, onde ajudei a criar o MicroBotPy, framework para programar robôs com ESP32.',
        link: { label: 'Código do LARA', href: 'https://github.com/wesleiferreira98/LARA' },
      },
    ],
  },
  {
    year: 2020,
    items: [
      'Transferência para Ciência da Computação na UESB.',
      'Início do estágio em Robótica na CNSFS.',
    ],
  },
  {
    year: 2019,
    items: [
      'Ingresso em Engenharia de Computação na FAINOR, onde completei 4 semestres.',
      'Primeiros projetos com microcontroladores, começando pelo Arduino.',
    ],
  },
  { year: 2018, items: ['Primeiros estudos de C++ e de desenvolvimento web.'] },
  { year: 2017, items: ['Primeiros programas em Python, com orientação dos meus professores de matemática.'] },
];
