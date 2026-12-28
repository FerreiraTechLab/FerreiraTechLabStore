// Os links dos apps são cadastrados por outras pessoas: só https vale,
// para barrar endereços como "javascript:...".
export function linkSeguro(valor) {
  try {
    const url = new URL(valor);
    // O Firebase simulado dos testes usa http, só no próprio computador
    const simulado = import.meta.env.VITE_EMULADOR && url.origin === 'http://127.0.0.1:9199';
    return url.protocol === 'https:' || simulado ? url.href : undefined;
  } catch {
    return undefined;
  }
}

// De https://github.com/usuario/projeto tira o usuário (ou a organização) e o link do perfil.
// Mostra onde o código está; não prova que quem enviou o app é o dono do repositório.
export function donoDoCodigo(repositorio) {
  const link = linkSeguro(repositorio);
  if (!link) return null;
  const { hostname, origin, pathname } = new URL(link);
  const usuario = /^\/([\w.-]+)\/[^/]/.exec(pathname)?.[1];
  if (!usuario || !/^(www\.)?(github|gitlab)\.com$/.test(hostname)) return null;
  return { usuario, link: `${origin}/${usuario}` };
}
