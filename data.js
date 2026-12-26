// Professor Particular — arquivo de dados do PWA (reconstruído em 2026-12-15).
// Catálogo equivalente ao do app original (58 disciplinas / 581 tópicos),
// reconstruído do zero porque o catálogo interno do artifact não era recuperável.
// Materiais: parseados fielmente de ~/workspace/professor-particular/materiais.md (25 itens verificados).
window.PP_DATA = 
// 2026-12-16: matérias atuais da Estácio (currentSubjects, turma 9001 EAD) + LabVida.
{
 "disciplines": [
  {
   "id": "matematica-discreta",
   "name": "Matemática Discreta",
   "period": 1,
   "topics": [
    {
     "id": "conjuntos-e-subconjuntos",
     "title": "Conjuntos e subconjuntos",
     "summary": "Coleguinha, aqui você entende conjuntos e subconjuntos sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de conjuntos e subconjuntos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de conjuntos e subconjuntos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como conjuntos e subconjuntos é usado em programação, sistemas ou nas próximas disciplinas de Matemática Discreta.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ],
     "lesson": {
      "analogy": "Pensa numa lista de compras: arroz, feijão, café e açúcar. A lista inteira é o conjunto; cada item é um elemento. Grupo de WhatsApp e playlist funcionam igual: a coleção é o conjunto, quem está dentro é elemento.",
      "explain": [
       "Conjunto é uma coleção bem definida de objetos, chamados elementos. Escrevemos entre chaves: A = {arroz, feijão, café, açúcar}. A ordem não importa e repetir elemento não muda nada: {1, 2, 2} é o mesmo que {1, 2}.",
       "Pertinência é a pergunta 'está dentro ou está fora?'. O símbolo ∈ lê-se 'pertence a': café ∈ A quer dizer 'café está na lista'. O símbolo ∉ lê-se 'não pertence a': leite ∉ A. Não existe meio-termo: ou está dentro, ou está fora — igual a um computador, que só entende sim ou não.",
       "Um conjunto pode ser descrito listando os elementos (forma enumerativa) ou por uma propriedade (forma descritiva): B = {x | x é número par menor que 10} lê-se 'B é o conjunto dos x tais que x é par e menor que 10'. A barra | significa 'tal que'.",
       "Conjuntos numéricos que você vai ver sempre: ℕ (naturais: 0, 1, 2, ...), ℤ (inteiros: ..., -2, -1, 0, 1, ...), ℚ (racionais: frações), ℝ (reais: todos da reta). O conjunto vazio, sem nenhum elemento, escreve-se ∅ ou {}."
      ],
      "example": "Na programação, um conjunto é o set do Python ou o Set do JavaScript: ele guarda itens únicos e responde rápido 'isso está dentro?'. Ex.: permissoes = {'ler', 'escrever'}; 'ler' in permissoes devolve True — isso é pertinência pura, o ∈ do código.",
      "exercise": "Seja A = {2, 4, 6, 8}. Diga verdadeiro ou falso: a) 4 ∈ A  b) 5 ∈ A  c) 8 ∉ A  d) A tem quantos elementos?",
      "answer": "a) Verdadeiro. b) Falso (5 não está na lista). c) Falso (8 está em A, logo 8 ∈ A). d) 4 elementos."
     }
    },
    {
     "id": "subconjuntos-e-conjunto-das-partes",
     "title": "Subconjuntos e conjunto das partes",
     "summary": "Sem medo: subconjuntos e conjunto das partes explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de subconjuntos e conjunto das partes traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de subconjuntos e conjunto das partes resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como subconjuntos e conjunto das partes é usado em programação, sistemas ou nas próximas disciplinas de Matemática Discreta.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ],
     "lesson": {
      "analogy": "Imagina a sua playlist de estudos com 3 músicas. Qualquer seleção que você monte só com músicas dela — inclusive nenhuma, ou todas — é uma 'sub-playlist'. Cada sub-playlist é um subconjunto.",
      "explain": [
       "Dizemos que A é subconjunto de B, escrito A ⊆ B (lê-se 'A está contido em B'), quando todo elemento de A também está em B. Se A ⊆ B mas A ≠ B, é subconjunto próprio: A ⊂ B.",
       "Dois subconjuntos sempre existem: o conjunto vazio ∅ (está contido em qualquer conjunto) e o próprio conjunto. Não confunda ∈ com ⊆: 2 ∈ {1,2,3} (elemento dentro), mas {2} ⊆ {1,2,3} (conjunto dentro de conjunto).",
       "O conjunto das partes de A, escrito 𝒫(A), é o conjunto de TODOS os subconjuntos de A. Se A tem n elementos, 𝒫(A) tem 2ⁿ elementos — cada elemento tem 2 escolhas: entra ou não entra no subconjunto."
      ],
      "example": "Em computação, subconjuntos aparecem em permissões: com 3 permissões (ler, escrever, executar), existem 2³ = 8 combinações possíveis — é exatamente o sistema de permissões de arquivos do Linux (rwx). Testar todos os subconjuntos de um conjunto é um problema clássico de força bruta, e o 2ⁿ explica por que ele explode rápido.",
      "exercise": "Seja A = {a, b, c}. a) Liste todos os subconjuntos de A. b) Quantos são? c) {a, c} ⊆ A? d) a ⊆ A?",
      "answer": "a) ∅, {a}, {b}, {c}, {a,b}, {a,c}, {b,c}, {a,b,c}. b) 8 = 2³. c) Sim. d) Não — a é elemento (a ∈ A); quem é subconjunto é {a}."
     }
    },
    {
     "id": "uniao-intersecao-e-diferenca",
     "title": "União, interseção e diferença",
     "summary": "Neste tópico, união, interseção e diferença vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de união, interseção e diferença traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de união, interseção e diferença resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como união, interseção e diferença é usado em programação, sistemas ou nas próximas disciplinas de Matemática Discreta.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ],
     "lesson": {
      "analogy": "Dois grupos de WhatsApp: o da família e o da resenha. Quem está em pelo menos um dos dois? Quem está nos dois ao mesmo tempo? Quem está na família mas não na resenha? Essas três perguntas são união, interseção e diferença.",
      "explain": [
       "União: A ∪ B (lê-se 'A união B') junta todo mundo que está em A OU em B (ou nos dois), sem repetir. Interseção: A ∩ B ('A interseção B') guarda só quem está em A E em B ao mesmo tempo.",
       "Diferença: A − B guarda quem está em A mas NÃO está em B. Complemento: fixado um conjunto universo U (todos os elementos em discussão), o complemento de A é U − A: tudo que está fora de A.",
       "Duas leis que valem ouro (De Morgan): o complemento da união é a interseção dos complementos, e o complemento da interseção é a união dos complementos. Em palavras: 'não (A ou B)' = 'não A e não B'."
      ],
      "example": "No código: em Python, A | B é união, A & B é interseção e A - B é diferença de sets. Em SQL, JOIN com condição dos dois lados lembra interseção; filtros WHERE com OR/AND são união/interseção disfarçadas. Recomendar 'amigos em comum' numa rede social é literalmente calcular uma interseção.",
      "exercise": "A = {1,2,3,4} e B = {3,4,5,6}. Calcule: a) A ∪ B  b) A ∩ B  c) A − B  d) B − A.",
      "answer": "a) {1,2,3,4,5,6}. b) {3,4}. c) {1,2}. d) {5,6}."
     }
    },
    {
     "id": "relacoes",
     "title": "Relações",
     "summary": "Aqui a gente destrincha relações passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de relações traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de relações resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como relações é usado em programação, sistemas ou nas próximas disciplinas de Matemática Discreta.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ],
     "lesson": {
      "analogy": "Pensa na lista de 'quem segue quem' no Instagram: cada par (quem segue, quem é seguido) é uma ligação entre duas pessoas. Uma relação é exatamente isso: uma coleção de pares ligados.",
      "explain": [
       "Uma relação de A em B é um subconjunto do produto cartesiano A × B — o conjunto de todos os pares ordenados (a, b) com a em A e b em B. 'Ordenado' quer dizer que (1,2) ≠ (2,1): a ordem importa, igual a coordenadas no mapa.",
       "Propriedades importantes de uma relação em um conjunto: reflexiva (todo elemento se relaciona consigo), simétrica (se a~b então b~a), transitiva (se a~b e b~c então a~c). Uma relação com as três é uma relação de equivalência — ela separa o conjunto em classes de 'iguais para o que importa'.",
       "Relação de ordem é o outro tipo clássico: reflexiva, antissimétrica e transitiva — como o ≤ nos números ou 'é pré-requisito de' nas disciplinas da faculdade."
      ],
      "example": "Banco de dados relacional tem esse nome por causa das relações: cada tabela é uma relação (conjunto de tuplas) e JOIN combina relações. Grafos também são relações: uma aresta de u para v é o par (u, v) na relação de adjacência.",
      "exercise": "A = {1,2,3} e R = {(1,1),(2,2),(3,3),(1,2),(2,1)}. R é reflexiva? Simétrica? Transitiva?",
      "answer": "Reflexiva: sim (1,1), (2,2), (3,3) estão lá. Simétrica: sim ((1,2) e (2,1) vêm juntos). Transitiva: sim — confira os encadeamentos: 1→2→1 exige 1→1, que existe; 2→1→2 exige 2→2, que existe. Logo, é relação de equivalência."
     }
    },
    {
     "id": "funcoes",
     "title": "Funções",
     "summary": "funções sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de funções traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de funções resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como funções é usado em programação, sistemas ou nas próximas disciplinas de Matemática Discreta.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ],
     "lesson": {
      "analogy": "Uma máquina de refrigerante: você aperta um botão (entrada) e sai exatamente uma lata (saída). Nunca saem duas latas pelo mesmo botão, e nenhum botão fica sem resposta. Função é essa máquina.",
      "explain": [
       "Uma função f de A em B, escrita f: A → B, é uma relação em que cada elemento de A (domínio) está ligado a exatamente um elemento de B (contradomínio). Esse elemento é a imagem: f(x) lê-se 'f de x'.",
       "Injetora: entradas diferentes geram saídas diferentes (ninguém divide a mesma saída). Sobrejetora: toda saída de B é atingida por alguém. Bijetora: injetora e sobrejetora ao mesmo tempo — um pareamento perfeito, um para um.",
       "Composição é ligar máquinas em série: (g∘f)(x) = g(f(x)) — primeiro f, depois g. A função inversa, quando existe (bijetora), desfaz o caminho."
      ],
      "example": "Função matemática e função de programação são primas: entrada → saída determinística. Hash é uma função (quase sempre não injetora — colisões são duas entradas com a mesma saída). Criptografia boa quer função fácil de calcular e difícil de inverter.",
      "exercise": "f: {1,2,3} → {a,b,c} com f(1)=a, f(2)=b, f(3)=a. f é injetora? Sobrejetora? Qual é a imagem de f?",
      "answer": "Não é injetora (1 e 3 vão para a). Não é sobrejetora (c nunca é atingido). Imagem = {a, b}."
     }
    },
    {
     "id": "principios-de-contagem",
     "title": "Princípios de contagem",
     "summary": "Coleguinha, aqui você entende princípios de contagem sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de princípios de contagem traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de princípios de contagem resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como princípios de contagem é usado em programação, sistemas ou nas próximas disciplinas de Matemática Discreta.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ],
     "lesson": {
      "analogy": "Montar um lanche: 3 tipos de pão e 4 recheios. Quantos lanches diferentes? Para cada pão, 4 recheios: 3 × 4 = 12. Contar sem listar um por um é a arte desta aula.",
      "explain": [
       "Princípio multiplicativo: se uma escolha tem m opções e, para cada uma, a próxima tem n, o total é m × n. Princípio aditivo: se são alternativas que não se misturam (ou isso OU aquilo), soma-se.",
       "Permutação: ordenar n itens distintos = n! (lê-se 'n fatorial': n × (n−1) × ... × 1). Arranjo: escolher e ordenar k de n = n!/(n−k)!. Combinação: escolher k de n sem importar a ordem = n!/(k!(n−k)!), escrita C(n,k).",
       "A pergunta que decide tudo: a ordem importa? Senha de 4 dígitos: importa (arranjo com repetição: 10⁴). Time de 5 jogadores entre 10: não importa (combinação)."
      ],
      "example": "Contagem é análise de algoritmos disfarçada: quantas senhas um atacante testa? Quantos subconjuntos (2ⁿ) ou permutações (n!) um programa de força bruta percorre? É aqui que nasce a intuição de complexidade exponencial e fatorial.",
      "exercise": "Uma senha tem 3 letras (26 opções cada, pode repetir) seguidas de 2 dígitos. Quantas senhas possíveis? E de quantas maneiras escolho 2 representantes entre 6 alunos?",
      "answer": "Senha: 26³ × 10² = 17.576 × 100 = 1.757.600. Representantes: C(6,2) = 6!/(2!·4!) = 15."
     }
    },
    {
     "id": "introducao-a-grafos",
     "title": "Introdução a grafos",
     "summary": "Sem medo: introdução a grafos explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de introdução a grafos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de introdução a grafos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como introdução a grafos é usado em programação, sistemas ou nas próximas disciplinas de Matemática Discreta.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ],
     "lesson": {
      "analogy": "Mapa de metrô: estações são pontos, linhas ligando estações são traços. Amizades numa rede social, ruas de uma cidade, páginas ligadas por links — tudo isso é o mesmo desenho: um grafo.",
      "explain": [
       "Um grafo G = (V, E) tem um conjunto V de vértices (os pontos) e um conjunto E de arestas (as ligações entre pares de vértices). Se a aresta tem direção (rua de mão única, 'segue' no Instagram), o grafo é dirigido; senão, é não dirigido.",
       "O grau de um vértice é quantas arestas encostam nele. Um caminho é uma sequência de vértices ligados por arestas; um ciclo é um caminho que volta ao início. Um grafo é conexo quando dá para ir de qualquer vértice a qualquer outro.",
       "Representações no código: lista de adjacência (para cada vértice, a lista dos vizinhos) e matriz de adjacência (tabela de 0/1). A lista costuma vencer em grafos esparsos, que são a maioria no mundo real."
      ],
      "example": "GPS calculando rota, recomendação de amigos, dependências entre pacotes e até o fluxo de um programa são grafos. BFS (busca em largura) e DFS (em profundidade) são as duas formas básicas de passear por um grafo — você vai usá-las o curso inteiro.",
      "exercise": "Um grafo tem vértices {A,B,C,D} e arestas AB, BC, CD, DA, AC. Qual o grau de A? Existe caminho de B até D? O grafo é conexo?",
      "answer": "Grau de A = 3 (AB, DA, AC). Sim: B−C−D (ou B−A−D). Sim, é conexo: todos alcançam todos."
     }
    },
    {
     "id": "inducao-matematica",
     "title": "Indução matemática",
     "summary": "Neste tópico, indução matemática vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de indução matemática traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de indução matemática resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como indução matemática é usado em programação, sistemas ou nas próximas disciplinas de Matemática Discreta.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ],
     "lesson": {
      "analogy": "Fileira de dominós: se o primeiro cai, e cada dominó que cai derruba o próximo, então todos caem — não importa quantos sejam. Indução é provar uma afirmação para todos os naturais usando esses dois passos.",
      "explain": [
       "Para provar que uma afirmação P(n) vale para todo n natural: 1) caso base — prove P(0) ou P(1); 2) passo indutivo — suponha P(k) verdadeira (hipótese de indução) e prove P(k+1) usando essa suposição. Pronto: dominós caindo para sempre.",
       "Exemplo clássico: 1 + 2 + ... + n = n(n+1)/2. Base: n=1 → 1 = 1·2/2 ✓. Passo: supondo a fórmula para k, somamos (k+1) dos dois lados e a álgebra entrega (k+1)(k+2)/2, que é a fórmula para k+1 ✓.",
       "Cuidado: a hipótese de indução é uma suposição temporária para provar o passo — não é assumir o que se quer provar, porque o caso base ancora a corrente no chão."
      ],
      "example": "Indução é a prova por trás da recursão: um algoritmo recursivo correto tem caso base e passo que reduz o problema — a mesma estrutura dos dominós. Provar que um laço está correto (invariante de laço) também é indução disfarçada.",
      "exercise": "Prove por indução que 1 + 3 + 5 + ... + (2n−1) = n² (soma dos n primeiros ímpares).",
      "answer": "Base n=1: 1 = 1² ✓. Passo: suponha a soma até (2k−1) igual a k². Somando o próximo ímpar (2k+1): k² + 2k + 1 = (k+1)², que é a fórmula para k+1 ✓."
     }
    },
    {
     "id": "sequencias-e-somatorios",
     "title": "Sequências e somatórios",
     "summary": "Aqui a gente destrincha sequências e somatórios passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de sequências e somatórios traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sequências e somatórios resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sequências e somatórios é usado em programação, sistemas ou nas próximas disciplinas de Matemática Discreta.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "cardinalidade-e-conjuntos-numericos",
     "title": "Cardinalidade e conjuntos numéricos",
     "summary": "cardinalidade e conjuntos numéricos sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de cardinalidade e conjuntos numéricos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de cardinalidade e conjuntos numéricos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como cardinalidade e conjuntos numéricos é usado em programação, sistemas ou nas próximas disciplinas de Matemática Discreta.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "logica",
   "name": "Lógica",
   "period": 1,
   "topics": [
    {
     "id": "logica-proposicoes-e-conectivos",
     "title": "Proposições e conectivos",
     "summary": "Coleguinha, aqui você entende proposições e conectivos sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de proposições e conectivos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de proposições e conectivos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como proposições e conectivos é usado em programação, sistemas ou nas próximas disciplinas de Lógica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "logica-tabela-verdade",
     "title": "Tabela-verdade",
     "summary": "Sem medo: tabela-verdade explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de tabela-verdade traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tabela-verdade resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tabela-verdade é usado em programação, sistemas ou nas próximas disciplinas de Lógica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "logica-tautologia-contradicao-e-contingencia",
     "title": "Tautologia, contradição e contingência",
     "summary": "Neste tópico, tautologia, contradição e contingência vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de tautologia, contradição e contingência traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tautologia, contradição e contingência resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tautologia, contradição e contingência é usado em programação, sistemas ou nas próximas disciplinas de Lógica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "logica-equivalencias-logicas-e-de-morgan",
     "title": "Equivalências lógicas e De Morgan",
     "summary": "Aqui a gente destrincha equivalências lógicas e De Morgan passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de equivalências lógicas e De Morgan traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de equivalências lógicas e De Morgan resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como equivalências lógicas e De Morgan é usado em programação, sistemas ou nas próximas disciplinas de Lógica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "logica-implicacao-e-contrapositiva",
     "title": "Implicação e contrapositiva",
     "summary": "implicação e contrapositiva sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de implicação e contrapositiva traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de implicação e contrapositiva resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como implicação e contrapositiva é usado em programação, sistemas ou nas próximas disciplinas de Lógica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "logica-quantificadores-para-todo-e-existe",
     "title": "Quantificadores: para todo e existe",
     "summary": "Coleguinha, aqui você entende quantificadores: para todo e existe sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de quantificadores: para todo e existe traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de quantificadores: para todo e existe resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como quantificadores: para todo e existe é usado em programação, sistemas ou nas próximas disciplinas de Lógica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "logica-predicados-e-variaveis",
     "title": "Predicados e variáveis",
     "summary": "Sem medo: predicados e variáveis explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de predicados e variáveis traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de predicados e variáveis resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como predicados e variáveis é usado em programação, sistemas ou nas próximas disciplinas de Lógica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "logica-argumentos-e-validade",
     "title": "Argumentos e validade",
     "summary": "Neste tópico, argumentos e validade vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de argumentos e validade traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de argumentos e validade resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como argumentos e validade é usado em programação, sistemas ou nas próximas disciplinas de Lógica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "logica-regras-de-inferencia",
     "title": "Regras de inferência",
     "summary": "Aqui a gente destrincha regras de inferência passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de regras de inferência traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de regras de inferência resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como regras de inferência é usado em programação, sistemas ou nas próximas disciplinas de Lógica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "logica-logica-no-codigo-condicoes-e-sql",
     "title": "Lógica no código: condições e SQL",
     "summary": "lógica no código: condições e SQL sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de lógica no código: condições e SQL traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de lógica no código: condições e SQL resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como lógica no código: condições e SQL é usado em programação, sistemas ou nas próximas disciplinas de Lógica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "calculo-1",
   "name": "Cálculo 1",
   "period": 1,
   "topics": [
    {
     "id": "calculo-1-funcoes-e-graficos",
     "title": "Funções e gráficos",
     "summary": "Coleguinha, aqui você entende funções e gráficos sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de funções e gráficos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de funções e gráficos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como funções e gráficos é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-1-limites-intuitivos",
     "title": "Limites intuitivos",
     "summary": "Sem medo: limites intuitivos explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de limites intuitivos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de limites intuitivos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como limites intuitivos é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-1-continuidade",
     "title": "Continuidade",
     "summary": "Neste tópico, continuidade vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de continuidade traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de continuidade resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como continuidade é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-1-derivada-como-taxa-de-variacao",
     "title": "Derivada como taxa de variação",
     "summary": "Aqui a gente destrincha derivada como taxa de variação passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de derivada como taxa de variação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de derivada como taxa de variação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como derivada como taxa de variação é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-1-regras-de-derivacao",
     "title": "Regras de derivação",
     "summary": "regras de derivação sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de regras de derivação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de regras de derivação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como regras de derivação é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-1-regra-da-cadeia",
     "title": "Regra da cadeia",
     "summary": "Coleguinha, aqui você entende regra da cadeia sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de regra da cadeia traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de regra da cadeia resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como regra da cadeia é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-1-aplicacoes-da-derivada-maximos-e-minimos",
     "title": "Aplicações da derivada: máximos e mínimos",
     "summary": "Sem medo: aplicações da derivada: máximos e mínimos explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de aplicações da derivada: máximos e mínimos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de aplicações da derivada: máximos e mínimos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como aplicações da derivada: máximos e mínimos é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-1-integral-como-area-acumulada",
     "title": "Integral como área acumulada",
     "summary": "Neste tópico, integral como área acumulada vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de integral como área acumulada traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de integral como área acumulada resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como integral como área acumulada é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-1-teorema-fundamental-do-calculo",
     "title": "Teorema fundamental do cálculo",
     "summary": "Aqui a gente destrincha teorema fundamental do cálculo passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de teorema fundamental do cálculo traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de teorema fundamental do cálculo resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como teorema fundamental do cálculo é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-1-tecnicas-basicas-de-integracao",
     "title": "Técnicas básicas de integração",
     "summary": "técnicas básicas de integração sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de técnicas básicas de integração traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de técnicas básicas de integração resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como técnicas básicas de integração é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "algoritmos-e-programacao-1",
   "name": "Algoritmos e Programação 1",
   "period": 1,
   "topics": [
    {
     "id": "algoritmos-e-programacao-1-o-que-e-um-algoritmo",
     "title": "O que é um algoritmo",
     "summary": "Coleguinha, aqui você entende o que é um algoritmo sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de o que é um algoritmo traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de o que é um algoritmo resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como o que é um algoritmo é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-1-variaveis-e-tipos-de-dados",
     "title": "Variáveis e tipos de dados",
     "summary": "Sem medo: variáveis e tipos de dados explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de variáveis e tipos de dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de variáveis e tipos de dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como variáveis e tipos de dados é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-1-entrada-processamento-e-saida",
     "title": "Entrada, processamento e saída",
     "summary": "Neste tópico, entrada, processamento e saída vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de entrada, processamento e saída traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de entrada, processamento e saída resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como entrada, processamento e saída é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-1-condicionais-se-senao",
     "title": "Condicionais: se, senão",
     "summary": "Aqui a gente destrincha condicionais: se, senão passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de condicionais: se, senão traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de condicionais: se, senão resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como condicionais: se, senão é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-1-lacos-de-repeticao",
     "title": "Laços de repetição",
     "summary": "laços de repetição sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de laços de repetição traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de laços de repetição resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como laços de repetição é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-1-funcoes-e-modularizacao",
     "title": "Funções e modularização",
     "summary": "Coleguinha, aqui você entende funções e modularização sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de funções e modularização traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de funções e modularização resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como funções e modularização é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-1-vetores-e-listas",
     "title": "Vetores e listas",
     "summary": "Sem medo: vetores e listas explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de vetores e listas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de vetores e listas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como vetores e listas é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-1-strings-e-manipulacao-de-texto",
     "title": "Strings e manipulação de texto",
     "summary": "Neste tópico, strings e manipulação de texto vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de strings e manipulação de texto traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de strings e manipulação de texto resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como strings e manipulação de texto é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-1-depuracao-e-testes-simples",
     "title": "Depuração e testes simples",
     "summary": "Aqui a gente destrincha depuração e testes simples passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de depuração e testes simples traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de depuração e testes simples resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como depuração e testes simples é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-1-pseudocodigo-e-fluxogramas",
     "title": "Pseudocódigo e fluxogramas",
     "summary": "pseudocódigo e fluxogramas sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de pseudocódigo e fluxogramas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de pseudocódigo e fluxogramas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como pseudocódigo e fluxogramas é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 1.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "introducao-a-computacao",
   "name": "Introdução à Computação",
   "period": 1,
   "topics": [
    {
     "id": "introducao-a-computacao-historia-da-computacao",
     "title": "História da computação",
     "summary": "Coleguinha, aqui você entende história da computação sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de história da computação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de história da computação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como história da computação é usado em programação, sistemas ou nas próximas disciplinas de Introdução à Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "introducao-a-computacao-hardware-cpu-memoria-e-armazenamento",
     "title": "Hardware: CPU, memória e armazenamento",
     "summary": "Sem medo: hardware: CPU, memória e armazenamento explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de hardware: CPU, memória e armazenamento traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de hardware: CPU, memória e armazenamento resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como hardware: CPU, memória e armazenamento é usado em programação, sistemas ou nas próximas disciplinas de Introdução à Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "introducao-a-computacao-software-sistemas-e-aplicativos",
     "title": "Software: sistemas e aplicativos",
     "summary": "Neste tópico, software: sistemas e aplicativos vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de software: sistemas e aplicativos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de software: sistemas e aplicativos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como software: sistemas e aplicativos é usado em programação, sistemas ou nas próximas disciplinas de Introdução à Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "introducao-a-computacao-representacao-binaria",
     "title": "Representação binária",
     "summary": "Aqui a gente destrincha representação binária passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de representação binária traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de representação binária resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como representação binária é usado em programação, sistemas ou nas próximas disciplinas de Introdução à Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "introducao-a-computacao-bits-bytes-e-unidades",
     "title": "Bits, bytes e unidades",
     "summary": "bits, bytes e unidades sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de bits, bytes e unidades traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de bits, bytes e unidades resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como bits, bytes e unidades é usado em programação, sistemas ou nas próximas disciplinas de Introdução à Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "introducao-a-computacao-sistemas-de-numeracao",
     "title": "Sistemas de numeração",
     "summary": "Coleguinha, aqui você entende sistemas de numeração sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de sistemas de numeração traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sistemas de numeração resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sistemas de numeração é usado em programação, sistemas ou nas próximas disciplinas de Introdução à Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "introducao-a-computacao-internet-e-web-visao-geral",
     "title": "Internet e web: visão geral",
     "summary": "Sem medo: internet e web: visão geral explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de internet e web: visão geral traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de internet e web: visão geral resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como internet e web: visão geral é usado em programação, sistemas ou nas próximas disciplinas de Introdução à Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "introducao-a-computacao-profissoes-e-areas-da-computacao",
     "title": "Profissões e áreas da computação",
     "summary": "Neste tópico, profissões e áreas da computação vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de profissões e áreas da computação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de profissões e áreas da computação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como profissões e áreas da computação é usado em programação, sistemas ou nas próximas disciplinas de Introdução à Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "introducao-a-computacao-etica-digital-introdutoria",
     "title": "Ética digital introdutória",
     "summary": "Aqui a gente destrincha ética digital introdutória passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de ética digital introdutória traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de ética digital introdutória resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como ética digital introdutória é usado em programação, sistemas ou nas próximas disciplinas de Introdução à Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "introducao-a-computacao-ferramentas-do-estudante-de-cc",
     "title": "Ferramentas do estudante de CC",
     "summary": "ferramentas do estudante de CC sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de ferramentas do estudante de CC traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de ferramentas do estudante de CC resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como ferramentas do estudante de CC é usado em programação, sistemas ou nas próximas disciplinas de Introdução à Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "geometria-analitica",
   "name": "Geometria Analítica",
   "period": 1,
   "topics": [
    {
     "id": "geometria-analitica-plano-cartesiano-e-coordenadas",
     "title": "Plano cartesiano e coordenadas",
     "summary": "Coleguinha, aqui você entende plano cartesiano e coordenadas sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de plano cartesiano e coordenadas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de plano cartesiano e coordenadas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como plano cartesiano e coordenadas é usado em programação, sistemas ou nas próximas disciplinas de Geometria Analítica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "geometria-analitica-distancia-entre-pontos",
     "title": "Distância entre pontos",
     "summary": "Sem medo: distância entre pontos explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de distância entre pontos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de distância entre pontos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como distância entre pontos é usado em programação, sistemas ou nas próximas disciplinas de Geometria Analítica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "geometria-analitica-retas-e-equacoes",
     "title": "Retas e equações",
     "summary": "Neste tópico, retas e equações vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de retas e equações traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de retas e equações resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como retas e equações é usado em programação, sistemas ou nas próximas disciplinas de Geometria Analítica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "geometria-analitica-circunferencias",
     "title": "Circunferências",
     "summary": "Aqui a gente destrincha circunferências passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de circunferências traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de circunferências resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como circunferências é usado em programação, sistemas ou nas próximas disciplinas de Geometria Analítica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "geometria-analitica-vetores-no-plano",
     "title": "Vetores no plano",
     "summary": "vetores no plano sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de vetores no plano traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de vetores no plano resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como vetores no plano é usado em programação, sistemas ou nas próximas disciplinas de Geometria Analítica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "geometria-analitica-produto-escalar",
     "title": "Produto escalar",
     "summary": "Coleguinha, aqui você entende produto escalar sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de produto escalar traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de produto escalar resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como produto escalar é usado em programação, sistemas ou nas próximas disciplinas de Geometria Analítica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "geometria-analitica-conicas-parabola-elipse-e-hiperbole",
     "title": "Cônicas: parábola, elipse e hipérbole",
     "summary": "Sem medo: cônicas: parábola, elipse e hipérbole explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de cônicas: parábola, elipse e hipérbole traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de cônicas: parábola, elipse e hipérbole resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como cônicas: parábola, elipse e hipérbole é usado em programação, sistemas ou nas próximas disciplinas de Geometria Analítica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "geometria-analitica-transformacoes-geometricas",
     "title": "Transformações geométricas",
     "summary": "Neste tópico, transformações geométricas vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de transformações geométricas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de transformações geométricas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como transformações geométricas é usado em programação, sistemas ou nas próximas disciplinas de Geometria Analítica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "geometria-analitica-coordenadas-polares",
     "title": "Coordenadas polares",
     "summary": "Aqui a gente destrincha coordenadas polares passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de coordenadas polares traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de coordenadas polares resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como coordenadas polares é usado em programação, sistemas ou nas próximas disciplinas de Geometria Analítica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "geometria-analitica-geometria-na-computacao-grafica",
     "title": "Geometria na computação gráfica",
     "summary": "geometria na computação gráfica sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de geometria na computação gráfica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de geometria na computação gráfica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como geometria na computação gráfica é usado em programação, sistemas ou nas próximas disciplinas de Geometria Analítica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "comunicacao-e-expressao",
   "name": "Comunicação e Expressão",
   "period": 1,
   "topics": [
    {
     "id": "comunicacao-e-expressao-leitura-e-interpretacao-de-textos-tecnicos",
     "title": "Leitura e interpretação de textos técnicos",
     "summary": "Coleguinha, aqui você entende leitura e interpretação de textos técnicos sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de leitura e interpretação de textos técnicos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de leitura e interpretação de textos técnicos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como leitura e interpretação de textos técnicos é usado em programação, sistemas ou nas próximas disciplinas de Comunicação e Expressão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "comunicacao-e-expressao-escrita-clara-e-objetiva",
     "title": "Escrita clara e objetiva",
     "summary": "Sem medo: escrita clara e objetiva explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de escrita clara e objetiva traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de escrita clara e objetiva resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como escrita clara e objetiva é usado em programação, sistemas ou nas próximas disciplinas de Comunicação e Expressão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "comunicacao-e-expressao-resumo-e-fichamento",
     "title": "Resumo e fichamento",
     "summary": "Neste tópico, resumo e fichamento vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de resumo e fichamento traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de resumo e fichamento resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como resumo e fichamento é usado em programação, sistemas ou nas próximas disciplinas de Comunicação e Expressão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "comunicacao-e-expressao-apresentacoes-orais",
     "title": "Apresentações orais",
     "summary": "Aqui a gente destrincha apresentações orais passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de apresentações orais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de apresentações orais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como apresentações orais é usado em programação, sistemas ou nas próximas disciplinas de Comunicação e Expressão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "comunicacao-e-expressao-documentacao-tecnica",
     "title": "Documentação técnica",
     "summary": "documentação técnica sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de documentação técnica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de documentação técnica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como documentação técnica é usado em programação, sistemas ou nas próximas disciplinas de Comunicação e Expressão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "comunicacao-e-expressao-e-mails-profissionais",
     "title": "E-mails profissionais",
     "summary": "Coleguinha, aqui você entende e-mails profissionais sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de e-mails profissionais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de e-mails profissionais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como e-mails profissionais é usado em programação, sistemas ou nas próximas disciplinas de Comunicação e Expressão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "comunicacao-e-expressao-argumentacao-e-coesao",
     "title": "Argumentação e coesão",
     "summary": "Sem medo: argumentação e coesão explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de argumentação e coesão traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de argumentação e coesão resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como argumentação e coesão é usado em programação, sistemas ou nas próximas disciplinas de Comunicação e Expressão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "comunicacao-e-expressao-normas-de-trabalhos-academicos",
     "title": "Normas de trabalhos acadêmicos",
     "summary": "Neste tópico, normas de trabalhos acadêmicos vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de normas de trabalhos acadêmicos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de normas de trabalhos acadêmicos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como normas de trabalhos acadêmicos é usado em programação, sistemas ou nas próximas disciplinas de Comunicação e Expressão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "comunicacao-e-expressao-ingles-tecnico-para-leitura",
     "title": "Inglês técnico para leitura",
     "summary": "Aqui a gente destrincha inglês técnico para leitura passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de inglês técnico para leitura traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de inglês técnico para leitura resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como inglês técnico para leitura é usado em programação, sistemas ou nas próximas disciplinas de Comunicação e Expressão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "comunicacao-e-expressao-portfolio-e-comunicacao-profissional",
     "title": "Portfólio e comunicação profissional",
     "summary": "portfólio e comunicação profissional sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de portfólio e comunicação profissional traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de portfólio e comunicação profissional resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como portfólio e comunicação profissional é usado em programação, sistemas ou nas próximas disciplinas de Comunicação e Expressão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "labvida-em-ciencia-da-computacao-1",
   "name": "LabVida em Ciência da Computação 1",
   "period": 1,
   "topics": [
    {
     "id": "labvida-o-que-e-e-como-aproveitar",
     "title": "O que é o LabVida (e como aproveitar)",
     "summary": "Coleguinha, essa matéria é o laboratório da tua vida de estudante: organizar a rotina, pensar no futuro e construir a carreira desde o primeiro período. Aqui no app é um mapa geral e prático — a ementa oficial quem manda é a Estácio, então confere sempre as atividades e prazos no portal.",
     "points": [
      "Não é matéria de decorar: é de fazer. Cada tema vira uma ação pequena na tua semana.",
      "Guarda tudo num lugar só: prazos, entregas e anotações. Cabeça cheia esquece; sistema simples lembra por ti.",
      "Quando aparecer atividade no portal, lê o enunciado inteiro antes de começar e separa o que é entrega, o que é leitura e o que é só participação.",
      "Usa a anotação de cada tópico aqui do Coleguinha pra registrar tuas decisões — daqui a uns meses tu vai agradecer."
     ]
    },
    {
     "id": "labvida-rotina-de-estudante-ead",
     "title": "Rotina de estudante EAD que funciona",
     "summary": "Estudar on-line dá liberdade, mas cobra organização: sem horário de aula fixo, quem monta o ritmo é tu. A boa notícia: ritmo se constrói com blocos pequenos e constantes, não com maratona de véspera.",
     "points": [
      "Blocos curtos e frequentes vencem: 1h a 1h30 focado, várias vezes na semana, fixa muito mais que 6h num dia só.",
      "Mesmo lugar, mesmo horário: o cérebro entra no modo estudo mais rápido quando o ritual se repete.",
      "Celular longe ou no silencioso durante o bloco. Notificação é o maior ladrão de foco do EAD.",
      "Fecha cada sessão anotando onde parou e qual é o próximo passo — retomar fica fácil e tu não perde tempo se localizando."
     ]
    },
    {
     "id": "labvida-projeto-de-vida-e-metas",
     "title": "Projeto de vida e metas sem enrolação",
     "summary": "Projeto de vida é responder, com calma: onde eu quero chegar e qual é o próximo passo concreto? Não precisa ter a vida inteira resolvida — precisa de direção e de passos pequenos que caibam na semana.",
     "points": [
      "Separa os horizontes: meta do mês (terminar as atividades em dia), do semestre (fechar o período bem) e do curso (que tipo de profissional tu quer ser).",
      "Meta boa é específica e tem prazo: 'estudar redes terça e quinta às 19h' funciona; 'estudar mais' não.",
      "Escreve tuas metas e revisa de tempos em tempos. Meta escrita vira compromisso; meta só na cabeça vira desejo.",
      "Mudou de ideia no caminho? Ajusta a rota sem culpa. Projeto de vida é mapa vivo, não sentença."
     ]
    },
    {
     "id": "labvida-carreira-em-computacao",
     "title": "Carreira em Computação: o mapa do começo",
     "summary": "Ciência da Computação abre várias portas: desenvolvimento, dados, redes, segurança, nuvem, suporte e mais. No primeiro período tu não precisa escolher a porta final — precisa conhecer o mapa e começar a construir prova do que sabe fazer.",
     "points": [
      "Portfólio vale ouro: cada projeto que tu faz (site, app, automação) vira prova concreta pra cliente e empregador.",
      "GitHub é teu caderno público de código: sobe teus exercícios e projetos, mesmo os simples. Constância impressiona mais que perfeição.",
      "Inglês técnico destrava documentação, cursos e vagas. Pouquinho todo dia já muda o jogo.",
      "Conversa com quem já trabalha na área: comunidade, igreja, clientes, colegas. Rede de contatos também é carreira."
     ]
    },
    {
     "id": "labvida-habilidades-que-andam-junto",
     "title": "Habilidades que andam junto com o código",
     "summary": "Programar bem é metade do trabalho. A outra metade é comunicar, trabalhar com gente e agir com ética — é isso que transforma técnico bom em profissional confiável.",
     "points": [
      "Explicar com clareza é habilidade técnica: se tu consegue ensinar o que fez, tu entendeu de verdade.",
      "Trabalho em equipe: cumprir prazo, avisar quando travar e revisar o trabalho do colega sem ego.",
      "Ética digital: nada de entregar trabalho alheio como teu, mexer em conta dos outros ou usar dado de cliente sem permissão. Reputação se constrói devagar e se perde rápido.",
      "Pedir ajuda cedo é força, não fraqueza: travou por mais de meia hora, pergunta pra alguém ou pro coleguinha aqui."
     ]
    },
    {
     "id": "labvida-equilibrio-e-energia",
     "title": "Equilíbrio: energia também é matéria",
     "summary": "Faculdade, trabalho, igreja, família e projetos ao mesmo tempo cansam qualquer um. Cuidar da energia não é luxo: é o que permite continuar aprendendo sem quebrar no meio do caminho.",
     "points": [
      "Sono é parte do estudo: é dormindo que o cérebro consolida o que tu aprendeu acordado.",
      "Um dia livre de verdade na semana recarrega mais que sete dias 'mais ou menos' descansando.",
      "Corpo em movimento ajuda a cabeça: caminhada, treino, o que couber na tua realidade.",
      "Semana apertou? Reduz o tamanho do passo, mas não abandona o caminho. Constância pequena vence intensidade rara."
     ]
    }
   ]
  },
  {
   "id": "calculo-2",
   "name": "Cálculo 2",
   "period": 2,
   "topics": [
    {
     "id": "calculo-2-integrais-improprias",
     "title": "Integrais impróprias",
     "summary": "Coleguinha, aqui você entende integrais impróprias sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de integrais impróprias traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de integrais impróprias resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como integrais impróprias é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-2-sequencias-e-series",
     "title": "Sequências e séries",
     "summary": "Sem medo: sequências e séries explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de sequências e séries traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sequências e séries resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sequências e séries é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-2-series-de-taylor",
     "title": "Séries de Taylor",
     "summary": "Neste tópico, séries de Taylor vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de séries de Taylor traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de séries de Taylor resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como séries de Taylor é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-2-funcoes-de-varias-variaveis",
     "title": "Funções de várias variáveis",
     "summary": "Aqui a gente destrincha funções de várias variáveis passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de funções de várias variáveis traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de funções de várias variáveis resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como funções de várias variáveis é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-2-derivadas-parciais",
     "title": "Derivadas parciais",
     "summary": "derivadas parciais sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de derivadas parciais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de derivadas parciais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como derivadas parciais é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-2-gradiente-e-otimizacao",
     "title": "Gradiente e otimização",
     "summary": "Coleguinha, aqui você entende gradiente e otimização sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de gradiente e otimização traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de gradiente e otimização resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como gradiente e otimização é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-2-integrais-duplas",
     "title": "Integrais duplas",
     "summary": "Sem medo: integrais duplas explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de integrais duplas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de integrais duplas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como integrais duplas é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-2-equacoes-diferenciais-ordinarias",
     "title": "Equações diferenciais ordinárias",
     "summary": "Neste tópico, equações diferenciais ordinárias vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de equações diferenciais ordinárias traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de equações diferenciais ordinárias resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como equações diferenciais ordinárias é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-2-modelagem-com-edos",
     "title": "Modelagem com EDOs",
     "summary": "Aqui a gente destrincha modelagem com EDOs passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de modelagem com EDOs traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de modelagem com EDOs resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como modelagem com EDOs é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "calculo-2-calculo-no-machine-learning",
     "title": "Cálculo no machine learning",
     "summary": "cálculo no machine learning sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de cálculo no machine learning traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de cálculo no machine learning resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como cálculo no machine learning é usado em programação, sistemas ou nas próximas disciplinas de Cálculo 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "algebra-linear",
   "name": "Álgebra Linear",
   "period": 2,
   "topics": [
    {
     "id": "algebra-linear-vetores-e-operacoes",
     "title": "Vetores e operações",
     "summary": "Coleguinha, aqui você entende vetores e operações sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de vetores e operações traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de vetores e operações resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como vetores e operações é usado em programação, sistemas ou nas próximas disciplinas de Álgebra Linear.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algebra-linear-matrizes-e-operacoes",
     "title": "Matrizes e operações",
     "summary": "Sem medo: matrizes e operações explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de matrizes e operações traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de matrizes e operações resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como matrizes e operações é usado em programação, sistemas ou nas próximas disciplinas de Álgebra Linear.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algebra-linear-sistemas-lineares-e-escalonamento",
     "title": "Sistemas lineares e escalonamento",
     "summary": "Neste tópico, sistemas lineares e escalonamento vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de sistemas lineares e escalonamento traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sistemas lineares e escalonamento resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sistemas lineares e escalonamento é usado em programação, sistemas ou nas próximas disciplinas de Álgebra Linear.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algebra-linear-determinantes",
     "title": "Determinantes",
     "summary": "Aqui a gente destrincha determinantes passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de determinantes traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de determinantes resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como determinantes é usado em programação, sistemas ou nas próximas disciplinas de Álgebra Linear.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algebra-linear-espacos-vetoriais",
     "title": "Espaços vetoriais",
     "summary": "espaços vetoriais sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de espaços vetoriais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de espaços vetoriais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como espaços vetoriais é usado em programação, sistemas ou nas próximas disciplinas de Álgebra Linear.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algebra-linear-transformacoes-lineares",
     "title": "Transformações lineares",
     "summary": "Coleguinha, aqui você entende transformações lineares sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de transformações lineares traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de transformações lineares resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como transformações lineares é usado em programação, sistemas ou nas próximas disciplinas de Álgebra Linear.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algebra-linear-autovalores-e-autovetores",
     "title": "Autovalores e autovetores",
     "summary": "Sem medo: autovalores e autovetores explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de autovalores e autovetores traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de autovalores e autovetores resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como autovalores e autovetores é usado em programação, sistemas ou nas próximas disciplinas de Álgebra Linear.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algebra-linear-produto-interno-e-ortogonalidade",
     "title": "Produto interno e ortogonalidade",
     "summary": "Neste tópico, produto interno e ortogonalidade vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de produto interno e ortogonalidade traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de produto interno e ortogonalidade resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como produto interno e ortogonalidade é usado em programação, sistemas ou nas próximas disciplinas de Álgebra Linear.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algebra-linear-decomposicoes-lu-qr-e-svd",
     "title": "Decomposições: LU, QR e SVD",
     "summary": "Aqui a gente destrincha decomposições: LU, QR e SVD passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de decomposições: LU, QR e SVD traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de decomposições: LU, QR e SVD resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como decomposições: LU, QR e SVD é usado em programação, sistemas ou nas próximas disciplinas de Álgebra Linear.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algebra-linear-algebra-linear-em-ia-e-graficos",
     "title": "Álgebra linear em IA e gráficos",
     "summary": "álgebra linear em IA e gráficos sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de álgebra linear em IA e gráficos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de álgebra linear em IA e gráficos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como álgebra linear em IA e gráficos é usado em programação, sistemas ou nas próximas disciplinas de Álgebra Linear.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "algoritmos-e-programacao-2",
   "name": "Algoritmos e Programação 2",
   "period": 2,
   "topics": [
    {
     "id": "algoritmos-e-programacao-2-recursao",
     "title": "Recursão",
     "summary": "Coleguinha, aqui você entende recursão sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de recursão traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de recursão resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como recursão é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-2-ordenacao-bolha-selecao-e-insercao",
     "title": "Ordenação: bolha, seleção e inserção",
     "summary": "Sem medo: ordenação: bolha, seleção e inserção explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de ordenação: bolha, seleção e inserção traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de ordenação: bolha, seleção e inserção resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como ordenação: bolha, seleção e inserção é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-2-busca-linear-e-binaria",
     "title": "Busca linear e binária",
     "summary": "Neste tópico, busca linear e binária vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de busca linear e binária traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de busca linear e binária resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como busca linear e binária é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-2-matrizes-bidimensionais",
     "title": "Matrizes bidimensionais",
     "summary": "Aqui a gente destrincha matrizes bidimensionais passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de matrizes bidimensionais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de matrizes bidimensionais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como matrizes bidimensionais é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-2-arquivos-leitura-e-escrita",
     "title": "Arquivos: leitura e escrita",
     "summary": "arquivos: leitura e escrita sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de arquivos: leitura e escrita traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de arquivos: leitura e escrita resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como arquivos: leitura e escrita é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-2-tratamento-de-erros-e-excecoes",
     "title": "Tratamento de erros e exceções",
     "summary": "Coleguinha, aqui você entende tratamento de erros e exceções sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de tratamento de erros e exceções traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tratamento de erros e exceções resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tratamento de erros e exceções é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-2-bibliotecas-e-modulos",
     "title": "Bibliotecas e módulos",
     "summary": "Sem medo: bibliotecas e módulos explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de bibliotecas e módulos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de bibliotecas e módulos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como bibliotecas e módulos é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-2-complexidade-intuitiva-big-o",
     "title": "Complexidade intuitiva: Big-O",
     "summary": "Neste tópico, complexidade intuitiva: Big-O vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de complexidade intuitiva: Big-O traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de complexidade intuitiva: Big-O resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como complexidade intuitiva: Big-O é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-2-algoritmos-gulosos-introdutorios",
     "title": "Algoritmos gulosos introdutórios",
     "summary": "Aqui a gente destrincha algoritmos gulosos introdutórios passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de algoritmos gulosos introdutórios traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de algoritmos gulosos introdutórios resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como algoritmos gulosos introdutórios é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "algoritmos-e-programacao-2-projeto-pratico-de-programacao",
     "title": "Projeto prático de programação",
     "summary": "projeto prático de programação sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de projeto prático de programação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de projeto prático de programação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como projeto prático de programação é usado em programação, sistemas ou nas próximas disciplinas de Algoritmos e Programação 2.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "estruturas-de-dados",
   "name": "Estruturas de Dados",
   "period": 2,
   "topics": [
    {
     "id": "estruturas-de-dados-arrays-e-listas-dinamicas",
     "title": "Arrays e listas dinâmicas",
     "summary": "Coleguinha, aqui você entende arrays e listas dinâmicas sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de arrays e listas dinâmicas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de arrays e listas dinâmicas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como arrays e listas dinâmicas é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-listas-encadeadas",
     "title": "Listas encadeadas",
     "summary": "Sem medo: listas encadeadas explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de listas encadeadas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de listas encadeadas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como listas encadeadas é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-pilhas",
     "title": "Pilhas",
     "summary": "Neste tópico, pilhas vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de pilhas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de pilhas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como pilhas é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-filas-e-filas-de-prioridade",
     "title": "Filas e filas de prioridade",
     "summary": "Aqui a gente destrincha filas e filas de prioridade passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de filas e filas de prioridade traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de filas e filas de prioridade resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como filas e filas de prioridade é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-conjuntos-e-mapas-hash",
     "title": "Conjuntos e mapas (hash)",
     "summary": "conjuntos e mapas (hash) sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de conjuntos e mapas (hash) traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de conjuntos e mapas (hash) resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como conjuntos e mapas (hash) é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-tabelas-hash-e-colisoes",
     "title": "Tabelas hash e colisões",
     "summary": "Coleguinha, aqui você entende tabelas hash e colisões sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de tabelas hash e colisões traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tabelas hash e colisões resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tabelas hash e colisões é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-arvores-binarias",
     "title": "Árvores binárias",
     "summary": "Sem medo: árvores binárias explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de árvores binárias traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de árvores binárias resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como árvores binárias é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-arvore-binaria-de-busca",
     "title": "Árvore binária de busca",
     "summary": "Neste tópico, árvore binária de busca vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de árvore binária de busca traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de árvore binária de busca resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como árvore binária de busca é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-heaps",
     "title": "Heaps",
     "summary": "Aqui a gente destrincha heaps passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de heaps traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de heaps resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como heaps é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-grafos-representacao-por-adjacencia",
     "title": "Grafos: representação por adjacência",
     "summary": "grafos: representação por adjacência sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de grafos: representação por adjacência traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de grafos: representação por adjacência resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como grafos: representação por adjacência é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "circuitos-digitais",
   "name": "Circuitos Digitais",
   "period": 2,
   "topics": [
    {
     "id": "circuitos-digitais-algebra-booleana",
     "title": "Álgebra booleana",
     "summary": "Coleguinha, aqui você entende álgebra booleana sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de álgebra booleana traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de álgebra booleana resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como álgebra booleana é usado em programação, sistemas ou nas próximas disciplinas de Circuitos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "circuitos-digitais-portas-logicas",
     "title": "Portas lógicas",
     "summary": "Sem medo: portas lógicas explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de portas lógicas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de portas lógicas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como portas lógicas é usado em programação, sistemas ou nas próximas disciplinas de Circuitos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "circuitos-digitais-mapas-de-karnaugh",
     "title": "Mapas de Karnaugh",
     "summary": "Neste tópico, mapas de Karnaugh vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de mapas de Karnaugh traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de mapas de Karnaugh resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como mapas de Karnaugh é usado em programação, sistemas ou nas próximas disciplinas de Circuitos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "circuitos-digitais-circuitos-combinacionais",
     "title": "Circuitos combinacionais",
     "summary": "Aqui a gente destrincha circuitos combinacionais passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de circuitos combinacionais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de circuitos combinacionais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como circuitos combinacionais é usado em programação, sistemas ou nas próximas disciplinas de Circuitos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "circuitos-digitais-multiplexadores-e-decodificadores",
     "title": "Multiplexadores e decodificadores",
     "summary": "multiplexadores e decodificadores sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de multiplexadores e decodificadores traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de multiplexadores e decodificadores resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como multiplexadores e decodificadores é usado em programação, sistemas ou nas próximas disciplinas de Circuitos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "circuitos-digitais-flip-flops-e-registradores",
     "title": "Flip-flops e registradores",
     "summary": "Coleguinha, aqui você entende flip-flops e registradores sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de flip-flops e registradores traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de flip-flops e registradores resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como flip-flops e registradores é usado em programação, sistemas ou nas próximas disciplinas de Circuitos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "circuitos-digitais-contadores-e-maquinas-de-estados",
     "title": "Contadores e máquinas de estados",
     "summary": "Sem medo: contadores e máquinas de estados explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de contadores e máquinas de estados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de contadores e máquinas de estados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como contadores e máquinas de estados é usado em programação, sistemas ou nas próximas disciplinas de Circuitos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "circuitos-digitais-memorias-semicondutoras",
     "title": "Memórias semicondutoras",
     "summary": "Neste tópico, memórias semicondutoras vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de memórias semicondutoras traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de memórias semicondutoras resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como memórias semicondutoras é usado em programação, sistemas ou nas próximas disciplinas de Circuitos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "circuitos-digitais-conversores-a-d-e-d-a",
     "title": "Conversores A/D e D/A",
     "summary": "Aqui a gente destrincha conversores A/D e D/A passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de conversores A/D e D/A traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de conversores A/D e D/A resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como conversores A/D e D/A é usado em programação, sistemas ou nas próximas disciplinas de Circuitos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "circuitos-digitais-do-transistor-ao-processador",
     "title": "Do transistor ao processador",
     "summary": "do transistor ao processador sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de do transistor ao processador traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de do transistor ao processador resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como do transistor ao processador é usado em programação, sistemas ou nas próximas disciplinas de Circuitos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "programacao-orientada-a-objetos",
   "name": "Programação Orientada a Objetos",
   "period": 2,
   "topics": [
    {
     "id": "programacao-orientada-a-objetos-classes-e-objetos",
     "title": "Classes e objetos",
     "summary": "Coleguinha, aqui você entende classes e objetos sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de classes e objetos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de classes e objetos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como classes e objetos é usado em programação, sistemas ou nas próximas disciplinas de Programação Orientada a Objetos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "programacao-orientada-a-objetos-atributos-e-metodos",
     "title": "Atributos e métodos",
     "summary": "Sem medo: atributos e métodos explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de atributos e métodos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de atributos e métodos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como atributos e métodos é usado em programação, sistemas ou nas próximas disciplinas de Programação Orientada a Objetos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "programacao-orientada-a-objetos-encapsulamento",
     "title": "Encapsulamento",
     "summary": "Neste tópico, encapsulamento vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de encapsulamento traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de encapsulamento resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como encapsulamento é usado em programação, sistemas ou nas próximas disciplinas de Programação Orientada a Objetos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "programacao-orientada-a-objetos-heranca",
     "title": "Herança",
     "summary": "Aqui a gente destrincha herança passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de herança traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de herança resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como herança é usado em programação, sistemas ou nas próximas disciplinas de Programação Orientada a Objetos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "programacao-orientada-a-objetos-polimorfismo",
     "title": "Polimorfismo",
     "summary": "polimorfismo sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de polimorfismo traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de polimorfismo resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como polimorfismo é usado em programação, sistemas ou nas próximas disciplinas de Programação Orientada a Objetos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "programacao-orientada-a-objetos-interfaces-e-classes-abstratas",
     "title": "Interfaces e classes abstratas",
     "summary": "Coleguinha, aqui você entende interfaces e classes abstratas sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de interfaces e classes abstratas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de interfaces e classes abstratas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como interfaces e classes abstratas é usado em programação, sistemas ou nas próximas disciplinas de Programação Orientada a Objetos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "programacao-orientada-a-objetos-composicao-versus-heranca",
     "title": "Composição versus herança",
     "summary": "Sem medo: composição versus herança explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de composição versus herança traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de composição versus herança resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como composição versus herança é usado em programação, sistemas ou nas próximas disciplinas de Programação Orientada a Objetos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "programacao-orientada-a-objetos-principios-solid",
     "title": "Princípios SOLID",
     "summary": "Neste tópico, princípios SOLID vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de princípios SOLID traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de princípios SOLID resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como princípios SOLID é usado em programação, sistemas ou nas próximas disciplinas de Programação Orientada a Objetos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "programacao-orientada-a-objetos-padroes-de-projeto-introdutorios",
     "title": "Padrões de projeto introdutórios",
     "summary": "Aqui a gente destrincha padrões de projeto introdutórios passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de padrões de projeto introdutórios traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de padrões de projeto introdutórios resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como padrões de projeto introdutórios é usado em programação, sistemas ou nas próximas disciplinas de Programação Orientada a Objetos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "programacao-orientada-a-objetos-modelagem-orientada-a-objetos",
     "title": "Modelagem orientada a objetos",
     "summary": "modelagem orientada a objetos sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de modelagem orientada a objetos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de modelagem orientada a objetos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como modelagem orientada a objetos é usado em programação, sistemas ou nas próximas disciplinas de Programação Orientada a Objetos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "probabilidade-e-estatistica",
   "name": "Probabilidade e Estatística",
   "period": 2,
   "topics": [
    {
     "id": "probabilidade-e-estatistica-estatistica-descritiva-media-mediana-e-moda",
     "title": "Estatística descritiva: média, mediana e moda",
     "summary": "Coleguinha, aqui você entende estatística descritiva: média, mediana e moda sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de estatística descritiva: média, mediana e moda traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de estatística descritiva: média, mediana e moda resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como estatística descritiva: média, mediana e moda é usado em programação, sistemas ou nas próximas disciplinas de Probabilidade e Estatística.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "probabilidade-e-estatistica-variancia-e-desvio-padrao",
     "title": "Variância e desvio-padrão",
     "summary": "Sem medo: variância e desvio-padrão explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de variância e desvio-padrão traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de variância e desvio-padrão resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como variância e desvio-padrão é usado em programação, sistemas ou nas próximas disciplinas de Probabilidade e Estatística.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "probabilidade-e-estatistica-probabilidade-basica-e-espaco-amostral",
     "title": "Probabilidade básica e espaço amostral",
     "summary": "Neste tópico, probabilidade básica e espaço amostral vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de probabilidade básica e espaço amostral traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de probabilidade básica e espaço amostral resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como probabilidade básica e espaço amostral é usado em programação, sistemas ou nas próximas disciplinas de Probabilidade e Estatística.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "probabilidade-e-estatistica-probabilidade-condicional-e-bayes",
     "title": "Probabilidade condicional e Bayes",
     "summary": "Aqui a gente destrincha probabilidade condicional e Bayes passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de probabilidade condicional e Bayes traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de probabilidade condicional e Bayes resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como probabilidade condicional e Bayes é usado em programação, sistemas ou nas próximas disciplinas de Probabilidade e Estatística.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "probabilidade-e-estatistica-variaveis-aleatorias",
     "title": "Variáveis aleatórias",
     "summary": "variáveis aleatórias sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de variáveis aleatórias traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de variáveis aleatórias resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como variáveis aleatórias é usado em programação, sistemas ou nas próximas disciplinas de Probabilidade e Estatística.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "probabilidade-e-estatistica-distribuicoes-binomial-e-normal",
     "title": "Distribuições: binomial e normal",
     "summary": "Coleguinha, aqui você entende distribuições: binomial e normal sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de distribuições: binomial e normal traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de distribuições: binomial e normal resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como distribuições: binomial e normal é usado em programação, sistemas ou nas próximas disciplinas de Probabilidade e Estatística.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "probabilidade-e-estatistica-amostragem-e-estimacao",
     "title": "Amostragem e estimação",
     "summary": "Sem medo: amostragem e estimação explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de amostragem e estimação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de amostragem e estimação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como amostragem e estimação é usado em programação, sistemas ou nas próximas disciplinas de Probabilidade e Estatística.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "probabilidade-e-estatistica-intervalos-de-confianca",
     "title": "Intervalos de confiança",
     "summary": "Neste tópico, intervalos de confiança vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de intervalos de confiança traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de intervalos de confiança resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como intervalos de confiança é usado em programação, sistemas ou nas próximas disciplinas de Probabilidade e Estatística.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "probabilidade-e-estatistica-testes-de-hipotese",
     "title": "Testes de hipótese",
     "summary": "Aqui a gente destrincha testes de hipótese passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de testes de hipótese traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de testes de hipótese resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como testes de hipótese é usado em programação, sistemas ou nas próximas disciplinas de Probabilidade e Estatística.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "probabilidade-e-estatistica-correlacao-e-regressao-simples",
     "title": "Correlação e regressão simples",
     "summary": "correlação e regressão simples sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de correlação e regressão simples traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de correlação e regressão simples resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como correlação e regressão simples é usado em programação, sistemas ou nas próximas disciplinas de Probabilidade e Estatística.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "estruturas-de-dados-avancadas",
   "name": "Estruturas de Dados Avançadas",
   "period": 3,
   "topics": [
    {
     "id": "estruturas-de-dados-avancadas-arvores-avl-e-balanceamento",
     "title": "Árvores AVL e balanceamento",
     "summary": "Coleguinha, aqui você entende árvores AVL e balanceamento sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de árvores AVL e balanceamento traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de árvores AVL e balanceamento resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como árvores AVL e balanceamento é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados Avançadas.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-avancadas-arvores-rubro-negras",
     "title": "Árvores rubro-negras",
     "summary": "Sem medo: árvores rubro-negras explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de árvores rubro-negras traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de árvores rubro-negras resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como árvores rubro-negras é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados Avançadas.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-avancadas-arvores-b-e-b",
     "title": "Árvores B e B+",
     "summary": "Neste tópico, árvores B e B+ vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de árvores B e B+ traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de árvores B e B+ resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como árvores B e B+ é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados Avançadas.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-avancadas-tries-e-arvores-de-prefixo",
     "title": "Tries e árvores de prefixo",
     "summary": "Aqui a gente destrincha tries e árvores de prefixo passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de tries e árvores de prefixo traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tries e árvores de prefixo resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tries e árvores de prefixo é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados Avançadas.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-avancadas-union-find-conjuntos-disjuntos",
     "title": "Union-Find (conjuntos disjuntos)",
     "summary": "union-Find (conjuntos disjuntos) sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de union-Find (conjuntos disjuntos) traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de union-Find (conjuntos disjuntos) resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como union-Find (conjuntos disjuntos) é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados Avançadas.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-avancadas-segment-tree-e-fenwick",
     "title": "Segment tree e Fenwick",
     "summary": "Coleguinha, aqui você entende segment tree e Fenwick sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de segment tree e Fenwick traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de segment tree e Fenwick resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como segment tree e Fenwick é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados Avançadas.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-avancadas-grafos-bfs-e-dfs",
     "title": "Grafos: BFS e DFS",
     "summary": "Sem medo: grafos: BFS e DFS explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de grafos: BFS e DFS traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de grafos: BFS e DFS resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como grafos: BFS e DFS é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados Avançadas.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-avancadas-caminhos-minimos-dijkstra",
     "title": "Caminhos mínimos: Dijkstra",
     "summary": "Neste tópico, caminhos mínimos: Dijkstra vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de caminhos mínimos: Dijkstra traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de caminhos mínimos: Dijkstra resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como caminhos mínimos: Dijkstra é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados Avançadas.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-avancadas-arvore-geradora-minima-kruskal-e-prim",
     "title": "Árvore geradora mínima: Kruskal e Prim",
     "summary": "Aqui a gente destrincha árvore geradora mínima: Kruskal e Prim passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de árvore geradora mínima: Kruskal e Prim traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de árvore geradora mínima: Kruskal e Prim resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como árvore geradora mínima: Kruskal e Prim é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados Avançadas.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "estruturas-de-dados-avancadas-programacao-dinamica-em-estruturas",
     "title": "Programação dinâmica em estruturas",
     "summary": "programação dinâmica em estruturas sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de programação dinâmica em estruturas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de programação dinâmica em estruturas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como programação dinâmica em estruturas é usado em programação, sistemas ou nas próximas disciplinas de Estruturas de Dados Avançadas.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "banco-de-dados",
   "name": "Banco de Dados",
   "period": 3,
   "topics": [
    {
     "id": "banco-de-dados-modelo-relacional",
     "title": "Modelo relacional",
     "summary": "Coleguinha, aqui você entende modelo relacional sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de modelo relacional traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de modelo relacional resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como modelo relacional é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-modelagem-entidade-relacionamento",
     "title": "Modelagem entidade-relacionamento",
     "summary": "Sem medo: modelagem entidade-relacionamento explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de modelagem entidade-relacionamento traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de modelagem entidade-relacionamento resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como modelagem entidade-relacionamento é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-normalizacao-ate-a-3fn",
     "title": "Normalização até a 3FN",
     "summary": "Neste tópico, normalização até a 3FN vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de normalização até a 3FN traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de normalização até a 3FN resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como normalização até a 3FN é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-sql-consultas-select",
     "title": "SQL: consultas SELECT",
     "summary": "Aqui a gente destrincha sQL: consultas SELECT passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de sQL: consultas SELECT traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sQL: consultas SELECT resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sQL: consultas SELECT é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-sql-insert-update-e-delete",
     "title": "SQL: INSERT, UPDATE e DELETE",
     "summary": "sQL: INSERT, UPDATE e DELETE sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de sQL: INSERT, UPDATE e DELETE traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sQL: INSERT, UPDATE e DELETE resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sQL: INSERT, UPDATE e DELETE é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-joins-e-subconsultas",
     "title": "JOINs e subconsultas",
     "summary": "Coleguinha, aqui você entende jOINs e subconsultas sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de jOINs e subconsultas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de jOINs e subconsultas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como jOINs e subconsultas é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-chaves-indices-e-constraints",
     "title": "Chaves, índices e constraints",
     "summary": "Sem medo: chaves, índices e constraints explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de chaves, índices e constraints traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de chaves, índices e constraints resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como chaves, índices e constraints é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-transacoes-e-acid",
     "title": "Transações e ACID",
     "summary": "Neste tópico, transações e ACID vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de transações e ACID traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de transações e ACID resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como transações e ACID é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-views-e-stored-procedures",
     "title": "Views e stored procedures",
     "summary": "Aqui a gente destrincha views e stored procedures passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de views e stored procedures traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de views e stored procedures resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como views e stored procedures é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-projeto-de-banco-de-dados",
     "title": "Projeto de banco de dados",
     "summary": "projeto de banco de dados sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de projeto de banco de dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de projeto de banco de dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como projeto de banco de dados é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "arquitetura-de-computadores",
   "name": "Arquitetura de Computadores",
   "period": 3,
   "topics": [
    {
     "id": "arquitetura-de-computadores-modelo-de-von-neumann",
     "title": "Modelo de von Neumann",
     "summary": "Coleguinha, aqui você entende modelo de von Neumann sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de modelo de von Neumann traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de modelo de von Neumann resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como modelo de von Neumann é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Computadores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-computadores-isa-conjunto-de-instrucoes",
     "title": "ISA: conjunto de instruções",
     "summary": "Sem medo: iSA: conjunto de instruções explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de iSA: conjunto de instruções traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de iSA: conjunto de instruções resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como iSA: conjunto de instruções é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Computadores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-computadores-cpu-unidade-de-controle-e-alu",
     "title": "CPU: unidade de controle e ALU",
     "summary": "Neste tópico, cPU: unidade de controle e ALU vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de cPU: unidade de controle e ALU traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de cPU: unidade de controle e ALU resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como cPU: unidade de controle e ALU é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Computadores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-computadores-pipeline-e-hazards",
     "title": "Pipeline e hazards",
     "summary": "Aqui a gente destrincha pipeline e hazards passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de pipeline e hazards traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de pipeline e hazards resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como pipeline e hazards é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Computadores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-computadores-hierarquia-de-memoria-e-cache",
     "title": "Hierarquia de memória e cache",
     "summary": "hierarquia de memória e cache sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de hierarquia de memória e cache traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de hierarquia de memória e cache resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como hierarquia de memória e cache é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Computadores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-computadores-memoria-virtual-e-paginacao",
     "title": "Memória virtual e paginação",
     "summary": "Coleguinha, aqui você entende memória virtual e paginação sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de memória virtual e paginação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de memória virtual e paginação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como memória virtual e paginação é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Computadores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-computadores-entrada-e-saida-e-interrupcoes",
     "title": "Entrada e saída e interrupções",
     "summary": "Sem medo: entrada e saída e interrupções explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de entrada e saída e interrupções traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de entrada e saída e interrupções resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como entrada e saída e interrupções é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Computadores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-computadores-risc-versus-cisc",
     "title": "RISC versus CISC",
     "summary": "Neste tópico, rISC versus CISC vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de rISC versus CISC traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de rISC versus CISC resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como rISC versus CISC é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Computadores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-computadores-paralelismo-multicore-e-gpu",
     "title": "Paralelismo: multicore e GPU",
     "summary": "Aqui a gente destrincha paralelismo: multicore e GPU passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de paralelismo: multicore e GPU traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de paralelismo: multicore e GPU resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como paralelismo: multicore e GPU é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Computadores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-computadores-mips-e-assembly-introdutorio",
     "title": "MIPS e assembly introdutório",
     "summary": "mIPS e assembly introdutório sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de mIPS e assembly introdutório traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de mIPS e assembly introdutório resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como mIPS e assembly introdutório é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Computadores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "teoria-dos-grafos",
   "name": "Teoria dos Grafos",
   "period": 3,
   "topics": [
    {
     "id": "teoria-dos-grafos-grafos-vertices-e-arestas",
     "title": "Grafos: vértices e arestas",
     "summary": "Coleguinha, aqui você entende grafos: vértices e arestas sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de grafos: vértices e arestas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de grafos: vértices e arestas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como grafos: vértices e arestas é usado em programação, sistemas ou nas próximas disciplinas de Teoria dos Grafos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-dos-grafos-grau-e-lema-do-aperto-de-maos",
     "title": "Grau e lema do aperto de mãos",
     "summary": "Sem medo: grau e lema do aperto de mãos explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de grau e lema do aperto de mãos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de grau e lema do aperto de mãos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como grau e lema do aperto de mãos é usado em programação, sistemas ou nas próximas disciplinas de Teoria dos Grafos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-dos-grafos-caminhos-e-ciclos",
     "title": "Caminhos e ciclos",
     "summary": "Neste tópico, caminhos e ciclos vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de caminhos e ciclos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de caminhos e ciclos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como caminhos e ciclos é usado em programação, sistemas ou nas próximas disciplinas de Teoria dos Grafos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-dos-grafos-grafos-eulerianos",
     "title": "Grafos eulerianos",
     "summary": "Aqui a gente destrincha grafos eulerianos passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de grafos eulerianos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de grafos eulerianos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como grafos eulerianos é usado em programação, sistemas ou nas próximas disciplinas de Teoria dos Grafos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-dos-grafos-grafos-hamiltonianos",
     "title": "Grafos hamiltonianos",
     "summary": "grafos hamiltonianos sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de grafos hamiltonianos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de grafos hamiltonianos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como grafos hamiltonianos é usado em programação, sistemas ou nas próximas disciplinas de Teoria dos Grafos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-dos-grafos-arvores-e-florestas",
     "title": "Árvores e florestas",
     "summary": "Coleguinha, aqui você entende árvores e florestas sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de árvores e florestas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de árvores e florestas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como árvores e florestas é usado em programação, sistemas ou nas próximas disciplinas de Teoria dos Grafos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-dos-grafos-grafos-bipartidos-e-coloracao",
     "title": "Grafos bipartidos e coloração",
     "summary": "Sem medo: grafos bipartidos e coloração explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de grafos bipartidos e coloração traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de grafos bipartidos e coloração resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como grafos bipartidos e coloração é usado em programação, sistemas ou nas próximas disciplinas de Teoria dos Grafos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-dos-grafos-conectividade-e-componentes",
     "title": "Conectividade e componentes",
     "summary": "Neste tópico, conectividade e componentes vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de conectividade e componentes traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de conectividade e componentes resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como conectividade e componentes é usado em programação, sistemas ou nas próximas disciplinas de Teoria dos Grafos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-dos-grafos-grafos-planares",
     "title": "Grafos planares",
     "summary": "Aqui a gente destrincha grafos planares passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de grafos planares traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de grafos planares resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como grafos planares é usado em programação, sistemas ou nas próximas disciplinas de Teoria dos Grafos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-dos-grafos-aplicacoes-redes-sociais-e-rotas",
     "title": "Aplicações: redes sociais e rotas",
     "summary": "aplicações: redes sociais e rotas sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de aplicações: redes sociais e rotas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de aplicações: redes sociais e rotas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como aplicações: redes sociais e rotas é usado em programação, sistemas ou nas próximas disciplinas de Teoria dos Grafos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "desenvolvimento-web-front-end",
   "name": "Desenvolvimento Web Front-End",
   "period": 3,
   "topics": [
    {
     "id": "desenvolvimento-web-front-end-html-semantico",
     "title": "HTML semântico",
     "summary": "Coleguinha, aqui você entende hTML semântico sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de hTML semântico traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de hTML semântico resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como hTML semântico é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Web Front-End.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-web-front-end-css-seletores-e-box-model",
     "title": "CSS: seletores e box model",
     "summary": "Sem medo: cSS: seletores e box model explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de cSS: seletores e box model traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de cSS: seletores e box model resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como cSS: seletores e box model é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Web Front-End.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-web-front-end-flexbox-e-grid",
     "title": "Flexbox e Grid",
     "summary": "Neste tópico, flexbox e Grid vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de flexbox e Grid traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de flexbox e Grid resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como flexbox e Grid é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Web Front-End.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-web-front-end-responsividade-e-mobile-first",
     "title": "Responsividade e mobile-first",
     "summary": "Aqui a gente destrincha responsividade e mobile-first passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de responsividade e mobile-first traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de responsividade e mobile-first resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como responsividade e mobile-first é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Web Front-End.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-web-front-end-javascript-no-navegador-e-dom",
     "title": "JavaScript no navegador e DOM",
     "summary": "javaScript no navegador e DOM sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de javaScript no navegador e DOM traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de javaScript no navegador e DOM resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como javaScript no navegador e DOM é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Web Front-End.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-web-front-end-eventos-e-formularios",
     "title": "Eventos e formulários",
     "summary": "Coleguinha, aqui você entende eventos e formulários sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de eventos e formulários traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de eventos e formulários resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como eventos e formulários é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Web Front-End.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-web-front-end-fetch-e-consumo-de-apis",
     "title": "Fetch e consumo de APIs",
     "summary": "Sem medo: fetch e consumo de APIs explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de fetch e consumo de APIs traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de fetch e consumo de APIs resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como fetch e consumo de APIs é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Web Front-End.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-web-front-end-componentes-e-react-introdutorio",
     "title": "Componentes e React introdutório",
     "summary": "Neste tópico, componentes e React introdutório vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de componentes e React introdutório traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de componentes e React introdutório resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como componentes e React introdutório é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Web Front-End.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-web-front-end-acessibilidade-web",
     "title": "Acessibilidade web",
     "summary": "Aqui a gente destrincha acessibilidade web passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de acessibilidade web traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de acessibilidade web resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como acessibilidade web é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Web Front-End.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-web-front-end-publicacao-hospedagem-e-dominio",
     "title": "Publicação: hospedagem e domínio",
     "summary": "publicação: hospedagem e domínio sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de publicação: hospedagem e domínio traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de publicação: hospedagem e domínio resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como publicação: hospedagem e domínio é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Web Front-End.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "metodos-numericos",
   "name": "Métodos Numéricos",
   "period": 3,
   "topics": [
    {
     "id": "metodos-numericos-erros-e-ponto-flutuante",
     "title": "Erros e ponto flutuante",
     "summary": "Coleguinha, aqui você entende erros e ponto flutuante sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de erros e ponto flutuante traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de erros e ponto flutuante resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como erros e ponto flutuante é usado em programação, sistemas ou nas próximas disciplinas de Métodos Numéricos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodos-numericos-raizes-bissecao-e-newton",
     "title": "Raízes: bisseção e Newton",
     "summary": "Sem medo: raízes: bisseção e Newton explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de raízes: bisseção e Newton traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de raízes: bisseção e Newton resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como raízes: bisseção e Newton é usado em programação, sistemas ou nas próximas disciplinas de Métodos Numéricos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodos-numericos-interpolacao-polinomial",
     "title": "Interpolação polinomial",
     "summary": "Neste tópico, interpolação polinomial vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de interpolação polinomial traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de interpolação polinomial resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como interpolação polinomial é usado em programação, sistemas ou nas próximas disciplinas de Métodos Numéricos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodos-numericos-integracao-numerica",
     "title": "Integração numérica",
     "summary": "Aqui a gente destrincha integração numérica passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de integração numérica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de integração numérica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como integração numérica é usado em programação, sistemas ou nas próximas disciplinas de Métodos Numéricos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodos-numericos-sistemas-lineares-iterativos",
     "title": "Sistemas lineares iterativos",
     "summary": "sistemas lineares iterativos sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de sistemas lineares iterativos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sistemas lineares iterativos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sistemas lineares iterativos é usado em programação, sistemas ou nas próximas disciplinas de Métodos Numéricos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodos-numericos-ajuste-de-curvas-e-minimos-quadrados",
     "title": "Ajuste de curvas e mínimos quadrados",
     "summary": "Coleguinha, aqui você entende ajuste de curvas e mínimos quadrados sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de ajuste de curvas e mínimos quadrados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de ajuste de curvas e mínimos quadrados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como ajuste de curvas e mínimos quadrados é usado em programação, sistemas ou nas próximas disciplinas de Métodos Numéricos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodos-numericos-edos-numericas-euler-e-runge-kutta",
     "title": "EDOs numéricas: Euler e Runge-Kutta",
     "summary": "Sem medo: eDOs numéricas: Euler e Runge-Kutta explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de eDOs numéricas: Euler e Runge-Kutta traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de eDOs numéricas: Euler e Runge-Kutta resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como eDOs numéricas: Euler e Runge-Kutta é usado em programação, sistemas ou nas próximas disciplinas de Métodos Numéricos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodos-numericos-otimizacao-numerica-basica",
     "title": "Otimização numérica básica",
     "summary": "Neste tópico, otimização numérica básica vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de otimização numérica básica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de otimização numérica básica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como otimização numérica básica é usado em programação, sistemas ou nas próximas disciplinas de Métodos Numéricos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodos-numericos-estabilidade-e-convergencia",
     "title": "Estabilidade e convergência",
     "summary": "Aqui a gente destrincha estabilidade e convergência passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de estabilidade e convergência traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de estabilidade e convergência resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como estabilidade e convergência é usado em programação, sistemas ou nas próximas disciplinas de Métodos Numéricos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodos-numericos-computacao-cientifica-com-python",
     "title": "Computação científica com Python",
     "summary": "computação científica com Python sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de computação científica com Python traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de computação científica com Python resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como computação científica com Python é usado em programação, sistemas ou nas próximas disciplinas de Métodos Numéricos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "fisica-para-computacao",
   "name": "Física para Computação",
   "period": 3,
   "topics": [
    {
     "id": "fisica-para-computacao-grandezas-e-unidades",
     "title": "Grandezas e unidades",
     "summary": "Coleguinha, aqui você entende grandezas e unidades sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de grandezas e unidades traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de grandezas e unidades resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como grandezas e unidades é usado em programação, sistemas ou nas próximas disciplinas de Física para Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "fisica-para-computacao-cinematica-basica",
     "title": "Cinemática básica",
     "summary": "Sem medo: cinemática básica explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de cinemática básica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de cinemática básica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como cinemática básica é usado em programação, sistemas ou nas próximas disciplinas de Física para Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "fisica-para-computacao-leis-de-newton",
     "title": "Leis de Newton",
     "summary": "Neste tópico, leis de Newton vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de leis de Newton traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de leis de Newton resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como leis de Newton é usado em programação, sistemas ou nas próximas disciplinas de Física para Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "fisica-para-computacao-energia-e-trabalho",
     "title": "Energia e trabalho",
     "summary": "Aqui a gente destrincha energia e trabalho passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de energia e trabalho traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de energia e trabalho resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como energia e trabalho é usado em programação, sistemas ou nas próximas disciplinas de Física para Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "fisica-para-computacao-eletricidade-basica",
     "title": "Eletricidade básica",
     "summary": "eletricidade básica sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de eletricidade básica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de eletricidade básica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como eletricidade básica é usado em programação, sistemas ou nas próximas disciplinas de Física para Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "fisica-para-computacao-magnetismo-introdutorio",
     "title": "Magnetismo introdutório",
     "summary": "Coleguinha, aqui você entende magnetismo introdutório sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de magnetismo introdutório traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de magnetismo introdutório resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como magnetismo introdutório é usado em programação, sistemas ou nas próximas disciplinas de Física para Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "fisica-para-computacao-ondas-e-sinais",
     "title": "Ondas e sinais",
     "summary": "Sem medo: ondas e sinais explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de ondas e sinais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de ondas e sinais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como ondas e sinais é usado em programação, sistemas ou nas próximas disciplinas de Física para Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "fisica-para-computacao-optica-e-sensores",
     "title": "Óptica e sensores",
     "summary": "Neste tópico, óptica e sensores vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de óptica e sensores traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de óptica e sensores resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como óptica e sensores é usado em programação, sistemas ou nas próximas disciplinas de Física para Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "fisica-para-computacao-simulacao-fisica-em-jogos",
     "title": "Simulação física em jogos",
     "summary": "Aqui a gente destrincha simulação física em jogos passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de simulação física em jogos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de simulação física em jogos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como simulação física em jogos é usado em programação, sistemas ou nas próximas disciplinas de Física para Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "fisica-para-computacao-fisica-em-hardware-e-robotica",
     "title": "Física em hardware e robótica",
     "summary": "física em hardware e robótica sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de física em hardware e robótica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de física em hardware e robótica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como física em hardware e robótica é usado em programação, sistemas ou nas próximas disciplinas de Física para Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "banco-de-dados-avancado",
   "name": "Banco de Dados Avançado",
   "period": 4,
   "topics": [
    {
     "id": "banco-de-dados-avancado-otimizacao-de-consultas-e-planos",
     "title": "Otimização de consultas e planos",
     "summary": "Coleguinha, aqui você entende otimização de consultas e planos sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de otimização de consultas e planos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de otimização de consultas e planos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como otimização de consultas e planos é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados Avançado.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-avancado-indices-avancados",
     "title": "Índices avançados",
     "summary": "Sem medo: índices avançados explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de índices avançados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de índices avançados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como índices avançados é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados Avançado.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-avancado-concorrencia-e-bloqueios",
     "title": "Concorrência e bloqueios",
     "summary": "Neste tópico, concorrência e bloqueios vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de concorrência e bloqueios traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de concorrência e bloqueios resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como concorrência e bloqueios é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados Avançado.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-avancado-replicacao-e-particionamento",
     "title": "Replicação e particionamento",
     "summary": "Aqui a gente destrincha replicação e particionamento passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de replicação e particionamento traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de replicação e particionamento resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como replicação e particionamento é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados Avançado.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-avancado-nosql-documentos-chave-valor-e-grafos",
     "title": "NoSQL: documentos, chave-valor e grafos",
     "summary": "noSQL: documentos, chave-valor e grafos sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de noSQL: documentos, chave-valor e grafos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de noSQL: documentos, chave-valor e grafos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como noSQL: documentos, chave-valor e grafos é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados Avançado.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-avancado-data-warehouse-e-olap",
     "title": "Data warehouse e OLAP",
     "summary": "Coleguinha, aqui você entende data warehouse e OLAP sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de data warehouse e OLAP traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de data warehouse e OLAP resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como data warehouse e OLAP é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados Avançado.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-avancado-etl-e-pipelines-de-dados",
     "title": "ETL e pipelines de dados",
     "summary": "Sem medo: eTL e pipelines de dados explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de eTL e pipelines de dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de eTL e pipelines de dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como eTL e pipelines de dados é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados Avançado.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-avancado-backup-e-recuperacao",
     "title": "Backup e recuperação",
     "summary": "Neste tópico, backup e recuperação vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de backup e recuperação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de backup e recuperação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como backup e recuperação é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados Avançado.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-avancado-seguranca-em-banco-de-dados",
     "title": "Segurança em banco de dados",
     "summary": "Aqui a gente destrincha segurança em banco de dados passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de segurança em banco de dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de segurança em banco de dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como segurança em banco de dados é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados Avançado.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "banco-de-dados-avancado-bancos-em-nuvem",
     "title": "Bancos em nuvem",
     "summary": "bancos em nuvem sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de bancos em nuvem traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de bancos em nuvem resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como bancos em nuvem é usado em programação, sistemas ou nas próximas disciplinas de Banco de Dados Avançado.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "sistemas-operacionais",
   "name": "Sistemas Operacionais",
   "period": 4,
   "topics": [
    {
     "id": "sistemas-operacionais-o-que-faz-um-sistema-operacional",
     "title": "O que faz um sistema operacional",
     "summary": "Coleguinha, aqui você entende o que faz um sistema operacional sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de o que faz um sistema operacional traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de o que faz um sistema operacional resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como o que faz um sistema operacional é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Operacionais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-operacionais-processos-e-estados",
     "title": "Processos e estados",
     "summary": "Sem medo: processos e estados explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de processos e estados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de processos e estados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como processos e estados é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Operacionais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-operacionais-threads-e-concorrencia",
     "title": "Threads e concorrência",
     "summary": "Neste tópico, threads e concorrência vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de threads e concorrência traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de threads e concorrência resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como threads e concorrência é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Operacionais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-operacionais-escalonamento-de-cpu",
     "title": "Escalonamento de CPU",
     "summary": "Aqui a gente destrincha escalonamento de CPU passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de escalonamento de CPU traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de escalonamento de CPU resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como escalonamento de CPU é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Operacionais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-operacionais-sincronizacao-mutex-e-semaforos",
     "title": "Sincronização: mutex e semáforos",
     "summary": "sincronização: mutex e semáforos sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de sincronização: mutex e semáforos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sincronização: mutex e semáforos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sincronização: mutex e semáforos é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Operacionais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-operacionais-deadlock",
     "title": "Deadlock",
     "summary": "Coleguinha, aqui você entende deadlock sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de deadlock traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de deadlock resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como deadlock é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Operacionais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-operacionais-gerencia-de-memoria",
     "title": "Gerência de memória",
     "summary": "Sem medo: gerência de memória explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de gerência de memória traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de gerência de memória resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como gerência de memória é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Operacionais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-operacionais-memoria-virtual-e-paginacao",
     "title": "Memória virtual e paginação",
     "summary": "Neste tópico, memória virtual e paginação vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de memória virtual e paginação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de memória virtual e paginação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como memória virtual e paginação é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Operacionais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-operacionais-sistema-de-arquivos",
     "title": "Sistema de arquivos",
     "summary": "Aqui a gente destrincha sistema de arquivos passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de sistema de arquivos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sistema de arquivos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sistema de arquivos é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Operacionais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-operacionais-virtualizacao-e-containers",
     "title": "Virtualização e containers",
     "summary": "virtualização e containers sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de virtualização e containers traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de virtualização e containers resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como virtualização e containers é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Operacionais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "redes-de-computadores",
   "name": "Redes de Computadores",
   "period": 4,
   "topics": [
    {
     "id": "redes-de-computadores-o-que-acontece-quando-digito-um-site",
     "lesson": {
      "analogy": "Pensa que tu quer pedir uma pizza numa pizzaria que tu só conhece pelo nome. Primeiro tu procura o número dela na agenda (isso é o DNS). Depois tu liga e a pizzaria atende: 'alô?', 'alô, sou eu', 'pode falar' (isso é a conexão TCP). Antes de passar o cartão, tu confirma que é a pizzaria de verdade e fala baixinho pra ninguém ouvir (isso é o TLS). Aí sim tu faz o pedido: 'manda uma calabresa' (isso é o HTTP). A pizza não vem inteira num teletransporte: vem de motoboy, passando por várias ruas e esquinas (os roteadores), e se for grande, vem em várias caixas numeradas (os pacotes).",
      "answer": "Ordem: (b) DNS traduz o nome pra IP primeiro, porque sem endereço não dá pra conectar. Depois (c) o handshake TCP abre a conexão confiável. Em seguida (d) o TLS autentica o servidor e criptografa a conversa. Por último (a) o GET do HTTP pede a página já dentro do canal seguro.",
      "example": "Tu digita https://example.com no celular. 1) DNS: o cache não tinha, o servidor DNS responde o IP do site. 2) TCP: SYN → SYN-ACK → ACK com o servidor na porta 443. 3) TLS: certificado conferido, chaves combinadas, cadeado aparece. 4) HTTP: navegador manda GET /, servidor responde 200 OK + HTML. 5) O HTML referencia um logo.png; novo GET busca a imagem. Tudo isso fatiado em pacotes que saem do teu Wi-Fi, passam pelo roteador de casa, pela rede do provedor, por vários roteadores na internet, até o servidor — e as respostas fazem o caminho de volta.",
      "exercise": "Coloca na ordem certa e diz pra que serve cada um: (a) pedido GET da página, (b) tradução do nome pra IP, (c) handshake SYN/SYN-ACK/ACK, (d) certificado e criptografia.",
      "explain": [
       "Vamos por partes, na ordem em que acontece de verdade. Tu digita um endereço no navegador e aperta Enter. O navegador sabe o NOME do site, mas computador não entrega nada pra nome: ele entrega pra endereço IP, que é tipo o endereço da casa, um número como 93.184.216.34. Quem traduz nome pra número é o DNS (Domain Name System). Primeiro o celular olha no próprio cache: 'já perguntei isso esses dias?'. Se não tiver, pergunta pro servidor DNS configurado na rede (geralmente o do provedor ou um público tipo 8.8.8.8). Esse servidor, se também não souber, vai perguntando pra outros servidores até achar quem é o 'dono oficial' daquele nome (o servidor autoritativo) e volta com o IP. Tudo isso em milissegundos, e a resposta fica guardada no cache por um tempo chamado TTL.",
       "Com o IP na mão, o navegador abre uma conexão TCP com o servidor, na porta 443 (a porta padrão do HTTPS). Abrir conexão não é só sair mandando dado: tem o famoso aperto de mão em 3 vias, o three-way handshake. Teu aparelho manda um SYN ('quero conversar'), o servidor responde SYN-ACK ('beleza, tô ouvindo'), e teu aparelho confirma com ACK ('fechou, vamos'). Só depois disso existe um 'cano' confiável entre os dois, onde tudo que entra de um lado sai do outro na ordem certa. Se um pedaço se perder no caminho, o TCP percebe e pede de novo. É por isso que página não chega faltando metade.",
       "Como é HTTPS, antes do pedido da página entra o TLS, que é a parte da segurança. O servidor apresenta um certificado digital, tipo um RG assinado por uma autoridade que o navegador confia, provando 'eu sou mesmo esse site'. Os dois combinam chaves de criptografia e, a partir daí, tudo que trafega vai embaralhado: quem estiver no meio do caminho (o Wi-Fi da cafeteria, por exemplo) só vê um monte de bytes sem sentido. O cadeadinho no navegador é o sinal de que essa etapa deu certo. Sem TLS, seria HTTP puro, texto aberto pra qualquer um no caminho ler.",
       "Agora sim vem o HTTP, que é a linguagem do pedido. O navegador manda algo como 'GET / HTTP/1.1' com o nome do site, e o servidor responde '200 OK' seguido do HTML da página. Só que o HTML sozinho é só o esqueleto: dentro dele tem referências pra arquivos de CSS (o visual), JavaScript (o comportamento) e imagens. O navegador lê o HTML, descobre essas referências e faz novos pedidos pra buscar cada arquivo. É por isso que uma página 'pesada' demora: são dezenas ou centenas de pedidos. Cada resposta pode vir fatiada em vários pacotes, porque a rede tem um tamanho máximo por pacote (na prática, por volta de 1500 bytes no caminho típico). Cada pacote leva o IP de origem e de destino no cabeçalho, e cada roteador no caminho lê o destino e decide pra qual próximo roteador repassar, até chegar. Do outro lado, o TCP junta os pedaços na ordem e entrega pro navegador montar a página.",
       "Repara no papel de cada um: teu celular é o CLIENTE, quem pede. O computador do outro lado é o SERVIDOR, quem fica ligado esperando pedidos e respondendo. Essa divisão cliente/servidor é o modelo básico da web inteira. E repara também que nenhuma etapa faz o trabalho da outra: DNS não carrega página, TCP não sabe o que é um site, HTTP não sabe o caminho. Cada camada resolve um problema. Essa ideia de camadas é o coração da disciplina inteira, e é o próximo tópico."
      ]
     },
     "points": [
      "DNS traduz nome legível (ex.: example.com) para endereço IP, usando cache e servidores recursivos/autoritativos",
      "TCP abre a conexão com o handshake de 3 vias (SYN, SYN-ACK, ACK) antes de qualquer dado da página",
      "TLS (o cadeado do HTTPS) autentica o servidor pelo certificado e criptografa tudo que vai e volta",
      "HTTP faz o pedido (GET /) e recebe a resposta (200 OK + HTML); CSS, JS e imagens vêm em pedidos seguintes"
     ],
     "summary": "Do Enter até a página aparecer: DNS descobre o endereço, TCP abre a conexão, TLS tranca a conversa, HTTP faz o pedido e os pacotes atravessam vários roteadores.",
     "title": "O que acontece quando digito um site"
    },
    {
     "id": "redes-de-computadores-modelo-osi-e-tcp-ip",
     "lesson": {
      "analogy": "Pensa numa empresa que entrega encomendas. Tu só entrega a caixa no balcão e fala o endereço (isso é a camada de Aplicação, o que tu usa). A empresa coloca a caixa numa caixa maior com etiqueta de rota (Transporte/Rede), depois num caminhão com placa (Enlace), e o caminhão anda no asfalto (Física). Tu não precisa saber dirigir caminhão, e o motorista não precisa saber o que tem dentro da caixa. Cada setor faz só a parte dele e confia no setor de baixo. Camada de rede é exatamente essa divisão de tarefas.",
      "answer": "(a) IP: camada de Rede (Internet no TCP/IP), usa endereço IP. (b) HTTP: camada de Aplicação, trabalha com nomes/URLs e usa as camadas de baixo. (c) Ethernet/MAC: camada de Enlace (Acesso à rede), usa endereço MAC. (d) TCP: camada de Transporte, usa número de porta pra entregar ao programa certo.",
      "example": "Tu manda uma foto no WhatsApp pelo Wi-Fi de casa. Aplicação: o WhatsApp prepara a foto (criptografada). Transporte: TCP fatia e numera os pedaços, porta de destino do servidor. Rede: cada pedaço ganha IP de origem (o teu, via NAT) e de destino (servidor). Enlace: cada pacote vira quadro Wi-Fi com o MAC do teu celular e o MAC do roteador. Física: vira onda de rádio até o roteador. O roteador desencapsula até a camada de Rede, lê o IP de destino, decide o caminho e reencapsula pra próxima rede. No servidor, tudo é aberto camada por camada até a foto chegar no programa certo.",
      "exercise": "Em qual camada mora cada um e qual endereço ele usa: (a) IP, (b) HTTP, (c) Ethernet/MAC, (d) TCP/porta?",
      "explain": [
       "Por que camadas? Porque 'mandar uma mensagem de um celular pro outro lado do mundo' é um problema gigante, e ninguém resolve tudo de uma vez. Dividindo em camadas, cada uma resolve um problema menor e bem definido, e pode ser trocada sem refazer o resto. Exemplo real: teu celular troca do Wi-Fi pra rede móvel 4G no meio de um download e o download continua. Isso funciona porque a camada de baixo (o meio físico/enlace) mudou, mas as de cima (IP, TCP, o app) nem ficaram sabendo. Sem camadas, cada mudança dessas quebraria tudo.",
       "O modelo OSI é o modelo 'de livro', com 7 camadas, ótimo pra estudar e diagnosticar problema. De baixo pra cima: 1) Física: bits virando sinal elétrico, luz ou onda de rádio — cabo, fibra, antena. 2) Enlace: entrega dentro da rede local, usando endereço MAC; aqui moram Ethernet e Wi-Fi, e a unidade é o quadro (frame). 3) Rede: entrega entre redes diferentes, usando endereço IP; aqui mora o IP e o roteador, e a unidade é o pacote. 4) Transporte: entrega de processo pra processo, usando portas; aqui moram TCP e UDP, e a unidade é o segmento (TCP) ou datagrama (UDP). 5) Sessão: abre, mantém e encerra diálogos entre aplicações. 6) Apresentação: formato dos dados, compressão e criptografia. 7) Aplicação: o que o usuário usa de verdade — HTTP, DNS, SMTP (e-mail), FTP.",
       "O modelo TCP/IP é o que a internet usa na prática, e ele é mais enxuto: 4 camadas. Acesso à rede (junta Física + Enlace do OSI: Ethernet, Wi-Fi), Internet (o IP, equivalente à camada de Rede), Transporte (TCP e UDP, igual ao OSI) e Aplicação (junta Sessão + Apresentação + Aplicação: HTTP, DNS, TLS na prática mora aqui por cima do TCP). Alguns livros e professores apresentam uma versão de 5 camadas, separando Física e Enlace, porque pra estudar fica mais claro. Se cair na prova, presta atenção em qual versão o professor usa — as duas estão 'certas', só muda o recorte.",
       "O mecanismo que amarra tudo é o encapsulamento. Quando o navegador quer mandar um pedido HTTP, ele entrega os dados pra camada de Transporte, que coloca um cabeçalho com as portas de origem e destino e vira um segmento TCP. Esse segmento desce pra camada de Rede, que coloca outro cabeçalho, com IP de origem e destino, e vira um pacote. O pacote desce pro Enlace, que coloca cabeçalho com MAC de origem e destino (e um rodapé de conferência de erro) e vira um quadro. O quadro vira bits e sai como sinal pela Física. Do outro lado acontece o contrário, o desencapsulamento: cada camada tira seu cabeçalho, lê o que precisa e entrega o resto pra camada de cima. Igual carta dentro de envelope dentro de caixa: cada um abre só a parte que é dele.",
       "Pra fixar, guarda o trio de endereços, que é o que mais cai: MAC identifica o aparelho na rede local (Enlace), IP identifica o aparelho na internet inteira (Rede) e porta identifica qual programa dentro do aparelho deve receber (Transporte). Quando alguém disser 'o problema é da camada 2', já sabe: é enlace, switch, MAC, Wi-Fi. 'Camada 3' é IP e roteamento. 'Camada 7' é a aplicação, o site em si. Essa linguagem é usada por todo técnico de rede no mundo."
      ]
     },
     "points": [
      "OSI, de baixo pra cima: Física, Enlace, Rede, Transporte, Sessão, Apresentação, Aplicação",
      "TCP/IP junta as de cima numa só: Acesso à rede, Internet, Transporte e Aplicação (alguns livros separam Física e Enlace, virando 5)",
      "Cada camada tem sua 'unidade de dados': bit, quadro, pacote, segmento — e seu endereço: MAC, IP, porta",
      "Encapsulamento: cada camada coloca seu cabeçalho em volta dos dados da camada de cima, igual boneca russa — HTTP/DNS na Aplicação, TCP/UDP no Transporte, IP na Rede, Ethernet/Wi-Fi no Enlace"
     ],
     "summary": "Rede é dividida em camadas pra cada problema ser resolvido por uma parte só: o OSI tem 7, o TCP/IP (o que a internet usa de verdade) tem 4 ou 5.",
     "title": "Modelo OSI e TCP/IP: as camadas"
    },
    {
     "id": "redes-de-computadores-camada-fisica-e-meios-de-transmissao",
     "lesson": {
      "analogy": "Imagina que tu precisa mandar um recado pra alguém longe usando só piscadas de lanterna: piscada curta é 0, longa é 1. Se a pessoa tá perto, funciona. Se tá longe, tu usa um espelho, ou grita, ou manda sinal de fumaça. A mensagem é a mesma (os bits), o que muda é o MEIO de levar o sinal. Camada física é isso: como transformar 0 e 1 em algo que viaja — eletricidade, luz ou onda de rádio — e como o outro lado interpreta de volta.",
      "answer": "É latência: 150 ms de ping é tempo de ida e volta alto, provavelmente servidor longe ou rota ruim. Largura de banda ele já tem de sobra (baixa voando). Subir pra 1 Gbps não resolve, porque banda é capacidade, não velocidade de ida e volta. O que ajuda é servidor mais perto, cabo em vez de Wi-Fi e rota melhor do provedor.",
      "example": "Dois cenários: (1) Baixar um jogo de 50 GB num plano de 500 Mbps: o que manda é a largura de banda — na teoria, 50 GB são 400 gigabits, a 500 Mbps dá uns 800 segundos, perto de 13 minutos. (2) Jogar um FPS com servidor nos EUA: o arquivo é pequeno, mas o ping fica em 120 ms por causa da distância física. Mesmo que tu assine 1 Gbps, o ping continua ~120 ms, porque banda não encurta distância. Estrada mais larga não deixa a viagem mais curta.",
      "exercise": "Teu amigo tem plano de 600 Mbps, baixa tudo voando, mas reclama que no jogo online o boneco 'teleporta' e o ping marca 150 ms. O problema é largura de banda ou latência? Assinar um plano de 1 Gbps resolve?",
      "explain": [
       "Tudo que o computador manda, no fundo, é uma sequência de bits: 0 e 1. A camada física é quem pega esses bits e transforma em sinal de verdade. No cabo de rede, o sinal é elétrico: variações de tensão nos fios de cobre representam os bits. Na fibra óptica, é luz: um laser ou LED pisca dentro de um fio de vidro finíssimo, e a luz fica refletindo lá dentro até o outro lado — por isso fibra é imune a interferência elétrica e alcança quilômetros sem perder força. No Wi-Fi e na rede móvel, é onda de rádio: a antena emite ondas eletromagnéticas numa frequência combinada, e a outra antena capta. O truque técnico por trás disso se chama modulação: variar alguma propriedade do sinal (amplitude, frequência, fase) pra codificar os bits. Tu não precisa decorar as modulações agora, só entender que bit não viaja sozinho: sempre vai 'montado' num sinal.",
       "O cabo de rede que tu conhece, aquele com conector RJ45, se chama par trançado: são 4 pares de fiozinhos de cobre torcidos um no outro, justamente pra cancelar interferência. As categorias indicam qualidade: Cat5e aguenta 1 Gbps, Cat6 aguenta 1 Gbps com folga e até 10 Gbps em distância curta. O limite prático do cabo de cobre é 100 metros; passou disso, o sinal degrada (atenuação) e começa a dar erro. A fibra resolve isso: fibra monomodo, usada pelos provedores, leva o sinal por dezenas de quilômetros; fibra multimodo é mais usada dentro de prédios e data centers. É por isso que a internet 'de fibra' que chega na tua casa vem por um fiozinho de vidro e termina num aparelhinho chamado ONT (que muita gente chama de modem de fibra), que converte luz em sinal elétrico pro roteador distribuir.",
       "No Wi-Fi, o sinal é rádio e o meio é o ar, compartilhado com todo mundo: vizinhos, micro-ondas, Bluetooth, tudo disputando o mesmo espaço. As faixas principais são 2,4 GHz, 5 GHz e, nos equipamentos mais novos, 6 GHz. Regra prática: frequência menor atravessa parede melhor e vai mais longe, mas carrega menos dados e é mais congestionada (todo mundo usa 2,4). Frequência maior é mais rápida, mas morre mais rápido na parede. É por isso que no quarto longe do roteador o celular 'prefere' o 2,4 GHz, e perto do roteador o 5 GHz voa. Parede, espelho, aquário e até o corpo humano atrapalham o sinal — quando o Wi-Fi fica fraco num cômodo, quase sempre é física, não 'internet ruim'.",
       "Agora a confusão mais comum da área: largura de banda × latência. Largura de banda é a CAPACIDADE: quantos bits passam por segundo, medido em Mbps ou Gbps. É a largura da estrada: quantos carros cabem lado a lado. Latência é o TEMPO: quanto demora pro sinal ir e voltar, medido em milissegundos — é o ping que aparece no teste de velocidade e nos jogos. É o comprimento da estrada. Um plano de 500 Mbps com ping de 80 ms baixa arquivo rapidão, mas num jogo online tu sente atraso, porque cada comando demora pra ir e voltar. E tem um limite físico impossível de burlar: o sinal viaja no máximo na velocidade da luz (na fibra, um pouco menos). Servidor em outro continente sempre vai ter ping alto, não importa o plano. Download grande pede banda; jogo e chamada de vídeo pedem latência baixa.",
       "Pra fechar, o papel do modem. O sinal que vem da rua (fibra, cabo coaxial da TV a cabo, linha telefônica no DSL antigo) não é o mesmo sinal que tua rede de casa usa. O modem — ou a ONT, no caso da fibra — faz essa conversão: pega o sinal do provedor e entrega em Ethernet pro roteador. Muita gente tem um aparelho só que faz modem + roteador + Wi-Fi juntos, e chama tudo de 'roteador' ou 'modem' indistintamente. Mas são funções diferentes: converter o sinal da rua é uma coisa, distribuir pra casa (rotear, dar IP, Wi-Fi) é outra. Saber separar isso ajuda demais na hora de diagnosticar problema: se a luzinha do sinal no modem tá vermelha, o problema é da rua pra fora, não adianta mexer no Wi-Fi."
      ]
     },
     "points": [
      "Bit 0 e 1 viram variação de tensão (cabo), pulsos de luz (fibra) ou ondas de rádio (Wi-Fi)",
      "Cabo de rede (par trançado, Cat5e/Cat6) é barato e chega a 1 Gbps ou mais em até 100 m; fibra vai muito mais longe e rápido",
      "Wi-Fi usa faixas de 2,4 GHz (alcance maior, mais lento e congestionado), 5 GHz e 6 GHz (mais rápido, alcance menor)",
      "Largura de banda é quantos bits por segundo cabem (Mbps/Gbps); latência é o tempo de ida e volta (ms, o famoso ping)"
     ],
     "summary": "Na camada física, bit vira sinal: eletricidade no cabo de rede, luz na fibra e onda de rádio no Wi-Fi. E largura de banda não é a mesma coisa que latência.",
     "title": "Camada física e meios de transmissão"
    },
    {
     "id": "redes-de-computadores-enlace-ethernet-e-wi-fi",
     "lesson": {
      "analogy": "Pensa num condomínio. O endereço IP é tipo o nome da rua e o número do prédio, que serve pra carta chegar de outra cidade. Mas dentro do condomínio, o porteiro entrega pelo número do apartamento colado na caixa — esse é o endereço MAC, fixo de cada aparelho. O switch é o porteiro esperto que sabe quem mora em cada apartamento e entrega direto na porta certa. O hub antigo era o porteiro preguiçoso que gritava no corredor: 'chegou encomenda!' e todo mundo ouvia. E o Wi-Fi é todo mundo conversando na mesma sala: só um fala por vez, senão vira bagunça.",
      "answer": "(a) Falso. O switch aprende em qual porta está cada MAC e entrega só na porta do destino; só espalha pra todas quando ainda não conhece o destino (flooding) ou em broadcast. Quem repetia tudo sempre era o hub. (b) Falso. ARP só funciona na rede local. Pro site lá fora, o PC descobre o MAC do gateway (roteador) e manda o quadro pra ele, com o IP de destino sendo o do site. O roteador cuida dos próximos passos.",
      "example": "Teu PC, 192.168.1.10, quer abrir um site. Ele sabe que o gateway é 192.168.1.1, mas não sabe o MAC dele. Ele manda broadcast ARP: 'quem tem 192.168.1.1?'. O roteador responde: 'eu, meu MAC é AA:BB:CC:11:22:33'. Teu PC guarda isso e monta o quadro: MAC destino AA:BB:CC:11:22:33, MAC origem o dele, e dentro vai o pacote IP com destino pro IP do site. O switch recebe, olha a tabela, sabe que aquele MAC está na porta do roteador e entrega só ali. Repara: o IP de destino é o do site (longe), mas o MAC de destino é o do roteador (perto). MAC é sempre do próximo passo, IP é do destino final.",
      "exercise": "Verdadeiro ou falso, justificando: (a) 'O switch manda todo quadro pra todas as portas, igual ao hub.' (b) 'Pra mandar um pacote pra um site na internet, meu PC descobre o MAC do servidor do site via ARP.'",
      "explain": [
       "A camada de enlace cuida da entrega dentro da rede local: do teu celular pro roteador, do PC pro switch, de um aparelho pro outro na mesma rede. A unidade dela é o quadro (frame). Um quadro Ethernet carrega: MAC de destino, MAC de origem, os dados (que por dentro são um pacote IP) e no final um código de conferência chamado FCS, calculado a partir do conteúdo. Quem recebe recalcula: se não bater, o quadro chegou corrompido e é descartado ali mesmo, sem dó. Quem pede retransmissão, se precisar, é o TCP lá em cima — o enlace só detecta o erro, não conserta.",
       "O endereço MAC tem 48 bits e é escrito em hexadecimal, em pares separados por dois pontos, tipo 3C:7A:9F:12:BC:04. A primeira metade identifica o fabricante da placa (o chamado OUI) e a segunda metade é o número de série daquela placa. Em teoria, cada placa de rede do mundo tem um MAC único, gravado de fábrica. Repara na diferença pro IP: o MAC é 'quem o aparelho é' (fixo, de fábrica), o IP é 'onde o aparelho está' (muda conforme a rede: em casa é um, no trabalho é outro). É igual pessoa: o CPF é fixo, o endereço de casa muda quando tu se muda.",
       "O switch é a peça central da rede local cabeada. Quando um quadro chega, o switch olha o MAC de origem e anota na tabela dele: 'esse MAC está na porta 3'. Com o tempo, ele aprende onde cada aparelho está. Aí, quando chega um quadro pra um destino conhecido, ele entrega só na porta certa — ninguém mais vê. Se o destino ainda é desconhecido, ele manda pra todas as portas (isso se chama flooding) e aprende com a resposta. O hub, antepassado do switch, não aprendia nada: repetia tudo pra todo mundo, gerando colisão e desperdício. Hoje hub praticamente não existe mais; se tu ver um em prova, é pra comparar com o switch. Detalhe importante: Ethernet moderno com switch é full-duplex, ou seja, o aparelho manda e recebe ao mesmo tempo, sem colisão. Colisão é coisa do Ethernet antigo com hub e cabo compartilhado.",
       "Mas espera: se o pacote IP só sabe o IP de destino, como o quadro sabe o MAC? É aí que entra o ARP (Address Resolution Protocol). Quando teu PC quer mandar algo pro roteador, que é 192.168.1.1, ele primeiro olha na tabela ARP dele: 'já sei o MAC desse IP?'. Se não souber, ele grita pra rede inteira em broadcast (quadro com MAC de destino FF:FF:FF:FF:FF:FF, que significa 'todo mundo'): 'quem tem o IP 192.168.1.1? Me passa teu MAC!'. Só o dono daquele IP responde, com o MAC dele, e teu PC guarda o par IP↔MAC no cache por alguns minutos. A partir daí, os quadros vão endereçados direto. O ARP só funciona dentro da rede local — pra falar com um site lá fora, teu PC nem tenta descobrir o MAC do site: ele manda o quadro pro MAC do roteador (o gateway), e o roteador se vira com o resto do caminho.",
       "No Wi-Fi, a história muda porque o meio é o ar, e o ar é compartilhado: se dois aparelhos transmitem ao mesmo tempo na mesma frequência, os sinais se misturam e ninguém entende nada — isso é a colisão. Pra evitar, o Wi-Fi usa um método chamado CSMA/CA: antes de transmitir, o aparelho escuta o ar; se estiver ocupado, espera um tempo aleatório e tenta de novo; se estiver livre, transmite e aguarda uma confirmação (ACK) do ponto de acesso. Por isso Wi-Fi é half-duplex: ou transmite, ou recebe, nunca os dois ao mesmo tempo no mesmo canal. Consequência prática: quanto mais gente no mesmo Wi-Fi, mais cada um espera a vez, e a velocidade real cai — mesmo com o sinal forte. E o 'roteador Wi-Fi' de casa, na parte sem fio, funciona como ponto de acesso (access point): ele é a ponte entre o ar e a rede cabeada, e o nome da rede que tu vê na lista é o SSID."
      ]
     },
     "points": [
      "A unidade do enlace é o quadro (frame): dados + MAC de origem + MAC de destino + conferência de erro (FCS)",
      "MAC tem 48 bits, escrito em hexadecimal (ex.: 3C:7A:9F:12:BC:04), gravado de fábrica na placa de rede",
      "Switch aprende qual MAC está em qual porta e entrega só pra quem deve; hub antigo repetia pra todo mundo — e o ARP liga IP ao MAC perguntando em broadcast quem tem aquele IP",
      "Wi-Fi é meio compartilhado e half-duplex: os aparelhos disputam o ar com CSMA/CA pra não falar um por cima do outro"
     ],
     "summary": "Dentro da rede local, quem entrega é o endereço MAC: o switch aprende onde cada aparelho está, o ARP liga IP ao MAC, e no Wi-Fi todo mundo divide o mesmo ar.",
     "title": "Enlace: Ethernet, Wi-Fi, MAC e switch"
    },
    {
     "id": "redes-de-computadores-enderecamento-ip-e-sub-redes",
     "lesson": {
      "analogy": "Pensa no endereço da tua casa: 'Rua das Flores, número 250'. A rua é a REDE, o número da casa é o HOST (o aparelho). Todo mundo na mesma rua se encontra fácil, sem sair do bairro. Pra falar com alguém de outra rua, tu passa pela avenida principal — esse é o gateway. O endereço IP funciona igual: uma parte identifica a rede (a rua) e a outra identifica o aparelho dentro dela (o número da casa). A máscara é quem diz onde a rua termina e o número começa.",
      "answer": "/26 deixa 6 bits de host, bloco de 64 endereços (2^6), com 62 úteis. Os blocos no último octeto começam em .0, .64, .128, .192. O .77 cai no bloco do .64, então: rede = 192.168.10.64, broadcast = 192.168.10.127 (último do bloco), hosts úteis de .65 a .126, total de 62 aparelhos.",
      "example": "Tua casa: roteador 192.168.1.1/24, celular 192.168.1.10/24, notebook 192.168.1.20/24, impressora 192.168.1.50/24. Celular mandando foto pra impressora: destino 192.168.1.50 está na mesma rede /24, então entrega direta via switch/Wi-Fi, sem passar pelo gateway. Celular abrindo um site de IP 93.184.216.34: rede diferente, então o pacote vai pro gateway 192.168.1.1, que encaminha pra internet. E um cálculo rápido: 10.0.0.0/8 tem 24 bits de host, ou seja, mais de 16 milhões de endereços — é a faixa privada gigante, usada por empresas grandes.",
      "exercise": "Dado o IP 192.168.10.77/26: qual é o endereço de rede, o broadcast e quantos hosts úteis cabem nessa sub-rede?",
      "explain": [
       "O IPv4 é um endereço de 32 bits, escrito do jeito que tu conhece: quatro números separados por ponto, tipo 192.168.1.10. Cada número se chama octeto, porque são 8 bits, e por isso vai de 0 a 255 (2 elevado a 8 = 256 valores). No total, 2 elevado a 32 dá cerca de 4,3 bilhões de endereços — parecia muito nos anos 80, hoje é pouco, e é daí que nascem o NAT e o IPv6, próximo tópico. A unidade da camada de rede é o pacote: dados + cabeçalho com IP de origem e IP de destino. É esse cabeçalho que os roteadores leem pra decidir o caminho, salto a salto, até o destino final.",
       "Só o IP não basta: precisa da máscara de sub-rede pra saber qual parte é rede e qual parte é host. A máscara mais comum em casa é 255.255.255.0, que também se escreve /24 — o 24 significa 'os primeiros 24 bits são a rede'. Com /24, num IP 192.168.1.10, a rede é 192.168.1 e o host é o 10. Todo aparelho com 192.168.1.alguma-coisa e máscara /24 está na mesma rede local e fala direto um com o outro. Dois endereços dessa rede são reservados e não podem ir pra aparelho nenhum: o primeiro, 192.168.1.0, é o endereço da própria rede, e o último, 192.168.1.255, é o broadcast, o 'grito pra todo mundo da rede'. Sobram 254 endereços úteis, do .1 ao .254. O .1 geralmente fica pro roteador, mas isso é costume, não regra.",
       "O gateway padrão é o endereço do roteador dentro da tua rede, geralmente 192.168.1.1. A regra que teu aparelho segue é simples: ele compara o IP de destino com a própria rede usando a máscara. Se o destino está na mesma rede, manda direto (descobre o MAC via ARP e entrega). Se está em outra rede — um site, por exemplo — ele não sabe o caminho e entrega pro gateway, que é quem sabe sair pro mundo. É por isso que, quando tu configura IP manualmente e erra o gateway, acontece o sintoma clássico: 'a rede local funciona, mas a internet não abre'. O aparelho fala com a impressora do lado, mas não tem porta de saída. E quem distribui IP, máscara e gateway automaticamente pros aparelhos de casa é o DHCP, serviço que roda no roteador: o celular entra no Wi-Fi, pede 'me dá um endereço', e recebe o pacote completo.",
       "Agora a diferença entre IP privado e público. Existem faixas de IP reservadas pra uso interno, que não existem na internet pública: 10.0.0.0 a 10.255.255.255, 172.16.0.0 a 172.31.255.255 e 192.168.0.0 a 192.168.255.255. O 192.168.1.10 do teu celular é privado: milhões de casas usam o mesmo endereço ao mesmo tempo, sem conflito, porque ele só vale dentro de cada casa. Já o IP público é o endereço que o provedor entrega pra tua casa inteira, único na internet, é ele que os sites enxergam. Quem faz a ponte entre os vários IPs privados de casa e o único IP público é o NAT, que a gente detalha no próximo tópico. Guarda isso: privado = dentro de casa, público = de frente pra internet.",
       "Pra fechar, o cálculo de sub-rede, que é o que mais assusta e na verdade é só contar blocos. Sub-rede é pegar uma rede e fatiar em redes menores, aumentando a máscara. Exemplo: 192.168.1.0/24 fatiada em /26. O /26 deixa 6 bits pro host (32 − 26), então cada bloco tem 2 elevado a 6 = 64 endereços, sendo 62 úteis. Os blocos começam de 64 em 64 no último número: .0, .64, .128 e .192 — ou seja, uma rede /24 vira quatro redes /26. Pra saber onde um IP cai, tu acha o bloco: o IP 192.168.1.130 está no bloco que começa em .128, então a rede dele é 192.168.1.128, o broadcast é .191 (o último do bloco) e os hosts úteis vão de .129 a .190. A lógica é sempre essa: tamanho do bloco = 2 elevado a (32 − máscara), blocos começam em múltiplos desse tamanho, rede é o primeiro endereço do bloco, broadcast é o último, úteis são os do meio."
      ]
     },
     "points": [
      "IPv4 tem 32 bits: 4 números de 0 a 255 separados por ponto (ex.: 192.168.1.10), cada um é um octeto de 8 bits",
      "A máscara diz onde termina a rede e começa o host: /24 = 255.255.255.0, os 3 primeiros números são a rede",
      "Numa rede /24: endereço de rede .0, broadcast .255 e 254 endereços úteis pros aparelhos (.1 a .254)",
      "Gateway é o roteador da rede local, a 'porta de saída' pra tudo que não está na rede local — IP privado (192.168.x.x, 10.x.x.x) só vale dentro de casa; o público é único na internet"
     ],
     "summary": "O IPv4 é um número de 32 bits escrito em 4 partes; a máscara separa o que é rede do que é aparelho, e é dela que sai o cálculo de sub-rede.",
     "title": "Camada de rede: IP, endereçamento e sub-redes"
    },
    {
     "id": "redes-de-computadores-ipv6-e-nat",
     "lesson": {
      "analogy": "Imagina um prédio onde só existe UM número de telefone na portaria, mas 50 apartamentos. Quando alguém de um apartamento liga pra fora, o porteiro anota num caderno: 'apartamento 302 ligou pra pizzaria'. Quando a pizzaria retorna, o porteiro olha o caderno e transfere pro 302. Pra pizzaria, só existe o número da portaria. Isso é o NAT: tua casa inteira, com 20 aparelhos, aparece pra internet com um IP público só, e o roteador é o porteiro com o caderno. O IPv6, por outro lado, é construir a cidade nova onde cada apartamento já nasce com linha própria e número de sobra.",
      "answer": "Porque 192.168.1.20 é IP privado, só existe dentro da tua rede, e o NAT só cria tradução pra conexões que começam de dentro pra fora. A conexão do amigo chega no IP público sem nenhuma anotação na tabela NAT dizendo pra qual aparelho interno entregar, então o roteador descarta. Dá pra contornar com redirecionamento de porta manual. Com IPv6, o PC teria um endereço público próprio e único, acessível diretamente (desde que o firewall permita), sem precisar de tradução.",
      "example": "Em casa: celular 192.168.1.10 abre um site. O pacote sai com origem 192.168.1.10:52341. O roteador traduz pra 189.40.10.55:40001 e anota na tabela. Ao mesmo tempo, o notebook 192.168.1.20 abre o mesmo site: sai como 192.168.1.20:61000, vira 189.40.10.55:40002. O servidor vê duas conexões vindas do mesmo IP público, mas de portas diferentes, e responde pra cada porta. O roteador olha a tabela e entrega cada resposta pro aparelho certo. Pra internet, tua casa é um endereço só; por dentro, são vários aparelhos.",
      "exercise": "Por que um amigo de fora da tua casa não consegue acessar diretamente o servidor de jogo rodando no teu PC 192.168.1.20, mesmo sabendo o IP público da tua casa? E como o IPv6 mudaria isso?",
      "explain": [
       "O problema é aritmética simples: o IPv4 tem 32 bits, o que dá 2 elevado a 32, cerca de 4,3 bilhões de endereços. Quando ele foi criado, no começo dos anos 80, isso parecia infinito. Aí vieram celular, TV, relógio, geladeira conectada... e o mundo passou de 4,3 bilhões de aparelhos faz tempo. Pra piorar, no começo os endereços foram distribuídos com desperdício, em blocos gigantes pra universidades e empresas. Resultado: os estoques oficiais de IPv4 acabaram na década de 2010. A internet não parou porque duas soluções seguraram as pontas: o NAT, que compartilha endereço, e o IPv6, que cria endereço novo em quantidade absurda.",
       "O NAT (Network Address Translation) mora no teu roteador de casa. Dentro de casa, cada aparelho tem IP privado: celular 192.168.1.10, notebook 192.168.1.20, TV 192.168.1.30. Pra internet, todos saem com o mesmo IP público que o provedor deu pra tua casa, digamos 189.40.10.55. Mas aí surge a pergunta: se todos têm o mesmo IP público, quando a resposta volta, como o roteador sabe pra quem entregar? A resposta está na porta. Quando o celular abre uma conexão, ele usa uma porta de origem temporária, tipo 52341. O roteador anota na tabela NAT: '192.168.1.10 porta 52341 virou 189.40.10.55 porta 40001 falando com o servidor X'. A resposta chega endereçada à porta 40001, o roteador consulta a tabela, traduz de volta e entrega pro celular. Cada conversa ganha uma porta pública diferente, e como existem 65536 portas, um único IP público atende milhares de conversas simultâneas. Esse tipo específico se chama PAT ou NAT com sobrecarga, mas todo mundo chama só de NAT.",
       "O NAT resolveu o problema, mas criou efeitos colaterais. Como só existe tradução pra conversa que começou de dentro pra fora, um aparelho de fora não consegue simplesmente 'ligar' pra um aparelho dentro de casa — não há anotação no caderno do porteiro. É por isso que hospedar servidor em casa, ou alguns jogos e chamadas, precisam de gambiarra tipo redirecionamento de porta (port forwarding) ou UPnP. Outro efeito: o NAT acabou funcionando como uma barreira de segurança involuntária, porque conexões não solicitadas de fora são descartadas. Mas atenção: NAT não é firewall, é só tradução de endereço; o efeito protetor é consequência, não o objetivo. E tem provedor que faz NAT de novo na rede dele (o chamado CGNAT), colocando várias casas atrás de um IP público só — aí nem redirecionar porta em casa resolve.",
       "O IPv6 é a solução definitiva: em vez de 32 bits, são 128 bits de endereço. Isso dá 2 elevado a 128, um número com 39 dígitos — na prática, endereço pra cada grão de areia da Terra e ainda sobra. O formato muda: são 8 grupos de números hexadecimais separados por dois pontos, tipo 2001:0db8:85a3:0000:0000:8a2e:0370:7334. Pra não ficar gigante, existem regras de abreviação: zeros à esquerda de cada grupo somem, e uma sequência de grupos zerados pode virar '::' uma única vez. O endereço acima vira 2001:db8:85a3::8a2e:370:7334. Bem mais amigável. Além do tamanho, o IPv6 simplifica o cabeçalho do pacote (roteador processa mais rápido), tem configuração automática de endereço (o aparelho monta o próprio IP a partir do prefixo da rede, sem depender de DHCP) e foi desenhado pensando em segurança e mobilidade desde o início.",
       "Na prática, hoje a internet vive em transição: muito provedor e site grande já funciona em IPv6, mas o IPv4 continua existindo em paralelo — isso se chama dual stack, os dois protocolos rodando ao mesmo tempo no mesmo aparelho. Teu celular provavelmente já recebe IPv6 do provedor e nem te conta. Com IPv6 de verdade, cada aparelho pode ter seu próprio endereço público e único, o NAT deixa de ser necessário, e a comunicação volta a ser direta de ponta a ponta, como a internet foi desenhada originalmente. O que segura a migração total é a quantidade de equipamento e sistema antigo que só fala IPv4. Enquanto isso, o NAT segue sendo o porteiro que mantém tudo funcionando."
      ]
     },
     "points": [
      "IPv4: 32 bits, ~4,3 bilhões de endereços — menos que o número de aparelhos conectados no mundo",
      "NAT traduz os IPs privados de casa pra um único IP público, diferenciando cada conversa pelo número da porta — a tabela do NAT guarda quem pediu o quê pra resposta voltar ao aparelho certo",
      "IPv6 tem 128 bits, escrito em hexadecimal com dois pontos (ex.: 2001:db8:85a3::8a2e:370:7334), e endereço sobra",
      "Com IPv6, cada aparelho pode ter IP público próprio e o NAT deixa de ser necessário"
     ],
     "summary": "O IPv4 só tinha 4,3 bilhões de endereços e acabou. O NAT esticou a vida dele compartilhando um IP público, e o IPv6 resolve de vez com 128 bits.",
     "title": "IPv6 e NAT: quando o endereço acaba"
    },
    {
     "id": "redes-de-computadores-roteamento",
     "lesson": {
      "analogy": "Pensa em mandar uma carta de Salvador pra São Paulo sem conhecer o caminho. Tu entrega nos Correios do teu bairro. Eles não sabem tua rua de destino de cor, mas sabem: 'carta pra São Paulo vai pro centro de distribuição'. Lá, alguém decide: 'vai de avião pra Guarulhos'. Em Guarulhos: 'vai pro centro da zona sul'. E assim, cada um só sabe o PRÓXIMO passo, ninguém conhece a viagem inteira — mas a carta chega. Roteamento é exatamente isso: cada roteador só decide o próximo salto do pacote.",
      "answer": "O pacote pra 10.1.5.9 combina com 10.0.0.0/8 e com 10.1.0.0/16; vence o prefixo mais longo e específico, o /16, então sai pela saída B. O pacote pra 8.8.8.8 não combina com nenhuma das duas primeiras, então cai na rota padrão 0.0.0.0/0 e sai pela saída C.",
      "example": "Tabela simplificada do roteador de casa: (1) 192.168.1.0/24 → entrega direto na rede local. (2) 0.0.0.0/0 → próximo salto é o roteador do provedor. Pacote pra impressora 192.168.1.50: combina com a linha 1 (e com a padrão), vence a mais específica, entrega local. Pacote pro site 93.184.216.34: só combina com a rota padrão, sai pro provedor. Lá no provedor, outro roteador com tabela muito maior decide o próximo salto, e assim vai, até o servidor. Um traceroute típico mostraria: salto 1 = teu roteador (1 ms), salto 2 = provedor na tua cidade (5 ms), saltos seguintes atravessando o país, até o destino.",
      "exercise": "A tabela de um roteador tem: 10.0.0.0/8 → saída A; 10.1.0.0/16 → saída B; 0.0.0.0/0 → saída C. Por qual saída vai um pacote pra 10.1.5.9? E um pra 8.8.8.8?",
      "explain": [
       "O roteador é o aparelho que liga redes diferentes e decide pra onde cada pacote vai. A decisão dele se baseia na tabela de rotas, que é basicamente uma lista de instruções: 'pra chegar na rede X, entregue pro roteador Y pela interface Z'. Cada linha da tabela tem a rede de destino com sua máscara, o próximo salto (o IP do próximo roteador), a interface de saída e uma métrica, que é o custo daquela rota — pode ser número de saltos, velocidade do link, atraso, dependendo do protocolo. Quando um pacote chega, o roteador olha o IP de destino, procura na tabela qual linha combina e encaminha. Ele não olha o conteúdo, não sabe se é vídeo ou e-mail: só destino e tabela.",
       "Um detalhe que cai em prova: pode haver várias linhas combinando com o mesmo destino, e a regra é escolher a mais específica, ou seja, o maior prefixo — isso se chama longest prefix match. Exemplo: tua tabela tem rota pra 192.168.0.0/16 mandando pra um lado, e rota pra 192.168.1.0/24 mandando pra outro. Um pacote pra 192.168.1.50 combina com as duas, mas o /24 é mais específico (descreve uma rede menor, mais precisa), então ele vence. É igual endereço: 'entrega no bairro tal' contra 'entrega na rua tal, número tal' — a instrução mais precisa ganha. E quando nenhuma linha específica combina, entra a rota padrão, escrita 0.0.0.0/0, que combina com qualquer destino: é o 'não sei onde fica, manda pra quem sabe mais que eu'. No roteador da tua casa, a rota padrão aponta pro provedor, e é por ela que sai praticamente tudo que vai pra internet.",
       "O caminho de um pacote é uma sequência de saltos (hops): cada roteador que ele atravessa é um salto. Um pacote da tua casa até um servidor nos EUA pode passar por 10, 15, 20 roteadores. Pra evitar que um pacote com erro de rota fique rodando em círculo pra sempre, cada pacote IP carrega um contador chamado TTL (Time To Live): cada roteador que encaminha diminui o TTL em 1, e se chegar a zero, o pacote é descartado e o roteador avisa a origem com uma mensagem ICMP. É um mecanismo simples que salva a rede de loops infinitos. Repara que o caminho de ida pode ser diferente do caminho de volta, e pacotes da mesma conversa podem pegar rotas diferentes — quem coloca tudo em ordem no final é o TCP, não a rede. A camada de rede promete só 'vou tentar entregar'; garantia é trabalho das camadas de cima.",
       "Mas quem preenche a tabela de rotas? Numa rede pequena, dá pra configurar na mão (rota estática). Numa rede grande, os roteadores conversam entre si usando protocolos de roteamento, trocando informações sobre quais redes alcançam e a que custo. Dentro de uma mesma empresa ou provedor, o clássico é o OSPF: cada roteador mapeia a topologia da rede inteira e calcula o caminho mais barato pra cada destino, usando o custo dos links. Se um link cai, ele recalcula e desvia o tráfego automaticamente. Já entre redes diferentes — provedor com provedor, país com país — quem manda é o BGP, o protocolo que literalmente segura a internet de pé. Cada grande rede (chamada de sistema autônomo, AS) anuncia pelo BGP: 'essas faixas de IP são minhas, pode mandar pra mim'. As decisões do BGP envolvem não só custo técnico, mas política e contrato comercial: por qual provedor sai mais barato, qual acordo existe. Quando um erro de BGP acontece, pedaços da internet somem do mapa — já aconteceu com empresa grande e derrubou serviço no mundo todo.",
       "Pra enxergar o roteamento acontecendo, existe o traceroute (no Windows, tracert). Ele explora o TTL de propósito: manda pacotes com TTL 1, 2, 3... O primeiro roteador recebe TTL 1, decrementa pra zero, descarta e responde 'tempo esgotado' — pronto, o traceroute descobriu quem é o primeiro salto e quanto tempo levou. Depois TTL 2 revela o segundo, e assim por diante, até chegar no destino. O resultado é a lista de roteadores do caminho com o tempo de cada um. É a ferramenta perfeita pra diagnosticar 'a internet tá lenta': tu vê em qual salto o tempo explode e descobre se o problema é dentro de casa, no provedor ou lá longe."
      ]
     },
     "points": [
      "Tabela de rotas guarda: rede de destino, máscara, próximo salto, interface de saída e métrica (custo)",
      "Vale a rota mais específica: o roteador escolhe o maior prefixo que combina com o destino (longest prefix match)",
      "Rota padrão 0.0.0.0/0 é o 'se não sei, manda pra lá' — em casa, aponta pro provedor — cada roteador é um salto e o TTL diminui a cada um pra pacote não rodar em loop",
      "OSPF distribui rotas dentro de uma rede/empresa; BGP troca rotas entre provedores e países na internet"
     ],
     "summary": "Roteador não sabe o caminho inteiro: ele só decide o próximo salto, consultando a tabela de rotas. Repetindo isso, o pacote atravessa o mundo.",
     "title": "Roteamento: o caminho dos pacotes"
    },
    {
     "id": "redes-de-computadores-tcp-versus-udp",
     "lesson": {
      "analogy": "Pensa em duas formas de mandar recado. O TCP é a carta registrada com aviso de recebimento: tu numera as páginas, o correio confirma cada entrega, se uma página some, tu reenvia, e no final o destinatário lê tudo na ordem. Demora um pouco mais, mas nada se perde. O UDP é gritar da janela ou mandar vários bilhetes soltos: rápido, sem burocracia, mas se um bilhete voar pra longe, ninguém reenvia — e tá tudo bem se o recado for 'o placar agora é 2 a 1', porque daqui a pouco vem outro bilhete com o placar novo. A camada de transporte te dá essas duas opções, e quem escolhe é o programa.",
      "answer": "(a) TCP: o instalador precisa chegar completo e em ordem; um byte errado pode corromper o arquivo, e a retransmissão resolve perdas. (b) UDP: posição e tiro de meio segundo atrás não servem mais; vale mais receber o estado novo rápido do que esperar retransmissão do antigo. (c) UDP: pergunta e resposta são curtas, abrir conexão TCP custaria mais tempo que a própria consulta; se perder, é só perguntar de novo.",
      "example": "Dois usos no mesmo celular, ao mesmo tempo: (1) Tu baixa um PDF no navegador — TCP na porta 443: handshake, bytes numerados, um pacote se perde no Wi-Fi, o servidor retransmite, o PDF abre perfeito. (2) Tu entra numa chamada de voz — UDP: pacotes de áudio saem a cada 20 ms sem confirmação; um se perde, tu ouve um cortezinho de nada e a conversa segue, sem travar esperando o pedaço perdido. Se a chamada usasse TCP, cada perda congelaria o áudio até a retransmissão chegar, e a conversa viraria um atraso acumulado insuportável.",
      "exercise": "Pra cada caso, escolhe TCP ou UDP e justifica: (a) baixar o instalador de um programa, (b) partida de jogo de tiro online, (c) consulta DNS pra descobrir o IP de um site.",
      "explain": [
       "Antes de TCP e UDP, precisa entender a porta. O IP entrega o pacote no aparelho certo, mas dentro do aparelho tem dezenas de programas usando a rede ao mesmo tempo: navegador, WhatsApp, jogo, e-mail. Quem separa isso é o número da porta, que vai no cabeçalho do transporte: 16 bits, de 0 a 65535. Algumas portas são padronizadas e tu precisa conhecer: 80 é HTTP, 443 é HTTPS, 53 é DNS, 22 é SSH (acesso remoto), 25/587 é envio de e-mail. Quando teu navegador acessa um site, ele se conecta na porta 443 do servidor, e do lado dele o sistema operacional sorteia uma porta temporária alta, tipo 52341, pra receber a resposta. A combinação IP + porta se chama socket, e é ela que identifica uma conversa específica: o servidor atende milhares de clientes na mesma porta 443, diferenciando cada um pelo IP e porta de origem.",
       "O TCP (Transmission Control Protocol) é o transporte confiável, orientado a conexão. Antes de trocar dados, ele faz o handshake de 3 vias: o cliente manda SYN com um número de sequência inicial ('quero conversar, vou começar a contar do número X'), o servidor responde SYN-ACK ('beleza, recebi, e eu começo do número Y'), e o cliente confirma com ACK. Pronto, conexão aberta, e os dois lados sabem por onde começar a contar. A partir daí, cada byte que o TCP manda é numerado pela sequência. O receptor confirma o que chegou com ACKs ('recebi até o byte 5000'), e se um pedaço se perde no caminho, o remetente percebe pela falta de confirmação (ou por confirmações repetidas) e retransmite só o que faltou. Pro programa, o TCP entrega um fluxo de bytes certinho, completo e em ordem, como se fosse um cano perfeito — mesmo que por baixo a rede tenha perdido, duplicado e embaralhado pacotes.",
       "Além de confiável, o TCP é educado: ele controla o ritmo. No controle de fluxo, o receptor avisa quanto espaço livre tem no buffer (a janela), e o remetente não manda além disso, pra não afogar quem recebe. No controle de congestionamento, o TCP percebe sinais de que a rede está lotada (perda de pacotes, aumento de atraso) e diminui a velocidade de envio, acelerando de novo quando o caminho alivia. É esse comportamento que faz um download começar devagar e ir ganhando velocidade. O preço de tudo isso é overhead: handshake antes de começar, cabeçalho maior, confirmações indo e voltando, espera por retransmissão. Pra baixar arquivo ou carregar página, vale cada milissegundo. Pra um jogo de tiro, esperar retransmissão de um pacote velho é inútil: quando ele chegar, o momento já passou.",
       "O UDP (User Datagram Protocol) é o oposto: sem conexão, sem handshake, sem confirmação, sem ordem, sem retransmissão. O programa entrega o dado, o UDP coloca porta de origem e destino, um checksum básico, e joga na rede. Se chegar, chegou; se não, ninguém avisa. Parece ruim, mas é exatamente o que algumas aplicações querem. O DNS usa UDP porque a pergunta é curtinha ('qual o IP desse nome?') e, se a resposta não vier, é só perguntar de novo — abrir conexão TCP pra isso seria desperdício. Jogo online usa UDP porque posição de jogador velha não serve pra nada: melhor receber a posição nova do que esperar a antiga retransmitida. Chamada de voz e vídeo ao vivo também: um frame perdido vira um chiadinho de meio segundo, mas esperar por ele travaria a conversa inteira. E detalhe moderno: o HTTP/3 roda sobre QUIC, que é construído em cima do UDP, justamente pra ter a confiabilidade do TCP sem os atrasos dele — a aplicação assume o controle que o UDP não dá.",
       "Resumindo a escolha: precisa que tudo chegue, completo e em ordem, mesmo que demore um tiquinho mais? TCP — web (HTTP/HTTPS), e-mail, transferência de arquivo, acesso remoto. Precisa de velocidade e o dado velho perde o valor rápido? UDP — DNS, jogos, voz, vídeo ao vivo, transmissões. Não é que um seja 'melhor': são ferramentas diferentes. A camada de rede (IP) não garante nada pra ninguém; é o transporte que decide quanta garantia comprar e quanto pagar por ela em tempo."
      ]
     },
     "points": [
      "Porta é o número que identifica o programa: 80 HTTP, 443 HTTPS, 53 DNS, 22 SSH; IP + porta = socket",
      "TCP abre conexão com handshake de 3 vias (SYN, SYN-ACK, ACK) e numera cada byte pra controlar ordem e perda",
      "TCP confirma recebimento (ACK), retransmite o que se perdeu e controla o ritmo pra não congestionar a rede — já o UDP não abre conexão, não confirma nem reordena: manda rápido e sem garantia",
      "TCP pra web, e-mail e arquivo; UDP pra DNS, jogo online, chamada de voz e streaming ao vivo"
     ],
     "summary": "A camada de transporte entrega pro programa certo usando portas: o TCP garante entrega em ordem, o UDP entrega rápido e sem garantia. Cada um tem seu momento.",
     "title": "Camada de transporte: TCP × UDP, portas e handshake"
    },
    {
     "id": "redes-de-computadores-sockets-e-cliente-servidor",
     "lesson": {
      "analogy": "Imagina um prédio enorme. O IP é o endereço do prédio na rua. A porta é o número do apartamento. Não adianta saber só o prédio, porque lá dentro moram mil programas diferentes: o site mora no 80/443, o SSH no 22, seu servidor de teste no 3000. O socket é a tomada de cada apartamento: é ali que o programa pluga o fio pra falar com o mundo. E a relação é igual lanchonete: o cliente chega, faz o pedido; o atendente (servidor) já estava lá esperando, escutando quem entra. Cliente sem servidor é você falando sozinho no balcão vazio.",
      "answer": "Quem recebe é o programa da porta 80, porque IP diz a máquina e porta diz o programa — mesmo prédio, apartamento diferente. Na 9999, como nenhum programa está escutando ali, a conexão é recusada (o famoso 'connection refused'): é bater numa porta onde não mora ninguém.",
      "example": "Servidor simples em Python, conceitual:\n\nimport socket\ns = socket.socket()          # cria a tomada\ns.bind(('0.0.0.0', 3000))    # amarra na porta 3000\ns.listen()                   # fica escutando\nconexao, endereco = s.accept()  # espera um cliente bater\ndados = conexao.recv(1024)  # recebe até 1024 bytes\nconexao.send(b'Oi, cliente!')  # responde\n\nEm JavaScript (Node) a ideia é a mesma, só muda a roupa: const net = require('net'); net.createServer(c => c.end('Oi!')).listen(3000). Repare: nos dois, o servidor não sai procurando ninguém — ele escuta na 3000 e quem conecta é o cliente.",
      "exercise": "Seu servidor roda em 192.168.0.10:3000 e outro programa na mesma máquina roda na porta 80. Um cliente conecta em 192.168.0.10:80. Quem recebe a conexão? E se o cliente tentar conectar na porta 9999, onde ninguém escuta, o que acontece?",
      "explain": [
       "Vamos traduzir sem pressa. Socket, em inglês, é tomada mesmo. Quando um programa quer conversar pela rede, o sistema operacional entrega pra ele um socket: um canal por onde ele escreve dados (envia) e lê dados (recebe). Você não precisa saber como o fio passa pela parede — o sistema operacional e a placa de rede cuidam disso. Seu programa só usa a tomada. É por isso que navegador, WhatsApp, jogo online e seu código em Python usam, no fundo, a mesma ideia.",
       "Agora o par que você precisa gravar: IP + porta. O IP identifica a máquina (ex.: 192.168.0.10 na sua casa, ou um IP público na internet). A porta é um número de 0 a 65535 que identifica qual programa dentro daquela máquina deve receber os dados. Portas famosas: 80 é HTTP, 443 é HTTPS, 22 é SSH, 53 é DNS. Quando você roda um servidor local e abre localhost:3000, o 3000 é a porta onde seu programa está escutando, e localhost é só um apelido pra 127.0.0.1, ou seja, 'eu mesmo'.",
       "Cliente-servidor é a divisão de papéis. O servidor abre um socket, amarra ele numa porta (isso se chama bind) e fica escutando (listen), esperando conexões — igual porteiro de olho na portaria. O cliente abre o socket dele e conecta (connect) no IP+porta do servidor. Depois que conecta, os dois trocam dados como se fosse um cano: cliente manda pedido, servidor responde, e pode repetir várias vezes até fechar. Detalhe que cai em prova: quem inicia é sempre o cliente. Seu celular não fica esperando o Instagram ligar pra ele; é o app que vai até o servidor do Instagram pedir as fotos.",
       "E API? É exatamente essa conversa, só que organizada. Quando um app de clima mostra a temperatura, ele não baixa uma página bonita: ele manda um pedido pra um servidor (ex.: GET /clima?cidade=salvador) e recebe um JSON tipo {\"temp\": 29}. O servidor é um programa escutando numa porta, o app é o cliente. Entendeu socket e cliente-servidor, você entendeu a base de praticamente tudo que vai programar pra web e mobile."
      ]
     },
     "points": [
      "Socket = tomada da rede: um programa abre um socket pra enviar e receber dados, igual plugar um aparelho na parede",
      "Toda conversa é identificada pelo par IP + porta, tipo prédio + apartamento: 192.168.0.10:3000 não é o mesmo lugar que 192.168.0.10:80",
      "Servidor fica escutando (listen) numa porta esperando alguém bater; cliente é quem inicia a conexão, servidor quase nunca liga primeiro",
      "API é cliente-servidor disfarçado: seu app (cliente) pede dados pra um servidor e recebe JSON de volta, sem ver a página inteira"
     ],
     "summary": "Socket é a tomada onde um programa pluga pra conversar pela rede. Quem pede é o cliente, quem fica escutando e responde é o servidor.",
     "title": "Sockets e cliente-servidor"
    },
    {
     "id": "redes-de-computadores-dns-e-dhcp",
     "lesson": {
      "analogy": "Você não decora o número de ninguém, né? Você toca no nome 'Mãe' e o celular sabe o número. DNS faz isso pra internet: você digita um nome que humano entende, ele devolve o IP que a máquina entende. Já o DHCP é o porteiro do prédio quando você chega de mudança: ele te entrega a chave do seu apartamento (seu IP), te mostra onde fica a portaria de saída (gateway) e te passa o número da agenda (DNS). Você só conecta no Wi-Fi e, em segundos, já tem endereço pra morar naquela rede — sem preencher formulário nenhum.",
      "answer": "No DNS. O DHCP já fez o trabalho dele (você recebeu IP e está na rede, tanto que abrir por IP funciona). O que falha é traduzir nome pra IP — a agenda. Trocar o DNS (ex.: pra 8.8.8.8 ou 1.1.1.1) costuma resolver na hora.",
      "example": "Você chega na casa de um amigo e conecta no Wi-Fi. Em segundos: 1) DHCP te entrega IP 192.168.1.23, máscara 255.255.255.0, gateway 192.168.1.1 e DNS 192.168.1.1. 2) Você abre um site pelo nome. 3) Seu celular pergunta ao DNS 192.168.1.1 qual o IP daquele nome. 4) Com o IP na mão, ele manda os pacotes pro gateway 192.168.1.1, que encaminha pra internet. Repare: sem o passo 1, você nem endereço teria; sem o passo 3, teria endereço mas não saberia pra onde ir.",
      "exercise": "Na casa do seu amigo, o celular conecta no Wi-Fi, mostra IP 192.168.1.23, mas nenhum site abre pelo nome. Você testa abrir um endereço direto por IP e funciona. O problema está mais provavelmente no DHCP ou no DNS? Por quê?",
      "explain": [
       "Primeiro o DNS. Computadores conversam por IP, mas humano decora nome. Quando você digita um endereço no navegador, antes de qualquer página carregar, seu aparelho pergunta a um servidor DNS: 'qual o IP desse nome?'. O DNS responde com o número, e só então o navegador conecta no servidor de verdade. Se o DNS falha, o sintoma clássico é: o Wi-Fi conecta, o WhatsApp às vezes até funciona, mas nenhum site abre pelo nome — porque a agenda sumiu, não a internet.",
       "A resolução, passo a passo e sem drama: seu aparelho olha primeiro no próprio cache (memória de perguntas recentes). Achou e ainda vale? Pronto, nem sai de casa. Não achou, ele pergunta pro servidor DNS configurado na rede (geralmente o do roteador ou da operadora). Esse servidor, se também não souber de cabeça, vai perguntando pra outros servidores DNS até achar quem é dono daquele nome e voltar com a resposta. E ele guarda no cache dele também — é por isso que a segunda vez que você abre um site costuma ser mais rápida que a primeira.",
       "Os registros são as linhas dessa agenda, e cada tipo serve pra uma coisa. A: nome → IPv4 (ex.: site.com → 192.0.2.10). AAAA: nome → IPv6, o endereço mais novo e bem mais longo. CNAME: apelido — www.site.com apontando pra site.com, tipo 'procura pelo outro nome'. MX: diz pra onde entregar os e-mails daquele domínio, ou seja, qual servidor recebe as cartas. Você não precisa decorar todos agora, mas A, AAAA, CNAME e MX são os que aparecem quando alguém configura domínio de verdade.",
       "Agora o DHCP, o porteiro. Quando seu celular entra numa rede Wi-Fi nova, ele ainda não tem IP — ele grita pra rede inteira: 'alguém me arruma um endereço?'. O servidor DHCP (normalmente o próprio roteador de casa) responde entregando um pacote: um IP livre pra você (ex.: 192.168.0.15), a máscara de sub-rede (que diz quem é vizinho na mesma rede), o gateway (o IP do roteador, sua porta de saída pra internet) e o servidor DNS pra você usar. Esse endereço é emprestado por um tempo (lease); depois renova. Sem DHCP, cada aparelho teria que ser configurado na mão, e dois aparelhos com o mesmo IP virariam uma bagunça — conflito de IP, ninguém conversa direito."
      ]
     },
     "points": [
      "DNS é a agenda telefônica da internet: você decora o nome, ele devolve o número (IP) — ninguém digita 142.250.x.x pra abrir um site",
      "Resolução usa cache em todo lugar: se seu celular já perguntou antes, ele responde da memória e nem vai à rede",
      "Registros têm tipos: A aponta pra IPv4, AAAA pra IPv6, CNAME é apelido pra outro nome, MX diz onde entregar e-mail do domínio",
      "DHCP entrega o pacote completo ao conectar: IP, máscara de sub-rede, gateway (saída pra internet) e servidor DNS — sem ele, você configuraria tudo na mão"
     ],
     "summary": "DNS traduz nome bonito (google.com) pro IP que a máquina entende. DHCP é o porteiro que entrega IP, máscara, gateway e DNS assim que você conecta no Wi-Fi.",
     "title": "DNS e DHCP: nomes e endereços automáticos"
    },
    {
     "id": "redes-de-computadores-http-e-https",
     "lesson": {
      "analogy": "HTTP é pedir comida por um formulário bem educado. Você preenche: o que quer (método + endereço), uns detalhes extras no cabeçalho (seu nome, idioma, se aceita tal formato) e, se for o caso, o conteúdo do pedido no corpo. A cozinha responde com um bilhete: um código dizendo como foi (pronto, mudou de endereço, não temos isso, a cozinha pegou fogo) e, junto, a comida. HTTPS é mandar esse formulário dentro de um envelope lacrado que só você e a cozinha conseguem abrir — o entregador no meio do caminho vê o envelope passar, mas não lê nada.",
      "answer": "401 significa 'não autorizado': as credenciais não foram aceitas (senha errada, por exemplo) — é erro 4xx, do lado do pedido. 200 no GET /perfil significa sucesso, o perfil veio no corpo da resposta. O login precisa de HTTPS porque a senha vai no corpo do POST: em HTTP puro ela viajaria legível pra qualquer um no caminho; com TLS, vai criptografada.",
      "example": "Você abre uma loja e clica num produto:\n\nPedido:  GET /produtos/42  (cabeçalhos: navegador, idioma pt-BR)\nResposta: 200 OK  + corpo com os dados do produto 42\n\nVocê clica em comprar e envia o formulário:\n\nPedido:  POST /pedidos  (corpo: {produto: 42, quantidade: 1})\nResposta: 201 Created (criou o pedido)\n\nSe digitar /produtos/99999 e não existir: resposta 404. Se o servidor cair no meio: 500. Tudo isso trafegando dentro do túnel HTTPS, com cadeado no navegador.",
      "exercise": "Um app faz POST /login com seu e-mail e senha e recebe status 401. Depois, já logado, faz GET /perfil e recebe 200. O que cada código está dizendo? E por que o POST /login precisa ser HTTPS, não HTTP puro?",
      "explain": [
       "A conversa tem sempre dois lados. Pedido (request): o navegador diz o método e o caminho, por exemplo GET /produtos, acompanhado de cabeçalhos (headers) — informações extras como qual navegador é, que idioma prefere, que formatos aceita — e às vezes um corpo (body), que é onde vão os dados que você envia, tipo o texto de um formulário. Resposta (response): o servidor devolve um código de status, cabeçalhos dele (tipo do conteúdo, tamanho) e o corpo com o que você pediu: HTML, JSON, imagem. Uma página só pode gerar dezenas dessas conversas: uma pro HTML, outra pra cada foto, outra pro CSS.",
       "Os métodos são os verbos. GET: 'me mostra isso' — buscar uma página, listar produtos; não deveria alterar nada no servidor. POST: 'toma esses dados e cria algo' — enviar formulário, fazer login, criar conta. PUT: 'atualiza isso aqui por completo' — trocar os dados de um perfil. DELETE: 'apaga isso' — excluir um post. Quando você programa uma API, é esse vocabulário que você usa: GET /usuarios lista, POST /usuarios cria, DELETE /usuarios/5 apaga o usuário 5. Mesmo endereço, verbos diferentes, ações diferentes.",
       "O código de status é o resumo em três dígitos. 200 OK: deu certo, toma o que pediu. 301: mudou de endereço permanentemente, procura no novo lugar (é o redirecionamento quando um site troca de domínio). 404: não achei — você pediu uma página que não existe naquele servidor; o erro é do pedido. 500: erro interno do servidor — você pediu certo, mas quebrou lá dentro. Regra de bolso: 2xx sucesso, 3xx redireciona, 4xx você errou o pedido, 5xx o servidor errou. Só isso já te ajuda a diagnosticar metade dos problemas de um site.",
       "HTTPS é o HTTP com cadeado: antes da conversa começar, cliente e servidor fazem um aperto de mão usando TLS, combinam chaves de criptografia e o servidor apresenta um certificado que prova que ele é quem diz ser. Daí em diante, tudo viaja embaralhado: quem estiver no meio do caminho (o Wi-Fi da cafeteria, por exemplo) vê que há tráfego, mas não lê senha, mensagem nem cartão, e não consegue alterar o conteúdo sem ser percebido. E os cookies? São bilhetinhos que o servidor pede pro navegador guardar e devolver nos próximos pedidos — é assim que um site lembra que você já fez login, já que cada pedido HTTP, sozinho, não tem memória do anterior."
      ]
     },
     "points": [
      "Toda navegação é pedido → resposta: o navegador pede (request), o servidor responde (response), e repete isso pra cada foto, CSS e script da página",
      "Métodos dizem a intenção: GET busca, POST envia/cria, PUT atualiza, DELETE apaga — igual verbos de uma frase",
      "Status resume o resultado: 200 deu certo, 301 mudou de endereço, 404 não achei, 500 quebrou no servidor",
      "HTTPS = HTTP dentro de um túnel criptografado (TLS): o cadeado significa que ninguém no caminho lê nem altera o que você manda, tipo senha e cartão"
     ],
     "summary": "HTTP é o formato de pedido e resposta da web: cliente pede com um método, servidor responde com um código de status. HTTPS é a mesma conversa, só que criptografada com TLS.",
     "title": "HTTP e HTTPS: a conversa da web"
    },
    {
     "id": "redes-de-computadores-e-mail-ftp-e-outros-protocolos",
     "lesson": {
      "analogy": "Pensa numa cidade com vários balcões de atendimento, cada um com sua placa e seu número de guichê (a porta). No balcão dos correios de saída (SMTP) você entrega carta pra enviar. No balcão da caixa postal moderna (IMAP) suas cartas ficam guardadas lá e você só lê cópias de qualquer lugar. No balcão de cargas (FTP) você despacha caixas grandes de arquivos. No balcão do controle remoto (SSH) você senta e pilota um computador que está em outra cidade. E o WebSocket é diferente: em vez de ir ao balcão toda hora perguntar se chegou algo, você deixa uma linha telefônica aberta com o atendente, e ele te avisa na hora que tiver novidade.",
      "answer": "IMAP, porque as mensagens ficam no servidor e tudo sincroniza entre aparelhos; POP3 baixaria pra um aparelho só e quebraria essa sincronia. SFTP, porque transfere os mesmos arquivos do FTP mas criptografado dentro do SSH — no FTP clássico sua senha viajaria em texto puro.",
      "example": "Tabela pra colar no caderno (protocolo → porta → pra que serve):\n\nHTTP → 80 → páginas web sem criptografia\nHTTPS → 443 → páginas web com TLS (o padrão hoje)\nSMTP → 587 → enviar e-mail\nIMAP → 993 → ler e-mail mantendo no servidor\nPOP3 → 995 → baixar e-mail pro aparelho\nFTP → 21 → transferir arquivos (sem criptografia)\nSSH/SFTP → 22 → controlar servidor e transferir arquivos com segurança\nDNS → 53 → traduzir nome pra IP\n\nCenário real: você publica um site subindo os arquivos por SFTP (22), o visitante acessa por HTTPS (443), e o formulário de contato do site envia a mensagem via SMTP (587) pra sua caixa, que você lê no celular via IMAP (993). Quatro protocolos trabalhando juntos sem você perceber.",
      "exercise": "Você lê e-mail no celular e no notebook, e quer que apagar numa tela apague na outra. Configura IMAP ou POP3? E pra subir os arquivos de um site pra hospedagem, FTP ou SFTP? Justifique rapidinho.",
      "explain": [
       "E-mail primeiro, porque ele confunde todo mundo: enviar e ler são protocolos diferentes. SMTP (portas 25/587) é o de enviar: seu app entrega a mensagem pro servidor, e os servidores repassam entre si até chegar na caixa do destinatário. Pra ler, você tem duas opções. IMAP (porta 993 com criptografia) mantém as mensagens no servidor e sincroniza tudo: leu no celular, aparece lido no PC — é o padrão de hoje, tipo Gmail. POP3 (porta 995 com criptografia) baixa as mensagens pro seu aparelho e, no modelo clássico, apaga do servidor: servia numa época de um computador só por pessoa. Resumo: SMTP manda, IMAP lê na nuvem, POP3 baixa pra casa.",
       "Transferir arquivo tem o FTP (porta 21), veterano dos anos 70: você conecta, navega nas pastas do servidor e sobe ou baixa arquivos — muito usado antigamente pra publicar site. O problema: FTP clássico manda usuário, senha e conteúdo em texto puro, legível pra quem estiver no caminho. A resposta moderna é o SFTP, que não é um FTP com cadeado colado: ele roda por dentro do SSH (porta 22), herdando a criptografia dele. Na prática, se um serviço de hospedagem te der opção entre FTP e SFTP, escolha SFTP sem pensar duas vezes.",
       "SSH, porta 22, é o controle remoto seguro: você abre um terminal no seu computador e digita comandos como se estivesse sentado na frente de um servidor do outro lado do mundo — instalar programa, ver log, reiniciar serviço. Tudo criptografado, e o login pode ser por senha ou, melhor, por chave (um par de arquivos que funciona como fechadura e chave). É assim que desenvolvedor administra servidor de verdade; ninguém vai fisicamente até o datacenter pra apertar tecla.",
       "Por fim, WebSocket, o queridinho do tempo real. No HTTP comum, o cliente pede e o servidor responde — o servidor nunca fala primeiro. Pra um chat, isso é ruim: seu app teria que perguntar a cada segundo 'chegou mensagem? chegou? chegou?'. O WebSocket resolve mantendo uma conexão aberta e de mão dupla: conectou uma vez, e os dois lados podem mandar mensagem a qualquer momento. É isso que está por trás de chat, notificação instantânea, placar ao vivo e muito jogo online. Ele costuma nascer de uma conexão HTTP na porta 80/443 que 'evolui' pra esse canal aberto."
      ]
     },
     "points": [
      "E-mail usa três protocolos: SMTP envia, IMAP lê mantendo tudo no servidor (sincroniza celular e PC), POP3 baixa e tira do servidor (modelo antigo)",
      "FTP transfere arquivos mas manda senha em texto puro; SFTP faz o mesmo por dentro do SSH, criptografado — hoje, prefira SFTP",
      "SSH (porta 22) é o controle remoto seguro de outro computador pelo terminal, com login e tudo criptografado",
      "WebSocket mantém a conexão aberta nos dois sentidos — é o que faz chat e jogo online receberem novidade sem ficar perguntando 'chegou algo?' toda hora"
     ],
     "summary": "Cada serviço tem seu protocolo e sua porta: SMTP envia e-mail, IMAP lê na nuvem, FTP transfere arquivo, SSH controla máquina à distância e WebSocket mantém a conversa aberta em tempo real.",
     "title": "E-mail, FTP e outros protocolos de aplicação"
    },
    {
     "id": "redes-de-computadores-latencia-banda-e-qualidade",
     "lesson": {
      "analogy": "Imagina uma estrada entre sua casa e a casa de um amigo. Largura de banda é quantas pistas a estrada tem: com 10 pistas, passam muitos carros ao mesmo tempo — ótimo pra mudar a mobília inteira de uma vez (baixar um arquivo grande). Latência é quanto tempo um único carro demora pra ir e voltar: se seu amigo mora longe ou a estrada é cheia de semáforo, cada viagem demora, mesmo com 10 pistas. Pra entregar um bilhete urgente e receber a resposta (um clique num jogo), não adianta pista larga se a viagem é longa. Banda é quantidade por segundo; latência é demora de cada ida e volta. São coisas diferentes, e confundir as duas é o erro número um de quem contrata internet.",
      "answer": "Pra jogar, o B sem pensar: jogo usa pouca banda e precisa de ping baixo e estável — 18 ms no cabo ganha de 600 Mbps com 130 ms oscilando. Pra baixar jogos grandes, o A, porque aí quem manda é a banda: 600 Mbps baixa cerca de 6x mais rápido que 100 Mbps. Cada uso pede uma qualidade diferente.",
      "example": "Teste de velocidade da sua casa deu: download 300 Mbps, upload 30 Mbps, ping 12 ms. Leitura: baixar arquivo e assistir 4K, sobra banda; enviar vídeo grande vai ser 10x mais lento que baixar, por causa do upload; ping de 12 ms até o servidor de teste (que fica perto) é excelente pra jogar — mas lembre que o ping até o servidor do jogo, se ele estiver longe, pode ser bem maior. Se o mesmo teste desse download 300 Mbps e ping 140 ms, o diagnóstico seria: banda ótima, resposta lenta — ótimo pra baixar, ruim pra jogar.",
      "exercise": "Dois planos: A) 600 Mbps, ping médio 130 ms com jitter alto no Wi-Fi do quarto. B) 100 Mbps, ping 18 ms estável no cabo. Qual você escolhe pra jogar online competitivo? E pra baixar jogos grandes toda semana?",
      "explain": [
       "Banda se mede em Mbps: megabits por segundo. Atenção à pegadinha clássica — megabit (Mb) não é megabyte (MB). Um byte tem 8 bits, então um plano de 100 Mbps baixa, no máximo teórico, uns 12,5 MB por segundo. É a banda que decide quanto tempo leva pra baixar um jogo de 50 GB e se o vídeo em 4K roda sem travar. Download é o que vem pra você; upload é o que você manda — e upload costuma ser bem menor nos planos residenciais, o que pesa quando você envia vídeo, faz backup ou entra numa chamada mostrando sua câmera.",
       "Latência é o ping: o tempo, em milissegundos (ms), que um pacote leva pra ir até o destino e voltar. Ping de 10–30 ms pra um servidor perto é ótimo; 80–120 ms já dá pra sentir atraso em jogo rápido; acima de 200 ms, tudo parece em câmera lenta. A distância física manda muito aqui: servidor em outro continente significa pacote viajando milhares de quilômetros em fibra — nenhum plano caro apaga a velocidade da luz. É por isso que jogo online tem servidor brasileiro: aproximar o destino derruba o ping.",
       "Qualidade não é só banda e ping médio. Jitter é a variação do ping: se ele fica pulando entre 20 ms e 180 ms, a voz numa chamada picota e o personagem do jogo anda aos trancos, porque os pacotes chegam fora do ritmo. Perda de pacotes é quando parte deles simplesmente não chega: em vídeo, vira imagem congelada ou quadriculada; em jogo, você atira e o tiro 'não conta', ou seu personagem teleporta pra trás. Wi-Fi fraco, longe do roteador ou com muita interferência, é o vilão clássico dos dois — cabo de rede costuma resolver o que nenhum plano maior resolve.",
       "Então por que o jogo trava com internet 'rápida'? Porque o anúncio vende banda (o número grande), mas jogo online troca pacotinhos pequenos o tempo todo — ele quase não usa banda, ele precisa de ping baixo, estável e sem perda. Um plano de 500 Mbps com ping de 150 ms e Wi-Fi ruim perde, pra jogar, pra um plano de 50 Mbps no cabo com ping de 15 ms. Moral: pra download e streaming, olhe Mbps; pra jogo e chamada, olhe ping, jitter e perda."
      ]
     },
     "points": [
      "Largura de banda (Mbps) é a largura da pista: quantos dados cabem por segundo — manda no download de arquivo e na qualidade do vídeo",
      "Latência (ping, em milissegundos) é o tempo de ida e volta de um pacote: manda na sensação de resposta em jogo, chamada e clique",
      "Jitter é a variação do ping e perda de pacotes é pacote que some no caminho — os dois fazem voz picotar e jogo dar teleporte",
      "Teste de velocidade mede download, upload e ping até um servidor próximo; ping alto ou upload baixo explicam problema que o número grande do download esconde"
     ],
     "summary": "Banda é quantos dados passam por segundo (Mbps); latência é quanto tempo um pacote demora pra ir e voltar (ping, em ms). Internet 'rápida' no download pode ser péssima pra jogo se o ping for alto.",
     "title": "Latência, largura de banda e qualidade da conexão"
    },
    {
     "id": "redes-de-computadores-seguranca-de-rede",
     "lesson": {
      "analogy": "Sua rede é sua casa. O firewall é o porteiro com uma lista na mão: morador que saiu pode voltar, visita esperada entra, estranho tentando arrombar janela dos fundos é barrado. A VPN é um túnel subterrâneo da sua casa até outro bairro: quem olha da rua só vê você entrar no túnel, não sabe pra onde foi nem o que carrega. A senha do Wi-Fi com WPA é a fechadura da porta da frente. E o Wi-Fi público da cafeteria é uma praça: todo mundo ouve o que você fala em voz alta (HTTP), mas se você sussurrar numa língua que só você e seu amigo entendem (HTTPS), a praça inteira pode escutar que não entende nada.",
      "answer": "Risco 1: qualquer vizinho ou pessoa na rua entra na sua rede, usa sua internet no seu nome e fica na mesma rede que seus aparelhos — correção: ativar WPA2/WPA3 com senha longa e forte (visita recebe a senha, simples assim). Risco 2: com admin de fábrica, quem entrar na rede pode abrir o painel do roteador e mudar configurações, inclusive o DNS, redirecionando seus sites — correção: trocar a senha de administração do roteador por uma própria e forte.",
      "example": "Você está no Wi-Fi aberto do aeroporto e abre o banco. Sem HTTPS, um espião na mesma rede poderia ler o que trafega. Com HTTPS e cadeado válido, ele vê apenas tráfego criptografado entre você e o banco — não lê senha nem saldo. Se você ainda liga uma VPN confiável, nem o fato de que você está falando com o banco fica visível pra rede do aeroporto: ela só vê o túnel. E em casa, seu firewall/roteador barra um estranho da internet tentando conectar na porta 22 do seu PC sem convite, enquanto suas próprias conexões saem normalmente.",
      "exercise": "Seu roteador de casa está com Wi-Fi sem senha 'porque é mais fácil pras visitas' e a senha de admin continua a de fábrica. Cite dois riscos concretos disso e a correção de cada um.",
      "explain": [
       "Firewall filtra tráfego por regras, principalmente porta, endereço e direção. O roteador da sua casa já faz um papel parecido: ele deixa suas conexões saírem e as respostas voltarem, mas uma conexão vinda da internet tentando entrar numa porta qualquer do seu PC, sem você ter pedido nada, é barrada. É por isso que seu computador não fica exposto pra internet inteira só por estar ligado. Em empresa, o firewall é mais rigoroso ainda: libera só as portas necessárias (443 pra web, por exemplo) e fecha o resto. Regra de bolso: porta aberta sem necessidade é janela aberta sem necessidade.",
       "VPN, rede privada virtual, cria um túnel criptografado entre seu aparelho e um servidor da VPN. Tudo que você envia viaja embaralhado até lá, e só de lá sai pra internet — pra rede local (a cafeteria, o hotel), você só está falando com um servidor, sem revelar quais sites visita nem o conteúdo. Ela também faz os sites enxergarem o IP do servidor da VPN, não o seu. Mas atenção ao mito: VPN não te deixa invisível nem imune a golpe — se você digitar sua senha num site falso, a VPN entrega sua senha pro golpista com toda a criptografia do mundo. Ela protege o caminho, não suas decisões.",
       "Wi-Fi seguro se resume a fechadura boa e chave boa. A fechadura é o padrão de criptografia: WPA3 é o atual, WPA2 ainda é aceitável, WEP é museu — quebra em minutos, fuja. A chave é a senha: longa e difícil de adivinhar, nada de data de nascimento ou o nome da rua, porque quem entra no seu Wi-Fi está dentro da sua rede, perto dos seus aparelhos, e ainda usa sua internet no seu nome. Bônus prático: troque a senha padrão do roteador (admin/admin é a primeira coisa que um invasor testa) e mantenha o firmware atualizado.",
       "Rede pública é onde mora o man-in-the-middle, o 'homem no meio': alguém se posiciona entre você e o site, tentando ler ou alterar a conversa — numa rede aberta, isso é bem mais fácil de tentar. Sua defesa principal já vem de fábrica: HTTPS. Com o cadeado válido, a conversa é criptografada de ponta a ponta entre seu navegador e o site, e o espião no meio vê só dados embaralhados; se ele tentar se passar pelo site, o certificado não bate e o navegador grita com um aviso — nunca ignore esse aviso em rede pública. Somando: HTTPS sempre, VPN como camada extra em rede estranha, e nada de banco em Wi-Fi aberto se puder usar os dados móveis."
      ]
     },
     "points": [
      "Firewall é o porteiro que filtra por porta e regra: deixa passar o que você pediu, barra conexão estranha tentando entrar sem convite",
      "VPN é um túnel criptografado: seu tráfego sai embaralhado até o servidor da VPN, e a rede local só vê o túnel, não o conteúdo",
      "Wi-Fi seguro = senha forte + WPA2 ou WPA3; rede aberta ou com WEP é convite pra vizinho e invasor usarem sua rede",
      "Em Wi-Fi público, o risco é o man-in-the-middle — alguém no meio espionando ou alterando a conversa; HTTPS com cadeado válido neutraliza isso"
     ],
     "summary": "Firewall decide quem entra e sai filtrando portas, VPN cria um túnel criptografado até outro ponto da rede, e Wi-Fi seguro começa com senha forte e WPA2/WPA3. HTTPS é sua proteção mesmo em rede pública.",
     "title": "Segurança de rede: firewall, VPN e Wi-Fi seguro"
    },
    {
     "id": "redes-de-computadores-diagnostico-ping-traceroute-e-wireshark",
     "lesson": {
      "analogy": "Quando a água não sai da torneira, encanador bom não troca a torneira de cara: ele verifica se tem água na rua, se o registro está aberto, se o cano entupiu no meio. Diagnóstico de rede é igual: testar camada a camada, do mais básico pro mais esperto. Não adianta culpar o site se seu Wi-Fi nem conectou, nem culpar a operadora se o problema é só o DNS. Cada ferramenta responde uma pergunta: ipconfig pergunta 'quem sou eu nesta rede?', ping pergunta 'consigo chegar lá?', traceroute pergunta 'por onde estou indo e onde trava?', e o Wireshark abre o cano e mostra a água passando, pacote por pacote.",
      "answer": "1) Ping num IP público (ex.: 8.8.8.8) e ping pelo nome de um site que funciona: se respondem, a rede dele e o DNS estão ok — o que o YouTube funcionando já sugere. 2) Ping pelo nome do site da faculdade: se o nome nem resolve, é DNS daquele domínio; se resolve mas não responde, o servidor pode estar fora ou bloqueando ICMP (nem todo servidor responde ping, então isso sozinho não condena). 3) Traceroute até o site da faculdade: se o caminho avança bem e só morre perto do destino, o problema está do lado da faculdade ou no trecho final — não na casa dele. Se travar logo nos primeiros saltos, aí sim é a operadora dele.",
      "example": "Caso real de bancada: 'a internet caiu'. Você testa em ordem: Wi-Fi conectado, sinal bom. ipconfig mostra IP 192.168.0.15 e gateway 192.168.0.1 — DHCP ok. Ping 192.168.0.1 responde em 2 ms — rede local ok. Ping 8.8.8.8 responde em 18 ms — internet ok. Ping pelo nome de um site: 'não foi possível encontrar o host'. Conclusão em um minuto: não caiu internet nenhuma, caiu o DNS. Troca o DNS pra 8.8.8.8 ou 1.1.1.1 e tudo volta — sem reiniciar roteador à toa nem ligar pra operadora.",
      "exercise": "Um colega diz: 'o site da faculdade não abre, mas o YouTube funciona'. Monte um roteiro de 3 testes com ping/traceroute pra descobrir se o problema é na rede dele, no caminho ou no site da faculdade.",
      "explain": [
       "O roteiro que resolve a maioria dos casos, nesta ordem: 1) Sinal: o cabo está plugado, o Wi-Fi conectou de verdade, o ícone não está com exclamação? 2) IP: meu aparelho recebeu um IP válido da rede (tipo 192.168.x.x) ou caiu num endereço de emergência 169.254.x.x, que significa 'ninguém me deu endereço'? 3) Gateway: consigo alcançar o roteador? 4) Internet: consigo alcançar um IP público lá fora? 5) DNS: consigo traduzir nome pra IP? 6) Site: o serviço específico responde? A primeira camada que falhar é onde está o problema — tudo acima dela falha junto, e não adianta mexer lá em cima.",
       "Ping é a ferramenta do 'tá aí?': ele manda pacotes ICMP de eco e espera a resposta, mostrando o tempo em milissegundos e quantos se perderam. O truque é escolher o alvo certo. Ping no gateway (ex.: ping 192.168.0.1): testa só sua rede local — se isso falha, o problema está dentro de casa. Ping num IP público conhecido (ex.: ping 8.8.8.8): testa sua saída pra internet sem depender de DNS. Ping num nome (ex.: ping um site pelo nome): testa internet + DNS juntos. Se o ping no IP funciona e no nome falha, você já sabe: é DNS, não é a conexão. Diagnóstico por eliminação, igual médico bom.",
       "Traceroute mostra o caminho: ele lista cada roteador (salto) entre você e o destino, com o tempo até cada um. No Windows o comando é tracert; no Linux e Mac, traceroute. A leitura é: tempos baixos nos primeiros saltos (sua casa, sua operadora) e um salto específico onde o tempo explode ou as respostas somem — ali mora o congestionamento ou a falha. Se os primeiros saltos já estão ruins, o problema é perto de você; se só degrada lá longe, é no caminho da operadora ou além. É a diferença entre 'minha internet está lenta' e 'a lentidão começa no terceiro salto, ainda dentro da operadora'.",
       "Pra fechar o kit: ipconfig no Windows (ifconfig ou ip addr no Linux/Mac) mostra sua configuração atual — seu IP, máscara, gateway e, com ipconfig /all, também o DNS. É o primeiro comando quando alguém diz 'não conecta': em dez segundos você vê se a máquina tem endereço válido e pra onde ela acha que é a saída. Já o Wireshark é o microscópio: ele captura os pacotes que passam pela sua placa de rede e mostra cada conversa — pedido DNS saindo, resposta voltando, conexão TCP abrindo, HTTP pedindo a página. É ferramenta de estudo e de investigação fina: quando ping e traceroute dizem 'está tudo bem' mas algo continua estranho, o Wireshark mostra a verdade pacote a pacote."
      ]
     },
     "points": [
      "Roteiro camada a camada: sinal/cabo → tenho IP? → alcanço o gateway? → DNS traduz nome? → o site responde? — ache a primeira camada que falha",
      "Ping manda um 'oi, tá aí?' (ICMP) e mede a resposta em ms; ping no gateway testa sua rede, ping num IP público testa a internet, ping num nome testa também o DNS",
      "Traceroute (tracert no Windows) lista cada roteador do caminho e o tempo até ele, mostrando onde a demora ou a perda começa",
      "ipconfig (Windows) / ifconfig ou ip addr (Linux/Mac) mostra seu IP, máscara e gateway; Wireshark captura os pacotes reais pra ver a conversa acontecendo"
     ],
     "summary": "Diagnosticar rede é testar camada a camada: primeiro o básico (cabo/Wi-Fi), depois IP, depois DNS, depois o site. Ping testa alcance, traceroute mostra o caminho, Wireshark mostra os pacotes de verdade.",
     "title": "Diagnóstico: ping, traceroute e Wireshark"
    }
   ]
  },
  {
   "id": "engenharia-de-software",
   "name": "Engenharia de Software",
   "period": 4,
   "topics": [
    {
     "id": "engenharia-de-software-ciclo-de-vida-do-software",
     "title": "Ciclo de vida do software",
     "summary": "Coleguinha, aqui você entende ciclo de vida do software sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de ciclo de vida do software traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de ciclo de vida do software resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como ciclo de vida do software é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-requisitos-funcionais-e-nao-funcionais",
     "title": "Requisitos funcionais e não funcionais",
     "summary": "Sem medo: requisitos funcionais e não funcionais explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de requisitos funcionais e não funcionais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de requisitos funcionais e não funcionais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como requisitos funcionais e não funcionais é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-metodologias-ageis-scrum-e-kanban",
     "title": "Metodologias ágeis: Scrum e Kanban",
     "summary": "Neste tópico, metodologias ágeis: Scrum e Kanban vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de metodologias ágeis: Scrum e Kanban traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de metodologias ágeis: Scrum e Kanban resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como metodologias ágeis: Scrum e Kanban é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-modelagem-uml",
     "title": "Modelagem UML",
     "summary": "Aqui a gente destrincha modelagem UML passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de modelagem UML traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de modelagem UML resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como modelagem UML é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-arquitetura-de-software-introdutoria",
     "title": "Arquitetura de software introdutória",
     "summary": "arquitetura de software introdutória sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de arquitetura de software introdutória traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de arquitetura de software introdutória resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como arquitetura de software introdutória é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-versionamento-com-git",
     "title": "Versionamento com Git",
     "summary": "Coleguinha, aqui você entende versionamento com Git sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de versionamento com Git traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de versionamento com Git resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como versionamento com Git é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-testes-de-software",
     "title": "Testes de software",
     "summary": "Sem medo: testes de software explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de testes de software traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de testes de software resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como testes de software é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-integracao-e-entrega-continuas",
     "title": "Integração e entrega contínuas",
     "summary": "Neste tópico, integração e entrega contínuas vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de integração e entrega contínuas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de integração e entrega contínuas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como integração e entrega contínuas é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-qualidade-e-metricas",
     "title": "Qualidade e métricas",
     "summary": "Aqui a gente destrincha qualidade e métricas passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de qualidade e métricas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de qualidade e métricas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como qualidade e métricas é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-gestao-de-projetos-de-software",
     "title": "Gestão de projetos de software",
     "summary": "gestão de projetos de software sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de gestão de projetos de software traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de gestão de projetos de software resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como gestão de projetos de software é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "linguagens-formais-e-automatos",
   "name": "Linguagens Formais e Autômatos",
   "period": 4,
   "topics": [
    {
     "id": "linguagens-formais-e-automatos-alfabetos-cadeias-e-linguagens",
     "title": "Alfabetos, cadeias e linguagens",
     "summary": "Coleguinha, aqui você entende alfabetos, cadeias e linguagens sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de alfabetos, cadeias e linguagens traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de alfabetos, cadeias e linguagens resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como alfabetos, cadeias e linguagens é usado em programação, sistemas ou nas próximas disciplinas de Linguagens Formais e Autômatos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "linguagens-formais-e-automatos-automatos-finitos-deterministicos",
     "title": "Autômatos finitos determinísticos",
     "summary": "Sem medo: autômatos finitos determinísticos explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de autômatos finitos determinísticos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de autômatos finitos determinísticos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como autômatos finitos determinísticos é usado em programação, sistemas ou nas próximas disciplinas de Linguagens Formais e Autômatos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "linguagens-formais-e-automatos-automatos-nao-deterministicos",
     "title": "Autômatos não determinísticos",
     "summary": "Neste tópico, autômatos não determinísticos vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de autômatos não determinísticos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de autômatos não determinísticos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como autômatos não determinísticos é usado em programação, sistemas ou nas próximas disciplinas de Linguagens Formais e Autômatos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "linguagens-formais-e-automatos-expressoes-regulares",
     "title": "Expressões regulares",
     "summary": "Aqui a gente destrincha expressões regulares passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de expressões regulares traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de expressões regulares resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como expressões regulares é usado em programação, sistemas ou nas próximas disciplinas de Linguagens Formais e Autômatos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "linguagens-formais-e-automatos-gramaticas-livres-de-contexto",
     "title": "Gramáticas livres de contexto",
     "summary": "gramáticas livres de contexto sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de gramáticas livres de contexto traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de gramáticas livres de contexto resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como gramáticas livres de contexto é usado em programação, sistemas ou nas próximas disciplinas de Linguagens Formais e Autômatos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "linguagens-formais-e-automatos-automatos-de-pilha",
     "title": "Autômatos de pilha",
     "summary": "Coleguinha, aqui você entende autômatos de pilha sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de autômatos de pilha traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de autômatos de pilha resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como autômatos de pilha é usado em programação, sistemas ou nas próximas disciplinas de Linguagens Formais e Autômatos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "linguagens-formais-e-automatos-hierarquia-de-chomsky",
     "title": "Hierarquia de Chomsky",
     "summary": "Sem medo: hierarquia de Chomsky explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de hierarquia de Chomsky traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de hierarquia de Chomsky resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como hierarquia de Chomsky é usado em programação, sistemas ou nas próximas disciplinas de Linguagens Formais e Autômatos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "linguagens-formais-e-automatos-lema-do-bombeamento",
     "title": "Lema do bombeamento",
     "summary": "Neste tópico, lema do bombeamento vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de lema do bombeamento traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de lema do bombeamento resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como lema do bombeamento é usado em programação, sistemas ou nas próximas disciplinas de Linguagens Formais e Autômatos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "linguagens-formais-e-automatos-maquinas-de-turing",
     "title": "Máquinas de Turing",
     "summary": "Aqui a gente destrincha máquinas de Turing passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de máquinas de Turing traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de máquinas de Turing resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como máquinas de Turing é usado em programação, sistemas ou nas próximas disciplinas de Linguagens Formais e Autômatos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "linguagens-formais-e-automatos-decidibilidade-introdutoria",
     "title": "Decidibilidade introdutória",
     "summary": "decidibilidade introdutória sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de decidibilidade introdutória traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de decidibilidade introdutória resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como decidibilidade introdutória é usado em programação, sistemas ou nas próximas disciplinas de Linguagens Formais e Autômatos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "analise-de-algoritmos",
   "name": "Análise de Algoritmos",
   "period": 4,
   "topics": [
    {
     "id": "analise-de-algoritmos-notacao-big-o-omega-e-teta",
     "title": "Notação Big-O, Ômega e Teta",
     "summary": "Coleguinha, aqui você entende notação Big-O, Ômega e Teta sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de notação Big-O, Ômega e Teta traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de notação Big-O, Ômega e Teta resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como notação Big-O, Ômega e Teta é usado em programação, sistemas ou nas próximas disciplinas de Análise de Algoritmos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "analise-de-algoritmos-recorrencias-e-teorema-mestre",
     "title": "Recorrências e teorema mestre",
     "summary": "Sem medo: recorrências e teorema mestre explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de recorrências e teorema mestre traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de recorrências e teorema mestre resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como recorrências e teorema mestre é usado em programação, sistemas ou nas próximas disciplinas de Análise de Algoritmos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "analise-de-algoritmos-dividir-para-conquistar",
     "title": "Dividir para conquistar",
     "summary": "Neste tópico, dividir para conquistar vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de dividir para conquistar traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de dividir para conquistar resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como dividir para conquistar é usado em programação, sistemas ou nas próximas disciplinas de Análise de Algoritmos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "analise-de-algoritmos-ordenacao-avancada-merge-e-quicksort",
     "title": "Ordenação avançada: merge e quicksort",
     "summary": "Aqui a gente destrincha ordenação avançada: merge e quicksort passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de ordenação avançada: merge e quicksort traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de ordenação avançada: merge e quicksort resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como ordenação avançada: merge e quicksort é usado em programação, sistemas ou nas próximas disciplinas de Análise de Algoritmos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "analise-de-algoritmos-algoritmos-gulosos",
     "title": "Algoritmos gulosos",
     "summary": "algoritmos gulosos sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de algoritmos gulosos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de algoritmos gulosos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como algoritmos gulosos é usado em programação, sistemas ou nas próximas disciplinas de Análise de Algoritmos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "analise-de-algoritmos-programacao-dinamica",
     "title": "Programação dinâmica",
     "summary": "Coleguinha, aqui você entende programação dinâmica sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de programação dinâmica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de programação dinâmica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como programação dinâmica é usado em programação, sistemas ou nas próximas disciplinas de Análise de Algoritmos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "analise-de-algoritmos-backtracking",
     "title": "Backtracking",
     "summary": "Sem medo: backtracking explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de backtracking traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de backtracking resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como backtracking é usado em programação, sistemas ou nas próximas disciplinas de Análise de Algoritmos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "analise-de-algoritmos-algoritmos-em-grafos-avancados",
     "title": "Algoritmos em grafos avançados",
     "summary": "Neste tópico, algoritmos em grafos avançados vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de algoritmos em grafos avançados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de algoritmos em grafos avançados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como algoritmos em grafos avançados é usado em programação, sistemas ou nas próximas disciplinas de Análise de Algoritmos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "analise-de-algoritmos-np-completude-introdutoria",
     "title": "NP-completude introdutória",
     "summary": "Aqui a gente destrincha nP-completude introdutória passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de nP-completude introdutória traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de nP-completude introdutória resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como nP-completude introdutória é usado em programação, sistemas ou nas próximas disciplinas de Análise de Algoritmos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "analise-de-algoritmos-heuristicas-e-aproximacoes",
     "title": "Heurísticas e aproximações",
     "summary": "heurísticas e aproximações sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de heurísticas e aproximações traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de heurísticas e aproximações resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como heurísticas e aproximações é usado em programação, sistemas ou nas próximas disciplinas de Análise de Algoritmos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "desenvolvimento-back-end-e-apis",
   "name": "Desenvolvimento Back-End e APIs",
   "period": 4,
   "topics": [
    {
     "id": "desenvolvimento-back-end-e-apis-http-no-servidor",
     "title": "HTTP no servidor",
     "summary": "Coleguinha, aqui você entende hTTP no servidor sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de hTTP no servidor traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de hTTP no servidor resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como hTTP no servidor é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Back-End e APIs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-back-end-e-apis-rest-e-recursos",
     "title": "REST e recursos",
     "summary": "Sem medo: rEST e recursos explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de rEST e recursos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de rEST e recursos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como rEST e recursos é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Back-End e APIs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-back-end-e-apis-apis-com-node-ou-python",
     "title": "APIs com Node ou Python",
     "summary": "Neste tópico, aPIs com Node ou Python vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de aPIs com Node ou Python traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de aPIs com Node ou Python resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como aPIs com Node ou Python é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Back-End e APIs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-back-end-e-apis-autenticacao-e-autorizacao",
     "title": "Autenticação e autorização",
     "summary": "Aqui a gente destrincha autenticação e autorização passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de autenticação e autorização traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de autenticação e autorização resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como autenticação e autorização é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Back-End e APIs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-back-end-e-apis-jwt-e-sessoes",
     "title": "JWT e sessões",
     "summary": "jWT e sessões sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de jWT e sessões traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de jWT e sessões resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como jWT e sessões é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Back-End e APIs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-back-end-e-apis-validacao-e-tratamento-de-erros",
     "title": "Validação e tratamento de erros",
     "summary": "Coleguinha, aqui você entende validação e tratamento de erros sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de validação e tratamento de erros traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de validação e tratamento de erros resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como validação e tratamento de erros é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Back-End e APIs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-back-end-e-apis-orm-e-acesso-a-dados",
     "title": "ORM e acesso a dados",
     "summary": "Sem medo: oRM e acesso a dados explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de oRM e acesso a dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de oRM e acesso a dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como oRM e acesso a dados é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Back-End e APIs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-back-end-e-apis-upload-de-arquivos",
     "title": "Upload de arquivos",
     "summary": "Neste tópico, upload de arquivos vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de upload de arquivos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de upload de arquivos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como upload de arquivos é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Back-End e APIs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-back-end-e-apis-documentacao-de-apis",
     "title": "Documentação de APIs",
     "summary": "Aqui a gente destrincha documentação de APIs passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de documentação de APIs traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de documentação de APIs resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como documentação de APIs é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Back-End e APIs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-back-end-e-apis-deploy-de-back-end",
     "title": "Deploy de back-end",
     "summary": "deploy de back-end sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de deploy de back-end traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de deploy de back-end resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como deploy de back-end é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Back-End e APIs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "redes-avancadas",
   "name": "Redes Avançadas e Sem Fio",
   "period": 5,
   "topics": [
    {
     "id": "redes-avancadas-redes-sem-fio-e-5g",
     "title": "Redes sem fio e 5G",
     "summary": "Coleguinha, aqui você entende redes sem fio e 5G sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de redes sem fio e 5G traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de redes sem fio e 5G resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como redes sem fio e 5G é usado em programação, sistemas ou nas próximas disciplinas de Redes Avançadas e Sem Fio.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "redes-avancadas-sdn-e-redes-programaveis",
     "title": "SDN e redes programáveis",
     "summary": "Sem medo: sDN e redes programáveis explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de sDN e redes programáveis traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sDN e redes programáveis resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sDN e redes programáveis é usado em programação, sistemas ou nas próximas disciplinas de Redes Avançadas e Sem Fio.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "redes-avancadas-protocolos-de-roteamento-avancados",
     "title": "Protocolos de roteamento avançados",
     "summary": "Neste tópico, protocolos de roteamento avançados vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de protocolos de roteamento avançados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de protocolos de roteamento avançados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como protocolos de roteamento avançados é usado em programação, sistemas ou nas próximas disciplinas de Redes Avançadas e Sem Fio.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "redes-avancadas-qualidade-de-servico",
     "title": "Qualidade de serviço",
     "summary": "Aqui a gente destrincha qualidade de serviço passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de qualidade de serviço traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de qualidade de serviço resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como qualidade de serviço é usado em programação, sistemas ou nas próximas disciplinas de Redes Avançadas e Sem Fio.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "redes-avancadas-redes-de-datacenter",
     "title": "Redes de datacenter",
     "summary": "redes de datacenter sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de redes de datacenter traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de redes de datacenter resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como redes de datacenter é usado em programação, sistemas ou nas próximas disciplinas de Redes Avançadas e Sem Fio.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "redes-avancadas-cdn-e-balanceamento-de-carga",
     "title": "CDN e balanceamento de carga",
     "summary": "Coleguinha, aqui você entende cDN e balanceamento de carga sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de cDN e balanceamento de carga traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de cDN e balanceamento de carga resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como cDN e balanceamento de carga é usado em programação, sistemas ou nas próximas disciplinas de Redes Avançadas e Sem Fio.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "redes-avancadas-vpn-e-tuneis",
     "title": "VPN e túneis",
     "summary": "Sem medo: vPN e túneis explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de vPN e túneis traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de vPN e túneis resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como vPN e túneis é usado em programação, sistemas ou nas próximas disciplinas de Redes Avançadas e Sem Fio.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "redes-avancadas-monitoramento-de-redes",
     "title": "Monitoramento de redes",
     "summary": "Neste tópico, monitoramento de redes vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de monitoramento de redes traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de monitoramento de redes resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como monitoramento de redes é usado em programação, sistemas ou nas próximas disciplinas de Redes Avançadas e Sem Fio.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "redes-avancadas-redes-iot",
     "title": "Redes IoT",
     "summary": "Aqui a gente destrincha redes IoT passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de redes IoT traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de redes IoT resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como redes IoT é usado em programação, sistemas ou nas próximas disciplinas de Redes Avançadas e Sem Fio.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "redes-avancadas-tendencias-edge-computing",
     "title": "Tendências: edge computing",
     "summary": "tendências: edge computing sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de tendências: edge computing traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tendências: edge computing resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tendências: edge computing é usado em programação, sistemas ou nas próximas disciplinas de Redes Avançadas e Sem Fio.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "compiladores",
   "name": "Compiladores",
   "period": 5,
   "topics": [
    {
     "id": "compiladores-fases-de-um-compilador",
     "title": "Fases de um compilador",
     "summary": "Coleguinha, aqui você entende fases de um compilador sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de fases de um compilador traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de fases de um compilador resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como fases de um compilador é usado em programação, sistemas ou nas próximas disciplinas de Compiladores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-analise-lexica",
     "title": "Análise léxica",
     "summary": "Sem medo: análise léxica explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de análise léxica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de análise léxica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como análise léxica é usado em programação, sistemas ou nas próximas disciplinas de Compiladores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-analise-sintatica-descendente",
     "title": "Análise sintática descendente",
     "summary": "Neste tópico, análise sintática descendente vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de análise sintática descendente traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de análise sintática descendente resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como análise sintática descendente é usado em programação, sistemas ou nas próximas disciplinas de Compiladores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-analise-sintatica-ascendente",
     "title": "Análise sintática ascendente",
     "summary": "Aqui a gente destrincha análise sintática ascendente passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de análise sintática ascendente traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de análise sintática ascendente resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como análise sintática ascendente é usado em programação, sistemas ou nas próximas disciplinas de Compiladores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-arvore-sintatica-abstrata",
     "title": "Árvore sintática abstrata",
     "summary": "árvore sintática abstrata sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de árvore sintática abstrata traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de árvore sintática abstrata resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como árvore sintática abstrata é usado em programação, sistemas ou nas próximas disciplinas de Compiladores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-analise-semantica",
     "title": "Análise semântica",
     "summary": "Coleguinha, aqui você entende análise semântica sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de análise semântica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de análise semântica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como análise semântica é usado em programação, sistemas ou nas próximas disciplinas de Compiladores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-tabela-de-simbolos",
     "title": "Tabela de símbolos",
     "summary": "Sem medo: tabela de símbolos explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de tabela de símbolos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tabela de símbolos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tabela de símbolos é usado em programação, sistemas ou nas próximas disciplinas de Compiladores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-geracao-de-codigo-intermediario",
     "title": "Geração de código intermediário",
     "summary": "Neste tópico, geração de código intermediário vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de geração de código intermediário traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de geração de código intermediário resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como geração de código intermediário é usado em programação, sistemas ou nas próximas disciplinas de Compiladores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-otimizacao-de-codigo",
     "title": "Otimização de código",
     "summary": "Aqui a gente destrincha otimização de código passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de otimização de código traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de otimização de código resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como otimização de código é usado em programação, sistemas ou nas próximas disciplinas de Compiladores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-interpretadores-e-jit",
     "title": "Interpretadores e JIT",
     "summary": "interpretadores e JIT sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de interpretadores e JIT traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de interpretadores e JIT resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como interpretadores e JIT é usado em programação, sistemas ou nas próximas disciplinas de Compiladores.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "teoria-da-computacao",
   "name": "Teoria da Computação",
   "period": 5,
   "topics": [
    {
     "id": "teoria-da-computacao-modelos-de-computacao",
     "title": "Modelos de computação",
     "summary": "Coleguinha, aqui você entende modelos de computação sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de modelos de computação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de modelos de computação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como modelos de computação é usado em programação, sistemas ou nas próximas disciplinas de Teoria da Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-da-computacao-maquinas-de-turing-universais",
     "title": "Máquinas de Turing universais",
     "summary": "Sem medo: máquinas de Turing universais explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de máquinas de Turing universais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de máquinas de Turing universais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como máquinas de Turing universais é usado em programação, sistemas ou nas próximas disciplinas de Teoria da Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-da-computacao-tese-de-church-turing",
     "title": "Tese de Church-Turing",
     "summary": "Neste tópico, tese de Church-Turing vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de tese de Church-Turing traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tese de Church-Turing resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tese de Church-Turing é usado em programação, sistemas ou nas próximas disciplinas de Teoria da Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-da-computacao-problemas-decidiveis-e-indecidiveis",
     "title": "Problemas decidíveis e indecidíveis",
     "summary": "Aqui a gente destrincha problemas decidíveis e indecidíveis passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de problemas decidíveis e indecidíveis traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de problemas decidíveis e indecidíveis resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como problemas decidíveis e indecidíveis é usado em programação, sistemas ou nas próximas disciplinas de Teoria da Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-da-computacao-problema-da-parada",
     "title": "Problema da parada",
     "summary": "problema da parada sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de problema da parada traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de problema da parada resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como problema da parada é usado em programação, sistemas ou nas próximas disciplinas de Teoria da Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-da-computacao-classes-p-e-np",
     "title": "Classes P e NP",
     "summary": "Coleguinha, aqui você entende classes P e NP sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de classes P e NP traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de classes P e NP resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como classes P e NP é usado em programação, sistemas ou nas próximas disciplinas de Teoria da Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-da-computacao-reducoes-polinomiais",
     "title": "Reduções polinomiais",
     "summary": "Sem medo: reduções polinomiais explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de reduções polinomiais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de reduções polinomiais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como reduções polinomiais é usado em programação, sistemas ou nas próximas disciplinas de Teoria da Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-da-computacao-np-completude",
     "title": "NP-completude",
     "summary": "Neste tópico, nP-completude vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de nP-completude traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de nP-completude resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como nP-completude é usado em programação, sistemas ou nas próximas disciplinas de Teoria da Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-da-computacao-complexidade-de-espaco",
     "title": "Complexidade de espaço",
     "summary": "Aqui a gente destrincha complexidade de espaço passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de complexidade de espaço traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de complexidade de espaço resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como complexidade de espaço é usado em programação, sistemas ou nas próximas disciplinas de Teoria da Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "teoria-da-computacao-computacao-quantica-introdutoria",
     "title": "Computação quântica introdutória",
     "summary": "computação quântica introdutória sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de computação quântica introdutória traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de computação quântica introdutória resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como computação quântica introdutória é usado em programação, sistemas ou nas próximas disciplinas de Teoria da Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "engenharia-de-software-avancada",
   "name": "Engenharia de Software Avançada",
   "period": 5,
   "topics": [
    {
     "id": "engenharia-de-software-avancada-arquiteturas-monolito-e-microsservicos",
     "title": "Arquiteturas: monolito e microsserviços",
     "summary": "Coleguinha, aqui você entende arquiteturas: monolito e microsserviços sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de arquiteturas: monolito e microsserviços traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de arquiteturas: monolito e microsserviços resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como arquiteturas: monolito e microsserviços é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software Avançada.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-avancada-padroes-arquiteturais",
     "title": "Padrões arquiteturais",
     "summary": "Sem medo: padrões arquiteturais explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de padrões arquiteturais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de padrões arquiteturais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como padrões arquiteturais é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software Avançada.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-avancada-domain-driven-design",
     "title": "Domain-Driven Design",
     "summary": "Neste tópico, domain-Driven Design vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de domain-Driven Design traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de domain-Driven Design resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como domain-Driven Design é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software Avançada.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-avancada-refatoracao",
     "title": "Refatoração",
     "summary": "Aqui a gente destrincha refatoração passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de refatoração traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de refatoração resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como refatoração é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software Avançada.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-avancada-code-review-e-boas-praticas",
     "title": "Code review e boas práticas",
     "summary": "code review e boas práticas sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de code review e boas práticas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de code review e boas práticas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como code review e boas práticas é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software Avançada.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-avancada-observabilidade-logs-metricas-e-traces",
     "title": "Observabilidade: logs, métricas e traces",
     "summary": "Coleguinha, aqui você entende observabilidade: logs, métricas e traces sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de observabilidade: logs, métricas e traces traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de observabilidade: logs, métricas e traces resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como observabilidade: logs, métricas e traces é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software Avançada.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-avancada-resiliencia-e-tolerancia-a-falhas",
     "title": "Resiliência e tolerância a falhas",
     "summary": "Sem medo: resiliência e tolerância a falhas explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de resiliência e tolerância a falhas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de resiliência e tolerância a falhas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como resiliência e tolerância a falhas é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software Avançada.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-avancada-seguranca-no-ciclo-de-desenvolvimento",
     "title": "Segurança no ciclo de desenvolvimento",
     "summary": "Neste tópico, segurança no ciclo de desenvolvimento vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de segurança no ciclo de desenvolvimento traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de segurança no ciclo de desenvolvimento resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como segurança no ciclo de desenvolvimento é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software Avançada.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-avancada-produto-e-discovery",
     "title": "Produto e discovery",
     "summary": "Aqui a gente destrincha produto e discovery passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de produto e discovery traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de produto e discovery resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como produto e discovery é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software Avançada.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "engenharia-de-software-avancada-manutencao-e-legado",
     "title": "Manutenção e legado",
     "summary": "manutenção e legado sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de manutenção e legado traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de manutenção e legado resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como manutenção e legado é usado em programação, sistemas ou nas próximas disciplinas de Engenharia de Software Avançada.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "inteligencia-artificial",
   "name": "Inteligência Artificial",
   "period": 5,
   "topics": [
    {
     "id": "inteligencia-artificial-o-que-e-inteligencia-artificial",
     "title": "O que é inteligência artificial",
     "summary": "Coleguinha, aqui você entende o que é inteligência artificial sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de o que é inteligência artificial traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de o que é inteligência artificial resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como o que é inteligência artificial é usado em programação, sistemas ou nas próximas disciplinas de Inteligência Artificial.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "inteligencia-artificial-agentes-inteligentes",
     "title": "Agentes inteligentes",
     "summary": "Sem medo: agentes inteligentes explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de agentes inteligentes traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de agentes inteligentes resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como agentes inteligentes é usado em programação, sistemas ou nas próximas disciplinas de Inteligência Artificial.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "inteligencia-artificial-busca-cega-bfs-e-dfs",
     "title": "Busca cega: BFS e DFS",
     "summary": "Neste tópico, busca cega: BFS e DFS vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de busca cega: BFS e DFS traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de busca cega: BFS e DFS resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como busca cega: BFS e DFS é usado em programação, sistemas ou nas próximas disciplinas de Inteligência Artificial.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "inteligencia-artificial-busca-heuristica-a",
     "title": "Busca heurística: A*",
     "summary": "Aqui a gente destrincha busca heurística: A* passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de busca heurística: A* traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de busca heurística: A* resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como busca heurística: A* é usado em programação, sistemas ou nas próximas disciplinas de Inteligência Artificial.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "inteligencia-artificial-jogos-e-minimax",
     "title": "Jogos e minimax",
     "summary": "jogos e minimax sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de jogos e minimax traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de jogos e minimax resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como jogos e minimax é usado em programação, sistemas ou nas próximas disciplinas de Inteligência Artificial.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "inteligencia-artificial-representacao-de-conhecimento",
     "title": "Representação de conhecimento",
     "summary": "Coleguinha, aqui você entende representação de conhecimento sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de representação de conhecimento traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de representação de conhecimento resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como representação de conhecimento é usado em programação, sistemas ou nas próximas disciplinas de Inteligência Artificial.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "inteligencia-artificial-sistemas-especialistas",
     "title": "Sistemas especialistas",
     "summary": "Sem medo: sistemas especialistas explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de sistemas especialistas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sistemas especialistas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sistemas especialistas é usado em programação, sistemas ou nas próximas disciplinas de Inteligência Artificial.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "inteligencia-artificial-planejamento-automatizado",
     "title": "Planejamento automatizado",
     "summary": "Neste tópico, planejamento automatizado vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de planejamento automatizado traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de planejamento automatizado resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como planejamento automatizado é usado em programação, sistemas ou nas próximas disciplinas de Inteligência Artificial.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "inteligencia-artificial-ia-simbolica-versus-aprendizado",
     "title": "IA simbólica versus aprendizado",
     "summary": "Aqui a gente destrincha iA simbólica versus aprendizado passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de iA simbólica versus aprendizado traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de iA simbólica versus aprendizado resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como iA simbólica versus aprendizado é usado em programação, sistemas ou nas próximas disciplinas de Inteligência Artificial.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "inteligencia-artificial-etica-e-vieses-em-ia",
     "title": "Ética e vieses em IA",
     "summary": "ética e vieses em IA sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de ética e vieses em IA traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de ética e vieses em IA resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como ética e vieses em IA é usado em programação, sistemas ou nas próximas disciplinas de Inteligência Artificial.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "seguranca-da-informacao",
   "name": "Segurança da Informação",
   "period": 5,
   "topics": [
    {
     "id": "seguranca-da-informacao-pilares-confidencialidade-integridade-e-disponibilidade",
     "title": "Pilares: confidencialidade, integridade e disponibilidade",
     "summary": "Coleguinha, aqui você entende pilares: confidencialidade, integridade e disponibilidade sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de pilares: confidencialidade, integridade e disponibilidade traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de pilares: confidencialidade, integridade e disponibilidade resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como pilares: confidencialidade, integridade e disponibilidade é usado em programação, sistemas ou nas próximas disciplinas de Segurança da Informação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-da-informacao-criptografia-simetrica-e-assimetrica",
     "title": "Criptografia simétrica e assimétrica",
     "summary": "Sem medo: criptografia simétrica e assimétrica explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de criptografia simétrica e assimétrica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de criptografia simétrica e assimétrica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como criptografia simétrica e assimétrica é usado em programação, sistemas ou nas próximas disciplinas de Segurança da Informação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-da-informacao-hash-e-assinaturas-digitais",
     "title": "Hash e assinaturas digitais",
     "summary": "Neste tópico, hash e assinaturas digitais vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de hash e assinaturas digitais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de hash e assinaturas digitais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como hash e assinaturas digitais é usado em programação, sistemas ou nas próximas disciplinas de Segurança da Informação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-da-informacao-autenticacao-e-senhas-seguras",
     "title": "Autenticação e senhas seguras",
     "summary": "Aqui a gente destrincha autenticação e senhas seguras passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de autenticação e senhas seguras traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de autenticação e senhas seguras resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como autenticação e senhas seguras é usado em programação, sistemas ou nas próximas disciplinas de Segurança da Informação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-da-informacao-owasp-top-10",
     "title": "OWASP Top 10",
     "summary": "oWASP Top 10 sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de oWASP Top 10 traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de oWASP Top 10 resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como oWASP Top 10 é usado em programação, sistemas ou nas próximas disciplinas de Segurança da Informação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-da-informacao-injecao-sql-e-xss",
     "title": "Injeção SQL e XSS",
     "summary": "Coleguinha, aqui você entende injeção SQL e XSS sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de injeção SQL e XSS traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de injeção SQL e XSS resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como injeção SQL e XSS é usado em programação, sistemas ou nas próximas disciplinas de Segurança da Informação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-da-informacao-redes-seguras-e-firewalls",
     "title": "Redes seguras e firewalls",
     "summary": "Sem medo: redes seguras e firewalls explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de redes seguras e firewalls traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de redes seguras e firewalls resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como redes seguras e firewalls é usado em programação, sistemas ou nas próximas disciplinas de Segurança da Informação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-da-informacao-malware-e-engenharia-social",
     "title": "Malware e engenharia social",
     "summary": "Neste tópico, malware e engenharia social vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de malware e engenharia social traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de malware e engenharia social resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como malware e engenharia social é usado em programação, sistemas ou nas próximas disciplinas de Segurança da Informação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-da-informacao-lgpd-e-privacidade",
     "title": "LGPD e privacidade",
     "summary": "Aqui a gente destrincha lGPD e privacidade passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de lGPD e privacidade traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de lGPD e privacidade resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como lGPD e privacidade é usado em programação, sistemas ou nas próximas disciplinas de Segurança da Informação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-da-informacao-resposta-a-incidentes",
     "title": "Resposta a incidentes",
     "summary": "resposta a incidentes sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de resposta a incidentes traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de resposta a incidentes resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como resposta a incidentes é usado em programação, sistemas ou nas próximas disciplinas de Segurança da Informação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "desenvolvimento-mobile",
   "name": "Desenvolvimento Mobile",
   "period": 5,
   "topics": [
    {
     "id": "desenvolvimento-mobile-ecossistema-android-e-ios",
     "title": "Ecossistema Android e iOS",
     "summary": "Coleguinha, aqui você entende ecossistema Android e iOS sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de ecossistema Android e iOS traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de ecossistema Android e iOS resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como ecossistema Android e iOS é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Mobile.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-mobile-interfaces-mobile-e-navegacao",
     "title": "Interfaces mobile e navegação",
     "summary": "Sem medo: interfaces mobile e navegação explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de interfaces mobile e navegação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de interfaces mobile e navegação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como interfaces mobile e navegação é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Mobile.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-mobile-estado-e-ciclo-de-vida-de-telas",
     "title": "Estado e ciclo de vida de telas",
     "summary": "Neste tópico, estado e ciclo de vida de telas vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de estado e ciclo de vida de telas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de estado e ciclo de vida de telas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como estado e ciclo de vida de telas é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Mobile.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-mobile-consumo-de-apis-no-mobile",
     "title": "Consumo de APIs no mobile",
     "summary": "Aqui a gente destrincha consumo de APIs no mobile passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de consumo de APIs no mobile traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de consumo de APIs no mobile resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como consumo de APIs no mobile é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Mobile.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-mobile-armazenamento-local",
     "title": "Armazenamento local",
     "summary": "armazenamento local sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de armazenamento local traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de armazenamento local resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como armazenamento local é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Mobile.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-mobile-notificacoes-push",
     "title": "Notificações push",
     "summary": "Coleguinha, aqui você entende notificações push sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de notificações push traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de notificações push resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como notificações push é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Mobile.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-mobile-sensores-e-camera",
     "title": "Sensores e câmera",
     "summary": "Sem medo: sensores e câmera explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de sensores e câmera traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sensores e câmera resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sensores e câmera é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Mobile.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-mobile-publicacao-nas-lojas",
     "title": "Publicação nas lojas",
     "summary": "Neste tópico, publicação nas lojas vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de publicação nas lojas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de publicação nas lojas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como publicação nas lojas é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Mobile.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-mobile-react-native-e-flutter",
     "title": "React Native e Flutter",
     "summary": "Aqui a gente destrincha react Native e Flutter passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de react Native e Flutter traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de react Native e Flutter resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como react Native e Flutter é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Mobile.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "desenvolvimento-mobile-pwa-web-que-vira-app",
     "title": "PWA: web que vira app",
     "summary": "pWA: web que vira app sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de pWA: web que vira app traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de pWA: web que vira app resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como pWA: web que vira app é usado em programação, sistemas ou nas próximas disciplinas de Desenvolvimento Mobile.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "machine-learning",
   "name": "Machine Learning",
   "period": 6,
   "topics": [
    {
     "id": "machine-learning-aprendizado-supervisionado",
     "title": "Aprendizado supervisionado",
     "summary": "Coleguinha, aqui você entende aprendizado supervisionado sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de aprendizado supervisionado traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de aprendizado supervisionado resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como aprendizado supervisionado é usado em programação, sistemas ou nas próximas disciplinas de Machine Learning.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "machine-learning-regressao-linear-e-logistica",
     "title": "Regressão linear e logística",
     "summary": "Sem medo: regressão linear e logística explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de regressão linear e logística traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de regressão linear e logística resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como regressão linear e logística é usado em programação, sistemas ou nas próximas disciplinas de Machine Learning.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "machine-learning-arvores-de-decisao-e-florestas",
     "title": "Árvores de decisão e florestas",
     "summary": "Neste tópico, árvores de decisão e florestas vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de árvores de decisão e florestas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de árvores de decisão e florestas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como árvores de decisão e florestas é usado em programação, sistemas ou nas próximas disciplinas de Machine Learning.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "machine-learning-knn-e-svm",
     "title": "KNN e SVM",
     "summary": "Aqui a gente destrincha kNN e SVM passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de kNN e SVM traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de kNN e SVM resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como kNN e SVM é usado em programação, sistemas ou nas próximas disciplinas de Machine Learning.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "machine-learning-clustering-k-means",
     "title": "Clustering: k-means",
     "summary": "clustering: k-means sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de clustering: k-means traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de clustering: k-means resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como clustering: k-means é usado em programação, sistemas ou nas próximas disciplinas de Machine Learning.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "machine-learning-reducao-de-dimensionalidade-pca",
     "title": "Redução de dimensionalidade: PCA",
     "summary": "Coleguinha, aqui você entende redução de dimensionalidade: PCA sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de redução de dimensionalidade: PCA traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de redução de dimensionalidade: PCA resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como redução de dimensionalidade: PCA é usado em programação, sistemas ou nas próximas disciplinas de Machine Learning.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "machine-learning-avaliacao-acuracia-precisao-e-recall",
     "title": "Avaliação: acurácia, precisão e recall",
     "summary": "Sem medo: avaliação: acurácia, precisão e recall explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de avaliação: acurácia, precisão e recall traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de avaliação: acurácia, precisão e recall resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como avaliação: acurácia, precisão e recall é usado em programação, sistemas ou nas próximas disciplinas de Machine Learning.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "machine-learning-overfitting-e-validacao-cruzada",
     "title": "Overfitting e validação cruzada",
     "summary": "Neste tópico, overfitting e validação cruzada vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de overfitting e validação cruzada traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de overfitting e validação cruzada resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como overfitting e validação cruzada é usado em programação, sistemas ou nas próximas disciplinas de Machine Learning.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "machine-learning-redes-neurais-introdutorias",
     "title": "Redes neurais introdutórias",
     "summary": "Aqui a gente destrincha redes neurais introdutórias passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de redes neurais introdutórias traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de redes neurais introdutórias resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como redes neurais introdutórias é usado em programação, sistemas ou nas próximas disciplinas de Machine Learning.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "machine-learning-mlops-basico",
     "title": "MLOps básico",
     "summary": "mLOps básico sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de mLOps básico traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de mLOps básico resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como mLOps básico é usado em programação, sistemas ou nas próximas disciplinas de Machine Learning.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "computacao-grafica",
   "name": "Computação Gráfica",
   "period": 6,
   "topics": [
    {
     "id": "computacao-grafica-pixels-cores-e-imagens-digitais",
     "title": "Pixels, cores e imagens digitais",
     "summary": "Coleguinha, aqui você entende pixels, cores e imagens digitais sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de pixels, cores e imagens digitais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de pixels, cores e imagens digitais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como pixels, cores e imagens digitais é usado em programação, sistemas ou nas próximas disciplinas de Computação Gráfica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-grafica-transformacoes-2d-e-3d",
     "title": "Transformações 2D e 3D",
     "summary": "Sem medo: transformações 2D e 3D explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de transformações 2D e 3D traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de transformações 2D e 3D resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como transformações 2D e 3D é usado em programação, sistemas ou nas próximas disciplinas de Computação Gráfica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-grafica-projecoes-e-camera-virtual",
     "title": "Projeções e câmera virtual",
     "summary": "Neste tópico, projeções e câmera virtual vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de projeções e câmera virtual traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de projeções e câmera virtual resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como projeções e câmera virtual é usado em programação, sistemas ou nas próximas disciplinas de Computação Gráfica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-grafica-rasterizacao",
     "title": "Rasterização",
     "summary": "Aqui a gente destrincha rasterização passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de rasterização traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de rasterização resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como rasterização é usado em programação, sistemas ou nas próximas disciplinas de Computação Gráfica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-grafica-iluminacao-e-sombreamento",
     "title": "Iluminação e sombreamento",
     "summary": "iluminação e sombreamento sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de iluminação e sombreamento traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de iluminação e sombreamento resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como iluminação e sombreamento é usado em programação, sistemas ou nas próximas disciplinas de Computação Gráfica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-grafica-texturas-e-materiais",
     "title": "Texturas e materiais",
     "summary": "Coleguinha, aqui você entende texturas e materiais sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de texturas e materiais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de texturas e materiais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como texturas e materiais é usado em programação, sistemas ou nas próximas disciplinas de Computação Gráfica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-grafica-modelagem-3d",
     "title": "Modelagem 3D",
     "summary": "Sem medo: modelagem 3D explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de modelagem 3D traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de modelagem 3D resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como modelagem 3D é usado em programação, sistemas ou nas próximas disciplinas de Computação Gráfica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-grafica-shaders-e-gpu",
     "title": "Shaders e GPU",
     "summary": "Neste tópico, shaders e GPU vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de shaders e GPU traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de shaders e GPU resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como shaders e GPU é usado em programação, sistemas ou nas próximas disciplinas de Computação Gráfica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-grafica-animacao-por-computador",
     "title": "Animação por computador",
     "summary": "Aqui a gente destrincha animação por computador passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de animação por computador traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de animação por computador resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como animação por computador é usado em programação, sistemas ou nas próximas disciplinas de Computação Gráfica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-grafica-realidade-virtual-e-aumentada",
     "title": "Realidade virtual e aumentada",
     "summary": "realidade virtual e aumentada sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de realidade virtual e aumentada traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de realidade virtual e aumentada resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como realidade virtual e aumentada é usado em programação, sistemas ou nas próximas disciplinas de Computação Gráfica.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "sistemas-distribuidos",
   "name": "Sistemas Distribuídos",
   "period": 6,
   "topics": [
    {
     "id": "sistemas-distribuidos-conceitos-e-desafios-distribuidos",
     "title": "Conceitos e desafios distribuídos",
     "summary": "Coleguinha, aqui você entende conceitos e desafios distribuídos sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de conceitos e desafios distribuídos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de conceitos e desafios distribuídos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como conceitos e desafios distribuídos é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Distribuídos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-distribuidos-comunicacao-rpc-e-mensageria",
     "title": "Comunicação: RPC e mensageria",
     "summary": "Sem medo: comunicação: RPC e mensageria explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de comunicação: RPC e mensageria traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de comunicação: RPC e mensageria resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como comunicação: RPC e mensageria é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Distribuídos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-distribuidos-relogios-logicos-e-ordenacao",
     "title": "Relógios lógicos e ordenação",
     "summary": "Neste tópico, relógios lógicos e ordenação vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de relógios lógicos e ordenação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de relógios lógicos e ordenação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como relógios lógicos e ordenação é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Distribuídos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-distribuidos-consistencia-e-replicacao",
     "title": "Consistência e replicação",
     "summary": "Aqui a gente destrincha consistência e replicação passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de consistência e replicação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de consistência e replicação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como consistência e replicação é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Distribuídos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-distribuidos-teorema-cap",
     "title": "Teorema CAP",
     "summary": "teorema CAP sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de teorema CAP traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de teorema CAP resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como teorema CAP é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Distribuídos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-distribuidos-consenso-paxos-e-raft",
     "title": "Consenso: Paxos e Raft",
     "summary": "Coleguinha, aqui você entende consenso: Paxos e Raft sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de consenso: Paxos e Raft traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de consenso: Paxos e Raft resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como consenso: Paxos e Raft é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Distribuídos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-distribuidos-transacoes-distribuidas",
     "title": "Transações distribuídas",
     "summary": "Sem medo: transações distribuídas explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de transações distribuídas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de transações distribuídas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como transações distribuídas é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Distribuídos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-distribuidos-microsservicos-e-filas",
     "title": "Microsserviços e filas",
     "summary": "Neste tópico, microsserviços e filas vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de microsserviços e filas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de microsserviços e filas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como microsserviços e filas é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Distribuídos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-distribuidos-escalabilidade-horizontal",
     "title": "Escalabilidade horizontal",
     "summary": "Aqui a gente destrincha escalabilidade horizontal passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de escalabilidade horizontal traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de escalabilidade horizontal resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como escalabilidade horizontal é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Distribuídos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-distribuidos-sistemas-distribuidos-em-nuvem",
     "title": "Sistemas distribuídos em nuvem",
     "summary": "sistemas distribuídos em nuvem sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de sistemas distribuídos em nuvem traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sistemas distribuídos em nuvem resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sistemas distribuídos em nuvem é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Distribuídos.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "interacao-humano-computador",
   "name": "Interação Humano-Computador",
   "period": 6,
   "topics": [
    {
     "id": "interacao-humano-computador-usabilidade-e-experiencia-do-usuario",
     "title": "Usabilidade e experiência do usuário",
     "summary": "Coleguinha, aqui você entende usabilidade e experiência do usuário sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de usabilidade e experiência do usuário traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de usabilidade e experiência do usuário resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como usabilidade e experiência do usuário é usado em programação, sistemas ou nas próximas disciplinas de Interação Humano-Computador.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "interacao-humano-computador-design-centrado-no-usuario",
     "title": "Design centrado no usuário",
     "summary": "Sem medo: design centrado no usuário explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de design centrado no usuário traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de design centrado no usuário resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como design centrado no usuário é usado em programação, sistemas ou nas próximas disciplinas de Interação Humano-Computador.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "interacao-humano-computador-personas-e-jornadas",
     "title": "Personas e jornadas",
     "summary": "Neste tópico, personas e jornadas vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de personas e jornadas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de personas e jornadas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como personas e jornadas é usado em programação, sistemas ou nas próximas disciplinas de Interação Humano-Computador.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "interacao-humano-computador-prototipacao-e-wireframes",
     "title": "Prototipação e wireframes",
     "summary": "Aqui a gente destrincha prototipação e wireframes passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de prototipação e wireframes traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de prototipação e wireframes resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como prototipação e wireframes é usado em programação, sistemas ou nas próximas disciplinas de Interação Humano-Computador.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "interacao-humano-computador-heuristicas-de-nielsen",
     "title": "Heurísticas de Nielsen",
     "summary": "heurísticas de Nielsen sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de heurísticas de Nielsen traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de heurísticas de Nielsen resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como heurísticas de Nielsen é usado em programação, sistemas ou nas próximas disciplinas de Interação Humano-Computador.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "interacao-humano-computador-testes-de-usabilidade",
     "title": "Testes de usabilidade",
     "summary": "Coleguinha, aqui você entende testes de usabilidade sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de testes de usabilidade traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de testes de usabilidade resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como testes de usabilidade é usado em programação, sistemas ou nas próximas disciplinas de Interação Humano-Computador.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "interacao-humano-computador-acessibilidade-e-inclusao",
     "title": "Acessibilidade e inclusão",
     "summary": "Sem medo: acessibilidade e inclusão explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de acessibilidade e inclusão traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de acessibilidade e inclusão resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como acessibilidade e inclusão é usado em programação, sistemas ou nas próximas disciplinas de Interação Humano-Computador.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "interacao-humano-computador-design-de-interfaces-moveis",
     "title": "Design de interfaces móveis",
     "summary": "Neste tópico, design de interfaces móveis vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de design de interfaces móveis traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de design de interfaces móveis resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como design de interfaces móveis é usado em programação, sistemas ou nas próximas disciplinas de Interação Humano-Computador.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "interacao-humano-computador-pesquisa-com-usuarios",
     "title": "Pesquisa com usuários",
     "summary": "Aqui a gente destrincha pesquisa com usuários passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de pesquisa com usuários traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de pesquisa com usuários resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como pesquisa com usuários é usado em programação, sistemas ou nas próximas disciplinas de Interação Humano-Computador.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "interacao-humano-computador-design-systems",
     "title": "Design systems",
     "summary": "design systems sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de design systems traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de design systems resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como design systems é usado em programação, sistemas ou nas próximas disciplinas de Interação Humano-Computador.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "python-para-dados",
   "name": "Python para Dados",
   "period": 6,
   "topics": [
    {
     "id": "python-para-dados-python-essencial-para-dados",
     "title": "Python essencial para dados",
     "summary": "Coleguinha, aqui você entende python essencial para dados sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de python essencial para dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de python essencial para dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como python essencial para dados é usado em programação, sistemas ou nas próximas disciplinas de Python para Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "python-para-dados-numpy-arrays-e-operacoes",
     "title": "NumPy: arrays e operações",
     "summary": "Sem medo: numPy: arrays e operações explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de numPy: arrays e operações traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de numPy: arrays e operações resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como numPy: arrays e operações é usado em programação, sistemas ou nas próximas disciplinas de Python para Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "python-para-dados-pandas-dataframes",
     "title": "Pandas: DataFrames",
     "summary": "Neste tópico, pandas: DataFrames vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de pandas: DataFrames traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de pandas: DataFrames resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como pandas: DataFrames é usado em programação, sistemas ou nas próximas disciplinas de Python para Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "python-para-dados-limpeza-e-tratamento-de-dados",
     "title": "Limpeza e tratamento de dados",
     "summary": "Aqui a gente destrincha limpeza e tratamento de dados passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de limpeza e tratamento de dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de limpeza e tratamento de dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como limpeza e tratamento de dados é usado em programação, sistemas ou nas próximas disciplinas de Python para Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "python-para-dados-visualizacao-com-matplotlib",
     "title": "Visualização com Matplotlib",
     "summary": "visualização com Matplotlib sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de visualização com Matplotlib traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de visualização com Matplotlib resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como visualização com Matplotlib é usado em programação, sistemas ou nas próximas disciplinas de Python para Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "python-para-dados-estatistica-aplicada-em-python",
     "title": "Estatística aplicada em Python",
     "summary": "Coleguinha, aqui você entende estatística aplicada em Python sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de estatística aplicada em Python traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de estatística aplicada em Python resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como estatística aplicada em Python é usado em programação, sistemas ou nas próximas disciplinas de Python para Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "python-para-dados-web-scraping-responsavel",
     "title": "Web scraping responsável",
     "summary": "Sem medo: web scraping responsável explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de web scraping responsável traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de web scraping responsável resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como web scraping responsável é usado em programação, sistemas ou nas próximas disciplinas de Python para Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "python-para-dados-apis-de-dados",
     "title": "APIs de dados",
     "summary": "Neste tópico, aPIs de dados vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de aPIs de dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de aPIs de dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como aPIs de dados é usado em programação, sistemas ou nas próximas disciplinas de Python para Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "python-para-dados-notebooks-e-reprodutibilidade",
     "title": "Notebooks e reprodutibilidade",
     "summary": "Aqui a gente destrincha notebooks e reprodutibilidade passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de notebooks e reprodutibilidade traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de notebooks e reprodutibilidade resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como notebooks e reprodutibilidade é usado em programação, sistemas ou nas próximas disciplinas de Python para Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "python-para-dados-projeto-de-analise-de-dados",
     "title": "Projeto de análise de dados",
     "summary": "projeto de análise de dados sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de projeto de análise de dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de projeto de análise de dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como projeto de análise de dados é usado em programação, sistemas ou nas próximas disciplinas de Python para Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "devops-e-cloud",
   "name": "DevOps e Cloud",
   "period": 6,
   "topics": [
    {
     "id": "devops-e-cloud-cultura-devops",
     "title": "Cultura DevOps",
     "summary": "Coleguinha, aqui você entende cultura DevOps sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de cultura DevOps traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de cultura DevOps resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como cultura DevOps é usado em programação, sistemas ou nas próximas disciplinas de DevOps e Cloud.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "devops-e-cloud-linux-para-desenvolvedores",
     "title": "Linux para desenvolvedores",
     "summary": "Sem medo: linux para desenvolvedores explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de linux para desenvolvedores traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de linux para desenvolvedores resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como linux para desenvolvedores é usado em programação, sistemas ou nas próximas disciplinas de DevOps e Cloud.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "devops-e-cloud-docker-e-containers",
     "title": "Docker e containers",
     "summary": "Neste tópico, docker e containers vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de docker e containers traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de docker e containers resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como docker e containers é usado em programação, sistemas ou nas próximas disciplinas de DevOps e Cloud.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "devops-e-cloud-docker-compose",
     "title": "Docker Compose",
     "summary": "Aqui a gente destrincha docker Compose passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de docker Compose traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de docker Compose resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como docker Compose é usado em programação, sistemas ou nas próximas disciplinas de DevOps e Cloud.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "devops-e-cloud-kubernetes-introdutorio",
     "title": "Kubernetes introdutório",
     "summary": "kubernetes introdutório sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de kubernetes introdutório traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de kubernetes introdutório resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como kubernetes introdutório é usado em programação, sistemas ou nas próximas disciplinas de DevOps e Cloud.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "devops-e-cloud-ci-cd-com-github-actions",
     "title": "CI/CD com GitHub Actions",
     "summary": "Coleguinha, aqui você entende cI/CD com GitHub Actions sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de cI/CD com GitHub Actions traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de cI/CD com GitHub Actions resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como cI/CD com GitHub Actions é usado em programação, sistemas ou nas próximas disciplinas de DevOps e Cloud.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "devops-e-cloud-computacao-em-nuvem-iaas-paas-e-saas",
     "title": "Computação em nuvem: IaaS, PaaS e SaaS",
     "summary": "Sem medo: computação em nuvem: IaaS, PaaS e SaaS explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de computação em nuvem: IaaS, PaaS e SaaS traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de computação em nuvem: IaaS, PaaS e SaaS resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como computação em nuvem: IaaS, PaaS e SaaS é usado em programação, sistemas ou nas próximas disciplinas de DevOps e Cloud.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "devops-e-cloud-infraestrutura-como-codigo",
     "title": "Infraestrutura como código",
     "summary": "Neste tópico, infraestrutura como código vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de infraestrutura como código traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de infraestrutura como código resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como infraestrutura como código é usado em programação, sistemas ou nas próximas disciplinas de DevOps e Cloud.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "devops-e-cloud-monitoramento-e-alertas",
     "title": "Monitoramento e alertas",
     "summary": "Aqui a gente destrincha monitoramento e alertas passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de monitoramento e alertas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de monitoramento e alertas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como monitoramento e alertas é usado em programação, sistemas ou nas próximas disciplinas de DevOps e Cloud.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "devops-e-cloud-custos-e-otimizacao-em-nuvem",
     "title": "Custos e otimização em nuvem",
     "summary": "custos e otimização em nuvem sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de custos e otimização em nuvem traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de custos e otimização em nuvem resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como custos e otimização em nuvem é usado em programação, sistemas ou nas próximas disciplinas de DevOps e Cloud.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "compiladores-e-linguagens",
   "name": "Linguagens de Programação",
   "period": 6,
   "topics": [
    {
     "id": "compiladores-e-linguagens-paradigmas-imperativo-funcional-e-logico",
     "title": "Paradigmas: imperativo, funcional e lógico",
     "summary": "Coleguinha, aqui você entende paradigmas: imperativo, funcional e lógico sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de paradigmas: imperativo, funcional e lógico traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de paradigmas: imperativo, funcional e lógico resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como paradigmas: imperativo, funcional e lógico é usado em programação, sistemas ou nas próximas disciplinas de Linguagens de Programação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-e-linguagens-tipos-e-sistemas-de-tipos",
     "title": "Tipos e sistemas de tipos",
     "summary": "Sem medo: tipos e sistemas de tipos explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de tipos e sistemas de tipos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tipos e sistemas de tipos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tipos e sistemas de tipos é usado em programação, sistemas ou nas próximas disciplinas de Linguagens de Programação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-e-linguagens-escopo-e-tempo-de-vida",
     "title": "Escopo e tempo de vida",
     "summary": "Neste tópico, escopo e tempo de vida vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de escopo e tempo de vida traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de escopo e tempo de vida resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como escopo e tempo de vida é usado em programação, sistemas ou nas próximas disciplinas de Linguagens de Programação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-e-linguagens-funcoes-de-ordem-superior",
     "title": "Funções de ordem superior",
     "summary": "Aqui a gente destrincha funções de ordem superior passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de funções de ordem superior traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de funções de ordem superior resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como funções de ordem superior é usado em programação, sistemas ou nas próximas disciplinas de Linguagens de Programação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-e-linguagens-programacao-funcional-pratica",
     "title": "Programação funcional prática",
     "summary": "programação funcional prática sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de programação funcional prática traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de programação funcional prática resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como programação funcional prática é usado em programação, sistemas ou nas próximas disciplinas de Linguagens de Programação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-e-linguagens-concorrencia-em-linguagens",
     "title": "Concorrência em linguagens",
     "summary": "Coleguinha, aqui você entende concorrência em linguagens sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de concorrência em linguagens traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de concorrência em linguagens resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como concorrência em linguagens é usado em programação, sistemas ou nas próximas disciplinas de Linguagens de Programação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-e-linguagens-gerenciamento-de-memoria-e-gc",
     "title": "Gerenciamento de memória e GC",
     "summary": "Sem medo: gerenciamento de memória e GC explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de gerenciamento de memória e GC traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de gerenciamento de memória e GC resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como gerenciamento de memória e GC é usado em programação, sistemas ou nas próximas disciplinas de Linguagens de Programação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-e-linguagens-metaprogramacao",
     "title": "Metaprogramação",
     "summary": "Neste tópico, metaprogramação vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de metaprogramação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de metaprogramação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como metaprogramação é usado em programação, sistemas ou nas próximas disciplinas de Linguagens de Programação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-e-linguagens-comparando-linguagens-modernas",
     "title": "Comparando linguagens modernas",
     "summary": "Aqui a gente destrincha comparando linguagens modernas passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de comparando linguagens modernas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de comparando linguagens modernas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como comparando linguagens modernas é usado em programação, sistemas ou nas próximas disciplinas de Linguagens de Programação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "compiladores-e-linguagens-criando-uma-mini-linguagem",
     "title": "Criando uma mini linguagem",
     "summary": "criando uma mini linguagem sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de criando uma mini linguagem traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de criando uma mini linguagem resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como criando uma mini linguagem é usado em programação, sistemas ou nas próximas disciplinas de Linguagens de Programação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "ia-generativa-e-llms",
   "name": "IA Generativa e LLMs",
   "period": 7,
   "topics": [
    {
     "id": "ia-generativa-e-llms-o-que-sao-modelos-de-linguagem",
     "title": "O que são modelos de linguagem",
     "summary": "Coleguinha, aqui você entende o que são modelos de linguagem sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de o que são modelos de linguagem traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de o que são modelos de linguagem resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como o que são modelos de linguagem é usado em programação, sistemas ou nas próximas disciplinas de IA Generativa e LLMs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ia-generativa-e-llms-tokens-e-embeddings",
     "title": "Tokens e embeddings",
     "summary": "Sem medo: tokens e embeddings explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de tokens e embeddings traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tokens e embeddings resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tokens e embeddings é usado em programação, sistemas ou nas próximas disciplinas de IA Generativa e LLMs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ia-generativa-e-llms-arquitetura-transformer",
     "title": "Arquitetura Transformer",
     "summary": "Neste tópico, arquitetura Transformer vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de arquitetura Transformer traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de arquitetura Transformer resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como arquitetura Transformer é usado em programação, sistemas ou nas próximas disciplinas de IA Generativa e LLMs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ia-generativa-e-llms-atencao-e-contexto",
     "title": "Atenção e contexto",
     "summary": "Aqui a gente destrincha atenção e contexto passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de atenção e contexto traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de atenção e contexto resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como atenção e contexto é usado em programação, sistemas ou nas próximas disciplinas de IA Generativa e LLMs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ia-generativa-e-llms-treinamento-e-fine-tuning",
     "title": "Treinamento e fine-tuning",
     "summary": "treinamento e fine-tuning sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de treinamento e fine-tuning traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de treinamento e fine-tuning resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como treinamento e fine-tuning é usado em programação, sistemas ou nas próximas disciplinas de IA Generativa e LLMs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ia-generativa-e-llms-prompt-engineering",
     "title": "Prompt engineering",
     "summary": "Coleguinha, aqui você entende prompt engineering sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de prompt engineering traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de prompt engineering resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como prompt engineering é usado em programação, sistemas ou nas próximas disciplinas de IA Generativa e LLMs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ia-generativa-e-llms-rag-busca-aumentada-por-recuperacao",
     "title": "RAG: busca aumentada por recuperação",
     "summary": "Sem medo: rAG: busca aumentada por recuperação explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de rAG: busca aumentada por recuperação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de rAG: busca aumentada por recuperação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como rAG: busca aumentada por recuperação é usado em programação, sistemas ou nas próximas disciplinas de IA Generativa e LLMs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ia-generativa-e-llms-agentes-de-ia-e-ferramentas",
     "title": "Agentes de IA e ferramentas",
     "summary": "Neste tópico, agentes de IA e ferramentas vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de agentes de IA e ferramentas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de agentes de IA e ferramentas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como agentes de IA e ferramentas é usado em programação, sistemas ou nas próximas disciplinas de IA Generativa e LLMs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ia-generativa-e-llms-avaliacao-e-alucinacoes",
     "title": "Avaliação e alucinações",
     "summary": "Aqui a gente destrincha avaliação e alucinações passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de avaliação e alucinações traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de avaliação e alucinações resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como avaliação e alucinações é usado em programação, sistemas ou nas próximas disciplinas de IA Generativa e LLMs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ia-generativa-e-llms-aplicacoes-praticas-com-llms",
     "title": "Aplicações práticas com LLMs",
     "summary": "aplicações práticas com LLMs sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de aplicações práticas com LLMs traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de aplicações práticas com LLMs resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como aplicações práticas com LLMs é usado em programação, sistemas ou nas próximas disciplinas de IA Generativa e LLMs.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "visao-computacional",
   "name": "Visão Computacional",
   "period": 7,
   "topics": [
    {
     "id": "visao-computacional-imagens-e-filtros",
     "title": "Imagens e filtros",
     "summary": "Coleguinha, aqui você entende imagens e filtros sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de imagens e filtros traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de imagens e filtros resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como imagens e filtros é usado em programação, sistemas ou nas próximas disciplinas de Visão Computacional.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "visao-computacional-deteccao-de-bordas",
     "title": "Detecção de bordas",
     "summary": "Sem medo: detecção de bordas explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de detecção de bordas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de detecção de bordas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como detecção de bordas é usado em programação, sistemas ou nas próximas disciplinas de Visão Computacional.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "visao-computacional-segmentacao-de-imagens",
     "title": "Segmentação de imagens",
     "summary": "Neste tópico, segmentação de imagens vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de segmentação de imagens traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de segmentação de imagens resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como segmentação de imagens é usado em programação, sistemas ou nas próximas disciplinas de Visão Computacional.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "visao-computacional-reconhecimento-de-objetos",
     "title": "Reconhecimento de objetos",
     "summary": "Aqui a gente destrincha reconhecimento de objetos passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de reconhecimento de objetos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de reconhecimento de objetos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como reconhecimento de objetos é usado em programação, sistemas ou nas próximas disciplinas de Visão Computacional.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "visao-computacional-redes-convolucionais",
     "title": "Redes convolucionais",
     "summary": "redes convolucionais sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de redes convolucionais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de redes convolucionais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como redes convolucionais é usado em programação, sistemas ou nas próximas disciplinas de Visão Computacional.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "visao-computacional-deteccao-e-rastreamento",
     "title": "Detecção e rastreamento",
     "summary": "Coleguinha, aqui você entende detecção e rastreamento sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de detecção e rastreamento traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de detecção e rastreamento resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como detecção e rastreamento é usado em programação, sistemas ou nas próximas disciplinas de Visão Computacional.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "visao-computacional-reconhecimento-facial-e-privacidade",
     "title": "Reconhecimento facial e privacidade",
     "summary": "Sem medo: reconhecimento facial e privacidade explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de reconhecimento facial e privacidade traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de reconhecimento facial e privacidade resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como reconhecimento facial e privacidade é usado em programação, sistemas ou nas próximas disciplinas de Visão Computacional.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "visao-computacional-ocr-leitura-de-texto-em-imagem",
     "title": "OCR: leitura de texto em imagem",
     "summary": "Neste tópico, oCR: leitura de texto em imagem vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de oCR: leitura de texto em imagem traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de oCR: leitura de texto em imagem resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como oCR: leitura de texto em imagem é usado em programação, sistemas ou nas próximas disciplinas de Visão Computacional.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "visao-computacional-visao-em-tempo-real",
     "title": "Visão em tempo real",
     "summary": "Aqui a gente destrincha visão em tempo real passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de visão em tempo real traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de visão em tempo real resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como visão em tempo real é usado em programação, sistemas ou nas próximas disciplinas de Visão Computacional.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "visao-computacional-aplicacoes-saude-industria-e-acessibilidade",
     "title": "Aplicações: saúde, indústria e acessibilidade",
     "summary": "aplicações: saúde, indústria e acessibilidade sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de aplicações: saúde, indústria e acessibilidade traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de aplicações: saúde, indústria e acessibilidade resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como aplicações: saúde, indústria e acessibilidade é usado em programação, sistemas ou nas próximas disciplinas de Visão Computacional.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "processamento-de-linguagem-natural",
   "name": "Processamento de Linguagem Natural",
   "period": 7,
   "topics": [
    {
     "id": "processamento-de-linguagem-natural-texto-como-dado",
     "title": "Texto como dado",
     "summary": "Coleguinha, aqui você entende texto como dado sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de texto como dado traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de texto como dado resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como texto como dado é usado em programação, sistemas ou nas próximas disciplinas de Processamento de Linguagem Natural.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "processamento-de-linguagem-natural-tokenizacao-e-normalizacao",
     "title": "Tokenização e normalização",
     "summary": "Sem medo: tokenização e normalização explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de tokenização e normalização traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tokenização e normalização resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tokenização e normalização é usado em programação, sistemas ou nas próximas disciplinas de Processamento de Linguagem Natural.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "processamento-de-linguagem-natural-bag-of-words-e-tf-idf",
     "title": "Bag of words e TF-IDF",
     "summary": "Neste tópico, bag of words e TF-IDF vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de bag of words e TF-IDF traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de bag of words e TF-IDF resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como bag of words e TF-IDF é usado em programação, sistemas ou nas próximas disciplinas de Processamento de Linguagem Natural.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "processamento-de-linguagem-natural-classificacao-de-textos",
     "title": "Classificação de textos",
     "summary": "Aqui a gente destrincha classificação de textos passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de classificação de textos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de classificação de textos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como classificação de textos é usado em programação, sistemas ou nas próximas disciplinas de Processamento de Linguagem Natural.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "processamento-de-linguagem-natural-analise-de-sentimentos",
     "title": "Análise de sentimentos",
     "summary": "análise de sentimentos sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de análise de sentimentos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de análise de sentimentos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como análise de sentimentos é usado em programação, sistemas ou nas próximas disciplinas de Processamento de Linguagem Natural.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "processamento-de-linguagem-natural-entidades-nomeadas",
     "title": "Entidades nomeadas",
     "summary": "Coleguinha, aqui você entende entidades nomeadas sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de entidades nomeadas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de entidades nomeadas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como entidades nomeadas é usado em programação, sistemas ou nas próximas disciplinas de Processamento de Linguagem Natural.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "processamento-de-linguagem-natural-modelos-de-linguagem-classicos",
     "title": "Modelos de linguagem clássicos",
     "summary": "Sem medo: modelos de linguagem clássicos explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de modelos de linguagem clássicos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de modelos de linguagem clássicos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como modelos de linguagem clássicos é usado em programação, sistemas ou nas próximas disciplinas de Processamento de Linguagem Natural.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "processamento-de-linguagem-natural-traducao-automatica",
     "title": "Tradução automática",
     "summary": "Neste tópico, tradução automática vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de tradução automática traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tradução automática resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tradução automática é usado em programação, sistemas ou nas próximas disciplinas de Processamento de Linguagem Natural.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "processamento-de-linguagem-natural-chatbots-e-assistentes",
     "title": "Chatbots e assistentes",
     "summary": "Aqui a gente destrincha chatbots e assistentes passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de chatbots e assistentes traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de chatbots e assistentes resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como chatbots e assistentes é usado em programação, sistemas ou nas próximas disciplinas de Processamento de Linguagem Natural.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "processamento-de-linguagem-natural-pln-em-portugues",
     "title": "PLN em português",
     "summary": "pLN em português sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de pLN em português traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de pLN em português resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como pLN em português é usado em programação, sistemas ou nas próximas disciplinas de Processamento de Linguagem Natural.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "ciencia-de-dados",
   "name": "Ciência de Dados",
   "period": 7,
   "topics": [
    {
     "id": "ciencia-de-dados-o-ciclo-da-ciencia-de-dados",
     "title": "O ciclo da ciência de dados",
     "summary": "Coleguinha, aqui você entende o ciclo da ciência de dados sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de o ciclo da ciência de dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de o ciclo da ciência de dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como o ciclo da ciência de dados é usado em programação, sistemas ou nas próximas disciplinas de Ciência de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ciencia-de-dados-perguntas-e-hipoteses",
     "title": "Perguntas e hipóteses",
     "summary": "Sem medo: perguntas e hipóteses explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de perguntas e hipóteses traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de perguntas e hipóteses resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como perguntas e hipóteses é usado em programação, sistemas ou nas próximas disciplinas de Ciência de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ciencia-de-dados-coleta-e-qualidade-de-dados",
     "title": "Coleta e qualidade de dados",
     "summary": "Neste tópico, coleta e qualidade de dados vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de coleta e qualidade de dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de coleta e qualidade de dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como coleta e qualidade de dados é usado em programação, sistemas ou nas próximas disciplinas de Ciência de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ciencia-de-dados-analise-exploratoria",
     "title": "Análise exploratória",
     "summary": "Aqui a gente destrincha análise exploratória passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de análise exploratória traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de análise exploratória resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como análise exploratória é usado em programação, sistemas ou nas próximas disciplinas de Ciência de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ciencia-de-dados-storytelling-com-dados",
     "title": "Storytelling com dados",
     "summary": "storytelling com dados sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de storytelling com dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de storytelling com dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como storytelling com dados é usado em programação, sistemas ou nas próximas disciplinas de Ciência de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ciencia-de-dados-dashboards-e-bi",
     "title": "Dashboards e BI",
     "summary": "Coleguinha, aqui você entende dashboards e BI sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de dashboards e BI traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de dashboards e BI resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como dashboards e BI é usado em programação, sistemas ou nas próximas disciplinas de Ciência de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ciencia-de-dados-experimentacao-e-testes-a-b",
     "title": "Experimentação e testes A/B",
     "summary": "Sem medo: experimentação e testes A/B explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de experimentação e testes A/B traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de experimentação e testes A/B resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como experimentação e testes A/B é usado em programação, sistemas ou nas próximas disciplinas de Ciência de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ciencia-de-dados-modelagem-preditiva-aplicada",
     "title": "Modelagem preditiva aplicada",
     "summary": "Neste tópico, modelagem preditiva aplicada vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de modelagem preditiva aplicada traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de modelagem preditiva aplicada resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como modelagem preditiva aplicada é usado em programação, sistemas ou nas próximas disciplinas de Ciência de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ciencia-de-dados-etica-e-privacidade-de-dados",
     "title": "Ética e privacidade de dados",
     "summary": "Aqui a gente destrincha ética e privacidade de dados passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de ética e privacidade de dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de ética e privacidade de dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como ética e privacidade de dados é usado em programação, sistemas ou nas próximas disciplinas de Ciência de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "ciencia-de-dados-portfolio-de-ciencia-de-dados",
     "title": "Portfólio de ciência de dados",
     "summary": "portfólio de ciência de dados sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de portfólio de ciência de dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de portfólio de ciência de dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como portfólio de ciência de dados é usado em programação, sistemas ou nas próximas disciplinas de Ciência de Dados.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "seguranca-ofensiva",
   "name": "Segurança Ofensiva e Testes de Invasão",
   "period": 7,
   "topics": [
    {
     "id": "seguranca-ofensiva-mentalidade-hacker-etica",
     "title": "Mentalidade hacker ética",
     "summary": "Coleguinha, aqui você entende mentalidade hacker ética sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de mentalidade hacker ética traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de mentalidade hacker ética resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como mentalidade hacker ética é usado em programação, sistemas ou nas próximas disciplinas de Segurança Ofensiva e Testes de Invasão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-ofensiva-reconhecimento-e-enumeracao",
     "title": "Reconhecimento e enumeração",
     "summary": "Sem medo: reconhecimento e enumeração explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de reconhecimento e enumeração traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de reconhecimento e enumeração resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como reconhecimento e enumeração é usado em programação, sistemas ou nas próximas disciplinas de Segurança Ofensiva e Testes de Invasão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-ofensiva-vulnerabilidades-web-na-pratica",
     "title": "Vulnerabilidades web na prática",
     "summary": "Neste tópico, vulnerabilidades web na prática vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de vulnerabilidades web na prática traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de vulnerabilidades web na prática resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como vulnerabilidades web na prática é usado em programação, sistemas ou nas próximas disciplinas de Segurança Ofensiva e Testes de Invasão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-ofensiva-exploracao-e-pos-exploracao",
     "title": "Exploração e pós-exploração",
     "summary": "Aqui a gente destrincha exploração e pós-exploração passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de exploração e pós-exploração traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de exploração e pós-exploração resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como exploração e pós-exploração é usado em programação, sistemas ou nas próximas disciplinas de Segurança Ofensiva e Testes de Invasão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-ofensiva-redes-e-pivoting",
     "title": "Redes e pivoting",
     "summary": "redes e pivoting sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de redes e pivoting traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de redes e pivoting resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como redes e pivoting é usado em programação, sistemas ou nas próximas disciplinas de Segurança Ofensiva e Testes de Invasão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-ofensiva-engenharia-social-defensiva",
     "title": "Engenharia social defensiva",
     "summary": "Coleguinha, aqui você entende engenharia social defensiva sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de engenharia social defensiva traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de engenharia social defensiva resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como engenharia social defensiva é usado em programação, sistemas ou nas próximas disciplinas de Segurança Ofensiva e Testes de Invasão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-ofensiva-relatorios-de-pentest",
     "title": "Relatórios de pentest",
     "summary": "Sem medo: relatórios de pentest explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de relatórios de pentest traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de relatórios de pentest resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como relatórios de pentest é usado em programação, sistemas ou nas próximas disciplinas de Segurança Ofensiva e Testes de Invasão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-ofensiva-laboratorios-seguros-de-treino",
     "title": "Laboratórios seguros de treino",
     "summary": "Neste tópico, laboratórios seguros de treino vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de laboratórios seguros de treino traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de laboratórios seguros de treino resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como laboratórios seguros de treino é usado em programação, sistemas ou nas próximas disciplinas de Segurança Ofensiva e Testes de Invasão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-ofensiva-blue-team-e-defesa",
     "title": "Blue team e defesa",
     "summary": "Aqui a gente destrincha blue team e defesa passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de blue team e defesa traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de blue team e defesa resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como blue team e defesa é usado em programação, sistemas ou nas próximas disciplinas de Segurança Ofensiva e Testes de Invasão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "seguranca-ofensiva-carreiras-em-seguranca",
     "title": "Carreiras em segurança",
     "summary": "carreiras em segurança sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de carreiras em segurança traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de carreiras em segurança resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como carreiras em segurança é usado em programação, sistemas ou nas próximas disciplinas de Segurança Ofensiva e Testes de Invasão.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "arquitetura-de-software",
   "name": "Arquitetura de Software",
   "period": 7,
   "topics": [
    {
     "id": "arquitetura-de-software-decisoes-arquiteturais-e-trade-offs",
     "title": "Decisões arquiteturais e trade-offs",
     "summary": "Coleguinha, aqui você entende decisões arquiteturais e trade-offs sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de decisões arquiteturais e trade-offs traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de decisões arquiteturais e trade-offs resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como decisões arquiteturais e trade-offs é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-software-estilos-camadas-hexagonal-e-eventos",
     "title": "Estilos: camadas, hexagonal e eventos",
     "summary": "Sem medo: estilos: camadas, hexagonal e eventos explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de estilos: camadas, hexagonal e eventos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de estilos: camadas, hexagonal e eventos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como estilos: camadas, hexagonal e eventos é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-software-apis-e-contratos",
     "title": "APIs e contratos",
     "summary": "Neste tópico, aPIs e contratos vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de aPIs e contratos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de aPIs e contratos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como aPIs e contratos é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-software-cache-e-performance",
     "title": "Cache e performance",
     "summary": "Aqui a gente destrincha cache e performance passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de cache e performance traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de cache e performance resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como cache e performance é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-software-filas-e-processamento-assincrono",
     "title": "Filas e processamento assíncrono",
     "summary": "filas e processamento assíncrono sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de filas e processamento assíncrono traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de filas e processamento assíncrono resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como filas e processamento assíncrono é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-software-banco-de-dados-na-arquitetura",
     "title": "Banco de dados na arquitetura",
     "summary": "Coleguinha, aqui você entende banco de dados na arquitetura sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de banco de dados na arquitetura traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de banco de dados na arquitetura resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como banco de dados na arquitetura é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-software-escalabilidade-e-disponibilidade",
     "title": "Escalabilidade e disponibilidade",
     "summary": "Sem medo: escalabilidade e disponibilidade explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de escalabilidade e disponibilidade traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de escalabilidade e disponibilidade resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como escalabilidade e disponibilidade é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-software-documentacao-arquitetural-e-adrs",
     "title": "Documentação arquitetural e ADRs",
     "summary": "Neste tópico, documentação arquitetural e ADRs vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de documentação arquitetural e ADRs traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de documentação arquitetural e ADRs resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como documentação arquitetural e ADRs é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-software-migracao-de-legado",
     "title": "Migração de legado",
     "summary": "Aqui a gente destrincha migração de legado passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de migração de legado traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de migração de legado resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como migração de legado é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "arquitetura-de-software-estudos-de-caso-de-sistemas-reais",
     "title": "Estudos de caso de sistemas reais",
     "summary": "estudos de caso de sistemas reais sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de estudos de caso de sistemas reais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de estudos de caso de sistemas reais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como estudos de caso de sistemas reais é usado em programação, sistemas ou nas próximas disciplinas de Arquitetura de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "computacao-paralela",
   "name": "Computação Paralela e de Alto Desempenho",
   "period": 7,
   "topics": [
    {
     "id": "computacao-paralela-paralelismo-versus-concorrencia",
     "title": "Paralelismo versus concorrência",
     "summary": "Coleguinha, aqui você entende paralelismo versus concorrência sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de paralelismo versus concorrência traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de paralelismo versus concorrência resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como paralelismo versus concorrência é usado em programação, sistemas ou nas próximas disciplinas de Computação Paralela e de Alto Desempenho.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-paralela-threads-e-openmp",
     "title": "Threads e OpenMP",
     "summary": "Sem medo: threads e OpenMP explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de threads e OpenMP traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de threads e OpenMP resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como threads e OpenMP é usado em programação, sistemas ou nas próximas disciplinas de Computação Paralela e de Alto Desempenho.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-paralela-processos-e-mpi",
     "title": "Processos e MPI",
     "summary": "Neste tópico, processos e MPI vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de processos e MPI traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de processos e MPI resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como processos e MPI é usado em programação, sistemas ou nas próximas disciplinas de Computação Paralela e de Alto Desempenho.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-paralela-gpu-e-cuda-introdutorio",
     "title": "GPU e CUDA introdutório",
     "summary": "Aqui a gente destrincha gPU e CUDA introdutório passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de gPU e CUDA introdutório traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de gPU e CUDA introdutório resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como gPU e CUDA introdutório é usado em programação, sistemas ou nas próximas disciplinas de Computação Paralela e de Alto Desempenho.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-paralela-lei-de-amdahl",
     "title": "Lei de Amdahl",
     "summary": "lei de Amdahl sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de lei de Amdahl traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de lei de Amdahl resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como lei de Amdahl é usado em programação, sistemas ou nas próximas disciplinas de Computação Paralela e de Alto Desempenho.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-paralela-sincronizacao-e-condicoes-de-corrida",
     "title": "Sincronização e condições de corrida",
     "summary": "Coleguinha, aqui você entende sincronização e condições de corrida sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de sincronização e condições de corrida traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sincronização e condições de corrida resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sincronização e condições de corrida é usado em programação, sistemas ou nas próximas disciplinas de Computação Paralela e de Alto Desempenho.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-paralela-clusters-e-supercomputacao",
     "title": "Clusters e supercomputação",
     "summary": "Sem medo: clusters e supercomputação explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de clusters e supercomputação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de clusters e supercomputação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como clusters e supercomputação é usado em programação, sistemas ou nas próximas disciplinas de Computação Paralela e de Alto Desempenho.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-paralela-big-data-spark-introdutorio",
     "title": "Big data: Spark introdutório",
     "summary": "Neste tópico, big data: Spark introdutório vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de big data: Spark introdutório traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de big data: Spark introdutório resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como big data: Spark introdutório é usado em programação, sistemas ou nas próximas disciplinas de Computação Paralela e de Alto Desempenho.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-paralela-otimizacao-de-performance",
     "title": "Otimização de performance",
     "summary": "Aqui a gente destrincha otimização de performance passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de otimização de performance traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de otimização de performance resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como otimização de performance é usado em programação, sistemas ou nas próximas disciplinas de Computação Paralela e de Alto Desempenho.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "computacao-paralela-computacao-de-alto-desempenho-em-ia",
     "title": "Computação de alto desempenho em IA",
     "summary": "computação de alto desempenho em IA sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de computação de alto desempenho em IA traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de computação de alto desempenho em IA resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como computação de alto desempenho em IA é usado em programação, sistemas ou nas próximas disciplinas de Computação Paralela e de Alto Desempenho.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "metodologia-cientifica-e-tcc",
   "name": "Metodologia Científica e TCC",
   "period": 8,
   "topics": [
    {
     "id": "metodologia-cientifica-e-tcc-metodo-cientifico",
     "title": "Método científico",
     "summary": "Coleguinha, aqui você entende método científico sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de método científico traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de método científico resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como método científico é usado em programação, sistemas ou nas próximas disciplinas de Metodologia Científica e TCC.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodologia-cientifica-e-tcc-revisao-bibliografica",
     "title": "Revisão bibliográfica",
     "summary": "Sem medo: revisão bibliográfica explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de revisão bibliográfica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de revisão bibliográfica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como revisão bibliográfica é usado em programação, sistemas ou nas próximas disciplinas de Metodologia Científica e TCC.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodologia-cientifica-e-tcc-pergunta-e-objetivos-de-pesquisa",
     "title": "Pergunta e objetivos de pesquisa",
     "summary": "Neste tópico, pergunta e objetivos de pesquisa vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de pergunta e objetivos de pesquisa traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de pergunta e objetivos de pesquisa resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como pergunta e objetivos de pesquisa é usado em programação, sistemas ou nas próximas disciplinas de Metodologia Científica e TCC.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodologia-cientifica-e-tcc-metodos-quantitativos-e-qualitativos",
     "title": "Métodos quantitativos e qualitativos",
     "summary": "Aqui a gente destrincha métodos quantitativos e qualitativos passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de métodos quantitativos e qualitativos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de métodos quantitativos e qualitativos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como métodos quantitativos e qualitativos é usado em programação, sistemas ou nas próximas disciplinas de Metodologia Científica e TCC.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodologia-cientifica-e-tcc-coleta-e-analise-de-dados",
     "title": "Coleta e análise de dados",
     "summary": "coleta e análise de dados sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de coleta e análise de dados traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de coleta e análise de dados resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como coleta e análise de dados é usado em programação, sistemas ou nas próximas disciplinas de Metodologia Científica e TCC.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodologia-cientifica-e-tcc-escrita-academica",
     "title": "Escrita acadêmica",
     "summary": "Coleguinha, aqui você entende escrita acadêmica sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de escrita acadêmica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de escrita acadêmica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como escrita acadêmica é usado em programação, sistemas ou nas próximas disciplinas de Metodologia Científica e TCC.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodologia-cientifica-e-tcc-citacoes-e-referencias",
     "title": "Citações e referências",
     "summary": "Sem medo: citações e referências explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de citações e referências traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de citações e referências resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como citações e referências é usado em programação, sistemas ou nas próximas disciplinas de Metodologia Científica e TCC.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodologia-cientifica-e-tcc-plagio-e-integridade-academica",
     "title": "Plágio e integridade acadêmica",
     "summary": "Neste tópico, plágio e integridade acadêmica vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de plágio e integridade acadêmica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de plágio e integridade acadêmica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como plágio e integridade acadêmica é usado em programação, sistemas ou nas próximas disciplinas de Metodologia Científica e TCC.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodologia-cientifica-e-tcc-apresentacao-e-defesa",
     "title": "Apresentação e defesa",
     "summary": "Aqui a gente destrincha apresentação e defesa passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de apresentação e defesa traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de apresentação e defesa resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como apresentação e defesa é usado em programação, sistemas ou nas próximas disciplinas de Metodologia Científica e TCC.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "metodologia-cientifica-e-tcc-publicacao-cientifica",
     "title": "Publicação científica",
     "summary": "publicação científica sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de publicação científica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de publicação científica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como publicação científica é usado em programação, sistemas ou nas próximas disciplinas de Metodologia Científica e TCC.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "empreendedorismo-e-inovacao",
   "name": "Empreendedorismo e Inovação",
   "period": 8,
   "topics": [
    {
     "id": "empreendedorismo-e-inovacao-mentalidade-empreendedora",
     "title": "Mentalidade empreendedora",
     "summary": "Coleguinha, aqui você entende mentalidade empreendedora sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de mentalidade empreendedora traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de mentalidade empreendedora resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como mentalidade empreendedora é usado em programação, sistemas ou nas próximas disciplinas de Empreendedorismo e Inovação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "empreendedorismo-e-inovacao-validacao-de-ideias",
     "title": "Validação de ideias",
     "summary": "Sem medo: validação de ideias explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de validação de ideias traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de validação de ideias resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como validação de ideias é usado em programação, sistemas ou nas próximas disciplinas de Empreendedorismo e Inovação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "empreendedorismo-e-inovacao-modelo-de-negocios-e-canvas",
     "title": "Modelo de negócios e Canvas",
     "summary": "Neste tópico, modelo de negócios e Canvas vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de modelo de negócios e Canvas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de modelo de negócios e Canvas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como modelo de negócios e Canvas é usado em programação, sistemas ou nas próximas disciplinas de Empreendedorismo e Inovação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "empreendedorismo-e-inovacao-mvp-produto-minimo-viavel",
     "title": "MVP: produto mínimo viável",
     "summary": "Aqui a gente destrincha mVP: produto mínimo viável passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de mVP: produto mínimo viável traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de mVP: produto mínimo viável resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como mVP: produto mínimo viável é usado em programação, sistemas ou nas próximas disciplinas de Empreendedorismo e Inovação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "empreendedorismo-e-inovacao-marketing-digital-basico",
     "title": "Marketing digital básico",
     "summary": "marketing digital básico sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de marketing digital básico traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de marketing digital básico resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como marketing digital básico é usado em programação, sistemas ou nas próximas disciplinas de Empreendedorismo e Inovação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "empreendedorismo-e-inovacao-financas-para-startups",
     "title": "Finanças para startups",
     "summary": "Coleguinha, aqui você entende finanças para startups sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de finanças para startups traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de finanças para startups resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como finanças para startups é usado em programação, sistemas ou nas próximas disciplinas de Empreendedorismo e Inovação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "empreendedorismo-e-inovacao-pitch-e-captacao",
     "title": "Pitch e captação",
     "summary": "Sem medo: pitch e captação explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de pitch e captação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de pitch e captação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como pitch e captação é usado em programação, sistemas ou nas próximas disciplinas de Empreendedorismo e Inovação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "empreendedorismo-e-inovacao-freelancer-e-consultoria-em-ti",
     "title": "Freelancer e consultoria em TI",
     "summary": "Neste tópico, freelancer e consultoria em TI vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de freelancer e consultoria em TI traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de freelancer e consultoria em TI resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como freelancer e consultoria em TI é usado em programação, sistemas ou nas próximas disciplinas de Empreendedorismo e Inovação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "empreendedorismo-e-inovacao-produto-digital-e-saas",
     "title": "Produto digital e SaaS",
     "summary": "Aqui a gente destrincha produto digital e SaaS passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de produto digital e SaaS traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de produto digital e SaaS resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como produto digital e SaaS é usado em programação, sistemas ou nas próximas disciplinas de Empreendedorismo e Inovação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "empreendedorismo-e-inovacao-inovacao-e-tendencias-tecnologicas",
     "title": "Inovação e tendências tecnológicas",
     "summary": "inovação e tendências tecnológicas sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de inovação e tendências tecnológicas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de inovação e tendências tecnológicas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como inovação e tendências tecnológicas é usado em programação, sistemas ou nas próximas disciplinas de Empreendedorismo e Inovação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "gestao-de-projetos",
   "name": "Gestão de Projetos de TI",
   "period": 8,
   "topics": [
    {
     "id": "gestao-de-projetos-escopo-prazo-e-custo",
     "title": "Escopo, prazo e custo",
     "summary": "Coleguinha, aqui você entende escopo, prazo e custo sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de escopo, prazo e custo traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de escopo, prazo e custo resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como escopo, prazo e custo é usado em programação, sistemas ou nas próximas disciplinas de Gestão de Projetos de TI.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "gestao-de-projetos-planejamento-e-cronogramas",
     "title": "Planejamento e cronogramas",
     "summary": "Sem medo: planejamento e cronogramas explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de planejamento e cronogramas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de planejamento e cronogramas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como planejamento e cronogramas é usado em programação, sistemas ou nas próximas disciplinas de Gestão de Projetos de TI.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "gestao-de-projetos-gestao-de-riscos",
     "title": "Gestão de riscos",
     "summary": "Neste tópico, gestão de riscos vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de gestão de riscos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de gestão de riscos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como gestão de riscos é usado em programação, sistemas ou nas próximas disciplinas de Gestão de Projetos de TI.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "gestao-de-projetos-stakeholders-e-comunicacao",
     "title": "Stakeholders e comunicação",
     "summary": "Aqui a gente destrincha stakeholders e comunicação passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de stakeholders e comunicação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de stakeholders e comunicação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como stakeholders e comunicação é usado em programação, sistemas ou nas próximas disciplinas de Gestão de Projetos de TI.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "gestao-de-projetos-metodos-ageis-na-gestao",
     "title": "Métodos ágeis na gestão",
     "summary": "métodos ágeis na gestão sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de métodos ágeis na gestão traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de métodos ágeis na gestão resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como métodos ágeis na gestão é usado em programação, sistemas ou nas próximas disciplinas de Gestão de Projetos de TI.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "gestao-de-projetos-indicadores-e-metricas-de-projeto",
     "title": "Indicadores e métricas de projeto",
     "summary": "Coleguinha, aqui você entende indicadores e métricas de projeto sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de indicadores e métricas de projeto traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de indicadores e métricas de projeto resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como indicadores e métricas de projeto é usado em programação, sistemas ou nas próximas disciplinas de Gestão de Projetos de TI.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "gestao-de-projetos-gestao-de-equipes",
     "title": "Gestão de equipes",
     "summary": "Sem medo: gestão de equipes explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de gestão de equipes traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de gestão de equipes resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como gestão de equipes é usado em programação, sistemas ou nas próximas disciplinas de Gestão de Projetos de TI.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "gestao-de-projetos-negociacao-e-conflitos",
     "title": "Negociação e conflitos",
     "summary": "Neste tópico, negociação e conflitos vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de negociação e conflitos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de negociação e conflitos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como negociação e conflitos é usado em programação, sistemas ou nas próximas disciplinas de Gestão de Projetos de TI.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "gestao-de-projetos-ferramentas-de-gestao",
     "title": "Ferramentas de gestão",
     "summary": "Aqui a gente destrincha ferramentas de gestão passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de ferramentas de gestão traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de ferramentas de gestão resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como ferramentas de gestão é usado em programação, sistemas ou nas próximas disciplinas de Gestão de Projetos de TI.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "gestao-de-projetos-carreira-e-lideranca-tecnica",
     "title": "Carreira e liderança técnica",
     "summary": "carreira e liderança técnica sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de carreira e liderança técnica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de carreira e liderança técnica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como carreira e liderança técnica é usado em programação, sistemas ou nas próximas disciplinas de Gestão de Projetos de TI.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "etica-e-legislacao",
   "name": "Ética e Legislação em Computação",
   "period": 8,
   "topics": [
    {
     "id": "etica-e-legislacao-etica-profissional-em-ti",
     "title": "Ética profissional em TI",
     "summary": "Coleguinha, aqui você entende ética profissional em TI sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de ética profissional em TI traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de ética profissional em TI resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como ética profissional em TI é usado em programação, sistemas ou nas próximas disciplinas de Ética e Legislação em Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "etica-e-legislacao-lgpd-na-pratica",
     "title": "LGPD na prática",
     "summary": "Sem medo: lGPD na prática explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de lGPD na prática traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de lGPD na prática resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como lGPD na prática é usado em programação, sistemas ou nas próximas disciplinas de Ética e Legislação em Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "etica-e-legislacao-marco-civil-da-internet",
     "title": "Marco Civil da Internet",
     "summary": "Neste tópico, marco Civil da Internet vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de marco Civil da Internet traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de marco Civil da Internet resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como marco Civil da Internet é usado em programação, sistemas ou nas próximas disciplinas de Ética e Legislação em Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "etica-e-legislacao-direitos-autorais-e-licencas-de-software",
     "title": "Direitos autorais e licenças de software",
     "summary": "Aqui a gente destrincha direitos autorais e licenças de software passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de direitos autorais e licenças de software traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de direitos autorais e licenças de software resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como direitos autorais e licenças de software é usado em programação, sistemas ou nas próximas disciplinas de Ética e Legislação em Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "etica-e-legislacao-propriedade-intelectual",
     "title": "Propriedade intelectual",
     "summary": "propriedade intelectual sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de propriedade intelectual traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de propriedade intelectual resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como propriedade intelectual é usado em programação, sistemas ou nas próximas disciplinas de Ética e Legislação em Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "etica-e-legislacao-crimes-ciberneticos-e-lei",
     "title": "Crimes cibernéticos e lei",
     "summary": "Coleguinha, aqui você entende crimes cibernéticos e lei sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de crimes cibernéticos e lei traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de crimes cibernéticos e lei resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como crimes cibernéticos e lei é usado em programação, sistemas ou nas próximas disciplinas de Ética e Legislação em Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "etica-e-legislacao-responsabilidade-algoritmica",
     "title": "Responsabilidade algorítmica",
     "summary": "Sem medo: responsabilidade algorítmica explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de responsabilidade algorítmica traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de responsabilidade algorítmica resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como responsabilidade algorítmica é usado em programação, sistemas ou nas próximas disciplinas de Ética e Legislação em Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "etica-e-legislacao-acessibilidade-como-direito",
     "title": "Acessibilidade como direito",
     "summary": "Neste tópico, acessibilidade como direito vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de acessibilidade como direito traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de acessibilidade como direito resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como acessibilidade como direito é usado em programação, sistemas ou nas próximas disciplinas de Ética e Legislação em Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "etica-e-legislacao-sustentabilidade-e-tecnologia-verde",
     "title": "Sustentabilidade e tecnologia verde",
     "summary": "Aqui a gente destrincha sustentabilidade e tecnologia verde passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de sustentabilidade e tecnologia verde traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sustentabilidade e tecnologia verde resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sustentabilidade e tecnologia verde é usado em programação, sistemas ou nas próximas disciplinas de Ética e Legislação em Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "etica-e-legislacao-etica-em-inteligencia-artificial",
     "title": "Ética em inteligência artificial",
     "summary": "ética em inteligência artificial sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de ética em inteligência artificial traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de ética em inteligência artificial resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como ética em inteligência artificial é usado em programação, sistemas ou nas próximas disciplinas de Ética e Legislação em Computação.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "topicos-avancados-em-ia",
   "name": "Tópicos Avançados em IA",
   "period": 8,
   "topics": [
    {
     "id": "topicos-avancados-em-ia-aprendizado-por-reforco",
     "title": "Aprendizado por reforço",
     "summary": "Coleguinha, aqui você entende aprendizado por reforço sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de aprendizado por reforço traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de aprendizado por reforço resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como aprendizado por reforço é usado em programação, sistemas ou nas próximas disciplinas de Tópicos Avançados em IA.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "topicos-avancados-em-ia-modelos-generativos-de-imagem",
     "title": "Modelos generativos de imagem",
     "summary": "Sem medo: modelos generativos de imagem explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de modelos generativos de imagem traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de modelos generativos de imagem resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como modelos generativos de imagem é usado em programação, sistemas ou nas próximas disciplinas de Tópicos Avançados em IA.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "topicos-avancados-em-ia-ia-multimodal",
     "title": "IA multimodal",
     "summary": "Neste tópico, iA multimodal vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de iA multimodal traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de iA multimodal resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como iA multimodal é usado em programação, sistemas ou nas próximas disciplinas de Tópicos Avançados em IA.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "topicos-avancados-em-ia-robotica-inteligente",
     "title": "Robótica inteligente",
     "summary": "Aqui a gente destrincha robótica inteligente passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de robótica inteligente traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de robótica inteligente resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como robótica inteligente é usado em programação, sistemas ou nas próximas disciplinas de Tópicos Avançados em IA.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "topicos-avancados-em-ia-ia-na-saude",
     "title": "IA na saúde",
     "summary": "iA na saúde sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de iA na saúde traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de iA na saúde resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como iA na saúde é usado em programação, sistemas ou nas próximas disciplinas de Tópicos Avançados em IA.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "topicos-avancados-em-ia-ia-na-educacao",
     "title": "IA na educação",
     "summary": "Coleguinha, aqui você entende iA na educação sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de iA na educação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de iA na educação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como iA na educação é usado em programação, sistemas ou nas próximas disciplinas de Tópicos Avançados em IA.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "topicos-avancados-em-ia-sistemas-de-recomendacao",
     "title": "Sistemas de recomendação",
     "summary": "Sem medo: sistemas de recomendação explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de sistemas de recomendação traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sistemas de recomendação resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sistemas de recomendação é usado em programação, sistemas ou nas próximas disciplinas de Tópicos Avançados em IA.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "topicos-avancados-em-ia-automl",
     "title": "AutoML",
     "summary": "Neste tópico, autoML vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de autoML traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de autoML resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como autoML é usado em programação, sistemas ou nas próximas disciplinas de Tópicos Avançados em IA.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "topicos-avancados-em-ia-ia-responsavel-e-governanca",
     "title": "IA responsável e governança",
     "summary": "Aqui a gente destrincha iA responsável e governança passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de iA responsável e governança traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de iA responsável e governança resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como iA responsável e governança é usado em programação, sistemas ou nas próximas disciplinas de Tópicos Avançados em IA.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "topicos-avancados-em-ia-fronteiras-da-pesquisa-em-ia",
     "title": "Fronteiras da pesquisa em IA",
     "summary": "fronteiras da pesquisa em IA sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de fronteiras da pesquisa em IA traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de fronteiras da pesquisa em IA resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como fronteiras da pesquisa em IA é usado em programação, sistemas ou nas próximas disciplinas de Tópicos Avançados em IA.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "sistemas-embarcados-e-iot",
   "name": "Sistemas Embarcados e IoT",
   "period": 8,
   "topics": [
    {
     "id": "sistemas-embarcados-e-iot-microcontroladores-arduino-e-esp32",
     "title": "Microcontroladores: Arduino e ESP32",
     "summary": "Coleguinha, aqui você entende microcontroladores: Arduino e ESP32 sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de microcontroladores: Arduino e ESP32 traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de microcontroladores: Arduino e ESP32 resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como microcontroladores: Arduino e ESP32 é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Embarcados e IoT.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-embarcados-e-iot-sensores-e-atuadores",
     "title": "Sensores e atuadores",
     "summary": "Sem medo: sensores e atuadores explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de sensores e atuadores traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de sensores e atuadores resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como sensores e atuadores é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Embarcados e IoT.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-embarcados-e-iot-protocolos-iot-mqtt",
     "title": "Protocolos IoT: MQTT",
     "summary": "Neste tópico, protocolos IoT: MQTT vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de protocolos IoT: MQTT traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de protocolos IoT: MQTT resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como protocolos IoT: MQTT é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Embarcados e IoT.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-embarcados-e-iot-programacao-embarcada-em-c",
     "title": "Programação embarcada em C",
     "summary": "Aqui a gente destrincha programação embarcada em C passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de programação embarcada em C traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de programação embarcada em C resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como programação embarcada em C é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Embarcados e IoT.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-embarcados-e-iot-tempo-real-e-interrupcoes",
     "title": "Tempo real e interrupções",
     "summary": "tempo real e interrupções sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de tempo real e interrupções traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tempo real e interrupções resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tempo real e interrupções é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Embarcados e IoT.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-embarcados-e-iot-conectividade-sem-fio-embarcada",
     "title": "Conectividade sem fio embarcada",
     "summary": "Coleguinha, aqui você entende conectividade sem fio embarcada sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de conectividade sem fio embarcada traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de conectividade sem fio embarcada resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como conectividade sem fio embarcada é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Embarcados e IoT.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-embarcados-e-iot-edge-computing",
     "title": "Edge computing",
     "summary": "Sem medo: edge computing explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de edge computing traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de edge computing resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como edge computing é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Embarcados e IoT.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-embarcados-e-iot-seguranca-em-iot",
     "title": "Segurança em IoT",
     "summary": "Neste tópico, segurança em IoT vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de segurança em IoT traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de segurança em IoT resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como segurança em IoT é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Embarcados e IoT.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-embarcados-e-iot-prototipagem-de-dispositivos",
     "title": "Prototipagem de dispositivos",
     "summary": "Aqui a gente destrincha prototipagem de dispositivos passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de prototipagem de dispositivos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de prototipagem de dispositivos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como prototipagem de dispositivos é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Embarcados e IoT.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "sistemas-embarcados-e-iot-aplicacoes-casa-e-cidade-inteligentes",
     "title": "Aplicações: casa e cidade inteligentes",
     "summary": "aplicações: casa e cidade inteligentes sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de aplicações: casa e cidade inteligentes traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de aplicações: casa e cidade inteligentes resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como aplicações: casa e cidade inteligentes é usado em programação, sistemas ou nas próximas disciplinas de Sistemas Embarcados e IoT.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "testes-e-qualidade-de-software",
   "name": "Testes e Qualidade de Software",
   "period": 8,
   "topics": [
    {
     "id": "testes-e-qualidade-de-software-tipos-de-teste",
     "title": "Tipos de teste",
     "summary": "Coleguinha, aqui você entende tipos de teste sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de tipos de teste traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tipos de teste resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tipos de teste é usado em programação, sistemas ou nas próximas disciplinas de Testes e Qualidade de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "testes-e-qualidade-de-software-testes-unitarios",
     "title": "Testes unitários",
     "summary": "Sem medo: testes unitários explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de testes unitários traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de testes unitários resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como testes unitários é usado em programação, sistemas ou nas próximas disciplinas de Testes e Qualidade de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "testes-e-qualidade-de-software-testes-de-integracao",
     "title": "Testes de integração",
     "summary": "Neste tópico, testes de integração vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de testes de integração traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de testes de integração resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como testes de integração é usado em programação, sistemas ou nas próximas disciplinas de Testes e Qualidade de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "testes-e-qualidade-de-software-testes-end-to-end",
     "title": "Testes end-to-end",
     "summary": "Aqui a gente destrincha testes end-to-end passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de testes end-to-end traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de testes end-to-end resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como testes end-to-end é usado em programação, sistemas ou nas próximas disciplinas de Testes e Qualidade de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "testes-e-qualidade-de-software-tdd-desenvolvimento-guiado-por-testes",
     "title": "TDD: desenvolvimento guiado por testes",
     "summary": "tDD: desenvolvimento guiado por testes sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de tDD: desenvolvimento guiado por testes traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de tDD: desenvolvimento guiado por testes resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como tDD: desenvolvimento guiado por testes é usado em programação, sistemas ou nas próximas disciplinas de Testes e Qualidade de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "testes-e-qualidade-de-software-mocks-e-dubles-de-teste",
     "title": "Mocks e dublês de teste",
     "summary": "Coleguinha, aqui você entende mocks e dublês de teste sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de mocks e dublês de teste traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de mocks e dublês de teste resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como mocks e dublês de teste é usado em programação, sistemas ou nas próximas disciplinas de Testes e Qualidade de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "testes-e-qualidade-de-software-testes-de-performance-e-carga",
     "title": "Testes de performance e carga",
     "summary": "Sem medo: testes de performance e carga explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de testes de performance e carga traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de testes de performance e carga resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como testes de performance e carga é usado em programação, sistemas ou nas próximas disciplinas de Testes e Qualidade de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "testes-e-qualidade-de-software-automacao-de-testes",
     "title": "Automação de testes",
     "summary": "Neste tópico, automação de testes vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de automação de testes traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de automação de testes resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como automação de testes é usado em programação, sistemas ou nas próximas disciplinas de Testes e Qualidade de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "testes-e-qualidade-de-software-cobertura-e-qualidade-de-codigo",
     "title": "Cobertura e qualidade de código",
     "summary": "Aqui a gente destrincha cobertura e qualidade de código passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de cobertura e qualidade de código traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de cobertura e qualidade de código resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como cobertura e qualidade de código é usado em programação, sistemas ou nas próximas disciplinas de Testes e Qualidade de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "testes-e-qualidade-de-software-qa-na-cultura-agil",
     "title": "QA na cultura ágil",
     "summary": "qA na cultura ágil sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de qA na cultura ágil traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de qA na cultura ágil resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como qA na cultura ágil é usado em programação, sistemas ou nas próximas disciplinas de Testes e Qualidade de Software.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  },
  {
   "id": "realidade-virtual-e-jogos",
   "name": "Realidade Virtual e Jogos Digitais",
   "period": 8,
   "topics": [
    {
     "id": "realidade-virtual-e-jogos-fundamentos-de-jogos-digitais",
     "title": "Fundamentos de jogos digitais",
     "summary": "Coleguinha, aqui você entende fundamentos de jogos digitais sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de fundamentos de jogos digitais traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de fundamentos de jogos digitais resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como fundamentos de jogos digitais é usado em programação, sistemas ou nas próximas disciplinas de Realidade Virtual e Jogos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "realidade-virtual-e-jogos-game-design-e-mecanicas",
     "title": "Game design e mecânicas",
     "summary": "Sem medo: game design e mecânicas explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de game design e mecânicas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de game design e mecânicas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como game design e mecânicas é usado em programação, sistemas ou nas próximas disciplinas de Realidade Virtual e Jogos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "realidade-virtual-e-jogos-motores-unity-e-godot",
     "title": "Motores: Unity e Godot",
     "summary": "Neste tópico, motores: Unity e Godot vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de motores: Unity e Godot traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de motores: Unity e Godot resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como motores: Unity e Godot é usado em programação, sistemas ou nas próximas disciplinas de Realidade Virtual e Jogos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "realidade-virtual-e-jogos-fisica-e-colisao-em-jogos",
     "title": "Física e colisão em jogos",
     "summary": "Aqui a gente destrincha física e colisão em jogos passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de física e colisão em jogos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de física e colisão em jogos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como física e colisão em jogos é usado em programação, sistemas ou nas próximas disciplinas de Realidade Virtual e Jogos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "realidade-virtual-e-jogos-inteligencia-artificial-em-jogos",
     "title": "Inteligência artificial em jogos",
     "summary": "inteligência artificial em jogos sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de inteligência artificial em jogos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de inteligência artificial em jogos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como inteligência artificial em jogos é usado em programação, sistemas ou nas próximas disciplinas de Realidade Virtual e Jogos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "realidade-virtual-e-jogos-realidade-virtual-e-aumentada-aplicadas",
     "title": "Realidade virtual e aumentada aplicadas",
     "summary": "Coleguinha, aqui você entende realidade virtual e aumentada aplicadas sem complicação: a ideia central, um exemplo concreto e onde isso aparece na computação.",
     "points": [
      "O que é: a definição de realidade virtual e aumentada aplicadas traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de realidade virtual e aumentada aplicadas resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como realidade virtual e aumentada aplicadas é usado em programação, sistemas ou nas próximas disciplinas de Realidade Virtual e Jogos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "realidade-virtual-e-jogos-audio-e-narrativa-interativa",
     "title": "Áudio e narrativa interativa",
     "summary": "Sem medo: áudio e narrativa interativa explicado em linguagem simples, do exemplo da vida real até o uso em código.",
     "points": [
      "O que é: a definição de áudio e narrativa interativa traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de áudio e narrativa interativa resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como áudio e narrativa interativa é usado em programação, sistemas ou nas próximas disciplinas de Realidade Virtual e Jogos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "realidade-virtual-e-jogos-multiplayer-e-redes-em-jogos",
     "title": "Multiplayer e redes em jogos",
     "summary": "Neste tópico, multiplayer e redes em jogos vira algo concreto — o que é, para que serve e a armadilha que mais derruba iniciante.",
     "points": [
      "O que é: a definição de multiplayer e redes em jogos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de multiplayer e redes em jogos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como multiplayer e redes em jogos é usado em programação, sistemas ou nas próximas disciplinas de Realidade Virtual e Jogos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "realidade-virtual-e-jogos-publicacao-e-monetizacao-de-jogos",
     "title": "Publicação e monetização de jogos",
     "summary": "Aqui a gente destrincha publicação e monetização de jogos passo a passo, ligando a teoria com situações que você já conhece.",
     "points": [
      "O que é: a definição de publicação e monetização de jogos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de publicação e monetização de jogos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como publicação e monetização de jogos é usado em programação, sistemas ou nas próximas disciplinas de Realidade Virtual e Jogos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    },
    {
     "id": "realidade-virtual-e-jogos-portfolio-de-desenvolvedor-de-jogos",
     "title": "Portfólio de desenvolvedor de jogos",
     "summary": "portfólio de desenvolvedor de jogos sem juridiquês matemático: definição traduzida, exemplo resolvido mentalmente e aplicação prática.",
     "points": [
      "O que é: a definição de portfólio de desenvolvedor de jogos traduzida para linguagem simples, sem decorar símbolo antes de entender a ideia.",
      "Exemplo concreto: um caso pequeno de portfólio de desenvolvedor de jogos resolvido passo a passo, do tipo que cai em prova e aparece em código.",
      "Onde aparece: como portfólio de desenvolvedor de jogos é usado em programação, sistemas ou nas próximas disciplinas de Realidade Virtual e Jogos Digitais.",
      "Armadilha comum: o erro que iniciante mais comete neste tópico e como conferir se você caiu nele."
     ]
    }
   ]
  }
 ],
 "currentSubjects": [
  {
   "code": "DGT0279",
   "name": "Matemática e Lógica",
   "class": "9001",
   "mode": "On-line (EAD)",
   "discIds": [
    "matematica-discreta",
    "logica"
   ],
   "note": "Aqui no Coleguinha ela mora em duas casas: Matemática Discreta (conjuntos, contagem, grafos…) e Lógica (proposições, tabela-verdade…). É a base do raciocínio de programador — vai com calma que ela paga o investimento."
  },
  {
   "code": "DGT4924",
   "name": "LabVida em Ciência da Computação 1",
   "class": "9001",
   "mode": "On-line (EAD)",
   "discIds": [
    "labvida-em-ciencia-da-computacao-1"
   ],
   "note": "Matéria nova aqui no app, montada pra ti: rotina de estudante EAD, projeto de vida, carreira e equilíbrio. Mapa prático, sem inventar ementa — o oficial tu confere no portal da Estácio."
  },
  {
   "code": "DGT0288",
   "name": "Introdução à Segurança da Informação",
   "class": "9001",
   "mode": "On-line (EAD)",
   "discIds": [
    "seguranca-da-informacao"
   ],
   "note": "Aqui ela é Segurança da Informação: pilares (confidencialidade, integridade, disponibilidade), criptografia, hash e boas práticas. Começa pelos pilares que o resto encaixa."
  },
  {
   "code": "DGT0232",
   "name": "Introdução a Programação de Computadores",
   "class": "9001",
   "mode": "On-line (EAD)",
   "discIds": [
    "algoritmos-e-programacao-1"
   ],
   "note": "Aqui ela é Algoritmos e Programação 1: algoritmo, variáveis, condicionais, laços e funções. E tem a aba Codar pra praticar direto no celular, sem instalar nada."
  },
  {
   "code": "DGT0284",
   "name": "Fundamentos de Redes de Computadores",
   "class": "9001",
   "mode": "On-line (EAD)",
   "discIds": [
    "redes-de-computadores"
   ],
   "note": "Aqui ela é Redes de Computadores, com aula completa nos 15 tópicos: camadas, IP, TCP/UDP, DNS, HTTP e diagnóstico. Tem até videoaula de TCP/IP na aba Ouvir/Assistir."
  },
  {
   "code": "DGT1334",
   "name": "Computação em Nuvem",
   "class": "9001",
   "mode": "On-line (EAD)",
   "discIds": [
    "devops-e-cloud"
   ],
   "note": "Aqui ela mora em DevOps e Cloud: o que é nuvem, containers, deploy e serviços. É a matéria que conversa direto com teus projetos publicados."
  }
 ],
 "trails": [
  {
   "id": "sobrevivendo-a-matematica-discreta",
   "title": "Sobrevivendo à Matemática Discreta",
   "desc": "O caminho do seu foco atual: conjuntos do zero até indução, na ordem certa, sem pular degrau.",
   "steps": [
    "Matemática Discreta — Conjuntos e subconjuntos",
    "Matemática Discreta — Subconjuntos e conjunto das partes",
    "Matemática Discreta — União, interseção e diferença",
    "Lógica — Proposições e conectivos",
    "Lógica — Tabela-verdade",
    "Matemática Discreta — Relações",
    "Matemática Discreta — Funções",
    "Matemática Discreta — Princípios de contagem",
    "Matemática Discreta — Introdução a grafos",
    "Matemática Discreta — Indução matemática"
   ]
  },
  {
   "id": "programador-do-zero",
   "title": "Programador do zero",
   "desc": "Da primeira variável ao primeiro projeto: a base de programação que sustenta o curso inteiro.",
   "steps": [
    "Algoritmos e Programação 1 — O que é um algoritmo",
    "Algoritmos e Programação 1 — Variáveis e tipos de dados",
    "Algoritmos e Programação 1 — Condicionais: se, senão",
    "Algoritmos e Programação 1 — Laços de repetição",
    "Algoritmos e Programação 1 — Funções e modularização",
    "Algoritmos e Programação 1 — Vetores e listas",
    "Algoritmos e Programação 2 — Recursão",
    "Algoritmos e Programação 2 — Busca linear e binária",
    "Estruturas de Dados — Pilhas",
    "Estruturas de Dados — Conjuntos e mapas (hash)"
   ]
  },
  {
   "id": "web-na-pratica",
   "title": "Web na prática",
   "desc": "Do HTML ao deploy: construir sites e APIs de verdade, na ordem em que um projeto real pede.",
   "steps": [
    "Desenvolvimento Web Front-End — HTML semântico",
    "Desenvolvimento Web Front-End — CSS: seletores e box model",
    "Desenvolvimento Web Front-End — Flexbox e Grid",
    "Desenvolvimento Web Front-End — JavaScript no navegador e DOM",
    "Desenvolvimento Web Front-End — Fetch e consumo de APIs",
    "Desenvolvimento Back-End e APIs — REST e recursos",
    "Desenvolvimento Back-End e APIs — Autenticação e autorização",
    "Banco de Dados — SQL: consultas SELECT",
    "Desenvolvimento Web Front-End — Publicação: hospedagem e domínio"
   ]
  },
  {
   "id": "dados",
   "title": "Dados",
   "desc": "Banco, Python e estatística trabalhando juntos: coletar, limpar, analisar e contar a história dos dados.",
   "steps": [
    "Banco de Dados — Modelo relacional",
    "Banco de Dados — SQL: consultas SELECT",
    "Banco de Dados — JOINs e subconsultas",
    "Python para Dados — Pandas: DataFrames",
    "Python para Dados — Limpeza e tratamento de dados",
    "Probabilidade e Estatística — Estatística descritiva: média, mediana e moda",
    "Python para Dados — Visualização com Matplotlib",
    "Ciência de Dados — Análise exploratória",
    "Ciência de Dados — Storytelling com dados"
   ]
  },
  {
   "id": "inteligencia-artificial",
   "title": "Inteligência Artificial",
   "desc": "A escada da IA: matemática e dados primeiro, depois ML, redes neurais e LLMs — sem pular a base.",
   "steps": [
    "Álgebra Linear — Vetores e operações",
    "Probabilidade e Estatística — Probabilidade condicional e Bayes",
    "Python para Dados — NumPy: arrays e operações",
    "Inteligência Artificial — Busca heurística: A*",
    "Machine Learning — Aprendizado supervisionado",
    "Machine Learning — Árvores de decisão e florestas",
    "Machine Learning — Redes neurais introdutórias",
    "IA Generativa e LLMs — Arquitetura Transformer",
    "IA Generativa e LLMs — Prompt engineering",
    "IA Generativa e LLMs — RAG: busca aumentada por recuperação"
   ]
  },
  {
   "id": "fundamentos-da-faculdade",
   "title": "Fundamentos da faculdade",
   "desc": "O mapa do território: como o computador funciona por dentro e as teorias que sustentam tudo.",
   "steps": [
    "Introdução à Computação — Representação binária",
    "Circuitos Digitais — Portas lógicas",
    "Arquitetura de Computadores — Modelo de von Neumann",
    "Sistemas Operacionais — Processos e estados",
    "Redes de Computadores — Modelo OSI e TCP/IP",
    "Linguagens Formais e Autômatos — Autômatos finitos determinísticos",
    "Compiladores — Fases de um compilador",
    "Teoria da Computação — Problema da parada",
    "Segurança da Informação — OWASP Top 10"
   ]
  },
  {
   "id": "redes-sem-misterio",
   "title": "Redes sem mistério",
   "desc": "Do clique no site até o pacote voltar: camadas do TCP/IP, IP, TCP × UDP, DNS e HTTP, na ordem em que a internet realmente acontece.",
   "steps": [
    "Redes de Computadores — O que acontece quando digito um site",
    "Redes de Computadores — Modelo OSI e TCP/IP: as camadas",
    "Redes de Computadores — Camada física e meios de transmissão",
    "Redes de Computadores — Enlace: Ethernet, Wi-Fi, MAC e switch",
    "Redes de Computadores — Camada de rede: IP, endereçamento e sub-redes",
    "Redes de Computadores — IPv6 e NAT: quando o endereço acaba",
    "Redes de Computadores — Roteamento: o caminho dos pacotes",
    "Redes de Computadores — Camada de transporte: TCP × UDP, portas e handshake",
    "Redes de Computadores — Sockets e cliente-servidor",
    "Redes de Computadores — DNS e DHCP: nomes e endereços automáticos",
    "Redes de Computadores — HTTP e HTTPS: a conversa da web",
    "Redes de Computadores — E-mail, FTP e outros protocolos de aplicação"
   ]
  }
 ],
 "glossary": [
  {
   "term": "Conjunto",
   "def": "Coleção bem definida de objetos (elementos), sem ordem e sem repetição."
  },
  {
   "term": "Elemento",
   "def": "Cada item dentro de um conjunto; x ∈ A significa 'x está dentro de A'."
  },
  {
   "term": "Subconjunto",
   "def": "Conjunto cujos elementos estão todos dentro de outro; A ⊆ B."
  },
  {
   "term": "Conjunto das partes",
   "def": "Conjunto de todos os subconjuntos de A; se |A|=n, tem 2ⁿ elementos."
  },
  {
   "term": "União",
   "def": "A ∪ B: elementos que estão em A ou em B (ou nos dois)."
  },
  {
   "term": "Interseção",
   "def": "A ∩ B: elementos que estão em A e em B ao mesmo tempo."
  },
  {
   "term": "Diferença",
   "def": "A − B: elementos de A que não estão em B."
  },
  {
   "term": "Conjunto vazio",
   "def": "Conjunto sem nenhum elemento, escrito ∅."
  },
  {
   "term": "Produto cartesiano",
   "def": "A × B: todos os pares ordenados (a,b) com a em A e b em B."
  },
  {
   "term": "Relação",
   "def": "Subconjunto de A × B: coleção de pares ligados."
  },
  {
   "term": "Função",
   "def": "Relação em que cada entrada tem exatamente uma saída."
  },
  {
   "term": "Domínio",
   "def": "Conjunto das entradas de uma função."
  },
  {
   "term": "Imagem",
   "def": "Conjunto das saídas que uma função realmente atinge."
  },
  {
   "term": "Cardinalidade",
   "def": "Quantidade de elementos de um conjunto, escrita |A|."
  },
  {
   "term": "Grafo",
   "def": "Vértices ligados por arestas; modela redes, mapas e amizades."
  },
  {
   "term": "Vértice",
   "def": "Cada ponto/nó de um grafo."
  },
  {
   "term": "Aresta",
   "def": "Ligação entre dois vértices de um grafo."
  },
  {
   "term": "Indução matemática",
   "def": "Prova por caso base + passo indutivo, como dominós caindo."
  },
  {
   "term": "Proposição",
   "def": "Frase que é verdadeira ou falsa, sem meio-termo."
  },
  {
   "term": "Tautologia",
   "def": "Proposição sempre verdadeira, em qualquer linha da tabela-verdade."
  },
  {
   "term": "Algoritmo",
   "def": "Receita finita de passos para resolver um problema."
  },
  {
   "term": "Big-O",
   "def": "Notação que descreve como o custo de um algoritmo cresce com a entrada."
  },
  {
   "term": "Recursão",
   "def": "Função que chama a si mesma com um problema menor, até o caso base."
  },
  {
   "term": "Pilha",
   "def": "Estrutura LIFO: o último que entra é o primeiro que sai."
  },
  {
   "term": "Fila",
   "def": "Estrutura FIFO: o primeiro que entra é o primeiro que sai."
  },
  {
   "term": "Hash",
   "def": "Função que transforma uma chave num índice/valor de tamanho fixo."
  },
  {
   "term": "Árvore binária",
   "def": "Estrutura em que cada nó tem no máximo dois filhos."
  },
  {
   "term": "Compilador",
   "def": "Programa que traduz código-fonte para código executável."
  },
  {
   "term": "Sistema operacional",
   "def": "Software que gerencia hardware, processos, memória e arquivos."
  },
  {
   "term": "Processo",
   "def": "Programa em execução, com sua memória e estado."
  },
  {
   "term": "Thread",
   "def": "Linha de execução dentro de um processo; compartilha a memória dele."
  },
  {
   "term": "TCP/IP",
   "def": "Conjunto de protocolos que faz a internet funcionar em camadas."
  },
  {
   "term": "SQL",
   "def": "Linguagem para consultar e manipular bancos de dados relacionais."
  },
  {
   "term": "JOIN",
   "def": "Operação SQL que combina linhas de tabelas relacionadas."
  },
  {
   "term": "API",
   "def": "Contrato de comunicação entre programas; REST é o estilo mais comum na web."
  },
  {
   "term": "JSON",
   "def": "Formato de texto para trocar dados estruturados entre sistemas."
  },
  {
   "term": "Machine learning",
   "def": "Programas que aprendem padrões a partir de dados, sem regras manuais."
  },
  {
   "term": "Overfitting",
   "def": "Modelo que decora o treino e vai mal em dados novos."
  },
  {
   "term": "LLM",
   "def": "Modelo de linguagem grande, treinado para prever e gerar texto."
  },
  {
   "term": "Criptografia",
   "def": "Técnicas para proteger informação transformando-a em código ilegível sem a chave."
  },
  {
   "term": "Camada de rede",
   "def": "A camada do IP: endereça pacotes e escolhe o caminho entre redes diferentes, salto a salto pelos roteadores."
  },
  {
   "term": "Endereço IP",
   "def": "O endereço lógico de um aparelho na rede (ex.: 192.168.0.10); muda conforme a rede, diferente do MAC."
  },
  {
   "term": "Endereço MAC",
   "def": "O endereço físico da placa de rede, usado na rede local (enlace) para entregar quadros entre vizinhos."
  },
  {
   "term": "Porta",
   "def": "Número que identifica qual programa recebe os dados num aparelho: 80 HTTP, 443 HTTPS, 53 DNS, 22 SSH."
  },
  {
   "term": "Socket",
   "def": "A ponta de uma conexão: par endereço IP + porta. É por onde programas conversam pela rede."
  },
  {
   "term": "DNS",
   "def": "A agenda da internet: traduz nomes como exemplo.com para o endereço IP do servidor."
  },
  {
   "term": "HTTP/HTTPS",
   "def": "O protocolo de pedidos e respostas da web; o S é a camada de criptografia (TLS) por cima."
  },
  {
   "term": "Latência (ping)",
   "def": "O tempo de ida e volta de um pacote, em milissegundos. Diferente de largura de banda (Mbps)."
  },
  {
   "term": "NAT",
   "def": "Tradução que deixa vários aparelhos da casa dividirem um único IP público na internet."
  },
  {
   "term": "Roteador",
   "def": "O aparelho que encaminha pacotes entre redes, escolhendo o próximo salto rumo ao destino."
  }
 ],
 "cheats": [
  {
   "title": "Conjuntos — símbolos traduzidos",
   "items": [
    "∈ pertence a (está dentro)",
    "∉ não pertence a (está fora)",
    "⊆ está contido em (é subconjunto)",
    "∪ união (ou)",
    "∩ interseção (e)",
    "A − B diferença (em A, fora de B)",
    "∅ conjunto vazio",
    "|A| quantidade de elementos de A",
    "𝒫(A) conjunto das partes: 2^|A| subconjuntos"
   ]
  },
  {
   "title": "Contagem — qual fórmula uso?",
   "items": [
    "Ordem importa + sem repetir: arranjo n!/(n−k)!",
    "Ordem não importa: combinação C(n,k)=n!/(k!(n−k)!)",
    "Ordenar todos: permutação n!",
    "Escolhas em sequência: multiplica",
    "Alternativas excludentes: soma",
    "Senha com repetição: opções^posições"
   ]
  },
  {
   "title": "Lógica — conectivos",
   "items": [
    "∧ E: só é V se os dois forem V",
    "∨ OU: só é F se os dois forem F",
    "¬ NÃO: inverte o valor",
    "→ SE...ENTÃO: só é F com V→F",
    "↔ SE E SOMENTE SE: V quando iguais",
    "De Morgan: ¬(A∧B)=¬A∨¬B; ¬(A∨B)=¬A∧¬B"
   ]
  },
  {
   "title": "Big-O — do melhor ao pior",
   "items": [
    "O(1) constante: acesso por índice/hash",
    "O(log n): busca binária",
    "O(n): varredura simples",
    "O(n log n): merge/quick sort",
    "O(n²): laços aninhados",
    "O(2ⁿ): subconjuntos/força bruta",
    "O(n!): permutações — só para n bem pequeno"
   ]
  },
  {
   "title": "SQL essencial",
   "items": [
    "SELECT colunas FROM tabela WHERE condição",
    "JOIN ... ON a.id = b.a_id",
    "GROUP BY + COUNT/SUM/AVG",
    "ORDER BY coluna DESC LIMIT 10",
    "INSERT INTO t (a,b) VALUES (1,2)",
    "UPDATE t SET a=1 WHERE id=2 — nunca sem WHERE",
    "DELETE FROM t WHERE id=2 — idem"
   ]
  },
  {
   "title": "Git do dia a dia",
   "items": [
    "git status — o que mudou",
    "git add . && git commit -m 'msg'",
    "git pull antes de começar",
    "git push para enviar",
    "git checkout -b nome — nova branch",
    "git log --oneline — histórico resumido",
    "Commit pequeno e frequente > commit gigante"
   ]
  },
  {
   "title": "HTTP e APIs REST",
   "items": [
    "GET ler · POST criar · PUT/PATCH atualizar · DELETE apagar",
    "200 OK · 201 criado · 400 erro do cliente",
    "401 não autenticado · 403 sem permissão · 404 não existe",
    "500 erro do servidor",
    "JSON é o formato padrão de troca",
    "Token no header Authorization: Bearer ..."
   ]
  },
  {
   "title": "Prova de indução em 3 passos",
   "items": [
    "1. Caso base: prove P(1) (ou P(0))",
    "2. Hipótese: suponha P(k) verdadeira",
    "3. Passo: prove P(k+1) usando a hipótese",
    "Feche dizendo: logo vale para todo n",
    "Soma 1+...+n = n(n+1)/2 é o modelo clássico"
   ]
  }
 ],
 "flashcards": [
  {
   "front": "O que significa x ∈ A?",
   "back": "x pertence a A: x está dentro do conjunto A."
  },
  {
   "front": "Diferença entre ∈ e ⊆?",
   "back": "∈ liga elemento a conjunto (2 ∈ {1,2}); ⊆ liga conjunto a conjunto ({2} ⊆ {1,2})."
  },
  {
   "front": "Quantos subconjuntos tem um conjunto de 5 elementos?",
   "back": "2⁵ = 32."
  },
  {
   "front": "A={1,2,3}, B={3,4}: A ∪ B?",
   "back": "{1,2,3,4}"
  },
  {
   "front": "A={1,2,3}, B={3,4}: A ∩ B?",
   "back": "{3}"
  },
  {
   "front": "O que é uma função injetora?",
   "back": "Entradas diferentes geram saídas diferentes."
  },
  {
   "front": "O que é uma função sobrejetora?",
   "back": "Toda saída do contradomínio é atingida por alguma entrada."
  },
  {
   "front": "Permutação de 4 itens distintos?",
   "back": "4! = 24."
  },
  {
   "front": "C(5,2) vale quanto?",
   "back": "10."
  },
  {
   "front": "Quando a implicação A→B é falsa?",
   "back": "Só quando A é verdadeiro e B é falso."
  },
  {
   "front": "Leis de De Morgan?",
   "back": "¬(A∧B)=¬A∨¬B e ¬(A∨B)=¬A∧¬B."
  },
  {
   "front": "Pilha é LIFO ou FIFO?",
   "back": "LIFO: último a entrar, primeiro a sair."
  },
  {
   "front": "Busca binária tem qual complexidade?",
   "back": "O(log n) — exige lista ordenada."
  },
  {
   "front": "O que é o caso base da recursão?",
   "back": "A condição que para as chamadas e devolve resposta direta."
  },
  {
   "front": "TCP ou UDP para vídeo ao vivo?",
   "back": "UDP: velocidade acima de garantia de entrega."
  },
  {
   "front": "O que o JOIN faz no SQL?",
   "back": "Combina linhas de tabelas usando uma condição de ligação."
  },
  {
   "front": "O que é overfitting?",
   "back": "Modelo decora o treino e falha em dados novos."
  },
  {
   "front": "Passos da indução matemática?",
   "back": "Caso base, hipótese P(k), provar P(k+1)."
  },
  {
   "front": "Grau de um vértice é...?",
   "back": "Quantidade de arestas que encostam nele."
  },
  {
   "front": "O que significa O(n²)?",
   "back": "O custo cresce com o quadrado da entrada (ex.: laços aninhados)."
  },
  {
   "front": "Quais são as 4 camadas do TCP/IP?",
   "back": "Aplicação, transporte, rede (internet) e enlace/física."
  },
  {
   "front": "Qual camada cuida do IP e do roteamento?",
   "back": "A camada de rede: endereça pacotes e escolhe o caminho entre redes."
  },
  {
   "front": "O que o handshake do TCP faz?",
   "back": "SYN → SYN-ACK → ACK: os dois lados confirmam que estão prontos antes de trocar dados."
  },
  {
   "front": "Porta 443 é de quê? E a 53?",
   "back": "443 = HTTPS; 53 = DNS."
  },
  {
   "front": "IP privado × IP público?",
   "back": "Privado vale só dentro da sua rede (ex.: 192.168.x.x); público é o endereço na internet — o NAT traduz entre eles."
  },
  {
   "front": "Ping alto com internet de 500 Mbps: por quê?",
   "back": "Banda é largura do cano; latência é o tempo da viagem. Jogo sente a latência, não só a banda."
  },
  {
   "front": "O que o DNS faz quando você digita um site?",
   "back": "Traduz o nome do site para o IP do servidor, para o navegador saber para onde conectar."
  },
  {
   "front": "Switch × roteador?",
   "back": "Switch entrega quadros dentro da rede local (MAC); roteador encaminha pacotes entre redes (IP)."
  }
 ],
 "materials": [
  {
   "title": "Matemática Discreta",
   "source": "Márcia Rodrigues Notare, Universidade de Caxias do Sul (UCS), jul/2003 — cópia hospedada no SlideShare",
   "type": "apostila/PDF",
   "discipline": "Matemática Discreta / Conjuntos",
   "lang": "pt-BR",
   "url": "https://pt.slideshare.net/slideshow/apostila-matemtica-discreta/22502871",
   "summary": "Apostila completa para o foco atual: teoria dos conjuntos, álgebra de conjuntos (união, interseção, complemento, conjunto das partes), relações, funções, cardinalidade, indução e recorrência. Boa como referência de consulta enquanto estuda Conjuntos."
  },
  {
   "title": "Khan Academy — Matemática 10.º ano, “Desafia-te!” (Lógica e Teoria dos Conjuntos)",
   "source": "Khan Academy",
   "type": "curso/exercícios interativos",
   "discipline": "Matemática Discreta / Conjuntos (também Lógica)",
   "lang": "pt-PT (português europeu, não pt-BR)",
   "url": "https://pt-pt.khanacademy.org/math/10ano/xe7bf8a38a4e84c6a:desafia-te",
   "summary": "Prática guiada de conjuntos — interseção/união, diferença, universo/complementar, subconjunto e operações — com exercícios para fixar depois da teoria. Ideal para treinar o conteúdo das aulas de Conjuntos."
  },
  {
   "title": "Apostila de Lógica Proposicional (Fundamentos Básicos)",
   "source": "Prof. Luiz Gustavo Almeida Martins, Faculdade de Computação, UFU",
   "type": "apostila",
   "discipline": "Lógica",
   "lang": "pt-BR",
   "url": "https://www.facom.ufu.br/~gustavo/Logica/Apostila_LogicaProposicional",
   "summary": "Proposições, conectivos, sintaxe, semântica e tautologia, com exercícios de fixação. Serve como primeira leitura estruturada de lógica proposicional para iniciante."
  },
  {
   "title": "Lógica proposicional · Codex Technomanticus",
   "source": "josenaldo.com.br",
   "type": "artigo",
   "discipline": "Lógica",
   "lang": "pt-BR",
   "url": "https://josenaldo.com.br/codex-technomanticus-site/03-dominios/ciencia/matematica-para-computacao/02---logica-proposicional",
   "summary": "Explica lógica em linguagem acessível ligando ao código: `if`, SQL, leis de De Morgan, implicação/contrapositiva, tabelas-verdade e SAT. Bom para enxergar onde a lógica aparece na programação."
  },
  {
   "title": "O tutorial do Python",
   "source": "documentação oficial do Python (docs.python.org)",
   "type": "documentação/tutorial",
   "discipline": "Programação / Python",
   "lang": "pt-BR",
   "url": "https://docs.python.org/pt-br/3/tutorial/index.html",
   "summary": "Tutorial oficial da linguagem, incluindo estruturas de dados e conjuntos (seção 5.4) — ponte direta com o estudo de Conjuntos. A própria página avisa: é para quem já programa e é novo em Python, não para iniciante absoluto em programação."
  },
  {
   "title": "Estrutura de Dados · Wiki de Estudos",
   "source": "lucasmagrodocs.com.br",
   "type": "artigo/wiki",
   "discipline": "Estruturas de Dados / Algoritmos",
   "lang": "pt-BR",
   "url": "https://www.lucasmagrodocs.com.br/faculdade/segundo-semestre/estrutura-dados",
   "summary": "Revisão rápida com implementações em C: Big-O, vetores, listas encadeadas, pilhas, filas, árvores/BST, hash, grafos (BFS/DFS), busca e ordenação. A página declara ser “base de estudo reconstruída”, sem acesso aos materiais originais da disciplina — usar como mapa de revisão, não como fonte primária."
  },
  {
   "title": "VisuAlgo — visualising data structures and algorithms through animation",
   "source": "Prof. Steven Halim, School of Computing, National University of Singapore (NUS)",
   "type": "ferramenta interativa/curso",
   "discipline": "Estruturas de Dados / Algoritmos",
   "lang": "inglês",
   "url": "https://visualgo.net/en",
   "summary": "24 módulos de animação passo a passo (ordenação, listas, pilhas/filas, heap, BST/AVL, hash, grafos, programação dinâmica) com quiz de treino. Para quando o conceito não forma imagem na cabeça: ver o algoritmo executando."
  },
  {
   "title": "BCC204 — Teoria dos Grafos (Aula 17: caminhos/ciclos hamiltonianos e eulerianos)",
   "source": "Marco Antonio M. Carvalho, Departamento de Computação, UFOP (baseado nas notas do prof. Haroldo Gambini Santos), 30/10/2019",
   "type": "slides/PDF",
   "discipline": "Teoria dos Grafos",
   "lang": "pt-BR",
   "url": "http://www.decom.ufop.br/marco/site_media/uploads/bcc204/17_aula_17.pdf",
   "summary": "Slides universitários sobre grafos hamiltonianos/eulerianos, teoremas de Dirac, Ore e Bondy & Chvátal, com exercícios. Material de disciplina real, bom para estudar grafos no padrão da graduação."
  },
  {
   "title": "Administração de Bancos de Dados — ETE Pernambuco",
   "source": "Profª Luana Cristina, Curso Técnico em Desenvolvimento de Sistemas (80h), 2026.2",
   "type": "página de disciplina/curso",
   "discipline": "Banco de Dados",
   "lang": "pt-BR",
   "url": "https://luanacristina.github.io/aulasETE/ETE/portal/disciplinas/administracao-bancos-dados-postgres.html",
   "summary": "Trilha do zero em PostgreSQL/SQL: DER, normalização até 3FN, DDL/DML e JOINs. Boa porta de entrada prática antes da disciplina formal de BD."
  },
  {
   "title": "Guia para iniciantes em PostgreSQL",
   "source": "DataCamp",
   "type": "artigo/tutorial",
   "discipline": "Banco de Dados",
   "lang": "pt-BR",
   "url": "https://www.datacamp.com/pt/tutorial/beginners-introduction-postgresql",
   "summary": "Tutorial aberto (sem paywall na leitura) das operações CRUD em SQL com PostgreSQL, incluindo uso via Jupyter/Python. Serve para praticar SQL com exemplos guiados."
  },
  {
   "title": "Apostila 13 – Protocolo IP Básico (Teleprocessamento e Redes)",
   "source": "Prof. Marco Antônio C. Câmara, Universidade Católica do Salvador, versão 1.4 (maio/2002)",
   "type": "apostila/PDF (20 págs.)",
   "discipline": "Redes de Computadores",
   "lang": "pt-BR",
   "url": "https://www.profmarcocamara.com.br/TPN/TPN_13.PDF",
   "summary": "Suíte TCP/IP, modelo em camadas vs. OSI, IP/ICMP/TCP/UDP e endereçamento IP. Material antigo (2002), mas os conceitos-base seguem válidos para a primeira leitura de redes."
  },
  {
   "title": "Sistemas Operacionais — Aula 09: Gerenciamento de Processos",
   "source": "Instituto Metrópole Digital (IMD/UFRN), material didático v3.0",
   "type": "apostila/PDF",
   "discipline": "Sistemas Operacionais",
   "lang": "pt-BR",
   "url": "https://imdtec.imd.ufrn.br/assets/download/sistemas-operacionais/09-gerenciamento-de-processos-SISTEMAS-OPERACIONAIS-IMD.pdf",
   "summary": "Pseudoparalelismo, ciclo de vida e estados de processo, escalonamento, deadlock e condição de corrida. A página indica “Todos os Direitos reservados” — apenas linkar/consultar, não redistribuir."
  },
  {
   "title": "Introdução aos Sistemas Operacionais",
   "source": "Maurício F. Magalhães e Eleri Cardozo (FEEC-UNICAMP) e Luís F. Faina (FACOM-UFU), jan/2001",
   "type": "apostila/PDF",
   "discipline": "Sistemas Operacionais",
   "lang": "pt-BR",
   "url": "https://dca.fee.unicamp.br/pub/docs/ea876/so-apst.pdf",
   "summary": "Apostila clássica de fundamentos: processos, concorrência, sistema de arquivos, memória virtual/paginação, E/S, threads e POSIX. Antiga (2001), boa para a base conceitual."
  },
  {
   "title": "Arquitetura e Organização de Computadores — Aula Introdutória (GBC036)",
   "source": "Prof. Daniel D. Abdala, Faculdade de Computação, UFU",
   "type": "slides/PDF",
   "discipline": "Arquitetura de Computadores",
   "lang": "pt-BR",
   "url": "https://www.facom.ufu.br/~abdala/GBC036/GBC036_01.pdf",
   "summary": "Visão da disciplina: pilha de abstrações, modelo von Neumann, ISA, RISC vs. CISC, MIPS32, pipelining e hierarquia de memória, com bibliografia comentada. Serve para entender o mapa da matéria antes de mergulhar."
  },
  {
   "title": "Autômatos e Linguagens Formais",
   "source": "S. C. Coutinho, Universidade Federal do Rio de Janeiro (UFRJ), 2007",
   "type": "livro/apostila/PDF",
   "discipline": "Linguagens Formais / Teoria da Computação",
   "lang": "pt-BR",
   "url": "https://ic.ufrj.br/~collier/e-books/LF.pdf",
   "summary": "Texto completo que começa com “Conjuntos e linguagens” — gancho direto com o foco atual — e segue por autômatos finitos, expressões regulares, gramáticas, autômatos de pilha e máquinas de Turing, com exercícios."
  },
  {
   "title": "Linguagens Formais e Compiladores",
   "source": "Prof. Olinto José Varela Furtado, INE/UFSC",
   "type": "apostila/PDF",
   "discipline": "Linguagens Formais / Compiladores",
   "lang": "pt-BR",
   "url": "http://www.inf.ufsc.br/~ricardo.silveira/INE5317/Apostila/ApostilaINE5317.pdf",
   "summary": "Apostila universitária ligando teoria da computação, linguagens formais, autômatos e gramáticas ao estudo de compiladores. Para a fase em que a teoria encontra a construção de linguagens."
  },
  {
   "title": "Tutoriais — O projeto MDN",
   "source": "MDN Web Docs (Mozilla)",
   "type": "documentação/índice de tutoriais",
   "discipline": "Desenvolvimento Web",
   "lang": "pt-BR",
   "url": "https://developer.mozilla.org/pt-BR/docs/MDN/Tutorials",
   "summary": "Porta de entrada oficial para HTML, CSS e JavaScript (“Iniciando com a Web”, primeiros passos e guia de JS). Referência confiável para consultar enquanto constrói páginas."
  },
  {
   "title": "Início rápido – React",
   "source": "documentação oficial do React",
   "type": "documentação/tutorial",
   "discipline": "Desenvolvimento Web / front-end",
   "lang": "pt-BR",
   "url": "https://pt-br.react.dev/learn",
   "summary": "Tutorial oficial: componentes, JSX, props/estado (`useState`), eventos e listas. Para aprender React pela fonte, sem depender de curso de terceiros."
  },
  {
   "title": "Currículo certificado de desenvolvedor full-stack",
   "source": "freeCodeCamp",
   "type": "curso/certificação gratuita",
   "discipline": "Desenvolvimento Web / full-stack (também Python, BD e back-end/APIs)",
   "lang": "pt-BR (versão em português)",
   "url": "https://www.freecodecamp.org/portuguese/learn/full-stack-developer-v9",
   "summary": "Trilha gratuita com mais de 500 exercícios e certificações encadeadas (web responsivo, JavaScript, front-end, Python, bancos relacionais, back-end/APIs). Login gratuito só para salvar progresso. Boa estrutura de prática contínua."
  },
  {
   "title": "Pro Git (2ª edição, pt-BR)",
   "source": "Scott Chacon e Ben Straub, Apress; hospedado em git-scm.com, licença Creative Commons Attribution Non Commercial Share Alike 3.0",
   "type": "livro/documentação",
   "discipline": "Git / ferramentas de desenvolvimento",
   "lang": "pt-BR",
   "url": "https://git-scm.com/book/pt-br/v2.html",
   "summary": "O livro de referência do Git em português e licença livre: fundamentos, branching, GitHub, ferramentas e internals. Para dominar versionamento desde o início do curso."
  },
  {
   "title": "OWASP Top 10:2025 — Introdução",
   "source": "OWASP Foundation",
   "type": "documentação/artigo",
   "discipline": "Segurança de aplicações web",
   "lang": "pt-BR",
   "url": "https://top10.owasp.org/2025/pt-BR/0x00_2025-Introduction/",
   "summary": "Os 10 riscos mais críticos em aplicações web (controle de acesso quebrado, configuração insegura, injeção etc.). Leitura essencial para construir web já pensando em segurança."
  },
  {
   "title": "Docker 101 Tutorial",
   "source": "Docker (oficial)",
   "type": "tutorial/curso prático",
   "discipline": "DevOps / containers",
   "lang": "inglês",
   "url": "https://www.docker.com/101-tutorial/",
   "summary": "Tutorial oficial mão na massa: construir imagens, rodar containers, volumes, Docker Compose e networking. Requer Docker Desktop ou Docker Labs."
  },
  {
   "title": "Hub de aprendizado de IA",
   "source": "Microsoft Learn",
   "type": "curso/portal de aprendizado",
   "discipline": "Inteligência Artificial",
   "lang": "pt-BR",
   "url": "https://learn.microsoft.com/pt-br/ai/",
   "summary": "Trilhas gratuitas em português por função (desenvolvedor, cientista de dados etc.): introdução à IA, IA generativa, IA responsável e Azure. Bom primeiro mapa do território de IA."
  },
  {
   "title": "Machine Learning Crash Course — Prerequisites and prework",
   "source": "Google for Developers",
   "type": "curso",
   "discipline": "Machine Learning",
   "lang": "inglês",
   "url": "https://developers.google.com/machine-learning/crash-course/prereqs-and-prework",
   "summary": "Curso prático de ML com exercícios em Colab (NumPy, pandas, Keras); esta página lista pré-requisitos (Python, álgebra, estatística) e o preparo recomendado. Para uma fase posterior, quando a base de programação/matemática estiver firme."
  },
  {
   "title": "beecrowd — FAQs sobre problemas (juiz online + fórum)",
   "source": "beecrowd",
   "type": "fórum/prática (juiz online)",
   "discipline": "Programação / Algoritmos (prática)",
   "lang": "pt-BR",
   "url": "https://judge.beecrowd.com/pt/faqs/about/problems",
   "summary": "Página pública do juiz online brasileiro: explica como funcionam os problemas, erros comuns (Wrong Answer, Time Limit) e aponta o fórum de discussão por problema. Serve para treinar programação com correção automática e tirar dúvidas na comunidade."
  }
 ],
 "audio": [
  {
   "id": "audioaula-01-conjuntos",
   "title": "Audioaula 01 — Conjuntos do zero",
   "format": "Audioaula",
   "duration": "20min13s",
   "file": "audio/audioaula-01-conjuntos.mp3",
   "desc": "Conjuntos do zero em linguagem de coleguinha: lista de compras, playlist e grupo de WhatsApp virando elemento, pertinência e subconjunto — a base da sua Matemática Discreta."
  },
  {
   "id": "audioaula-02-logica",
   "title": "Audioaula 02 — Lógica proposicional sem medo",
   "format": "Audioaula",
   "duration": "20min02s",
   "file": "audio/audioaula-02-logica.mp3",
   "desc": "Proposições, conectivos e tabela-verdade sem medo, ligando cada ideia ao if do código e às decisões do dia a dia."
  },
  {
   "id": "audioaula-03-pensar-como-programador",
   "title": "Audioaula 03 — Como pensar como programador",
   "format": "Audioaula",
   "duration": "18min59s",
   "file": "audio/audioaula-03-pensar-como-programador.mp3",
   "desc": "A mentalidade por trás do código: entender, quebrar em pedacinhos, reconhecer padrões, abstrair e montar o passo a passo antes de programar."
  },
  {
   "id": "audioaula-04-subconjuntos",
   "title": "Audioaula 04 — Subconjuntos e conjunto das partes",
   "format": "Audioaula",
   "duration": "16min21s",
   "file": "audio/audioaula-04-subconjuntos.mp3",
   "desc": "Quando um conjunto cabe dentro do outro, o conjunto vazio sem mistério e o conjunto das partes: todas as combinações possíveis de um conjunto, sem decorar fórmula."
  },
  {
   "id": "audioaula-05-uniao-interseccao",
   "title": "Audioaula 05 — União e interseção",
   "format": "Audioaula",
   "duration": "15min47s",
   "file": "audio/audioaula-05-uniao-interseccao.mp3",
   "desc": "Juntar tudo sem repetir (união) e ficar só com o que é comum (interseção) — as operações que viram Set no código e filtro na vida real."
  },
  {
   "id": "audioaula-06-contagem",
   "title": "Podcast 06 — Contagem sem enumerar um por um",
   "format": "Podcast",
   "duration": "16min57s",
   "file": "audio/audioaula-06-contagem.mp3",
   "desc": "Coleguinha × Zé conversando sobre o princípio fundamental da contagem: multiplicar as escolhas em vez de contar na mão, com exemplos do dia a dia."
  },
  {
   "id": "audioaula-07-permutacao-arranjo-combinacao",
   "title": "Audioaula 07 — Permutação, arranjo e combinação",
   "format": "Audioaula",
   "duration": "17min38s",
   "file": "audio/audioaula-07-permutacao-arranjo-combinacao.mp3",
   "desc": "A pergunta que decide tudo — a ordem importa? — separando permutação, arranjo e combinação com exemplos antes de qualquer fórmula."
  },
  {
   "id": "audioaula-08-grafos",
   "title": "Podcast 08 — Grafos: pontos, linhas e caminhos",
   "format": "Podcast",
   "duration": "14min42s",
   "file": "audio/audioaula-08-grafos.mp3",
   "desc": "Coleguinha × Zé apresentando grafos: vértices e arestas no mapa, na rede social e no GPS, e por que isso aparece em todo canto da computação."
  },
  {
   "id": "audioaula-09-funcoes",
   "title": "Audioaula 09 — Funções: a máquina entrada → saída",
   "format": "Audioaula",
   "duration": "17min08s",
   "file": "audio/audioaula-09-funcoes.mp3",
   "desc": "Função como máquina que transforma entrada em saída: domínio, imagem, injetora, sobrejetora, composição e inversa — e por que dicionário e chave primária também são funções."
  },
  {
   "id": "audioaula-10-predicados",
   "title": "Audioaula 10 — Cálculo de predicados: para todo e existe",
   "format": "Audioaula",
   "duration": "17min36s",
   "file": "audio/audioaula-10-predicados.mp3",
   "desc": "Predicados e quantificadores traduzidos sem medo: para todo, existe, negação que troca um pelo outro e a ligação direta com SQL, loops e validações."
  },
  {
   "id": "audioaula-11-demonstracoes",
   "title": "Podcast 11 — Métodos de demonstração: provar sem travar",
   "format": "Podcast",
   "duration": "18min46s",
   "file": "audio/audioaula-11-demonstracoes.mp3",
   "desc": "Coleguinha × Zé destravando demonstrações: prova direta, contrapositiva, contradição, contraexemplo e casos — convencer sem deixar brecha."
  },
  {
   "id": "audioaula-12-inducao",
   "title": "Audioaula 12 — Indução matemática: o dominó infinito",
   "format": "Audioaula",
   "duration": "17min04s",
   "file": "audio/audioaula-12-inducao.mp3",
   "desc": "Caso base mais passo indutivo provando infinitos casos de uma vez, com a soma de 1 até n narrada passo a passo e a ligação com recursão."
  },
  {
   "id": "audioaula-13-variaveis",
   "title": "Audioaula 13 — Variáveis, tipos e o que o computador guarda",
   "format": "Audioaula",
   "duration": "18min36s",
   "file": "audio/audioaula-13-variaveis.mp3",
   "desc": "Abertura do bloco de programação: variável como caixa etiquetada, atribuição, tipos e a pegadinha do texto que parece número, em Python e JavaScript."
  }
 ],
 "codeExamples": [
  {
   "id": "conjuntos-js",
   "title": "Conjuntos em JavaScript (Set)",
   "lang": "js",
   "topic": "Matemática Discreta — Conjuntos e subconjuntos",
   "desc": "União, interseção e diferença com Set: a aula de conjuntos virando código.",
   "code": "// Conjuntos em JS: Set guarda itens únicos, sem repetição\nconst A = new Set([1, 2, 3, 4]);\nconst B = new Set([3, 4, 5, 6]);\n\nconsole.log(\"4 pertence a A?\", A.has(4));      // pertinência: o ∈ do código\nconsole.log(\"União:\", [...new Set([...A, ...B])]);        // A ∪ B\nconsole.log(\"Interseção:\", [...A].filter(x => B.has(x))); // A ∩ B\nconsole.log(\"Diferença A-B:\", [...A].filter(x => !B.has(x)));"
  },
  {
   "id": "conjuntos-python",
   "title": "Conjuntos em Python (set)",
   "lang": "python",
   "topic": "Matemática Discreta — União, interseção e diferença",
   "desc": "Os operadores |, & e - do Python são união, interseção e diferença.",
   "code": "# Conjuntos em Python: set é a tradução direta da aula\nA = {1, 2, 3, 4}\nB = {3, 4, 5, 6}\n\nprint(\"4 pertence a A?\", 4 in A)   # pertinência: o ∈ do código\nprint(\"União:\", sorted(A | B))        # A ∪ B\nprint(\"Interseção:\", sorted(A & B))   # A ∩ B\nprint(\"Diferença A-B:\", sorted(A - B))"
  },
  {
   "id": "tabela-verdade-js",
   "title": "Tabela-verdade em JavaScript",
   "lang": "js",
   "topic": "Lógica — Tabela-verdade",
   "desc": "Gera a tabela-verdade de A → B e confere quando a implicação é falsa.",
   "code": "// Tabela-verdade da implicação A -> B (só é falsa com V -> F)\nfor (const a of [true, false]) {\n  for (const b of [true, false]) {\n    const implicacao = !a || b; // A -> B equivale a (não A) ou B\n    console.log(`A=${a} B=${b}  A->B=${implicacao}`);\n  }\n}"
  },
  {
   "id": "busca-binaria-python",
   "title": "Busca binária em Python",
   "lang": "python",
   "topic": "Algoritmos e Programação 2 — Busca linear e binária",
   "desc": "Cortar a lista ordenada ao meio a cada passo: O(log n).",
   "code": "# Busca binária: a lista PRECISA estar ordenada\ndef busca_binaria(lista, alvo):\n    ini, fim = 0, len(lista) - 1\n    while ini <= fim:\n        meio = (ini + fim) // 2\n        if lista[meio] == alvo:\n            return meio          # achou: devolve a posição\n        elif lista[meio] < alvo:\n            ini = meio + 1       # alvo está na metade direita\n        else:\n            fim = meio - 1       # alvo está na metade esquerda\n    return -1                    # não achou\n\nnums = [2, 5, 8, 12, 16, 23, 38]\nprint(\"Posição do 16:\", busca_binaria(nums, 16))\nprint(\"Posição do 7:\", busca_binaria(nums, 7))"
  },
  {
   "id": "bfs-js",
   "title": "Grafos: busca em largura (BFS)",
   "lang": "js",
   "topic": "Matemática Discreta — Introdução a grafos",
   "desc": "Passeia pelo grafo nível a nível usando uma fila.",
   "code": "// BFS: visita os vizinhos mais próximos primeiro (usa fila)\nconst grafo = { A: [\"B\", \"C\"], B: [\"D\"], C: [\"D\", \"E\"], D: [], E: [] };\n\nfunction bfs(inicio) {\n  const visitados = new Set([inicio]);\n  const fila = [inicio];\n  const ordem = [];\n  while (fila.length) {\n    const v = fila.shift();\n    ordem.push(v);\n    for (const vizinho of grafo[v]) {\n      if (!visitados.has(vizinho)) {\n        visitados.add(vizinho);\n        fila.push(vizinho);\n      }\n    }\n  }\n  return ordem;\n}\nconsole.log(\"Ordem BFS a partir de A:\", bfs(\"A\").join(\" -> \"));"
  },
  {
   "id": "recursao-python",
   "title": "Recursão: fatorial e Fibonacci",
   "lang": "python",
   "topic": "Algoritmos e Programação 2 — Recursão",
   "desc": "Caso base + passo que reduz o problema: indução virando código.",
   "code": "# Recursão = caso base + chamada com problema menor\ndef fatorial(n):\n    if n <= 1:            # caso base: para aqui\n        return 1\n    return n * fatorial(n - 1)\n\ndef fibonacci(n):\n    if n < 2:\n        return n\n    return fibonacci(n - 1) + fibonacci(n - 2)\n\nprint(\"5! =\", fatorial(5))\nprint(\"Fibonacci até o 10º:\", [fibonacci(i) for i in range(10)])"
  },
  {
   "id": "ordenacao-js",
   "title": "Ordenação: bubble sort",
   "lang": "js",
   "topic": "Algoritmos e Programação 2 — Ordenação: bolha, seleção e inserção",
   "desc": "Bolhas subindo: compara vizinhos e troca até ordenar. O(n²).",
   "code": "// Bubble sort: o maior \"borbulha\" para o fim a cada passada\nfunction bubbleSort(lista) {\n  const a = [...lista];\n  for (let i = 0; i < a.length; i++) {\n    for (let j = 0; j < a.length - 1 - i; j++) {\n      if (a[j] > a[j + 1]) {\n        [a[j], a[j + 1]] = [a[j + 1], a[j]]; // troca os vizinhos\n      }\n    }\n  }\n  return a;\n}\nconsole.log(bubbleSort([5, 2, 9, 1, 7]));"
  },
  {
   "id": "pilha-fila-python",
   "title": "Pilha e fila em Python",
   "lang": "python",
   "topic": "Estruturas de Dados — Pilhas",
   "desc": "LIFO versus FIFO com listas: desfazer (pilha) e fila de atendimento.",
   "code": "# Pilha (LIFO): último a entrar, primeiro a sair — botão desfazer\npilha = []\npilha.append(\"escreveu A\")\npilha.append(\"escreveu B\")\nprint(\"Desfazendo:\", pilha.pop())  # sai o B, que entrou por último\n\n# Fila (FIFO): primeiro a entrar, primeiro a sair — fila do banco\nfrom collections import deque\nfila = deque([\"Ana\", \"Beto\", \"Cida\"])\nprint(\"Atendendo:\", fila.popleft())  # sai a Ana, que chegou primeiro\nprint(\"Fila agora:\", list(fila))"
  },
  {
   "id": "hash-js",
   "title": "Hash e contagem com Map",
   "lang": "js",
   "topic": "Estruturas de Dados — Conjuntos e mapas (hash)",
   "desc": "Contar frequência de palavras com Map: busca O(1) em média.",
   "code": "// Map (hash): guarda pares chave -> valor com busca rapidíssima\nconst texto = \"conjunto união conjunto interseção conjunto união\";\nconst freq = new Map();\nfor (const palavra of texto.split(\" \")) {\n  freq.set(palavra, (freq.get(palavra) || 0) + 1);\n}\nfor (const [palavra, qtd] of freq) {\n  console.log(palavra, \"->\", qtd);\n}"
  },
  {
   "id": "subconjuntos-python",
   "title": "Todos os subconjuntos (conjunto das partes)",
   "lang": "python",
   "topic": "Matemática Discreta — Subconjuntos e conjunto das partes",
   "desc": "Gera os 2ⁿ subconjuntos e mostra por que força bruta explode.",
   "code": "# Conjunto das partes: cada elemento entra ou não entra -> 2^n\nfrom itertools import combinations\n\ndef subconjuntos(conjunto):\n    resultado = []\n    for tamanho in range(len(conjunto) + 1):\n        for combo in combinations(conjunto, tamanho):\n            resultado.append(set(combo))\n    return resultado\n\npartes = subconjuntos([\"a\", \"b\", \"c\"])\nprint(\"Quantidade:\", len(partes), \"= 2^3\")\nfor p in partes:\n    print(sorted(p))"
  },
  {
   "id": "arvore-busca-js",
   "title": "Árvore binária de busca",
   "lang": "js",
   "topic": "Estruturas de Dados — Árvore binária de busca",
   "desc": "Menores à esquerda, maiores à direita: busca rápida em árvore.",
   "code": "// BST: à esquerda ficam os menores, à direita os maiores\nclass No {\n  constructor(valor) { this.valor = valor; this.esq = null; this.dir = null; }\n}\nfunction inserir(raiz, valor) {\n  if (!raiz) return new No(valor);\n  if (valor < raiz.valor) raiz.esq = inserir(raiz.esq, valor);\n  else raiz.dir = inserir(raiz.dir, valor);\n  return raiz;\n}\nfunction contem(raiz, valor) {\n  if (!raiz) return false;\n  if (valor === raiz.valor) return true;\n  return valor < raiz.valor ? contem(raiz.esq, valor) : contem(raiz.dir, valor);\n}\nlet raiz = null;\nfor (const v of [8, 3, 10, 1, 6, 14]) raiz = inserir(raiz, v);\nconsole.log(\"Contém 6?\", contem(raiz, 6));\nconsole.log(\"Contém 7?\", contem(raiz, 7));"
  },
  {
   "id": "contagem-python",
   "title": "Contagem: permutações e combinações",
   "lang": "python",
   "topic": "Matemática Discreta — Princípios de contagem",
   "desc": "A aula de contagem conferida pelo computador: senhas e representantes.",
   "code": "# Contagem com math: fatorial, permutação e combinação\nimport math\n\n# Senha: 3 letras (26 cada) + 2 dígitos -> princípio multiplicativo\nprint(\"Senhas possíveis:\", 26**3 * 10**2)\n\n# Escolher 2 representantes entre 6 (ordem não importa)\nprint(\"Representantes C(6,2):\", math.comb(6, 2))\n\n# Ordenar 4 livros na prateleira (ordem importa)\nprint(\"Ordens de 4 livros:\", math.factorial(4))"
  }
 ],
 "challenges": [
  {
   "id": "uniao-js",
   "title": "União de conjuntos",
   "lang": "js",
   "desc": "Complete uniao(a, b): devolva um array ordenado com os elementos que estão em a ou em b, sem repetição.",
   "starter": "function uniao(a, b) {\n  // sua solução aqui\n  return null;\n}",
   "tests": [
    {
     "input": "uniao([1,2,3],[3,4])",
     "expected": "[1,2,3,4]"
    },
    {
     "input": "uniao([],[5])",
     "expected": "[5]"
    },
    {
     "input": "uniao([2,2],[2])",
     "expected": "[2]"
    }
   ],
   "hint": "Use new Set([...a, ...b]) e ordene com .sort((x,y)=>x-y)."
  },
  {
   "id": "intersecao-js",
   "title": "Interseção de conjuntos",
   "lang": "js",
   "desc": "Complete intersecao(a, b): devolva um array ordenado só com os elementos que estão nos dois arrays.",
   "starter": "function intersecao(a, b) {\n  // sua solução aqui\n  return null;\n}",
   "tests": [
    {
     "input": "intersecao([1,2,3,4],[3,4,5])",
     "expected": "[3,4]"
    },
    {
     "input": "intersecao([1],[2])",
     "expected": "[]"
    },
    {
     "input": "intersecao([5,5,6],[5,6,6])",
     "expected": "[5,6]"
    }
   ],
   "hint": "Transforme b em Set e filtre a com has(); tire repetidos com Set."
  },
  {
   "id": "eh-subconjunto-js",
   "title": "É subconjunto?",
   "lang": "js",
   "desc": "Complete ehSubconjunto(a, b): devolva true se todo elemento de a estiver em b.",
   "starter": "function ehSubconjunto(a, b) {\n  // sua solução aqui\n  return null;\n}",
   "tests": [
    {
     "input": "ehSubconjunto([1,2],[1,2,3])",
     "expected": "true"
    },
    {
     "input": "ehSubconjunto([1,4],[1,2,3])",
     "expected": "false"
    },
    {
     "input": "ehSubconjunto([],[1])",
     "expected": "true"
    }
   ],
   "hint": "a.every(x => new Set(b).has(x)) — conjunto vazio é subconjunto de qualquer um."
  },
  {
   "id": "fatorial-js",
   "title": "Fatorial recursivo",
   "lang": "js",
   "desc": "Complete fatorial(n) usando recursão: caso base e chamada com n-1.",
   "starter": "function fatorial(n) {\n  // sua solução aqui\n  return null;\n}",
   "tests": [
    {
     "input": "fatorial(0)",
     "expected": "1"
    },
    {
     "input": "fatorial(5)",
     "expected": "120"
    },
    {
     "input": "fatorial(3)",
     "expected": "6"
    }
   ],
   "hint": "Se n <= 1, devolva 1; senão, n * fatorial(n-1)."
  },
  {
   "id": "busca-binaria-js",
   "title": "Busca binária",
   "lang": "js",
   "desc": "Complete buscaBinaria(lista, alvo): devolva a posição do alvo na lista ordenada, ou -1 se não existir.",
   "starter": "function buscaBinaria(lista, alvo) {\n  // sua solução aqui\n  return null;\n}",
   "tests": [
    {
     "input": "buscaBinaria([2,5,8,12,16],12)",
     "expected": "3"
    },
    {
     "input": "buscaBinaria([2,5,8],7)",
     "expected": "-1"
    },
    {
     "input": "buscaBinaria([10],10)",
     "expected": "0"
    }
   ],
   "hint": "Mantenha ini e fim; compare com o meio e descarte metade da lista."
  },
  {
   "id": "eh-palindromo-js",
   "title": "É palíndromo?",
   "lang": "js",
   "desc": "Complete ehPalindromo(texto): devolva true se o texto lê igual de trás para frente (ignore maiúsculas).",
   "starter": "function ehPalindromo(texto) {\n  // sua solução aqui\n  return null;\n}",
   "tests": [
    {
     "input": "ehPalindromo('arara')",
     "expected": "true"
    },
    {
     "input": "ehPalindromo('casa')",
     "expected": "false"
    },
    {
     "input": "ehPalindromo('Ana')",
     "expected": "true"
    }
   ],
   "hint": "Compare texto.toLowerCase() com ele invertido: split('').reverse().join('')."
  },
  {
   "id": "soma-pares-python",
   "title": "Soma dos pares",
   "lang": "python",
   "desc": "Complete soma_pares(numeros): devolva a soma só dos números pares da lista.",
   "starter": "def soma_pares(numeros):\n    # sua solução aqui\n    return None",
   "tests": [
    {
     "input": "soma_pares([1,2,3,4])",
     "expected": "6"
    },
    {
     "input": "soma_pares([1,3,5])",
     "expected": "0"
    },
    {
     "input": "soma_pares([])",
     "expected": "0"
    }
   ],
   "hint": "Some x para x em numeros se x % 2 == 0."
  },
  {
   "id": "contar-vogais-python",
   "title": "Contar vogais",
   "lang": "python",
   "desc": "Complete contar_vogais(texto): devolva quantas vogais (a, e, i, o, u, maiúsculas ou não) o texto tem.",
   "starter": "def contar_vogais(texto):\n    # sua solução aqui\n    return None",
   "tests": [
    {
     "input": "contar_vogais('conjunto')",
     "expected": "3"
    },
    {
     "input": "contar_vogais('XYZ')",
     "expected": "0"
    },
    {
     "input": "contar_vogais('AEIOU')",
     "expected": "5"
    }
   ],
   "hint": "Passe o texto para minúsculas e conte letras que estão em 'aeiou'."
  },
  {
   "id": "fibonacci-python",
   "title": "Fibonacci",
   "lang": "python",
   "desc": "Complete fibonacci(n): devolva o n-ésimo número de Fibonacci (fibonacci(0)=0, fibonacci(1)=1).",
   "starter": "def fibonacci(n):\n    # sua solução aqui\n    return None",
   "tests": [
    {
     "input": "fibonacci(0)",
     "expected": "0"
    },
    {
     "input": "fibonacci(6)",
     "expected": "8"
    },
    {
     "input": "fibonacci(10)",
     "expected": "55"
    }
   ],
   "hint": "Recursão ou laço guardando os dois últimos valores."
  },
  {
   "id": "eh-primo-python",
   "title": "É primo?",
   "lang": "python",
   "desc": "Complete eh_primo(n): devolva True se n for primo, False caso contrário.",
   "starter": "def eh_primo(n):\n    # sua solução aqui\n    return None",
   "tests": [
    {
     "input": "eh_primo(7)",
     "expected": "true"
    },
    {
     "input": "eh_primo(9)",
     "expected": "false"
    },
    {
     "input": "eh_primo(2)",
     "expected": "true"
    },
    {
     "input": "eh_primo(1)",
     "expected": "false"
    }
   ],
   "hint": "Se n < 2, não é primo. Teste divisores de 2 até a raiz quadrada de n. (Os testes comparam com true/false em JSON.)"
  }
 ]
};


// 2026-12-16: Atividades de treino das 6 matérias atuais da Estácio.
// Questões geradas pelo Coleguinha pra estudar — NÃO são as atividades
// avaliativas oficiais da faculdade. Gabarito comentado em "why".
window.PP_DATA.activities = [
 {
  "code": "DGT0279", "name": "Matemática e Lógica", "icon": "🧮",
  "questions": [
   {"id":"dgt0279-q01","topic":"Conjuntos","q":"O que é um conjunto, em palavras simples?","options":["Uma coleção de elementos bem definidos, sem repetição","Uma lista ordenada onde a ordem importa","Qualquer número maior que zero","Um desenho geométrico fechado"],"answer":0,"why":"Conjunto é só uma coleção: dá pra dizer quem tá dentro e quem tá fora. Ordem não importa e elemento repetido conta uma vez só — tipo a lista de convidados de uma festa."},
   {"id":"dgt0279-q02","topic":"Conjuntos","q":"Se A = {2, 4, 6, 8}, qual afirmação é verdadeira?","options":["3 ∈ A","4 ∈ A","A ∈ 4","8 ∉ A"],"answer":1,"why":"O símbolo ∈ lê-se “pertence a” (tá dentro). O 4 tá dentro do A, então 4 ∈ A. O 3 não tá, e o 8 tá sim — por isso as outras são falsas."},
   {"id":"dgt0279-q03","topic":"Subconjuntos","q":"Quando dizemos que B é subconjunto de A (B ⊆ A)?","options":["Quando B tem mais elementos que A","Quando todo elemento de B também está em A","Quando B e A não têm nada em comum","Quando B é igual ao conjunto vazio"],"answer":1,"why":"Subconjunto é a “caixinha dentro da caixona”: tudo que tá em B também tá em A. Não precisa ser menor — B pode até ser igual a A."},
   {"id":"dgt0279-q04","topic":"Conjunto das partes","q":"Um conjunto com 3 elementos tem quantos subconjuntos no total?","options":["3","6","8","9"],"answer":2,"why":"Cada elemento tem 2 escolhas (entra ou não entra no subconjunto): 2 × 2 × 2 = 2³ = 8. Vale sempre: n elementos → 2ⁿ subconjuntos, incluindo o vazio e ele mesmo."},
   {"id":"dgt0279-q05","topic":"União e interseção","q":"A = {1, 2, 3} e B = {3, 4}. Qual é A ∪ B (união)?","options":["{3}","{1, 2, 3, 4}","{1, 2, 4}","{1, 2, 3, 3, 4}"],"answer":1,"why":"União junta todo mundo dos dois conjuntos, sem repetir: o 3 aparece nos dois, mas entra uma vez só. Resultado: {1, 2, 3, 4}."},
   {"id":"dgt0279-q06","topic":"União e interseção","q":"A = {1, 2, 3} e B = {3, 4}. Qual é A ∩ B (interseção)?","options":["{1, 2, 3, 4}","{4}","{3}","{ } (vazio)"],"answer":2,"why":"Interseção é só quem tá nos dois ao mesmo tempo — o “em comum”. Aqui só o 3 tá em A e em B."},
   {"id":"dgt0279-q07","topic":"Diferença","q":"A = {1, 2, 3} e B = {3, 4}. Qual é A − B (diferença)?","options":["{4}","{1, 2}","{3}","{1, 2, 3, 4}"],"answer":1,"why":"A − B é “o que tá em A e não tá em B”: tira o 3 (que também tá em B) e sobra {1, 2}. Atenção: A − B é diferente de B − A."},
   {"id":"dgt0279-q08","topic":"Proposições","q":"Qual frase é uma proposição (dá pra dizer se é verdadeira ou falsa)?","options":["“Que horas são?”","“Fecha a porta!”","“Salvador é a capital da Bahia.”","“Tomara que chova.”"],"answer":2,"why":"Proposição é uma afirmação que é verdadeira OU falsa. Pergunta, ordem e desejo não têm valor de verdade — então não são proposições."},
   {"id":"dgt0279-q09","topic":"Conectivos","q":"Na lógica, “p E q” (p ∧ q) só é verdadeira quando…","options":["pelo menos uma das duas é verdadeira","as duas são verdadeiras ao mesmo tempo","as duas são falsas","p é falsa e q é verdadeira"],"answer":1,"why":"O “E” é exigente: precisa dos dois lados verdadeiros. É igual a entrar com login E senha certos — um errado já barra tudo."},
   {"id":"dgt0279-q10","topic":"De Morgan","q":"A negação de “p E q” é equivalente a…","options":["(não p) E (não q)","(não p) OU (não q)","p OU q","não p, apenas"],"answer":1,"why":"É a lei de De Morgan: negar o “E” vira “OU” com cada parte negada. “Não é verdade que chove E faz frio” = “não chove OU não faz frio”. Isso aparece direto em condição de código!"},
   {"id":"dgt0279-q11","topic":"Implicação","q":"“Se estudo, então passo” é equivalente (contrapositiva) a…","options":["Se passo, então estudei","Se não estudo, então não passo","Se não passo, então não estudei","Estudo e passo"],"answer":2,"why":"A contrapositiva inverte e nega os dois lados: “se não passo, então não estudei”. Ela sempre tem o mesmo valor de verdade da original — as outras são armadilhas clássicas."},
   {"id":"dgt0279-q12","topic":"Contagem","q":"Você tem 3 camisetas e 2 calças. Quantos conjuntos diferentes de roupa dá pra montar?","options":["5","6","8","9"],"answer":1,"why":"Princípio multiplicativo: pra cada camiseta, 2 calças → 3 × 2 = 6 combinações. Somar (3 + 2) seria pra escolher uma peça OU outra, não as duas juntas."}
  ],
  "open": [
   {"id":"dgt0279-o01","topic":"Subconjuntos","q":"Liste todos os subconjuntos de {a, b}. Depois confira: bate com a fórmula 2ⁿ?","hint":"Não esquece do conjunto vazio { } e do conjunto inteiro.","answer":"São 4 subconjuntos: { }, {a}, {b} e {a, b}. Confere com a fórmula: 2² = 4. O vazio e o próprio conjunto sempre entram na conta."},
   {"id":"dgt0279-o02","topic":"União e interseção","q":"Pense em dois grupos da tua vida (ex.: amigos do futebol e amigos da igreja). Quem estaria na união? E na interseção?","hint":"União = todo mundo dos dois grupos. Interseção = só quem tá nos dois.","answer":"Exemplo: futebol = {João, Maria, Pedro}, igreja = {Maria, Ana}. União = {João, Maria, Pedro, Ana} (todo mundo, sem repetir a Maria). Interseção = {Maria} (só ela tá nos dois). Tua resposta muda com teus grupos — o raciocínio é esse."},
   {"id":"dgt0279-o03","topic":"Tabela-verdade","q":"Explique com suas palavras quando “se p, então q” (p → q) é FALSA.","hint":"Pensa na promessa: “se chover, levo guarda-chuva”. Quando ela é quebrada?","answer":"Ela só é falsa num caso: p verdadeira e q falsa — a promessa quebrada (choveu e não levei o guarda-chuva). Se não choveu, a promessa não foi quebrada, leve eu o guarda-chuva ou não."}
  ]
 },
 {
  "code": "DGT4924", "name": "LabVida em Ciência da Computação 1", "icon": "🌱",
  "questions": [
   {"id":"dgt4924-q01","topic":"Rotina EAD","q":"Num curso EAD, o que mais ajuda a não acumular matéria?","options":["Estudar só na véspera da prova, por muitas horas","Um horário fixo e curto de estudo, repetido toda semana","Esperar a motivação aparecer pra começar","Assistir tudo em velocidade 2x no fim do mês"],"answer":1,"why":"No EAD ninguém te chama pra aula — a constância é o professor. Pouco tempo com regularidade vence maratona de véspera, porque o cérebro fixa com repetição espaçada."},
   {"id":"dgt4924-q02","topic":"Metas","q":"Qual meta está melhor formulada?","options":["“Quero ser bom em programação”","“Vou estudar mais”","“Vou fazer 3 exercícios de lógica por semana, durante 4 semanas”","“Um dia eu aprendo tudo”"],"answer":2,"why":"Meta boa é específica e mensurável: dá pra saber se cumpriu ou não. “Estudar mais” não tem medida — qualquer coisa (ou nada) parece que serve."},
   {"id":"dgt4924-q03","topic":"Projeto de vida","q":"Pra que serve um projeto de vida na faculdade?","options":["Pra decorar e entregar na primeira semana","Pra conectar as matérias de hoje com onde você quer chegar, e decidir prioridades","Pra substituir o estudo das disciplinas","Só pra quem já sabe exatamente o que quer"],"answer":1,"why":"Projeto de vida é o mapa: quando você sabe pra onde vai, fica mais fácil dizer “sim” pro que importa e “não” pro resto. Ele muda com o tempo — e tudo bem."},
   {"id":"dgt4924-q04","topic":"Carreira","q":"No começo da carreira em Computação, o que mais pesa a teu favor?","options":["Ter o computador mais caro","Projetos reais pra mostrar (portfólio) e base bem feita","Saber o nome de todas as tecnologias da moda","Esperar se formar pra só então praticar"],"answer":1,"why":"Quem contrata quer prova, não adjetivo: projeto funcionando mostra o que você sabe fazer. Base (lógica, programação) é o que sustenta todo o resto."},
   {"id":"dgt4924-q05","topic":"Comunidade","q":"Por que participar de comunidades (grupos, fóruns, colegas) ajuda na formação?","options":["Pra copiar as respostas dos outros","Pra trocar dúvidas, ver outros caminhos e não estudar sozinho","Não ajuda, programador trabalha isolado","Só pra fazer networking no último período"],"answer":1,"why":"Aprender junto acelera: tua dúvida de hoje já foi a de alguém, e explicar pros outros fixa o conteúdo. Copiar resposta, não — isso é outra história (e não ensina)."},
   {"id":"dgt4924-q06","topic":"Gestão do tempo","q":"Você tem 1 hora livre hoje. Qual uso rende mais pro estudo?","options":["Abrir 6 matérias e olhar 10 minutos de cada, sem anotar nada","Um bloco focado numa matéria, celular longe, com um objetivo pequeno","Deixar pra juntar com amanhã e fazer 2 horas de uma vez","Rolar o feed “pra relaxar antes” sem hora pra parar"],"answer":1,"why":"Foco único com objetivo pequeno (“fechar conjuntos hoje”) rende mais que picar a atenção. Celular longe não é frescura: cada interrupção custa minutos pra voltar ao raciocínio."},
   {"id":"dgt4924-q07","topic":"Aprendizado","q":"O que é revisão espaçada?","options":["Revisar tudo só no fim do semestre","Revisitar o conteúdo em intervalos crescentes (amanhã, semana que vem…)","Ler a mesma página 10 vezes seguidas","Estudar só o que já sabe"],"answer":1,"why":"A memória esquece aos poucos; revisar em intervalos crescentes “renova” a lembrança cada vez por mais tempo. Flashcards são perfeitos pra isso."},
   {"id":"dgt4924-q08","topic":"Equilíbrio","q":"Sobre sono e aprendizado, o correto é:","options":["Dormir pouco rende mais horas de estudo, então compensa","É durante o sono que o cérebro consolida o que foi estudado","Sono não tem relação com memória","Café substitui o sono sem prejuízo"],"answer":1,"why":"Estudar e não dormir é encher o balde furado: a consolidação da memória acontece dormindo. Energia também é matéria — cuidar dela é parte do plano, não prêmio."},
   {"id":"dgt4924-q09","topic":"Habilidades","q":"Além de código, qual habilidade anda junto e faz diferença no trabalho?","options":["Comunicação: explicar o que fez e entender o que pediram","Decorar atalhos de teclado","Trabalhar sem nunca pedir ajuda","Falar só em termos técnicos com todo mundo"],"answer":0,"why":"Software é feito em equipe e pra pessoas. Quem explica bem o problema e a solução vira referência — código bom que ninguém entende perde valor."},
   {"id":"dgt4924-q10","topic":"Carreira","q":"Qual atitude combina com ética acadêmica?","options":["Pedir pra alguém fazer tua atividade avaliativa","Usar treino e estudo dirigido pra se preparar, e fazer a avaliativa por conta própria","Copiar o trabalho do colega mudando algumas palavras","Assinar presença sem assistir"],"answer":1,"why":"Treinar com questões de estudo é o caminho certo: você aprende de verdade e a nota reflete o que sabe. Terceirizar a avaliativa rouba teu aprendizado e pode dar problema sério na faculdade."},
   {"id":"dgt4924-q11","topic":"Autoconhecimento","q":"Conhecer teus pontos fortes e fracos serve pra…","options":["Se comparar com os colegas e desanimar","Montar um plano de estudo que ataca o que falta e usa o que já tem","Evitar matérias difíceis pra sempre","Nada, é só teoria"],"answer":1,"why":"Autoconhecimento é ferramenta de planejamento: se lógica tá fraca, ela ganha mais blocos na semana; se você já manda bem em algo, usa isso como alavanca (ex.: ensinar colegas)."},
   {"id":"dgt4924-q12","topic":"Rotina EAD","q":"Você atrasou uma semana de matéria. Melhor reação?","options":["Desistir do período","Virar a noite tentando fazer tudo de uma vez","Replanejar: priorizar o essencial, redistribuir nos próximos dias e retomar o ritmo","Ignorar e torcer pra não cair na prova"],"answer":2,"why":"Atraso acontece; o que decide é a retomada. Replanejar com prioridades e voltar ao ritmo fixo recupera sem o custo de uma noite virada (que cobra no dia seguinte)."}
  ],
  "open": [
   {"id":"dgt4924-o01","topic":"Rotina EAD","q":"Monte tua rotina de estudo da semana: quais dias, que horas e quanto tempo por bloco?","hint":"Pensa na tua vida real (trabalho, igreja, família) — rotina boa é a que cabe nela.","answer":"Exemplo de resposta: seg a sex, 19h–20h30 (um bloco por matéria do dia, celular no silencioso); sábado 9h–11h revisão da semana; domingo livre. O importante: horário fixo, bloco com objetivo e um dia de folga de verdade."},
   {"id":"dgt4924-o02","topic":"Metas","q":"Escreva uma meta de estudo pros próximos 30 dias, específica e mensurável.","hint":"Formato que funciona: “vou fazer X, Y vezes por semana, até tal data”.","answer":"Exemplo: “Nos próximos 30 dias, vou resolver 10 questões de treino por semana (2 por dia útil) das matérias do período e revisar os erros no sábado.” Dá pra contar, então dá pra saber se cumpriu."},
   {"id":"dgt4924-o03","topic":"Equilíbrio","q":"O que você faz hoje pra recarregar a energia? Isso tá protegido na tua rotina ou é o que sobra?","hint":"Sono, família, fé, exercício, lazer — o que te renova de verdade?","answer":"Resposta modelo: “Recarrego com sono em dia, tempo com a família e igreja. Pra proteger: estudo tem hora pra acabar (20h30), domingo é livre e não viro noite antes de prova.” Equilíbrio planejado rende mais que equilíbrio por sobra."}
  ]
 },
 {
  "code": "DGT0288", "name": "Introdução à Segurança da Informação", "icon": "🛡️",
  "questions": [
   {"id":"dgt0288-q01","topic":"Pilares","q":"Confidencialidade significa…","options":["A informação estar sempre disponível","Só quem tem autorização consegue acessar a informação","A informação nunca ser alterada","Fazer backup todo dia"],"answer":1,"why":"Confidencialidade é o “segredo bem guardado”: só acessa quem pode. Senha, criptografia e controle de acesso protegem esse pilar."},
   {"id":"dgt0288-q02","topic":"Pilares","q":"Integridade significa…","options":["A informação não ser alterada sem autorização/detecção","A informação ser secreta","O sistema nunca cair","A informação ser pública"],"answer":0,"why":"Integridade é a informação chegar do jeitinho que saiu, sem adulteração no caminho. Hash é a ferramenta clássica pra detectar alteração."},
   {"id":"dgt0288-q03","topic":"Pilares","q":"Disponibilidade significa…","options":["A informação ser gratuita","Quem precisa consegue acessar quando precisa","A informação estar em vários idiomas","Ninguém acessar nunca"],"answer":1,"why":"Disponibilidade é o sistema de pé na hora do uso. Ataque de negação de serviço (DDoS) e ransomware atacam justamente esse pilar."},
   {"id":"dgt0288-q04","topic":"Criptografia","q":"Na criptografia simétrica…","options":["Usa-se um par de chaves: pública e privada","A mesma chave cifra e decifra","Não usa chave nenhuma","A chave é sempre pública"],"answer":1,"why":"Simétrica = uma chave só, pros dois lados (tipo a chave da tua casa: tranca e destranca). Rápida, mas precisa compartilhar a chave com segurança."},
   {"id":"dgt0288-q05","topic":"Criptografia","q":"Na criptografia assimétrica, a chave pública serve pra…","options":["Decifrar o que a privada cifrou, e vice-versa — elas trabalham em par","Substituir a senha do e-mail","Ser guardada em segredo absoluto","Apagar arquivos"],"answer":0,"why":"É um par: o que uma cifra, a outra decifra. A pública você espalha pra todo mundo; a privada fica só contigo. É a base do HTTPS e da assinatura digital."},
   {"id":"dgt0288-q06","topic":"Hash","q":"Um hash é…","options":["Uma senha criptografada que dá pra reverter","Uma “impressão digital” dos dados: qualquer mudança muda o hash, e não dá pra voltar ao original","Um tipo de vírus","Um backup comprimido"],"answer":1,"why":"Hash é via de mão única: do dado gera o código, mas do código não volta o dado. Por isso senha se guarda como hash — nem o site sabe tua senha."},
   {"id":"dgt0288-q07","topic":"Senhas","q":"Qual prática deixa tua conta mais segura?","options":["Mesma senha em tudo, pra não esquecer","Senha longa e única + verificação em duas etapas (2FA)","Senha com tua data de nascimento","Anotar a senha num papel colado no monitor"],"answer":1,"why":"Senha única por serviço (vazou um, não cai tudo) + 2FA (mesmo com a senha, o invasor precisa do teu celular). É o combo que mais protege na prática."},
   {"id":"dgt0288-q08","topic":"Engenharia social","q":"Um e-mail “do banco” pede pra clicar e confirmar tua senha com urgência. Isso é provavelmente…","options":["Procedimento normal do banco","Phishing: golpe que imita uma instituição pra roubar dados","Atualização de segurança obrigatória","Um teste de atenção"],"answer":1,"why":"Urgência + pedido de senha + link = cara de phishing. Banco não pede senha por e-mail. Na dúvida, entra pelo app/site oficial digitado por você, nunca pelo link da mensagem."},
   {"id":"dgt0288-q09","topic":"Malware","q":"Ransomware é o malware que…","options":["Mostra propagandas","Sequestra (criptografa) teus arquivos e pede resgate","Acelera o computador","Apaga o histórico do navegador"],"answer":1,"why":"Ele tranca teus arquivos com criptografia e cobra pra devolver. A melhor defesa é backup atualizado e separado — sem backup, a vítima fica refém."},
   {"id":"dgt0288-q10","topic":"Redes seguras","q":"Um firewall serve pra…","options":["Acelerar a internet","Filtrar o tráfego de rede, barrando o que não é permitido","Guardar senhas","Limpar vírus de pendrive"],"answer":1,"why":"Firewall é o porteiro da rede: confere quem entra e sai segundo regras, e barra o tráfego não autorizado. Ele não substitui antivírus nem bom senso."},
   {"id":"dgt0288-q11","topic":"LGPD","q":"Pela LGPD, “dado pessoal” é…","options":["Só o CPF","Qualquer informação que identifica ou pode identificar uma pessoa (nome, e-mail, localização…)","Só dado bancário","Informação de empresas"],"answer":1,"why":"A LGPD protege dado de pessoa natural: nome, CPF, e-mail, foto, localização… Quem coleta precisa de base legal e cuidado — vale pra qualquer sistema que você construir."},
   {"id":"dgt0288-q12","topic":"Boas práticas","q":"Qual é a defesa mais eficaz contra perda de arquivos (vírus, roubo, defeito)?","options":["Um antivírus caro","Backup regular, testado e guardado em outro lugar","Não desligar o computador","Senha forte no Windows"],"answer":1,"why":"Backup é o plano B de tudo: ransomware, HD queimado, celular roubado. E backup que nunca foi testado é só esperança — testar a restauração faz parte."}
  ],
  "open": [
   {"id":"dgt0288-o01","topic":"Pilares","q":"Dê um exemplo dos três pilares (confidencialidade, integridade, disponibilidade) num aplicativo de banco.","hint":"Pensa: quem vê teu saldo? O valor pode mudar no caminho? O app abre quando precisa?","answer":"Confidencialidade: só você vê teu saldo (login + criptografia). Integridade: o valor da transferência não pode ser alterado no caminho. Disponibilidade: o app precisa funcionar quando você vai pagar uma conta. Se um pilar cai, o serviço quebra de um jeito diferente."},
   {"id":"dgt0288-o02","topic":"Phishing","q":"Cite três sinais de que uma mensagem é golpe (phishing).","hint":"Urgência, remetente estranho, link suspeito, pedido de senha/código…","answer":"Exemplos: 1) urgência exagerada (“conta será bloqueada hoje!”); 2) remetente parecido mas errado (banco-seguro@exemplo.com); 3) pede senha, código ou clique em link encurtado. Na dúvida: não clica — procura o canal oficial por conta própria."},
   {"id":"dgt0288-o03","topic":"Senhas","q":"Como você organizaria senhas fortes e diferentes pra cada conta sem decorar tudo?","hint":"Existe uma ferramenta feita exatamente pra isso.","answer":"Usando um gerenciador de senhas: ele guarda senhas longas e únicas de cada conta, e você só decora uma senha-mestra forte. Somando 2FA nas contas importantes, fica um esquema simples e muito mais seguro que reutilizar a mesma senha."}
  ]
 },
 {
  "code": "DGT0232", "name": "Introdução a Programação de Computadores", "icon": "💻",
  "questions": [
   {"id":"dgt0232-q01","topic":"Algoritmo","q":"Um algoritmo é…","options":["Um programa já pronto","Uma sequência finita de passos pra resolver um problema","Um tipo de computador","Uma linguagem de programação"],"answer":1,"why":"Algoritmo é a receita: passos claros, em ordem, que terminam. Programa é o algoritmo escrito numa linguagem que o computador entende."},
   {"id":"dgt0232-q02","topic":"Variáveis","q":"Pra que serve uma variável?","options":["Pra guardar um valor na memória com um nome, e poder usar/mudar depois","Pra deixar o código mais bonito","Pra conectar na internet","Pra repetir comandos"],"answer":0,"why":"Variável é uma caixinha com etiqueta: guarda um valor (idade = 20) e você usa pelo nome. Depois pode trocar o conteúdo — por isso “variável”."},
   {"id":"dgt0232-q03","topic":"Tipos de dados","q":"Qual valor é uma string (texto)?","options":["42","3.14","\"42\" (entre aspas)","true"],"answer":2,"why":"Entre aspas, é texto — mesmo parecendo número. \"42\" é string; 42 sem aspas é número. Confundir os dois é fonte clássica de bug."},
   {"id":"dgt0232-q04","topic":"Entrada, processamento e saída","q":"Num programa que calcula a média de duas notas, a “saída” é…","options":["As notas digitadas","A conta da média","A média mostrada na tela","O nome do aluno"],"answer":2,"why":"Todo programa segue o fluxo: entrada (notas) → processamento (a conta) → saída (mostrar o resultado). Pensar assim organiza qualquer problema."},
   {"id":"dgt0232-q05","topic":"Condicionais","q":"O comando “se” (if) serve pra…","options":["Repetir um bloco várias vezes","Executar um bloco só quando uma condição é verdadeira","Guardar valores","Mostrar texto na tela"],"answer":1,"why":"Condicional é decisão: “se nota >= 6, aprovado; senão, recuperação”. O programa escolhe o caminho conforme a condição."},
   {"id":"dgt0232-q06","topic":"Laços","q":"Um laço de repetição (for/while) é usado quando…","options":["Queremos repetir comandos sem copiar e colar o código","Queremos guardar um texto","O programa acabou","Precisamos de uma senha"],"answer":0,"why":"Laço repete com controle: contar de 1 a 100, percorrer uma lista, tentar até acertar. Copiar e colar 100 vezes seria o caminho do sofrimento (e do erro)."},
   {"id":"dgt0232-q07","topic":"Funções","q":"Uma função serve pra…","options":["Deixar o código maior","Agrupar comandos com um nome, reutilizar e organizar o programa","Substituir as variáveis","Desligar o computador"],"answer":1,"why":"Função é um bloco nomeado que você chama quando precisa: escreve uma vez, usa muitas. Programa organizado em funções é mais fácil de ler, testar e consertar."},
   {"id":"dgt0232-q08","topic":"Listas","q":"Em JavaScript e Python, o primeiro item de uma lista fica no índice…","options":["1","0","-1","Depende do tamanho da lista"],"answer":1,"why":"A contagem começa no 0: lista[0] é o primeiro, lista[1] o segundo. É um dos tropeços mais comuns de quem tá começando — agora você já sabe."},
   {"id":"dgt0232-q09","topic":"Operadores","q":"Qual a diferença entre = e == na maioria das linguagens?","options":["Nenhuma, são iguais","= atribui um valor; == compara se dois valores são iguais","= compara; == atribui","== só funciona com texto"],"answer":1,"why":"Um sinal de igual guarda (idade = 20); dois comparam (idade == 20 → verdadeiro ou falso?). Trocar um pelo outro dentro de um “se” é bug clássico."},
   {"id":"dgt0232-q10","topic":"Depuração","q":"Teu programa deu erro. Qual é a atitude de programador?","options":["Apagar tudo e começar do zero, sempre","Ler a mensagem de erro, localizar a linha e testar uma correção por vez","Ignorar e entregar assim mesmo","Mudar coisas aleatórias até funcionar"],"answer":1,"why":"Mensagem de erro é o computador te contando onde olhar. Depurar é método: reproduz, localiza, corrige uma coisa, testa de novo. Erro não é fracasso, é informação."},
   {"id":"dgt0232-q11","topic":"Pseudocódigo","q":"Pseudocódigo é…","options":["Código que não funciona","O algoritmo escrito em linguagem quase natural, antes de virar código de verdade","Um vírus disfarçado","Código em outro idioma"],"answer":1,"why":"Pseudocódigo é o rascunho da lógica: “se nota >= 6, mostrar aprovado”. Você resolve o raciocínio primeiro, depois traduz pra linguagem — bem mais fácil."},
   {"id":"dgt0232-q12","topic":"Strings","q":"Em JavaScript, quanto vale \"2\" + \"3\"?","options":["5","\"23\"","Erro sempre","6"],"answer":1,"why":"Com texto, o + junta (concatena): \"2\" + \"3\" vira \"23\". Pra somar de verdade, os valores precisam ser números — de novo o tipo de dado mandando no resultado."}
  ],
  "open": [
   {"id":"dgt0232-o01","topic":"Algoritmo","q":"Escreva em pseudocódigo um programa que lê duas notas e mostra se o aluno foi aprovado (média >= 6).","hint":"Entrada → processamento → saída. Usa um “se/senão”.","answer":"ler nota1; ler nota2; media = (nota1 + nota2) / 2; se media >= 6: mostrar \"Aprovado\"; senão: mostrar \"Recuperação\". Simples assim — agora traduzir pra JavaScript ou Python é só trocar as palavras."},
   {"id":"dgt0232-o02","topic":"Laços","q":"Como você mostraria os números de 1 a 10 sem escrever 10 comandos de mostrar?","hint":"Pensa num contador que anda de 1 em 1.","answer":"Com um laço: para i de 1 até 10: mostrar i. O contador i muda a cada volta e o mesmo comando serve pra todos os números. Em JavaScript: for (let i = 1; i <= 10; i++) console.log(i);"},
   {"id":"dgt0232-o03","topic":"Funções","q":"Descreva uma função “dobro” que recebe um número e devolve o dobro dele. Como você usaria ela?","hint":"Função recebe entrada, processa e devolve (retorna) um valor.","answer":"função dobro(n): retornar n * 2. Uso: dobro(5) devolve 10; dobro(21) devolve 42. Escreveu uma vez, reutiliza quantas quiser — e se a regra mudar, conserta num lugar só."}
  ]
 },
 {
  "code": "DGT0284", "name": "Fundamentos de Redes de Computadores", "icon": "🌐",
  "questions": [
   {"id":"dgt0284-q01","topic":"IP","q":"O endereço IP de um aparelho na rede serve pra…","options":["Identificar e localizar ele pra entregar os pacotes","Aumentar a velocidade do Wi-Fi","Guardar a senha da rede","Mostrar a marca do aparelho"],"answer":0,"why":"IP é o endereço da casa na rede: sem ele, o pacote não sabe pra onde ir. Cada aparelho conectado tem um (na rede local, geralmente 192.168.x.x)."},
   {"id":"dgt0284-q02","topic":"DNS","q":"O DNS faz o quê quando você digita um site?","options":["Criptografa a conexão","Traduz o nome do site (ex.: exemplo.com) pro endereço IP do servidor","Acelera o download","Bloqueia vírus"],"answer":1,"why":"DNS é a agenda de contatos da internet: você lembra o nome, ele descobre o número (IP). Sem DNS, teríamos que decorar números pra cada site."},
   {"id":"dgt0284-q03","topic":"TCP × UDP","q":"O TCP é conhecido por ser…","options":["Rápido, mas sem garantia de entrega","Confiável: garante entrega, ordem e retransmite o que se perdeu","Usado só em Wi-Fi","Um tipo de cabo"],"answer":1,"why":"TCP é a entrega com confirmação: numera os pacotes, confere o recebimento e reenvia o que faltar. Páginas, e-mail e arquivos usam TCP."},
   {"id":"dgt0284-q04","topic":"TCP × UDP","q":"Pra uma videochamada ao vivo, geralmente se prefere UDP porque…","options":["Ele garante todos os pacotes","Ele é mais rápido e um pacotinho perdido não trava a conversa","Ele criptografa melhor","Ele não usa IP"],"answer":1,"why":"Ao vivo, atraso é pior que uma falhinha: o UDP manda sem esperar confirmação. Se um pacote se perde, a imagem dá uma engasgada e segue — melhor que congelar esperando retransmissão."},
   {"id":"dgt0284-q05","topic":"HTTP/HTTPS","q":"O “S” do HTTPS indica que…","options":["O site é mais rápido","A conversa entre navegador e servidor é criptografada","O site é oficial do governo","Só funciona no celular"],"answer":1,"why":"HTTPS = HTTP com criptografia (TLS): ninguém no caminho lê tua senha ou dados. O cadeado no navegador mostra isso. Site sem HTTPS pedindo senha: foge."},
   {"id":"dgt0284-q06","topic":"MAC × IP","q":"Qual a diferença entre endereço MAC e IP?","options":["São a mesma coisa","MAC identifica a placa de rede (físico); IP identifica o aparelho na rede (lógico, pode mudar)","IP é físico e MAC muda toda hora","MAC só existe em celular"],"answer":1,"why":"MAC vem de fábrica na placa, tipo o chassi do carro. IP é a placa/endereço atual na rede — muda quando você troca de Wi-Fi. Um identifica o aparelho, o outro localiza ele."},
   {"id":"dgt0284-q07","topic":"Switch × roteador","q":"O roteador da tua casa faz, principalmente, o quê?","options":["Liga os aparelhos da rede local à internet e encaminha pacotes entre redes","Guarda os arquivos da família","Amplifica o sinal de TV","Substitui o provedor"],"answer":0,"why":"Roteador é a ponte entre tua rede local e a internet: decide o caminho dos pacotes. O switch, por sua vez, conecta aparelhos dentro da mesma rede local."},
   {"id":"dgt0284-q08","topic":"DHCP","q":"Quando teu celular entra no Wi-Fi e “pega um IP sozinho”, quem entregou esse endereço?","options":["O DNS","O DHCP, que distribui endereços automaticamente na rede","O navegador","A operadora, por SMS"],"answer":1,"why":"DHCP é o recepcionista da rede: aparelho novo chegou, ele entrega um IP livre e as configurações básicas. Sem ele, tudo teria que ser configurado na mão."},
   {"id":"dgt0284-q09","topic":"Portas","q":"Em redes, uma “porta” (ex.: 443 do HTTPS) serve pra…","options":["Conectar o cabo","Identificar qual serviço/programa dentro do aparelho recebe os dados","Aumentar a banda","Trocar o IP"],"answer":1,"why":"IP acha o prédio; a porta acha o apartamento (o serviço). Um mesmo servidor atende web (443), e-mail e outros serviços ao mesmo tempo, cada um na sua porta."},
   {"id":"dgt0284-q10","topic":"Latência × banda","q":"Latência e largura de banda são…","options":["A mesma coisa","Latência é o atraso da viagem; banda é quantos dados passam por segundo","Latência é a velocidade do download","Banda é o tempo de resposta"],"answer":1,"why":"Banda é a largura da estrada (quantos carros por minuto); latência é o tempo da viagem. Jogo online sofre com latência alta mesmo com banda sobrando."},
   {"id":"dgt0284-q11","topic":"NAT","q":"O NAT permite que…","options":["Vários aparelhos da casa compartilhem um único IP público na internet","A internet fique gratuita","O Wi-Fi alcance mais longe","Cada aparelho tenha um site"],"answer":0,"why":"IP público é escasso: o roteador usa NAT pra traduzir os IPs internos (192.168.x.x) num só IP público. Pra internet, tua casa inteira parece um endereço só."},
   {"id":"dgt0284-q12","topic":"Diagnóstico","q":"O comando ping serve pra…","options":["Baixar arquivos","Testar se um endereço responde e medir o tempo de ida e volta","Trocar a senha do Wi-Fi","Limpar o cache"],"answer":1,"why":"Ping é o “alô, tá aí?” da rede: manda pacotinhos e mede a resposta. É o primeiro teste quando a conexão tá estranha — junto com traceroute, que mostra o caminho."}
  ],
  "open": [
   {"id":"dgt0284-o01","topic":"Caminho de um site","q":"Conte, em ordem, o que acontece quando você digita um site e aperta Enter.","hint":"Nome → endereço → conexão → pedido → resposta → página montada.","answer":"1) O DNS traduz o nome pro IP do servidor. 2) O navegador abre uma conexão (TCP, com criptografia se for HTTPS). 3) Ele pede a página (HTTP). 4) O servidor responde com os arquivos. 5) O navegador monta e mostra a página. Tudo isso em frações de segundo, em pacotes."},
   {"id":"dgt0284-o02","topic":"TCP × UDP","q":"Um jogo online e um download de arquivo: qual combina com TCP e qual com UDP? Por quê?","hint":"Um precisa de rapidez; o outro, de arquivo perfeito.","answer":"Jogo online: UDP — rapidez importa mais que um pacote perdido (a posição se atualiza no próximo). Download: TCP — o arquivo precisa chegar completo e na ordem, nem que demore um pouco mais. É a troca clássica: velocidade × garantia."},
   {"id":"dgt0284-o03","topic":"Diagnóstico","q":"A internet caiu em casa. Quais são teus primeiros três testes, em ordem?","hint":"Do mais simples pro mais fundo: aparelho, roteador, provedor.","answer":"1) Testar outro aparelho/site (é só um aparelho ou tudo?). 2) Olhar as luzes do roteador e reiniciar ele (desliga, espera 30s, liga). 3) Se nada voltar, testar com cabo ou ligar pro provedor — pode ser queda na rua. Método simples resolve a maioria."}
  ]
 },
 {
  "code": "DGT1334", "name": "Computação em Nuvem", "icon": "☁️",
  "questions": [
   {"id":"dgt1334-q01","topic":"O que é nuvem","q":"“Computação em nuvem” significa, no fundo…","options":["Computadores voando, literalmente","Usar computadores e serviços de outra empresa, pela internet, pagando pelo uso","Guardar tudo só no pendrive","Um programa específico da Google"],"answer":1,"why":"Nuvem é o computador dos outros, organizado como serviço: em vez de comprar servidor, você aluga capacidade pela internet e paga pelo que usa."},
   {"id":"dgt1334-q02","topic":"IaaS, PaaS, SaaS","q":"Gmail, Google Drive e WhatsApp Web são exemplos de…","options":["IaaS","PaaS","SaaS: software pronto, usado pelo navegador/app","Hardware"],"answer":2,"why":"SaaS é o software pronto pra usar: você não instala nem mantém servidor, só entra e usa. É o modelo mais “mastigado” da nuvem."},
   {"id":"dgt1334-q03","topic":"IaaS, PaaS, SaaS","q":"No IaaS, o que a empresa de nuvem entrega?","options":["O software pronto","A infraestrutura (servidores, rede, armazenamento) pra você montar o resto","Só o suporte técnico","Um site pronto"],"answer":1,"why":"IaaS é alugar o terreno e a estrutura: máquinas virtuais, rede e disco. Sistema operacional e aplicação ficam por tua conta — mais controle, mais trabalho."},
   {"id":"dgt1334-q04","topic":"IaaS, PaaS, SaaS","q":"Publicar teu site numa plataforma que cuida do servidor e você só entrega o código é…","options":["SaaS","PaaS","IaaS","On-premise"],"answer":1,"why":"PaaS é o meio-termo: a plataforma cuida da infraestrutura e do ambiente; você foca no código. É o modelo de serviços de deploy que você já usa nos teus projetos."},
   {"id":"dgt1334-q05","topic":"Escalabilidade","q":"Escalabilidade na nuvem é…","options":["Aumentar ou diminuir os recursos conforme a demanda","Trocar de empresa todo mês","Usar só servidores grandes","Desligar o site à noite"],"answer":0,"why":"Loja que vende muito na Black Friday precisa de mais capacidade só naquele pico. Na nuvem, você aumenta na hora e reduz depois — sem comprar máquina pra ficar parada o ano todo."},
   {"id":"dgt1334-q06","topic":"Custos","q":"O modelo de cobrança típico da nuvem é…","options":["Preço único pra sempre","Pagar pelo que usar (tempo, armazenamento, tráfego)","Grátis ilimitado","Pagar por funcionário"],"answer":1,"why":"Pay-as-you-go: usou, pagou. Isso barateia começar, mas exige atenção — recurso esquecido ligado continua cobrando, igual torneira aberta."},
   {"id":"dgt1334-q07","topic":"Containers","q":"Um container (Docker) é…","options":["Uma caixa de papelão pra servidor","Um pacote com a aplicação e tudo que ela precisa pra rodar igual em qualquer lugar","Um tipo de banco de dados","Um antivírus"],"answer":1,"why":"Container empacota código + dependências: “na minha máquina funciona” vira “funciona igual em todo lugar”. É a base de muito deploy moderno."},
   {"id":"dgt1334-q08","topic":"Deploy","q":"Fazer “deploy” de uma aplicação é…","options":["Apagar a aplicação","Publicar a aplicação num servidor pra ela ficar acessível aos usuários","Testar no teu computador","Fazer backup do código"],"answer":1,"why":"Deploy é colocar no ar: sair do teu computador e ir pro servidor onde as pessoas acessam. Teus sites publicados já passaram por isso."},
   {"id":"dgt1334-q09","topic":"Disponibilidade","q":"Por que serviços de nuvem espalham dados em várias regiões/datacenters?","options":["Pra gastar mais","Pra continuar funcionando se um local falhar e ficar mais perto dos usuários","Pra esconder os dados","Não espalham"],"answer":1,"why":"Se um datacenter cai (energia, desastre), outro assume. E dado perto do usuário chega mais rápido. Redundância é o nome do jogo."},
   {"id":"dgt1334-q10","topic":"CI/CD","q":"CI/CD significa, em resumo…","options":["Um tipo de servidor","Automatizar testes e publicação: cada mudança no código é testada e pode ir pro ar sozinha","Um banco de dados","Um protocolo de rede"],"answer":1,"why":"Integração e entrega contínuas: o robô testa e publica a cada alteração aprovada. Menos erro manual, atualização mais rápida e segura."},
   {"id":"dgt1334-q11","topic":"Segurança","q":"Na nuvem, a segurança é responsabilidade…","options":["Só da empresa de nuvem","Compartilhada: a empresa cuida da infraestrutura; você cuida dos teus dados, acessos e senhas","Só do usuário final","De ninguém"],"answer":1,"why":"Modelo de responsabilidade compartilhada: a nuvem protege o prédio; você tranca tua sala. Senha fraca e permissão aberta continuam sendo problema teu."},
   {"id":"dgt1334-q12","topic":"Custos","q":"Qual hábito evita surpresa na fatura da nuvem?","options":["Ligar o maior servidor possível","Monitorar o uso, desligar o que não usa e pôr alertas de gasto","Nunca olhar a fatura","Criar recursos novos todo dia"],"answer":1,"why":"Como paga pelo uso, recurso esquecido vira custo silencioso. Monitorar, alertar e desligar o ocioso é a faxina que mantém a nuvem barata."}
  ],
  "open": [
   {"id":"dgt1334-o01","topic":"IaaS, PaaS, SaaS","q":"Dê um exemplo de SaaS, um de PaaS e um de IaaS, explicando a diferença em uma frase cada.","hint":"Software pronto × plataforma pro teu código × infraestrutura crua.","answer":"SaaS: Gmail — software pronto, só usar. PaaS: plataforma de deploy onde você entrega o código e ela cuida do servidor. IaaS: alugar uma máquina virtual e montar tudo você mesmo. Quanto mais “cru”, mais controle e mais trabalho."},
   {"id":"dgt1334-o02","topic":"Vantagens","q":"Por que publicar um projeto pessoal na nuvem é melhor que deixar rodando no teu computador?","hint":"Pensa em disponibilidade, acesso e custo pra começar.","answer":"Na nuvem o projeto fica no ar 24h, acessível de qualquer lugar, sem depender do teu PC ligado e da tua internet de casa. E pra começar costuma sair barato ou grátis nos planos iniciais — você paga mais só se crescer."},
   {"id":"dgt1334-o03","topic":"Custos e cuidados","q":"Cite dois cuidados ao usar nuvem num projeto teu.","hint":"Um de custo e um de segurança.","answer":"Custo: monitorar o uso e desligar recursos esquecidos, com alerta de gasto. Segurança: senha forte + 2FA na conta e cuidado com permissões (nada de deixar dado público sem querer). Nuvem é poderosa — e cobra de quem não presta atenção."}
  ]
 }
];

/* Lote Estácio (2026-12-16): audioaulas 14–19 + videoaulas 02–03 */
window.PP_DATA.audio = window.PP_DATA.audio.concat([
 {id:"audioaula-14-condicionais",title:"Podcast 14 — Condicionais: if, else e decisões no código",format:"Podcast",duration:"17min15s",file:"audio/audioaula-14-condicionais.mp3",desc:"Coleguinha × Zé nas decisões do código: if, else, elif e operadores lógicos com exemplos do dia a dia — Introdução a Programação (DGT0232)."},
 {id:"audioaula-15-lacos",title:"Audioaula 15 — Laços de repetição: for, while",format:"Audioaula",duration:"15min50s",file:"audio/audioaula-15-lacos.mp3",desc:"For e while sem repetir código à toa: contador, condição de parada e o laço infinito que trava tudo — Introdução a Programação (DGT0232)."},
 {id:"audioaula-16-seguranca-da-informacao",title:"Podcast 16 — Segurança da informação: conceitos, ameaças e golpes",format:"Podcast",duration:"15min42s",file:"audio/audioaula-16-seguranca-da-informacao.mp3",desc:"Coleguinha × Zé na tríade CID, phishing, malware, senhas, 2FA, backup, ISO 27001 e LGPD — Introdução à Segurança da Informação (DGT0288)."},
 {id:"audioaula-17-fundamentos-de-redes",title:"Audioaula 17 — Fundamentos de redes: camadas e o caminho de um clique",format:"Audioaula",duration:"15min28s",file:"audio/audioaula-17-fundamentos-de-redes.mp3",desc:"OSI × TCP/IP, IP e NAT, portas, TCP × UDP, DNS e banda × latência — Fundamentos de Redes de Computadores (DGT0284)."},
 {id:"audioaula-18-computacao-em-nuvem",title:"Audioaula 18 — Computação em nuvem: o que é, modelos e quando usar",format:"Audioaula",duration:"13min57s",file:"audio/audioaula-18-computacao-em-nuvem.mp3",desc:"IaaS, PaaS e SaaS, nuvem pública/privada/híbrida, virtualização, container, serverless e responsabilidade compartilhada — Computação em Nuvem (DGT1334)."},
 {id:"audioaula-19-labvida",title:"Podcast 19 — LabVida: vida acadêmica, projeto e carreira",format:"Podcast",duration:"14min57s",file:"audio/audioaula-19-labvida.mp3",desc:"Coleguinha × Zé sobre autonomia no EAD, técnica de estudo, mapa da área, projeto, portfólio e ética — LabVida em Ciência da Computação 1 (DGT4924)."}
]);
window.PP_DATA.video = [
 {id:"videoaula-01-tcp-ip-camadas",title:"Videoaula 01 — TCP/IP e as camadas da rede",format:"Videoaula",duration:"10min08s",file:"video/videoaula-01-tcp-ip-camadas.mp4",desc:"A pilha TCP/IP camada por camada, com o caminho de um pacote da tua casa até o servidor — Fundamentos de Redes (DGT0284)."},
 {id:"videoaula-02-nuvem-sem-misterio",title:"Videoaula 02 — Computação em nuvem sem mistério",format:"Videoaula",duration:"11min11s",file:"video/videoaula-02-nuvem-sem-misterio.mp4",desc:"Virtualização, IaaS/PaaS/SaaS em diagramas, elasticidade e responsabilidade compartilhada — Computação em Nuvem (DGT1334)."},
 {id:"videoaula-03-seguranca-ameacas-defesas",title:"Videoaula 03 — Segurança: as ameaças e as defesas",format:"Videoaula",duration:"11min32s",file:"video/videoaula-03-seguranca-ameacas-defesas.mp4",desc:"Tríade CIA, phishing dissecado, senhas, dois fatores, criptografia, backup 3-2-1 e defesa em camadas — Segurança da Informação (DGT0288)."}
];
/* Lote Estácio 2 (2026-12-16): audioaulas 20–25 + videoaulas 04–05 — fecha 25 áudios + 5 vídeos */
window.PP_DATA.audio = window.PP_DATA.audio.concat([
 {id:"audioaula-20-funcoes-no-codigo",title:"Audioaula 20 — Funções no código: dividir pra conquistar",format:"Audioaula",duration:"17min46s",file:"audio/audioaula-20-funcoes-no-codigo.mp3",desc:"def, parâmetros × argumentos, return × print, escopo local/global e função pequena e testável — Introdução a Programação (DGT0232)."},
 {id:"audioaula-21-listas-e-dicionarios",title:"Podcast 21 — Listas, dicionários e coleções no dia a dia",format:"Podcast",duration:"17min20s",file:"audio/audioaula-21-listas-e-dicionarios.mp3",desc:"Coleguinha × Zé nas coleções: a lista que cresce, o dicionário que acha o valor pela chave e quando usar cada um — Introdução a Programação (DGT0232)."},
 {id:"audioaula-22-seguranca-senhas-criptografia",title:"Audioaula 22 — Segurança II: senhas, criptografia e autenticação",format:"Audioaula",duration:"17min16s",file:"audio/audioaula-22-seguranca-senhas-criptografia.mp3",desc:"Senha forte, hash, criptografia simétrica × assimétrica, HTTPS e autenticação em dois fatores — Introdução à Segurança da Informação (DGT0288)."},
 {id:"audioaula-23-redes-tcp-udp-dns-http",title:"Audioaula 23 — Redes II: TCP × UDP, portas, DNS e HTTP",format:"Audioaula",duration:"14min18s",file:"audio/audioaula-23-redes-tcp-udp-dns-http.mp3",desc:"Garantia de entrega × velocidade, portas como apartamentos do prédio, DNS traduzindo nome em número e HTTP/HTTPS na prática — Fundamentos de Redes de Computadores (DGT0284)."},
 {id:"audioaula-24-nuvem-na-pratica",title:"Podcast 24 — Nuvem na prática: VM, container, serverless e deploy",format:"Podcast",duration:"13min37s",file:"audio/audioaula-24-nuvem-na-pratica.mp3",desc:"Coleguinha × Zé subindo um site de verdade: IaaS, PaaS e SaaS, máquina virtual, container, serverless, custo e deploy — Computação em Nuvem (DGT1334)."},
 {id:"audioaula-25-logica-aplicada-revisao",title:"Audioaula 25 — Lógica aplicada e revisão: como cai na prova",format:"Audioaula",duration:"14min54s",file:"audio/audioaula-25-logica-aplicada-revisao.mp3",desc:"Revisão amarrando proposições, conectivos, tabela-verdade, quantificadores e conjuntos, com exercício comentado em voz alta — Matemática e Lógica (DGT0279)."}
]);
window.PP_DATA.video = window.PP_DATA.video.concat([
 {id:"videoaula-04-logica-tabela-verdade",title:"Videoaula 04 — Lógica e tabela-verdade: sem decorar, entendendo",format:"Videoaula",duration:"11min02s",file:"video/videoaula-04-logica-tabela-verdade.mp4",desc:"Proposição, conectivos ∧ ∨ ¬ → e a tabela-verdade montada passo a passo com exemplos do dia a dia — Matemática e Lógica (DGT0279)."},
 {id:"videoaula-05-programacao-variaveis-condicionais-lacos",title:"Videoaula 05 — Programação: variáveis, condicionais e laços",format:"Videoaula",duration:"11min23s",file:"video/videoaula-05-programacao-variaveis-condicionais-lacos.mp4",desc:"O trio que faz programa de verdade em diagramas animados: a variável guarda, o if decide e o laço repete — Introdução a Programação (DGT0232)."}
]);

/* Lote 26-30 (2026-12-22): complexidade, grafos em codigo, programacao dinamica, banco relacional, SQL — 30 audios */
window.PP_DATA.audio = window.PP_DATA.audio.concat([
 {id:"audioaula-26-complexidade-big-o",title:"Podcast 26 — Complexidade: Big O sem matemática assustadora",format:"Podcast",duration:"13min00s",file:"audio/audioaula-26-complexidade-big-o.mp3",desc:"Coleguinha × Zé no crescimento do trabalho: O(1), O(log n), O(n), O(n log n), O(n²), exponencial, e a estrutura certa mudando o custo — Estruturas de Dados e Algoritmos."},
 {id:"audioaula-27-grafos-em-codigo-busca",title:"Audioaula 27 — Grafos em código: busca em largura e profundidade",format:"Audioaula",duration:"12min22s",file:"audio/audioaula-27-grafos-em-codigo-busca.mp3",desc:"Dicionário de listas, conjunto de visitados, BFS com fila achando o caminho com menos saltos e DFS com pilha/recursão explorando até o fundo — Estruturas de Dados e Algoritmos."},
 {id:"audioaula-28-programacao-dinamica",title:"Audioaula 28 — Programação dinâmica: guardar resposta pra não repetir conta",format:"Audioaula",duration:"13min03s",file:"audio/audioaula-28-programacao-dinamica.mp3",desc:"Memoização × tabulação, Fibonacci de exponencial pra linear, troco, mochila e escada — estado, transição e caso base sem decorar — Estruturas de Dados e Algoritmos."},
 {id:"audioaula-29-banco-de-dados-relacional",title:"Podcast 29 — Banco de dados relacional: tabelas que conversam",format:"Podcast",duration:"13min06s",file:"audio/audioaula-29-banco-de-dados-relacional.mp3",desc:"Coleguinha × Zé aposentando a planilha misturada: tabela, chave primária, chave estrangeira, normalização, relacionamentos e ACID — Banco de Dados."},
 {id:"audioaula-30-sql-na-pratica",title:"Audioaula 30 — SQL na prática: SELECT, WHERE e JOIN",format:"Audioaula",duration:"15min00s",file:"audio/audioaula-30-sql-na-pratica.mp3",desc:"SELECT/FROM/WHERE, ORDER BY e LIMIT, INNER × LEFT JOIN, GROUP BY/HAVING, CRUD com WHERE conferido e parâmetro contra injeção — Banco de Dados."}
]);
