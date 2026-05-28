export interface Liturgy {
  id: string;
  title: string;
  season: string;
  seasonColor: string; // Hex or CSS color
  date: string;
  firstReading: {
    title: string;
    text: string[];
    reference: string;
  };
  psalm: {
    reference: string;
    response: string;
    verses: string[];
  };
  secondReading?: {
    title: string;
    text: string[];
    reference: string;
  };
  acclamation: {
    text: string;
    verse: string;
  };
  gospel: {
    reference: string;
    text: string[];
  };
  meditationImage: string;
}

export interface Saint {
  id: string;
  name: string;
  title: string;
  dateStr: string;
  image: string;
  biography: string[];
  quote: string;
  meditationTitle: string;
  meditationRef: string;
  meditationText: string[];
  reflectionText: string;
}

export interface PrayerCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  bgClass: string;
  textClass: string;
  prayers: { title: string; text: string }[];
}

export interface RosaryMystery {
  id: string;
  title: string;
  days: string;
  icon: string;
  iconBg: string;
  iconText: string;
  intro: string;
  steps: {
    number: string;
    title: string;
    scripture: string;
    fruit: string;
    meditation: string;
    image: string;
  }[];
}

export const LITURGIES: Record<string, Liturgy> = {
  pentecostes: {
    id: "pentecostes",
    title: "Solenidade de Pentecostes",
    season: "SOLENIDADE",
    seasonColor: "#ba1a1a", // Red for Pentecostes/Holy Spirit
    date: "Domingo, 19 de Maio de 2024",
    firstReading: {
      title: "I LEITURA",
      reference: "Atos dos Apóstolos 2,1-11",
      text: [
        "Quando chegou o dia de Pentecostes, os discípulos estavam todos reunidos no mesmo lugar. De repente, veio do céu um barulho como se fosse uma forte ventania, que encheu a casa onde eles se encontravam.",
        "Então apareceram línguas como de fogo, que se repartiram e pousaram sobre cada um deles. Todos ficaram cheios do Espírito Santo e começaram a falar em outras línguas, conforme o Espírito os inspirava."
      ]
    },
    psalm: {
      reference: "Salmo 103 (104)",
      response: "Enviai o vosso Espírito, Senhor, e da terra renovai a face.",
      verses: [
        "Bendize, ó minha alma, ao Senhor! Ó meu Deus e meu Senhor, como sois grande! Quão numerosas, ó Senhor, são vossas obras, encheu-se a terra com as vossas criaturas.",
        "Todos eles, ó Senhor, de vós esperam que a seu tempo vós lhes deis o alimento; vós lhes dais o que comer e eles recolhem, vós abris a vossa mão e eles se fartam."
      ]
    },
    secondReading: {
      title: "II LEITURA",
      reference: "I Coríntios 12, 3b-7.12-13",
      text: [
        "Irmãos: Ninguém pode dizer: \"Jesus é o Senhor\", a não ser no Espírito Santo. Há diversidade de dons, mas um mesmo é o Espírito. Há diversidade de ministérios, mas um mesmo é o Senhor.",
        "A cada um é dada a manifestação do Espírito em vista do bem comum. Como o corpo é um, embora tenha muitos membros, e como todos os membros do corpo, embora sejam muitos, formam um só corpo, assim também acontece com Cristo."
      ]
    },
    acclamation: {
      text: "Aleluia, Aleluia.",
      verse: "Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor."
    },
    gospel: {
      reference: "João 20, 19-23",
      text: [
        "Ao anoitecer daquele dia, o primeiro da semana, estando fechadas, por medo dos judeus, as portas do lugar onde os discípulos se encontravam, Jesus entrou e, pondo-se no meio deles, disse: \"A paz esteja convosco\".",
        "Depois dessas palavras, mostrou-lhes as mãos e o lado. Então os discípulos se alegraram por verem o Senhor. Novamente, Jesus disse: \"A paz esteja convosco. Como o Pai me enviou, também eu vos envio\".",
        "E, depois de ter dito isso, soprou sobre eles e disse: \"Recebei o Espírito Santo. A quem perdoardes os pecados, eles lhes serão perdoados; a quem não os perdoardes, eles lhes serão retidos\"."
      ]
    },
    meditationImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4TGuP71Bx2a8v-AKazWw1cZbsxEEcmejvqgjxaLo4GjFOW31PJAZRJelq1uTmmum0mMI_A-zyoHjKEvRrPwJ_ksgXOPMrYgu2tnqh22BGEBCEAI2KBg-cxgqUbVDZAYxsaNcI11dz8S0Ky5weticukVI_e1DRTaXgjwNz9D3Q8j-wzu97osgdLgt0ClB04Sxi_xIZrBe5pNOyhzjHmoNlvfI4PNf4Sdjn8GrJcr-V4yvoQTOIZCkEQK6aKUyHnQH-S8Q4gUSmwuyF"
  },
  tempoComum: {
    id: "tempoComum",
    title: "Domingo, 27 de Outubro",
    season: "Tempo Comum",
    seasonColor: "#2D5A27", // Liturgical Green
    date: "XXIX Domingo do Tempo Comum",
    firstReading: {
      title: "I LEITURA",
      reference: "Jeremias 31, 7-9",
      text: [
        "Eis o que diz o Senhor: Exultai de alegria por Jacó, aclamai a primeira das nações. Fazei ouvir vossos louvores e cantai: 'O Senhor salvou o seu povo, o resto de Israel!'",
        "Eis que eu os trarei do país do norte e os reunirei desde as extremidades da terra. Entre eles há cegos e coxos, mulheres grávidas e parturientes: é uma grande multidão que volta.",
        "Eles partem em lágrimas, mas eu os consolo e os guio. Eu os levarei a águas correntes por caminhos planos, onde não tropeçarão."
      ]
    },
    psalm: {
      reference: "Salmo 125 (126)",
      response: "O Senhor fez por nós maravilhas, por isso estamos exultantes de alegria.",
      verses: [
        "Quando o Senhor reconduziu os cativos de Sião, parecia-nos sonhar! Encheu-se de riso a nossa boca, nossos lábios de canções.",
        "Quem semeia entre lágrimas ceifará com alegria! Ao ir, vai chorando, carregando as sementes; ao voltar, volta cantando, trazendo os seus feixes!"
      ]
    },
    acclamation: {
      text: "Aleluia, Aleluia.",
      verse: "Jesus Cristo, Salvador, destruiu a morte e fez brilhar a luz da vida pelo Evangelho."
    },
    gospel: {
      reference: "Marcos 10, 46-52",
      text: [
        "Naquele tempo, Jesus saiu de Jericó junto com seus discípulos e uma grande multidão. O filho de Timeu, Bartimeu, um mendigo cego, estava sentado à beira do caminho.",
        "Quando ouviu dizer que era Jesus de Nazaré, começou a gritar: \"Jesus, filho de Davi, tem piedade de mim!\"",
        "Muitos o repreendiam para que se calasse. Mas ele gritava ainda mais: \"Filho de Davi, tem piedade de mim!\" Jesus parou e disse: \"Chamai-o\". Chamaram o cego, dizendo: \"Coragem, levanta-te, ele te chama!\"",
        "O cego lançou fora a capa, deu um salto e foi até Jesus. Jesus lhe perguntou: \"Que queres que eu te faça?\" O cego respondeu: \"Rabúni, que eu recupere a vista!\" Jesus disse: \"Vai, a tua fé te salvou\". No mesmo instante ele recuperou a vista e seguia Jesus pelo caminho."
      ]
    },
    meditationImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4TGuP71Bx2a8v-AKazWw1cZbsxEEcmejvqgjxaLo4GjFOW31PJAZRJelq1uTmmum0mMI_A-zyoHjKEvRrPwJ_ksgXOPMrYgu2tnqh22BGEBCEAI2KBg-cxgqUbVDZAYxsaNcI11dz8S0Ky5weticukVI_e1DRTaXgjwNz9D3Q8j-wzu97osgdLgt0ClB04Sxi_xIZrBe5pNOyhzjHmoNlvfI4PNf4Sdjn8GrJcr-V4yvoQTOIZCkEQK6aKUyHnQH-S8Q4gUSmwuyF"
  }
};

export const SAINTS: Record<string, Saint> = {
  sao_jose: {
    id: "sao_jose",
    name: "São José",
    title: "Esposo de Maria e Protetor da Sagrada Família",
    dateStr: "Solenidade Litúrgica: 19 de Março",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCj-ww3fnI_KGF-6JtEqYPQla2uz0zU6OJ1NZiDiSbB7Et9jEp2luRjJzZ3m0_cZR2iJ7SMFPfcZoEaURrMctnymjl1BDBquYG32uPk3rALWWAcMiPf7wKtE3YFuhNW81ltlYMGRh6pVaoNCRQQstOn51sX5ulqfx6le7OIosx4kU5HSUtCNlr7vqZJRACLgaou-eTXW4lxEWL4HY4Oq3CT7CX8ok4Emut_lrQbnWAeXZ-JpeHtI2bnW5CJW8ovLz-60YwbNg8OsJio",
    biography: [
      "São José, homem justo e humilde carpinteiro de Nazaré, foi escolhido por Deus Pai para ser o esposo heróico da Virgem Maria e o pai adotivo de Jesus. Ele assumiu essa missão com obediência silenciosa, justiça e fé constante.",
      "Após os avisos celestes em sonhos, salvou o Menino Jesus da ira de Herodes conduzindo a Sagrada Família no exílio para o Egito. Sustentou o Santo Lar com seu trabalho dedicado e carinhoso na marcenaria, sendo decretado Padroeiro Universal da Igreja e de nossas famílias."
    ],
    quote: "\"José fez como o anjo do Senhor lhe havia mandado e recebeu em sua casa a sua esposa.\" — Mateus 1, 24",
    meditationTitle: "A Virtude do Silêncio e da Justiça",
    meditationRef: "Mateus 1, 18-20",
    meditationText: [
      "José, seu esposo, sendo justo e não querendo difamá-la, resolveu rejeitá-la secretamente.",
      "Mas, enquanto meditava nisso, um anjo do Senhor apareceu-lhe em sonho e disse: 'José, filho de Davi, não temas receber Maria por tua esposa...' "
    ],
    reflectionText: "São José nos ensina que a justiça de Deus se manifesta no silêncio atento, na escuta e na ação generosa. Que possamos encontrar no humilde carpinteiro o exemplo ideal para proteger nossos lares e santificar nossos desafios de trabalho cotidianos com resignação amorosa."
  },
  sao_miguel: {
    id: "sao_miguel",
    name: "São Miguel Arcanjo",
    title: "Príncipe da Milícia Celeste",
    dateStr: "Festa Litúrgica: 29 de Setembro",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCD1MiyfOWau-3LkHjER6yO_7UAjrgyxbvPyeYA41KUr_TGThY5uCRxcEtUrYH8BRX1-paeoWzdF1BSyQigrbWyS7MDtBq-keO1QiGqAQHxnxkPqKfi41ibp_RMoqP_gDGg43ZQFilXhJVgX0hRRRlkU8BaGMYHbDcFwcCn9JIbuGgqitLc3lGQaXHUCNuPY1nzUOAvBXfNCeuzgNDZKg0lwPlwm1XzIO2t84ql8wFu_aDYD2qxRsmn_jFFzrUYWOcuYy_j4a_KGVd8",
    biography: [
      "São Miguel é o glorioso arcanjo que liderou a vitória celeste contra a revolta da soberba. Seu nome em hebraico significa 'Quem como Deus?', expressando sua humilde e total submissão e fidelidade ao Criador do universo.",
      "Venerado desde as mais antigas tradições bíblicas e patrísticas, ele é invocado continuamente pela Igreja como o defensor supremo nas lutas e tribulações espirituais diárias dos fiéis, o guardião e protetor invencível da comunidade dos santos."
    ],
    quote: "\"Quem como Deus? Ninguém como Deus!\" — Sopro de fidelidade espiritual eterna.",
    meditationTitle: "A Vitória sobre as Sombras",
    meditationRef: "Apocalipse 12, 7-8",
    meditationText: [
      "Houve uma batalha no céu. Miguel e seus anjos tiveram de combater o Dragão. O Dragão e seus anjos combateram, mas não prevaleceram, e não houve mais lugar para eles no céu."
    ],
    reflectionText: "O combate que São Miguel travou no céu repete-se diariamente em nosso coração quando lutamos contra os maus hábitos, o desânimo e a vaidade. Que a fé firme seja nossa espada e a verdade o nosso escudo nas batalhas espirituais de cada dia."
  },
  santa_teresinha: {
    id: "santa_teresinha",
    name: "Santa Teresinha",
    title: "A Pequena Flor de Lisieux • Padroeira das Missões",
    dateStr: "Memória Litúrgica: 1 de Outubro",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4TGuP71Bx2a8v-AKazWw1cZbsxEEcmejvqgjxaLo4GjFOW31PJAZRJelq1uTmmum0mMI_A-zyoHjKEvRrPwJ_ksgXOPMrYgu2tnqh22BGEBCEAI2KBg-cxgqUbVDZAYxsaNcI11dz8S0Ky5weticukVI_e1DRTaXgjwNz9D3Q8j-wzu97osgdLgt0ClB04Sxi_xIZrBe5pNOyhzjHmoNlvfI4PNf4Sdjn8GrJcr-V4yvoQTOIZCkEQK6aKUyHnQH-S8Q4gUSmwuyF",
    biography: [
      "Nascida na França em 1873, Teresa de Lisieux ingressou no Mosteiro das Carmelitas descalças ainda na adolescência. Desenvolveu a famosa 'Pequena Via': um caminho de santidade simples voltado para a realização de pequenas coisas comuns com amor extraordinário e confiança ilimitada na Providência.",
      "Faleceu em odor de santidade com apenas 24 anos, deixando-nos seu célebre livro 'História de uma Alma'. Foi declarada Doutora da Igreja por São João Paulo II e Padroeira Universal das Missões devido à sua ardente intercessão orante."
    ],
    quote: "\"No coração da Igreja, minha Mãe, eu serei o amor! Assim serei tudo!\" — Santa Teresinha do Menino Jesus",
    meditationTitle: "O Caminho da Pequenez e Infância Espiritual",
    meditationRef: "Mateus 18, 3",
    meditationText: [
      "Em verdade vos digo, se não vos converterdes e não vos tornardes como crianças, não entrareis no Reino dos céus."
    ],
    reflectionText: "Santa Teresinha nos convida a descartar a falsa preocupação de termos de realizar obras grandiosas para agradar a Deus. Cada sorriso paciente, prato lavado com carinho e oração silenciosa por quem sofre são as rosas que ela envia ao Trono Divino em nosso favor."
  },
  santo_antonio: {
    id: "santo_antonio",
    name: "Santo Antônio",
    title: "Doutor da Igreja • Santo dos Milagres",
    dateStr: "Memória Litúrgica: 13 de Junho",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASw96BgqGJXDWwTjz2pELe7PcOXbMF2dPYXRVrnYc3jT1P1wJI3YrbSnEE0R5w1jYjuNQ5Fzphw1i1F9bmlcF783qa1onMVTyHwK5_0iaH01ZbmBEZilgA3qlplJQxlsKLfM0XTPOSPNq_QsABGeoiUWb-Pu6vd4k8V8N_pQXKsmhrXJ4kAzc06FKcypW-efQLCpEgoyKgxr2dDDgv2Szqv1g6tNcFEwFaXsfVlL1CiekqwqeabOapUOfX-Kqouoyq-pDVv1bNR4OP",
    biography: [
      "Nascido em Portugal, Antônio tornou-se frade franciscano sob o testemunho humilde de São Francisco de Assis. Dotado de uma inteligência teológica profunda e oratória carismática invejável, pregou e converteu milhares de corações na Europa.",
      "Viveu em comunhão e oração contínua, amparando os marginalizados com pão e compaixão. Devido à sua intimidade mística pura com Deus, é tradicionalmente retratado carregando o Menino Jesus em seus braços ternamente."
    ],
    quote: "\"Quem tem amor quer falar sempre do Amado, pois a palavra é o espelho de uma alma pura.\" — Santo Antônio",
    meditationTitle: "Palavras Vivas e Obras Santos",
    meditationRef: "Tiago 2, 17",
    meditationText: [
      "Assim também a fé: se não tiver obras, por si mesma está morta. Mostra-me a tua fé sem obras, e eu te mostrarei a minha fé pelas minhas obras."
    ],
    reflectionText: "O testemunho de Santo Antônio nos desafia a viver uma fé ativa que transborde do templo para as ações cotidianas. Que possamos praticar a caridade fraterna voluntária, ajudando a aliviar o sofrimento material e espiritual dos que nos cercam."
  },
  sao_bento: {
    id: "sao_bento",
    name: "São Bento de Núrsia",
    title: "Pai do Monasticismo Ocidental • Padroeiro da Europa",
    dateStr: "Memória Litúrgica: 11 de Julho",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCj-ww3fnI_KGF-6JtEqYPQla2uz0zU6OJ1NZiDiSbB7Et9jEp2luRjJzZ3m0_cZR2iJ7SMFPfcZoEaURrMctnymjl1BDBquYG32uPk3rALWWAcMiPf7wKtE3YFuhNW81ltlYMGRh6pVaoNCRQQstOn51sX5ulqfx6le7OIosx4kU5HSUtCNlr7vqZJRACLgaou-eTXW4lxEWL4HY4Oq3CT7CX8ok4Emut_lrQbnWAeXZ-JpeHtI2bnW5CJW8ovLz-60YwbNg8OsJio",
    biography: [
      "Bento nasceu na Itália por volta de 480. Após anos como eremita imerso em oração e jejum em uma caverna de Subiaco, reuniu discípulos e fundou o Mosteiro de Monte Cassino, erguendo faróis de fé onde preservou a cultura e o saber da civilização.",
      "Sua célebre 'Regra de São Bento' equilibra com perfeição a Liturgia da oração comunitária com o trabalho manual cotidiano ('Ora et Labora'). Com sua vida e intercessão firme contra ciladas malignas, tornou-se o grande patrono e protetor espiritual dos lares cristãos."
    ],
    quote: "\"A ociosidade é inimiga da alma; por isso os irmãos devem alternar entre o trabalho diligente e as leituras santas.\" — Regra de São Bento",
    meditationTitle: "O Tesouro da Perseverança Espiritual",
    meditationRef: "Filipenses 4, 13",
    meditationText: [
      "Tudo posso naquele que me fortalece. O meu Deus, segundo a sua riqueza, suprirá todas as vossas necessidades."
    ],
    reflectionText: "O lema de São Bento nos lembra que o trabalho cotidiano não é um castigo, mas uma forma ativa de adoração e serviço a Deus. Que façamos de nossa rotina uma oração silenciosa, servindo aos outros com caridade e dedicação."
  },
  santo_expedito: {
    id: "santo_expedito",
    name: "Santo Expedito",
    title: "Mártir da Fé • Padroeiro das Causas Urgentes",
    dateStr: "Memória Litúrgica: 19 de Abril",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCD1MiyfOWau-3LkHjER6yO_7UAjrgyxbvPyeYA41KUr_TGThY5uCRxcEtUrYH8BRX1-paeoWzdF1BSyQigrbWyS7MDtBq-keO1QiGqAQHxnxkPqKfi41ibp_RMoqP_gDGg43ZQFilXhJVgX0hRRRlkU8BaGMYHbDcFwcCn9JIbuGgqitLc3lGQaXHUCNuPY1nzUOAvBXfNCeuzgNDZKg0lwPlwm1XzIO2t84ql8wFu_aDYD2qxRsmn_jFFzrUYWOcuYy_j4a_KGVd8",
    biography: [
      "Santo Expedito era um comandante da Legião Romana na Armênia quando se converteu ao cristianismo. Sob a perseguição de Diocleciano no ano 303, permaneceu irredutível na fé, recusando-se a prestar culto a deuses pagãos, e foi martirizado.",
      "Ao converter-se, conta-se que o espírito do mal tentou seduzi-lo pedindo que deixasse sua mudança de vida para o dia seguinte ('Cras!'), mas Expedito pisou sobre o espírito proclamando: 'Hoje!' ('Hodie!'). Por isso é invocado nas causas que exigem socorro e decisão imediatos."
    ],
    quote: "\"Hodie! Hoje mesmo eu servirei ao meu Senhor, sem deixar para o amanhã o bem que posso fazer!\"",
    meditationTitle: "O Valor da Prontidão Espiritual",
    meditationRef: "Hebreus 3, 15",
    meditationText: [
      "Hoje, se ouvirdes a sua voz, não endureçais os vossos corações como na provocação do deserto."
    ],
    reflectionText: "Muitas vezes adiamos a conversão, o pedido de perdão ou o auxílio ao irmão para um hipotético amanhã. Santo Expedito nos recorda o vigor de viver a fé no presente, correspondendo imediatamente aos apelos que o Espírito Santo nos apresenta."
  },
  sao_judas: {
    id: "sao_judas",
    name: "São Judas Tadeu",
    title: "Apóstolo do Senhor • Padroeiro dos Aflitos",
    dateStr: "Memória Litúrgica: 28 de Outubro",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASw96BgqGJXDWwTjz2pELe7PcOXbMF2dPYXRVrnYc3jT1P1wJI3YrbSnEE0R5w1jYjuNQ5Fzphw1i1F9bmlcF783qa1onMVTyHwK5_0iaH01ZbmBEZilgA3qlplJQxlsKLfM0XTPOSPNq_QsABGeoiUWb-Pu6vd4k8V8N_pQXKsmhrXJ4kAzc06FKcypW-efQLCpEgoyKgxr2dDDgv2Szqv1g6tNcFEwFaXsfVlL1CiekqwqeabOapUOfX-Kqouoyq-pDVv1bNR4OP",
    biography: [
      "São Judas Tadeu foi um dos doze apóstolos escolhidos por Nosso Senhor Jesus Cristo, parente consanguíneo do Salvador. Pregou o Evangelho com ardor apostólico destemido na Judeia, Samaria, Mesopotâmia e Pérsia.",
      "Autor de uma das cartas do Novo Testamento, ele exorta os fiéis a perseverarem na fé recebida. Foi martirizado por seu testemunho no ano 70, e sua intercessão providente é continuamente invocada nas causas mais desesperadas, aflitas e difíceis de resolver."
    ],
    quote: "\"Conservai-vos no amor de Deus, aguardando com mansidão e esperança a misericórdia de Nosso Senhor Jesus.\" — Epístola de São Judas, 21",
    meditationTitle: "A Esperança nas Horas Escuras",
    meditationRef: "Epístola de São Judas 1, 20-21",
    meditationText: [
      "Mas vós, caríssimos, edificando-vos sobre a vossa santíssima fé, orando no Espírito Santo, conservai-vos no amor e na paciência divina."
    ],
    reflectionText: "Quando as portas parecem fechadas e o desgoverno se avizinha de nossas vidas, a intercessão de São Judas nos recorda que nenhuma situação escapa ao olhar de Nosso Senhor. Ele nos inspira a manter nossa lâmpada acesa no meio da noite."
  },
  santa_rita: {
    id: "santa_rita",
    name: "Santa Rita de Cássia",
    title: "Padroeira das Causas Impossíveis e das Mães",
    dateStr: "Memória Litúrgica: 22 de Maio",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4TGuP71Bx2a8v-AKazWw1cZbsxEEcmejvqgjxaLo4GjFOW31PJAZRJelq1uTmmum0mMI_A-zyoHjKEvRrPwJ_ksgXOPMrYgu2tnqh22BGEBCEAI2KBg-cxgqUbVDZAYxsaNcI11dz8S0Ky5weticukVI_e1DRTaXgjwNz9D3Q8j-wzu97osgdLgt0ClB04Sxi_xIZrBe5pNOyhzjHmoNlvfI4PNf4Sdjn8GrJcr-V4yvoQTOIZCkEQK6aKUyHnQH-S8Q4gUSmwuyF",
    biography: [
      "Rita nasceu na Itália em 1381. Teve de enfrentar provações profundas como mãe de família, perdoando os assassinos de seu esposo milagrosamente e orando para salvar a alma de seus filhos de uma vingança de sangue.",
      "Após a perda de sua família, ingressou no Mosteiro Agostiniano de Cássia onde viveu por quarenta anos imersa em jejuns e orações sublimes. Recebeu misticamente o espinho da coroa de Jesus Cristo em sua testa e sua paciência heroica a tornou a Padroeira das Causas Impossíveis."
    ],
    quote: "\"Há dores que nos purificam e nos unem misticamente ao calvário sagrado de Nosso Redentor.\"",
    meditationTitle: "O Poder Transformador do Perdão Sincero",
    meditationRef: "Colossenses 3, 13",
    meditationText: [
      "Suportai-vos uns aos outros, perdoai-vos mutuamente, caso alguém tenha motivo de queixa contra o outro. Assim como o Senhor vos perdoou, perdoai também vós."
    ],
    reflectionText: "A vida de Santa Rita brilha com inteligência emocional cristã e força sobrenatural diante das dores familiares mais profundas. Ela nos ensina que o perdão sincero desarma os ciclos de ódio e abre as portas ao impossível."
  },
  sao_francisco: {
    id: "sao_francisco",
    name: "São Francisco de Assis",
    title: "O Pobre de Assis • Mensageiro da Paz e Criação",
    dateStr: "Memória Litúrgica: 4 de Outubro",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCD1MiyfOWau-3LkHjER6yO_7UAjrgyxbvPyeYA41KUr_TGThY5uCRxcEtUrYH8BRX1-paeoWzdF1BSyQigrbWyS7MDtBq-keO1QiGqAQHxnxkPqKfi41ibp_RMoqP_gDGg43ZQFilXhJVgX0hRRRlkU8BaGMYHbDcFwcCn9JIbuGgqitLc3lGQaXHUCNuPY1nzUOAvBXfNCeuzgNDZKg0lwPlwm1XzIO2t84ql8wFu_aDYD2qxRsmn_jFFzrUYWOcuYy_j4a_KGVd8",
    biography: [
      "Francisco de Assis abandonou todas as suas riquezas herdadas e ambições cavalares para desposar a 'Irmã Pobreza'. Fundador da Ordem dos Frades Menores, viveu o Evangelho literalmente com desapego extremo, ternura sem fim e profunda partilha social.",
      "Misticamente, recebeu as chagas de Cristo em seu próprio corpo e via em toda a criação - sol, lua, animais, ventos - irmãos dados com ternura por Deus. Reconstruiu a Igreja em seu tempo pelo amor, simplicidade pura e caridade social irrepreensível."
    ],
    quote: "\"Senhor, fazei de mim um instrumento de vossa paz. Onde houver ódio, que eu leve o amor.\" — Oração da Paz",
    meditationTitle: "A Perfeita Alegria no Desapego Sincero",
    meditationRef: "Gálatas 6, 14",
    meditationText: [
      "Quanto a mim, que eu não me glorie a não ser na cruz de nosso Senhor Jesus Cristo, pela qual o mundo está crucificado para mim, e eu para o mundo."
    ],
    reflectionText: "São Francisco de Assis convida-nos a recuperar a simplicidade, despoluindo nosso olhar da ânsia do acúmulo material para nos alegrarmos no dom gratuito da vida, da amizade pura e do amor humilde a Deus sobre as criaturas."
  },
  padre_pio: {
    id: "padre_pio",
    name: "São Padre Pio",
    title: "Místico dos Estigmas • Apóstolo da Reconciliação",
    dateStr: "Memória Litúrgica: 23 de Setembro",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCj-ww3fnI_KGF-6JtEqYPQla2uz0zU6OJ1NZiDiSbB7Et9jEp2luRjJzZ3m0_cZR2iJ7SMFPfcZoEaURrMctnymjl1BDBquYG32uPk3rALWWAcMiPf7wKtE3YFuhNW81ltlYMGRh6pVaoNCRQQstOn51sX5ulqfx6le7OIosx4kU5HSUtCNlr7vqZJRACLgaou-eTXW4lxEWL4HY4Oq3CT7CX8ok4Emut_lrQbnWAeXZ-JpeHtI2bnW5CJW8ovLz-60YwbNg8OsJio",
    biography: [
      "Padre Pio de Pietrelcina foi um frade capuchinho italiano dotado de dons espirituais espantosos (bilocação, leitura dos corações e milagres físicos) e que carregou as chagas sangrentas de Cristo em seu próprio corpo por cinquenta anos.",
      "Dedicou sua vida ao Sacramento do Confessionário, acolhendo em silêncio e paciência milhares de pecadores diariamente nas longas filas. Ergueu a 'Casa de Alívio do Sofrimento', um hospital modelo de amor e medicina humanizada."
    ],
    quote: "\"Reza, tem fé e não te preocupes. A preocupação é inútil; Deus Pai é misericordioso e ouvirá a tua prece sincera.\" — Padre Pio",
    meditationTitle: "O Silêncio Diante do Sagrado",
    meditationRef: "Gálatas 6, 17",
    meditationText: [
      "De agora em diante, ninguém me cause problemas, pois trago em meu corpo as marcas e cicatrizes de Nosso Senhor Jesus Cristo."
    ],
    reflectionText: "Padre Pio nos ensina a amar a Santa Missa e o silêncio da adoração como fontes vivas de conversão real. Que nos habituemos a rezar ao nosso Anjo da Guarda com confiança fraterna na busca diária do perdão sacramental."
  },
  santa_faustina: {
    id: "santa_faustina",
    name: "Santa Faustina",
    title: "Apóstola e Secretária da Divina Misericórdia",
    dateStr: "Memória Litúrgica: 5 de Outubro",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4TGuP71Bx2a8v-AKazWw1cZbsxEEcmejvqgjxaLo4GjFOW31PJAZRJelq1uTmmum0mMI_A-zyoHjKEvRrPwJ_ksgXOPMrYgu2tnqh22BGEBCEAI2KBg-cxgqUbVDZAYxsaNcI11dz8S0Ky5weticukVI_e1DRTaXgjwNz9D3Q8j-wzu97osgdLgt0ClB04Sxi_xIZrBe5pNOyhzjHmoNlvfI4PNf4Sdjn8GrJcr-V4yvoQTOIZCkEQK6aKUyHnQH-S8Q4gUSmwuyF",
    biography: [
      "Helena Kowalska nasceu na Polônia em 1905 e ingressou na Congregação das Irmãs de Nossa Senhora da Misericórdia. Em sua humilde e oculta rotina no convento, recebeu revelações místicas extraordinárias de Nosso Senhor Jesus Cristo.",
      "Jesus pediu-lhe para pintar o quadro sagrado com a inscrição 'Jesus, eu confio em Vós' e para difundir o 'Terço da Divina Misericórdia' a todos os aflitos. Ela registrou suas visões e confidências íntimas no famoso 'Diário de Santa Faustina'."
    ],
    quote: "\"Jesus, eu confio em Vós! Esta jaculatória acalma os desertos mais áridos da minha alma aflita.\" — Santa Faustina Kowalska",
    meditationTitle: "O Oceano de Misericórdia para o Pecador",
    meditationRef: "Efésios 2, 4-5",
    meditationText: [
      "Deus, que é rico em misericórdia, pelo seu grande amor com que nos amou, deu-nos vida juntamente com Cristo, quando ainda estávamos mortos em nossos pecados..."
    ],
    reflectionText: "Santa Faustina recorda-nos que nenhuma miséria ou erro humano é capaz de sobrepujar a doçura e a imensidão da Divina Misericórdia de Jesus. O caminho que nos cabe é o abandono da nossa autossuficiência e a entrega sincera a este abraço acolhedor."
  },
  frutuoso: {
    id: "frutuoso",
    name: "São Frutuoso",
    title: "Bispo Mártir da Espanha Romana",
    dateStr: "Festa Litúrgica: 21 de Janeiro",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCD1MiyfOWau-3LkHjER6yO_7UAjrgyxbvPyeYA41KUr_TGThY5uCRxcEtUrYH8BRX1-paeoWzdF1BSyQigrbWyS7MDtBq-keO1QiGqAQHxnxkPqKfi41ibp_RMoqP_gDGg43ZQFilXhJVgX0hRRRlkU8BaGMYHbDcFwcCn9JIbuGgqitLc3lGQaXHUCNuPY1nzUOAvBXfNCeuzgNDZKg0lwPlwm1XzIO2t84ql8wFu_aDYD2qxRsmn_jFFzrUYWOcuYy_j4a_KGVd8",
    biography: [
      "São Frutuoso foi o primeiro bispo e mártir de Tarragona (Espanha). No ano 259, sob as perseguições despóticas dos imperadores romanos Valeriano e Galieno, foi capturado em sua liturgia junto com seus fiéis diáconos, Augúrio e Eulógio.",
      "Permanecendo firme no testemunho, professou de braços abertos diante do tribunal: 'Eu adoro o Deus único, que fez o céu, a terra e tudo o que neles vive'. Morreu alegremente cantando no fogo do anfiteatro."
    ],
    quote: "\"Eu adoro o Único Deus Verdadeiro, Senhor da criação e que cuida com infinito amor de seus filhos.\"",
    meditationTitle: "Mártires do Testemunho Verdadeiro",
    meditationRef: "Filipenses 1, 21",
    meditationText: [
      "Porque para mim o viver é Cristo e o morrer é o meu ganho espiritual supremo na glória."
    ],
    reflectionText: "Assim como São Frutuoso e seus diáconos subiram descalços e serenos ao anfiteatro para testemunhar o Evangelho, que saibamos aceitar as pequenas renúncias humanas de nossa rotina em favor da verdade e do respeito mútuo."
  }
};

export const PRAYERS: PrayerCategory[] = [
  {
    id: "comuns",
    title: "Orações Comuns",
    description: "Pai Nosso, Ave Maria, Credo, Glória ao Pai, Oração do Anjo da Guarda e o belo Angelus diário.",
    icon: "book_2",
    bgClass: "bg-primary-fixed text-on-primary-fixed",
    textClass: "text-primary",
    prayers: [
      {
        title: "Pai Nosso",
        text: "Pai nosso, que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino, seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém."
      },
      {
        title: "Ave Maria",
        text: "Ave Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém."
      },
      {
        title: "Credo (Símbolo dos Apóstolos)",
        text: "Creio em Deus Pai Todo-Poderoso, Criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado; desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus; está sentado à direita de Deus Pai Todo-Poderoso, de onde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo; na Santa Igreja Católica; na comunhão dos santos; na remissão dos pecados; na ressurreição da carne; na vida eterna. Amém."
      },
      {
        title: "Glória ao Pai",
        text: "Glória ao Pai, ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém."
      },
      {
        title: "Oração do Anjo da Guarda",
        text: "Santo Anjo do Senhor, meu zeloso guardador, se a ti me confiou a piedade divina, sempre me rege, me guarde, me governe e me ilumine. Amém."
      },
      {
        title: "O Anjo do Senhor (Angelus)",
        text: "V. O Anjo do Senhor anunciou a Maria.\nR. E Ela concebeu do Espírito Santo.\n(Ave Maria...)\n\nV. Eis aqui a serva do Senhor.\nR. Faça-se em mim segundo a vossa palavra.\n(Ave Maria...)\n\nV. E o Verbo se fez carne.\nR. E habitou entre nós.\n(Ave Maria...)\n\nV. Rogai por nós, Santa Mãe de Deus.\nR. Para que sejamos dignos das promessas de Cristo.\n\nOremos: Infundi, Senhor, em nossas almas a vossa graça, para que nós, que conhecemos pela anunciação do Anjo a encarnação de Jesus Cristo, vosso Filho, sejamos conduzidos, por sua paixão e cruz, à glória da ressurreição. Pelo mesmo Cristo, Senhor Nosso. Amém."
      }
    ]
  },
  {
    id: "marianas",
    title: "Orações Marianas",
    description: "Consagrações, Maria Passa na Frente, e as orações das Aparições de Fátima, Lourdes e Perpétuo Socorro.",
    icon: "favorite",
    bgClass: "bg-indigo-300/20 text-indigo-300",
    textClass: "text-[#feed5b]",
    prayers: [
      {
        title: "Consagração a Nossa Senhora",
        text: "Ó minha Senhora, ó minha Mãe, eu me ofereço todo a vós, e em prova da minha devoção para convosco, vos consagro neste dia meus olhos, meus ouvidos, minha boca, meu coração e o meu ser inteiro. E como sou vosso, ó boa Mãe, guardai-me e defendei-me como coisa e propriedade vossa. Amém."
      },
      {
        title: "Consagração Mariana (São Luís de Montfort)",
        text: "Ó Maria Santíssima, eu me declaro hoje vosso humilde servo e me consagro por inteiro aos vossos cuidados maternos. Entrego em vossas mãos puras a minha liberdade, o meu corpo, os meus bens e o valor de todas as minhas ações retas cotidianas. Guiar-me e defendei-me como pertença e herança sagrada de vosso Filho Jesus Cristo. Amém."
      },
      {
        title: "Maria Passa na Frente (Súplica Geral)",
        text: "Maria, passa na frente e vai abrindo caminhos, passando pelos corações, arrancando as pedras, desatando as amarras e removendo os obstáculos. Maria, passa na frente e resolve aquilo que sou incapaz de resolver. Mãe, cuida de tudo o que não está ao meu alcance. Tu tens poder para isso. Passa na frente, Mãe, e cuida de minha família, do meu trabalho, da minha saúde e de todas as minhas aflições. Amém."
      },
      {
        title: "Oração de Súplica - Maria Passa na Frente pelas Famílias",
        text: "Querida Mãe do Deus Vivo, no silêncio do lar eu vos clamo: Maria, passa na frente e acalma as tempestades familiares, abranda as incompreensões mútuas, desata os nós econômicos e afasta toda discórdia. Que sob o vosso manto sagrado reine o perdão, a saúde física e espiritual e a luz santa de Jesus Cristo. Amém."
      },
      {
        title: "Oração a Nossa Senhora de Fátima",
        text: "Ó Santíssima Virgem Maria, Rainha do Rosário, que em Fátima vos dignastes revelar aos três pastorinhos os tesouros de graças contidos na recitação do Terço: gravai em nosso coração um amor sincero a esta oração para que, meditando os vossos mistérios, sejamos confortados em nossas dores, perdoados de nossas faltas e conduzidos à conversão profunda. Rogai pela santificação das famílias e pela paz no mundo de hoje. Amém."
      },
      {
        title: "Orações de Reparação ensinadas pelo Anjo em Fátima",
        text: "Meu Deus, eu creio, adoro, espero e amo-Vos! Peço-Vos perdão para os que não creem, não adoram, não esperam e não Vos amam.\n\nÓ Santíssima Trindade, Pai, Filho e Espírito Santo, adoro-Vos profundamente e ofereço-Vos o preciosíssimo Corpo, Sangue, Alma e Divindade de Jesus Cristo, presente em todos os tabernáculos da terra, em reparação dos ultrajes, sacrilégios e indiferenças com que Ele mesmo é ofendido. E pelos méritos infinitos do Seu Santíssimo Coração e do Coração Imaculado de Maria, peço-Vos a conversão dos pobres pecadores. Amém."
      },
      {
        title: "Oração a Nossa Senhora de Lourdes",
        text: "Ó Maria, que aparecestes na gruta de Massabielle para consolar a jovem Bernadette e mostrar ao mundo as fontes milagrosas de cura e conversão: acolhei com misericórdia as preces dos vossos filhos enfermos. Curai-nos das feridas da alma e do corpo. Dai-nos paciência cristã nas tribulações e ensinai-nos a sempre bendizer a Deus que é a nossa herança eterna. Nossa Senhora de Lourdes, rogai por nós. Amém."
      },
      {
        title: "Novena e Súplica das Fontes a Nossa Senhora de Lourdes",
        text: "Ó Virgem Imaculada, Consoladora dos aflitos, que fizestes jorrar a fonte de águas limpas na rocha de Massabielle como sinal de misericórdia celeste: lavai os nossos corações de todo pecado e fraqueza moral. Imploramos a vossa bendita intercessão materna pelas curas difíceis e bênçãos do corpo e da mente, confiando no amor do vosso Filho. Amém."
      },
      {
        title: "Oração a Nossa Senhora do Perpétuo Socorro",
        text: "Ó Mãe do Perpétuo Socorro, com a maior confiança venho hoje diante da vossa santa imagem implorar o vosso auxílio materno. Olhai para mim com compaixão em minhas aflições corporais e espirituais. Socorrei-me na tentação, confortai-me na dor e ajudai-me a carregar a minha cruz diária no seguimento de Jesus Cristo. Sede o meu socorro constante nas horas de dúvida e agonia. Amém."
      },
      {
        title: "Novena Perpétua a Nossa Senhora do Perpétuo Socorro",
        text: "Ó benigna Mãe de Deus, cujo título de Perpétuo Socorro é portador de esperança contínua para os corações abandonados: ouvi as nossas súplicas cotidianas na fraqueza. Vós sabeis o quanto necessitamos de amparo material e espiritual nos caminhos do mundo. Concedei-nos a graça de recorrer sempre a Vós no silêncio do recolhimento, certos de que nunca desamparais quem confia em vosso patronato. Amém."
      }
    ]
  },
  {
    id: "jesus_e_deus",
    title: "Deus e Jesus",
    description: "Anima Christi, Oração de Abandono, Grande Súplica da Causa Impossível e preces ao Sagrado Coração.",
    icon: "sunny",
    bgClass: "bg-amber-300/20 text-amber-300",
    textClass: "text-amber-250",
    prayers: [
      {
        title: "Alma de Cristo (Anima Christi)",
        text: "Alma de Cristo, santificai-me.\nCorpo de Cristo, salvai-me.\nSangue de Cristo, inebriai-me.\nÁgua do lado de Cristo, lavai-me.\nPaixão de Cristo, confortai-me.\nÓ bom Jesus, ouvi-me.\nDentro de vossas chagas, escondei-me.\nNão permitais que me separe de vós.\nDo espírito maligno, defendei-me.\nNa hora da minha morte, chamai-me.\nE mandai-me ir para vós,\nPara que com vossos santos vos louve,\nPor todos os séculos dos séculos. Amém."
      },
      {
        title: "Ato de Contrição (Oração de Arrependimento)",
        text: "Senhor meu Deus, eu me arrependo de todo o coração de todos os meus pecados, e os detesto, porque vos ofendi a Vós que sois infinitamente bom e digno de ser amado sobre todas as coisas. Prometo firmemente, amparado por vossa santa graça, me esforçar para evitar o pecado, reparar as injustiças e confessar minhas faltas sacramentalmente. Amém."
      },
      {
        title: "Oração ao Sagrado Coração de Jesus",
        text: "Sagrado Coração de Jesus, fonte inexaurível de amor puro, misericórdia e luz santa: a Vós apresento as minhas fraquezas, os meus anseios íntimos e o meu dia de hoje. Coloco em Vosso Coração compassivo todas as angústias da minha alma e a de meus entes queridos. Jesus, manso e humilde de coração, fazei o meu coração semelhante ao vosso. Amém."
      },
      {
        title: "Oração a Jesus Cristo Crucificado",
        text: "Eis-me aqui, amado e bom Jesus, de joelhos diante de Vossa divina presença, pedindo com a máxima efusão da minha alma que mudeis as minhas fraquezas cotidianas em fontes de força e sabedoria. Contemplo Vossas cinco chagas com amor ardente, tendo diante de meu coração aquilo que o profeta Davi pôs em Vossos lábios: 'Transpassaram as minhas mãos e os meus pés, e contaram todos os meus ossos'. Amém."
      },
      {
        title: "Oração de Abandono (Deus Pai)",
        text: "Meu Pai, a Vós me abandono: fazei de mim o que Vos aprouver. O que quer que façais de mim, eu Vos agradeço. Estou pronto para tudo, aceito tudo, contanto que a Vossa vontade se faça em mim e em todas as Vossas criaturas. Não desejo outra coisa, meu Deus. Entrego a minha alma em Vossas mãos; dou-Vo-la, meu Deus, com todo o amor de que sou capaz, porque Vos amo e porque o meu amor me impõe o dom de mim mesmo, o abandonar-me em Vossas mãos sem medida, com infinita confiança, porque Vós sois o meu Pai. Amém."
      },
      {
        title: "Oração da Manhã (Agradecimento e Guia)",
        text: "Senhor Deus Celestial, no romper deste novo dia, ergo a minha voz para agradecer o fôlego da vida e o descanso da noite passada. Entrego em Vossas mãos as minhas decisões, os meus trabalhos, as conversas e os meus passos no dia de hoje. Afastai-me de todo erro grave e inspirai em mim pensamentos de paz, gestos de caridade e palavras que confortem o próximo. Seja o Vosso amor o meu guia constante neste dia. Amém."
      },
      {
        title: "Oração de Agradecimento por todas as Graças",
        text: "Ó Deus Supremo, infinitamente generoso e misericordioso, de joelhos Vos agradeço por todas as graças visíveis e invisíveis com as quais consolais a minha existência. Agradeço pela minha integridade física, pela minha família amada, por cada pão quotidiano e até pelas dificuldades que amadurecem a minha fé. Tudo concorre para o bem daqueles que Vos amam, e por isso Vos bendigo Eternamente. Amém."
      },
      {
        title: "Oração a Deus pedindo ajuda na Causa Impossível",
        text: "Ó Deus Altíssimo, Criador de todo o universo, diante das tempestades e das causas difíceis que afligem a minha existência, ajoelho-me com profunda confiança no Vosso socorro supremo. Para Vós, Senhor, nada é impossível, e nenhuma barreira humana pode deter a Vossa mão providente. Ergo os meus olhos e o meu coração pedindo a Vossa misericordiosa intervenção.\n\n(Apresente aqui a causa impossível e peça a graça...)\n\nCreio firmemente no vosso amor paterno, na intercessão de todos os santos e no sopro do vosso Espírito que aplaca as marés. Concedei-me paz na tribulação, fé viva nas demoras e o milagre do vosso auxílio oportuno. Por Cristo, Nosso Senhor. Amém."
      }
    ]
  },
  {
    id: "santos",
    title: "Santos",
    description: "Uma rica e poderosa biblioteca de preces dedicadas aos nossos santos intercessores celestes.",
    icon: "auto_stories",
    bgClass: "bg-surface-container-highest text-on-surface",
    textClass: "text-secondary",
    prayers: [
      {
        title: "Oração de São Miguel Arcanjo",
        text: "São Miguel Arcanjo, defendei-nos no combate, sede o nosso refúgio contra as maldades e ciladas do demônio. Ordene-lhe Deus, instantemente o pedimos, e vós, príncipe da milícia celeste, pelo divino poder, precipitai no inferno a Satanás e a todos os espíritos malignos, que andam pelo mundo para perder as almas. Amém."
      },
      {
        title: "Pequeno Exorcismo de São Miguel Arcanjo (Leão XIII)",
        text: "Gloriosíssimo Príncipe da Milícia Celeste, São Miguel Arcanjo, defendei-nos no combate contra os principados e as potestades, contra os dominadores deste mundo de trevas e contra os espíritos malignos espalhados pelos ares. Vinde em auxílio dos homens criados à imagem e semelhança de Deus Pai e resgatados por alto preço do despotismo do diabo. A Igreja vos venera como seu guardião e protetor invencível, pois a vós confiou o Senhor a missão de introduzir as almas na Eterna Felicidade. Rogai, pois, ao Deus da Paz para que esmague as ciladas do demônio, a fim de que não possamos ser retidos no erro. Amém."
      },
      {
        title: "Consagração a São José",
        text: "Ó glorioso São José, fiel guardião de Jesus e de Maria, a vós consagro minha vida, meus trabalhos, meus anseios e minhas dores. Sede meu pai, meu protetor e meu guia no caminho da salvação. Alcançai-me a pureza de coração, o amor ao trabalho e uma santa confiança em Deus. Sob o vosso patrocínio, coloco todo o meu lar e minhas decisões. Amém."
      },
      {
        title: "Oração a São José pelo Trabalho",
        text: "Ó São José, glorioso trabalhador e protetor dos lares, que no silêncio de Nazaré sustentastes a Sagrada Família com o suor do vosso rosto: abençoai o meu trabalho e os meus empreendimentos cotidianos. Dai-me honestidade, paciência e dedicação na realização dos meus deveres. Para aqueles que buscam sustento e emprego, abri as vossas portas com vossa intercessão providente, para que nenhum pai ou mãe de família chore pela falta de pão. Sob o vosso olhar amoroso, santifico o meu cansaço cotidiano. Amém."
      },
      {
        title: "Oração de Leão XIII a São José",
        text: "A vós, São José, recorremos em nossa tribulação e, tendo implorado o socorro de vossa santíssima Esposa, cheios de confiança, solicitamos também o vosso patrocínio. Por esse laço sagrado de caridade que vos uniu à Virgem Imaculada, Mãe de Deus, e pelo amor paternal que tivestes ao Menino Jesus, olhai com bondade para a herança que Jesus Cristo adquiriu com o seu sangue e socorrei as nossas necessidades pelo vosso poder. Protegei, ó guarda providente, a família de Jesus Cristo; afastai de nós toda mancha de erro e vício. Assisti-nos do céu, nosso fortíssimo sustentáculo, no combate cotidiano, e defendei a Santa Igreja de todas as ciladas internas e externas. Amém."
      },
      {
        title: "Oração a São José pelas Causas Impossíveis",
        text: "Ó glorioso Patriarca São José, digno patrono das causas mais urgentes e impossíveis das famílias, recorro a vós com o coração cheio de fé sincera. Vós a quem o próprio Salvador obedeceu na terra, acolhei o meu doloroso pedido e intercedei junto ao trono do vosso Filho por esta grande graça que me aflige. Se for para a glória divina, que a vossa mão paternal opere o caminho e socorra meu lar. Amém."
      },
      {
        title: "Oração a São Bento",
        text: "Ó glorioso São Bento, que nos destes a vossa vida como exemplo de entrega, oração e trabalho: alcançai-nos do Senhor a graça de vencermos todo o desânimo e a preguiça espiritual. Protegei o nosso lar, a nossa vida e dai-nos a força do vosso santo escudo contra todo o mal. Pelo poder de Cristo, livre-nos da soberba e guie-nos no amor divino. Amém. (Rezar a jaculatória 'A Cruz Sagrada seja a minha luz...')"
      },
      {
        title: "Oração da Cruz e da Medalha de São Bento",
        text: "A Cruz Sagrada seja a minha luz,\nNão seja o dragão o meu guia.\nRetira-te, Satanás!\nNunca me aconselhes coisas vãs.\nÉ mau o que tu me ofereces,\nBebe tu mesmo o teu próprio veneno.\n\nÓ glorioso São Bento, pela virtude de vossa santa medalha, protegei o nosso corpo, a nossa mente e os nossos caminhos de toda inveja, malefício e ciladas que impeçam a harmonia e o amor cristão. Amém."
      },
      {
        title: "Oração das Rosas de Santa Teresinha",
        text: "Santíssima Trindade, Pai, Filho e Espírito Santo, eu Vos agradeço todos os favores e graças com que enriquecestes a alma de Vossa serva Santa Teresinha do Menino Jesus durante os seus vinte e quatro anos na terra. Pelos méritos de tão querida santinha, concedei-me a graça que ardentemente Vos peço. Santa Teresinha, intercedei por mim! Prometestes derramar uma chuva de rosas sobre o mundo; protegei-me e guiai-me em todas as minhas necessidades ordinárias e extraordinárias. Amém."
      },
      {
        title: "Oferecimento e Confiança de Santa Teresinha",
        text: "Ó meu Deus, eu vos ofereço todas as minhas ações de hoje pelas intenções e para a glória do Sagrado Coração de Jesus. Quero santificar os batimentos do meu coração, os meus pensamentos e as minhas obras mais simples, unindo-os aos seus méritos infinitos. Minha única esperança é abandonar-me como uma pequena criança nos braços misericordiosos de meu Salvador, certa de que Ele proverá todas as minhas pobrezas. Amém."
      },
      {
        title: "Oração a Santo Antônio (Súplica Geral)",
        text: "Ó glorioso Santo Antônio, que tivestes a sublime dita de abraçar e acariciar o Menino Jesus, alcançai-me da misericórdia divina as graças de que tanto necessito. Vós que sois tão compassivo com os necessitados e aflitos, olhai para as minhas fraquezas, consolai o meu coração e dai-me a virtude da caridade sincera. Rogai por nós, Santo Antônio, para que sejamos dignos das promessas de Cristo. Amém."
      },
      {
        title: "Oração a Santo Antônio para Achar Coisas Perdidas",
        text: "Ó admirável Santo Antônio, glorioso servo de Deus, que fostes enriquecido pelo dom incomparável de restituir os objetos perdidos a quem os procura com fé: vinde em meu auxílio neste momento de aflição pessoal. Alcançai-me da Providência divina a recuperação da graça material ou espiritual que acabei de perder, e acima de tudo, fazei-me recuperar a serenidade moral e a união fraterna com Deus. Amém."
      },
      {
        title: "Responsório de Santo Antônio (Se milagres desejais)",
        text: "Se milagres desejais,\nRecorrei a Santo Antônio;\nVereis fugir o demônio\nE as tentações infernais.\n\nRecupera-se o perdido,\nRompe-se a dura prisão,\nE no furacão bendito\nCede a ira do forte mar.\n\nTodos os males humanos\nSe moderam e se vão;\nDigam-no os paduanos,\nE todos os que sofreram.\n\nGlória ao Pai, ao Filho e ao Espírito Santo.\nComo era no princípio, agora e sempre. Amém."
      },
      {
        title: "Oração a Santo Expedito pelas Causas Urgentes",
        text: "Meu Santo Expedito das causas justas e urgentes, socorrei-me nesta hora de aflição e desespero. Intercedei por mim junto ao Nosso Senhor Jesus Cristo. Vós que sois o Santo dos aflitos, vós que sois o Santo dos necessitados, vós que sois o Santo das causas urgentes, protegei-me, ajudai-me, dai-me força, coragem e serenidade.\n\nAcolhei com carinho o meu pedido: (Peça a graça urgente...)\n\nMeus Santo Expedito, ajudai-me a superar estas horas difíceis e protegei-me de todos os que possam me prejudicar. Atendei meu clamor com rapidez e devolvei a paz à minha mente. Serei grato por toda a minha vida e propagarei a vossa devoção a todos os fiéis. Amém."
      },
      {
        title: "Oração a São Judas Tadeu pelas Causas Desesperadas",
        text: "Ó glorioso Apóstolo São Judas Tadeu, fiel servo e amigo de Jesus, a Igreja vos honra mundialmente como o patrono das causas desesperadas e dos negócios quase sem solução. Rogai por mim, que me sinto tão desamparado e só no meio das tempestades deste mundo.\n\nImploro que useis de vosso privilégio especial de trazer socorro visível onde o desespero se instalou: (Apresente com fé o seu clamor...)\n\nVinde em meu auxílio nesta grande necessidade para que eu possa receber as consolações celestes em todas as minhas tribulações, bendizendo a Deus eternamente em vossa companhia. Prometo lembrar-me sempre de vossa valiosa intercessão. Amém."
      },
      {
        title: "Oração a Santa Rita de Cássia pelas Causas Impossíveis",
        text: "Ó poderosa e gloriosa Santa Rita de Cássia, chamada a Advogada das Causas Impossíveis e dos Casos Desesperados: recorro a vós com a alma cheia de confiança em vossa heroica paciência e compaixão profunda. Vós que carregastes em vossa testa o espinho sagrado da paixão de Jesus, olhai para as minhas amarguras cotidianas e obtende para o meu lar a paz que tanto buscamos.\n\nIntercedei junto à Divina Providência por esta causa que considero impossível aos meus olhos humanos: (Apresente aqui a intenção de coração...)\n\nEnsinai-me a aceitar as contrariedades com a vossa doçura santa e a perdoar com a vossa generosidade inexplicável, para que possamos viver em contínua harmonia espiritual. Amém."
      },
      {
        title: "Oração de São Francisco de Assis",
        text: "Senhor, fazei-me instrumento de vossa paz.\nOnde houver ódio, que eu leve o amor;\nOnde houver ofensa, que eu leve o perdão;\nOnde houver discórdia, que eu leve a união;\nOnde houver dúvida, que eu leve a fé;\nOnde houver erro, que eu leve a verdade;\nOnde houver desespero, que eu leve a esperança;\nOnde houver tristeza, que eu leve a alegria;\nOnde houver trevas, que eu leve a luz.\n\nÓ Mestre, fazei que eu procure mais\nConsolar, que ser consolado;\nCompreender, que ser compreendido;\nAmar, que ser amado.\nPois é dando que se recebe,\nÉ perdoando que se é perdoado,\nE é morrendo que se nasce para a vida eterna. Amém."
      },
      {
        title: "Oração de São Padre Pio (Fica Comigo, Senhor)",
        text: "Fica comigo, Senhor, pois preciso de Tua presença para não Te esquecer. Tu sabes com que facilidade eu Te abandono cotidianamente.\nFica comigo, Senhor, porque sou fraco e necessito de Tua força para não cair tantas vezes.\nFica comigo, Senhor, porque Tu és a minha luz e sem Ti estou em trevas completas.\nFica comigo, Senhor, para me mostrar a Tua vontade divina.\nFica comigo, Senhor, para que eu ouça a Tua voz e Te siga fielmente.\nFica comigo, Senhor, pois desejo amar-Te muito e estar sempre em Tua santa companhia.\nFica comigo, Senhor, porque minha alma, embora tão pobre, deseja ser para Ti um lugar de repouso e um ninho de amor puro. Amém."
      },
      {
        title: "Oração de Confiança e Misericórdia de Santa Faustina",
        text: "Misericordioso Jesus, cuja bondade é infinita e cujos tesouros de compaixão são verdadeiramente inesgotáveis: olhai para nós de Vosso trono de luz e aumentai em nós a confiança em Vossas intenções de amor. Que nas horas mais escuras e difíceis de nossa existência humana, nunca desanimemos ou percamos a esperança, mas nos abandonemos com total docilidade e fé à Vossa santíssima vontade, que é o próprio Amor e a própria Misericórdia pura. Jesus, eu confio em Vós! Amém."
      },
      {
        title: "Oração a São Frutuoso",
        text: "São Frutuoso de Tarragona, guerreiro da fé e pacificador nas tormentas, dai-nos a graça do vosso heroísmo de mártir. Diante das pressões do mundo, que saibamos com humildade e vigor proclamar a presença e a glória de Deus Pai. Que por vosso exemplo de caridade pastoral sejamos servos fiéis aos necessitados. Por Cristo, Senhor Nosso. Amém."
      }
    ]
  },
  {
    id: "terco",
    title: "Santo Terço",
    description: "Mistérios Gozosos, Dolorosos, Gloriosos e Luminosos.",
    icon: "reorder",
    bgClass: "bg-secondary-container text-on-secondary-container",
    textClass: "text-secondary",
    prayers: [
      {
        title: "Como Rezar o Terço",
        text: "1. Segurando o Crucifixo, faça o sinal da Cruz e reze o Credo.\n2. Na primeira conta grande, reze um Pai-Nosso.\n3. Nas três contas pequenas seguintes, reze uma Ave-Maria em cada (pela Fé, Esperança e Caridade).\n4. Reze um Glória ao Pai.\n5. Para cada um dos cinco mistérios, enuncie o Mistério e reze um Pai-Nosso na conta grande, seguido por dez Ave-Marias nas dez contas pequenas, finalizando com o Glória-ao-Pai e a jaculatória 'Ó meu Jesus'."
      }
    ]
  },
  {
    id: "novenas",
    title: "Novenas",
    description: "Jornadas de 9 dias de fé e intercessão específica.",
    icon: "calendar_month",
    bgClass: "bg-primary-container text-on-primary-container",
    textClass: "text-primary",
    prayers: [
      {
        title: "Novena a Maria Desatadora dos Nós - Dia 1",
        text: "Santa Maria, cheia da presença de Deus, durante os dias de tua vida aceitaste com toda a humildade a vontade do Pai, e o maligno nunca foi capaz de te envolver com suas confusões. Junto com teu Filho intercedeste por nossas dificuldades, e com toda a paciência e amor nos mostras como desatar as amarras de nossa existência. Ao nos acolheres eternamente como nossa mãe, dás harmonia e paz ao nosso coração. Santa Maria, Mãe de Deus e de todos nós, tu que com coração materno desatas os nós que atrapalham nossa jornada, pedimos-te que recebas in tuas mãos a nossa intenção (apresentar a intenção...) e que a desates de toda a amarra que impede nossa comunhão com Deus. Amém."
      }
    ]
  },
  {
    id: "ladainhas",
    title: "Ladainhas",
    description: "Súplicas ritmadas aos Santos e à Santíssima Virgem.",
    icon: "list_alt",
    bgClass: "bg-tertiary-fixed text-on-tertiary-fixed",
    textClass: "text-primary",
    prayers: [
      {
        title: "Ladainha de Nossa Senhora",
        text: "Senhor, tende piedade de nós.\nCristo, tende piedade de nós.\nSenhor, tende piedade de nós.\nCristo, ouvi-nos. Cristo, atendei-nos.\nPai Celeste, que sois Deus, tende piedade de nós.\nFilho, Redentor do Mundo, que sois Deus, tende piedade de nós.\nEspírito Santo, que sois Deus, tende piedade de nós.\nSantíssima Trindade, que sois um único Deus, tende piedade de nós.\nSanta Maria, rogai por nós.\nSanta Mãe de Deus, rogai por nós.\nSanta Virgem das Virgens, rogai por nós."
      }
    ]
  }
];

export const MYSTERIES: RosaryMystery[] = [
  {
    id: "luminosos",
    title: "Mistérios Luminosos",
    days: "Quintas-feiras",
    icon: "lightbulb",
    iconBg: "bg-tertiary-container",
    iconText: "text-tertiary-fixed",
    intro: "Instituídos por São João Paulo II, focam na vida pública de Jesus.",
    steps: [
      {
        number: "1",
        title: "O Batismo de Jesus no Jordão",
        scripture: "\"Assim que Jesus foi batizado, saiu da água. Nesse momento o céu se abriu, e ele viu o Espírito de Deus descendo como pomba e pousando sobre ele.\" (Mateus 3:16)",
        fruit: "Abertura ao Espírito Santo",
        meditation: "Neste mistério, contemplamos o início da vida pública de Jesus. Embora sem pecado, Ele se submete ao batismo de arrependimento de João para se solidarizar com a humanidade. Peçamos a graça de renovar nossas promessas batismais e de sermos dóceis à voz do Pai que nos chama de \"filhos amados\".",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgFieCHZRVxnoR4e2iqgSDDpxA-waiTMpDBMuhZq7id8CWwiWGw2718MWfPTR64opfFC8Z-jzV2DMVGnOxokkGdYt1ktFjwvuyPpJa86MVk18QM0MJcggoLNLtd7vngcUutOvLAwFtXHcmXyEjQbxz5BYc9eA8SOwJiBElOkGo98UNyAcFfd5V-FCCz-jE-wxue29NOSinQnVeXiwdrC8mizeHbrcRDQYvsafuj_ufxUTiFMjpvZ_krSCVYMenvl4C7EcWH97td-Ki"
      },
      {
        number: "2",
        title: "A Auto-revelação de Jesus nas Bodas de Caná",
        scripture: "\"Este foi o início dos milagres de Jesus em Caná da Galileia. Ele manifestou a sua glória, e os seus discípulos creram nele.\" (João 2:11)",
        fruit: "Devoção a Maria e confiança nas suas mãos",
        meditation: "A intercessão materna de Maria apressa a hora da misericórdia de Cristo nas necessidades simples da família humana: 'Fazei tudo o que Ele vos disser'. Que sejamos obedientes à Palavra de Deus em todos os momentos.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASw96BgqGJXDWwTjz2pELe7PcOXbMF2dPYXRVrnYc3jT1P1wJI3YrbSnEE0R5w1jYjuNQ5Fzphw1i1F9bmlcF783qa1onMVTyHwK5_0iaH01ZbmBEZilgA3qlplJQxlsKLfM0XTPOSPNq_QsABGeoiUWb-Pu6vd4k8V8N_pQXKsmhrXJ4kAzc06FKcypW-efQLCpEgoyKgxr2dDDgv2Szqv1g6tNcFEwFaXsfVlL1CiekqwqeabOapUOfX-Kqouoyq-pDVv1bNR4OP"
      },
      {
        number: "3",
        title: "O Anúncio do Reino de Deus e convite à conversão",
        scripture: "\"O tempo está cumprido e o Reino de Deus está próximo. Arrependei-vos e crede no Evangelho.\" (Marcos 1:15)",
        fruit: "Espírito de reconciliação e desejo do perdão",
        meditation: "Jesus anuncia o Reino do Pai e nos convoca de volta ao arrependimento, instituindo o ministério da reconciliação. Que saibamos buscar a misericórdia do confessionário com coração aberto.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDdTKWOhXd7Ya57fYK6ri9TQH-YyX81NM7njMllKsGsF9H42S-YVkAyo1_x1eBxpWY3TNaxCD9s-NtxESphPvv8RQzRwkroChmExTBE8WmtidbX_smcQZyHXt_Pd58J--jLyuNfxznaq9D-Epdxri5fbkPnN2WwTCNlvoWRnLl5A6ADfKy1AZVTb2wzsi2TK-Ci8kMdaQg8W-Rfc_132LU66JfSsy9InQ61hXTLusIXMtp_js2zxHOsCVqtcRb0aLJJmvYpsbrzwOwY"
      },
      {
        number: "4",
        title: "A Transfiguração de Jesus no Tabor",
        scripture: "\"Enquanto orava, a aparência do seu rosto se alterou, e suas roupas se tornaram de uma brancura brilhante.\" (Lucas 9:29)",
        fruit: "Espiritualidade profunda e escuta fiel de Cristo",
        meditation: "No monte Tabor, a divindade de Jesus é revelada para fortalecer nossos corações para a provação da Cruz. Que possamos ver a glória de Deus em nossas tribulações e ouvir a voz que diz 'Este é meu Filho, ouvi-o'.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4TGuP71Bx2a8v-AKazWw1cZbsxEEcmejvqgjxaLo4GjFOW31PJAZRJelq1uTmmum0mMI_A-zyoHjKEvRrPwJ_ksgXOPMrYgu2tnqh22BGEBCEAI2KBg-cxgqUbVDZAYxsaNcI11dz8S0Ky5weticukVI_e1DRTaXgjwNz9D3Q8j-wzu97osgdLgt0ClB04Sxi_xIZrBe5pNOyhzjHmoNlvfI4PNf4Sdjn8GrJcr-V4yvoQTOIZCkEQK6aKUyHnQH-S8Q4gUSmwuyF"
      },
      {
        number: "5",
        title: "A Instituição da Eucaristia",
        scripture: "\"Tomando o pão e dando graças, partiu-o e deu-lhes, dizendo: 'Isto é o meu corpo dado por vós; fazei isto em memória de mim.'\" (Lucas 22:19)",
        fruit: "Piedade e reverência ao Santíssimo Sacramento",
        meditation: "Jesus se oferece como alimento vivo para nossa jornada terrena e consagra o mistério pascoal da Eucaristia. Que tenhamos uma sede constante de recebê-lo dignamente na Santa Missa e visitá-lo na Adoração.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCj-ww3fnI_KGF-6JtEqYPQla2uz0zU6OJ1NZiDiSbB7Et9jEp2luRjJzZ3m0_cZR2iJ7SMFPfcZoEaURrMctnymjl1BDBquYG32uPk3rALWWAcMiPf7wKtE3YFuhNW81ltlYMGRh6pVaoNCRQQstOn51sX5ulqfx6le7OIosx4kU5HSUtCNlr7vqZJRACLgaou-eTXW4lxEWL4HY4Oq3CT7CX8ok4Emut_lrQbnWAeXZ-JpeHtI2bnW5CJW8ovLz-60YwbNg8OsJio"
      }
    ]
  },
  {
    id: "gozosos",
    title: "Mistérios Gozosos",
    days: "Segundas e Sábados",
    icon: "child_care",
    iconBg: "bg-primary-container",
    iconText: "text-secondary-fixed",
    intro: "Contemplamos a Infância e Encarnação de Nosso Senhor Jesus Cristo.",
    steps: [
      {
        number: "1",
        title: "A Anunciação do Arcanjo Gabriel a Maria",
        scripture: "\"Alegra-te, cheia de graça, o Senhor está contigo.\" (Lc 1, 28)",
        fruit: "Humildade e conformidade com a vontade de Deus",
        meditation: "Maria aceita com total docilidade o projeto divino para ser a Mãe do Salvador. Que nosso fiat cotidiano glorifique o Senhor, imitando a Mãe Santíssima.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASw96BgqGJXDWwTjz2pELe7PcOXbMF2dPYXRVrnYc3jT1P1wJI3YrbSnEE0R5w1jYjuNQ5Fzphw1i1F9bmlcF783qa1onMVTyHwK5_0iaH01ZbmBEZilgA3qlplJQxlsKLfM0XTPOSPNq_QsABGeoiUWb-Pu6vd4k8V8N_pQXKsmhrXJ4kAzc06FKcypW-efQLCpEgoyKgxr2dDDgv2Szqv1g6tNcFEwFaXsfVlL1CiekqwqeabOapUOfX-Kqouoyq-pDVv1bNR4OP"
      },
      {
        number: "2",
        title: "A Visita de Maria à sua prima Santa Isabel",
        scripture: "\"Bendita és tu entre as mulheres e bendito é o fruto do teu ventre.\" (Lc 1, 42)",
        fruit: "Caridade fraterna e amor ao próximo",
        meditation: "Maria corre às pressas para servir sua prima idosa que necessita de amparo em sua gravidez miraculosa. Que sejamos apóstolos do serviço humilde.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASw96BgqGJXDWwTjz2pELe7PcOXbMF2dPYXRVrnYc3jT1P1wJI3YrbSnEE0R5w1jYjuNQ5Fzphw1i1F9bmlcF783qa1onMVTyHwK5_0iaH01ZbmBEZilgA3qlplJQxlsKLfM0XTPOSPNq_QsABGeoiUWb-Pu6vd4k8V8N_pQXKsmhrXJ4kAzc06FKcypW-efQLCpEgoyKgxr2dDDgv2Szqv1g6tNcFEwFaXsfVlL1CiekqwqeabOapUOfX-Kqouoyq-pDVv1bNR4OP"
      }
    ]
  },
  {
    id: "dolorosos",
    title: "Mistérios Dolorosos",
    days: "Terças e Sextas",
    icon: "flare",
    iconBg: "bg-primary",
    iconText: "text-on-primary",
    intro: "Contemplamos a Paixão e Morte de Nosso Senhor Jesus Cristo.",
    steps: [
      {
        number: "1",
        title: "A Agonia de Jesus no Horto das Oliveiras",
        scripture: "\"Pai, se queres, afasta de mim este cálice; contudo, não se faça a minha vontade, mas a tua.\" (Lc 22, 42)",
        fruit: "Contrição dos pecados e coragem nas provações",
        meditation: "Jesus suporta a terrível agonia mental e o suor de sangue pela salvação do mundo. Que saibamos consolar o Sagrado Coração com nossa oração fiel.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASw96BgqGJXDWwTjz2pELe7PcOXbMF2dPYXRVrnYc3jT1P1wJI3YrbSnEE0R5w1jYjuNQ5Fzphw1i1F9bmlcF783qa1onMVTyHwK5_0iaH01ZbmBEZilgA3qlplJQxlsKLfM0XTPOSPNq_QsABGeoiUWb-Pu6vd4k8V8N_pQXKsmhrXJ4kAzc06FKcypW-efQLCpEgoyKgxr2dDDgv2Szqv1g6tNcFEwFaXsfVlL1CiekqwqeabOapUOfX-Kqouoyq-pDVv1bNR4OP"
      }
    ]
  },
  {
    id: "gloriosos",
    title: "Mistérios Gloriosos",
    days: "Quartas e Domingos",
    icon: "auto_awesome",
    iconBg: "bg-secondary-container",
    iconText: "text-on-secondary-container",
    intro: "Contemplamos a Vitória da Ressurreição e do Pentecostes.",
    steps: [
      {
        number: "1",
        title: "A Ressurreição de Jesus Cristo",
        scripture: "\"Por que buscais entre os mortos aquele que está vivo? Não está aqui, mas ressuscitou!\" (Lc 24, 5-6)",
        fruit: "Fé firme e renovação da alegria cristã",
        meditation: "Jesus ressurge vitorioso sobre a noite da morte, vencendo o pecado. Que cada amanhecer seja sustentado pela esperança alegre da sua presença viva.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASw96BgqGJXDWwTjz2pELe7PcOXbMF2dPYXRVrnYc3jT1P1wJI3YrbSnEE0R5w1jYjuNQ5Fzphw1i1F9bmlcF783qa1onMVTyHwK5_0iaH01ZbmBEZilgA3qlplJQxlsKLfM0XTPOSPNq_QsABGeoiUWb-Pu6vd4k8V8N_pQXKsmhrXJ4kAzc06FKcypW-efQLCpEgoyKgxr2dDDgv2Szqv1g6tNcFEwFaXsfVlL1CiekqwqeabOapUOfX-Kqouoyq-pDVv1bNR4OP"
      }
    ]
  }
];
