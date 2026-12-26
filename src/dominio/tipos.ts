export type Formato = 'ATX' | 'Micro-ATX' | 'Mini-ITX';
export type TipoMemoria = 'DDR4' | 'DDR5';

interface Base {
  id: string;
  nome: string;
  /** Sempre em centavos, para não somar números quebrados. */
  preco: number;
}

export interface Processador extends Base {
  categoria: 'processador';
  soquete: string;
  consumo: number;
  videoIntegrado: boolean;
}
export interface PlacaMae extends Base {
  categoria: 'placaMae';
  soquete: string;
  formato: Formato;
  memoria: TipoMemoria;
  encaixesMemoria: number;
  memoriaMaxima: number;
  encaixesM2: number;
}
export interface Memoria extends Base {
  categoria: 'memoria';
  tipo: TipoMemoria;
  modulos: number;
  capacidade: number;
}
export interface PlacaVideo extends Base {
  categoria: 'placaVideo';
  comprimento: number;
  consumo: number;
  conectores: number;
}
export interface Armazenamento extends Base {
  categoria: 'armazenamento';
  conexao: 'M.2' | 'SATA';
  capacidade: number;
}
export interface Cooler extends Base {
  categoria: 'cooler';
  soquetes: string[];
  altura: number;
  dissipacao: number;
}
export interface Gabinete extends Base {
  categoria: 'gabinete';
  formatos: Formato[];
  altura: number;
  profundidade: number;
  videoMaximo: number;
  coolerMaximo: number;
}
export interface Fonte extends Base {
  categoria: 'fonte';
  potencia: number;
  conectoresVideo: number;
}

export type Peca =
  | Processador | PlacaMae | Memoria | PlacaVideo
  | Armazenamento | Cooler | Gabinete | Fonte;
export type Categoria = Peca['categoria'];
export type Montagem = { [C in Categoria]?: Extract<Peca, { categoria: C }> };

export type Nivel = 'erro' | 'aviso' | 'ok';
export interface Diagnostico {
  regra: string;
  nivel: Nivel;
  titulo: string;
  explicacao: string;
  envolvidas: Categoria[];
}

export const CATEGORIAS: { id: Categoria; nome: string; opcional?: boolean }[] = [
  { id: 'processador', nome: 'Processador' },
  { id: 'placaMae', nome: 'Placa-mãe' },
  { id: 'memoria', nome: 'Memória' },
  { id: 'placaVideo', nome: 'Placa de vídeo', opcional: true },
  { id: 'armazenamento', nome: 'Armazenamento' },
  { id: 'cooler', nome: 'Cooler' },
  { id: 'gabinete', nome: 'Gabinete' },
  { id: 'fonte', nome: 'Fonte' },
];
