# Monta PC

Escolha as peças e veja se o computador fecha antes de comprar.

**[Abrir a demonstração](https://rodrigofullstack01.github.io/monta-pc/)**

![Placa de vídeo de 336 mm em um gabinete que aceita 270 mm, com as trocas que resolvem](docs/conflito.png)

## O problema

Peça de computador erra por detalhe: o soquete é outro, a memória é de outra geração, a placa de vídeo passa 6 cm do limite do gabinete. Uma lista de especificações mostra os números, mas não diz o que eles significam juntos.

O Monta PC confere a combinação, explica cada problema em português e mostra qual troca resolve.

## O que ele faz

- **Avisa antes da escolha.** Cada opção já mostra o conflito que teria com o que você escolheu.
- **Desenha em escala.** Gabinete, placa-mãe e placa de vídeo usam as medidas do catálogo em milímetros, então dá para ver o que não cabe.
- **Sugere a troca.** Procura uma única peça que, trocada, elimina todos os erros.
- **Compartilha por link.** A montagem inteira vai no endereço, sem cadastro e sem servidor.

## Como rodar

```bash
git clone https://github.com/RodrigoFullStack01/monta-pc.git
cd monta-pc
npm install
npm run dev
```

Para rodar os testes: `npm test`.

## Como está organizado

```
src/
  dominio/       regras, catálogo, sugestões e link (sem React)
  componentes/   etapas, desenho em SVG e conferência
  App.tsx        estado da montagem
```

São 10 regras de compatibilidade. Cada uma é uma função que recebe a montagem e devolve um diagnóstico, ou `null` quando ainda faltam peças. Para criar uma regra nova, basta escrever a função e colocá-la na lista em [`regras.ts`](src/dominio/regras.ts).

## Decisões

- **Regras separadas da tela.** Os testes conferem a lógica sem abrir navegador.
- **Preço em centavos.** Somar valores quebrados em JavaScript gera erro de arredondamento.
- **Link no lugar de banco de dados.** Para este tamanho de projeto, um servidor só traria custo. A troca é que o link depende dos códigos do catálogo.
- **Uma troca por vez.** Procurar combinações de várias peças cresce rápido e dá sugestões difíceis de entender.

Mais detalhes em [docs/decisoes.md](docs/decisoes.md).

## Limites

- Os modelos e preços são fictícios. Soquetes, formatos e tipos de memória seguem padrões reais.
- O consumo é uma estimativa: processador, placa de vídeo e 60 W para o resto, com 40% de folga na fonte.
- Ainda não confere versão de BIOS, radiador de water cooler nem o espaço entre a memória e o cooler.

## Próximos passos

- [ ] Importar um catálogo próprio
- [ ] Comparar duas montagens lado a lado
- [ ] Regras para water cooler

## Tecnologias

React, TypeScript, Vite e Vitest.

Feito por [Rodrigo Duarte](https://www.linkedin.com/in/rodrigo-lmd). Licença [MIT](LICENSE).
