import type { Categoria, Diagnostico, Montagem, Peca } from './tipos';

/** Placa-mãe, memória, ventoinhas e disco, somados em uma estimativa fixa. */
const CONSUMO_BASE = 60;
/** Folga para picos de consumo e envelhecimento da fonte. */
const FOLGA_FONTE = 1.4;

export function consumoEstimado(m: Montagem): number {
  return CONSUMO_BASE + (m.processador?.consumo ?? 0) + (m.placaVideo?.consumo ?? 0);
}

export function fonteRecomendada(m: Montagem): number {
  return Math.ceil((consumoEstimado(m) * FOLGA_FONTE) / 50) * 50;
}

/** Devolve null quando ainda faltam peças para avaliar. */
type Regra = (m: Montagem) => Diagnostico | null;

const soqueteProcessador: Regra = ({ processador: p, placaMae: mb }) => {
  if (!p || !mb) return null;
  const serve = p.soquete === mb.soquete;
  return {
    regra: 'soquete',
    nivel: serve ? 'ok' : 'erro',
    titulo: serve ? 'O processador encaixa na placa-mãe' : 'O processador não encaixa na placa-mãe',
    explicacao: serve
      ? `Os dois usam o soquete ${p.soquete}.`
      : `O processador usa ${p.soquete} e a placa-mãe usa ${mb.soquete}. O encaixe é físico e não existe adaptador.`,
    envolvidas: ['processador', 'placaMae'],
  };
};

const tipoMemoria: Regra = ({ memoria: ram, placaMae: mb }) => {
  if (!ram || !mb) return null;
  const envolvidas: Categoria[] = ['memoria', 'placaMae'];
  if (ram.tipo !== mb.memoria) {
    return {
      regra: 'memoria', nivel: 'erro', envolvidas,
      titulo: 'A memória é de outra geração',
      explicacao: `A placa-mãe aceita ${mb.memoria} e a memória é ${ram.tipo}. O corte do pente fica em outra posição e ele não entra.`,
    };
  }
  if (ram.modulos > mb.encaixesMemoria) {
    return {
      regra: 'memoria', nivel: 'erro', envolvidas,
      titulo: 'Faltam encaixes para a memória',
      explicacao: `O kit tem ${ram.modulos} pentes e a placa-mãe só tem ${mb.encaixesMemoria} encaixes.`,
    };
  }
  if (ram.capacidade > mb.memoriaMaxima) {
    return {
      regra: 'memoria', nivel: 'erro', envolvidas,
      titulo: 'A placa-mãe não aceita tanta memória',
      explicacao: `O limite dela é ${mb.memoriaMaxima} GB e o kit tem ${ram.capacidade} GB.`,
    };
  }
  return {
    regra: 'memoria', nivel: 'ok', envolvidas,
    titulo: 'A memória é compatível',
    explicacao: `${ram.tipo}, usando ${ram.modulos} de ${mb.encaixesMemoria} encaixes.`,
  };
};

const formatoPlaca: Regra = ({ placaMae: mb, gabinete: g }) => {
  if (!mb || !g) return null;
  const serve = g.formatos.includes(mb.formato);
  return {
    regra: 'formato', nivel: serve ? 'ok' : 'erro',
    titulo: serve ? 'A placa-mãe cabe no gabinete' : 'A placa-mãe não cabe no gabinete',
    explicacao: serve
      ? `O gabinete tem furação para ${mb.formato}.`
      : `A placa-mãe é ${mb.formato} e o gabinete aceita ${g.formatos.join(' e ')}.`,
    envolvidas: ['placaMae', 'gabinete'],
  };
};

const comprimentoVideo: Regra = ({ placaVideo: v, gabinete: g }) => {
  if (!v || !g) return null;
  const sobra = g.videoMaximo - v.comprimento;
  const envolvidas: Categoria[] = ['placaVideo', 'gabinete'];
  if (sobra < 0) {
    return {
      regra: 'video', nivel: 'erro', envolvidas,
      titulo: 'A placa de vídeo é comprida demais',
      explicacao: `Ela tem ${v.comprimento} mm e o gabinete aceita até ${g.videoMaximo} mm. Faltam ${-sobra} mm.`,
    };
  }
  if (sobra < 10) {
    return {
      regra: 'video', nivel: 'aviso', envolvidas,
      titulo: 'A placa de vídeo cabe muito justa',
      explicacao: `Sobram só ${sobra} mm. Dá para montar, mas encaixar os cabos vai ser difícil.`,
    };
  }
  return {
    regra: 'video', nivel: 'ok', envolvidas,
    titulo: 'A placa de vídeo cabe no gabinete',
    explicacao: `Sobram ${sobra} mm.`,
  };
};

const cooler: Regra = ({ cooler: c, processador: p }) => {
  if (!c || !p) return null;
  const envolvidas: Categoria[] = ['cooler', 'processador'];
  if (!c.soquetes.includes(p.soquete)) {
    return {
      regra: 'cooler', nivel: 'erro', envolvidas,
      titulo: 'O cooler não prende neste soquete',
      explicacao: `O processador usa ${p.soquete} e o suporte do cooler serve para ${c.soquetes.join(', ')}.`,
    };
  }
  if (c.dissipacao < p.consumo) {
    return {
      regra: 'cooler', nivel: 'aviso', envolvidas,
      titulo: 'O cooler é fraco para este processador',
      explicacao: `O processador chega a ${p.consumo} W e o cooler dá conta de ${c.dissipacao} W. O computador liga, mas esquenta e perde desempenho.`,
    };
  }
  return {
    regra: 'cooler', nivel: 'ok', envolvidas,
    titulo: 'O cooler dá conta do processador',
    explicacao: `Suporta ${c.dissipacao} W para um processador de ${p.consumo} W.`,
  };
};

const alturaCooler: Regra = ({ cooler: c, gabinete: g }) => {
  if (!c || !g) return null;
  const sobra = g.coolerMaximo - c.altura;
  return {
    regra: 'altura', nivel: sobra < 0 ? 'erro' : 'ok',
    titulo: sobra < 0 ? 'A tampa do gabinete não fecha' : 'A tampa fecha com este cooler',
    explicacao: sobra < 0
      ? `O cooler tem ${c.altura} mm de altura e o gabinete aceita até ${g.coolerMaximo} mm.`
      : `Sobram ${sobra} mm até a tampa.`,
    envolvidas: ['cooler', 'gabinete'],
  };
};

const armazenamento: Regra = ({ armazenamento: d, placaMae: mb }) => {
  if (!d || !mb) return null;
  const falta = d.conexao === 'M.2' && mb.encaixesM2 < 1;
  return {
    regra: 'armazenamento', nivel: falta ? 'erro' : 'ok',
    titulo: falta ? 'A placa-mãe não tem encaixe M.2' : 'O armazenamento conecta na placa-mãe',
    explicacao: falta ? 'Escolha um disco SATA ou outra placa-mãe.' : `Usa a conexão ${d.conexao}.`,
    envolvidas: ['armazenamento', 'placaMae'],
  };
};

const potencia: Regra = (m) => {
  const { fonte: f, processador: p } = m;
  if (!f || !p) return null;
  const consumo = consumoEstimado(m);
  const ideal = fonteRecomendada(m);
  const envolvidas: Categoria[] = m.placaVideo ? ['fonte', 'processador', 'placaVideo'] : ['fonte', 'processador'];
  if (f.potencia < consumo) {
    return {
      regra: 'potencia', nivel: 'erro', envolvidas,
      titulo: 'A fonte não aguenta o conjunto',
      explicacao: `O consumo estimado é ${consumo} W e a fonte entrega ${f.potencia} W. O computador desligaria sob carga.`,
    };
  }
  if (f.potencia < ideal) {
    return {
      regra: 'potencia', nivel: 'aviso', envolvidas,
      titulo: 'A fonte trabalha sem folga',
      explicacao: `O consumo estimado é ${consumo} W. Com margem para picos, o ideal é ${ideal} W ou mais.`,
    };
  }
  return {
    regra: 'potencia', nivel: 'ok', envolvidas,
    titulo: 'A fonte tem folga',
    explicacao: `Consumo estimado de ${consumo} W para uma fonte de ${f.potencia} W.`,
  };
};

const conectoresVideo: Regra = ({ fonte: f, placaVideo: v }) => {
  if (!f || !v) return null;
  const serve = f.conectoresVideo >= v.conectores;
  return {
    regra: 'conectores', nivel: serve ? 'ok' : 'erro',
    titulo: serve ? 'A fonte tem os cabos da placa de vídeo' : 'Faltam cabos para a placa de vídeo',
    explicacao: `A placa pede ${v.conectores} e a fonte tem ${f.conectoresVideo}.`,
    envolvidas: ['fonte', 'placaVideo'],
  };
};

const saidaVideo: Regra = ({ processador: p, placaVideo: v }) => {
  if (!p || p.videoIntegrado || v) return null;
  return {
    regra: 'imagem', nivel: 'erro',
    titulo: 'O computador ficaria sem imagem',
    explicacao: 'Este processador não tem vídeo integrado. Adicione uma placa de vídeo ou troque o processador.',
    envolvidas: ['processador', 'placaVideo'],
  };
};

const REGRAS: Regra[] = [
  soqueteProcessador, tipoMemoria, formatoPlaca, comprimentoVideo, cooler,
  alturaCooler, armazenamento, potencia, conectoresVideo, saidaVideo,
];

const PESO = { erro: 0, aviso: 1, ok: 2 } as const;

export function diagnosticar(m: Montagem): Diagnostico[] {
  return REGRAS.map((regra) => regra(m))
    .filter((d): d is Diagnostico => d !== null)
    .sort((a, b) => PESO[a.nivel] - PESO[b.nivel]);
}

export const comPeca = (m: Montagem, peca: Peca): Montagem => ({ ...m, [peca.categoria]: peca });

/** Problemas que a peça teria com o que já foi escolhido. */
export function conflitosDaPeca(m: Montagem, peca: Peca): Diagnostico[] {
  return diagnosticar(comPeca(m, peca)).filter(
    (d) => d.nivel !== 'ok' && d.envolvidas.includes(peca.categoria),
  );
}

export const precoTotal = (m: Montagem): number =>
  Object.values(m).reduce((soma, peca) => soma + (peca?.preco ?? 0), 0);
