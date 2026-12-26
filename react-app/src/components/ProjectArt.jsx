// Uma imagem por projeto. São decorativas: o texto ao lado já descreve cada um.

function SymphonyArt() {
  // Pauta musical: cada linha é um nível do continuum e cada nota, uma aplicação alocada.
  const notes = [[150, 190], [205, 160], [262, 190], [318, 100], [372, 130], [428, 70], [484, 160], [538, 100]];
  return (
    <svg viewBox="0 0 600 260" aria-hidden="true">
      {[70, 100, 130, 160, 190].map((y) => (
        <line key={y} x1="96" x2="580" y1={y} y2={y} stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
      ))}
      <g fill="#fff" fontFamily="'Ubuntu Mono', monospace" fontSize="17">
        <text x="20" y="76">nuvem</text>
        <text x="20" y="136">borda</text>
        <text x="20" y="196">IoT</text>
      </g>
      <polyline points={notes.map((n) => n.join(',')).join(' ')} fill="none" stroke="#ffd37a" strokeWidth="2" strokeDasharray="5 6" />
      {notes.map(([x, y]) => (
        <g key={x}>
          <line x1={x + 11} x2={x + 11} y1={y} y2={y - 48} stroke="#fff" strokeWidth="3" />
          <ellipse cx={x} cy={y} rx="13" ry="10" fill="#fff" transform={`rotate(-18 ${x} ${y})`} />
        </g>
      ))}
    </svg>
  );
}

function HorusArt() {
  return (
    <svg viewBox="0 0 520 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {Array.from({ length: 26 }, (_, i) => {
        const burst = i > 18 && i < 25;
        const height = burst ? 70 + ((i * 29) % 40) : 12 + ((i * 37) % 22);
        return <rect key={i} x={i * 20 + 3} y={260 - height} width="14" height={height} fill={burst ? '#ff5c4d' : '#2d5f94'} />;
      })}
      <g transform="translate(56 14) scale(.72)">
        <g fill="none" stroke="#35c3f3" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
          <path d="M36 78C110 22 268 14 388 70" />
          <path d="M30 138C96 66 236 56 322 128L394 134M30 138C104 190 236 194 322 128" />
          <path d="M150 178L142 268L176 180M206 178C224 236 276 276 326 262C366 250 366 200 330 200C304 200 302 234 326 234" />
        </g>
        <circle cx="200" cy="128" r="40" fill="#35c3f3" />
        <circle cx="200" cy="128" r="15" fill="#0c1b33" />
      </g>
    </svg>
  );
}

function MicroBotArt() {
  const pins = Array.from({ length: 12 }, (_, i) => 92 + i * 20);
  return (
    <svg viewBox="0 0 400 200" aria-hidden="true">
      <rect x="70" y="40" width="262" height="120" rx="8" fill="#12382b" />
      {pins.map((x) => (
        <g key={x} fill="#e9c767">
          <rect x={x - 5} y="28" width="10" height="18" />
          <rect x={x - 5} y="154" width="10" height="18" />
        </g>
      ))}
      <rect x="190" y="62" width="106" height="76" rx="3" fill="#cfd6d2" />
      <text x="243" y="106" textAnchor="middle" fontFamily="'Ubuntu Mono', monospace" fontWeight="700" fontSize="20" fill="#12382b">ESP32</text>
      <path d="M304 58h18v14h-18v14h18v14h-18v14h18v14h-18v14h18" fill="none" stroke="#e9c767" strokeWidth="3" />
      <rect x="58" y="80" width="30" height="40" rx="3" fill="#aab4af" />
      <rect x="112" y="64" width="18" height="18" rx="2" fill="#0a221a" />
      <rect x="112" y="118" width="18" height="18" rx="2" fill="#0a221a" />
      <circle cx="158" cy="100" r="7" fill="#ff7a45" />
    </svg>
  );
}

function PortBenchArt() {
  return (
    <svg viewBox="0 0 320 160" aria-hidden="true">
      <rect x="34" y="24" width="252" height="116" rx="30" fill="#efe9f7" stroke="#151228" strokeWidth="4" />
      <rect x="96" y="36" width="128" height="92" rx="8" fill="#282339" />
      <rect x="104" y="44" width="112" height="76" fill="#4b2a85" />
      <circle cx="176" cy="92" r="18" fill="#ffdf85" />
      <path d="M104 98h16v-8h14v8h22v8h26v-10h16v8h18v16H104z" fill="#1d173b" />
      <path d="M56 66h12v12h12v12H68v12H56V90H44V78h12z" fill="#39354a" />
      <g fill="#7753ce">
        <circle cx="240" cy="84" r="7" />
        <circle cx="255" cy="69" r="7" />
        <circle cx="255" cy="99" r="7" />
      </g>
      <circle cx="270" cy="84" r="7" fill="#ff794d" />
    </svg>
  );
}

function KpmArt() {
  const peers = [[52, 42], [268, 42], [52, 124], [268, 124]];
  return (
    <div className="ftl-kpm-art">
      <svg viewBox="0 0 320 160" aria-hidden="true">
        {peers.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <line x1="160" y1="82" x2={x} y2={y} stroke="#46dcae" strokeWidth="2" strokeDasharray="4 6" />
            <rect x={x - 20} y={y - 13} width="40" height="26" rx="8" fill="#0f2235" stroke="#46dcae" strokeWidth="2" />
            <rect x={x - 8} y={y - 7} width="16" height="14" fill="#46dcae" />
          </g>
        ))}
      </svg>
      <img src="/assets/img/kpm/logo.png" alt="" />
    </div>
  );
}

function RomSplitterArt() {
  const card = 'M0 8a8 8 0 0 1 8-8h50l22 22v82a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8z';
  return (
    <svg viewBox="0 0 320 160" aria-hidden="true">
      {[[40, 'SD1', '#1f2a5a', '#fff', 3], [200, 'SD2', '#fff', '#1f2a5a', 2]].map(([x, label, fill, ink, games]) => (
        <g key={label} transform={`translate(${x} 24)`}>
          <path d={card} fill={fill} stroke="#1f2a5a" strokeWidth="3" />
          {[12, 24, 36, 48].map((p) => <rect key={p} x={p} y="8" width="7" height="16" fill="#e2a900" />)}
          <text x="12" y="50" fontFamily="'Ubuntu Mono', monospace" fontWeight="700" fontSize="20" fill={ink}>{label}</text>
          {Array.from({ length: games }, (_, i) => (
            <rect key={i} x="12" y={62 + i * 14} width="56" height="8" fill={ink} opacity=".75" />
          ))}
        </g>
      ))}
      <path d="M134 80h48m-12-11 12 11-12 11" fill="none" stroke="#1f2a5a" strokeWidth="4" />
    </svg>
  );
}

const ART = {
  symphony: SymphonyArt,
  horus: HorusArt,
  microbotpy: MicroBotArt,
  portbench: PortBenchArt,
  kpm: KpmArt,
  romsplitter: RomSplitterArt,
};

function ProjectArt({ id }) {
  const Art = ART[id];
  return (
    <div className={`ftl-art ftl-art-${id}`}>
      <Art />
    </div>
  );
}

export default ProjectArt;
