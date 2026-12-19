export const config = {
  start: "2025-11-20T00:00",
  zone: "America/Sao_Paulo",
  meetingCountdownEnabled: false,
  meetingDate: null as string | null,
  music: "./audio/nossa-musica.mp3",
  places: [
    { name: "Curitiba", lat: -25.43, lon: -49.27 },
    { name: "Lisboa", lat: 38.72, lon: -9.14 },
  ],
};
export const titles = [
  "Nosso Infinito",
  "Entre dois países",
  "O tempo da nossa história",
  "Tudo aquilo que quero te dizer",
  "Nossa constelação de memórias",
  "Abra quando precisar de mim",
  "Nossa música",
  "Hoje eu quero te lembrar...",
  "Nosso primeiro encontro",
  "Nosso Infinito",
];
export const quotes = [
  "Apesar da distância, dificuldades e correrias, sempre nos encontramos no nosso universo, nossa 5ª dimensão.",
  "Podem existir muitos quilômetros entre nós, mas meu coração bate por você a cada segundo, preenchendo cada centímetro de distância entre nós.",
  "Não importa quanto tempo esse relógio rode, você sempre será meu único amor e minha melhor escolha.",
  "",
  "Apesar de estarmos longe, temos muitas memórias, e vamos registrar todas elas. Em breve, teremos fotos também.",
  "",
  "Uma canção para celebrar nossos sete meses.",
  "",
  "Um dia, a distância deixará de ser parte da nossa história, e finalmente poderei te abraçar.",
  "Esse é um pedaço do nosso universo e do nosso amor.\n\nTentei registrar o que você significa para mim e toda a sua importância. Lembro que você disse que às vezes sente minha falta devido à correria.\n\nEntão, quando você tiver aqueles seus dias ruins, sentir saudades, eu estiver ocupado ou só quiser lembrar de nós, entre aqui e venha relembrar comigo tudo que passamos juntos.\n\nEu te amo muitão, daqui até a Lua, 20 milhões de vezes. <3",
];
export const signature = "Com todo o meu amor, Juan.";
export type Note = {
  title: string;
  text: string;
  date?: string;
  image?: string;
  audio?: string;
};
export const letters: Note[] = [
  [
    "Por que eu amo você",
    "Além de toda beleza exuberante que você tem, me pegou em uma época onde eu nem me reconhecia e não desistiu de mim, esteve comigo nos piores momentos e me ajudou a erguer e enxergar o futuro, sou muito grato por tudo que tem feito por mim!",
  ],
  [
    "O que você representa pra mim",
    "Você é a essência do meu dia, a minha calmaria em meio a tempestade, o poder da sua voz em me deixar calmo e pronto para qualquer dificuldade, com você eu sinto que sou invencível, o seu poder de encher as coisas com calma e me conhecer melhor que eu mesmo, define o seu lugar na minha vida",
  ],
  [
    "Saudades",
    "Meu dia sem você, é um dia sem sol, onde algumas coisas podem funcionar mas não faz sentido existir 🤷🏻‍♂️",
  ],
  [
    "Nosso futuro",
    "Para o nosso futuro eu imagino, nos juntos com 1 casa e 2 filhos e 1 casa na praia, você com seu negócio e eu com meu de programação, a gente aproveitando final de ano em família!",
  ],
  [
    "O grande dia",
    "No nosso grande dia, eu quero te dar um abraço tão longo e um beijo tão goxtoso que nem vamos sentir o tempo passar, quero ficar uns 10 minutos abraçados com você e depois vamos aproveitar nosso momentinhos a sos.",
  ],
].map(([title, text]) => ({ title, text }));
export const memories: Note[] = [
  {
    title: "20 de novembro",
    text: "Início de um sonho, nossa primeira conversa e sua primeira foto da raba pra mim. <3",
  },
  {
    title: "22 de novembro",
    text: "Nosso primeiro momentinho.",
  },
  {
    title: "9 de dezembro — 07h30",
    text: "O horário que você me mandou mensagem enquanto estava na viagem e eu sabia que era você.",
  },
  {
    title: "Quinta-feira, dia 19 — 19h20",
    text: "Quando você disse que queria focar em nós.",
  },
  {
    title: "20 de março — 15h40",
    text: "Você brigou comigo por boatos alheios e ali foi o universo nos juntando novamente.",
  },
  {
    title: "24 de março",
    text: "Quando eu comecei com as rosas de uma semana para te pedir em namoro.",
  },
  {
    title: "31 de março",
    text: "No meu aniversário, você apareceu com uma surpresa de bolo, mas eu te surpreendi com um pedido de namoro oficial. Ali você começou a ser minha.",
  },
  {
    title: "4 de maio",
    text: "Eu decidi sair do serviço por livre e espontânea pressão sua. Tô brincando! E, a partir dali, passei a te dar total atenção.",
  },
  {
    title: "20 de junho",
    text: "Nossa primeira música.",
  },
  {
    title: "15 de dezembro",
    text: "Tivemos nossa primeira conversa sobre você falar com sua família.",
  },
];
export const emotions: {
  title: string;
  messages: { text: string; audio?: string }[];
}[] = [
  [
    "Sentir saudades",
    "Lembre-se de que sempre estarei aqui para você. A saudade é temporária, mas meu amor é pra sempre.",
  ],
  [
    "Tiver um dia difícil",
    "Apesar do seu tamanho, você é uma grande mulher e sempre estará no meu coração. Não deixe nada te abalar.",
  ],
  [
    "Sentir amada",
    "Exclua os envelopes “Dia triste”, “Não conseguir dormir”, “Precisar de abraço” e “Minha presença”, incluindo seus respectivos conteúdos da interface. Reorganize os três restantes de maneira centralizada e simétrica, sem espaços vazios. Preserve as animações de abertura e interações.",
  ],
].map(([title, ...texts]) => ({
  title,
  messages: texts.map((text) => ({ text })),
}));
export const daily = [
  "Você é minha escolha de hoje.",
  "Amo dividir este tempo com você.",
  "Você é meu lugar favorito.",
  "Tenho orgulho de você.",
  "Meu coração atravessa o Atlântico por você.",
  "Que sorte a minha poder te amar.",
  "O seu jeito de ser me encanta.",
  "Guardo um abraço só para você.",
  "Você faz parte dos meus planos mais bonitos.",
  "Eu te amo até nos dias mais comuns.",
];
export const secret = {
  title: "Uma carta secreta",
  text: "Se você encontrou esta estrela, ganhou um beijo. Pode voltar quantas vezes quiser.",
};
