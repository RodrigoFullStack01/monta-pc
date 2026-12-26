import { CATALOGO } from './catalogo';
import { comPeca, diagnosticar } from './regras';
import type { Montagem, Peca } from './tipos';

export interface Troca {
  sai?: Peca;
  entra: Peca;
  diferenca: number;
  avisos: number;
}

/**
 * Procura trocas de uma única peça que eliminam todos os erros.
 * Primeiro as que não deixam avisos, depois as que menos mudam o preço.
 * Mostra a melhor de cada categoria antes de repetir, para a pessoa ter
 * caminhos diferentes (trocar o gabinete ou a placa de vídeo, por exemplo).
 */
export function sugerirTrocas(m: Montagem, limite = 3): Troca[] {
  const erros = diagnosticar(m).filter((d) => d.nivel === 'erro');
  if (erros.length === 0) return [];

  // Só vale mexer em peças que participam de todos os erros.
  const candidatas = CATALOGO.filter((p) => erros.every((e) => e.envolvidas.includes(p.categoria)));

  const trocas = candidatas
    .filter((p) => m[p.categoria]?.id !== p.id)
    .flatMap((entra): Troca[] => {
      const resultado = diagnosticar(comPeca(m, entra));
      if (resultado.some((d) => d.nivel === 'erro')) return [];
      const sai = m[entra.categoria];
      return [{
        sai, entra,
        diferenca: entra.preco - (sai?.preco ?? 0),
        avisos: resultado.filter((d) => d.nivel === 'aviso').length,
      }];
    })
    .sort((a, b) => a.avisos - b.avisos || Math.abs(a.diferenca) - Math.abs(b.diferenca));

  const primeiraDaCategoria = (t: Troca) => trocas.find((o) => o.entra.categoria === t.entra.categoria) === t;
  return [...trocas.filter(primeiraDaCategoria), ...trocas.filter((t) => !primeiraDaCategoria(t))].slice(0, limite);
}
