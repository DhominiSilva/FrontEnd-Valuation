function valuationValido(dados) {
    if (!dados.ticker.trim()) return false;

    const camposObrigatorios = [
        dados.taxaDesconto,
        dados.roe,
        dados.crescimentoEsperado,
        dados.exTesouraria,
        dados.patrimonioLiquido,
        dados.precoAcao,
        dados.ll2026,
    ];

    return camposObrigatorios.every(valor =>
        Number.isFinite(valor) && valor !== 0
    );
}

document.querySelector(".salvar-preco").addEventListener("click", async () => {
    const dados = {
        ticker: document.getElementById('ticker').value,
        payoutMedio: limparFormatacao('payout'),
        taxaDesconto: limparFormatacao('taxa-desconto'),
        roe: limparFormatacao('roe'),
        crescimentoEsperado: limparFormatacao('crescimento-esperado'),
        exTesouraria: limparFormatacao('ex-tesouraria'),
        patrimonioLiquido: limparFormatacao('patrimonio-liquido'),
        precoAcao: limparFormatacao('preco-acao'),
        ll2026: limparFormatacao('ll-2026'),
        crescimento2027: limparFormatacao('crescimento-2027'),
        crescimento2028: limparFormatacao('crescimento-2028'),
        crescimento2029: limparFormatacao('crescimento-2029'),
        crescimento2030: limparFormatacao('crescimento-2030'),
        crescimentoPerp: limparFormatacao('crescimento-perpetuo'),
        precoTeto: limparFormatacao('card-preco-por-acao'),
        projecao: document.getElementById('ll-2030') ? '5 anos' : '3 anos',
        anotacoes: document.getElementById('texto-anotacoes').value
    };

    if (!valuationValido(dados)) {
        mostrarNotificacao('Valuation invalido!', 'erro');
        return;
    }

    try{
        const resultado = await api.save(dados);
        const dataHora = new Intl.DateTimeFormat('pt-BR', {
            dateStyle: 'short',
            timeStyle: 'short'
        }).format(new Date());
        const indicadorSalvamento = document.getElementById('ultimo-salvamento');
        indicadorSalvamento.textContent = `Atualização em: ${dataHora}`;
        indicadorSalvamento.hidden = false;
        mostrarNotificacao('Valuation salvo!', 'sucesso');
    }catch(error){
        mostrarNotificacao('Valuation invalido!', 'erro');
    }
});
