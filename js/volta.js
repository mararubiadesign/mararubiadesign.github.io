// Montagem do kit na landing page da Volta (projeto de estudo, sem vendas)
{
  const botoes = [...document.querySelectorAll('.vl [data-preco]')];
  const resumo = document.querySelector('#kit-resumo');
  const fechar = document.querySelector('#kit-fechar');
  if (resumo) {
    const atualizar = () => {
      const kit = botoes.filter(b => b.getAttribute('aria-pressed') === 'true');
      const total = kit.reduce((s, b) => s + +b.dataset.preco, 0);
      resumo.textContent = kit.length
        ? `${kit.length} ${kit.length === 1 ? 'item' : 'itens'} no kit, R$ ${total}`
        : 'Seu kit está vazio. Escolha o primeiro item acima.';
      fechar.hidden = !kit.length;
    };
    botoes.forEach(b => b.addEventListener('click', () => {
      const dentro = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', dentro);
      b.textContent = dentro ? 'No kit' : 'Pôr no kit';
      atualizar();
    }));
    fechar.addEventListener('click', () => {
      resumo.textContent = 'Projeto de estudo: esta loja não realiza vendas.';
      fechar.hidden = true;
    });
    atualizar();
  }
}
