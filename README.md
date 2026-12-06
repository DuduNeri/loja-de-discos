# loja-de-discos

**Loja Som do Campus** — catálogo dinâmico de instrumentos musicais, feito com JavaScript puro e Bootstrap 5.

Projeto final da disciplina de **Desenvolvimento Front-End II**, do curso de Tecnologia em Sistemas para Internet do **IFPI, Campus São Raimundo Nonato**.

## Sobre o projeto

A aplicação permite cadastrar produtos e visualizá-los em um catálogo com cards. O preço final de cada item é calculado na hora, a partir do preço e do desconto informados. Não há back-end: os dados ficam em memória, em um módulo JavaScript, e voltam ao estado inicial ao recarregar a página.

## Funcionalidades

- Cadastro de produtos com validação de campos e mensagens de erro por campo
- Catálogo em cards, com os produtos mais recentes aparecendo primeiro
- Cálculo automático do preço final com desconto
- Modal de detalhes com todas as informações do produto
- Badge de desconto e preço original riscado quando há desconto
- Estilo e ícone diferentes por categoria (Cordas, Percussão e Acessórios)
- Tema escuro e layout responsivo com Bootstrap

## Tecnologias

- HTML5 e CSS3
- JavaScript (ES Modules)
- [Bootstrap 5.3](https://getbootstrap.com/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)

## Estrutura do projeto

```
loja-de-instrumentos/
├── index.html              # página principal (navbar, hero, cadastro, catálogo, modais)
├── style/
│   └── style.css           # estilos personalizados (gradientes, barras de som, botões)
└── scripts/
    ├── calculo.js          # funções de cálculo (preço final, formatação de moeda e percentual)
    ├── database.js         # "base de dados" em memória (array de produtos e gerador de ID)
    └── principal.js        # lógica principal: renderização dos cards, CRUD, filtros, ordenação e modais
    
```

## Como executar

O projeto usa `type="module"`, então ele **precisa ser aberto por um servidor local**. Abrir o `index.html` direto pelo navegador (`file://`) bloqueia os módulos.

1. Clone o repositório:
   ```bash
   git clone https://github.com/<seu-usuario>/loja-de-discos.git
   cd loja-de-discos
   ```
2. Abra a pasta no VS Code e inicie com a extensão **Live Server** (botão "Go Live"), ou rode um servidor simples:

## Como usar

1. Preencha o formulário com nome, categoria, preço, desconto e acabamento.
2. Clique em **Cadastrar produto**. Se houver erro, a mensagem aparece abaixo do campo.
3. O novo produto aparece no topo do catálogo.
4. Clique em **Detalhes** em qualquer card para ver as informações completas e o preço final.

## Regras de validação

| Campo      | Regra                                  |
| ---------- | -------------------------------------- |
| Nome       | Mínimo de 2 caracteres                 |
| Categoria  | Obrigatória                            |
| Preço      | Numérico e maior ou igual a zero       |
| Desconto   | Numérico, entre 0 e 100                |
| Acabamento | Mínimo de 2 caracteres                 |

## Autores

- Eduardo Neri Martins
- João Dias Carneiro Neto

Orientação: Prof. Igor Bezerra Reis, IFPI Campus São Raimundo Nonato.