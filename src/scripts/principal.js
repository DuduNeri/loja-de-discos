import { produtos, proximoId } from "./database.js";
import { calcularPrecoFinal, formatarMoeda, formatarPercentual } from "./calculo.js";

//   ESTILO DE CADA CATEGORIA

const estiloCategoria = {
    "Cordas": { badge: "text-bg-primary", fundo: "bg-primary-subtle", texto: "text-primary-emphasis", icone: "bi-music-note-beamed" },
    "Percussão": { badge: "text-bg-warning", fundo: "bg-warning-subtle", texto: "text-warning-emphasis", icone: "bi-disc" },
    "Acessórios": { badge: "text-bg-info", fundo: "bg-info-subtle", texto: "text-info-emphasis", icone: "bi-sliders" }
};
const estiloPadrao = { badge: "text-bg-secondary", fundo: "bg-secondary-subtle", texto: "text-secondary-emphasis", icone: "bi-box" };

// Formulário
const botaoAlternarFormulario = document.querySelector("#botaoAlternarFormulario");
const areaFormulario = document.querySelector("#areaFormulario");
const tituloFormulario = document.querySelector("#tituloFormulario");
const formularioProduto = document.querySelector("#formularioProduto");
const campoNome = document.querySelector("#campoNome");
const campoCategoria = document.querySelector("#campoCategoria");
const campoPreco = document.querySelector("#campoPreco");
const campoDesconto = document.querySelector("#campoDesconto");
const campoAcabamento = document.querySelector("#campoAcabamento");
const botaoPrincipal = document.querySelector("#botaoPrincipal");
const botaoCancelarEdicao = document.querySelector("#botaoCancelarEdicao");

const erroNome = document.querySelector("#erroNome");
const erroCategoria = document.querySelector("#erroCategoria");
const erroPreco = document.querySelector("#erroPreco");
const erroDesconto = document.querySelector("#erroDesconto");
const erroAcabamento = document.querySelector("#erroAcabamento");

const areaMensagens = document.querySelector("#areaMensagens");

// Catálogo
const formularioFiltros = document.querySelector("#formularioFiltros");
const filtroBusca = document.querySelector("#filtroBusca");
const filtroCategoria = document.querySelector("#filtroCategoria");
const filtroOrdem = document.querySelector("#filtroOrdem");
const listaProdutos = document.querySelector("#listaProdutos");
const catalogoVazio = document.querySelector("#catalogoVazio");

// Contadores
const contadorTotal = document.querySelector("#contadorTotal");
const contadorExibidos = document.querySelector("#contadorExibidos");
const contadorCordas = document.querySelector("#contadorCordas");
const contadorPercussao = document.querySelector("#contadorPercussao");
const condadorAcessorio = document.querySelector("#contadorAcessorios")

// Modal de detalhes
const detalheId = document.querySelector("#detalheId");
const detalheNome = document.querySelector("#detalheNome");
const detalheCategoria = document.querySelector("#detalheCategoria");
const detalhePreco = document.querySelector("#detalhePreco");
const detalheDesconto = document.querySelector("#detalheDesconto");
const detalheAcabamento = document.querySelector("#detalheAcabamento");
const detalhePrecoFinal = document.querySelector("#detalhePrecoFinal");

// Modal de exclusão
const modalExcluir = document.querySelector("#modalExcluir");
const nomeProdutoExcluir = document.querySelector("#nomeProdutoExcluir");
const botaoConfirmarExclusao = document.querySelector("#botaoConfirmarExclusao");

let idEmEdicao = null;
let idParaExcluir = null;

//   MENSAGENS E ERROS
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

function limparMensagens() {
    areaMensagens.textContent = "";
}

function mostrarMensagem(texto, tipo) {
    limparMensagens();

    const alerta = document.createElement("div");
    alerta.className = "alert alert-" + tipo + " alert-dismissible fade show";
    alerta.setAttribute("role", "alert");
    alerta.textContent = texto;

    const botaoFechar = document.createElement("button");
    botaoFechar.type = "button";
    botaoFechar.className = "btn-close";
    botaoFechar.setAttribute("data-bs-dismiss", "alert");
    botaoFechar.setAttribute("aria-label", "Fechar");
    alerta.append(botaoFechar);

    areaMensagens.append(alerta);
}

//   VALIDAÇÃO cadastro e edição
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

// FORMULÁRIO mostrar/ocultar, limpar e modo de edição
function atualizarTextoBotaoFormulario() {
    if (areaFormulario.classList.contains("d-none")) {
        botaoAlternarFormulario.textContent = "Mostrar formulário";
    } else {
        botaoAlternarFormulario.textContent = "Ocultar formulário";
    }
}

function alternarFormulario() {
    areaFormulario.classList.toggle("d-none");
    atualizarTextoBotaoFormulario();
}

function limparFormulario() {
    campoNome.value = "";
    campoCategoria.value = "";
    campoPreco.value = "";
    campoDesconto.value = "";
    campoAcabamento.value = "";
}

function iniciarEdicao(idProduto) {
    const produto = produtos.find(function (p) {
        return p.id === idProduto;
    });
    if (!produto) {
        return;
    }

    limparErros();
    limparMensagens();
    idEmEdicao = produto.id;

    campoNome.value = produto.nome;
    campoCategoria.value = produto.categoria;
    campoPreco.value = produto.preco;
    campoDesconto.value = produto.desconto;
    campoAcabamento.value = produto.acabamento;

    tituloFormulario.textContent = "Editando o produto de ID " + produto.id;
    botaoPrincipal.textContent = "Salvar alterações";
    botaoCancelarEdicao.classList.remove("d-none");
    areaFormulario.classList.add("modo-edicao");

    // Se o formulário estiver oculto mostra de novo
    areaFormulario.classList.remove("d-none");
    atualizarTextoBotaoFormulario();

    areaFormulario.scrollIntoView({ behavior: "smooth" });
    campoNome.focus({ preventScroll: true });
}

function sairDoModoEdicao() {
    idEmEdicao = null;

    limparErros();
    limparMensagens();
    limparFormulario();

    tituloFormulario.textContent = "Cadastrar novo produto";
    botaoPrincipal.textContent = "Cadastrar produto";
    botaoCancelarEdicao.classList.add("d-none");
    areaFormulario.classList.remove("modo-edicao");
}

//   CADASTRO E EDIÇÃO
function lerDadosDoFormulario() {
    return {
        nome: campoNome.value.trim(),
        categoria: campoCategoria.value,
        preco: Number(campoPreco.value),
        desconto: Number(campoDesconto.value),
        acabamento: campoAcabamento.value.trim()
    };
}

function cadastrarProduto(dados) {
    const novoProduto = {
        id: proximoId.valor,
        nome: dados.nome,
        categoria: dados.categoria,
        preco: dados.preco,
        desconto: dados.desconto,
        acabamento: dados.acabamento
    };

    produtos.push(novoProduto);
    proximoId.valor++;

    limparFormulario();
    campoNome.focus();
    mostrarMensagem("Produto cadastrado com sucesso!", "success");
}

function salvarEdicao(dados) {
    const produto = produtos.find(function (p) {
        return p.id === idEmEdicao;
    });

    if (!produto) {
        sairDoModoEdicao();
        mostrarMensagem("Esse produto não existe mais.", "danger");
        return;
    }

    // Só o produto do ID selecionado é alterado
    produto.nome = dados.nome;
    produto.categoria = dados.categoria;
    produto.preco = dados.preco;
    produto.desconto = dados.desconto;
    produto.acabamento = dados.acabamento;

    sairDoModoEdicao();
    mostrarMensagem("Produto atualizado com sucesso!", "success");
}

function tratarEnvioDoFormulario(evento) {
    evento.preventDefault();

    if (!validarCampos()) {
        return;
    }

    const dados = lerDadosDoFormulario();

    if (idEmEdicao === null) {
        cadastrarProduto(dados);
    } else {
        salvarEdicao(dados);
    }

    listarCatalogo();
}

// EXCLUSÃO
function abrirConfirmacaoDeExclusao(produto) {
    idParaExcluir = produto.id;
    nomeProdutoExcluir.textContent = produto.nome;
}

function confirmarExclusao() {
    if (idParaExcluir === null) {
        return;
    }

    const produtoExcluido = produtos.find(function (p) {
        return p.id === idParaExcluir;
    });

    const restantes = produtos.filter(function (p) {
        return p.id !== idParaExcluir;
    });
    produtos.length = 0;
    for (const produto of restantes) {
        produtos.push(produto);
    }

    if (idEmEdicao === idParaExcluir) {
        sairDoModoEdicao();
    }

    bootstrap.Modal.getOrCreateInstance(modalExcluir).hide();

    if (produtoExcluido) {
        mostrarMensagem('Produto "' + produtoExcluido.nome + '" excluído com sucesso.', "success");
    }

    idParaExcluir = null;
    listarCatalogo();
}

// MODAL DE DETALHES
function preencherModalDetalhes(produto) {
    detalheId.textContent = produto.id;
    detalheNome.textContent = produto.nome;
    detalheCategoria.textContent = produto.categoria;
    detalhePreco.textContent = formatarMoeda(produto.preco);
    detalheDesconto.textContent = formatarPercentual(produto.desconto);
    detalheAcabamento.textContent = produto.acabamento;
    detalhePrecoFinal.textContent = formatarMoeda(calcularPrecoFinal(produto.preco, produto.desconto));
}

// CARDS
function criarCard(produto) {
    const estilo = estiloCategoria[produto.categoria] || estiloPadrao;
    const temDesconto = produto.desconto > 0;

    const coluna = document.createElement("div");
    coluna.className = "col";

    const card = document.createElement("article");
    card.className = "card h-100 border-secondary-subtle shadow-sm";

    // Topo com o ícone da categoria
    const topo = document.createElement("div");
    topo.className = "ratio ratio-16x9 rounded-top " + estilo.fundo;
    const centro = document.createElement("div");
    centro.className = "d-flex align-items-center justify-content-center";
    const icone = document.createElement("i");
    icone.className = "bi display-3 " + estilo.icone + " " + estilo.texto;
    icone.setAttribute("aria-hidden", "true");
    centro.append(icone);
    topo.append(centro);

    // Corpo
    const corpo = document.createElement("div");
    corpo.className = "card-body";

    const badgeCategoria = document.createElement("span");
    badgeCategoria.className = "badge mb-2 " + estilo.badge;
    badgeCategoria.textContent = produto.categoria;

    const titulo = document.createElement("h3");
    titulo.className = "h5 card-title";
    titulo.textContent = produto.nome;

    const acabamento = document.createElement("p");
    acabamento.className = "card-text small text-body-secondary mb-2";
    acabamento.textContent = "Acabamento: " + produto.acabamento;

    const precoOriginal = document.createElement("p");
    precoOriginal.className = "mb-0 small text-body-secondary";
    precoOriginal.textContent = "Preço original: " + formatarMoeda(produto.preco);
    if (temDesconto) {
        precoOriginal.classList.add("text-decoration-line-through");
    }

    const desconto = document.createElement("p");
    desconto.className = "mb-1 small text-body-secondary";
    desconto.textContent = "Desconto: " + formatarPercentual(produto.desconto);

    const precoFinal = document.createElement("p");
    precoFinal.className = "h4 fw-bold text-success mb-0";
    precoFinal.textContent = formatarMoeda(calcularPrecoFinal(produto.preco, produto.desconto));

    corpo.append(badgeCategoria, titulo, acabamento, precoOriginal, desconto, precoFinal);

    // Rodapé com os botões
    const rodape = document.createElement("div");
    rodape.className = "card-footer bg-transparent border-secondary-subtle d-flex flex-wrap gap-2";

    const botaoDetalhes = document.createElement("button");
    botaoDetalhes.type = "button";
    botaoDetalhes.className = "btn btn-outline-info btn-sm flex-fill";
    botaoDetalhes.textContent = "Detalhes";
    botaoDetalhes.setAttribute("data-bs-toggle", "modal");
    botaoDetalhes.setAttribute("data-bs-target", "#modalDetalhes");
    botaoDetalhes.addEventListener("click", function () {
        preencherModalDetalhes(produto);
    });

    const botaoEditar = document.createElement("button");
    botaoEditar.type = "button";
    botaoEditar.className = "btn btn-outline-warning btn-sm flex-fill";
    botaoEditar.textContent = "Editar";
    botaoEditar.addEventListener("click", function () {
        iniciarEdicao(produto.id);
    });

    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.className = "btn btn-outline-danger btn-sm flex-fill";
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.setAttribute("data-bs-toggle", "modal");
    botaoExcluir.setAttribute("data-bs-target", "#modalExcluir");
    botaoExcluir.addEventListener("click", function () {
        abrirConfirmacaoDeExclusao(produto);
    });

    rodape.append(botaoDetalhes, botaoEditar, botaoExcluir);

    card.append(topo, corpo, rodape);
    coluna.append(card);

    return coluna;
}

//   BUSCA FILTRO E ORDENAÇÃO
function filtrarProdutos() {
    const termoBusca = filtroBusca.value.trim().toLowerCase();
    const categoriaSelecionada = filtroCategoria.value;

    // cria uma lista nova; o array original não é alterado
    return produtos.filter(function (produto) {
        const nomeConfere = produto.nome.toLowerCase().includes(termoBusca);
        const categoriaConfere = categoriaSelecionada === "" || produto.categoria === categoriaSelecionada;
        return nomeConfere && categoriaConfere;
    });
}

function ordenarProdutos(lista) {
    const criterio = filtroOrdem.value;
    const copia = [...lista];

    copia.sort(function (a, b) {
        const finalA = calcularPrecoFinal(a.preco, a.desconto);
        const finalB = calcularPrecoFinal(b.preco, b.desconto);

        if (criterio === "menor") {
            return finalA - finalB;
        }
        if (criterio === "maior") {
            return finalB - finalA;
        }
        if (criterio === "desconto") {
            return b.desconto - a.desconto || a.nome.localeCompare(b.nome, "pt-BR");
        }
        return a.nome.localeCompare(b.nome, "pt-BR");
    });

    return copia;
}

// CONTADORES
function contarInstrumentosDeCordas() {
    let quantidade = 0;
    for (const produto of produtos) {
        if (produto.categoria === "Cordas") {
            quantidade++;
        }
    }
    return quantidade;
}

function contarInstrumentosDePercussao() {
    let quantidade = 0;
    for (const produto of produtos) {
        if (produto.categoria === "Percussão") {
            quantidade++;
        }
    }
    return quantidade;
}

function contarAcessorios() {
    let quantidade = 0;
    for (const produto of produtos) {
        if (produto.categoria === "Acessórios") {
            quantidade++;
        }
    }
    return quantidade;
}

function atualizarContadores(quantidadeExibida) {
    // Total e cordas olham o array completo; só "exibidos" acompanha a busca e o filtro
    contadorTotal.textContent = "Total cadastrado: " + produtos.length;
    contadorExibidos.textContent = "Exibidos: " + quantidadeExibida;
    contadorCordas.textContent = "Instrumentos de cordas: " + contarInstrumentosDeCordas();
    contadorPercussao.textContent = "Instrumentos de percussão: " + contarInstrumentosDePercussao();
    condadorAcessorio.textContent = "Instrumentos de percussão: " + contarAcessorios();
}

// LISTAGEM DO CATÁLOGO
function listarCatalogo() {
    const produtosFiltrados = filtrarProdutos();
    const produtosOrdenados = ordenarProdutos(produtosFiltrados);

    // Limpa a área uma única vez antes de montar a listagem
    listaProdutos.textContent = "";

    for (const produto of produtosOrdenados) {
        listaProdutos.append(criarCard(produto));
    }

    if (produtosFiltrados.length === 0) {
        catalogoVazio.classList.remove("d-none");
    } else {
        catalogoVazio.classList.add("d-none");
    }

    atualizarContadores(produtosFiltrados.length);
}

// EVENTOS
formularioProduto.addEventListener("submit", tratarEnvioDoFormulario);

botaoCancelarEdicao.addEventListener("click", sairDoModoEdicao);

botaoAlternarFormulario.addEventListener("click", alternarFormulario);

filtroBusca.addEventListener("input", listarCatalogo);
filtroCategoria.addEventListener("change", listarCatalogo);
filtroOrdem.addEventListener("change", listarCatalogo);

formularioFiltros.addEventListener("submit", function (evento) {
    evento.preventDefault();
});

botaoConfirmarExclusao.addEventListener("click", confirmarExclusao);

modalExcluir.addEventListener("hidden.bs.modal", function () {
    idParaExcluir = null;
});

// INÍCIO
listarCatalogo();