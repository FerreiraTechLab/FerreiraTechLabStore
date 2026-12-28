import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { SISTEMAS, sistemaDoVisitante } from '../data/plataformas';
import IconeSistema from './IconeSistema';

function Escolha({ nome, downloads, fechar }) {
  const janela = useRef(null);
  const visitante = sistemaDoVisitante();
  // O sistema de quem visita vem primeiro
  const sistemas = SISTEMAS
    .filter(([sistema]) => downloads.some((item) => item.sistema === sistema))
    .sort(([a], [b]) => (b === visitante) - (a === visitante));

  // Layout: fecha antes de sair da página, para o foco voltar ao botão que abriu
  useLayoutEffect(() => {
    const atual = janela.current;
    if (!atual.open) atual.showModal();
    return () => atual.close();
  }, []);

  return (
    <dialog
      ref={janela}
      className="ftl-page ftl-dialog"
      aria-labelledby="ftl-dialog-title"
      onCancel={(event) => { event.preventDefault(); fechar(); }}
      onClick={(event) => event.target === janela.current && fechar()}
    >
      <div>
        <h2 id="ftl-dialog-title">Baixar {nome} para qual sistema?</h2>
        {sistemas.map(([sistema, titulo]) => (
          <section key={sistema}>
            <h3><IconeSistema sistema={sistema} />{titulo}{sistema === visitante && <span className="ftl-tag">Seu sistema</span>}</h3>
            <ul>
              {downloads.filter((item) => item.sistema === sistema).map((item) => (
                <li key={item.formato}>
                  {item.suspenso ? (
                    <div className="ftl-download is-suspenso">
                      <strong>{item.nome}</strong>
                      <span>{item.dados}</span>
                      <span className="ftl-scan">Download suspenso</span>
                      {item.suspenso.motivo && <span>{item.suspenso.motivo}</span>}
                    </div>
                  ) : (
                    <a className="ftl-download" href={item.url} target="_blank" rel="noopener noreferrer" onClick={fechar}>
                      <strong>{item.nome}</strong>
                      <span>{item.dados}</span>
                      {item.analise && <span className={`ftl-scan is-${item.analise.estado}`}>VirusTotal: {item.analise.texto}</span>}
                      <span>{item.ajuda}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <button type="button" className="ftl-button ftl-button-quiet" onClick={fechar}>Cancelar</button>
      </div>
    </dialog>
  );
}

// Com um arquivo só, baixa direto; com mais de um, pergunta qual.
function Baixar({ nome, downloads }) {
  const [aberto, setAberto] = useState(false);
  const deQual = <span className="visually-hidden">: {nome}</span>;
  if (!downloads?.some(({ suspenso }) => !suspenso)) return null;
  if (downloads.length === 1) {
    return <a className="ftl-button" href={downloads[0].url} target="_blank" rel="noopener noreferrer">Baixar {downloads[0].nome}{deQual}</a>;
  }
  return (
    <>
      <button type="button" className="ftl-button" aria-haspopup="dialog" onClick={() => setAberto(true)}>Baixar{deQual}</button>
      {aberto && createPortal(<Escolha nome={nome} downloads={downloads} fechar={() => setAberto(false)} />, document.body)}
    </>
  );
}

export default Baixar;
