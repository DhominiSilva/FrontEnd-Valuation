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
        ll2025: limparFormatacao('ll-2025'),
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
    try{
        const resultado = await api.save(dados);
        const dataHora = new Intl.DateTimeFormat('pt-BR', {
            dateStyle: 'short',
            timeStyle: 'short'
        }).format(new Date());
        const indicadorSalvamento = document.getElementById('ultimo-salvamento');
        indicadorSalvamento.textContent = `Último cadastro/atualização: ${dataHora}`;
        indicadorSalvamento.hidden = false;
        console.log("Salvo:", resultado);
    }catch(error){
        console.error("Falha ao salvar:", error);
    }
});
