// Os links dos apps são cadastrados por outras pessoas: só https vale,
// para barrar endereços como "javascript:...".
export function linkSeguro(valor) {
  try {
    const url = new URL(valor);
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}
