import type { Categoria, Peca } from './tipos';

/**
 * Catálogo de demonstração. Os modelos e preços são fictícios; soquetes,
 * formatos e tipos de memória seguem padrões que existem no mercado.
 */
export const CATALOGO: Peca[] = [
  { categoria: 'processador', id: 'cpu-lume5', nome: 'Lume 5 600G', preco: 89900, soquete: 'AM4', consumo: 65, videoIntegrado: true },
  { categoria: 'processador', id: 'cpu-lume7', nome: 'Lume 7 760', preco: 159900, soquete: 'AM5', consumo: 105, videoIntegrado: true },
  { categoria: 'processador', id: 'cpu-lume9', nome: 'Lume 9 950', preco: 329900, soquete: 'AM5', consumo: 170, videoIntegrado: true },
  { categoria: 'processador', id: 'cpu-norte5', nome: 'Norte 5 245F', preco: 124900, soquete: 'LGA1851', consumo: 125, videoIntegrado: false },
  { categoria: 'processador', id: 'cpu-norte7', nome: 'Norte 7 265', preco: 239900, soquete: 'LGA1851', consumo: 150, videoIntegrado: true },

  { categoria: 'placaMae', id: 'mb-serra-a520', nome: 'Serra A4 Micro', preco: 49900, soquete: 'AM4', formato: 'Micro-ATX', memoria: 'DDR4', encaixesMemoria: 2, memoriaMaxima: 64, encaixesM2: 1 },
  { categoria: 'placaMae', id: 'mb-serra-b650', nome: 'Serra A5 ATX', preco: 119900, soquete: 'AM5', formato: 'ATX', memoria: 'DDR5', encaixesMemoria: 4, memoriaMaxima: 192, encaixesM2: 3 },
  { categoria: 'placaMae', id: 'mb-serra-itx', nome: 'Serra A5 Mini', preco: 139900, soquete: 'AM5', formato: 'Mini-ITX', memoria: 'DDR5', encaixesMemoria: 2, memoriaMaxima: 96, encaixesM2: 2 },
  { categoria: 'placaMae', id: 'mb-vale-b860', nome: 'Vale L18 Micro', preco: 109900, soquete: 'LGA1851', formato: 'Micro-ATX', memoria: 'DDR5', encaixesMemoria: 4, memoriaMaxima: 192, encaixesM2: 2 },
  { categoria: 'placaMae', id: 'mb-vale-z890', nome: 'Vale L18 Max', preco: 219900, soquete: 'LGA1851', formato: 'ATX', memoria: 'DDR5', encaixesMemoria: 4, memoriaMaxima: 192, encaixesM2: 4 },

  { categoria: 'memoria', id: 'ram-d4-16', nome: 'Traço DDR4 16 GB (2x8)', preco: 24900, tipo: 'DDR4', modulos: 2, capacidade: 16 },
  { categoria: 'memoria', id: 'ram-d4-32', nome: 'Traço DDR4 32 GB (2x16)', preco: 42900, tipo: 'DDR4', modulos: 2, capacidade: 32 },
  { categoria: 'memoria', id: 'ram-d5-32', nome: 'Traço DDR5 32 GB (2x16)', preco: 64900, tipo: 'DDR5', modulos: 2, capacidade: 32 },
  { categoria: 'memoria', id: 'ram-d5-64', nome: 'Traço DDR5 64 GB (4x16)', preco: 129900, tipo: 'DDR5', modulos: 4, capacidade: 64 },

  { categoria: 'placaVideo', id: 'gpu-farol4', nome: 'Farol 4 8 GB', preco: 179900, comprimento: 200, consumo: 130, conectores: 1 },
  { categoria: 'placaVideo', id: 'gpu-farol6', nome: 'Farol 6 12 GB', preco: 329900, comprimento: 267, consumo: 220, conectores: 2 },
  { categoria: 'placaVideo', id: 'gpu-farol8', nome: 'Farol 8 16 GB', preco: 649900, comprimento: 336, consumo: 320, conectores: 3 },

  { categoria: 'armazenamento', id: 'ssd-m2-1', nome: 'Rio M.2 1 TB', preco: 39900, conexao: 'M.2', capacidade: 1000 },
  { categoria: 'armazenamento', id: 'ssd-m2-2', nome: 'Rio M.2 2 TB', preco: 74900, conexao: 'M.2', capacidade: 2000 },
  { categoria: 'armazenamento', id: 'ssd-sata-1', nome: 'Rio SATA 1 TB', preco: 34900, conexao: 'SATA', capacidade: 1000 },

  { categoria: 'cooler', id: 'cool-brisa', nome: 'Brisa Baixo', preco: 14900, soquetes: ['AM4', 'AM5', 'LGA1851'], altura: 47, dissipacao: 95 },
  { categoria: 'cooler', id: 'cool-torre', nome: 'Brisa Torre', preco: 22900, soquetes: ['AM4', 'AM5', 'LGA1851'], altura: 155, dissipacao: 180 },
  { categoria: 'cooler', id: 'cool-dupla', nome: 'Brisa Torre Dupla', preco: 47900, soquetes: ['AM5', 'LGA1851'], altura: 168, dissipacao: 250 },

  { categoria: 'gabinete', id: 'gab-caixote', nome: 'Caixote Mini', preco: 59900, formatos: ['Mini-ITX'], altura: 290, profundidade: 370, videoMaximo: 270, coolerMaximo: 70 },
  { categoria: 'gabinete', id: 'gab-bau', nome: 'Baú Micro', preco: 32900, formatos: ['Micro-ATX', 'Mini-ITX'], altura: 390, profundidade: 380, videoMaximo: 320, coolerMaximo: 160 },
  { categoria: 'gabinete', id: 'gab-armario', nome: 'Armário ATX', preco: 54900, formatos: ['ATX', 'Micro-ATX', 'Mini-ITX'], altura: 465, profundidade: 440, videoMaximo: 380, coolerMaximo: 175 },

  { categoria: 'fonte', id: 'psu-450', nome: 'Pulso 450 W', preco: 27900, potencia: 450, conectoresVideo: 1 },
  { categoria: 'fonte', id: 'psu-650', nome: 'Pulso 650 W', preco: 44900, potencia: 650, conectoresVideo: 2 },
  { categoria: 'fonte', id: 'psu-850', nome: 'Pulso 850 W', preco: 72900, potencia: 850, conectoresVideo: 4 },
];

export const daCategoria = (c: Categoria): Peca[] => CATALOGO.filter((p) => p.categoria === c);
