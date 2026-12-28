// verificado: o que virustotalDe devolve. detalhes: mostra a data e os relatórios, na página do aplicativo.
function SeloVirusTotal({ verificado, detalhes }) {
  if (!verificado) return null;
  const { quando, relatorios } = verificado;
  const data = quando > 0 && new Date(quando).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <div className="ftl-verified">
      <p>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M12 2.5l8 3v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6z" /><path d="M8.3 12l2.6 2.6 4.8-5" /></svg>
        Verificado pelo VirusTotal
      </p>
      {detalhes && (
        <p>
          Nenhum antivírus acusou{data && ` na análise de ${data}`}. Relatório:{' '}
          {relatorios.map(({ nome, link }, i) => <span key={nome}>{i > 0 && ', '}<a href={link} target="_blank" rel="noopener noreferrer">{nome} ↗</a></span>)}
        </p>
      )}
    </div>
  );
}

export default SeloVirusTotal;
