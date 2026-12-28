import { useState } from 'react';
import { visitanteNoCelular } from '../data/plataformas';
import Galeria from './Galeria';
import IconeSistema from './IconeSistema';

// Capturas do celular e do computador. O seletor só aparece quando existem as duas.
function Telas({ nome, celular = [], pc = [] }) {
  const [escolhido, setEscolhido] = useState(() => (visitanteNoCelular() ? 'celular' : 'pc'));
  const [aberta, setAberta] = useState(null);
  if (!celular.length && !pc.length) return null;

  const temDuas = celular.length > 0 && pc.length > 0;
  const grupo = temDuas ? escolhido : (pc.length && 'pc') || 'celular';
  const telas = grupo === 'pc' ? pc : celular;
  return (
    <section className="ftl-section">
      <div className="ftl-screens-head">
        <h2>Telas</h2>
        {temDuas && (
          <div className="ftl-filters" role="group" aria-label="Mostrar as telas de">
            {[['pc', 'PC', 'linux'], ['celular', 'Celular', 'android']].map(([chave, titulo, icone]) => (
              <button key={chave} type="button" aria-pressed={chave === grupo} onClick={() => setEscolhido(chave)}>
                <IconeSistema sistema={icone} />{titulo}
              </button>
            ))}
          </div>
        )}
      </div>
      {/* A chave faz a lista voltar ao começo na troca */}
      <div key={grupo} className={`ftl-screens${grupo === 'pc' ? ' is-pc' : ''}`} role="region" aria-label={`Telas do ${nome}`} tabIndex={0}>
        {telas.map(({ src, alt }, i) => (
          <button key={src} type="button" aria-haspopup="dialog" onClick={() => setAberta(i)}>
            <img src={src} alt={alt} />
          </button>
        ))}
      </div>
      {aberta !== null && <Galeria nome={nome} telas={telas} inicial={aberta} fechar={() => setAberta(null)} />}
    </section>
  );
}

export default Telas;
