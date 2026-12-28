// Celular para Android; monitor para Linux e Windows
function IconeSistema({ sistema }) {
  return (
    <svg className="ftl-system-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      {sistema === 'android'
        ? <><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M10 18.5h4" /></>
        : <><rect x="2" y="4" width="20" height="13" /><path d="M12 17v4M7 21h10" /></>}
    </svg>
  );
}

export default IconeSistema;
