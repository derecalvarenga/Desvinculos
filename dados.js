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

  /* ---------- Contato (aparece no rodapé e na loja) ---------- */
  contato: "desvinculos@gmail.com",

  /* ---------- Newsletter ----------
     Cole aqui o endereço do formulário do serviço que escolher
     (Buttondown, MailerLite, Formspree...). Explicação no README. */
  newsletter: {
    action: "https://58106fad.sibforms.com/serve/MUIFALBKd4FaMqou9C4-7NA5ThFQYtzT7-lal6bPeZSePx_6LdkjY8LKeivrw2vuNoZiAJAnLWxhTUiAPFMvuJ3Dr94IPN0f-_Pw1vbqxSwxvABDMfXmGyW_QfalER0Sovmsf27ppX7nzbqTs5VTQj6QrkqQQf4Fmmh-9dTxFic3K0S5d14EU7fDry0Z8ByYSNH5wBLwyUAVUl-eZA=="
  },

  /* ---------- Loja: desvinculos.com/loja ----------
     Página separada: não tem menu nem link para o resto do site.
     Enquanto for null, ela avisa que ainda não há nada à venda.
     Quando houver produto, troque null por um bloco assim:
     {
       nome: "Nome do produto",
       frase: "Uma frase dizendo para quem é e o que resolve.",
       foto: "produto.jpg",
       preco: "19 €",
       texto: ["Um parágrafo.", "Outro parágrafo."],
       inclui: ["Primeira coisa", "Segunda coisa"],
       perguntas: [["Como eu recebo?", "Por e-mail, logo depois de pagar."]],
       botao: "Comprar",
       link: "https://endereco-da-plataforma-de-pagamento"
     } */
  produto: {
    nome: "Certidão italiana apostilada",
    frase: "Você já sabe onde está o registro da sua família. Eu solicito a certidão, providencio a apostila e envio para o Brasil.",
    precos: [["Certidão de comune", "300 €"], ["Certidão de paróquia", "400 €"]],
    notaPreco: "Valor por documento, já com a apostila e o envio para o Brasil. Só fica à parte a taxa que alguns comuni, paróquias ou cúrias cobram pela certidão.",
    texto: ["Quem cuida do seu pedido sou eu, Derec Alvarenga. Atendo todos os comuni da Itália.", "Importante: eu não faço pesquisa. Você precisa saber em qual comune ou paróquia o documento está. Se ainda não sabe, o primeiro passo é uma pesquisa genealógica, com outro profissional."],
    incluiTitulo: "O que eu faço",
    inclui: ["Solicito a certidão no comune ou na paróquia", "Providencio a apostila, já incluída no valor", "Envio para o seu endereço no Brasil, também incluído"],
    passos: ["Você me manda os dados do registro por e-mail.", "Eu consulto o comune ou a paróquia para confirmar valores e taxas adicionais.", "Eu te passo o total e o prazo estimado.", "Só depois disso a gente fecha o contrato e eu começo."],
    precisa: ["Comune ou paróquia onde está o registro", "Tipo de documento: nascimento, batismo, casamento ou óbito", "Nome completo da pessoa, como está no registro", "Data ou ano do registro", "Nomes dos pais, se você souber"],
    perguntasTitulo: "Antes de pedir",
    perguntas: [
      ["Por que pode ter taxa a mais?", "Alguns comuni cobram pela certidão, outros não. Desde 2025, a lei italiana permite cobrar até 300 € por certidão com mais de cem anos de outra pessoa. Documentos de paróquia costumam precisar do reconhecimento da cúria, que também pode ter taxa."],
      ["Quanto tempo demora?", "Depende do comune ou da paróquia, da apostila e do correio. Eu passo uma estimativa antes de fechar."],
      ["Você diz se eu tenho direito à cidadania?", "Não. Isso é com um advogado. Eu cuido só do documento."]
    ],
    botao: "Pedir uma consulta",
    pedido: {
      assunto: "Certidão italiana",
      mensagem: ["Oi, Derec. Quero solicitar uma certidão italiana.", "", "Comune ou paróquia:", "Tipo de documento:", "Nome completo no registro:", "Data ou ano:", "Nomes dos pais (se souber):", ""]
    },
    notaFinal: "Uso os seus dados só para fazer o pedido. Não mande cópia de documento pessoal nem dados de cartão no primeiro e-mail."
  },

  /* ---------- Camiseta das coordenadas (camisetas.html) ----------
     Página pronta, mas ainda sem link no site e fora do Google.
     Para abrir: preencha os preços e confira cores e tamanhos com a fábrica.
     claro: true quando o tecido é claro. tinta: cor da estampa. */
  camisetas: {
    precoUm: "",
    precoDois: "",
    exemplo: [["São Paulo", "SP"], ["Porto", "Portugal"]],
    tamanhos: ["P", "M", "G", "GG", "XGG"],
    cores: [
      { nome: "verde", pano: "#333A2B", gola: "#292F22", tinta: "#DCC9AC" },
      { nome: "preta", pano: "#1B1B1C", gola: "#131314", tinta: "#DCC9AC" },
      { nome: "bege", pano: "#D5BFA0", gola: "#C6AF8F", tinta: "#26261F", claro: true },
      { nome: "terracota", pano: "#8A4630", gola: "#763A27", tinta: "#F0DFC8" }
    ],
    /* conceitos: nome, frase, foto, descrição. Apague a lista para esconder a seção. */
    colecao: [
      ["Essência", "Simples. Atemporal.", "modelo-essencia.jpg", "Camiseta bege com o logo pequeno no peito"],
      ["Horizontes", "Explore. Sinta. Viva.", "modelo-horizontes.jpg", "Camiseta preta com foto de paisagem"],
      ["Sem Fronteiras", "Liberdade em cada detalhe.", "modelo-fronteiras.jpg", "Camiseta bege com Sem Fronteiras escrito à mão"],
      ["Recomeços", "Sempre é possível recomeçar.", "modelo-recomecos.jpg", "Moletom preto com capuz e logo no peito"],
      ["Mundo Livre", "Um mundo. Muitos caminhos.", "modelo-mundo.jpg", "Moletom verde com o contorno do mapa"],
      ["Explorador", "Descubra o seu próximo destino.", "modelo-explorador.jpg", "Polo preta com logo no peito e coordenadas na manga"],
      ["Liberdade", "Vista o que te move.", "modelo-liberdade.jpg", "Camiseta curta bege com logo no peito"]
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
      titulo: "Precisa de uma certidão italiana?",
      texto: "Se você já sabe em que comune ou paróquia está o registro da sua família, eu solicito a certidão, faço a apostila e envio para o Brasil.",
      botao: "Ver como funciona",
      link: "loja"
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
