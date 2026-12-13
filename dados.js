/* ==========================================================
   DESVÍNCULOS — o conteúdo vive aqui.
   Para acrescentar um lugar, uma entrada do diário ou um desvio,
   copie um bloco existente, cole logo abaixo e mude os textos.
   Não é preciso mexer em mais nenhum ficheiro.

   Tudo o que tiver  exemplo: true  é só ilustração.
   Apague esses blocos quando começar a pôr o seu conteúdo real.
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

  /* ---------- Newsletter ----------
     Cole aqui o endereço do formulário do serviço que escolher
     (Buttondown, MailerLite, Formspree...). Explicação no README. */
  newsletter: {
    action: "https://58106fad.sibforms.com/serve/MUIFALBKd4FaMqou9C4-7NA5ThFQYtzT7-lal6bPeZSePx_6LdkjY8LKeivrw2vuNoZiAJAnLWxhTUiAPFMvuJ3Dr94IPN0f-_Pw1vbqxSwxvABDMfXmGyW_QfalER0Sovmsf27ppX7nzbqTs5VTQj6QrkqQQf4Fmmh-9dTxFic3K0S5d14EU7fDry0Z8ByYSNH5wBLwyUAVUl-eZA=="
  },

  /* ---------- A jornada: lugares no mapa ----------
     data: "AAAA-MM-DD" ou "AAAA-MM". A rota e os quilómetros seguem
     esta ordem cronológica. lat/lng: clique com o botão direito num
     ponto do Google Maps e copie os dois números.
     foto: caminho de uma imagem enviada para o GitHub junto dos outros ficheiros (ex.: "porto.jpg")
     video: link do vídeo no YouTube (opcional) */
  lugares: [
    {
      nome: "Primeira parada",
      pais: "Portugal",
      lat: 41.1579,
      lng: -8.6291,
      data: "2026-01",
      titulo: "Aqui vai o título da história deste lugar",
      historia: "Escreva aqui o que aconteceu neste lugar: quem conheceu, o que sentiu, o que correu mal. Pode ser curto.",
      foto: "",
      video: "",
      exemplo: true
    },
    {
      nome: "Segunda parada",
      pais: "Espanha",
      lat: 37.3891,
      lng: -5.9845,
      data: "2026-03",
      titulo: "Outro lugar, outra história",
      historia: "Cada pino do mapa abre uma janela como esta, com texto, foto e, se quiser, o link do vídeo.",
      foto: "",
      video: "",
      exemplo: true
    },
    {
      nome: "Terceira parada",
      pais: "Marrocos",
      lat: 31.6295,
      lng: -7.9811,
      data: "2026-05",
      titulo: "O mapa vai crescendo com a viagem",
      historia: "A linha tracejada liga os lugares por ordem de data e o contador soma a distância sozinho.",
      foto: "",
      video: "",
      exemplo: true
    }
  ],

  /* ---------- Diário e relatos ----------
     texto: lista de parágrafos. tags: use as que quiser (viram filtros). */
  diario: [
    {
      data: "2026-12-11",
      titulo: "Primeira entrada (exemplo)",
      resumo: "Um resumo curto, que aparece antes de abrir o texto.",
      texto: [
        "Este é um espaço para textos pessoais: experiências, reflexões, aprendizados. Sem personagem e sem a obrigação de ter respostas.",
        "Para publicar a sua primeira entrada, edite este bloco no ficheiro dados.js e troque o texto pelo seu."
      ],
      tags: ["começo"],
      exemplo: true
    },
    {
      data: "2026-12-12",
      titulo: "Sobre saudade e dúvida (exemplo)",
      resumo: "O diário também é lugar para o que não deu certo.",
      texto: [
        "Mostre as dificuldades, as saudades, os erros e as contradições, ao lado dos momentos que fazem a vida valer a pena."
      ],
      tags: ["saudade", "reflexão"],
      exemplo: true
    }
  ],

  /* ---------- Desvios ----------
     tipo: "frase" | "nota" | "foto" | "audio"
     foto  -> src: "ficheiro.jpg", legenda
     audio -> src: "ficheiro.mp3", legenda
     frase e nota -> texto */
  desvios: [
    {
      tipo: "frase",
      texto: "Uma vida sem fronteiras, não apenas no mapa, mas também dentro de si.",
      data: "2026-12"
    },
    {
      tipo: "nota",
      texto: "Pequena descoberta do dia: escreva aqui o que viu, ouviu ou pensou, mesmo que pareça pouco.",
      data: "2026-12",
      exemplo: true
    },
    {
      tipo: "foto",
      src: "",
      legenda: "Uma fotografia real, sem filtro de influenciador.",
      data: "2026-12",
      exemplo: true
    },
    {
      tipo: "frase",
      texto: "Sem personagens, sem fórmulas prontas, sem a obrigação de parecer alguém que tem todas as respostas.",
      data: "2026-12"
    },
    {
      tipo: "audio",
      src: "",
      legenda: "Um áudio gravado na rua, no comboio, no meio do caminho.",
      data: "2026-12",
      exemplo: true
    },
    {
      tipo: "nota",
      texto: "Os desvios são o contrário de um feed: sem ordem, sem pressa, sem obrigação de ser bonito.",
      data: "2026-12",
      exemplo: true
    }
  ]
};
