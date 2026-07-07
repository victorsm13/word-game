export const palavras = JSON.parse(localStorage.getItem('palavras')) || [];

export function salvarPalavras() {
  localStorage.setItem('palavras', JSON.stringify(palavras));
}