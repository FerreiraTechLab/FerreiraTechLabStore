import { haQuantoTempo } from '../data/atualizacao';

// atualizacao: o que atualizacaoDe devolve. completa: mostra também a data, na página do aplicativo.
function Atualizacao({ atualizacao, completa }) {
  if (!atualizacao) return null;
  const { data, verbo } = atualizacao;
  const dia = data.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <p className="ftl-updated">
      <time dateTime={data.toISOString()} title={dia}>{verbo} {haQuantoTempo(data)}{completa && `, em ${dia}`}</time>
    </p>
  );
}

export default Atualizacao;
