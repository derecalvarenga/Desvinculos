# Desvínculos — o site

Site estático (HTML, CSS e JavaScript), publicado pelo GitHub Pages em **https://desvinculos.com**. Não precisa de instalação.

## Como atualizar

Quase tudo está em **`dados.js`**: lugares do mapa, diário, desvios e links das redes. Copie um bloco, cole logo abaixo e mude os textos.

- **Mapa e quilômetros:** cada lugar precisa de `lat` e `lng` (no Google Maps, clique com o botão direito num ponto e copie os dois números). A rota e os carimbos seguem a ordem das datas. O contador de quilômetros aparece a partir do segundo lugar.
- **Página inicial:** mostra sozinha o lugar mais recente, a última entrada do diário e as primeiras fotos dos desvios.
- **Fotos:** coloque a imagem nesta mesma pasta (ex.: `porto.jpg`) e escreva `foto: "porto.jpg"`. Reduza antes, até uns 300 KB.
- **Áudios:** coloque o arquivo nesta pasta e use `src: "arquivo.mp3"`.
- **Vídeos:** cole o link do YouTube em `video:`.

- **Guias (Morar em...):** copie `_modelo-guia.html` com um nome novo (ex.: `portugal-custo-de-vida.html`), troque o que está em MAIÚSCULAS, acrescente um bloco em `guias` no `dados.js` e uma linha no `sitemap.xml`. No primeiro guia de um país, coloque também `morar-em.html` e a página do país no `sitemap.xml`. O guia aparece sozinho na página do país e na inicial.
- **Aviso dos documentos:** o bloco `avisos` no `dados.js` coloca um convite para os documentos italianos em todas as páginas da Itália. No diário, basta usar a tag `itália`.
- **"Morar em" no menu:** só aparece quando existe pelo menos um guia.

- **Versão dos arquivos:** as páginas chamam `dados.js`, `main.js` e `style.css` com um número no fim (`?v=2026-12-28-10`). A cada publicação, troque esse número em todas as páginas; é isso que faz o celular buscar a versão nova. De uma vez só: `sed -i -E 's/\?v=[^"]*"/?v=NOVA-VERSAO"/g' *.html` (no Mac, `sed -i '' -E ...`).

O site muda no ar um ou dois minutos depois que as alterações chegam à branch `main` no GitHub.

## Arquivos

```
index.html        página inicial
jornada.html      mapa interativo e contador de distância
diario.html       diário
desvios.html      fotos, frases, áudios e notas
morar-em.html     lista de países
portugal.html     guias de Portugal, separados por tema
italia.html       guias da Itália, separados por tema
_modelo-guia.html modelo para criar um guia (não vai para o ar)
quem-sou.html     Derec Alvarenga
privacidade.html  aviso de privacidade (mudou de serviço? atualize aqui)
obrigado.html     confirmação da newsletter (Brevo)
style.css         identidade visual (cores no topo do arquivo)
dados.js          TODO o conteúdo
main.js           topo, rodapé, contadores, diário, desvios
mapa.js           mapa
camisetas.*       camisetas por país (desvinculos.com/camisetas); preço, cores e tamanhos em dados.js
barlow.woff2      letra da estampa (Barlow, SIL Open Font License 1.1, github.com/jpt/barlow)
maravilhas.js     um desenho por país para as camisetas; "aberta: true" em dados.js liga o convite
loja.*            página de venda isolada (desvinculos.com/loja), sem menu; o produto fica em dados.js
servicos.html     lista de serviços, seus ou de parceiros (bloco "servicos" no dados.js)
documentos-italianos.html  página dos documentos, isolada e sem menu; o texto fica em "produto", no dados.js
certidao-italiana.html  endereço antigo, só redireciona
loja.html         guardada para produtos físicos; por enquanto leva para os documentos italianos
loja.css, loja.js  visual e montagem das páginas de venda
404.html          página que aparece quando o link não existe
leaflet.*         biblioteca do mapa (não editar)
*.woff2           fontes do site (não editar)
favicon.svg       ícone da aba (icone-48 e icone-180 são cópias dele em PNG)
compartilhar.jpg  imagem que aparece ao compartilhar o link
CNAME             endereço do site (não apagar)
```
