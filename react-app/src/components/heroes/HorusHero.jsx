import { useState } from 'react';
import './heroes.css';

const BARS = Array.from({ length: 60 }, (_, i) => {
  const calm = 14 + ((i * 37) % 23);
  const inBurst = i >= 30 && i < 48;
  return { calm, attack: inBurst ? 88 + ((i * 29) % 52) : calm, inBurst };
});

function HorusHero({ onQuickStart }) {
  const [attack, setAttack] = useState(false);

  return (
    <header className={`hero-ho${attack ? ' is-attack' : ''}`}>
      <div className="ftl-wrap hero-ho-grid">
        <div>
          <p className="hero-context">TCC · Ciência da Computação · UESB</p>
          <h1>Hórus-CDS</h1>
          <p className="hero-lead">
            Vigia o tráfego de redes elétricas inteligentes e usa redes neurais (TCN) para
            reconhecer ataques DDoS.
          </p>
          <p className="hero-registry">Registro no INPI · Processo Nº BR512026003147-8</p>
          <div className="hero-buttons">
            <a className="hero-button" href="https://github.com/wesleiferreira98/Horus-CDS" target="_blank" rel="noopener noreferrer">
              Ver no GitHub ↗
            </a>
            <button type="button" className="hero-button hero-button-quiet" onClick={onQuickStart}>Quick Start</button>
          </div>
        </div>

        <svg className="hero-eye" viewBox="0 0 420 300" aria-hidden="true">
          <path className="eye-line" d="M36 78C110 22 268 14 388 70" />
          <path className="eye-line" d="M30 138C96 66 236 56 322 128L394 134" />
          <path className="eye-line" d="M30 138C104 190 236 194 322 128" />
          <circle className="eye-iris" cx="184" cy="128" r="40" />
          <circle className="eye-pupil" cx="184" cy="128" r="15" />
          <path className="eye-line" d="M150 178L142 268L176 180" />
          <path className="eye-line" d="M206 178C224 236 276 276 326 262C366 250 366 200 330 200C304 200 302 234 326 234" />
        </svg>
      </div>

      <div className="hero-traffic">
        <svg viewBox="0 0 1200 150" preserveAspectRatio="none" aria-hidden="true">
          {BARS.map((bar, i) => (
            <rect key={i} className={bar.inBurst ? 'burst' : undefined} x={i * 20 + 3} y="0" width="14" height="150"
              style={{ transform: `scaleY(${(attack ? bar.attack : bar.calm) / 150})`, transitionDelay: bar.inBurst ? `${(i - 30) * 25}ms` : '0ms' }} />
          ))}
        </svg>
      </div>
      <div className="hero-ho-status">
        <div className="ftl-wrap">
          <p role="status">{attack ? 'Ataque detectado: pico anormal de requisições' : 'Tráfego normal'}</p>
          <button type="button" onClick={() => setAttack(!attack)}>
            {attack ? 'Voltar ao normal' : 'Simular um ataque'}
          </button>
          <small>Ilustração, sem dados reais</small>
        </div>
      </div>
    </header>
  );
}

export default HorusHero;
