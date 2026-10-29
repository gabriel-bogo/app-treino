// C29: a tela é um "casco" de altura fixa (100dvh): só a área de conteúdo rola
// e a barra de navegação fica embaixo no fluxo normal, sem position: fixed.
// No iPhone, depois que o teclado abre e fecha, o Safari às vezes deixa a
// página deslocada e elementos fixos param no meio da tela.

export const ID_ROLAGEM = 'rolagem'

/** Volta a área de conteúdo (e a janela) para o topo. */
export function rolarParaTopo() {
  document.getElementById(ID_ROLAGEM)?.scrollTo(0, 0)
  window.scrollTo(0, 0)
}

/**
 * A janela nunca deve rolar (quem rola é o conteúdo). Se o teclado do iPhone
 * deixou a página deslocada, desfaz ao sair do campo e quando a área visível
 * volta ao tamanho normal.
 */
export function corrigirDeslocamentoDoTeclado() {
  const desfazer = () => {
    if (window.scrollY !== 0 || window.scrollX !== 0) window.scrollTo(0, 0)
  }
  document.addEventListener('focusout', () => setTimeout(desfazer, 50))
  window.visualViewport?.addEventListener('resize', desfazer)
}
