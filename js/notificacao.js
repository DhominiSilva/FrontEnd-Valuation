let tempoNotificacao;

function mostrarNotificacao(mensagem, tipo = "sucesso") {
    const notificacao = document.getElementById('notificacao');
    clearTimeout(tempoNotificacao);
    notificacao.textContent = mensagem;
    notificacao.className = tipo;
    notificacao.hidden = false;

    tempoNotificacao = setTimeout(() => {
        notificacao.hidden = true;
    }, 3000);
}

