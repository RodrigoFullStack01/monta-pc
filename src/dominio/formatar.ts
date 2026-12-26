import type { Peca } from './tipos';

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const reais = (centavos: number): string => moeda.format(centavos / 100);

export function ficha(p: Peca): string {
  switch (p.categoria) {
    case 'processador': return `${p.soquete}, ${p.consumo} W, ${p.videoIntegrado ? 'com' : 'sem'} vídeo integrado`;
    case 'placaMae': return `${p.soquete}, ${p.formato}, ${p.memoria}, ${p.encaixesMemoria} encaixes`;
    case 'memoria': return `${p.tipo}, ${p.capacidade} GB, ${p.modulos} pentes`;
    case 'placaVideo': return `${p.comprimento} mm, ${p.consumo} W`;
    case 'armazenamento': return `${p.conexao}, ${p.capacidade / 1000} TB`;
    case 'cooler': return `${p.altura} mm de altura, até ${p.dissipacao} W`;
    case 'gabinete': return `até ${p.formatos[0]}, vídeo de até ${p.videoMaximo} mm`;
    case 'fonte': return `${p.potencia} W, ${p.conectoresVideo} ${p.conectoresVideo === 1 ? 'cabo' : 'cabos'} de vídeo`;
  }
}
