// Botão "Copiar e-mail" da seção de contato
{
  document.querySelectorAll('[data-copiar]').forEach(botao => {
    const texto = botao.textContent;
    botao.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(botao.dataset.copiar); botao.textContent = 'E-mail copiado'; }
      catch { botao.textContent = 'Selecione o e-mail acima'; }
      setTimeout(() => { botao.textContent = texto; }, 2400);
    });
  });
}
