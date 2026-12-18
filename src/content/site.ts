/**
 * ─────────────────────────────────────────────────────────────
 *  TUDO o que a Luana lê e vê no site mora neste arquivo.
 *  Para trocar um texto, uma foto ou a música, edite só aqui.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  nome: " Querida Luana",
  destinataria: "Luana",
  fraseInicial:
    "Espero que, sempre que entrar aqui, consiga sentir um pouquinho de mim em cada detalhe.",
  botaoEntrar: "Vem ca, entra aqui",
  rodape: "Feito com carinho, para você.",
} as const;

/* ───────── Música ─────────
 * Para usar outro áudio: coloque o arquivo em public/music/
 * com o nome musica.mp3 (ou mude o caminho abaixo). */
export const musica = {
  arquivo: "/music/musica.mp3",
  titulo: "querida ..",
  descricao: "escute enquanto você passeia por aqui.",
  volumeInicial: 0.35, // de 0 a 1
} as const;

/* ───────── Carta ─────────
 * Cada item da lista é um parágrafo. */
export const carta = {
  saudacao: "Minha querida Luana,",
  paragrafos: [
     "Você falou para eu escrever uma coisa memorável, então, aqui está.",

    "Minha memória da primeira vez que te conheci, ou como você gosta de chamar, aquele aplicativo estranho.",

    "Foi em um dia qualquer. Você apareceu... Na verdade, fui eu quem mandou mensagem primeiro, mas você entendeu. E lá estava seu nome, escrito na tela em letras brilhantes.",

    "Foi quando perguntei: 'Oi, td bemm?' E você sorriu pra mim. Meu coração deu um mortal duplo no meu peito. Eu não sabia que corações faziam isso.",

    "Eu não fazia ideia, naquela época, de que você se tornaria quem é hoje: a pessoa mais importante da minha vida!",

    "Às vezes, eu não acredito na sorte que tenho por você ter me escolhido. A gente já passou por tanta coisa juntos, Luana, e eu jamais deveria ter duvidado de que conseguiríamos superar tudo isso.",

    "Mas eu fiquei com medo... E te magoei. Eu sinto muito, de verdade!",

    "Quero que você vá atrás de tudo o que deseja e realize todos os seus sonhos. Eu não quero ser a pessoa que atrapalha você, quero ser aquela que estará ao seu lado!",

    "Nem sempre vai ser fácil, mas eu quero fazer o que for preciso para dar certo, porque é isso que você faz quando ama alguém.",

    "E outra, se vamos ficar juntos para sempre, quatro anos de faculdade não são grande coisa. Se concordar, considere este o nosso novo contrato.",

    "Eu vou te amar, Luana Paula... Agora e para sempre. ❤️",
  ],
  /** Deixe vazio ("") para não mostrar assinatura. */
  assinatura: "admirador não tão secreto",
  /** Velocidade da escrita, em milissegundos por letra. */
  velocidade: 34,
} as const;

/* ───────── Fotografias ─────────
 * Para usar as fotos de vocês: salve em public/fotos/ com os mesmos
 * nomes (foto-1.jpg, foto-2.jpg...) ou mude os caminhos abaixo. */
export const fotos = [
  { src: "/fotos/foto-1.jpg", alt: "Casal olhando as estrelas", legenda: "lembra dessa kkkkk" },
  { src: "/fotos/foto-2.jpg", alt: "Casal caminhando de mãos dadas", legenda: "e essa aquiiiii" },
  { src: "/fotos/foto-3.jpg", alt: "Mãos entrelaçadas sobre a mesa", legenda: "essaaaa tbmmm" },
  { src: "/fotos/foto-4.jpg", alt: "Casal abraçado na praia ao entardecer", legenda: "querida larah jean" },
  { src: "/fotos/foto-5.jpg", alt: "Casal dividindo o fone de ouvido", legenda: "querida anne" },
  { src: "/fotos/foto-6.jpg", alt: "Casal dançando na sala", legenda: "querida ellie" },
] as const;

/* ───────── Cartões do cantinho ───────── */
export const cartoes = [
  { emoji: "", titulo: "Nossos Momentos", texto: "Os pedacinhos de tempo que eu guardo com mais cuidado.", para: "/momentos" },
  { emoji: "", titulo: "Quando a Saudade Bater", texto: "Recadinhos para te abraçar quando eu estiver longe.", para: "/saudade" },
  { emoji: "", titulo: "Uma Cartinha Para Você", texto: "Um envelope fechado, esperando só o seu toque.", para: "/carta" },
  { emoji: "", titulo: "Nossas Fotografias", texto: "Retratos de carinho para olhar bem devagar.", para: "/fotografias" },
  { emoji: "", titulo: "Pequenos Motivos Para Te Amar", texto: "Pequenos só no nome. A lista não acaba nunca.", para: "/motivos" },
  { emoji: "", titulo: "Não deixe de tocar isso", texto: "A trilha sonora deste nosso pedacinho de céu.", para: "/musica" },
] as const;

/* ───────── Nossos Momentos ─────────
 * Exemplos — troque pelos momentos de verdade de vocês. */
export const momentos = [
  { titulo: "O primeiro oi", quando: "Onde tudo começou", texto: "Parecia um dia qualquer. Mal sabia eu que, a partir dali, nada mais ia ser igual." },
  { titulo: "A primeira risada juntos", quando: "Logo depois", texto: "Foi quando percebi que o seu riso tinha virado o meu som favorito no mundo, ate os barulho de porquinhu." },
  { titulo: "As conversas até tarde", quando: "Noite após noite", texto: "A gente sempre dizia “agr e serio vamo dormi kkk” — e o sono nunca ganhava." },
  { titulo: "o primeiro surto", quando: "Um dia que eu não esqueço", texto: "foi o dia todinho te convencendo que valia a pena viver o momento." },
  { titulo: "Quando virou “eu e vc a loka bipolar”", quando: "O meu dia preferido", texto: "Deixou de ser eu e você. Passou a ser a eu e a doida maiii ninda do mundo — e ficou muito mais bonito assim." },
  { titulo: "e claro o primeiro video", quando: "E todos os dias que vêm", texto: "eu não podia deixar de falar disso mas melhor me calar mas saiba que, O melhor capítulo é sempre o próximo." },
] as const;

/* ───────── Quando a Saudade Bater ───────── */
export const saudade = {
  intro: "Escolha uma estrelinha. Cada uma guarda um recado meu para você.",
  recados: [
    "Fecha os olhos e respira fundo. Eu estou pensando em você.",
    "Olha para a lua hoje. ela esta linda ne, esta roubando seu brilho essa safada.",
    "A saudade é só o carinho ou o odio teu dizendo que não cabe mais dentro do peito.",
    "Coloca a música e flutua pow, viaja nos pensamentos.",
    "Falta menos do que ontem para a gente se ver de novo figurativamente claro kkkkk.",
    "Se eu pudesse, mandava um beijão bem molhado junto com este recado mas pobre não tem sorte msm.",
    "Você é o meu pensamento mais bonito do dia isso quando não quer me esganar ou seja, De todos os dias.",
    "Longe é só um lugar. Você mora aqui dentro, pertinho.",
  ],
} as const;

/* ───────── Pequenos Motivos Para Te Amar ───────── */
export const motivos = [
  "O jeitinho como você sorri com os olhos antes de sorrir com a boca.",
  "A sua risada, que consegue consertar qualquer dia ruim.",
  "O cuidado que você tem com as pessoas que te importa, mesmo quando ninguém está vendo.",
  "Como o seu nome fica bonito em qualquer frase .",
  "A alegria que eu sinto só de ouvir a sua voz principalmente cantando no chuveiro.",
  "As suas manias — até aquelas que você jura que não tem.",
  "A sua coragem de ser exatamente quem você é.",
  "O jeito como você transforma coisas simples em lembranças, como os motivos para vc me bater.",
  "Porque com você até o silêncio é gostoso e oia q é raro em.",
  "Porque você me faz querer ser alguém melhor.",
  "Porque pensar em você é o meu descanso preferido.",
  "E porque é você. Só isso já bastava.",
] as const;
