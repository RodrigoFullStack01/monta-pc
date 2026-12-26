import { useEffect, useState } from 'react';
import { Desenho } from './componentes/Desenho';
import { Etapa } from './componentes/Etapa';
import { Laudo } from './componentes/Laudo';
import { reais } from './dominio/formatar';
import { doLink, paraLink } from './dominio/link';
import { comPeca, consumoEstimado, precoTotal } from './dominio/regras';
import { CATEGORIAS, type Categoria, type Montagem, type Peca } from './dominio/tipos';

const EXEMPLO = 'cpu-lume7.mb-serra-itx.ram-d5-32.gpu-farol8.ssd-m2-1.cool-brisa.gab-caixote.psu-850';

export function App() {
  const [montagem, setMontagem] = useState<Montagem>(() => doLink(window.location.hash));
  const [aberta, setAberta] = useState<Categoria | null>('processador');
  const [aviso, setAviso] = useState('');

  useEffect(() => {
    const codigo = paraLink(montagem);
    window.history.replaceState(null, '', codigo ? `#${codigo}` : window.location.pathname + window.location.search);
  }, [montagem]);

  useEffect(() => {
    const abrirLink = () => setMontagem(doLink(window.location.hash));
    window.addEventListener('hashchange', abrirLink);
    return () => window.removeEventListener('hashchange', abrirLink);
  }, []);

  const mudar = (nova: Montagem) => { setMontagem(nova); setAviso(''); };

  const escolher = (peca: Peca) => {
    const nova = comPeca(montagem, peca);
    mudar(nova);
    // Abre a próxima etapa vazia para a pessoa seguir sem procurar.
    if (!montagem[peca.categoria]) setAberta(CATEGORIAS.find((c) => !nova[c.id])?.id ?? null);
  };

  const remover = (id: Categoria) => {
    const { [id]: _removida, ...resto } = montagem;
    mudar(resto);
  };

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setAviso('Link copiado');
    } catch {
      setAviso('Não consegui copiar. Copie o endereço do navegador.');
    }
  };

  const quantidade = Object.keys(montagem).length;

  return (
    <>
      <header>
        <div>
          <h1>Monta PC</h1>
          <p>Escolha as peças e veja se o computador fecha antes de comprar.</p>
        </div>
        <button type="button" className="discreto" onClick={() => { mudar(doLink(EXEMPLO)); setAberta(null); }}>Ver um exemplo com problema</button>
      </header>
      <main>
        <section aria-labelledby="titulo-pecas" className="pecas">
          <h2 id="titulo-pecas">Peças</h2>
          <ol>
            {CATEGORIAS.map((c) => (
              <Etapa
                key={c.id} {...c} montagem={montagem} aberta={aberta === c.id}
                aoAbrir={() => setAberta(aberta === c.id ? null : c.id)}
                aoEscolher={escolher} aoRemover={() => remover(c.id)}
              />
            ))}
          </ol>
          <p className="nota">Modelos e preços fictícios, para demonstração.</p>
        </section>
        <div className="bancada">
          <Desenho montagem={montagem} />
          <dl className="totais">
            <div><dt>Total</dt><dd>{reais(precoTotal(montagem))}</dd></div>
            <div><dt>Consumo estimado</dt><dd>{montagem.processador ? `${consumoEstimado(montagem)} W` : '-'}</dd></div>
          </dl>
          <div className="acoes">
            <button type="button" className="principal" disabled={!quantidade} onClick={copiar}>Copiar link da montagem</button>
            <button type="button" className="discreto" disabled={!quantidade} onClick={() => { mudar({}); setAberta('processador'); }}>Limpar</button>
            <span role="status">{aviso}</span>
          </div>
          <Laudo montagem={montagem} aoTrocar={(p) => mudar(comPeca(montagem, p))} />
        </div>
      </main>
    </>
  );
}
