import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Ao abrir outra página, começa do topo ou da âncora pedida (/contact#contato).
// No "voltar" do navegador, mantém a posição que ele restaura.
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'instant' });
    } else if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash, key, navigationType]);

  return null;
}

export default ScrollManager;
