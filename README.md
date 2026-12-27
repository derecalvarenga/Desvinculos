# Desvínculos — o site

Site estático (HTML, CSS e JavaScript), publicado pelo GitHub Pages em **https://desvinculos.com**. Não precisa de instalação.

## Como atualizar

Quase tudo está em **`dados.js`**: lugares do mapa, diário, desvios e links das redes. Copie um bloco, cole logo abaixo e mude os textos.

- **Mapa e quilômetros:** cada lugar precisa de `lat` e `lng` (no Google Maps, clique com o botão direito num ponto e copie os dois números). A rota e o contador seguem a ordem das datas.
- **Fotos:** coloque a imagem nesta mesma pasta (ex.: `porto.jpg`) e escreva `foto: "porto.jpg"`. Reduza antes, até uns 300 KB.
- **Áudios:** coloque o arquivo nesta pasta e use `src: "arquivo.mp3"`.
- **Vídeos:** cole o link do YouTube em `video:`.

O site muda no ar um ou dois minutos depois que as alterações chegam à branch `main` no GitHub.

## Arquivos

```
index.html        página inicial
jornada.html      mapa interativo e contador de distância
diario.html       diário
desvios.html      fotos, frases, áudios e notas
quem-sou.html     Derec Alvarenga
obrigado.html     confirmação da newsletter (Brevo)
style.css         identidade visual (cores no topo do arquivo)
dados.js          TODO o conteúdo
main.js           topo, rodapé, contadores, diário, desvios
mapa.js           mapa
leaflet.*         biblioteca do mapa (não editar)
compartilhar.jpg  imagem que aparece ao compartilhar o link
CNAME             endereço do site (não apagar)
```
