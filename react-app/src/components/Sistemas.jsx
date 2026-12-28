import { SISTEMAS } from '../data/plataformas';
import IconeSistema from './IconeSistema';

function Sistemas({ sistemas = [] }) {
  if (!sistemas.length) return null;
  return (
    <ul className="ftl-systems" aria-label="Sistemas">
      {SISTEMAS.filter(([sistema]) => sistemas.includes(sistema)).map(([sistema, nome]) => (
        <li key={sistema}><IconeSistema sistema={sistema} />{nome}</li>
      ))}
    </ul>
  );
}

export default Sistemas;
