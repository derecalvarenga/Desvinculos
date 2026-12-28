/* ==========================================================
   DESVÍNCULOS — o conteúdo vive aqui.
   Para acrescentar um lugar, uma entrada do diário ou um desvio,
   copie um bloco existente, cole logo abaixo e mude os textos.
   Não é preciso mexer em mais nenhum arquivo.

   Tudo o que tiver  exemplo: true  é só ilustração.
   Apague esses blocos quando começar a colocar o seu conteúdo real.
   ========================================================== */

window.DESVINCULOS = {

  /* ---------- Redes (deixe "" onde ainda não existir) ---------- */
  redes: {
    youtube: "https://www.youtube.com/@desvinculos",
    instagram: "https://www.instagram.com/desvinculos",
    tiktok: "https://www.tiktok.com/@desvinculos",
    facebook: "https://www.facebook.com/share/1J5zCRZhsS/",
    x: "https://x.com/DerecAlvarenga"
  },

  /* ---------- Contato (aparece no rodapé e na página dos documentos) ---------- */
  contato: "desvinculos@gmail.com",

  /* ---------- Newsletter ----------
     Cole aqui o endereço do formulário do serviço que escolher
     (Buttondown, MailerLite, Formspree...). Explicação no README. */
  newsletter: {
    action: "https://58106fad.sibforms.com/serve/MUIFALBKd4FaMqou9C4-7NA5ThFQYtzT7-lal6bPeZSePx_6LdkjY8LKeivrw2vuNoZiAJAnLWxhTUiAPFMvuJ3Dr94IPN0f-_Pw1vbqxSwxvABDMfXmGyW_QfalER0Sovmsf27ppX7nzbqTs5VTQj6QrkqQQf4Fmmh-9dTxFic3K0S5d14EU7fDry0Z8ByYSNH5wBLwyUAVUl-eZA=="
  },

  /* ---------- Serviços (servicos.html) ----------
     Um bloco por serviço. O menu "Serviços" aparece quando houver pelo menos um.
     grupo: o título da seção. Serviços do mesmo grupo ficam juntos; outro país de
     documentos (português, irlandês, suíço) é só mais um bloco com grupo "Documentos".
     preco: lista, uma linha por preço. nota: o aviso que vem logo abaixo.
     parceiro: nome da empresa, quando o serviço não for seu (aparece na lista).
     Produto físico não entra aqui: fica guardado para a loja (desvinculos.com/loja). */
  servicos: [
    {
      grupo: "Documentos",
      nome: "Documentos italianos",
      frase: "Certidão de nascimento, casamento ou óbito e antecedentes criminais. Eu solicito na Itália, providencio a apostila e envio para o Brasil.",
      preco: ["Certidão civil: 300 €", "Certidão religiosa: 400 €", "Antecedentes criminais: 300 €"],
      nota: "Esse é o meu preço por documento. Taxas cobradas pelo comune, pela paróquia ou pela cúria são à parte.",
      parceiro: "",
      link: "documentos-italianos"
    }
  ],

  /* ---------- Página dos documentos: desvinculos.com/documentos-italianos ----------
     Página de serviço isolada, sem menu. O botão abre um e-mail já preenchido.
     precos: pares ["documento", "valor"]. */
  produto: {
    nome: "Documentos italianos",
    frase: "Certidão de nascimento, casamento ou óbito e antecedentes criminais. Eu solicito na Itália, providencio a apostila e envio para o Brasil.",
    precos: [["Certidão civil", "300 €"], ["Certidão religiosa", "400 €"], ["Antecedentes criminais", "300 €"]],
    notaPreco: "Esse é o meu preço por documento, já com a apostila e o envio para o Brasil. As taxas adicionais ficam à parte: cada comune decide se cobra e quanto cobra, e a paróquia ou a cúria também podem cobrar. Eu confirmo o valor antes de a gente fechar.",
    texto: ["Quem cuida do seu pedido sou eu, Derec Alvarenga. Atendo todos os comuni da Itália.", "Importante: eu não faço pesquisa. Para as certidões, você precisa saber em qual comune ou paróquia o registro está. Se ainda não sabe, o primeiro passo é uma pesquisa genealógica, com outro profissional."],
    incluiTitulo: "O que eu solicito",
    inclui: ["Certidão civil, feita pelo comune: nascimento, casamento ou óbito", "Certidão religiosa, feita pela paróquia: batismo, por exemplo", "Certificado de antecedentes criminais da Itália (casellario giudiziale)"],
    passos: ["Você me diz por e-mail qual documento precisa.", "Eu consulto o órgão responsável para confirmar valores e taxas adicionais.", "Eu te passo o total e o prazo estimado.", "Só depois disso a gente fecha o contrato e eu começo."],
    precisa: ["Qual documento você quer", "Para certidão: o comune ou a paróquia, o nome completo no registro, a data ou o ano e, se souber, o nome dos pais", "Para antecedentes criminais: o seu nome completo e a data e o lugar em que você nasceu"],
    perguntasTitulo: "Antes de pedir",
    perguntas: [
      ["Posso pedir os antecedentes criminais de outra pessoa?", "Não. Quem pede é a própria pessoa. Para eu solicitar em seu nome, você assina uma autorização e manda cópia de um documento de identidade. Eu explico como, depois que a gente fechar."],
      ["Por que pode ter taxa a mais?", "Os 300 € e os 400 € são o meu preço. A taxa é do comune, e cada um decide a sua: alguns cobram pela certidão, outros não. Desde 2025, a lei italiana permite cobrar até 300 € por certidão com mais de cem anos de outra pessoa. Documentos de paróquia costumam precisar do reconhecimento da cúria, que também pode ter taxa."],
      ["Quanto tempo demora?", "Depende do órgão, da apostila e do correio. Eu passo uma estimativa antes de fechar."],
      ["Você diz se eu tenho direito à cidadania?", "Não. Isso é com um advogado. Eu cuido só do documento."]
    ],
    botao: "Pedir uma consulta",
    pedido: {
      assunto: "Documento italiano",
      mensagem: ["Oi, Derec. Quero solicitar um documento italiano.", "", "Qual documento (nascimento, casamento, óbito, batismo ou antecedentes criminais):", "", "Se for certidão:", "Comune ou paróquia:", "Nome completo no registro:", "Data ou ano:", "Nomes dos pais (se souber):", "", "Se for antecedentes criminais:", "Seu nome completo:", "Data e lugar de nascimento:", ""]
    },
    notaFinal: "Uso os seus dados só para fazer o pedido. Não mande cópia de documento pessoal nem dados de cartão no primeiro e-mail."
  },

  /* ---------- Camisetas por país (camisetas.html) ----------
     Uma estampa fixa por país, com a coordenada do lugar (maravilhas.js).
     desvinculos.com/camisetas mostra todos; camisetas#italia abre direto na da Itália.
     aberta: com true, o convite aparece sozinho nas páginas e guias de cada país.
     Cores, modelos e tamanhos: só o que a fábrica tiver. claro: tecido claro. */
  camisetas: {
    aberta: false,
    preco: "",
    paises: { brasil: "do Brasil", portugal: "de Portugal", italia: "da Itália", franca: "da França", grecia: "da Grécia", egito: "do Egito" },
    modelos: ["Masculina", "Feminina"],
    tamanhos: ["P", "M", "G", "GG", "XGG"],
    cores: [
      { nome: "verde", pano: "#333A2B", gola: "#292F22", tinta: "#DCC9AC" },
      { nome: "preta", pano: "#1B1B1C", gola: "#131314", tinta: "#DCC9AC" },
      { nome: "bege", pano: "#D5BFA0", gola: "#C6AF8F", tinta: "#26261F", claro: true },
      { nome: "terracota", pano: "#8A4630", gola: "#763A27", tinta: "#F0DFC8" }
    ]
  },

  /* ---------- A jornada: lugares no mapa ----------
     data: "AAAA-MM-DD" ou "AAAA-MM". A rota e os quilômetros seguem
     esta ordem cronológica. lat/lng: clique com o botão direito num
     ponto do Google Maps e copie os dois números.
     foto: caminho de uma imagem enviada para o GitHub junto dos outros arquivos (ex.: "porto.jpg")
     video: link do vídeo no YouTube (opcional) */
  lugares: [
    {
      nome: "Porto",
      pais: "Portugal",
      lat: 41.1579,
      lng: -8.6291,
      data: "2026-12",
      titulo: "Ponto de partida",
      historia: "Moro aqui desde fevereiro de 2022. É daqui que o Desvínculos começa.",
      foto: "",
      video: ""
    }
  ],

  /* ---------- Diário e relatos ----------
     texto: lista de parágrafos. tags: use as que quiser (viram filtros). */
  diario: [
    {
      data: "2026-12-13",
      titulo: "A partir de agora, anoto",
      resumo: "Já passei por lugares e quase não anotei nada.",
      texto: [
        "Já passei por alguns lugares e não anotei quase nada. Não vou inventar o que não lembro nem colocar em ordem o que ficou bagunçado.",
        "Começo de onde estou: no Porto. Ainda quero descobrir se dá pra ganhar a vida de qualquer lugar."
      ],
      tags: ["começo"]
    }
  ],

  /* ---------- Morar em...: guias por país ----------
     Cada país tem a sua página. Dentro dela, os guias se separam sozinhos
     por tema; tema sem guia não aparece.
     País novo: copie portugal.html, mude os textos e acrescente uma linha aqui. */
  paises: [
    { id: "portugal", nome: "Portugal", arquivo: "portugal.html" },
    { id: "italia", nome: "Itália", arquivo: "italia.html" }
  ],
  temas: [
    { id: "documentos", nome: "Documentos e legalização" },
    { id: "trabalhar", nome: "Trabalhar" },
    { id: "estudar", nome: "Estudar" },
    { id: "custo", nome: "Custo de vida" },
    { id: "dia-a-dia", nome: "Dia a dia" }
  ],

  /* Aviso que aparece sozinho em tudo o que for do país: na página dele, no fim
     de cada guia e nas entradas do diário com a tag indicada.
     Para tirar, apague o bloco do país. */
  avisos: {
    italia: {
      tag: "itália",
      titulo: "Precisa de um documento italiano?",
      texto: "Certidão de nascimento, casamento ou óbito e antecedentes criminais: eu solicito na Itália, providencio a apostila e envio para o Brasil.",
      botao: "Ver como funciona",
      link: "documentos-italianos"
    }
  },

  /* Cada guia é um arquivo próprio (copie _modelo-guia.html). Depois acrescente
     um bloco aqui. "Morar em" só aparece no menu quando houver o primeiro guia.
     {
       pais: "portugal",            um id da lista de países
       tema: "documentos",          um id da lista de temas
       data: "2026-12-28",          dia da publicação
       titulo: "Título do guia",
       resumo: "Uma frase dizendo o que a pessoa encontra.",
       arquivo: "portugal-nome-do-guia.html"
     } */
  guias: [
    {
      pais: "portugal",
      tema: "documentos",
      data: "2026-12-28",
      titulo: "Morar em Portugal: o que mudou desde que eu cheguei",
      resumo: "O visto agora vem antes da viagem. O que eu vivi, como está a regra e por onde começar.",
      arquivo: "portugal-o-que-mudou.html"
    }
  ],

  /* ---------- Desvios ----------
     tipo: "frase" | "nota" | "foto" | "audio"
     foto  -> src: "arquivo.jpg", legenda
     audio -> src: "arquivo.mp3", legenda
     frase e nota -> texto */
  desvios: [
    { tipo: "foto", src: "roma-eu.jpg", legenda: "Eu em Roma, de mochila.", data: "2024-05" },
    { tipo: "frase", texto: "Tô mais pra maluco do que pra corajoso." },
    { tipo: "nota", texto: "Essa semana começo aula particular de inglês. Italiano eu já estudo faz um tempo, por paixão.", data: "2026-12" },
    { tipo: "foto", src: "roma.jpg", legenda: "O Coliseu.", data: "2024-05" },
    { tipo: "frase", texto: "Se eu penso demais, desisto. Então só vou." }
  ]
};
