import { useState } from 'react';
import './heroes.css';

const LAST = 4;
const COMMANDS = {
  frente: ['meu_motor.frenteMotor1(velocidade)', 'meu_motor.frenteMotor2(velocidade)'],
  tras: ['meu_motor.trazMotor1(velocidade)', 'meu_motor.trazMotor2(velocidade)'],
};

function MicroBotHero({ onQuickStart }) {
  const [position, setPosition] = useState(1);
  const [command, setCommand] = useState('frente');
  const nearObject = position === LAST;

  const run = (name) => {
    setCommand(name);
    setPosition((prev) => Math.min(LAST, Math.max(0, prev + (name === 'frente' ? 1 : -1))));
  };

  return (
    <header className="hero-mb">
      <div className="ftl-wrap">
        <div className="hero-mb-top">
          <div>
            <p className="hero-context">Iniciação científica · UESB</p>
            <h1>MicroBotPy</h1>
          </div>
          <div>
            <p className="hero-lead">
              Programe um robô com ESP32 chamando métodos em português, sem lidar com os detalhes
              do hardware.
            </p>
            <p className="hero-registry">Registrado no INPI · Processo Nº BR512023003083-0</p>
          </div>
        </div>

        <div className="hero-bench">
          <div className="hero-code">
            <pre><code>
              <span>meu_motor = Pacotes.Motor()</span>{'\n'}
              <span>meu_infra_dig = InfraDig()</span>{'\n\n'}
              {COMMANDS[command].map((line) => <mark key={line}>{line}{'\n'}</mark>)}{'\n'}
              <span>meu_infra_dig.haObjeto()</span>{'\n'}
              <output>{nearObject ? 'True' : 'False'}</output>
            </code></pre>
            <div className="hero-run">
              <button type="button" onClick={() => run('tras')} disabled={position === 0}>← Trás</button>
              <button type="button" onClick={() => run('frente')} disabled={nearObject}>Frente →</button>
            </div>
          </div>

          <svg className="hero-track" viewBox="0 0 640 300" role="img"
            aria-label={nearObject ? 'Robô parado em frente a um objeto' : 'Robô em uma pista, com um objeto à frente'}>
            <path className="track-line" d="M20 150H560" />
            <rect className="track-object" x="566" y="90" width="44" height="120" />
            <g className="robot" style={{ transform: `translateX(${position * 88}px)` }}>
              <rect className="wheel" x="52" y="82" width="62" height="24" rx="6" />
              <rect className="wheel" x="52" y="194" width="62" height="24" rx="6" />
              <rect className="body" x="30" y="104" width="124" height="92" rx="10" />
              <rect className="chip" x="52" y="126" width="60" height="48" rx="3" />
              <text x="82" y="156" textAnchor="middle">ESP32</text>
              <rect className="sensor" x="150" y="132" width="14" height="36" rx="3" />
              <path className={`beam${nearObject ? ' hit' : ''}`} d="M168 150L210 128V172Z" />
            </g>
          </svg>
        </div>

        <div className="hero-buttons">
          <button type="button" className="hero-button" onClick={onQuickStart}>Quick Start</button>
          <a className="hero-button hero-button-quiet" href="https://github.com/wesleiferreira98/MicroBotPy" target="_blank" rel="noopener noreferrer">
            Ver no GitHub ↗
          </a>
          <a className="hero-button hero-button-quiet" href="https://microbotpy.web.app/" target="_blank" rel="noopener noreferrer">
            Acessar site ↗
          </a>
        </div>
      </div>
    </header>
  );
}

export default MicroBotHero;
