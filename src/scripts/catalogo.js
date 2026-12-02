import { calcularPrecoFinal, formatarMoeda, formatarPercentual } from './calculo.js';
import { produtos } from './database.js';

const estiloCategoria = {
    "Cordas": { badge: "text-bg-primary", fundo: "bg-primary-subtle", texto: "text-primary-emphasis", icone: "bi-music-note-beamed" },
    "Percussão": { badge: "text-bg-warning", fundo: "bg-warning-subtle", texto: "text-warning-emphasis", icone: "bi-disc" },
    "Acessórios": { badge: "text-bg-info", fundo: "bg-info-subtle", texto: "text-info-emphasis", icone: "bi-sliders" }
};
const estiloPadrao = { badge: "text-bg-secondary", fundo: "bg-secondary-subtle", texto: "text-secondary-emphasis", icone: "bi-box" };

const listaProdutos = document.getElementById("listaProdutos");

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
                        <i class="bi ${estilo.icone} display-3 ${estilo.texto}"></i>
                    </div>
                </div>
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <span class="badge ${estilo.badge}">${produto.categoria}</span>
                        ${badgeDesconto}
                    </div>
                    <h3 class="h5 card-title">${produto.nome}</h3>
                    <p class="card-text small text-body-secondary mb-3">
                        <i class="bi bi-brush me-1"></i>Acabamento: ${produto.acabamento}
                    </p>
                    ${precoOriginal}
                    <p class="h4 fw-bold text-success mb-0">${formatarMoeda(calcularPrecoFinal(produto.preco, produto.desconto))}</p>
                </div>
            </article>
        </div>`;
}

function listarCatalogo() {
    listaProdutos.innerHTML = produtos.map(criarCard).join("");
}

listarCatalogo();
