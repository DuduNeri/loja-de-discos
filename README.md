# Loja Som do Campus

Catálogo dinâmico de instrumentos musicais, feito com HTML, CSS, JavaScript puro e Bootstrap 5.

Projeto final de **Desenvolvimento Front-End II** — Tecnologia em Sistemas para Internet, IFPI Campus São Raimundo Nonato (Prof. Me. Igor Bezerra Reis).

**Repositório:** https://github.com/DuduNeri/loja-de-discos

## Integrantes

- Eduardo Neri Martins
- João Dias Carneiro Neto

## Objetivo

Administrar e consultar o catálogo da loja de artigos musicais **Som do Campus**: cadastrar, editar, excluir, pesquisar e filtrar produtos, com o preço final calculado automaticamente.

Não há back-end nem banco de dados. Os dados ficam em um array durante a execução e **voltam ao estado inicial ao recarregar a página**.

## Como abrir

1. Baixe ou clone o repositório.
2. Abra o arquivo `index.html` no navegador (não precisa de servidor).

O Bootstrap 5.3.3 e o Bootstrap Icons são carregados por **CDN**, então o projeto **depende de conexão com a internet**.

## Funcionalidades

- Cadastro de produtos com validação de todos os campos e mensagens de erro junto a cada campo
- Campos inválidos destacados; os valores digitados são mantidos quando há erro
- Edição pelo ID, com modo de edição identificado, botão "Salvar alterações" e botão "Cancelar edição"
- Exclusão com confirmação em modal Bootstrap, mostrando o nome do produto
- IDs nunca reaproveitados dentro da mesma execução
- Busca pelo nome (atualizada durante a digitação) combinada com o filtro de categoria
- Aviso "Nenhum produto encontrado." quando nenhum item atende aos critérios
- Preço final calculado por função e exibido em reais; desconto exibido em percentual
- Botão para mostrar/ocultar o formulário sem perder o que foi digitado
- Contadores: total cadastrado, exibidos e contador específico
- Extras: ordenação da lista e modal de detalhes do produto

## Recursos do Bootstrap utilizados

Navbar recolhível, container e grid, formulários, botões, cards, alerts e modal.

## Campo e contador específicos

- **Campo específico:** Acabamento (propriedade `acabamento`), obrigatório, com no mínimo 2 caracteres
- **Contador específico:** "Instrumentos de cordas: N", calculado sobre o array completo (não muda com a busca e o filtro)
- **Categorias:** Cordas, Percussão e Acessórios

## Dados iniciais

| ID | Nome                   | Categoria  | Acabamento      | Preço     | Desconto |
| -- | ---------------------- | ---------- | --------------- | --------- | -------- |
| 1  | Violão de estudo       | Cordas     | Natural         | R$ 400,00 | 10%      |
| 2  | Violão compacto        | Cordas     | Preto           | R$ 300,00 | 20%      |
| 3  | Pandeiro iniciante     | Percussão  | Madeira natural | R$ 80,00  | 25%      |
| 4  | Suporte de instrumento | Acessórios | Preto fosco     | R$ 60,00  | 0%       |

O próximo cadastro recebe o ID 5.

## Regras de validação

| Campo      | Regra                                                      |
| ---------- | ---------------------------------------------------------- |
| Nome       | Mínimo de 2 caracteres (sem contar espaços das pontas)     |
| Categoria  | Obrigatória (uma das três da ficha)                        |
| Preço      | Obrigatório, numérico, finito e maior ou igual a zero      |
| Desconto   | Obrigatório, numérico, finito, de 0 a 100 (limites aceitos)|
| Acabamento | Mínimo de 2 caracteres (sem contar espaços das pontas)     |

Preço final = preço original − preço original × desconto / 100

## Estrutura do projeto

```
index.html              página única (navbar, cadastro, catálogo, modais, rodapé)
style/style.css         estilos personalizados
scripts/database.js     array de produtos e próximo ID
scripts/calculo.js      preço final e formatação de moeda e percentual
scripts/principal.js    cadastro, edição, exclusão, busca, filtros, cards e contadores
```

Os scripts são carregados no `index.html` com `<script>` comum, nesta ordem: `database.js`, `calculo.js` e `principal.js`.

## Participação de cada integrante

- **Eduardo Neri Martins:** (descrever o que fez: arquivos, funções e funcionalidades)
- **João Dias Carneiro Neto:** (descrever o que fez: arquivos, funções e funcionalidades)

## Limitações conhecidas

- Sem persistência: ao atualizar a página, os dados voltam ao estado inicial.
- Depende de internet para carregar o Bootstrap e os ícones (CDN).
- (acrescentar o que vocês observarem durante os testes)

## Roteiro de testes

| Caso | Ação | Resultado esperado | Resultado observado |
| ---- | ---- | ------------------ | ------------------- |
| 1 | Abrir o sistema | 4 cards; total 4; exibidos 4; contador específico 2; aviso de lista vazia oculto | |
| 2 | Enviar o formulário vazio | Mensagens nos campos obrigatórios; nenhum cadastro | |
| 3 | Informar preço −1 e desconto 101 | Os dois erros junto aos campos; dados digitados mantidos | |
| 4 | Cadastros válidos com preço 0 e desconto 0; depois desconto 100 | Valores aceitos; com desconto 100, preço final R$ 0,00 | |
| 5 | Cadastrar produto em Percussão com preço 240, desconto 25 e acabamento preenchido | ID 5; preço final R$ 180,00; total 5; contador específico continua 2 | |
| 6 | Buscar " VIOLÃO " (espaços e maiúsculas) | Aparecem Violão de estudo e Violão compacto; exibidos 2 | |
| 7 | Manter a busca e selecionar Acessórios | Nenhum card; aparece "Nenhum produto encontrado." | |
| 8 | Limpar a busca e voltar para "Todas as categorias" | Lista completa reaparece, sem duplicados | |
| 9 | Digitar um nome, ocultar o formulário e reabri-lo | O texto digitado continua no campo | |
| 10 | Editar um produto inicial, alterar um dado e salvar | Formulário preenchido e modo de edição identificado; mesmo ID e mesma quantidade de registros | |
| 11 | Editar um produto, alterar o nome e clicar em Cancelar edição | Dados originais mantidos no array e no card | |
| 12 | Excluir pelo modal: primeiro cancelar, depois confirmar | Cancelar mantém o registro; confirmar remove somente aquele ID | |
| 13 | Cadastrar dois produtos com o mesmo nome; editar um e excluir o outro | Cada ação afeta apenas o produto do ID escolhido | |
| 14 | Com busca ativa, mudar a categoria de um violão para outra; depois excluir um produto que esteja em edição | Contador específico diminui em 1; modo de edição termina e formulário é limpo | |
| 15 | Excluir todos os produtos e cadastrar outro | Total 0, exibidos 0, contador 0 e aviso visível; novo produto com ID maior que todos os anteriores | |
| 16 | Testar em 375 px e 1280 px, usando teclado, navbar e modal | Conteúdo legível, ações acessíveis pelo teclado e nenhuma rolagem horizontal | |