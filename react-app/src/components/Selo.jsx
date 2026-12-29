const DESENHOS = {
  limpo: <><path d="M12 2.5l8 3v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6z" /><path d="M8.3 12l2.6 2.6 4.8-5" /></>,
  acusado: <><path d="M12 3L22 20.5H2z" /><path d="M12 9.5v5M12 17.2v.6" /></>,
  descontinuado: <><path d="M3 4h18v5H3zM5 9v11h14V9M10 13h4" /></>,
  suspenso: <><circle cx="12" cy="12" r="9" /><path d="M5.7 5.7l12.6 12.6" /></>,
};

// estado: limpo, acusado, suspenso, descontinuado ou pendente (sem desenho)
function Selo({ estado, children }) {
  return (
    <span className={`ftl-seal is-${estado}`}>
      {DESENHOS[estado] && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">{DESENHOS[estado]}</svg>}
      <span>{children}</span>
    </span>
  );
}

export default Selo;
