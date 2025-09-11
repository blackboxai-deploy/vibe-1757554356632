export interface Recipe {
  name: string;
  calories: number;
  image: string;
  ingredients: string[];
  preparation: string[];
}

export interface DayMeals {
  day: string;
  dayNumber: number;
  breakfast: Recipe;
  lunch: Recipe;
  snack: Recipe;
  dinner: Recipe;
}

export const mealsData: DayMeals[] = [
  {
    day: "Segunda-feira",
    dayNumber: 1,
    breakfast: {
      name: "Omelete de Abacate com Bacon",
      calories: 485,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/0b5979fd-2cb0-4f93-b7d0-4c2b7823884b.png",
      ingredients: [
        "3 ovos grandes",
        "1/2 abacate maduro",
        "3 fatias de bacon",
        "2 colheres de sopa de queijo cheddar ralado",
        "1 colher de sopa de manteiga",
        "Sal e pimenta a gosto",
        "Cebolinha picada"
      ],
      preparation: [
        "Corte o bacon em pedaços e frite até ficar crocante",
        "Bata os ovos em uma tigela e tempere com sal e pimenta",
        "Amasse o abacate e misture com os ovos",
        "Aqueça a manteiga na frigideira",
        "Despeje a mistura e cozinhe em fogo baixo",
        "Adicione o queijo e o bacon por cima",
        "Dobre a omelete e sirva com cebolinha"
      ]
    },
    lunch: {
      name: "Salmão Grelhado com Brócolis na Manteiga",
      calories: 520,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/815b9033-bb49-46d6-ac26-a5838c1d04d5.png",
      ingredients: [
        "200g de filé de salmão",
        "200g de brócolis",
        "3 colheres de sopa de manteiga",
        "2 dentes de alho picados",
        "Azeite de oliva extra virgem",
        "Limão",
        "Sal, pimenta e ervas finas"
      ],
      preparation: [
        "Tempere o salmão com sal, pimenta e limão",
        "Grelhe o salmão por 4-5 minutos de cada lado",
        "Cozinhe o brócolis no vapor por 5 minutos",
        "Refogue o alho na manteiga",
        "Adicione o brócolis à manteiga com alho",
        "Tempere com ervas finas",
        "Sirva o salmão sobre o brócolis"
      ]
    },
    snack: {
      name: "Fat Bombs de Chocolate e Coco",
      calories: 220,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/19fed589-f9eb-4dfe-b8b9-882ec8fc9632.png",
      ingredients: [
        "100g de chocolate 85% cacau",
        "3 colheres de sopa de óleo de coco",
        "2 colheres de sopa de coco ralado",
        "1 colher de chá de essência de baunilha",
        "Adoçante stevia a gosto",
        "Pitada de sal"
      ],
      preparation: [
        "Derreta o chocolate em banho-maria",
        "Misture o óleo de coco derretido",
        "Adicione a baunilha e o adoçante",
        "Incorpore o coco ralado",
        "Despeje em forminhas de silicone",
        "Leve à geladeira por 2 horas",
        "Consuma 2-3 unidades como lanche"
      ]
    },
    dinner: {
      name: "Frango à Parmegiana Keto",
      calories: 580,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/9d7b27a4-1001-4499-8539-35ff2a8ed656.png",
      ingredients: [
        "200g de peito de frango",
        "1/2 xícara de farinha de amêndoas",
        "1 ovo batido",
        "100g de queijo mussarela",
        "2 colheres de sopa de molho de tomate caseiro",
        "Azeite para fritar",
        "Parmesão ralado"
      ],
      preparation: [
        "Bata o frango até ficar fino",
        "Passe no ovo e depois na farinha de amêndoas",
        "Frite em azeite até dourar",
        "Coloque em refratário",
        "Cubra com molho de tomate",
        "Adicione a mussarela por cima",
        "Leve ao forno até o queijo derreter"
      ]
    }
  },
  {
    day: "Terça-feira",
    dayNumber: 2,
    breakfast: {
      name: "Café Bulletproof com Creme",
      calories: 320,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/e86beece-de20-4efa-9dc8-8b0a29c8eab4.png",
      ingredients: [
        "1 xícara de café expresso forte",
        "1 colher de sopa de manteiga sem sal",
        "1 colher de sopa de óleo de coco",
        "2 colheres de sopa de creme de leite fresco",
        "Canela em pó",
        "Adoçante stevia (opcional)"
      ],
      preparation: [
        "Prepare um café expresso bem forte",
        "Adicione a manteiga enquanto está quente",
        "Acrescente o óleo de coco",
        "Bata no liquidificador por 30 segundos",
        "Adicione o creme de leite",
        "Polvilhe canela por cima",
        "Sirva imediatamente"
      ]
    },
    lunch: {
      name: "Salada Caesar com Frango e Abacate",
      calories: 450,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/3038df06-46de-4f4c-9994-8d7851bdaacb.png",
      ingredients: [
        "150g de peito de frango grelhado",
        "1 abacate grande fatiado",
        "150g de alface americana",
        "50g de parmesão lascado",
        "3 colheres de sopa de azeite extra virgem",
        "1 colher de sopa de vinagre balsâmico",
        "1 dente de alho amassado"
      ],
      preparation: [
        "Grelhe o frango temperado com sal e pimenta",
        "Corte em fatias finas",
        "Lave e seque bem a alface",
        "Fatie o abacate em lâminas",
        "Misture azeite, vinagre e alho para molho",
        "Monte a salada com todos ingredientes",
        "Regue com o molho e sirva"
      ]
    },
    snack: {
      name: "Queijo Brie com Nozes",
      calories: 280,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/e4424f9d-59fa-40a5-a8ab-b7f217aac90e.png",
      ingredients: [
        "100g de queijo brie",
        "30g de nozes pecã",
        "1 colher de chá de mel (opcional)",
        "Folhas de hortelã fresca",
        "Azeite extra virgem",
        "Pimenta preta moída"
      ],
      preparation: [
        "Deixe o queijo brie em temperatura ambiente",
        "Corte em fatias generosas",
        "Quebre as nozes em pedaços maiores",
        "Disponha o queijo no prato",
        "Espalhe as nozes por cima",
        "Regue levemente com azeite",
        "Decore com hortelã e pimenta"
      ]
    },
    dinner: {
      name: "Costela Suína com Couve-flor Gratinada",
      calories: 620,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/fbd6868c-e6bb-44a8-9a13-e83a34e36a17.png",
      ingredients: [
        "300g de costela suína",
        "200g de couve-flor",
        "100g de queijo gruyere ralado",
        "3 colheres de sopa de creme de leite",
        "2 dentes de alho",
        "Tomilho fresco",
        "Sal e pimenta"
      ],
      preparation: [
        "Tempere a costela com sal, pimenta e alho",
        "Asse por 45 minutos a 200°C",
        "Cozinhe a couve-flor no vapor",
        "Misture com creme de leite",
        "Coloque em refratário",
        "Cubra com queijo gruyere",
        "Gratine no forno até dourar"
      ]
    }
  },
  {
    day: "Quarta-feira",
    dayNumber: 3,
    breakfast: {
      name: "Iogurte Grego com Berries e Amêndoas",
      calories: 380,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/fdff8a64-2b77-404a-aa35-4f200448190f.png",
      ingredients: [
        "200g de iogurte grego integral",
        "50g de mirtilos frescos",
        "30g de framboesas",
        "30g de amêndoas laminadas",
        "1 colher de sopa de coco ralado",
        "Adoçante stevia",
        "Essência de baunilha"
      ],
      preparation: [
        "Coloque o iogurte em uma tigela",
        "Adicione algumas gotas de baunilha",
        "Adoce com stevia a gosto",
        "Misture delicadamente",
        "Cubra com as berries",
        "Polvilhe amêndoas e coco",
        "Sirva gelado"
      ]
    },
    lunch: {
      name: "Hambúrguer de Carne com Queijo (sem pão)",
      calories: 510,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/fd5d4dca-f65e-4ef1-945a-2d3d949cdea9.png",
      ingredients: [
        "200g de carne moída (20% gordura)",
        "2 fatias de queijo cheddar",
        "Folhas de alface",
        "Tomate em fatias",
        "Cebola roxa",
        "Maionese caseira",
        "Mostarda dijon",
        "Sal e pimenta"
      ],
      preparation: [
        "Tempere a carne com sal e pimenta",
        "Modele um hambúrguer grande",
        "Grelhe por 4 minutos cada lado",
        "Adicione o queijo no final",
        "Monte com alface como base",
        "Coloque o hambúrguer por cima",
        "Complete com tomate, cebola e molhos"
      ]
    },
    snack: {
      name: "Abacate com Cacau",
      calories: 250,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/96252c27-a012-4a7f-885f-73f0c6f65aec.png",
      ingredients: [
        "1 abacate médio maduro",
        "2 colheres de sopa de cacau em pó",
        "1 colher de sopa de óleo de coco",
        "Adoçante eritritol",
        "1 colher de chá de essência de baunilha",
        "Coco ralado para decorar"
      ],
      preparation: [
        "Retire a polpa do abacate",
        "Amasse bem com garfo",
        "Adicione o cacau em pó",
        "Misture o óleo de coco derretido",
        "Adoce com eritritol",
        "Adicione a baunilha",
        "Decore com coco ralado"
      ]
    },
    dinner: {
      name: "Peixe Assado com Aspargos na Manteiga",
      calories: 480,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/89714289-5d3f-4392-a401-6e59b108b110.png",
      ingredients: [
        "250g de filé de pescada",
        "300g de aspargos frescos",
        "3 colheres de sopa de manteiga",
        "2 dentes de alho picados",
        "Limão siciliano",
        "Ervas frescas (tomilho e salsa)",
        "Azeite extra virgem"
      ],
      preparation: [
        "Tempere o peixe com sal, pimenta e limão",
        "Regue com azeite",
        "Asse no forno por 15 minutos a 180°C",
        "Corte a parte dura dos aspargos",
        "Refogue na manteiga com alho",
        "Tempere com ervas frescas",
        "Sirva o peixe sobre os aspargos"
      ]
    }
  },
  {
    day: "Quinta-feira",
    dayNumber: 4,
    breakfast: {
      name: "Panquecas de Coco e Amêndoa",
      calories: 420,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/fa8e745d-27bd-458a-9193-8c9808b51245.png",
      ingredients: [
        "3 ovos grandes",
        "3 colheres de sopa de farinha de coco",
        "2 colheres de sopa de farinha de amêndoa",
        "2 colheres de sopa de creme de leite",
        "1 colher de chá de fermento",
        "Manteiga para fritar",
        "Adoçante eritritol"
      ],
      preparation: [
        "Bata os ovos com o creme de leite",
        "Misture as farinhas e o fermento",
        "Combine os ingredientes secos aos líquidos",
        "Adoce com eritritol",
        "Aqueça a manteiga na frigideira",
        "Faça panquecas pequenas",
        "Sirva com manteiga derretida"
      ]
    },
    lunch: {
      name: "Salada de Atum com Ovo Cozido",
      calories: 390,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/4aba5593-99be-45be-b3f4-ac3c4362f33b.png",
      ingredients: [
        "1 lata de atum em azeite",
        "2 ovos cozidos",
        "Mix de folhas verdes",
        "10 azeitonas pretas",
        "Tomates cereja",
        "Cebola roxa fatiada",
        "Azeite extra virgem",
        "Vinagre de vinho branco"
      ],
      preparation: [
        "Escorra o atum preservando o azeite",
        "Descasque e corte os ovos em quartos",
        "Lave e seque as folhas",
        "Corte os tomates ao meio",
        "Monte a salada em camadas",
        "Tempere com azeite e vinagre",
        "Misture delicadamente antes de servir"
      ]
    },
    snack: {
      name: "Sementes Torradas com Sal",
      calories: 180,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c86ea789-0e84-417d-8536-5853b9820e8b.png",
      ingredients: [
        "30g de sementes de girassol",
        "20g de sementes de abóbora",
        "10g de sementes de gergelim",
        "1 colher de chá de azeite",
        "Sal marinho",
        "Páprica doce",
        "Alecrim seco"
      ],
      preparation: [
        "Misture todas as sementes",
        "Regue com azeite",
        "Tempere com sal e páprica",
        "Adicione alecrim desfolhado",
        "Torre na frigideira por 5 minutos",
        "Mexa constantemente",
        "Deixe esfriar antes de consumir"
      ]
    },
    dinner: {
      name: "Cordeiro com Abobrinha Refogada",
      calories: 650,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f048e8d4-4322-419e-a6b4-3647c1bf9321.png",
      ingredients: [
        "250g de costeleta de cordeiro",
        "2 abobrinhas médias",
        "3 colheres de sopa de azeite",
        "2 dentes de alho",
        "Manjericão fresco",
        "Queijo parmesão ralado",
        "Vinho branco seco"
      ],
      preparation: [
        "Tempere o cordeiro com sal e pimenta",
        "Grelhe por 3 minutos cada lado",
        "Corte as abobrinhas em fatias",
        "Refogue com alho no azeite",
        "Adicione um pouco de vinho",
        "Finalize com manjericão",
        "Polvilhe parmesão antes de servir"
      ]
    }
  },
  {
    day: "Sexta-feira",
    dayNumber: 5,
    breakfast: {
      name: "Ovos Mexidos com Queijo e Ervas",
      calories: 360,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/8e4b9a8f-d540-4119-8f11-699655bd0297.png",
      ingredients: [
        "4 ovos grandes",
        "3 colheres de sopa de creme de leite",
        "50g de queijo gruyere ralado",
        "2 colheres de sopa de manteiga",
        "Cebolinha picada",
        "Salsa fresca",
        "Sal e pimenta branca"
      ],
      preparation: [
        "Bata os ovos com o creme de leite",
        "Tempere com sal e pimenta",
        "Aqueça a manteiga em fogo baixo",
        "Despeje os ovos na frigideira",
        "Mexa constantemente com espátula",
        "Adicione o queijo no final",
        "Finalize com ervas picadas"
      ]
    },
    lunch: {
      name: "Coxinhas de Frango Keto",
      calories: 480,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/09f419ff-05de-4ea1-ade6-3d7f1f2f915a.png",
      ingredients: [
        "200g de frango desfiado",
        "1 xícara de farinha de amêndoas",
        "2 ovos",
        "100g de cream cheese",
        "50g de queijo parmesão",
        "Temperos (alho, cebola, salsinha)",
        "Óleo de coco para fritar"
      ],
      preparation: [
        "Refogue o frango com temperos",
        "Misture cream cheese com parmesão",
        "Forme a massa com farinha de amêndoas",
        "Modele as coxinhas com recheio",
        "Passe no ovo batido",
        "Frite no óleo de coco quente",
        "Escorra em papel absorvente"
      ]
    },
    snack: {
      name: "Smoothie Verde Keto",
      calories: 220,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/33447ca8-0a2c-4e42-bfec-feb3e8e139f5.png",
      ingredients: [
        "1/2 abacate maduro",
        "1 punhado de espinafre baby",
        "200ml de leite de coco integral",
        "1 colher de sopa de óleo de coco",
        "Gotas de stevia líquida",
        "Gelo a gosto",
        "Hortelã fresca"
      ],
      preparation: [
        "Coloque todos ingredientes no liquidificador",
        "Bata até ficar homogêneo",
        "Adicione gelo se desejar mais consistência",
        "Prove e ajuste o adoçante",
        "Decore com folhas de hortelã",
        "Sirva imediatamente",
        "Consuma com canudo de papel"
      ]
    },
    dinner: {
      name: "Bisteca Suína com Repolho Refogado",
      calories: 590,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f4d5bb91-b377-4394-9173-429c7974d296.png",
      ingredients: [
        "300g de bisteca suína",
        "300g de repolho roxo",
        "2 colheres de sopa de banha",
        "1 cebola média fatiada",
        "2 colheres de sopa de vinagre de maçã",
        "Cominho em grão",
        "Sal e pimenta do reino"
      ],
      preparation: [
        "Tempere a bisteca e deixe marinando",
        "Grelhe por 5 minutos cada lado",
        "Corte o repolho em tiras finas",
        "Refogue a cebola na banha",
        "Adicione o repolho e o vinagre",
        "Tempere com cominho e sal",
        "Sirva a bisteca sobre o repolho"
      ]
    }
  },
  {
    day: "Sábado",
    dayNumber: 6,
    breakfast: {
      name: "Torrada de Abacate com Ovo Poché",
      calories: 440,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/40b8fdef-b32a-40bc-9ca8-e2c2cb8aa57f.png",
      ingredients: [
        "1 abacate grande maduro",
        "2 ovos frescos",
        "2 fatias de pão keto (farinha de amêndoas)",
        "Azeite extra virgem",
        "Limão siciliano",
        "Flor de sal",
        "Pimenta preta moída na hora"
      ],
      preparation: [
        "Torre as fatias de pão keto",
        "Amasse o abacate com limão",
        "Prepare água com vinagre para ovos poché",
        "Cozinhe os ovos por 3 minutos",
        "Espalhe abacate sobre o pão",
        "Coloque o ovo por cima",
        "Finalize com flor de sal e pimenta"
      ]
    },
    lunch: {
      name: "Lasanha de Abobrinha com Carne",
      calories: 520,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/ec8db035-ef15-42ae-82ee-ec169704b61c.png",
      ingredients: [
        "2 abobrinhas grandes",
        "300g de carne moída",
        "200g de ricota",
        "150g de mussarela ralada",
        "50g de parmesão",
        "Molho de tomate caseiro",
        "Manjericão fresco",
        "Azeite para refogar"
      ],
      preparation: [
        "Corte abobrinhas em fatias finas",
        "Refogue a carne com temperos",
        "Misture ricota com ervas",
        "Monte em camadas alternando ingredientes",
        "Cubra com mussarela e parmesão",
        "Asse por 30 minutos a 180°C",
        "Deixe descansar antes de servir"
      ]
    },
    snack: {
      name: "Azeitonas Temperadas",
      calories: 150,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/ae365515-c1ab-4171-97c1-a63abb291750.png",
      ingredients: [
        "100g de azeitonas mistas",
        "2 colheres de sopa de azeite",
        "1 dente de alho laminado",
        "Tomilho seco",
        "Orégano",
        "Pimenta calabresa",
        "Casca de limão"
      ],
      preparation: [
        "Escorra as azeitonas",
        "Misture com azeite e alho",
        "Adicione as ervas secas",
        "Tempere com pimenta",
        "Adicione raspas de limão",
        "Deixe marinar por 30 minutos",
        "Sirva em temperatura ambiente"
      ]
    },
    dinner: {
      name: "Camarão na Manteiga com Couve-flor",
      calories: 460,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/586af934-6710-44fb-a34e-fd526a3f7b47.png",
      ingredients: [
        "400g de camarões grandes",
        "300g de couve-flor",
        "4 colheres de sopa de manteiga",
        "3 dentes de alho picados",
        "Salsinha picada",
        "Vinho branco seco",
        "Pimenta dedo-de-moça"
      ],
      preparation: [
        "Limpe e tempere os camarões",
        "Cozinhe a couve-flor e faça purê",
        "Refogue o alho na manteiga",
        "Adicione os camarões",
        "Regue com vinho branco",
        "Tempere com pimenta e salsinha",
        "Sirva sobre o purê de couve-flor"
      ]
    }
  },
  {
    day: "Domingo",
    dayNumber: 7,
    breakfast: {
      name: "Iogurte com Granola Keto",
      calories: 400,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f51ab7a4-4193-4dde-8a59-311d0c6170c4.png",
      ingredients: [
        "250g de iogurte grego integral",
        "30g de castanhas mistas picadas",
        "20g de coco ralado",
        "10g de sementes de chia",
        "1 colher de sopa de óleo de coco",
        "Canela em pó",
        "Adoçante eritritol"
      ],
      preparation: [
        "Misture castanhas, coco e chia",
        "Adicione óleo de coco derretido",
        "Tempere com canela e eritritol",
        "Torre na frigideira até dourar",
        "Deixe esfriar completamente",
        "Sirva sobre o iogurte",
        "Consuma imediatamente"
      ]
    },
    lunch: {
      name: "Picanha na Grelha com Salada Verde",
      calories: 580,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/e41ddab7-c539-44c6-a093-d05884ff4177.png",
      ingredients: [
        "250g de picanha em fatias",
        "Mix de folhas verdes",
        "Rúcula",
        "Tomates cereja",
        "Pepino em fatias",
        "Azeite extra virgem",
        "Vinagre balsâmico",
        "Sal grosso para carne"
      ],
      preparation: [
        "Tempere a picanha apenas com sal grosso",
        "Deixe em temperatura ambiente",
        "Grelhe por 2-3 minutos cada lado",
        "Deixe descansar por 5 minutos",
        "Prepare a salada com vegetais frescos",
        "Tempere com azeite e vinagre",
        "Sirva a carne em fatias sobre a salada"
      ]
    },
    snack: {
      name: "Coco Fresco com Chocolate",
      calories: 190,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/e4b6e148-d111-410e-889f-956b0f15fd16.png",
      ingredients: [
        "100g de coco fresco em pedaços",
        "30g de chocolate 70% cacau",
        "1 colher de chá de óleo de coco",
        "Pitada de sal marinho",
        "Essência de baunilha",
        "Castanha do pará picada"
      ],
      preparation: [
        "Corte o coco em pedaços médios",
        "Derreta o chocolate em banho-maria",
        "Adicione óleo de coco ao chocolate",
        "Tempere com sal e baunilha",
        "Mergulhe os pedaços de coco",
        "Polvilhe castanha picada",
        "Deixe endurecer na geladeira"
      ]
    },
    dinner: {
      name: "Bacalhau com Batata-doce Roxa",
      calories: 510,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/317e66fb-0f0f-410d-aa61-fcbe1c7ebd68.png",
      ingredients: [
        "300g de lombo de bacalhau",
        "200g de batata-doce roxa",
        "3 colheres de sopa de azeite",
        "2 dentes de alho",
        "Cebola roxa em fatias",
        "Azeitonas verdes",
        "Salsinha e coentro"
      ],
      preparation: [
        "Dessalgue o bacalhau por 24 horas",
        "Corte a batata-doce em cubos",
        "Asse a batata com azeite e alho",
        "Grelhe o bacalhau por lado",
        "Refogue a cebola até caramelizar",
        "Monte o prato com todos elementos",
        "Finalize com ervas e azeitonas"
      ]
    }
  }
];

export const getDayMeals = (dayNumber: number): DayMeals | undefined => {
  return mealsData.find(day => day.dayNumber === dayNumber);
};

export const getAllDays = (): DayMeals[] => {
  return mealsData;
};