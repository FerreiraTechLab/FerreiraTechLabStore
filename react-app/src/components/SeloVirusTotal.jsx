import Selo from './Selo';

// Resultado do VirusTotal de cada arquivo (veja analiseDe em plataformas.js).
// detalhes: também a lista com a data e o relatório de cada arquivo, na página do aplicativo.
function SeloVirusTotal({ downloads = [], detalhes }) {
  const limpos = downloads.filter(({ analise, suspenso }) => !suspenso && analise?.estado === 'limpo');
  const acusados = downloads.filter(({ analise, suspenso }) => !suspenso && analise?.estado === 'acusado');
  // O arquivo suspenso não ganha selo, mas o relatório dele continua na lista
  const temLista = detalhes && downloads.some(({ analise }) => analise);
  if (!limpos.length && !acusados.length && !temLista) return null;

  return (
    <div className="ftl-verified">
      {limpos.length > 0 && (
        <Selo estado="limpo">
          Verificado pelo VirusTotal{limpos.length < downloads.length && `: ${limpos.map(({ nome }) => nome).join(', ')}`}
        </Selo>
      )}
      {acusados.map(({ formato, nome, analise }) => <Selo key={formato} estado="acusado">{nome}: {analise.texto}</Selo>)}
      {temLista && (
        <details>
          <summary>Ver relatórios</summary>
          <ul>
            {downloads.map(({ formato, nome, analise }) => (
              <li key={formato}>
                <Selo estado={analise?.estado || 'pendente'}>{nome}</Selo>
                {analise ? (
                  <span>
                    {analise.texto}{analise.quando > 0 && `, em ${new Date(analise.quando).toLocaleDateString('pt-BR')}`}.{' '}
                    <a href={analise.link} target="_blank" rel="noopener noreferrer">Relatório<span className="visually-hidden"> do {nome}</span>&nbsp;↗</a>
                  </span>
                ) : <span>Ainda sem análise.</span>}
              </li>
            ))}
          </ul>
          <p>Um alerta pode ser falso, e a falta de alertas não garante que o arquivo é seguro.</p>
        </details>
      )}
    </div>
  );
}

export default SeloVirusTotal;
