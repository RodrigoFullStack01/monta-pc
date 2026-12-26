import { daCategoria } from '../dominio/catalogo';
import { ficha, reais } from '../dominio/formatar';
import { conflitosDaPeca } from '../dominio/regras';
import type { Categoria, Montagem, Peca } from '../dominio/tipos';

interface Props {
  id: Categoria;
  nome: string;
  opcional?: boolean;
  aberta: boolean;
  montagem: Montagem;
  aoAbrir: () => void;
  aoEscolher: (p: Peca) => void;
  aoRemover: () => void;
}

export function Etapa({ id, nome, opcional, aberta, montagem, aoAbrir, aoEscolher, aoRemover }: Props) {
  const atual = montagem[id];
  const nivel = atual ? (conflitosDaPeca(montagem, atual)[0]?.nivel ?? 'ok') : 'vazia';

  return (
    <li className={`etapa ${nivel}`}>
      <h3>
        <button type="button" aria-expanded={aberta} aria-controls={`opcoes-${id}`} onClick={aoAbrir}>
          <span className="etapa-nome">{nome}{opcional && <small> opcional</small>}</span>
          <span className="etapa-escolha">{atual?.nome ?? 'Escolher'}</span>
          <span className="etapa-preco">{atual && reais(atual.preco)}</span>
        </button>
      </h3>
      {aberta && (
        <div id={`opcoes-${id}`} className="opcoes">
          <ul>
            {daCategoria(id).map((peca) => {
              const conflito = conflitosDaPeca(montagem, peca)[0];
              return (
                <li key={peca.id}>
                  <button type="button" aria-pressed={atual?.id === peca.id} className="opcao" onClick={() => aoEscolher(peca)}>
                    <span className="opcao-topo"><strong>{peca.nome}</strong><span>{reais(peca.preco)}</span></span>
                    <span className="opcao-ficha">{ficha(peca)}</span>
                    {conflito && <span className={`opcao-conflito ${conflito.nivel}`}>{conflito.titulo}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
          {atual && <button type="button" className="discreto" onClick={aoRemover}>Remover {nome.toLowerCase()}</button>}
        </div>
      )}
    </li>
  );
}
