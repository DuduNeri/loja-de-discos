import {
  calcularPrecoFinal,
  formatarMoeda,
  formatarPercentual,
} from "./calculo.js";
import { produtos } from "./database.js";

const estiloCategoria = {
  Cordas: {
    badge: "text-bg-primary",
    fundo: "bg-primary-subtle",
    texto: "text-primary-emphasis",
    icone: "bi-music-note-beamed",
  },
  Percussão: {
    badge: "text-bg-warning",
    fundo: "bg-warning-subtle",
    texto: "text-warning-emphasis",
    icone: "bi-disc",
  },
  Acessórios: {
    badge: "text-bg-info",
    fundo: "bg-info-subtle",
    texto: "text-info-emphasis",
    icone: "bi-sliders",
  },
};
const estiloPadrao = {
  badge: "text-bg-secondary",
  fundo: "bg-secondary-subtle",
  texto: "text-secondary-emphasis",
  icone: "bi-box",
};

const listaProdutos = document.getElementById("listaProdutos");
const catalogoVazio = document.getElementById("catalogoVazio");

const formularioFiltros = document.getElementById("formularioFiltros");
const filtroBusca = document.getElementById("filtroBusca");
const filtroCategoria = document.getElementById("filtroCategoria");
const filtroOrdem = document.getElementById("filtroOrdem");

const detalheId = document.getElementById("detalheId");
const detalheNome = document.getElementById("detalheNome");
const detalheCategoria = document.getElementById("detalheCategoria");
const detalhePreco = document.getElementById("detalhePreco");
const detalheDesconto = document.getElementById("detalheDesconto");
const detalheAcabamento = document.getElementById("detalheAcabamento");
const detalhePrecoFinal = document.getElementById("detalhePrecoFinal");

function criarCard(produto) {
  const estilo = estiloCategoria[produto.categoria] || estiloPadrao;
  const temDesconto = produto.desconto > 0;

  const badgeDesconto = temDesconto
    ? `<span class="badge text-bg-success">-${formatarPercentual(produto.desconto)}</span>`
    : `<span class="badge text-bg-secondary">Sem desconto</span>`;

  const precoOriginal = temDesconto
    ? `<p class="mb-0 small text-body-secondary text-decoration-line-through">${formatarMoeda(produto.preco)}</p>`
    : `<p class="mb-0 small">&nbsp;</p>`;

  return `
        <div class="col" data-id="${produto.id}">
            <article class="card h-100 border-secondary-subtle shadow-sm">
                <div class="ratio ratio-16x9 ${estilo.fundo} rounded-top">
                    <div class="d-flex align-items-center justify-content-center">
                        <i class="bi ${estilo.icone} display-3 ${estilo.texto}" aria-hidden="true"></i>
                    </div>
                </div>
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <span class="badge ${estilo.badge}">${produto.categoria}</span>
                        ${badgeDesconto}
                    </div>
                    <h3 class="h5 card-title">${produto.nome}</h3>
                    <p class="card-text small text-body-secondary mb-3">
                        <i class="bi bi-brush me-1" aria-hidden="true"></i>Acabamento: ${produto.acabamento}
                    </p>
                    ${precoOriginal}
                    <p class="h4 fw-bold text-success mb-0">${formatarMoeda(calcularPrecoFinal(produto.preco, produto.desconto))}</p>
                </div>
                <div class="card-footer bg-transparent border-secondary-subtle d-flex gap-2">
                    <button type="button" class="btn btn-outline-info btn-sm flex-fill" data-bs-toggle="modal"
                        data-bs-target="#modalDetalhes" data-id-detalhe="${produto.id}">
                        <i class="bi bi-eye me-1" aria-hidden="true"></i>Detalhes
                    </button>
                    <button type="button" class="btn btn-outline-warning btn-sm" title="Editar">
                        <i class="bi bi-pencil" aria-hidden="true"></i><span class="visually-hidden">Editar</span>
                    </button>
                    <button type="button" class="btn btn-outline-danger btn-sm" title="Excluir"
                        data-bs-toggle="modal" data-bs-target="#modalExcluir">
                        <i class="bi bi-trash" aria-hidden="true"></i><span class="visually-hidden">Excluir</span>
                    </button>
                </div>
            </article>
        </div>`;
}

function preencherModalDetalhes(idProduto) {
  const produto = produtos.find(function (p) {
    return p.id === idProduto;
  });
  if (!produto) {
    return;
  }

  detalheId.textContent = produto.id;
  detalheNome.textContent = produto.nome;
  detalheCategoria.textContent = produto.categoria;
  detalhePreco.textContent = formatarMoeda(produto.preco);
  detalheDesconto.textContent = formatarPercentual(produto.desconto);
  detalheAcabamento.textContent = produto.acabamento;
  detalhePrecoFinal.textContent = formatarMoeda(
    calcularPrecoFinal(produto.preco, produto.desconto),
  );
}

listaProdutos.addEventListener("click", function (evento) {
  const botao = evento.target.closest("[data-id-detalhe]");
  if (!botao) {
    return;
  }
  const idProduto = Number(botao.getAttribute("data-id-detalhe"));
  preencherModalDetalhes(idProduto);
});

function filtrarProdutos() {
  const termoBusca = filtroBusca.value.trim().toLowerCase();
  const categoriaSelecionada = filtroCategoria.value;

  return produtos.filter(function (produto) {
    const nomeConfere = produto.nome.toLowerCase().includes(termoBusca);
    const categoriaConfere =
      categoriaSelecionada === "" || produto.categoria === categoriaSelecionada;
    return nomeConfere && categoriaConfere;
  });
}

function ordenarProdutos(lista) {
  const criterio = filtroOrdem.value;
  const copia = [...lista]; // não altera o array original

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
    return a.nome.localeCompare(b.nome, "pt-BR"); // "nome" (A-Z)
  });

  return copia;
}

function listarCatalogo() {
  const produtosFiltrados = filtrarProdutos();
  const produtosOrdenados = ordenarProdutos(produtosFiltrados);

  listaProdutos.innerHTML = produtosOrdenados.map(criarCard).join("");

  if (produtosFiltrados.length === 0) {
    catalogoVazio.classList.remove("d-none");
  } else {
    catalogoVazio.classList.add("d-none");
  }
}

let idParaExcluir = null;

listaProdutos.addEventListener("click", function (evento) {
  const botaoDetalhe = evento.target.closest("[data-id-detalhe]");
  if (botaoDetalhe) {
    const idProduto = Number(botaoDetalhe.getAttribute("data-id-detalhe"));
    preencherModalDetalhes(idProduto);
    return;
  }

  const botaoExcluir = evento.target.closest(".btn-outline-danger");
  if (botaoExcluir) {
    const col = botaoExcluir.closest(".col");
    idParaExcluir = Number(col.dataset.id);
  }
});

document
  .getElementById("botaoConfirmarExclusao")
  .addEventListener("click", () => {
    if (idParaExcluir === null) return;

    const idx = produtos.findIndex((p) => p.id === idParaExcluir);
    if (idx !== -1) produtos.splice(idx, 1);

    idParaExcluir = null;
    listarCatalogo();

    const modal = bootstrap.Modal.getInstance(
      document.getElementById("modalExcluir"),
    );
    modal.hide();
  });

window.listarCatalogo = listarCatalogo;

filtroBusca.addEventListener("input", listarCatalogo);

filtroCategoria.addEventListener("change", listarCatalogo);

filtroOrdem.addEventListener("change", listarCatalogo);

formularioFiltros.addEventListener("submit", function (evento) {
  evento.preventDefault();
});

listarCatalogo();
