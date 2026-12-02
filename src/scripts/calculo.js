export function calcularPrecoFinal(preco, desconto) {
  return preco - (preco * desconto / 100);
}

export function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

export function formatarPercentual(valor) {
  return valor.toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + '%';
}