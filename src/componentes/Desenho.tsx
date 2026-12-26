import type { Formato, Montagem } from '../dominio/tipos';

const PLACA: Record<Formato, { altura: number; largura: number }> = {
  ATX: { altura: 305, largura: 244 },
  'Micro-ATX': { altura: 244, largura: 244 },
  'Mini-ITX': { altura: 170, largura: 170 },
};
const X = 18;
const Y = 28;
const Y_VIDEO = Y + 138;

/** Vista lateral do gabinete. Uma unidade do SVG equivale a 1 mm. */
export function Desenho({ montagem: m }: { montagem: Montagem }) {
  const g = m.gabinete;
  const altura = g?.altura ?? 465;
  const fundo = g?.profundidade ?? 440;
  const placa = m.placaMae && PLACA[m.placaMae.formato];
  const placaNaoCabe = !!(g && m.placaMae && !g.formatos.includes(m.placaMae.formato));
  const videoNaoCabe = !!(g && m.placaVideo && m.placaVideo.comprimento > g.videoMaximo);
  const pequeno = altura < 330;
  const fonte = pequeno ? { largura: 125, altura: 58 } : { largura: 150, altura: 82 };
  const vazio = Object.keys(m).length === 0;

  const partes = [
    g && `gabinete ${g.nome}`,
    m.placaMae && `placa-mãe ${m.placaMae.formato}${placaNaoCabe ? ', que não cabe' : ''}`,
    m.placaVideo && `placa de vídeo de ${m.placaVideo.comprimento} mm${videoNaoCabe ? ', que não cabe' : ''}`,
  ].filter(Boolean);

  return (
    <figure className="desenho">
      <svg viewBox={`${(fundo - 500) / 2} -14 500 ${altura + 28}`} role="img" aria-label={vazio ? 'Gabinete vazio' : `Vista lateral em escala: ${partes.join('; ') || 'peças sem medida externa'}`}>
        <rect x="0" y="0" width={fundo} height={altura} rx="5" className={g ? 'caixa' : 'caixa vazia'} />

        {g && (
          <g className="frente">
            <rect x={X + g.videoMaximo} y="3" width={fundo - X - g.videoMaximo - 3} height={altura - 6} />
            <text transform={`translate(${(X + g.videoMaximo + fundo) / 2 + 5} ${altura - 14}) rotate(-90)`}>frente</text>
          </g>
        )}
        {placa && (
          <g className={placaNaoCabe ? 'peca conflito' : 'peca placa'}>
            <rect x={X} y={Y} width={placa.largura} height={placa.altura} rx="2" />
            {!(m.placaVideo && placa.altura < 200) && <text x={X + 8} y={Y + placa.altura - 9}>{m.placaMae!.formato}</text>}
          </g>
        )}
        {m.processador && <rect x={X + 62} y={Y + 48} width="42" height="42" className="chip" />}
        {m.cooler && (
          <g className="cooler">
            <rect x={X + 27} y={Y + 13} width="112" height="112" rx="3" />
            <circle cx={X + 83} cy={Y + 69} r="47" />
            <circle cx={X + 83} cy={Y + 69} r="13" />
          </g>
        )}
        {m.memoria && Array.from({ length: m.memoria.modulos }, (_, i) => (
          <rect key={i} x={X + 146 + i * 9} y={Y + 8} width="5.5" height="122" className="pente" />
        ))}
        {m.placaVideo && (
          <g className={videoNaoCabe ? 'peca conflito' : 'peca video'}>
            <rect x={X} y={Y_VIDEO} width={m.placaVideo.comprimento} height="48" rx="3" />
            <text x={X + 10} y={Y_VIDEO + 30}>{m.placaVideo.comprimento} mm</text>
          </g>
        )}
        {m.armazenamento?.conexao === 'M.2' && <rect x={X + 60} y={Y_VIDEO - 14} width="80" height="10" className="disco" />}
        {m.armazenamento?.conexao === 'SATA' && <rect x={X + fonte.largura + 12} y={altura - (pequeno ? 70 : 80)} width="98" height={pequeno ? 58 : 68} rx="2" className="disco" />}
        {m.fonte && (
          <g className="peca fonte">
            <rect x={X} y={altura - 12 - fonte.altura} width={fonte.largura} height={fonte.altura} rx="2" />
            <text x={X + 10} y={altura - 7 - fonte.altura / 2}>{m.fonte.potencia} W</text>
          </g>
        )}
        {g && m.placaVideo && (
          <g className="limite">
            <line x1={X + g.videoMaximo} x2={X + g.videoMaximo} y1={Y_VIDEO - 14} y2={Y_VIDEO + 62} />
            <text x={X + g.videoMaximo - 4} y={Y_VIDEO + 80} textAnchor="end">limite {g.videoMaximo} mm</text>
          </g>
        )}
      </svg>
      <figcaption>{vazio ? 'Escolha as peças e elas aparecem aqui.' : 'Vista lateral. Gabinete, placa-mãe e placa de vídeo estão em escala.'}</figcaption>
    </figure>
  );
}
