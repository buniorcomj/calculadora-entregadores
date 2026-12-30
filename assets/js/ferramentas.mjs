// Funções puras. Valores monetários em R$, distância em km e tempo em minutos.
const naoNegativo = n => typeof n === 'number' && Number.isFinite(n) && n >= 0;
const centavos = n => Math.round(n * 100) / 100;
function validar(...numeros) {
  if (!numeros.every(naoNegativo)) throw new Error('Use números finitos a partir de zero.');
}
export function progressoMeta({ tipo, meta, faturamento, custo, ganhoLiquidoMedio = 0 }) {
  validar(meta, faturamento, custo, ganhoLiquidoMedio);
  if (!['bruta', 'liquida'].includes(tipo) || meta <= 0) throw new Error('Informe uma meta maior que zero.');
  const resultado = centavos(faturamento - custo);
  const atual = tipo === 'bruta' ? faturamento : resultado;
  const falta = centavos(Math.max(0, meta - atual));
  return {
    resultado, atual, falta, percentual: Math.max(0, Math.min(100, atual / meta * 100)),
    atingida: falta === 0,
    servicosRestantes: falta === 0 ? 0 : tipo === 'liquida' && ganhoLiquidoMedio > 0
      ? Math.ceil(falta / ganhoLiquidoMedio) : null
  };
}

export function avaliarCorrida({ valor, km, minutos, custoKm, adicionais = 0 }) {
  validar(valor, km, minutos, custoKm, adicionais);
  if (minutos <= 0) throw new Error('Informe o tempo total estimado, maior que zero.');
  const custo = centavos(km * custoKm + adicionais);
  const resultado = centavos(valor - custo);
  return { custo, resultado, porHora: centavos(resultado * 60 / minutos),
    porKm: km > 0 ? centavos(resultado / km) : null };
}
