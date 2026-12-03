import { produtos, proximoId } from './database.js';

const campoNome = document.querySelector("#campoNome");
const campoCategoria = document.querySelector("#campoCategoria");
const campoPreco = document.querySelector("#campoPreco");
const campoDesconto = document.querySelector("#campoDesconto");
const campoAcabamento = document.querySelector("#campoAcabamento");
const cadastrarProd = document.querySelector("#botaoPrincipal");

const erroNome = document.querySelector("#erroNome");
const erroCategoria = document.querySelector("#erroCategoria");
const erroPreco = document.querySelector("#erroPreco");
const erroDesconto = document.querySelector("#erroDesconto");
const erroAcabamento = document.querySelector("#erroAcabamento");

const areaMensagens = document.querySelector("#areaMensagens");
//
function limparErros() {
    erroNome.textContent = "";
    erroCategoria.textContent = "";
    erroPreco.textContent = "";
    erroDesconto.textContent = "";
    erroAcabamento.textContent = "";

    campoNome.classList.remove("is-invalid");
    campoCategoria.classList.remove("is-invalid");
    campoPreco.classList.remove("is-invalid");
    campoDesconto.classList.remove("is-invalid");
    campoAcabamento.classList.remove("is-invalid");
}

function mostrarMensagem(texto, tipo) {
    areaMensagens.innerHTML = "";
    const alerta = document.createElement("div");
    alerta.className = "alert alert-" + tipo + " alert-dismissible fade show";
    alerta.setAttribute("role", "alert");
    alerta.textContent = texto;

    const botaoFechar = document.createElement("button");
    botaoFechar.type = "button";
    botaoFechar.className = "btn-close";
    botaoFechar.setAttribute("data-bs-dismiss", "alert");
    botaoFechar.setAttribute("aria-label", "Fechar");
    alerta.appendChild(botaoFechar);

    areaMensagens.appendChild(alerta);
}
//Função que valida os campos
function validarCampos() {
    limparErros();
    let valido = true;

    const nome = campoNome.value.trim();
    if (nome.length < 2) {
        erroNome.textContent = "Informe pelo menos 2 caracteres.";
        campoNome.classList.add("is-invalid");
        valido = false;
    }

    const categoria = campoCategoria.value;
    if (categoria === "") {
        erroCategoria.textContent = "Selecione uma categoria.";
        campoCategoria.classList.add("is-invalid");
        valido = false;
    }

    const acabamento = campoAcabamento.value.trim();
    if (acabamento.length < 2) {
        erroAcabamento.textContent = "Informe pelo menos 2 caracteres.";
        campoAcabamento.classList.add("is-invalid");
        valido = false;
    }

    const textoPreco = campoPreco.value.trim();
    if (textoPreco === "") {
        erroPreco.textContent = "Informe o preço.";
        campoPreco.classList.add("is-invalid");
        valido = false;
    } else {
        const preco = Number(textoPreco);
        if (!Number.isFinite(preco) || preco < 0) {
            erroPreco.textContent = "Preço deve ser numérico e maior ou igual a zero.";
            campoPreco.classList.add("is-invalid");
            valido = false;
        }
    }

    const textoDesconto = campoDesconto.value.trim();
    if (textoDesconto === "") {
        erroDesconto.textContent = "Informe o desconto.";
        campoDesconto.classList.add("is-invalid");
        valido = false;
    } else {
        const desconto = Number(textoDesconto);
        if (!Number.isFinite(desconto) || desconto < 0 || desconto > 100) {
            erroDesconto.textContent = "Desconto deve estar entre 0 e 100.";
            campoDesconto.classList.add("is-invalid");
            valido = false;
        }
    }

    return valido;
}
// Cadastrar o produto 
function cadastrarProduto() {
    if (!validarCampos()) {
        return; 
    }

    const novoProduto = {
        id: proximoId.valor,
        nome: campoNome.value.trim(),
        categoria: campoCategoria.value,
        preco: Number(campoPreco.value),
        desconto: Number(campoDesconto.value),
        acabamento: campoAcabamento.value.trim()
    };
    
    produtos.push(novoProduto); 
    proximoId.valor++;          

    mostrarMensagem("Produto cadastrado com sucesso!", "success");

    campoNome.value = "";
    campoCategoria.value = "";
    campoPreco.value = "";
    campoDesconto.value = "";
    campoAcabamento.value = "";
    campoNome.focus();

    if (typeof window.listarCatalogo === "function") {
        window.listarCatalogo();
    }
}
// Evento de click que chama a função de cadastro 
cadastrarProd.addEventListener("click", function (evento) {
    evento.preventDefault();
    cadastrarProduto();
});
