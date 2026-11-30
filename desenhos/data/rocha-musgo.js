registerPattern({
  id: "rocha-musgo",
  title: "Rocha com musgo",
  blurb: "Rocha cinzenta em pixel art, com relva verde-viva à esquerda.",
  storageKey: "rocha-done-musgo",
  // Uma string por linha (de cima para baixo). "." = sem ponto (tecido livre).
  grid: [
    "...................KKKKKGKKKKK................",
    ".................KKHHHgHLHLgLLKK..............",
    "................KHHMLgLLLHLLLgLgK.............",
    "...............KgLMMLLLLLHHLLLLLLK............",
    "..............KHLLLGLLgHHLHHHMLLgDK...........",
    ".............KHHHLgLgLgLLLLLHHGgDDDK..........",
    ".............KHLHHHLHHLLLLLLLLHDKKDK..........",
    "............KHLLMLHHLLLLLLLLLLLMDMDMK.........",
    "............KHLLLLMMMMMMMMMDHLDDDDDDDKKK......",
    "...........KHLLLLLMLMMMMMMMMMDDDDDDDDDDDK.....",
    "...........KHHHHHHDMMMMMMMMMMMDDMDDDMDKDKK....",
    "..........KHLLLLLLHDMMMMMMLMLDDDKDDDKKDDDMK...",
    "........KKHLLLMLLMMMDDMMDDDDDDDMMMMMDDDDDDDK..",
    "......KKHHHLLLMMMMMMMMDDDDDMDDDMMMMMMDDDDDDK..",
    "......KHLLHHLMMMMMMMDMMDDDDDDDDDMMMMMMDDDDDDK.",
    ".....KHLLMLLMMMMMMDDMLMMDDDDDDDKDMMMDDDKDDDDK.",
    "....KHLLLLLLDDDDMDMDMMMMMDDDDDDDDDDDMMMMDKDDK.",
    "....KHHHHHHHHDMMMMMDDMMMMDKDDDMKLMMMMMMDDDDDDK",
    "...gHHLLLLLLLHMMMMMMDMMMMMDDDMDDDDDMMMMDgDDDgK",
    "..gGHgLLLLLLLLDMMMMMMDDDDDDDMMMLMMDDDDgDgGDgGK",
    ".gGgGgLLLLLLLMDDDDDDHHDDDDDDDDLMMMMMLDgGgGgGgK",
    ".GgGgGDgMMMMMKMDHHHHLLDDDDDDDKMMMMMMLDGgGgGgGg",
    "gGgGgGgGDKKKKLKKKKLLLLHDDDDMDDDMMMMMDDGgGGgGgG",
    "GgGGgGGgKHHHHLLLDDKLLLLDDDDDDDKMMMMDDDgGgGGgGg",
    "..KKKKKKHLLLLLMDDDDKKKKKKKKKKKKKKKKKKKKKKKKKKK",
    "......KHLLLLLLDDDDDDK.........................",
    "......KHLLLLMDDDDDDDK.........................",
    ".....KKKKKKKKKKKKKKKKK........................"
  ],
  floss: {
    "K": { dmc: "3799", name: "Cinzento-pewter muito escuro (contorno)", hex: "#424242", sym: "■" },
    "D": { dmc: "413", name: "Cinzento-pewter escuro (sombra)", hex: "#565656", sym: "▲" },
    "M": { dmc: "414", name: "Cinzento-aço escuro (pedra)", hex: "#8C8C8C", sym: "○" },
    "L": { dmc: "318", name: "Cinzento-aço claro (luz)", hex: "#ABABAB", sym: "◇" },
    "H": { dmc: "415", name: "Cinzento pérola (brilho)", hex: "#D3D3D6", sym: "+" },
    "G": { dmc: "3346", name: "Verde-caçador (relva escura)", hex: "#406A3A", sym: "●" },
    "g": { dmc: "704", name: "Chartreuse vivo (relva clara)", hex: "#9ECF34", sym: "V" }
  },
  howto: [
    "Aida 14 ct, com margem de uns 8 pontos à volta; 2 fios de mouliné.",
    "Começa pelo contorno 3799, depois preenche os blocos de cima para baixo e acaba com a relva.",
    "Tamanho médio (cerca de 870 pontos): bom para ímanes, quadros pequenos ou enfeites.",
    "Cabe numa única folha A4 impressa, com símbolos e coordenadas a cada 10 pontos."
  ],
  notes: [
    [
      "Fonte",
      "Pedra desenhada no estilo das imagens de referência (pixel art de rochas): uma rocha com faces planas, contorno escuro e uma única fonte de luz em cima à esquerda. As faces viradas para a luz (esquerda e topo) são claras e as viradas para o lado oposto (direita e base) são escuras, com um brilho claro nas arestas voltadas para a luz. Não é uma conversão de uma imagem concreta, por isso podes mudar à vontade a forma ou a cor."
    ],
    [
      "Relva 3346 / 704",
      "As duas tufas de relva nas laterais, o musgo no topo e a pedrinha na frente servem para que se perceba logo que é uma pedra. 704 (chartreuse vivo) para as lâminas claras e 3346 para as sombras. Se preferires musgo mais suave, troca o 704 por 703 e o 3346 por 3347."
    ],
    [
      "Cinzentos 413 / 414 / 318 / 415",
      "Escada de quatro cinzentos, da luz à sombra: 415 só nos brilhos das arestas, 318 faces viradas para a luz, 414 faces intermédias e 413 faces na sombra (lado direito e base)."
    ],
    [
      "Contorno 3799",
      "Cinzento quase preto em vez de 310: fica mais suave junto à pedra e não 'corta' tanto o desenho. Usa 310 se quiseres mais contraste."
    ],
    [
      "Variante castanha",
      "Para uma pedra castanha como na terceira referência, troca 3799→3021, 413→3787, 414→3790, 318→3782 e 415→ 3033 (e dispensa a relva, ou mantém-na)."
    ],
    [
      "Cores aproximadas",
      "Os tons hex da DMC são aproximações de ecrã: confirma nos novelos."
    ]
  ]
});
