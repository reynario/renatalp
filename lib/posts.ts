// Artigos do blog, com publicado: true. Datas em AAAA-MM-DD. Um parágrafo pode
// trazer link no formato [texto](/caminho), que a página do artigo transforma em link.
export type Secao = { titulo: string; paragrafos: string[] };
export type Pergunta = { pergunta: string; resposta: string };

export type Post = {
  slug: string;
  titulo: string;
  descricao: string;
  palavraChave: string;
  publicadoEm: string;
  atualizadoEm?: string;
  publicado: boolean;
  imagem?: string;
  introducao: string[];
  secoes: Secao[];
  perguntas: Pergunta[];
};

export const posts: Post[] = [
  {
    slug: "quanto-custa-projeto-de-interiores",
    titulo: "Quanto custa um projeto de interiores em Feira de Santana",
    descricao:
      "Projeto de interiores a partir de R$ 497 por ambiente, entregue em 24 horas, ou R$ 3.000 o imóvel completo. Veja o que inclui e como pedir o seu.",
    palavraChave: "quanto custa projeto de interiores",
    publicadoEm: "2026-11-12",
    publicado: true,
    introducao: [
      "Se você está pensando em reformar, mobiliar ou planejar um ambiente, é natural querer saber quanto custa projeto de interiores antes de qualquer conversa. Faz sentido. Você quer comparar, entender o que recebe e decidir com calma.",
      "Neste artigo, eu explico o que entra em um projeto, a diferença entre projetar um ambiente ou o imóvel inteiro, os valores com que trabalho e os prazos de entrega. Também conto por que o projeto costuma pagar a si mesmo na hora da marcenaria.",
      "Sou a Renata Fidelis, designer de interiores e projetista de móveis planejados em Feira de Santana. São 23 anos dentro da marcenaria e mais de 1.000 ambientes projetados. Atendo aqui na cidade e também online, para todo o Brasil.",
    ],
    secoes: [
      {
        titulo: "O que está incluído em um projeto de interiores",
        paragrafos: [
          "Um projeto de interiores é o desenho completo de como o seu ambiente vai funcionar e como ele vai ficar. Ele organiza a circulação, os móveis, a luz e os materiais antes de qualquer obra começar.",
          "Na prática, você recebe a planta com o layout, que é a distribuição dos móveis no espaço. Recebe também as imagens em 3D, chamadas de renders, que mostram o ambiente pronto com cores, texturas e iluminação.",
          "Quando há móveis planejados, o projeto traz o detalhamento da marcenaria. Detalhamento é o conjunto de desenhos técnicos com divisões internas, portas, gavetas e acabamentos. É esse material que o marceneiro usa para orçar e produzir.",
          "Também entram as escolhas de acabamento: o padrão do MDF, as ferragens, a bancada e a iluminação. Como tenho pós-graduação em Iluminação e em Neurodesign, olho com cuidado para a luz e para a sensação que o espaço provoca em quem vive nele.",
          "O objetivo é simples. Você sabe exatamente o que vai receber antes de gastar com obra e móveis.",
        ],
      },
      {
        titulo: "Projeto de 1 ambiente ou imóvel completo: qual escolher",
        paragrafos: [
          "A escolha depende do tamanho da mudança que você quer fazer.",
          "O projeto de 1 ambiente é ideal quando o foco está em um espaço específico. Pode ser a cozinha que não funciona, o quarto que precisa de armário ou a sala que pede uma nova composição. Você resolve o ponto que mais incomoda, com atenção total a ele.",
          "O imóvel completo faz mais sentido quando você está mudando de casa, recebendo um apartamento novo ou reformando vários cômodos de uma vez. Aqui, o ganho está na unidade. Cores, materiais e marcenaria conversam entre si, e a casa inteira ganha a mesma linguagem.",
          "Uma boa forma de decidir é perguntar: o que eu vou mexer nos próximos meses? Se a resposta é um cômodo, comece por ele. Se são vários, pensar no conjunto evita retrabalho e escolhas que não combinam depois.",
          "Você pode conhecer o formato do [projeto de 1 ambiente](/#um-ambiente) na página inicial do site.",
        ],
      },
      {
        titulo: "Quanto custa: a partir de R$ 497 por ambiente e R$ 3.000 o imóvel completo",
        paragrafos: [
          "Chegamos à pergunta principal: quanto custa projeto de interiores comigo.",
          "O projeto de 1 ambiente começa a partir de R$ 497. O projeto do imóvel completo começa a partir de R$ 3.000.",
          "Uso a expressão \"a partir de\" porque cada casa tem a sua realidade. O valor final depende do tamanho do espaço, da quantidade de marcenaria e do nível de detalhamento que o seu caso pede. Antes de começar, você recebe o valor fechado, sem surpresa no meio do caminho.",
          "Quando você pesquisa projeto de interiores preço, vai encontrar formatos muito diferentes. Alguns cobram por metro quadrado, outros por hora, outros por etapa. Por isso, mais do que comparar números soltos, vale comparar o que está incluído em cada proposta.",
          "Pergunte sempre: o projeto traz detalhamento de marcenaria? Traz imagens em 3D? Indica os materiais? Essas respostas dizem mais sobre o valor real do que o preço sozinho.",
        ],
      },
      {
        titulo: "Por que o projeto economiza na marcenaria",
        paragrafos: [
          "Pode parecer que o projeto é um gasto a mais. Na prática, ele costuma proteger o investimento maior, que é a marcenaria.",
          "Móvel planejado é feito sob medida. Depois de produzido, qualquer erro custa caro para corrigir. Um nicho que não comporta a geladeira, uma porta que bate no puxador do armário vizinho ou uma tomada escondida atrás de um módulo são problemas que aparecem quando já é tarde.",
          "O projeto resolve tudo isso no papel, onde mudar custa pouco. Cada eletrodoméstico entra com a medida que o fabricante indica na ficha técnica. Cada porta é desenhada com o espaço de abertura previsto.",
          "Há também um ganho na hora de orçar. Com o detalhamento em mãos, você leva o mesmo projeto a mais de um marceneiro e compara propostas iguais. Sem projeto, cada profissional imagina uma solução diferente, e a comparação fica impossível.",
          "Minha trajetória ajuda aqui. Foram 23 anos dentro da marcenaria antes e durante a carreira no design. Eu desenho pensando em como o móvel vai ser cortado, montado e usado no dia a dia.",
        ],
      },
      {
        titulo: "Prazo: 24 horas para 1 ambiente, 7 dias para o completo",
        paragrafos: [
          "Prazo importa, principalmente quando a obra já tem data ou o marceneiro está esperando o desenho.",
          "O projeto de 1 ambiente é entregue em 24 horas. O projeto do imóvel completo é entregue em 7 dias.",
          "Esses prazos contam a partir do momento em que tenho as informações necessárias. Isso inclui as medidas do espaço, fotos, a lista de eletrodomésticos e uma boa conversa sobre como você usa cada cômodo.",
          "Quanto mais claro o seu pedido, mais fiel o projeto fica à sua rotina. Por isso, a conversa inicial é parte essencial do trabalho. É nela que eu entendo quem mora na casa, o que incomoda hoje e o que você quer sentir ao entrar no ambiente.",
        ],
      },
      {
        titulo: "Como pedir o seu, em Feira de Santana ou online",
        paragrafos: [
          "Se você procura uma designer de interiores em Feira de Santana, podemos conversar e, quando fizer sentido, visitar o espaço.",
          "Se você mora em outra cidade, o atendimento online funciona muito bem. Você envia as medidas, as fotos e as suas referências. Eu devolvo o projeto completo, pronto para levar ao marceneiro da sua região.",
          "O caminho é simples:",
          "1. Você me chama no WhatsApp e conta o que quer mudar.",
          "2. Combinamos o formato: 1 ambiente ou imóvel completo.",
          "3. Você envia medidas, fotos e a lista do que precisa caber no espaço.",
          "4. Eu desenvolvo o projeto e entrego no prazo combinado.",
          "Se tiver dúvida sobre como medir, eu oriento. Não precisa chegar com tudo pronto.",
        ],
      },
      {
        titulo: "Conclusão",
        paragrafos: [
          "Saber quanto custa projeto de interiores é o primeiro passo. O segundo é entender o que esse valor entrega: um ambiente pensado para a sua rotina, uma marcenaria sem erro e a tranquilidade de saber como tudo vai ficar antes de começar.",
          "Comigo, o projeto de 1 ambiente começa a partir de R$ 497, com entrega em 24 horas. O imóvel completo começa a partir de R$ 3.000, com entrega em 7 dias. Em Feira de Santana ou online, para todo o Brasil.",
        ],
      },
    ],
    perguntas: [
      {
        pergunta: "Quanto custa um projeto de interiores de 1 ambiente?",
        resposta: "A partir de R$ 497, com entrega em 24 horas depois de receber as informações do espaço.",
      },
      {
        pergunta: "O projeto do imóvel completo leva quanto tempo?",
        resposta: "7 dias, contados a partir do envio das medidas, fotos e referências.",
      },
      {
        pergunta: "Vocês atendem fora de Feira de Santana?",
        resposta:
          "Sim. O atendimento online vale para todo o Brasil, e o projeto sai pronto para o marceneiro da sua cidade.",
      },
    ],
  },
  {
    slug: "projeto-de-interiores-online",
    titulo: "Projeto de interiores online: como funciona e o que você recebe em 24 horas",
    descricao:
      "Veja como funciona o projeto de interiores online: o que enviar, o que você recebe e o prazo de 24 horas para 1 ambiente. A partir de R$ 497.",
    palavraChave: "projeto de interiores online",
    publicadoEm: "2026-11-19",
    publicado: true,
    introducao: [
      "Muita gente acha que projeto de interiores online é um projeto pela metade, feito sem conhecer a casa. Não é. Quando o processo é bem conduzido, você recebe o mesmo material de um atendimento presencial, sem depender de agenda de visita e morando em qualquer cidade.",
      "Neste artigo eu explico como funciona o meu atendimento online, o que você precisa me enviar, o que recebe de volta e em quanto tempo.",
      "Sou a Renata Fidelis, designer de interiores e projetista de móveis planejados em Feira de Santana. São 23 anos dentro da marcenaria e mais de 1.000 ambientes projetados, boa parte deles para clientes e lojas de outras cidades, sempre à distância.",
    ],
    secoes: [
      {
        titulo: "O que é um projeto de interiores online",
        paragrafos: [
          "É o projeto completo do seu ambiente, feito a partir das informações que você envia: medidas, fotos e uma conversa sobre a sua rotina. A diferença para o presencial está só em quem mede o espaço. No online, você mede com a minha orientação.",
          "O resultado é o mesmo. Você recebe a planta com a distribuição dos móveis, as imagens em 3D que mostram o ambiente pronto e o detalhamento técnico que o marceneiro usa para orçar e fabricar.",
        ],
      },
      {
        titulo: "O que você precisa me enviar",
        paragrafos: [
          "Quanto melhor a informação, mais fiel o projeto fica à sua casa. Eu peço quatro coisas.",
          "1. As medidas do ambiente: largura, comprimento e pé-direito, além da posição de portas, janelas, tomadas e pontos de água.",
          "2. Fotos de todos os lados do cômodo, com boa luz.",
          "3. A lista do que precisa caber ali: eletrodomésticos com modelo, móveis que ficam e o que você quer guardar.",
          "4. Referências do que você gosta e, tão importante quanto, do que não gosta.",
          "Não precisa chegar com tudo pronto. Se tiver dúvida de como medir, eu explico o passo a passo pelo WhatsApp. Uma trena e vinte minutos resolvem a maioria dos ambientes.",
        ],
      },
      {
        titulo: "Como é a conversa inicial",
        paragrafos: [
          "Antes de desenhar, eu preciso entender como você vive. Quem mora na casa, quem cozinha, onde cada um trabalha ou estuda, o que incomoda hoje e o que você quer sentir ao entrar no ambiente.",
          "Essa conversa acontece pelo WhatsApp, por mensagem ou por chamada, no horário que funcionar para você. É nela que o projeto deixa de ser um desenho bonito e passa a ser a solução para a sua rotina.",
        ],
      },
      {
        titulo: "O que você recebe",
        paragrafos: [
          "O projeto de 1 ambiente chega com três entregas.",
          "A primeira é a planta com o layout: onde fica cada móvel, as medidas de circulação e a posição dos pontos elétricos que o projeto pede.",
          "A segunda são as imagens em 3D, chamadas de renders. Elas mostram o ambiente pronto, com cores, materiais e iluminação. É o momento de ver, antes de gastar, se o resultado é o que você imagina.",
          "A terceira é o detalhamento da marcenaria: os desenhos técnicos com divisões internas, portas, gavetas, ferragens e acabamentos. Com ele, você pede orçamento a mais de um marceneiro e compara propostas iguais.",
          "Junto com o projeto vem a orientação das escolhas do ambiente: cor de parede, piso, bancada e iluminação. O olhar é o seu, do que funciona para a sua casa, e não o de quem precisa vender um produto.",
        ],
      },
      {
        titulo: "Em quanto tempo fica pronto",
        paragrafos: [
          "O projeto de 1 ambiente é entregue em 24 horas. O prazo conta a partir do momento em que tenho as medidas, as fotos e a conversa inicial feita.",
          "O projeto do imóvel completo é entregue em 7 dias.",
          "Consigo trabalhar com esses prazos porque passei 23 anos desenhando móveis planejados todos os dias. O processo já está organizado para que nada dependa de idas e vindas.",
        ],
      },
      {
        titulo: "Quanto custa",
        paragrafos: [
          "O projeto de 1 ambiente começa a partir de R$ 497. O imóvel completo começa a partir de R$ 3.000. O valor final depende do tamanho do espaço e da quantidade de marcenaria, e você recebe o valor fechado antes de começar.",
          "Expliquei os valores com mais detalhe no artigo [quanto custa um projeto de interiores](/blog/quanto-custa-projeto-de-interiores).",
        ],
      },
      {
        titulo: "O marceneiro da minha cidade consegue executar?",
        paragrafos: [
          "Consegue. O detalhamento é feito na linguagem da marcenaria, com as medidas e as especificações que qualquer profissional usa para cortar e montar. Você não fica preso a uma loja ou a um fornecedor.",
          "Se o marceneiro tiver dúvida durante a execução, ele pode falar comigo. Projeto bom é o que sai do papel sem retrabalho.",
        ],
      },
      {
        titulo: "Conclusão",
        paragrafos: [
          "Projeto de interiores online funciona quando três coisas estão bem feitas: as medidas, a conversa sobre a rotina e o detalhamento para a marcenaria. Com isso, a distância deixa de ser um problema.",
          "Comigo, o projeto de 1 ambiente começa a partir de R$ 497, com entrega em 24 horas, para qualquer cidade do Brasil. Você pode conhecer o formato do [projeto de 1 ambiente](/#um-ambiente) na página inicial.",
        ],
      },
    ],
    perguntas: [
      {
        pergunta: "Projeto de interiores online funciona de verdade?",
        resposta:
          "Sim. Com as medidas, as fotos e uma conversa sobre a rotina da casa, o projeto sai com planta, imagens em 3D e detalhamento, como no atendimento presencial.",
      },
      {
        pergunta: "Preciso contratar alguém para medir o ambiente?",
        resposta: "Não. Você mesmo mede com uma trena, com a minha orientação pelo WhatsApp.",
      },
      {
        pergunta: "Em quanto tempo recebo o projeto?",
        resposta:
          "O projeto de 1 ambiente é entregue em 24 horas depois do envio das informações. O imóvel completo, em 7 dias.",
      },
      {
        pergunta: "Posso usar o marceneiro da minha cidade?",
        resposta: "Sim. O detalhamento sai pronto para qualquer marceneiro orçar e fabricar.",
      },
    ],
  },
  {
    slug: "projeto-de-cozinha-planejada",
    titulo: "Projeto de cozinha planejada: o que definir antes de chamar o marceneiro",
    descricao: "Projeto de cozinha planejada: medidas dos eletrodomésticos, torre quente, ilha, tomadas e coifa. Veja o que definir antes de chamar o marceneiro.",
    palavraChave: "projeto de cozinha planejada",
    publicadoEm: "2026-11-17",
    publicado: true,
    introducao: [
      "Um bom projeto de cozinha planejada começa muito antes do primeiro orçamento de marcenaria. Ele começa quando você decide o que precisa caber, como você cozinha e por onde você circula no dia a dia.",
      "A cozinha é o ambiente com mais detalhes técnicos da casa. Tem água, gás, calor, eletricidade e muitos aparelhos. Por isso, é também onde um erro de medida mais aparece e mais custa para corrigir.",
      "Sou a Renata Fidelis, designer de interiores e projetista de móveis planejados em Feira de Santana, com 23 anos de marcenaria. Neste artigo, reúno o que eu defino com cada cliente antes de o marceneiro tirar a primeira medida."
    ],
    secoes: [
      {
        titulo: "As medidas dos eletrodomésticos vêm primeiro",
        paragrafos: [
          "Muita gente escolhe o armário e depois tenta encaixar a geladeira. O caminho certo é o inverso.",
          "Cada eletrodoméstico tem uma ficha técnica, o documento do fabricante com as dimensões do aparelho e o espaço que ele precisa em volta para ventilar e abrir a porta. É essa ficha que define o tamanho dos nichos, e não uma medida padrão.",
          "Por isso, eu peço a lista completa antes de desenhar: geladeira, fogão ou cooktop, forno, micro-ondas, lava-louças, depurador ou coifa. Se você ainda vai comprar algum, vale escolher o modelo antes do projeto, ou ao menos a faixa de tamanho.",
          "Quando falamos em medidas de cozinha planejada, o erro mais comum é o nicho da geladeira. A pessoa troca de modelo depois do móvel pronto, e a nova não entra ou fica sem ventilação. Com a ficha técnica no projeto, esse risco cai muito.",
          "Já vivi isso em um projeto. A cliente tinha escolhido uma geladeira duplex de 82 cm de largura, e eu deixei um espaço de 95 cm, já contando a ventilação e a abertura da porta. A cozinha estava praticamente pronta, com móveis planejados, bancadas de pedra, revestimentos e pontos elétricos instalados.",
          "Sem me avisar, ela comprou uma geladeira side by side, acreditando que caberia no mesmo espaço. O aparelho entrou, mas a porta batia na parede, não abria por completo e as gavetas não saíam.",
          "Para resolver, foi preciso desmontar parte dos móveis, refazer o armário superior, reduzir 50 cm da bancada da ilha, criar uma despensa vertical e mudar a tomada de lugar. A cozinha ficou pronta para a geladeira nova, mas com retrabalho, custo extra e atraso na obra.",
          "A lição é que não basta o eletrodoméstico caber no espaço. Ele precisa de ventilação e de folga para a porta abrir inteira. E qualquer troca de modelo durante a obra deve passar pelo profissional responsável antes da compra."
        ]
      },
      {
        titulo: "Torre quente, pia e cooktop: a ordem que poupa passos",
        paragrafos: [
          "Torre quente é a coluna de armário onde ficam o forno e o micro-ondas, um sobre o outro, na altura das mãos. Ela evita que você precise se abaixar para tirar uma assadeira do forno.",
          "A posição dela faz toda a diferença. Eu defendo a torre quente longe da pia e perto da bancada de preparo. Assim, você tira a travessa quente e apoia logo ao lado, sem atravessar a cozinha com ela nas mãos.",
          "Esse cuidado poupa as costas e deixa a rotina mais segura. Também evita que o vapor e o calor fiquem perto da área molhada.",
          "A lógica geral da cozinha segue o caminho dos alimentos. Primeiro você guarda, depois lava, depois prepara e por fim cozinha. Quando geladeira, pia, bancada e cooktop seguem essa sequência, você dá menos passos e cozinha com mais conforto.",
          "Entre a pia e o cooktop, o ideal é ter uma bancada livre para cortar e montar os pratos. É ali que a cozinha realmente acontece."
        ]
      },
      {
        titulo: "Ilha ou península: quando cada uma funciona",
        paragrafos: [
          "A cozinha planejada com ilha é um desejo frequente. Ilha é uma bancada solta no meio do ambiente, com acesso pelos quatro lados. Península é uma bancada presa à parede ou ao armário por uma das pontas.",
          "A ilha funciona bem quando há espaço para circular confortavelmente em volta dela. Ela pode receber o cooktop, a pia ou servir apenas como área de apoio e refeições rápidas.",
          "A península costuma ser a melhor solução em cozinhas mais estreitas ou integradas à sala. Ela entrega bancada extra e lugar para sentar, sem fechar a passagem.",
          "A pergunta que eu faço é: quantas pessoas usam a cozinha ao mesmo tempo? Se for comum ter duas ou mais cozinhando juntas, a circulação precisa ser pensada com ainda mais cuidado.",
          "Se a ilha receber cooktop ou pia, o projeto precisa prever a passagem de água, esgoto, gás e energia pelo piso. Isso é decidido antes da obra, não depois."
        ]
      },
      {
        titulo: "Tomadas, coifa e duto: o que costuma ser esquecido",
        paragrafos: [
          "Algumas decisões parecem pequenas e acabam sendo as mais difíceis de corrigir.",
          "A primeira são as tomadas. É comum o marceneiro instalar o módulo e a tomada ficar escondida atrás dele. No projeto, cada ponto elétrico é marcado no lugar certo: para os aparelhos embutidos, para a bancada e para os eletroportáteis do dia a dia.",
          "A segunda é a coifa. Coifa é o equipamento sobre o cooktop que puxa a fumaça e a gordura. Quando ela tem saída para fora, precisa de um duto, que é o tubo que leva o ar até o exterior.",
          "Muitas vezes, o armário aéreo é desenhado sem espaço para esse duto passar. O resultado é um armário cortado na obra ou uma coifa instalada de forma improvisada. Prever o caminho do duto no projeto resolve isso.",
          "A terceira é a abertura das portas. Uma porta de armário que bate no puxador vizinho, na geladeira ou na parede incomoda todos os dias. No projeto, eu confiro o giro de cada porta e de cada gaveta, especialmente nos cantos."
        ]
      },
      {
        titulo: "Materiais: MDF, ferragens e bancada",
        paragrafos: [
          "O MDF é a chapa de madeira reconstituída usada na maior parte dos móveis planejados. Ele vem com diferentes acabamentos e padrões, e cada um tem um comportamento na limpeza e no dia a dia. Na cozinha, que tem umidade e gordura, a escolha do acabamento merece atenção.",
          "As ferragens são as dobradiças, corrediças de gaveta e sistemas de abertura. São elas que fazem a porta fechar com suavidade e a gaveta deslizar com peso dentro. Uma marcenaria bonita com ferragem fraca perde qualidade rápido.",
          "A bancada é a superfície de trabalho, normalmente em pedra natural ou material industrializado. Ela define a altura de uso, a instalação da pia e do cooktop e boa parte da estética da cozinha.",
          "No projeto, esses três itens são escolhidos juntos. A cor do MDF conversa com a bancada, e as ferragens são indicadas de acordo com o peso e o uso de cada módulo.",
          "A iluminação embutida entra na mesma conta. Na cozinha, é comum ter fita de LED sob os armários aéreos ou dentro dos nichos. E aqui o barato pode sair muito caro.",
          "Em um dos meus projetos, já na fase final da instalação dos móveis, orientei o cliente sobre a compra das fitas de LED e indiquei fornecedores de confiança. Como o orçamento estava apertado, ele comprou um material muito mais barato, de procedência duvidosa.",
          "As fitas foram instaladas e tudo parecia funcionar bem. No fim do ano, a família viajou e, na volta, encontrou parte do painel da sala de TV queimada, com sinais de um princípio de incêndio.",
          "Foi preciso trocar o painel, desmontar móveis para retirar todas as fitas da casa, revisar a instalação elétrica e recuperar a pintura danificada. O que parecia economia virou um prejuízo muito maior, além do risco para a família.",
          "Por isso, no projeto, eu indico o material e o fornecedor da iluminação junto com o MDF e as ferragens. Qualidade de material e de instalação não é luxo. É segurança."
        ]
      },
      {
        titulo: "O que o marceneiro precisa receber",
        paragrafos: [
          "Quando o projeto de cozinha planejada está pronto, o marceneiro deve receber um material que não deixe espaço para adivinhação.",
          "Isso inclui:",
          "1. Planta com as medidas reais do ambiente, conferidas no local.",
          "2. Lista dos eletrodomésticos com modelo e ficha técnica.",
          "3. Detalhamento de cada módulo: portas, gavetas, prateleiras e divisões internas.",
          "4. Posição de tomadas, pontos de água, esgoto e gás.",
          "5. Caminho do duto da coifa, quando houver.",
          "6. Especificação do MDF, das ferragens e da bancada.",
          "7. Imagens em 3D para mostrar como a cozinha deve ficar.",
          "Com esse material, você também pode pedir orçamento a mais de um marceneiro e comparar propostas iguais. Se quiser entender os valores e prazos do projeto, eu explico em [quanto custa um projeto de interiores](/blog/quanto-custa-projeto-de-interiores)."
        ]
      },
      {
        titulo: "Conclusão",
        paragrafos: [
          "Um projeto de cozinha planejada bem feito é aquele que resolve tudo no papel. As medidas dos eletrodomésticos vêm primeiro, a torre quente fica no lugar que poupa passos, a ilha ou a península respeita a circulação e nenhuma tomada fica escondida.",
          "Assim, a marcenaria chega para executar, e não para improvisar. E você ganha uma cozinha que funciona do jeito que você cozinha.",
          "Atendo em Feira de Santana e online, para todo o Brasil."
        ]
      }
    ],
    perguntas: [
      {
        pergunta: "O que é torre quente na cozinha planejada?",
        resposta: "É a coluna de armário onde ficam forno e micro-ondas, um sobre o outro, na altura das mãos."
      },
      {
        pergunta: "Preciso comprar os eletrodomésticos antes do projeto?",
        resposta: "O ideal é ter os modelos definidos, porque a ficha técnica de cada um define o tamanho dos nichos."
      },
      {
        pergunta: "Ilha ou península: qual é melhor?",
        resposta: "A ilha pede espaço para circular em volta. A península costuma funcionar melhor em cozinhas estreitas ou integradas."
      }
    ]
  },
  {
    slug: "quarto-infantil-planejado",
    titulo: "Quarto infantil planejado: como projetar um quarto que cresce com a criança",
    descricao:
      "Quarto infantil planejado: cores, iluminação, piso, móveis que mudam de função e segurança. Veja como projetar um quarto que acompanha cada fase.",
    palavraChave: "quarto infantil planejado",
    publicadoEm: "2026-11-26",
    publicado: true,
    introducao: [
      "Quem monta o quarto de um bebê quase sempre pensa no berço, na cômoda e na cor da parede. Mas a criança cresce rápido. Em poucos anos o berço vira cama, o trocador vira escrivaninha e o quarto que era só para dormir passa a ser também lugar de brincar, estudar e receber os amigos.",
      "Um quarto infantil planejado leva essa mudança em conta desde o primeiro desenho. A ideia não é fazer um quarto \"de criança\" que precisa ser desmontado em três anos, e sim uma base que acompanha cada fase com poucas trocas.",
      "Sou a Renata Fidelis, designer de interiores em Feira de Santana, com pós-graduação em Design de Mobiliário, Iluminação e Neurodesign. Neste artigo, mostro como eu penso o quarto infantil por inteiro: cores, luz, piso, móveis e o que muda de uma fase para a outra."
    ],
    secoes: [
      {
        titulo: "Comece pela rotina, não pelo tema",
        paragrafos: [
          "O tema é a parte mais divertida de escolher, e também a que passa mais rápido. O personagem favorito aos 4 anos raramente é o mesmo aos 8.",
          "Por isso, eu começo perguntando como a criança vive o quarto. Onde ela brinca? Onde vai estudar quando chegar a hora? Divide o quarto com um irmão? Recebe amigos para dormir? A partir dessas respostas eu defino as áreas do quarto: dormir, brincar, guardar e, mais tarde, estudar.",
          "O tema entra nos itens fáceis de trocar: roupa de cama, quadros, almofadas, um papel de parede em uma só parede. A base, que é o que custa mais para refazer, fica neutra e duradoura."
        ]
      },
      {
        titulo: "Cores: base calma e detalhes que mudam",
        paragrafos: [
          "Uma base em tons suaves, como areia, off-white, verde claro ou rosa queimado, deixa o quarto mais tranquilo para o sono e combina com qualquer fase. As cores mais fortes entram nos detalhes: uma cabeceira, uma estante, os objetos de decoração.",
          "Aqui o neurodesign ajuda bastante. Ambientes com muita informação visual, cores saturadas em todas as paredes e muitos estímulos ao mesmo tempo podem deixar a criança mais agitada na hora de dormir. Um quarto equilibrado acolhe sem cansar."
        ]
      },
      {
        titulo: "Iluminação em camadas",
        paragrafos: [
          "O quarto infantil pede pelo menos três tipos de luz.",
          "A luz geral, no teto, serve para arrumar, limpar e brincar. A luz de tarefa, sobre a escrivaninha, aparece quando começam as lições de casa e precisa iluminar o papel sem fazer sombra da mão. E a luz indireta, mais baixa e quente, é a luz do fim do dia: um nicho iluminado, uma fita de LED atrás da cabeceira ou um abajur.",
          "A luz quente e baixa à noite ajuda a criança a desacelerar antes de dormir. Já a luz fria e forte deve ficar para as atividades do dia.",
          "Um cuidado importante: a fita de LED precisa ser de boa procedência e instalada por quem entende. No quarto de criança, segurança elétrica vem antes de qualquer efeito bonito."
        ]
      },
      {
        titulo: "Piso, tapete e revestimentos",
        paragrafos: [
          "A criança passa muito tempo no chão. O piso precisa ser fácil de limpar e confortável ao toque. Pisos vinílicos e laminados são escolhas comuns por serem mais quentes que o porcelanato, mas o porcelanato também funciona bem com um tapete grande e macio na área de brincar.",
          "Nas paredes, tinta lavável faz toda a diferença nos primeiros anos. Papel de parede funciona melhor em uma parede de destaque, longe da altura das mãos pequenas."
        ]
      },
      {
        titulo: "Móveis que acompanham as fases",
        paragrafos: [
          "É aqui que o planejamento mais aparece. Algumas escolhas que eu uso para o quarto crescer junto com a criança:",
          "1. Berço que vira cama. Alguns modelos se transformam em mini cama e adiam a troca do móvel.",
          "2. Cômoda com trocador removível. Quando a fase das fraldas acaba, o trocador sai e a cômoda continua.",
          "3. Escrivaninha com espaço previsto. Mesmo que ela só entre depois, o lugar dela e a tomada já ficam definidos no projeto.",
          "4. Armário com interior ajustável. Prateleiras e cabideiros que mudam de altura acompanham o tamanho das roupas e a autonomia da criança.",
          "5. Nichos e estantes baixas. No começo guardam brinquedos ao alcance da criança. Depois viram lugar de livros e coleções.",
          "Os móveis planejados entram nessa conta como uma das peças do projeto, junto com a cama, a cadeira, o tapete e a decoração. O que importa é que tudo converse e caiba com folga para circular."
        ]
      },
      {
        titulo: "Segurança vem junto com o desenho",
        paragrafos: [
          "Um quarto infantil bonito precisa ser seguro. Alguns pontos que eu confiro em todo projeto:",
          "1. Móveis altos fixados na parede, para não tombar.",
          "2. Cantos arredondados nos móveis da altura da criança.",
          "3. Tomadas com protetor e longe da cama.",
          "4. Nada de cordões de cortina ao alcance.",
          "5. Prateleiras altas só para o que a criança não deve pegar sozinha."
        ]
      },
      {
        titulo: "Como o projeto 3D ajuda a decidir",
        paragrafos: [
          "No projeto 3D você vê o quarto pronto antes da obra: as cores aplicadas, a luz de cada momento e a posição dos móveis. Fica mais fácil decidir entre duas paletas, testar se a escrivaninha cabe sem apertar a passagem e mostrar para a criança como vai ficar o quarto dela.",
          "Se quiser entender como funciona o projeto feito a distância, eu explico em [projeto de interiores online](/blog/projeto-de-interiores-online)."
        ]
      },
      {
        titulo: "Conclusão",
        paragrafos: [
          "Um quarto infantil planejado não é o quarto mais cheio de detalhes, e sim o que funciona hoje e continua funcionando daqui a alguns anos. Base neutra, luz em camadas, piso confortável, móveis que mudam de função e segurança em cada canto.",
          "Atendo em Feira de Santana e online, para todo o Brasil. Me conte a idade da criança e as medidas do quarto."
        ]
      }
    ],
    perguntas: [
      {
        pergunta: "Como fazer um quarto infantil que dure vários anos?",
        resposta: "Com base neutra nas paredes e nos móveis maiores, e o tema nos itens fáceis de trocar, como roupa de cama, quadros e almofadas."
      },
      {
        pergunta: "Qual a melhor iluminação para quarto de criança?",
        resposta: "Luz geral no teto, luz de tarefa na escrivaninha e luz indireta quente para a noite."
      },
      {
        pergunta: "Vale a pena fazer móveis planejados no quarto infantil?",
        resposta: "Vale quando o projeto já prevê as próximas fases, como armário com interior ajustável e lugar para a escrivaninha."
      }
    ]
  },
  {
    slug: "apartamento-na-planta-o-que-fazer",
    titulo: "Apartamento na planta: o que fazer antes de comprar móveis",
    descricao:
      "Comprou apartamento na planta? Veja o que fazer antes de comprar móveis: planta executiva, prazo de personalização, marcenaria e checklist das chaves.",
    palavraChave: "apartamento na planta o que fazer",
    publicadoEm: "2026-12-04",
    publicado: true,
    introducao: [
      "Comprar um apartamento na planta dá tempo para planejar. Entre a assinatura do contrato e a entrega das chaves, há meses para pensar em como você quer viver ali. O problema é que muita gente usa esse tempo para escolher sofá e geladeira, e deixa para depois justamente o que só dá para mudar agora.",
      "Neste artigo, mostro o que fazer com um apartamento na planta antes de comprar qualquer móvel: os documentos que você deve pedir, o que dá para personalizar com a construtora, quando definir a marcenaria e o que conferir no dia da entrega.",
      "Sou a Renata Fidelis, designer de interiores em Feira de Santana. Antes de desenhar ambientes, passei 23 anos desenhando móveis. Por isso eu começo pelo que a obra ainda permite mudar, e não pela decoração."
    ],
    secoes: [
      {
        titulo: "1. Peça a planta executiva à construtora",
        paragrafos: [
          "A planta que aparece no folheto de vendas serve para vender. Ela mostra os ambientes, mas não traz o que importa para o projeto: posição exata de tomadas, interruptores, pontos de água e esgoto, altura do forro, vigas, pilares e shafts.",
          "Por isso, o primeiro passo é pedir a planta executiva, ou pelo menos as plantas de arquitetura, elétrica e hidráulica da sua unidade. Algumas construtoras entregam esse material no portal do cliente; outras enviam quando você pede.",
          "Com essas plantas, o projeto de interiores sai das medidas reais do seu apartamento, e não de uma estimativa."
        ]
      },
      {
        titulo: "2. Use o prazo de personalização a seu favor",
        paragrafos: [
          "Muitas construtoras abrem um período para o comprador pedir mudanças na unidade antes do acabamento. O que pode ser alterado, o custo e a data limite mudam de empresa para empresa, então vale perguntar logo no começo da obra.",
          "Os pedidos que mais fazem diferença depois:",
          "1. Tomadas e pontos de luz no lugar onde os móveis vão ficar, e não onde a planta padrão colocou.",
          "2. Ponto de iluminação no teto pensado para a mesa de jantar e para a cama.",
          "3. Pontos de água e esgoto revistos se a cozinha ou a lavanderia vão mudar de desenho.",
          "4. Rebaixo de gesso já previsto nos ambientes que vão receber iluminação indireta.",
          "Mudar uma tomada no papel custa pouco. Mudar depois do piso e da pintura prontos significa quebrar, refazer e repintar."
        ]
      },
      {
        titulo: "3. Defina a marcenaria antes do acabamento",
        paragrafos: [
          "A marcenaria é a parte do apartamento que mais depende das medidas e dos pontos de instalação. Quando o projeto dos móveis planejados fica pronto antes do acabamento, ele avisa a obra do que precisa: a tomada que vai ficar dentro do nicho da TV, o ponto da coifa, o espaço da geladeira, o reforço na parede para a prateleira.",
          "Isso não quer dizer contratar o marceneiro meses antes da entrega. Quer dizer ter o projeto de interiores pronto, com planta e detalhamento, para que os pedidos à construtora e o orçamento da marcenaria saiam do mesmo desenho.",
          "Se quiser entender o que entra em um projeto e quanto ele custa, eu explico em [quanto custa um projeto de interiores](/blog/quanto-custa-projeto-de-interiores)."
        ]
      },
      {
        titulo: "4. Pense o apartamento inteiro, não um cômodo por vez",
        paragrafos: [
          "Em apartamento novo, é comum resolver a cozinha primeiro e o resto \"quando der\". O risco é a sala ganhar um tom de madeira que não conversa com a cozinha integrada, ou a iluminação de um ambiente brigar com a do outro.",
          "No projeto de interiores do apartamento completo, a paleta, os materiais e a luz são definidos juntos. Você pode executar em etapas, mas cada etapa segue o mesmo plano."
        ]
      },
      {
        titulo: "O que esperar para comprar",
        paragrafos: [
          "Promoção de sofá, mesa ou geladeira aparece o ano inteiro, e é tentador comprar antes da entrega. Só que cada uma dessas peças tem medida, e a medida precisa caber no apartamento real, com a porta, a circulação e as tomadas no lugar.",
          "Antes de comprar, espere ter três coisas:",
          "1. O layout do ambiente, com a posição de cada móvel e o espaço para circular em volta.",
          "2. As medidas dos nichos da marcenaria onde a peça vai entrar, como a geladeira, o forno e a TV.",
          "3. A paleta de cores e materiais, para o sofá e a mesa conversarem com a madeira e o piso.",
          "Com o projeto em mãos, você compra na promoção com segurança, porque já sabe a largura máxima do sofá e a altura que cabe no nicho da geladeira."
        ]
      },
      {
        titulo: "5. Meça de novo na entrega das chaves",
        paragrafos: [
          "Mesmo com a planta executiva em mãos, a obra pronta pode ter pequenas diferenças: uma parede fora de esquadro, uma tomada que mudou de lugar, um pilar um pouco maior. Por isso, na entrega das chaves, as medidas são conferidas no local antes de a marcenaria fabricar qualquer peça.",
          "É essa conferência que evita o armário que não fecha e o nicho que ficou curto para a geladeira."
        ]
      },
      {
        titulo: "6. Quanto tempo leva do projeto à montagem",
        paragrafos: [
          "O tempo total depende do tamanho do apartamento e da agenda do marceneiro. A sequência, porém, é sempre a mesma:",
          "1. Projeto de interiores com 3D, planta e detalhamento.",
          "2. Pedidos de personalização à construtora, dentro do prazo dela.",
          "3. Orçamento da marcenaria com o projeto em mãos.",
          "4. Conferência das medidas na entrega das chaves.",
          "5. Fabricação e montagem.",
          "Quem começa o projeto durante a obra chega à entrega das chaves com o orçamento fechado e a marcenaria pronta para começar. Quem deixa para depois costuma morar meses com caixas no chão."
        ]
      },
      {
        titulo: "Checklist para a entrega das chaves",
        paragrafos: [
          "Leve esta lista no dia da vistoria:",
          "1. Planta do projeto de interiores impressa ou no celular.",
          "2. Conferir se as tomadas e pontos pedidos na personalização estão no lugar.",
          "3. Medir as paredes onde vão os móveis planejados.",
          "4. Testar todas as tomadas e interruptores.",
          "5. Conferir pontos de água, esgoto e gás da cozinha e da lavanderia.",
          "6. Anotar e fotografar tudo o que precisa de ajuste pela construtora."
        ]
      },
      {
        titulo: "Conclusão",
        paragrafos: [
          "Um apartamento na planta é a melhor chance de acertar a casa antes da obra terminar. Peça a planta executiva, use o prazo de personalização, defina a marcenaria antes do acabamento e confira as medidas na entrega. Assim os móveis chegam para encaixar, e não para improvisar.",
          "Atendo em Feira de Santana e online, para todo o Brasil. Mande a planta do seu apartamento e me conte em que fase está a obra."
        ]
      }
    ],
    perguntas: [
      {
        pergunta: "Quando devo começar o projeto de interiores de um apartamento na planta?",
        resposta: "Durante a obra, antes do prazo de personalização da construtora, para que tomadas e pontos já saiam no lugar certo."
      },
      {
        pergunta: "O que pedir à construtora antes da entrega?",
        resposta: "A planta executiva ou as plantas de arquitetura, elétrica e hidráulica da unidade, e as regras e o prazo da personalização."
      },
      {
        pergunta: "Posso fechar a marcenaria antes de receber as chaves?",
        resposta: "Pode fechar o orçamento com o projeto pronto, mas a fabricação só começa depois de conferir as medidas no apartamento entregue."
      }
    ]
  },
  {
    slug: "orcamento-de-moveis-planejados",
    titulo: "Orçamento de móveis planejados: 5 perguntas para fazer ao marceneiro",
    descricao:
      "Orçamento de móveis planejados: o que perguntar ao marceneiro sobre projeto, MDF, ferragens, o que está incluso, prazo e garantia antes de fechar.",
    palavraChave: "orçamento de móveis planejados",
    publicadoEm: "2026-12-04",
    publicado: true,
    introducao: [
      "Quem já pediu orçamento de móveis planejados a três marceneiros conhece a cena: três valores muito diferentes para o mesmo ambiente. Um parece caro demais, outro parece bom demais, e fica difícil saber quem está certo.",
      "Na maioria das vezes, ninguém está errado. Cada um orçou uma casa diferente, porque cada um imaginou medidas, materiais e acabamentos do seu jeito.",
      "Sou a Renata Fidelis, designer de interiores e projetista de móveis planejados em Feira de Santana, com 23 anos de marcenaria. Neste artigo, reúno as 5 perguntas que eu recomendo fazer antes de fechar qualquer orçamento, e mostro por que todas ficam mais fáceis quando o projeto já está pronto."
    ],
    secoes: [
      {
        titulo: "1. O orçamento segue um projeto com medidas?",
        paragrafos: [
          "Essa é a pergunta que organiza todas as outras.",
          "Sem planta e sem vista cotada, que é o desenho de cada parede com todas as medidas marcadas, cada marceneiro orça a partir da própria interpretação. Um conta com gaveteiro, outro com prateleira. Um faz o armário até o teto, outro para no meio. O preço muda, e a comparação deixa de fazer sentido.",
          "Quando todos recebem o mesmo projeto, a conversa muda. Você passa a comparar preço, prazo e qualidade de execução, e não ideias diferentes de cozinha ou de quarto.",
          "Pergunte também quem vai tirar as medidas finais no local antes da produção. A medida conferida na obra, com piso e parede prontos, é a que vale."
        ]
      },
      {
        titulo: "2. Quais materiais entram em cada parte do móvel?",
        paragrafos: [
          "O MDF é a chapa de madeira reconstituída usada na maior parte dos móveis planejados. Mas não existe um MDF só. Ele muda de espessura, de marca e de acabamento, e cada parte do móvel pode usar uma chapa diferente.",
          "Peça para o orçamento dizer, parte por parte:",
          "1. A espessura e a marca do MDF da caixa, que é a estrutura do armário.",
          "2. A espessura e o acabamento das portas e frentes de gaveta.",
          "3. O material do fundo dos armários.",
          "É comum um orçamento mais barato usar uma chapa mais fina na caixa ou um fundo mais frágil. Por fora, o móvel parece igual. Com o tempo, a diferença aparece em prateleiras que envergam e portas que desalinham."
        ]
      },
      {
        titulo: "3. Quais ferragens estão no preço?",
        paragrafos: [
          "As ferragens são as peças que fazem o móvel funcionar: dobradiças, corrediças de gaveta, puxadores e sistemas de abertura.",
          "Corrediça telescópica é o trilho que deixa a gaveta abrir por inteiro. Dobradiça com amortecedor é a que fecha a porta devagar, sem bater. Os dois fazem muita diferença no uso diário.",
          "É aqui que o orçamento barato costuma economizar. Pergunte a marca e o modelo de cada ferragem e se elas estão incluídas no valor. Uma marcenaria bonita com ferragem fraca perde qualidade rápido."
        ]
      },
      {
        titulo: "4. O que está incluso e o que fica de fora?",
        paragrafos: [
          "Um valor só faz sentido quando você sabe o que ele cobre. Confira item por item:",
          "1. Frete e transporte até a sua casa.",
          "2. Montagem e instalação.",
          "3. Tampos e pedras das bancadas.",
          "4. Iluminação embutida nos móveis, como fitas de LED em nichos e armários.",
          "5. Puxadores e acessórios internos, como cestos, divisórias e cabideiros.",
          "O que fica de fora do orçamento não desaparece. Vira gasto depois, muitas vezes no meio da obra, quando não dá mais para negociar com calma."
        ]
      },
      {
        titulo: "5. Prazo e garantia estão no contrato?",
        paragrafos: [
          "Peça por escrito a data de entrega, a data de instalação e o prazo de garantia dos móveis e das ferragens.",
          "Combinado de boca não protege ninguém. Com o contrato, você sabe o que esperar, o marceneiro sabe o que entregar e qualquer ajuste depois tem uma base clara.",
          "Vale perguntar também como funciona a assistência se uma porta desalinhar ou uma corrediça falhar nos primeiros meses."
        ]
      },
      {
        titulo: "Por que o projeto vem antes do orçamento",
        paragrafos: [
          "Repare que quase todas as perguntas ficam simples quando o projeto existe.",
          "Com o projeto pronto, você já tem o layout de cada ambiente, as medidas, as cores, os materiais, os pisos, os revestimentos e a iluminação definidos. O marceneiro recebe tudo isso e orça exatamente o que foi desenhado.",
          "Isso traz três vantagens:",
          "1. Comparação justa. Todo marceneiro orça a mesma casa, e você compara preço de verdade.",
          "2. Menos surpresa na obra. Tomadas, pontos de água, eletrodomésticos e iluminação já estão previstos no papel.",
          "3. Liberdade para escolher. O projeto é seu. Você executa com o marceneiro que oferecer a melhor proposta.",
          "E como eu penso o ambiente por inteiro, e não só os móveis, a marcenaria conversa com o piso, com a cor das paredes e com a luz de cada canto. O móvel deixa de ser uma peça solta e passa a fazer parte da casa.",
          "Se quiser entender valores e prazos do projeto, eu explico em [quanto custa um projeto de interiores](/blog/quanto-custa-projeto-de-interiores). Se o ambiente for a cozinha, veja também [o que definir antes de chamar o marceneiro](/blog/projeto-de-cozinha-planejada)."
        ]
      },
      {
        titulo: "Conclusão",
        paragrafos: [
          "Um orçamento de móveis planejados só é bom quando você sabe exatamente o que está comprando. Pergunte sobre o projeto, os materiais, as ferragens, o que está incluso e o que está no contrato.",
          "Com essas respostas na mão, e com um projeto que todos sigam, a escolha deixa de ser um palpite e vira uma decisão segura.",
          "Atendo em Feira de Santana e online, para todo o Brasil. Antes de fechar os móveis, faça o projeto."
        ]
      }
    ],
    perguntas: [
      {
        pergunta: "Por que os orçamentos de móveis planejados variam tanto?",
        resposta: "Porque, sem um projeto com medidas, cada marceneiro orça um móvel diferente, com materiais e acabamentos diferentes."
      },
      {
        pergunta: "O que deve constar no orçamento de móveis planejados?",
        resposta: "Medidas, espessura e marca do MDF de cada parte, ferragens, o que está incluso (frete, instalação, pedras, iluminação), prazo e garantia."
      },
      {
        pergunta: "Preciso de projeto antes de pedir orçamento?",
        resposta: "Não é obrigatório, mas com o projeto pronto todos orçam a mesma coisa e você compara preço de verdade."
      }
    ]
  }
];

// Data de hoje no fuso de Feira de Santana, no momento do build. Artigo com
// publicadoEm no futuro fica fora do site até um build nesse dia ou depois.
// BLOG_HOJE=AAAA-MM-DD força a data (para conferir antes).
function hoje(): string {
  if (process.env.BLOG_HOJE) return process.env.BLOG_HOJE;
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Bahia" });
}

export function postsPublicados(): Post[] {
  const h = hoje();
  return posts
    .filter((p) => p.publicado && p.publicadoEm <= h)
    .sort((a, b) => b.publicadoEm.localeCompare(a.publicadoEm));
}

export function dataPorExtenso(iso: string): string {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(a, m - 1, d)).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
