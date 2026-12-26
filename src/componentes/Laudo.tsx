import { reais } from '../dominio/formatar';
import { diagnosticar } from '../dominio/regras';
import { sugerirTrocas } from '../dominio/sugestoes';
import { CATEGORIAS, type Montagem, type Peca } from '../dominio/tipos';

const ROTULO = { erro: 'Não dá', aviso: 'Atenção', ok: 'Certo' } as const;

export function Laudo({ montagem, aoTrocar }: { montagem: Montagem; aoTrocar: (p: Peca) => void }) {
  const itens = diagnosticar(montagem);
  const erros = itens.filter((d) => d.nivel === 'erro').length;
  const avisos = itens.filter((d) => d.nivel === 'aviso').length;
  const faltam = CATEGORIAS.filter((c) => !c.opcional && !montagem[c.id]);
  const trocas = sugerirTrocas(montagem);

  let resumo = 'Comece pelo processador ou pela peça que você já tem.';
  if (erros) resumo = erros === 1 ? '1 problema impede a montagem' : `${erros} problemas impedem a montagem`;
  else if (faltam.length < 7 && faltam.length > 0) resumo = `Tudo certo até aqui. Falta escolher: ${faltam.map((c) => c.nome.toLowerCase()).join(', ')}.`;
  else if (faltam.length === 0) resumo = avisos ? 'Dá para montar, com ressalvas' : 'Pode montar: tudo combina';

  return (
    <section className="laudo" aria-labelledby="titulo-laudo">
      <h2 id="titulo-laudo">Conferência</h2>
      <p className={`resumo ${erros ? 'erro' : avisos ? 'aviso' : 'ok'}`} role="status">{resumo}</p>

      {erros > 0 && (
        <div className="trocas">
          <h3>{trocas.length ? 'Uma troca resolve' : 'Nenhuma troca sozinha resolve'}</h3>
          {trocas.length === 0 && <p>Resolva os problemas abaixo um de cada vez.</p>}
          {trocas.map((t) => (
            <button type="button" key={t.entra.id} onClick={() => aoTrocar(t.entra)}>
              <span>{t.sai ? <>Trocar {t.sai.nome} por <strong>{t.entra.nome}</strong></> : <>Adicionar <strong>{t.entra.nome}</strong></>}</span>
              <span className="numero">{t.diferenca > 0 ? '+' : ''}{reais(t.diferenca)}</span>
            </button>
          ))}
        </div>
      )}

      <ul className="itens">
        {itens.map((d) => (
          <li key={d.regra} className={d.nivel}>
            <span className="selo">{ROTULO[d.nivel]}</span>
            <div><strong>{d.titulo}</strong><p>{d.explicacao}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
