const MINUTO = 60_000;
const DIA = 24 * 60 * MINUTO;
const UNIDADES = [['year', 365 * DIA], ['month', 30 * DIA], ['day', DIA], ['hour', 60 * MINUTO], ['minute', MINUTO]];
const relativo = new Intl.RelativeTimeFormat('pt-BR');

export function haQuantoTempo(data, agora = Date.now()) {
  const passou = agora - data.getTime();
  const [unidade, tamanho] = UNIDADES.find(([, ms]) => passou >= ms) || [];
  return unidade ? relativo.format(-Math.floor(passou / tamanho), unidade) : 'agora mesmo';
}

// Quando a versão atual entrou na loja. Os apps antigos só têm a data de envio.
export function atualizacaoDe({ atualizadoEm, publicadoEm, enviadoEm }) {
  const data = (atualizadoEm || publicadoEm || enviadoEm)?.toDate?.();
  if (!data) return null;
  const nova = Boolean(atualizadoEm && publicadoEm && atualizadoEm.toMillis() !== publicadoEm.toMillis());
  return { data, verbo: nova ? 'Atualizado' : 'Publicado' };
}
