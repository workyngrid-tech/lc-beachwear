/* Catálogo real LC BeachWear. Fotos locais na pasta assets. */
const PRODUCTS = [
  {
    "id": "estampado-novo",
    "name": "Biquíni Estampado",
    "price": 79.9,
    "category": "Biquínis",
    "sizes": [
      "Único"
    ],
    "colors": [
      "Azulejo azul",
      "Azul com limões",
      "Branco com cerejas",
      "Rosa estampado",
      "Tropical branco"
    ],
    "desc": "Modelo meia-taça estampado com aro e calcinha de laterais finas. Disponível em estampas cheias de personalidade.",
    "images": [
      "estampado-azulejo-azul.webp",
      "estampado-azul-limoes.webp",
      "estampado-cerejas.webp",
      "estampado-rosa-rio.webp",
      "estampado-tropical-branco.webp",
      "estampado-estampas-juntas.webp"
    ],
    "colorPhotoIndices": [
      0,
      1,
      2,
      3,
      4
    ]
  },
  {
    "id": "bicolor-fita",
    "name": "Biquíni Bicolor — Fita com Regulagem",
    "price": 39.9,
    "category": "Biquínis",
    "sizes": [
      "P",
      "M"
    ],
    "colors": [
      "Marrom com amarelo",
      "Verde-claro com rosa",
      "Vermelho com branco",
      "Turquesa com rosa",
      "Preto com caramelo"
    ],
    "desc": "Conjunto bicolor com top cortininha e calcinha fita com regulagem.",
    "images": [
      "IMG_1040.webp",
      "IMG_1042.webp",
      "IMG_1043.webp",
      "IMG_1044.webp",
      "IMG_1045.webp"
    ]
  },
  {
    "id": "hot-pant",
    "name": "Biquíni Hot Pant",
    "price": 39.9,
    "category": "Biquínis",
    "sizes": [
      "P",
      "M"
    ],
    "colors": [
      "Oncinha rosa",
      "Oncinha vinho",
      "Oncinha marrom",
      "Oncinha roxa e laranja",
      "Oncinha terracota"
    ],
    "desc": "Biquíni estampado com top cortininha e calcinha hot pant.",
    "images": [
      "IMG_1046.webp",
      "IMG_1047.webp",
      "IMG_1048.webp",
      "IMG_1049.webp",
      "IMG_1050.webp"
    ]
  },
  {
    "id": "fita-estampado",
    "name": "Biquíni Fita Estampado",
    "price": 39.9,
    "category": "Biquínis",
    "sizes": [
      "Único"
    ],
    "colors": [
      "Tropical colorido",
      "Animal print caramelo",
      "Animal print preto e branco",
      "Caju",
      "Animal print com borda vermelha",
      "Estampado multicolorido"
    ],
    "desc": "Top cortininha e calcinha fita em diferentes estampas.",
    "images": [
      "IMG_1051.webp",
      "IMG_1052.webp",
      "IMG_1053.webp",
      "IMG_1054.webp",
      "IMG_1055.webp",
      "IMG_1056.webp"
    ]
  },
  {
    "id": "canelado-fita",
    "name": "Biquíni Canelado — Fita com Regulagem",
    "price": 39.9,
    "category": "Biquínis",
    "sizes": [
      "P",
      "M"
    ],
    "colors": [
      "Rosa"
    ],
    "desc": "Modelo canelado com calcinha fita regulável.",
    "images": [
      "IMG_1057.webp",
      "IMG_1058.webp"
    ]
  },
  {
    "id": "oncinha-fita",
    "name": "Biquíni Oncinha — Fita com Regulagem",
    "price": 39.9,
    "category": "Biquínis",
    "sizes": [
      "Único"
    ],
    "colors": [
      "Oncinha rosa",
      "Oncinha vinho",
      "Oncinha roxa e laranja",
      "Oncinha marrom"
    ],
    "desc": "Conjunto animal print com calcinha fita e regulagem. A última imagem é uma referência de uso enviada com este produto.",
    "images": [
      "IMG_1059.webp",
      "IMG_1060.webp",
      "IMG_1061.webp",
      "IMG_1062.webp",
      "IMG_1063.webp"
    ]
  },
  {
    "id": "fita-sol",
    "name": "Biquíni Fita Sol",
    "price": 39.9,
    "category": "Biquínis",
    "sizes": [
      "Único"
    ],
    "colors": [
      "Preto",
      "Terracota",
      "Vermelho"
    ],
    "desc": "Biquíni em tecido texturizado com detalhe de sol dourado.",
    "images": [
      "IMG_1064.webp",
      "IMG_1065.webp",
      "IMG_1066.webp"
    ]
  },
  {
    "id": "bolota",
    "name": "Biquíni Bolota Detalhado",
    "price": 39.9,
    "category": "Biquínis",
    "sizes": [
      "P",
      "M"
    ],
    "colors": [
      "Preto",
      "Rosa",
      "Terracota",
      "Vinho",
      "Verde-claro"
    ],
    "desc": "Modelo texturizado com detalhe central; imagem de conjunto de cores.",
    "images": [
      "IMG_1067.webp"
    ]
  },
  {
    "id": "asa-delta",
    "name": "Biquíni Asa Delta Estampado",
    "price": 39.9,
    "category": "Biquínis",
    "sizes": [
      "Único"
    ],
    "colors": [
      "Zebra vinho",
      "Oncinha roxa e laranja",
      "Oncinha vinho",
      "Oncinha rosa"
    ],
    "desc": "Top cortininha e calcinha asa-delta estampados.",
    "images": [
      "IMG_1068-1.webp",
      "IMG_1069-1.webp",
      "IMG_1070.webp",
      "IMG_1071.webp"
    ]
  },
  {
    "id": "jade",
    "name": "Biquíni Jade",
    "price": 39.9,
    "category": "Biquínis",
    "sizes": [
      "P",
      "M",
      "G"
    ],
    "colors": [
      "Azul-claro",
      "Marrom",
      "Verde",
      "Azul royal",
      "Rosa-claro",
      "Preto"
    ],
    "desc": "Top com argola metálica central e calcinha de laterais finas.",
    "images": [
      "IMG_1072.webp",
      "IMG_1073.webp",
      "IMG_1074.webp",
      "IMG_1075.webp",
      "IMG_1076.webp",
      "IMG_1077.webp"
    ]
  },
  {
    "id": "lara",
    "name": "Biquíni Lara",
    "price": 39.9,
    "category": "Biquínis",
    "sizes": [
      "P",
      "M",
      "G"
    ],
    "colors": [
      "Azul",
      "Marrom",
      "Branco",
      "Preto",
      "Off-white"
    ],
    "desc": "Top com detalhe central e calcinha de amarração lateral.",
    "images": [
      "IMG_1078.webp",
      "IMG_1079.webp",
      "IMG_1080.webp",
      "IMG_1081.webp",
      "IMG_1082.webp"
    ]
  },
  {
    "id": "calca-lua",
    "name": "Calça Lua",
    "price": 54.9,
    "category": "Saídas de praia",
    "sizes": [
      "P",
      "M"
    ],
    "colors": [
      "Bege",
      "Branco",
      "Caramelo",
      "Azul-claro",
      "Preto"
    ],
    "desc": "Calça longa de saída de praia, com tecido vazado.",
    "images": [
      "IMG_1083.webp",
      "IMG_1084.webp"
    ]
  },
  {
    "id": "saida-atena",
    "name": "Saída Atena",
    "price": 54.9,
    "category": "Saídas de praia",
    "sizes": [],
    "colors": [
      "Rosa-pink",
      "Azul-claro",
      "Marrom",
      "Preto"
    ],
    "desc": "Saída de praia assimétrica com recortes e aplicações metálicas. Tamanhos sob consulta.",
    "images": [
      "IMG_1085.webp",
      "IMG_1086.webp",
      "IMG_1087.webp",
      "IMG_1088.webp"
    ]
  },
  {
    "id": "calca-renda",
    "name": "Saída Calça Renda",
    "price": 54.9,
    "category": "Saídas de praia",
    "sizes": [
      "P",
      "M",
      "G"
    ],
    "colors": [
      "Branco",
      "Amarelo",
      "Marrom",
      "Preto"
    ],
    "desc": "Calça longa de renda vazada; as fotos adicionais foram agrupadas no mesmo produto.",
    "images": [
      "IMG_1096-1.webp",
      "IMG_1097-1.webp",
      "IMG_1098.webp",
      "IMG_1089.webp"
    ]
  },
  {
    "id": "saia-babado",
    "name": "Saia Babado",
    "price": 54.9,
    "category": "Saídas de praia",
    "sizes": [
      "P",
      "M",
      "G"
    ],
    "colors": [
      "Floral hibisco",
      "Limões",
      "Listrada vermelha",
      "Floral laranja",
      "Poá marrom",
      "Estampa marítima"
    ],
    "desc": "Saia curta de saída de praia com babados e amarração lateral.",
    "images": [
      "IMG_1090.webp",
      "IMG_1091.webp",
      "IMG_1092.webp",
      "IMG_1093.webp",
      "IMG_1094.webp",
      "IMG_1095.webp"
    ]
  },
  {
    "id": "meia-taca",
    "name": "Biquíni Meia Taça",
    "price": 59.9,
    "category": "Biquínis",
    "sizes": [
      "P",
      "M"
    ],
    "colors": [
      "Azul-claro e amarelo",
      "Marrom e amarelo"
    ],
    "desc": "Top meia-taça com aro e calcinha de laterais finas; cores exibidas juntas na foto.",
    "images": [
      "IMG_1099.webp"
    ]
  },
  {
    "id": "meia-taca-hot-pant",
    "name": "Biquíni Meia Taça Hot Pant",
    "price": 59.9,
    "category": "Biquínis",
    "sizes": [
      "P",
      "M",
      "G"
    ],
    "colors": [
      "Marrom",
      "Amarelo",
      "Preto"
    ],
    "desc": "Top meia-taça com aro e calcinha hot pant.",
    "images": [
      "IMG_1102.webp",
      "IMG_1100.webp",
      "IMG_1103.webp"
    ]
  },
  {
    "id": "meia-taca-hot-pant-bicolor",
    "name": "Biquíni Meia Taça Hot Pant Bicolor",
    "price": 59.9,
    "category": "Biquínis",
    "sizes": [
      "M",
      "G",
      "GG"
    ],
    "colors": [
      "Branco e preto"
    ],
    "desc": "Modelo bicolor de top meia-taça e calcinha hot pant.",
    "images": [
      "IMG_1104.webp"
    ]
  },
  {
    "id": "plus-size",
    "name": "Biquíni Plus Size",
    "price": 59.9,
    "category": "Plus Size",
    "sizes": [],
    "colors": [
      "Preto"
    ],
    "desc": "Top com alças reguláveis e calcinha de cintura alta. Tamanhos somente pelo WhatsApp.",
    "images": [
      "IMG_1105.webp"
    ]
  },
  {
    "id": "trijunto-fita",
    "name": "Trijunto Calcinha Fita",
    "price": 74.9,
    "category": "Trijuntos",
    "sizes": [
      "P",
      "M"
    ],
    "colors": [
      "Rosa"
    ],
    "desc": "Conjunto de três peças: top, calcinha fita e saída de praia tipo saia.",
    "images": [
      "IMG_1107.webp",
      "IMG_1108.webp",
      "IMG_1109.webp",
      "IMG_1110.webp"
    ]
  },
  {
    "id": "trijunto-poa",
    "name": "Trijunto Poá",
    "price": 74.9,
    "category": "Trijuntos",
    "sizes": [
      "P",
      "M"
    ],
    "colors": [
      "Marrom com poás amarelos"
    ],
    "desc": "Conjunto de três peças: top cortininha, calcinha de amarração e short com cós elástico.",
    "images": [
      "IMG_1111.webp",
      "IMG_1112.webp",
      "IMG_1113.webp",
      "IMG_1114.webp",
      "IMG_1115.webp",
      "IMG_1116.webp"
    ]
  },
  {
    "id": "jamaica",
    "name": "Biquíni Jamaica",
    "price": 64.9,
    "category": "Biquínis",
    "sizes": [
      "P",
      "M",
      "G"
    ],
    "colors": [
      "Jamaica — verde, amarelo e vermelho"
    ],
    "desc": "Biquíni cortininha com calcinha fio dental de regulagem. Produto sob encomenda.",
    "order": true,
    "images": [
      "image.webp",
      "image-1.webp",
      "db7a65b0-2eba-48ee-9bfa-9d97011535d1.webp",
      "db6f04c3-cc21-4798-99bf-83f49fac90c1.webp"
    ]
  }
];
