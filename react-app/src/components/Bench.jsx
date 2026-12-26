import { Link } from 'react-router-dom';

// A bancada do laboratório: um objeto por projeto, apoiado na prateleira.
// Todos os desenhos usam viewBox 0 0 170 170, com o chão em y=170.
const INK = '#1d1b19';

const note = (x, y) => (
  <g key={x} className="bench-note">
    <path d={`M${x + 5} ${y}v-20`} stroke="#fff" strokeWidth="2.5" />
    <ellipse cx={x} cy={y} rx="6" ry="4.5" fill="#fff" transform={`rotate(-20 ${x} ${y})`} />
  </g>
);

const OBJECTS = [
  {
    name: 'Symphony',
    to: '/symphony',
    art: (
      <>
        <path d="M85 104v60M52 168l33-22 33 22" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M14 22h142l-8 88H22z" fill="#4a3285" />
        <path d="M16 110h138v8H16z" fill={INK} />
        <path d="M30 42h110M31 54h108M32 66h106M33 78h104M34 90h102" stroke="#fff" strokeOpacity=".45" strokeWidth="1.5" />
        {[[46, 90], [68, 78], [90, 54], [112, 66], [130, 42]].map(([x, y]) => note(x, y + 2))}
      </>
    ),
  },
  {
    name: 'Hórus-CDS',
    to: '/horus',
    art: (
      <>
        <path d="M70 136h30l6 30H64z" fill={INK} />
        <path d="M46 164h78v6H46z" fill={INK} />
        <rect x="4" y="26" width="162" height="114" rx="8" fill={INK} />
        <rect x="12" y="34" width="146" height="98" rx="3" fill="#0c1b33" />
        <g fill="none" stroke="#35c3f3" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M38 58c28-18 72-18 100 0" />
          <path d="M34 82c26-26 66-26 92 0l16 2M34 82c26 20 66 20 92 0" />
          <path d="M70 97l-3 24 13-23M90 97c6 18 20 28 34 22 10-5 8-16-2-15" />
        </g>
        <circle className="bench-pupil" cx="80" cy="79" r="11" fill="#35c3f3" />
      </>
    ),
  },
  {
    name: 'MicroBotPy',
    to: '/microbotpy',
    art: (
      <g className="bench-robot">
        <path d="M85 40V20" stroke={INK} strokeWidth="5" />
        <circle cx="85" cy="16" r="8" fill="#ffd166" />
        <rect x="38" y="40" width="94" height="50" rx="10" fill="#0c3325" />
        <circle cx="66" cy="65" r="11" fill="#e3f6ea" />
        <circle cx="104" cy="65" r="11" fill="#e3f6ea" />
        <circle cx="69" cy="65" r="5" fill="#0c3325" />
        <circle cx="107" cy="65" r="5" fill="#0c3325" />
        <rect x="22" y="94" width="126" height="50" rx="8" fill="#087a55" />
        <rect x="58" y="106" width="54" height="26" rx="3" fill="#e3f6ea" />
        <text x="85" y="124" textAnchor="middle" fontFamily="'Ubuntu Mono', monospace" fontWeight="700" fontSize="15" fill="#0c3325">ESP32</text>
        {[46, 124].map((x) => (
          <g key={x}>
            <circle cx={x} cy="148" r="22" fill={INK} />
            <circle cx={x} cy="148" r="8" fill="#e3f6ea" />
          </g>
        ))}
      </g>
    ),
  },
  {
    name: 'PortBench',
    href: 'https://portbench-ferreiratechlab.web.app/pt-br/',
    art: (
      <>
        <rect x="26" y="14" width="118" height="156" rx="14" fill="#efe9f7" />
        <rect x="38" y="26" width="94" height="72" rx="5" fill="#211a37" />
        <rect x="44" y="32" width="82" height="60" fill="#4b2a85" />
        <circle cx="98" cy="62" r="13" fill="#ffdf85" />
        <path d="M44 78h14v-8h12v8h18v6h20v-8h12v8h6v8H44z" fill="#1d173b" />
        <path d="M52 112h12v12h12v12H64v12H52v-12H40v-12h12z" fill="#211a37" />
        <circle cx="106" cy="138" r="8" fill="#7753ce" />
        <circle cx="124" cy="122" r="8" fill="#e8492f" />
        <path d="M66 158h14M90 158h14" stroke="#211a37" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: 'KPM',
    href: 'https://kpm-ferreiratechlab.web.app/',
    art: (
      <>
        <g stroke="#07121f" strokeWidth="4" strokeDasharray="5 6">
          <path className="bench-link" d="M85 96L34 44M85 96V28M85 96l51-52" />
        </g>
        {[[34, 40], [85, 24], [136, 40]].map(([x, y]) => (
          <g key={x}>
            <rect x={x - 22} y={y - 15} width="44" height="30" rx="8" fill="#07121f" />
            <rect x={x - 9} y={y - 8} width="18" height="16" fill="#46dcae" />
          </g>
        ))}
        <rect x="14" y="94" width="142" height="76" rx="6" fill="#07121f" />
        <image href="/assets/img/kpm/logo.png" x="35" y="112" width="100" height="40" />
      </>
    ),
  },
  {
    name: 'ROM Splitter',
    href: 'https://github.com/FerreiraTechLab/ArkOs-DarkOS-ROM-Splitter/releases',
    art: (
      <>
        {[[8, '#1f2a5a', '#fff', 'SD1', -4], [92, '#f7c52b', '#1f2a5a', 'SD2', 4]].map(([x, fill, ink, label, tilt]) => (
          <g key={label} transform={`rotate(${tilt} ${x + 35} 170)`}>
            <path d={`M${x} 76a8 8 0 0 1 8-8h42l20 20v74a8 8 0 0 1-8 8H${x + 8}a8 8 0 0 1-8-8z`} fill={fill} />
            {[10, 21, 32, 43].map((p) => <rect key={p} x={x + p} y="75" width="6" height="14" fill="#fff" opacity=".85" />)}
            <text x={x + 10} y="116" fontFamily="'Ubuntu Mono', monospace" fontWeight="700" fontSize="20" fill={ink}>{label}</text>
            <path d={`M${x + 10} 130h50M${x + 10} 142h50M${x + 10} 154h30`} stroke={ink} strokeWidth="5" />
          </g>
        ))}
        <path className="bench-hop" d="M44 52c14-34 66-34 82-4m-15-3 15 4 5-15" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
];

function Bench() {
  return (
    <ul className="ftl-bench">
      {OBJECTS.map(({ name, to, href, art }) => {
        const content = (
          <>
            <svg viewBox="0 0 170 170" aria-hidden="true">{art}</svg>
            <span>{name}{href && <i> ↗</i>}</span>
          </>
        );
        return (
          <li key={name}>
            {to ? <Link to={to}>{content}</Link> : <a href={href} target="_blank" rel="noopener noreferrer">{content}</a>}
          </li>
        );
      })}
    </ul>
  );
}

export default Bench;
