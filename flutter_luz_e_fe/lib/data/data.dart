import 'models.dart';

class Data {
  // Liturgia do dia atual (gerada dinamicamente)
  static Liturgy get dailyLiturgy {
    final now = DateTime.now();
    final dayOfWeek = now.weekday; // 1=Segunda, 7=Domingo
    final dayOfMonth = now.day;
    
    String season = "Tempo Comum";
    String seasonColor = "#2D5A27";
    
    // Determinar temporada básica (simplificado - em produção usar ano litúrgico completo)
    if (now.month == 12 && now.day >= 24 || now.month == 1 && now.day <= 6) {
      season = "Natal";
      seasonColor = "#FFD700";
    } else if (now.month == 3 || now.month == 4) {
      season = "Quaresma/Páscoa";
      seasonColor = "#ba1a1a";
    }
    
    final diasSemana = [
      'Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira',
      'Quinta-feira', 'Sexta-feira', 'Sábado'
    ];
    final meses = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    
    return Liturgy(
      id: 'diaria_${now.year}_${now.month}_${now.day}',
      title: '${diasSemana[dayOfWeek % 7]}, ${dayOfMonth} de ${meses[now.month - 1]}',
      season: season,
      seasonColor: seasonColor,
      date: '${diasSemana[dayOfWeek % 7]}, ${dayOfMonth} de ${meses[now.month - 1]} de ${now.year}',
      firstReading: Reading(
        title: 'I LEITURA',
        reference: _getFirstReadingRef(dayOfWeek, dayOfMonth),
        text: _getFirstReadingText(dayOfWeek, dayOfMonth),
      ),
      psalm: Psalm(
        reference: 'Salmo ${_getPsalmNumber(dayOfWeek)}',
        response: 'O Senhor é meu pastor, nada me faltará.',
        verses: [
          'O Senhor é o meu pastor; de nada terei falta.',
          'Em verdes pastagens me faz repousar e me conduz a águas tranquilas.'
        ],
      ),
      secondReading: dayOfWeek <= 5 ? Reading(
        title: 'II LEITURA',
        reference: _getSecondReadingRef(dayOfWeek),
        text: _getSecondReadingText(dayOfWeek),
      ) : null,
      acclamation: Acclamation(
        text: 'Aleluia, Aleluia.',
        verse: 'Bendito sejais, Senhor, Deus de Israel, porque visitastes e redimistes o vosso povo.',
      ),
      gospel: Gospel(
        reference: _getGospelRef(dayOfWeek, dayOfMonth),
        text: _getGospelText(dayOfWeek, dayOfMonth),
      ),
      meditationImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4TGuP71Bx2a8v-AKazWw1cZbsxEEcmejvqgjxaLo4GjFOW31PJAZRJelq1uTmmum0mMI_A-zyoHjKEvRrPwJ_ksgXOPMrYgu2tnqh22BGEBCEAI2KBg-cxgqUbVDZAYxsaNcI11dz8S0Ky5weticukVI_e1DRTaXgjwNz9D3Q8j-wzu97osgdLgt0ClB04Sxi_xIZrBe5pNOyhzjHmoNlvfI4PNf4Sdjn8GrJcr-V4yvoQTOIZCkEQK6aKUyHnQH-S8Q4gUSmwuyF',
    );
  }
  
  static String _getFirstReadingRef(int dayOfWeek, int dayOfMonth) {
    final refs = [
      'Gênesis 1, 1-5', // Domingo
      'Isaías 55, 1-3', // Segunda
      'Ezequiel 34, 1-4', // Terça
      'Jeremias 31, 7-9', // Quarta
      'Sabedoria 6, 1-11', // Quinta
      'Eclesiástico 2, 1-13', // Sexta
      'Apocalipse 21, 1-5' // Sábado
    ];
    return refs[dayOfWeek % 7];
  }
  
  static List<String> _getFirstReadingText(int dayOfWeek, int dayOfMonth) {
    return [
      'No princípio Deus criou o céu e a terra. A terra estava informe e vazia, e as trevas cobriam a face do abismo.',
      'Deus disse: "Faça-se a luz!" E a luz se fez. Deus viu que a luz era boa.'
    ];
  }
  
  static int _getPsalmNumber(int dayOfWeek) {
    final psalms = [23, 27, 34, 51, 63, 85, 96];
    return psalms[dayOfWeek % 7];
  }
  
  static String _getSecondReadingRef(int dayOfWeek) {
    final refs = [
      'Romanos 8, 18-25',
      'I Coríntios 12, 31-13,8',
      'II Coríntios 5, 14-17',
      'Efésios 4, 1-6',
      'Filipenses 2, 1-11',
      'Colossenses 3, 12-17'
    ];
    return refs[(dayOfWeek - 1) % 6];
  }
  
  static List<String> _getSecondReadingText(int dayOfWeek) {
    return [
      'Irmãos: Sabemos que tudo concorre para o bem daqueles que amam a Deus.',
      'Os que de antemão conheceu, também os predestinou. E os que predestinou, também os chamou.'
    ];
  }
  
  static String _getGospelRef(int dayOfWeek, int dayOfMonth) {
    final gospels = [
      'Mateus 5, 1-12', // Domingo
      'Marcos 1, 14-20', // Segunda
      'Lucas 4, 16-22', // Terça
      'João 3, 1-8', // Quarta
      'Mateus 11, 25-30', // Quinta
      'Marcos 10, 46-52', // Sexta
      'Lucas 24, 13-35' // Sábado
    ];
    return gospels[dayOfWeek % 7];
  }
  
  static List<String> _getGospelText(int dayOfWeek, int dayOfMonth) {
    return [
      'Naquele tempo, Jesus subiu à montanha e sentou-se. Seus discípulos aproximaram-se.',
      'Jesus começou a dizer: "Bem-aventurados os pobres em espírito, porque deles é o Reino dos Céus."',
      'Bem-aventurados os mansos, porque possuirão a terra. Bem-aventurados os que têm fome e sede de justiça.'
    ];
  }

  // Todas as liturgias (incluindo a do dia)
  static Map<String, Liturgy> get liturgies {
    return {
      'diaria': dailyLiturgy,
      'pentecostes': Liturgy(
        id: 'pentecostes',
        title: 'Solenidade de Pentecostes',
        season: 'SOLENIDADE',
        seasonColor: '#ba1a1a',
        date: 'Domingo, 19 de Maio de 2024',
        firstReading: Reading(
          title: 'I LEITURA',
          reference: 'Atos dos Apóstolos 2,1-11',
          text: [
            'Quando chegou o dia de Pentecostes, os discípulos estavam todos reunidos no mesmo lugar. De repente, veio do céu um barulho como se fosse uma forte ventania, que encheu a casa onde eles se encontravam.',
            'Então apareceram línguas como de fogo, que se repartiram e pousaram sobre cada um deles. Todos ficaram cheios do Espírito Santo e começaram a falar em outras línguas, conforme o Espírito os inspirava.'
          ],
        ),
        psalm: Psalm(
          reference: 'Salmo 103 (104)',
          response: 'Enviai o vosso Espírito, Senhor, e da terra renovai a face.',
          verses: [
            'Bendize, ó minha alma, ao Senhor! Ó meu Deus e meu Senhor, como sois grande!',
            'Todos eles, ó Senhor, de vós esperam que a seu tempo vós lhes deis o alimento.'
          ],
        ),
        secondReading: Reading(
          title: 'II LEITURA',
          reference: 'I Coríntios 12, 3b-7.12-13',
          text: [
            'Irmãos: Ninguém pode dizer: "Jesus é o Senhor", a não ser no Espírito Santo.',
            'Há diversidade de dons, mas um mesmo é o Espírito. Há diversidade de ministérios, mas um mesmo é o Senhor.'
          ],
        ),
        acclamation: Acclamation(
          text: 'Aleluia, Aleluia.',
          verse: 'Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor.',
        ),
        gospel: Gospel(
          reference: 'João 20, 19-23',
          text: [
            'Ao anoitecer daquele dia, o primeiro da semana, estando fechadas as portas, Jesus entrou e disse: "A paz esteja convosco".',
            'Depois dessas palavras, mostrou-lhes as mãos e o lado. Então os discípulos se alegraram por verem o Senhor.',
            'Jesus disse novamente: "A paz esteja convosco. Como o Pai me enviou, também eu vos envio. Recebei o Espírito Santo."'
          ],
        ),
        meditationImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4TGuP71Bx2a8v-AKazWw1cZbsxEEcmejvqgjxaLo4GjFOW31PJAZRJelq1uTmmum0mMI_A-zyoHjKEvRrPwJ_ksgXOPMrYgu2tnqh22BGEBCEAI2KBg-cxgqUbVDZAYxsaNcI11dz8S0Ky5weticukVI_e1DRTaXgjwNz9D3Q8j-wzu97osgdLgt0ClB04Sxi_xIZrBe5pNOyhzjHmoNlvfI4PNf4Sdjn8GrJcr-V4yvoQTOIZCkEQK6aKUyHnQH-S8Q4gUSmwuyF',
      ),
    };
  }

  // Orações Católicas Mais Famosas
  static final Map<String, PrayerCategory> prayerCategories = {
    'fundamentais': PrayerCategory(
      id: 'fundamentais',
      name: 'Orações Fundamentais',
      icon: '🙏',
      prayers: [
        Prayer(
          id: 'pai_nosso',
          title: 'Pai Nosso',
          category: 'Fundamental',
          text: 'Pai nosso, que estais nos céus,\nsantificado seja o vosso Nome,\nvenha a nós o vosso Reino,\nseja feita a vossa vontade\nassim na terra como no céu.\nO pão nosso de cada dia\nnos dai hoje,\nperdoai-nos as nossas ofensas\ncomo nós perdoamos a quem nos tem ofendido,\ne não nos deixeis cair em tentação,\nmas livrai-nos do Mal.\nAmém.',
        ),
        Prayer(
          id: 'ave_maria',
          title: 'Ave Maria',
          category: 'Fundamental',
          text: 'Ave Maria, cheia de graça,\no Senhor é convosco,\nbendita sois vós entre as mulheres\ne bendito é o fruto do vosso ventre, Jesus.\nSanta Maria, Mãe de Deus,\nrogai por nós, pecadores,\nagora e na hora da nossa morte.\nAmém.',
        ),
        Prayer(
          id: 'credo',
          title: 'Creio em Deus Padre (Credo)',
          category: 'Fundamental',
          text: 'Creio em Deus Pai todo-poderoso,\nCriador do céu e da terra;\ne em Jesus Cristo, seu único Filho,\nnosso Senhor;\nque foi concebido pelo poder do Espírito Santo;\nnasceu da Virgem Maria,\npadeceu sob Pôncio Pilatos,\nfoi crucificado, morto e sepultado;\ndesceu à mansão dos mortos;\nressuscitou ao terceiro dia;\nsubiu aos céus,\nestá sentado à direita de Deus Pai todo-poderoso,\nde onde há de vir a julgar os vivos e os mortos.\nCreio no Espírito Santo,\nna Santa Igreja Católica,\nna comunhão dos Santos,\nna remissão dos pecados,\nna ressurreição da carne,\nna vida eterna.\nAmém.',
        ),
        Prayer(
          id: 'salve_rainha',
          title: 'Salve Rainha',
          category: 'Mariana',
          text: 'Salve, Rainha, Mãe de misericórdia,\nvida, doçura e esperança nossa, salve!\nA vós bradamos, os degredados filhos de Eva;\na vós suspiramos, gemendo e chorando\nneste vale de lágrimas.\nEia, pois, advogada nossa,\nvolvai para nós esses olhos misericordiosos;\ne depois deste desterro mostrai-nos Jesus,\nbendito fruto do vosso ventre,\nó clemente, ó piedosa, ó doce sempre Virgem Maria.\nRogai por nós, Santa Mãe de Deus,\npara que sejamos dignos das promessas de Cristo.\nAmém.',
        ),
        Prayer(
          id: 'anjo_senhor',
          title: 'Anjo do Senhor',
          category: 'Mariana',
          text: 'V. O Anjo do Senhor anunciou a Maria.\nR. E ela concebeu do Espírito Santo.\n\nAve Maria...\n\nV. Eis aqui a serva do Senhor.\nR. Faça-se em mim segundo a vossa palavra.\n\nAve Maria...\n\nV. E o Verbo se fez carne.\nR. E habitou entre nós.\n\nAve Maria...\n\nV. Rogai por nós, Santa Mãe de Deus.\nR. Para que sejamos dignos das promessas de Cristo.\n\nOremos:\nInfundi, ó Deus, a vossa graça em nossas almas,\npara que, conhecendo pela anunciação do vosso Anjo\na Encarnação de vosso Filho Jesus Cristo,\ncheguemos, por sua Paixão e Cruz,\ná glória da Ressurreição.\nPor Cristo, Senhor nosso.\nAmém.',
        ),
        Prayer(
          id: 'ato_contraicao',
          title: 'Ato de Contrição',
          category: 'Penitencial',
          text: 'Meu Deus, eu me arrependo de todo o coração\nde todos os meus pecados,\ne os detesto,\nporque, pecando,\nnão somente mereci as penas eternas do inferno,\nmas principalmente porque Vos ofendi,\nó supremo Bem e digno de amor por cima de todas as coisas.\nProponho firmemente, com o auxílio da vossa divina graça,\nemendar-me e nunca mais Vos ofender.\nAmém.',
        ),
      ],
    ),
    'terco': PrayerCategory(
      id: 'terco',
      name: 'Santo Terço',
      icon: '📿',
      prayers: [
        Prayer(
          id: 'oferecimento_terco',
          title: 'Oferecimento do Terço',
          category: 'Terço',
          text: 'Divino Jesus, nós Vos oferecemos este terço que vamos rezar,\nmeditando nos mistérios da nossa Redenção.\nConcedei-nos, por intercessão da Virgem Maria,\nas virtudes necessárias para bem rezá-lo\ne a graça de ganharmos as indulgências desta santa devoção.',
        ),
        Prayer(
          id: 'credo_apostolos',
          title: 'Creio dos Apóstolos',
          category: 'Terço',
          text: 'Creio em Deus Pai todo-poderoso,\nCriador do céu e da terra;\ne em Jesus Cristo, seu único Filho,\nnosso Senhor;\nque foi concebido pelo poder do Espírito Santo;\nnasceu da Virgem Maria,\npadeceu sob Pôncio Pilatos,\nfoi crucificado, morto e sepultado;\ndesceu à mansão dos mortos;\nressuscitou ao terceiro dia;\nsubiu aos céus,\nestá sentado à direita de Deus Pai todo-poderoso,\nde onde há de vir a julgar os vivos e os mortos.\nCreio no Espírito Santo,\nna Santa Igreja Católica,\nna comunhão dos Santos,\nna remissão dos pecados,\nna ressurreição da carne,\nna vida eterna.\nAmém.',
        ),
      ],
    ),
    'manha_noite': PrayerCategory(
      id: 'manha_noite',
      name: 'Manhã e Noite',
      icon: '🌅',
      prayers: [
        Prayer(
          id: 'angelus',
          title: 'Ângelus da Manhã',
          category: 'Manhã',
          text: 'O Anjo do Senhor anunciou a Maria.\nE ela concebeu do Espírito Santo.\n\nAve Maria...\n\nEis aqui a serva do Senhor.\nFaça-se em mim segundo a vossa palavra.\n\nAve Maria...\n\nE o Verbo se fez carne.\nE habitou entre nós.\n\nAve Maria...\n\nRogai por nós, Santa Mãe de Deus.\nPara que sejamos dignos das promessas de Cristo.\n\nOremos:\nInfundi, ó Deus, a vossa graça em nossas almas,\npara que, conhecendo pela anunciação do vosso Anjo\na Encarnação de vosso Filho Jesus Cristo,\ncheguemos, por sua Paixão e Cruz,\ná glória da Ressurreição.\nPor Cristo, Senhor nosso.\nAmém.',
        ),
        Prayer(
          id: 'completas',
          title: 'Oração da Noite (Completas)',
          category: 'Noite',
          text: 'Senhor, antes de terminar este dia,\nnós Vos agradecemos por tudo o que nos concedestes:\npela vida, pela saúde, pelo trabalho,\npela família e pelos amigos.\nPerdoai nossas faltas e protegei nosso descanso.\nQue os anjos guardem nosso sono\ne que acordemos amanhã renovados para Vos servir.\nPor Cristo, Senhor nosso.\nAmém.',
        ),
      ],
    ),
    'santos': PrayerCategory(
      id: 'santos',
      name: 'Orações aos Santos',
      icon: '⭐',
      prayers: [
        Prayer(
          id: 'sao_jose',
          title: 'Oração a São José',
          category: 'Santos',
          text: 'Ó glorioso São José,\nesposo de Maria e pai adotivo de Jesus,\nprotegei-nos em nossas necessidades.\nVós que fostes escolhido por Deus\npara cuidar da Sagrada Família,\naiudai-nos em nossos trabalhos e dificuldades.\nIntercedei por nós junto a Jesus e Maria\npara que tenhamos uma vida santa e tranquila.\nAmém.',
        ),
        Prayer(
          id: 'sao_miguel',
          title: 'Oração a São Miguel Arcanjo',
          category: 'Santos',
          text: 'São Miguel Arcanjo,\ndefendei-nos no combate.\nSede o nosso refúgio contra as maldades e ciladas do demônio.\nOrdene-lhe Deus, instantemente o pedimos.\nE vós, Príncipe da Milícia Celeste,\npelo divino poder,\nprecipitai no inferno a Satanás\ne a todos os espíritos malignos\nque andam pelo mundo para perder as almas.\nAmém.',
        ),
        Prayer(
          id: 'santo_anjo',
          title: 'Santo Anjo',
          category: 'Santos',
          text: 'Santo Anjo do Senhor,\nmeu zeloso guardador,\nse a ti me confiou a piedade divina,\nsempre me rege, me guarde,\nme governe e me ilumine.\nAmém.',
        ),
      ],
    ),
  };

  // Lista plana de todas as orações para busca
  static List<Prayer> get allPrayers {
    List<Prayer> prayers = [];
    for (var category in prayerCategories.values) {
      prayers.addAll(category.prayers);
    }
    return prayers;
  }

  static final Map<String, Saint> saints = {
    'sao_jose': Saint(
      id: 'sao_jose',
      name: 'São José',
      title: 'Esposo de Maria e Protetor da Sagrada Família',
      dateStr: 'Solenidade Litúrgica: 19 de Março',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCj-ww3fnI_KGF-6JtEqYPQla2uz0zU6OJ1NZiDiSbB7Et9jEp2luRjJzZ3m0_cZR2iJ7SMFPfcZoEaURrMctnymjl1BDBquYG32uPk3rALWWAcMiPf7wKtE3YFuhNW81ltlYMGRh6pVaoNCRQQstOn51sX5ulqfx6le7OIosx4kU5HSUtCNlr7vqZJRACLgaou-eTXW4lxEWL4HY4Oq3CT7CX8ok4Emut_lrQbnWAeXZ-JpeHtI2bnW5CJW8ovLz-60YwbNg8OsJio',
      biography: [
        'São José, homem justo e humilde carpinteiro de Nazaré, foi escolhido por Deus Pai para ser o esposo heróico da Virgem Maria e o pai adotivo de Jesus. Ele assumiu essa missão com obediência silenciosa, justiça e fé constante.',
        'Após os avisos celestes em sonhos, salvou o Menino Jesus da ira de Herodes conduzindo a Sagrada Família no exílio para o Egito. Sustentou o Santo Lar com seu trabalho dedicado e carinhoso na marcenaria, sendo decretado Padroeiro Universal da Igreja e de nossas famílias.'
      ],
      quote: '"José fez como o anjo do Senhor lhe havia mandado e recebeu em sua casa a sua esposa." — Mateus 1, 24',
      meditationTitle: 'A Virtude do Silêncio e da Justiça',
      meditationRef: 'Mateus 1, 18-20',
      meditationText: [
        'José, seu esposo, sendo justo e não querendo difamá-la, resolveu rejeitá-la secretamente.',
        'Mas, enquanto meditava nisso, um anjo do Senhor apareceu-lhe em sonho e disse: \'José, filho de Davi, não temas receber Maria por tua esposa...\' '
      ],
      reflectionText: 'São José nos ensina que a justiça de Deus se manifesta no silêncio atento, na escuta e na ação generosa. Que possamos encontrar no humilde carpinteiro o exemplo ideal para proteger nossos lares e santificar nossos desafios de trabalho cotidianos com resignação amorosa.',
    ),
    'frutuoso': Saint(
      id: 'frutuoso',
      name: 'São Frutuoso',
      title: 'Primeiro bispo mártir de Tarragona',
      dateStr: 'Memória Litúrgica',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4TGuP71Bx2a8v-AKazWw1cZbsxEEcmejvqgjxaLo4GjFOW31PJAZRJelq1uTmmum0mMI_A-zyoHjKEvRrPwJ_ksgXOPMrYgu2tnqh22BGEBCEAI2KBg-cxgqUbVDZAYxsaNcI11dz8S0Ky5weticukVI_e1DRTaXgjwNz9D3Q8j-wzu97osgdLgt0ClB04Sxi_xIZrBe5pNOyhzjHmoNlvfI4PNf4Sdjn8GrJcr-V4yvoQTOIZCkEQK6aKUyHnQH-S8Q4gUSmwuyF',
      biography: [
        'Primeiro bispo mártir de Tarragona. Julgado e queimado vivo na arena romana, orou continuamente pelos necessitados.'
      ],
      quote: '"Senhor, concedei-nos a coroa da vitória."',
      meditationTitle: 'A Fé nas Provas',
      meditationRef: 'Hebreus 11, 35-37',
      meditationText: [
        'Alguns foram torturados, não aceitando o resgate, a fim de obterem uma ressurreição melhor.',
        'Outros suportaram a prova das zombarias e dos açoites, e até das algemas e prisões.'
      ],
      reflectionText: 'São Frutuoso nos ensina que a fidelidade a Cristo vale mais que a própria vida. Sua coragem inspira nossa perseverança nas dificuldades.',
    ),
  };

  static String getFormattedDate([DateTime? date]) {
    final now = date ?? DateTime.now();
    final diasSemana = [
      'Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira',
      'Quinta-feira', 'Sexta-feira', 'Sábado'
    ];
    final meses = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];

    return '${diasSemana[now.weekday % 7]}, ${now.day} de ${meses[now.month - 1]} de ${now.year}';
  }

  static String getLiturgicalSub(DateTime date) {
    final dayOfWeek = date.weekday % 7;
    if (dayOfWeek == 0) {
      return 'Dia do Senhor - Solenidade da Ressurreição • Tempo Comum';
    } else if (dayOfWeek == 6) {
      return 'Sábado Mariano - Devoção e Preparação ao Dia do Senhor';
    } else {
      final days = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
      return '${days[dayOfWeek]} da Semana Litúrgica • Tempo de Graça';
    }
  }
}
