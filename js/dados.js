const BANCO_CONTEUDOS = [
  {
    id: "port_silabas",
    materia: "Português",
    icone: "📚",
    titulo: "Sílabas Tônicas",
    sapo: [
      { pergunta: "Qual é a classificação da palavra LÂMPADA quanto à sílaba tônica?", a: "Proparoxítona", b: "Paroxítona", correta: "a" },
      { pergunta: "A palavra CAFÉ é oxítona ou paroxítona?", a: "Paroxítona", b: "Oxítona", correta: "b" },
      { pergunta: "Qual é a sílaba tônica da palavra CADERNO?", a: "DER (Paroxítona)", b: "NO (Oxítona)", correta: "a" },
      { pergunta: "Toda palavra proparoxítona é acentuada?", a: "Sim, sempre!", b: "Não, nunca!", correta: "a" },
      { pergunta: "A palavra ÁRVORE tem qual sílaba mais forte?", a: "RE", b: "ÁR", correta: "b" },
      { pergunta: "Como classificamos a palavra ABACAXI?", a: "Oxítona", b: "Proparoxítona", correta: "a" },
      { pergunta: "Qual palavra abaixo é PAROXÍTONA?", a: "Janela", b: "Sofá", correta: "a" },
      { pergunta: "Qual palavra abaixo é PROPAROXÍTONA?", a: "Médico", b: "Menino", correta: "a" },
      { pergunta: "Na palavra CORAÇÃO, qual é a sílaba tônica?", a: "RA", b: "ÇÃO", correta: "b" },
      { pergunta: "A palavra LÁPIS é classificada como:", a: "Paroxítona", b: "Oxítona", correta: "a" },
      { pergunta: "Qual palavra é OXÍTONA?", a: "Jacaré", b: "Mesa", correta: "a" },
      { pergunta: "Na palavra PÁSSARO, a sílaba tônica é:", a: "RO", b: "PÁS", correta: "b" }
    ],
    vf: [
      { afirmacao: "A palavra LÂMPADA é uma palavra proparoxítona.", resposta: true },
      { afirmacao: "A palavra SOFÁ tem a última sílaba mais forte, por isso é oxítona.", resposta: true },
      { afirmacao: "Na palavra ESCOLA, a sílaba tônica é 'LA'.", resposta: false },
      { afirmacao: "Todas as palavras proparoxítonas recebem acento gráfico.", resposta: true },
      { afirmacao: "A palavra MELANCIA é proparoxítona.", resposta: false },
      { afirmacao: "Em BONECA, a sílaba tônica é 'NE' (paroxítona).", resposta: true }
    ],
    forca: ["LAMPADA", "OXITONA", "PAROXITONA", "ARVORE", "ABACAXI", "MEDICO", "JACARE", "PASSARO"]
  },
  {
    id: "port_ortografia",
    materia: "Português",
    icone: "📚",
    titulo: "Ortografia (S, Z, SS, Ç)",
    sapo: [
      { pergunta: "Como se escreve corretamente o doce feito com leite e açúcar?", a: "Paçoca", b: "Passoca", correta: "a" },
      { pergunta: "Qual é a grafia correta da palavra?", a: "Caza", b: "Casa", correta: "b" },
      { pergunta: "Complete corretamente: 'O pássaro voou bem alto.'", a: "Pássaro (com SS)", b: "Páçaro (com Ç)", correta: "a" },
      { pergunta: "Como escrevemos o contrário de triste?", a: "Felis", b: "Feliz", correta: "b" },
      { pergunta: "Qual palavra está escrita de forma CORRETA?", a: "Coração", b: "Corassão", correta: "a" },
      { pergunta: "Antes das vogais E e I, podemos usar Ç?", a: "Nunca usamos Ç antes de E e I", b: "Sim, sempre usamos", correta: "a" },
      { pergunta: "Como se escreve o animal listrado parecido com o cavalo?", a: "Sebra", b: "Zebra", correta: "b" },
      { pergunta: "Qual é a escrita correta?", a: "Girassol", b: "Giraçol", correta: "a" },
      { pergunta: "Complete: 'A professora escreveu na _____.'", a: "Louça", b: "Lousa", correta: "b" },
      { pergunta: "Qual palavra precisa de SS para ter som de S entre vogais?", a: "Vassoura", b: "Vasoura", correta: "a" }
    ],
    vf: [
      { afirmacao: "Nunca começamos uma palavra em português com Ç ou SS.", resposta: true },
      { afirmacao: "A palavra 'CAZA' (moradia) está escrita corretamente com Z.", resposta: false },
      { afirmacao: "Entre duas vogais, um único 'S' tem som de Z, como em 'MESA'.", resposta: true },
      { afirmacao: "A palavra 'GIRASSOL' se escreve com SS.", resposta: true },
      { afirmacao: "Podemos escrever 'CAÇE' com cedilha antes da letra E.", resposta: false }
    ],
    forca: ["PACOCA", "GIRASSOL", "VASSOURA", "CORACAO", "ZEBRA", "PASSARO", "LOUSA", "AZEITE"]
  },
  {
    id: "mat_circulo",
    materia: "Matemática",
    icone: "📐",
    titulo: "Raio e Diâmetro",
    sapo: [
      { pergunta: "Se o raio de uma roda mede 5 cm, quanto mede o seu diâmetro?", a: "10 cm", b: "2,5 cm", correta: "a" },
      { pergunta: "O diâmetro de uma pizza é 30 cm. Qual é o tamanho do raio?", a: "60 cm", b: "15 cm", correta: "b" },
      { pergunta: "Qual linha vai do centro do círculo até a borda?", a: "Raio", b: "Diâmetro", correta: "a" },
      { pergunta: "Qual linha atravessa o círculo inteiro passando pelo centro?", a: "Raio", b: "Diâmetro", correta: "b" },
      { pergunta: "O diâmetro sempre vale o _____ do raio.", a: "Dobro (2x)", b: "Triplo (3x)", correta: "a" },
      { pergunta: "Uma moeda tem raio de 1 cm. Seu diâmetro é:", a: "1 cm", b: "2 cm", correta: "b" },
      { pergunta: "Se o diâmetro de um relógio é 20 cm, o raio mede:", a: "10 cm", b: "40 cm", correta: "a" },
      { pergunta: "Todos os raios de um mesmo círculo têm a mesma medida?", a: "Sim, são iguais", b: "Não, mudam de tamanho", correta: "a" },
      { pergunta: "Um bambolê tem 40 cm de raio. Qual é o seu diâmetro?", a: "20 cm", b: "80 cm", correta: "b" },
      { pergunta: "Metade do diâmetro de um círculo equivale ao:", a: "Raio", b: "Quadrado", correta: "a" }
    ],
    vf: [
      { afirmacao: "O diâmetro é sempre o dobro da medida do raio.", resposta: true },
      { afirmacao: "Se um círculo tem raio de 6 cm, seu diâmetro é 3 cm.", resposta: false },
      { afirmacao: "O raio liga o ponto central do círculo até qualquer ponto da borda.", resposta: true },
      { afirmacao: "O diâmetro passa exatamente pelo centro do círculo.", resposta: true },
      { afirmacao: "Um círculo com 14 cm de diâmetro possui raio de 7 cm.", resposta: true }
    ],
    forca: ["RAIO", "DIAMETRO", "CIRCULO", "CENTRO", "BORDA", "METADE", "DOBRO", "COMPASSO"]
  },
  {
    id: "hist_brasil",
    materia: "História",
    icone: "🏛️",
    titulo: "História do Brasil",
    sapo: [
      { pergunta: "Quem já habitava as terras do Brasil antes da chegada dos portugueses em 1500?", a: "Os povos indígenas", b: "Os astronautas", correta: "a" },
      { pergunta: "Em que ano a esquadra de Pedro Álvares Cabral chegou ao Brasil?", a: "1822", b: "1500", correta: "b" },
      { pergunta: "Qual foi a primeira riqueza explorada pelos portugueses no litoral brasileiro?", a: "Pau-brasil", b: "Petróleo", correta: "a" },
      { pergunta: "Em que dia comemoramos a Independência do Brasil?", a: "7 de Setembro", b: "15 de Novembro", correta: "a" },
      { pergunta: "Qual foi a primeira capital do Brasil?", a: "Brasília", b: "Salvador", correta: "b" },
      { pergunta: "Quem proclamou a Independência do Brasil às margens do rio Ipiranga?", a: "Dom Pedro I", b: "Tiradentes", correta: "a" },
      { pergunta: "Em 15 de novembro de 1889 aconteceu a:", a: "Proclamação da República", b: "Chegada de Cabral", correta: "a" },
      { pergunta: "Qual é a atual capital do Brasil, inaugurada em 1960?", a: "Rio de Janeiro", b: "Brasília", correta: "b" },
      { pergunta: "Qual lei acabou oficialmente com a escravidão no Brasil em 1888?", a: "Lei Áurea", b: "Lei do Trânsito", correta: "a" },
      { pergunta: "De qual país europeu vieram os colonizadores que chegaram ao Brasil em 1500?", a: "Portugal", b: "Itália", correta: "a" }
    ],
    vf: [
      { afirmacao: "Os povos indígenas já viviam no Brasil milhares de anos antes de 1500.", resposta: true },
      { afirmacao: "Brasília foi a primeira capital do Brasil.", resposta: false },
      { afirmacao: "A Independência do Brasil aconteceu no dia 7 de setembro de 1822.", resposta: true },
      { afirmacao: "O pau-brasil foi uma árvore muito explorada no início da colonização.", resposta: true },
      { afirmacao: "A Proclamação da República aconteceu no dia 15 de novembro.", resposta: true }
    ],
    forca: ["INDIGENAS", "SALVADOR", "BRASILIA", "REPUBLICA", "PORTUGAL", "IPIRANGA", "CARAVELA", "HISTORIA"]
  },
  {
    id: "cien_planta",
    materia: "Ciências",
    icone: "🌱",
    titulo: "Estrutura de uma Planta",
    sapo: [
      { pergunta: "Qual parte da planta absorve água e sais minerais do solo?", a: "Raiz", b: "Flor", correta: "a" },
      { pergunta: "Qual parte da planta realiza a fotossíntese usando a luz do sol?", a: "Semente", b: "Folha", correta: "b" },
      { pergunta: "Qual estrutura sustenta os galhos, folhas e transporta seiva?", a: "Caule", b: "Raiz", correta: "a" },
      { pergunta: "Onde ficam guardadas e protegidas as sementes da planta?", a: "No fruto", b: "Na raiz", correta: "a" },
      { pergunta: "Qual parte é responsável pela reprodução de muitas plantas e atrai abelhas?", a: "Flor", b: "Caule", correta: "a" },
      { pergunta: "O que dá origem a uma nova planta quando germina na terra?", a: "Semente", b: "Folha seca", correta: "a" },
      { pergunta: "Além de absorver nutrientes, a raiz também serve para:", a: "Fixar a planta no solo", b: "Produzir frutas", correta: "a" },
      { pergunta: "O tronco de uma árvore grande é um tipo de:", a: "Caule", b: "Flor", correta: "a" },
      { pergunta: "De que a planta precisa para fazer fotossíntese?", a: "Luz solar, água e gás carbônico", b: "Escuridão total", correta: "a" },
      { pergunta: "A parte comestível da cenoura e da mandioca cresce debaixo da terra. Ela é uma:", a: "Raiz", b: "Flor", correta: "a" }
    ],
    vf: [
      { afirmacao: "A raiz fixa a planta no solo e absorve água e nutrientes.", resposta: true },
      { afirmacao: "A fotossíntese acontece principalmente nas folhas da planta.", resposta: true },
      { afirmacao: "O fruto serve para proteger as sementes.", resposta: true },
      { afirmacao: "O caule fica enterrado no fundo da terra absorvendo água.", resposta: false },
      { afirmacao: "As flores ajudam na reprodução das plantas.", resposta: true }
    ],
    forca: ["RAIZ", "CAULE", "FOLHA", "FLOR", "FRUTO", "SEMENTE", "SEIVA", "CLOROFILA"]
  },
  {
    id: "geo_biomas",
    materia: "Geografia",
    icone: "🌎",
    titulo: "Biomas Brasileiros",
    sapo: [
      { pergunta: "Qual é a maior floresta tropical do mundo, localizada no norte do Brasil?", a: "Amazônia", b: "Caatinga", correta: "a" },
      { pergunta: "Qual bioma exclusivamente brasileiro tem clima seco e cactos como o mandacaru?", a: "Pantanal", b: "Caatinga", correta: "b" },
      { pergunta: "Qual bioma é famoso por ser a maior planície alagável do planeta?", a: "Pantanal", b: "Pampa", correta: "a" },
      { pergunta: "O Cerrado brasileiro é conhecido por suas árvores de troncos:", a: "Retorcidos e casca grossa", b: "Cobertos de neve", correta: "a" },
      { pergunta: "Qual bioma acompanha grande parte do litoral brasileiro e hoje está muito ameaçado?", a: "Mata Atlântica", b: "Pampa", correta: "a" },
      { pergunta: "O Pampa é um bioma formado por campos naturais localizado no:", a: "Sul do Brasil", b: "Nordeste do Brasil", correta: "a" }
    ],
    vf: [
      { afirmacao: "A Caatinga é um bioma encontrado apenas no Brasil.", resposta: true },
      { afirmacao: "O Pantanal passa por períodos de cheia e seca durante o ano.", resposta: true },
      { afirmacao: "A Floresta Amazônica fica localizada no sul do Brasil.", resposta: false },
      { afirmacao: "O Cerrado possui árvores com troncos retorcidos.", resposta: true }
    ],
    forca: ["AMAZONIA", "CERRADO", "CAATINGA", "PANTANAL", "PAMPA", "BIOMA", "FLORESTA"]
  }
];

const PERGUNTAS_PREFERE = [
  { a: "Ir à Praia 🏖️", b: "Subir a Montanha ⛰️" },
  { a: "Usar Tênis 👟", b: "Usar Chinelo 🩴" },
  { a: "Ter o poder de Voar 🦅", b: "Ficar Invisível 👻" },
  { a: "Comer Pizza 🍕", b: "Comer Hambúrguer 🍔" },
  { a: "Dia de Sol ☀️", b: "Dia de Chuva 🌧️" },
  { a: "Ter um Cachorro 🐶", b: "Ter um Gato 🐱" },
  { a: "Viajar no Tempo para o Passado 🦕", b: "Viajar para o Futuro 🚀" },
  { a: "Comer Sorvete no Inverno 🍦", b: "Tomar Chocolate Quente no Verão ☕" },
  { a: "Morar numa Casa na Árvore 🌳", b: "Morar num Castelo 🏰" },
  { a: "Saber falar todas as línguas do mundo 🗣️", b: "Conversar com os animais 🐾" },
  { a: "Aula de Educação Física ⚽", b: "Aula de Artes 🎨" },
  { a: "Pipoca Doce 🍿", b: "Pipoca Salgada 🧂" },
  { a: "Acordar super cedo ⏰", b: "Dormir bem tarde 🌙" },
  { a: "Brincar de Esconde-Esconde 👀", b: "Brincar de Pega-Pega 🏃" },
  { a: "Ler um Livro de Aventura 📖", b: "Assistir a um Filme de Comédia 🎬" },
  { a: "Ter Superforça 💪", b: "Ter Supervelocidade ⚡" },
  { a: "Morar perto da praia 🌊", b: "Morar numa fazenda 🚜" },
  { a: "Comer Brigadeiro 🍫", b: "Comer Beijinho 🥥" },
  { a: "Andar de Bicicleta 🚲", b: "Andar de Patins / Skate 🛹" },
  { a: "Visitar o Espaço Sideral 👨‍🚀", b: "Explorar o Fundo do Mar 🤿" }
];

const MEMES_RESULTADO = {
  vitoria: [
    {
      url: "https://media.giphy.com/media/111ebonMs90YLu/giphy.gif",
      legenda: "Aprovado com sucesso! Mandaram muito bem!"
    },
    {
      url: "https://media.giphy.com/media/26u4cqiYI30juCOGY/giphy.gif",
      legenda: "É CAMPEÃO! Show de conhecimento na sala!"
    }
  ],
  bom: [
    {
      url: "https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif",
      legenda: "Boa! A turma mandou super bem no desafio!"
    }
  ]
};
