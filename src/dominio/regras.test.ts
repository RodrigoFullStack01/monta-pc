import { describe, expect, it } from 'vitest';
import { CATALOGO } from './catalogo';
import { doLink, paraLink } from './link';
import { conflitosDaPeca, consumoEstimado, diagnosticar, fonteRecomendada, precoTotal } from './regras';
import { sugerirTrocas } from './sugestoes';

const nivel = (codigo: string, regra: string) => diagnosticar(doLink(codigo)).find((d) => d.regra === regra)?.nivel;
const COMPLETA = 'cpu-lume7.mb-serra-b650.ram-d5-32.gpu-farol6.ssd-m2-1.cool-torre.gab-armario.psu-650';

describe('regras de compatibilidade', () => {
  it('aprova uma montagem completa e compatível', () => {
    expect(diagnosticar(doLink(COMPLETA)).every((d) => d.nivel === 'ok')).toBe(true);
  });

  it.each([
    ['soquete diferente', 'cpu-lume5.mb-serra-b650', 'soquete', 'erro'],
    ['memória de outra geração', 'mb-serra-b650.ram-d4-16', 'memoria', 'erro'],
    ['mais pentes do que encaixes', 'mb-serra-itx.ram-d5-64', 'memoria', 'erro'],
    ['placa-mãe maior que o gabinete', 'mb-serra-b650.gab-bau', 'formato', 'erro'],
    ['placa de vídeo comprida demais', 'gpu-farol8.gab-bau', 'video', 'erro'],
    ['placa de vídeo justa', 'gpu-farol6.gab-caixote', 'video', 'aviso'],
    ['cooler sem suporte para o soquete', 'cpu-lume5.cool-dupla', 'cooler', 'erro'],
    ['cooler fraco', 'cpu-lume9.cool-brisa', 'cooler', 'aviso'],
    ['cooler alto demais', 'cool-torre.gab-caixote', 'altura', 'erro'],
    ['fonte insuficiente', 'cpu-lume9.gpu-farol8.psu-450', 'potencia', 'erro'],
    ['fonte sem folga', 'cpu-lume7.gpu-farol6.psu-450', 'potencia', 'aviso'],
    ['faltam cabos de vídeo', 'gpu-farol8.psu-650', 'conectores', 'erro'],
    ['processador sem vídeo integrado', 'cpu-norte5', 'imagem', 'erro'],
  ])('%s', (_caso, codigo, regra, esperado) => {
    expect(nivel(codigo, regra)).toBe(esperado);
  });

  it('não opina enquanto faltam peças para comparar', () => {
    expect(diagnosticar({})).toEqual([]);
    expect(diagnosticar(doLink('cpu-lume7'))).toEqual([]);
  });

  it('calcula consumo, fonte ideal e preço', () => {
    const m = doLink('cpu-lume7.gpu-farol6');
    expect(consumoEstimado(m)).toBe(60 + 105 + 220);
    expect(fonteRecomendada(m)).toBe(550);
    expect(precoTotal(m)).toBe(159900 + 329900);
  });

  it('mostra só os conflitos que envolvem a peça avaliada', () => {
    const m = doLink('cpu-lume5.mb-serra-b650');
    const ssd = CATALOGO.find((p) => p.id === 'ssd-m2-1')!;
    expect(conflitosDaPeca(m, ssd)).toEqual([]);
  });
});

describe('sugestão de trocas', () => {
  it('toda sugestão elimina todos os erros', () => {
    const m = doLink(COMPLETA.replace('gab-armario', 'gab-bau'));
    const trocas = sugerirTrocas(m);
    expect(trocas.length).toBeGreaterThan(0);
    for (const t of trocas) {
      const depois = diagnosticar({ ...m, [t.entra.categoria]: t.entra });
      expect(depois.some((d) => d.nivel === 'erro')).toBe(false);
    }
  });

  it('sugere adicionar a peça quando ela falta', () => {
    const trocas = sugerirTrocas(doLink('cpu-norte5'));
    expect(trocas.some((t) => t.entra.categoria === 'placaVideo' && t.sai === undefined)).toBe(true);
  });

  it('não sugere nada quando não há erro ou quando uma troca não basta', () => {
    expect(sugerirTrocas(doLink(COMPLETA))).toEqual([]);
    expect(sugerirTrocas(doLink('cpu-lume5.mb-serra-b650.gpu-farol8.gab-caixote.cool-dupla.ram-d4-16'))).toEqual([]);
  });
});

describe('link', () => {
  it('ida e volta preserva a montagem', () => {
    expect(paraLink(doLink(`#${COMPLETA}`))).toBe(COMPLETA);
  });
  it('ignora códigos desconhecidos', () => {
    expect(doLink('#cpu-lume7.<script>.nada')).toEqual(doLink('cpu-lume7'));
  });
});

it('o catálogo não tem códigos repetidos', () => {
  expect(new Set(CATALOGO.map((p) => p.id)).size).toBe(CATALOGO.length);
});
