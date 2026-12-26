import './heroes.css';

// Cada nota é uma aplicação; a altura na pauta indica onde ela foi executada.
const LINES = [40, 75, 110, 145, 180];
const NOTES = [
  [190, 180], [262, 145], [334, 110], [406, 180], [478, 75], [550, 110], [622, 40],
  [694, 145], [766, 110], [838, 180], [910, 75], [982, 145], [1054, 110],
];
const SWEEP = 9; // segundos que a batuta leva para cruzar a pauta

function SymphonyHero({ onResults }) {
  return (
    <header className="hero-sy">
      <div className="ftl-wrap">
        <p className="hero-context">Mestrado · PGCOMP/UFBA · em andamento</p>
        <h1>The Symphony Project</h1>
        <p className="hero-lead">
          Cada aplicação precisa tocar no lugar e no tempo certos. O Symphony rege: decide se ela
          roda no dispositivo, na borda ou na nuvem, sem perder o prazo.
        </p>
      </div>

      <svg className="hero-score" viewBox="0 0 1160 230" role="img"
        aria-label="Partitura em que as notas são aplicações distribuídas entre IoT, borda e nuvem">
        {LINES.map((y) => <line key={y} className="staff" x1="130" x2="1130" y1={y} y2={y} />)}
        <path className="staff" d="M130 40v140M1122 40v140M1130 40v140" />
        <text x="30" y="46">nuvem</text>
        <text x="30" y="116">borda</text>
        <text x="30" y="186">IoT</text>
        {NOTES.map(([x, y]) => (
          <g key={x} className="note" style={{ animationDelay: `${((x - 130) / 1000) * SWEEP}s`, animationDuration: `${SWEEP}s` }}>
            <line x1={y > 110 ? x + 12 : x - 12} x2={y > 110 ? x + 12 : x - 12} y1={y} y2={y > 110 ? y - 58 : y + 58} />
            <ellipse cx={x} cy={y} rx="15" ry="11" transform={`rotate(-20 ${x} ${y})`} />
          </g>
        ))}
        <line className="baton" x1="130" x2="130" y1="20" y2="200" style={{ animationDuration: `${SWEEP}s` }} />
      </svg>

      <div className="ftl-wrap hero-sy-notes">
        <p>
          Em simulação, cumpre <strong>80,1%</strong> dos prazos (SLA). A melhor regra simples
          cumpre <strong>68,7%</strong>, e o ótimo, que conhece o futuro, <strong>91,4%</strong>.
        </p>
        <button type="button" className="hero-button" onClick={onResults}>Ver resultados</button>
      </div>
    </header>
  );
}

export default SymphonyHero;
