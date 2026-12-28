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
