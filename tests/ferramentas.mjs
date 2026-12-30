import test from 'node:test';
import assert from 'node:assert/strict';
import { progressoMeta, avaliarCorrida } from '../assets/js/ferramentas.mjs';

test('Meta bruta e líquida usam o mesmo dia, mas não confundem receita com resultado', () => {
  const dados = { meta: 200, faturamento: 150, custo: 30, ganhoLiquidoMedio: 6 };
  const b = progressoMeta({ ...dados, tipo: 'bruta' });
  assert.equal(b.falta, 50); assert.equal(b.percentual, 75); assert.equal(b.servicosRestantes, null);
  const l = progressoMeta({ ...dados, tipo: 'liquida' });
  assert.equal(l.resultado, 120); assert.equal(l.falta, 80); assert.equal(l.servicosRestantes, 14);
});
test('Meta atingida, prejuízo, média desconhecida, entradas inválidas', () => {
  const dados = { tipo: 'liquida', meta: 100, faturamento: 150, custo: 30 };
  assert.equal(progressoMeta(dados).falta, 0); assert.equal(progressoMeta(dados).atingida, true);
  const p = progressoMeta({ ...dados, faturamento: 0 });
  assert.equal(p.falta, 130); assert.equal(p.percentual, 0); assert.equal(p.servicosRestantes, null);
  for (const meta of [0, -1, NaN, Infinity]) assert.throws(() => progressoMeta({ ...dados, meta }));
});
test('Ofertas com distância e tempo diferentes podem inverter o ranking', () => {
  const a = avaliarCorrida({valor: 12, km: 4.5, minutos: 25, custoKm: .25});
  const b = avaliarCorrida({valor: 9, km: 2, minutos: 10, custoKm: .25});
  assert.equal(a.custo, 1.13); assert.equal(a.resultado, 10.87); assert.equal(b.resultado, 8.5);
  assert.ok(a.resultado > b.resultado); assert.ok(a.porHora < b.porHora);
});
test('Ofertas de prejuízo, km zero, custos extras e tempo inválido', () => {
  const a = avaliarCorrida({valor: 7, km: 8, minutos: 50, custoKm: 1, adicionais: 2});
  assert.equal(a.resultado, -3); assert.equal(a.porHora, -3.6);
  assert.equal(avaliarCorrida({valor: 5, km: 0, minutos: 10, custoKm: 0}).porKm, null);
  assert.throws(() => avaliarCorrida({valor: 7, km: 8, minutos: 0, custoKm: 1}));
  assert.throws(() => avaliarCorrida({valor: 7, km: 8, minutos: 50, custoKm: -1}));
});
