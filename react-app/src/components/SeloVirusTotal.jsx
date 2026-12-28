const DESENHOS = {
  limpo: <><path d="M12 2.5l8 3v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6z" /><path d="M8.3 12l2.6 2.6 4.8-5" /></>,
  acusado: <><path d="M12 3L22 20.5H2z" /><path d="M12 9.5v5M12 17.2v.6" /></>,
};

function Selo({ estado, children }) {
  return (
    <span className={`ftl-seal is-${estado}`}>
      {DESENHOS[estado] && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">{DESENHOS[estado]}</svg>}
      <span>{children}</span>
    </span>
  );
}

// Resultado do VirusTotal de cada arquivo (veja analiseDe em plataformas.js).
// detalhes: também a lista com a data e o relatório de cada arquivo, na página do aplicativo.
function SeloVirusTotal({ downloads = [], detalhes }) {
  const limpos = downloads.filter(({ analise }) => analise?.estado === 'limpo');
  const acusados = downloads.filter(({ analise }) => analise?.estado === 'acusado');
  if (!limpos.length && !acusados.length) return null;

  return (
    <div className="ftl-verified">
      {limpos.length > 0 && (
        <Selo estado="limpo">
          Verificado pelo VirusTotal{limpos.length < downloads.length && `: ${limpos.map(({ nome }) => nome).join(', ')}`}
        </Selo>
      )}
      {acusados.map(({ formato, nome, analise }) => <Selo key={formato} estado="acusado">{nome}: {analise.texto}</Selo>)}
      {detalhes && (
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
