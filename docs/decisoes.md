# Decisões do projeto

## 1. Cada regra pode responder "ainda não sei"

Uma regra devolve `null` quando falta alguma das peças que ela compara. Assim, a tela não mostra erro sobre algo que a pessoa ainda nem escolheu.

**Alternativa descartada:** validar tudo só no final. É mais simples, mas a pessoa descobre o problema depois de escolher oito peças.

## 2. Erro e aviso são coisas diferentes

Erro é o que impede a montagem, como um soquete diferente. Aviso é o que funciona, mas mal, como um cooler fraco. Tratar os dois igual faria a pessoa ignorar os dois.

## 3. A sugestão só mexe em peças ligadas a todos os erros

Se há dois erros e uma peça participa de apenas um, trocá-la não resolve o outro. Filtrar antes reduz a busca e garante que toda sugestão deixa a montagem sem erros. Um teste confere isso.

A lista mostra a melhor troca de cada categoria antes de repetir. Na primeira versão, as três sugestões podiam ser da mesma peça.

## 4. O desenho usa milímetros

No SVG, uma unidade é 1 mm. As medidas do catálogo entram direto no desenho, sem conversão. O cooler, a memória e a fonte são ilustrativos.

## 5. O link aceita só o que existe no catálogo

O texto que vem do endereço é comparado com os códigos do catálogo. O que não existe é ignorado e nunca chega à tela.
