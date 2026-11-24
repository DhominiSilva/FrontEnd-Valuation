const ui = {

    async renderizarDados(){

        const tbody = document.getElementById("tbody-tabela");
        tbody.innerHTML = ""; // Limpa o conteúdo da tabela antes de adicionar os novos dados
        try{
            const dados = await api.listar();
            if(!dados || dados.length === 0){
                const tr = document.createElement("tr");
                tr.innerHTML = '<td colspan="7" class="mensagem-vazia">Nenhum preço salvo ainda!</td>';
                tbody.appendChild(tr);
                return;
            }            
            dados.forEach(dado => {
                const upside = (dado.precoTeto - dado.precoAcao) / dado.precoAcao * 100;
                const classeUpside = upside >= 0 ? "upside-positivo" : "upside-negativo";

                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>${dado.ticker}</td>
                    <td> <input type="text" class="editavel" value="${formatarNumeros(dado.precoAcao)}"> </td>
                    <td>${formatarNumeros(dado.precoTeto)}</td>
                    <td>${dado.anosProjetados}</td>
                    <td> <input type="text" class="upside ${classeUpside}" value="${formatarNumeros(upside)}%" disabled> </td>
                    <td>${formatarData(dado.data)}</td>
                    <td>
                        <div class="acoes-container">
                            <button type="button" class="botao-acao" data-acao="salvar" data-id="${dado.id}" aria-label="Salvar preço de ${dado.ticker}">
                                <img class="icone-acao" src="../img/icon-salvar.png" alt="">
                            </button>
                            <button type="button" class="botao-acao" data-acao="excluir" data-id="${dado.id}" aria-label="Excluir registro de ${dado.ticker}">
                                <img class="icone-acao" src="../img/icon-excluir.png" alt="">
                            </button>
                        </div>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }
        catch(error){
            throw error;
        }

    }

};

document.getElementById("tbody-tabela").addEventListener("click", async event => {
    const botao = event.target.closest(".botao-acao");
    if (!botao) return;

    botao.disabled = true;
    try {
        if (botao.dataset.acao === "salvar") {
            const linha = botao.closest("tr");
            const inputPreco = linha.querySelector(".editavel");
            const precoAcao = converterNumero(inputPreco.value);
            if (!Number.isFinite(precoAcao) || precoAcao <= 0) {
                throw new Error("Informe um preço válido maior que zero.");
            }

            await api.update(botao.dataset.id, { precoAcao });
            mostrarNotificacao("Valuation salvo!", "sucesso");
        } else if (botao.dataset.acao === "excluir") {
            await api.delete(botao.dataset.id);
            mostrarNotificacao("Valuation excluído!", "sucesso");
        }
    } catch (error) {
        mostrarNotificacao("Valuation invalido!", "erro");
        botao.disabled = false;
        return;
    }

    try {
        await ui.renderizarDados();
    } catch (error) {
        mostrarNotificacao("Não foi possível atualizar a lista!", "erro");
        botao.disabled = false;
    }
});

function converterNumero(valor) {
    const normalizado = valor.trim().replace(/[R$%\s]/g, "");
    const formatoBrasileiro = normalizado.includes(",");
    const numero = formatoBrasileiro
        ? normalizado.replace(/\./g, "").replace(",", ".")
        : normalizado;
    return Number(numero);
}

function formatarNumeros(valor, casas = 2) {
    const fator = Math.pow(10, casas);
    const truncado = Math.trunc(valor * fator) / fator;
    return truncado.toFixed(casas).replace('.', ',');
}

function formatarData(data){
    const [ano, mes, dia] = data.split('T')[0].split('-');
    return `${dia}/${mes}/${ano}`;
}

ui.renderizarDados(); // Chama a funçao para renderizar os dados