// Protótipo do aplicativo Cabe. Dados de exemplo; nada é salvo nem enviado.
{
  const raiz = document.querySelector('#prototipo-cabe');
  if (raiz) {
    const RENDA = 3200;
    const CORES = { Contas: '#4A3AA8', Mercado: '#8F7DEB', Transporte: '#C9BDF7', Lazer: '#FFC39E' };
    const gastos = { Contas: 1180, Mercado: 420, Transporte: 240, Lazer: 270 };
    const estado = { aba: 'mes', valor: 900, parcelas: 3, lancar: 60, categoria: 'Mercado' };
    const recentes = [['Feira', 'Mercado', 64], ['Ônibus', 'Transporte', 9]];

    const reais = n => 'R$ ' + Math.round(n).toLocaleString('pt-BR');
    const livre = () => RENDA - Object.values(gastos).reduce((a, b) => a + b, 0);

    // A caixa representa o mês: a altura de cada bloco é proporcional à renda.
    const caixa = (nova = 0) => {
      const total = Math.max(RENDA, RENDA - livre() + nova);
      const bloco = (nome, v) => {
        const h = v / total * 100;
        const claro = nome === 'Contas' ? '#fff' : '#1E1B2E';
        return `<div style="height:${h}%;background:${CORES[nome]};color:${claro}">${h > 5.5 ? `<span>${nome}</span><span>${reais(v)}</span>` : ''}</div>`;
      };
      const resto = livre() - nova;
      return `<div class="caixa"><div class="livre">${resto > 0 ? 'espaço livre' : ''}</div>` +
        (nova ? `<div class="nova" style="height:${nova / total * 100}%">${nova / total > .055 ? `<span>Compra</span><span>${reais(nova)}</span>` : ''}</div>` : '') +
        Object.entries(gastos).reverse().map(([n, v]) => bloco(n, v)).join('') + '</div>';
    };

    const resposta = () => {
      const mensal = estado.valor / estado.parcelas, resto = livre() - mensal;
      if (!estado.valor) return ['', 'Digite o valor da compra', 'A caixa mostra o espaço que ela ocupa.'];
      if (resto < 0) return ['nao', 'Não cabe neste mês', `Passa ${reais(-resto)} do espaço livre.`];
      if (resto < RENDA * .1) return ['', 'Cabe, mas aperta', `Sobrariam só ${reais(resto)} até o fim do mês.`];
      return ['', 'Cabe com folga', `Sobrariam ${reais(resto)} até o fim do mês.`];
    };

    const telas = {
      mes: () => `<h3>Dezembro</h3><div><p>Ainda cabem</p><p class="valor">${reais(livre())}</p></div>${caixa()}<p><strong>Últimos gastos</strong></p><ul class="lista">${recentes.slice(0, 2).map(([n, c, v]) => `<li><i style="background:${CORES[c]}"></i><span>${n}<small>${c}</small></span>${reais(v)}</li>`).join('')}</ul><button class="principal" data-ir="lancar">Lançar gasto</button>`,
      cabe: () => {
        const [tom, frase, detalhe] = resposta();
        return `<h3>Cabe no meu mês?</h3><div><label for="cb-valor">Valor da compra</label><div class="campo-valor">R$ <input id="cb-valor" inputmode="numeric" maxlength="5" autocomplete="off" value="${estado.valor || ''}"></div></div>
        <div class="passos"><button data-parcela="-1" aria-label="Diminuir parcelas">−</button><span>${estado.parcelas === 1 ? 'à vista' : estado.parcelas + ' parcelas'}</span><button data-parcela="1" aria-label="Aumentar parcelas">+</button></div>
        ${caixa(estado.valor / estado.parcelas)}<div class="resposta ${tom}" role="status"><b>${frase}</b>${detalhe}</div>`;
      },
      lancar: () => `<h3>Lançar gasto</h3><div><label for="cb-lancar">Quanto foi?</label><div class="campo-valor">R$ <input id="cb-lancar" inputmode="numeric" maxlength="5" autocomplete="off" value="${estado.lancar || ''}"></div></div>
        <p>Onde foi?</p><div class="fichas">${Object.keys(gastos).map(c => `<button data-cat="${c}" aria-pressed="${c === estado.categoria}">${c}</button>`).join('')}</div>${caixa(estado.lancar)}<button class="principal" data-guardar>Guardar gasto</button>`,
      gastos: () => `<h3>Gastos do mês</h3><div><p>Já ocupados</p><p class="valor">${reais(RENDA - livre())}</p></div><ul class="lista">${Object.entries(gastos).map(([n, v]) => `<li><i style="background:${CORES[n]}"></i><span>${n}</span>${reais(v)}</li>`).join('')}</ul><button class="principal" data-ir="lancar">Lançar gasto</button>`
    };

    const desenhar = () => {
      const abas = { mes: 'Mês', cabe: 'Cabe?', gastos: 'Gastos' };
      raiz.innerHTML = `<div class="estado" aria-hidden="true"><span>9:41</span><svg width="44" height="12" viewBox="0 0 44 12" fill="#1E1B2E"><rect y="7" width="3" height="5" rx="1"/><rect x="4.5" y="4.5" width="3" height="7.5" rx="1"/><rect x="9" y="2" width="3" height="10" rx="1"/><rect x="20.7" y="1.2" width="19" height="9.6" rx="2.8" fill="none" stroke="#1E1B2E" stroke-width="1.4"/><rect x="22.6" y="3.1" width="12" height="5.8" rx="1.3"/><rect x="41.3" y="4" width="1.7" height="4" rx=".8"/></svg></div><div class="tela">${telas[estado.aba]()}</div><div class="abas">${Object.entries(abas).map(([k, t]) => `<button data-ir="${k}" aria-current="${k === estado.aba}">${t}</button>`).join('')}</div><div class="pe"><div class="barra-inicio"></div></div>`;
    };

    // Redesenha e devolve o foco ao mesmo controle, para quem navega por teclado.
    const redesenhar = seletor => {
      desenhar();
      const alvo = seletor && raiz.querySelector(seletor);
      if (alvo) { alvo.focus({ preventScroll: true }); if (alvo.setSelectionRange) alvo.setSelectionRange(9, 9); }
    };

    raiz.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      const d = b.dataset;
      if (d.ir) { estado.aba = d.ir; redesenhar(`.abas [data-ir="${d.ir}"]`); }
      if (d.parcela) { estado.parcelas = Math.min(12, Math.max(1, estado.parcelas + +d.parcela)); redesenhar(`[data-parcela="${d.parcela}"]`); }
      if (d.cat) { estado.categoria = d.cat; redesenhar(`[data-cat="${d.cat}"]`); }
      if ('guardar' in d && estado.lancar) {
        gastos[estado.categoria] += estado.lancar;
        recentes.unshift(['Novo gasto', estado.categoria, estado.lancar]);
        estado.lancar = 0; estado.aba = 'mes'; redesenhar('.abas [data-ir="mes"]');
      }
    });
    raiz.addEventListener('input', e => {
      const n = +e.target.value.replace(/\D/g, '');
      estado[e.target.id === 'cb-valor' ? 'valor' : 'lancar'] = n;
      redesenhar('#' + e.target.id);
    });
    desenhar();
  }
}
