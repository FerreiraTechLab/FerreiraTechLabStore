import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const Seta = ({ d }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d={d} /></svg>
);

// Capturas em tela cheia. Pagina pelas setas da tela, pelas do teclado ou arrastando o dedo.
function Galeria({ nome, telas, inicial, fechar }) {
  const janela = useRef(null);
  const toque = useRef(null);
  const [atual, setAtual] = useState(inicial);
  const varias = telas.length > 1;
  // Depois da última volta para a primeira
  const andar = (passo) => varias && setAtual((i) => (i + passo + telas.length) % telas.length);

  // Layout: fecha antes de sair da página, para o foco voltar ao botão que abriu
  useLayoutEffect(() => {
    const dialogo = janela.current;
    if (!dialogo.open) dialogo.showModal();
    return () => dialogo.close();
  }, []);

  const teclar = (event) => {
    if (event.key === 'ArrowLeft') andar(-1);
    if (event.key === 'ArrowRight') andar(1);
  };
  const soltar = (event) => {
    if (toque.current === null) return;
    const distancia = event.changedTouches[0].clientX - toque.current;
    toque.current = null;
    if (Math.abs(distancia) > 50) andar(distancia > 0 ? -1 : 1);
  };

  return createPortal(
    <dialog
      ref={janela}
      className="ftl-page ftl-gallery"
      aria-label={`Telas do ${nome}`}
      onCancel={(event) => { event.preventDefault(); fechar(); }}
      onKeyDown={teclar}
      onClick={(event) => !event.target.closest('img, button') && fechar()}
      // Com dois dedos é zoom, não troca de tela
      onTouchStart={(event) => { toque.current = event.touches.length === 1 ? event.touches[0].clientX : null; }}
      onTouchEnd={soltar}
    >
      <div className="ftl-gallery-top">
        <p role="status">{atual + 1} de {telas.length}</p>
        <button type="button" onClick={fechar} aria-label="Fechar"><Seta d="M5 5l14 14M19 5L5 19" /></button>
      </div>
      <img key={telas[atual].src} src={telas[atual].src} alt={telas[atual].alt} />
      {varias && (
        <>
          <button type="button" className="ftl-gallery-prev" onClick={() => andar(-1)} aria-label="Tela anterior"><Seta d="M15 4l-8 8 8 8" /></button>
          <button type="button" className="ftl-gallery-next" onClick={() => andar(1)} aria-label="Próxima tela"><Seta d="M9 4l8 8-8 8" /></button>
        </>
      )}
    </dialog>,
    document.body,
  );
}

export default Galeria;
