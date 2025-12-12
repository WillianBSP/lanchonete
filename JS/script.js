function mostrarTela(id) {
    document.querySelectorAll('.tela').forEach(t => t.classList.remove('ativa'));
    document.getElementById(id).classList.add('ativa');
}

function selecionar(elemento) {
    elemento.classList.toggle('selecionado');
}

const itens = document.querySelectorAll(".item");
const btnLimpar = document.getElementById("limpar");

itens.forEach(item => {
    item.addEventListener("click", () => {

        // contador
        let atual = parseInt(item.getAttribute("data-qtd"));
        let novoValor = atual + 1;
        item.setAttribute("data-qtd", novoValor);
        item.querySelector(".qtd").textContent = novoValor;

        // flash verde
        item.classList.add("flash");
        setTimeout(() => {
            item.classList.remove("flash");
        }, 500);
    });
});

btnLimpar.addEventListener("click", () => {

    itens.forEach(item => {
        item.setAttribute("data-qtd", 0);
        item.querySelector(".qtd").textContent = 0;
    });

});