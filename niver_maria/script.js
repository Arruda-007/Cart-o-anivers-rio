document.getElementById("btnComecar").addEventListener("click", () => {
    document.getElementById("inicio").style.display = "none";
    document.getElementById("conteudo").classList.remove("oculto");
    document.getElementById("musica").play();
    criarCoracoes();
});

// Mostrar/ocultar mensagens ao clicar
document.querySelectorAll(".btn-revelar").forEach(botao => {
    botao.addEventListener("click", () => {
        const momento = botao.closest(".momento");
        const img = momento.querySelector(".imagem");
        const msg = momento.querySelector(".mensagem");

         if (img.classList.contains("oculto")) {
            img.classList.remove("oculto");
            msg.classList.add("oculto");
            botao.textContent = "Aperte para revelar";
        } else {
            img.classList.add("oculto");
            msg.classList.remove("oculto");
            botao.textContent = "Voltar para a foto";
        }
    });
});


// Criar corações caindo
function criarCoracao() {
    const coracao = document.createElement('div');
    coracao.classList.add('coracao');
    coracao.textContent = '❤️';
    coracao.style.left = Math.random() * 100 + 'vw';
    coracao.style.fontSize = Math.random() * 20 + 10 + 'px';
    coracao.style.animationDuration = (Math.random() * 3 + 2) + 's';
    document.getElementById('coracoes').appendChild(coracao);

    setTimeout(() => {
        coracao.remove();
    }, 5000);
}

setInterval(criarCoracao, 300);
