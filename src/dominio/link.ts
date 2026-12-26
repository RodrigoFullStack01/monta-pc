import { CATALOGO } from './catalogo';
import { comPeca } from './regras';
import type { Montagem } from './tipos';

/** A montagem inteira vai no endereço, então compartilhar não exige servidor. */
export function paraLink(m: Montagem): string {
  return Object.values(m).filter((p) => p !== undefined).map((p) => p.id).join('.');
}

/** Ignora qualquer código que não esteja no catálogo. */
export function doLink(texto: string): Montagem {
  return texto.replace(/^#/, '').split('.').reduce<Montagem>((m, id) => {
    const peca = CATALOGO.find((p) => p.id === id);
    return peca ? comPeca(m, peca) : m;
  }, {});
}
