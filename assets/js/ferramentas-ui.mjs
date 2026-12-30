import { progressoMeta, avaliarCorrida } from './ferramentas.mjs';
const el = id => document.getElementById(id);
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const numero = (id, opcional = false) => {
  const campo = el(id);
  const texto = campo.value.trim();
  if (opcional && texto === '') return 0;
  if (!/^(?:\d+(?:[,.]\d{1,4})?|[,.]\d{1,4})$/.test(texto)) {
    throw new Error('Confira o campo “' + campo.labels[0].textContent + '”.');
  }
  const valor = Number(texto.replace(',', '.'));
  if (!Number.isFinite(valor) || valor > 1e8) throw new Error('Confira os limites dos valores.');
  return valor;
};
const dinheiro = n => n === null ? 'Não calculável' : moeda.format(n);
function linhas(destino, valores) {
  const dl = document.createElement('dl');
  dl.className = 'calc-breakdown';
  for (const [nome, valor] of valores) {
    const linha = document.createElement('div');
    linha.className = 'calc-row';
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = nome;
    dd.textContent = valor;
    linha.append(dt, dd);
    dl.append(linha);
  }
  destino.replaceChildren(dl);
}
function calcularMeta() {
  const saida = el('metaResultado'), erro = el('metaErro');
  erro.hidden = true;
  try {
    const r = progressoMeta({ tipo: el('metaTipo').value, meta: numero('metaValor'),
      faturamento: numero('metaReceita'), custo: numero('metaCusto'), ganhoLiquidoMedio: numero('metaMedio', true) });
    linhas(saida, [['Resultado líquido estimado até agora', dinheiro(r.resultado)],
      ['Valor alcançado na meta', dinheiro(r.atual)], ['Falta para alcançar a meta', dinheiro(r.falta)],
      ['Progresso', r.percentual.toLocaleString('pt-BR', {maximumFractionDigits: 1}) + '%'],
      ['Estado', r.atingida ? 'Meta atingida!' : 'Em andamento'],
      ['Serviços restantes (estimativa)', r.servicosRestantes === null ? 'Não estimado' : String(r.servicosRestantes)]]);
  } catch (e) {
    saida.replaceChildren(); erro.textContent = e.message; erro.hidden = false;
  }
}
function corrida(prefixo, custoKm) {
  return avaliarCorrida({ valor: numero(prefixo+'Valor'), km: numero(prefixo+'Km'),
    minutos: numero(prefixo+'Minutos'), custoKm, adicionais: numero(prefixo+'Extras', true) });
}
function calcularCorridas() {
  const saida = el('corridasResultado'), erro = el('corridasErro');
  erro.hidden = true;
  try {
    const custoKm = numero('corridaCustoKm');
    const a = corrida('a', custoKm), b = corrida('b', custoKm);
    const comparacao = (x,y) => x === y ? 'Empate' : x > y ? 'Corrida A' : 'Corrida B';
    linhas(saida, [
      ['A · custo incremental', dinheiro(a.custo)], ['A · resultado incremental', dinheiro(a.resultado)],
      ['A · resultado por hora', dinheiro(a.porHora)], ['A · resultado por km', dinheiro(a.porKm)],
      ['B · custo incremental', dinheiro(b.custo)], ['B · resultado incremental', dinheiro(b.resultado)],
      ['B · resultado por hora', dinheiro(b.porHora)], ['B · resultado por km', dinheiro(b.porKm)],
      ['Maior resultado total', comparacao(a.resultado,b.resultado)],
      ['Maior resultado por hora', comparacao(a.porHora,b.porHora)]
    ]);
  } catch (e) {
    saida.replaceChildren(); erro.textContent = e.message; erro.hidden = false;
  }
}
for (const campo of el('planejador').querySelectorAll('input,select')) campo.addEventListener('input', calcularMeta);
for (const campo of el('corridas').querySelectorAll('input')) campo.addEventListener('input', calcularCorridas);
el('calcularMeta').addEventListener('click', calcularMeta);
el('calcularCorridas').addEventListener('click', calcularCorridas);
