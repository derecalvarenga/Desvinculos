# Desvínculos — o site

Site estático (HTML, CSS e JavaScript). Não precisa de instalação nem de servidor: funciona direto no GitHub Pages, de graça.

## Como pôr no ar no GitHub (passo a passo)

1. Crie uma conta em https://github.com (se ainda não tiver).
2. Clique em **+** (canto superior direito) → **New repository**.
   - Nome: por exemplo `desvinculos`
   - Deixe **Public**
   - Não marque nenhuma opção de README/gitignore → **Create repository**.
3. Na página do repositório novo, clique em **uploading an existing file**.
4. Descompacte o zip no seu computador, abra a pasta `desvinculos-site`, selecione **tudo o que está dentro dela** (as pastas `css`, `js`, `img` e os ficheiros `.html`, `.nojekyll`, `README.md`) e arraste para a página do GitHub. Importante: arraste o *conteúdo* da pasta, não a pasta em si, para o `index.html` ficar na raiz.
5. Clique em **Commit changes**.
6. Vá a **Settings → Pages**. Em *Build and deployment*, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)** → **Save**.
7. Espere 1 a 2 minutos. O site fica em `https://SEU-USUARIO.github.io/desvinculos/`.

### Ligar o endereço www.desvinculos.com
1. Em **Settings → Pages → Custom domain**, escreva `www.desvinculos.com` e guarde.
2. No lugar onde comprou o domínio, crie um registo **CNAME**: nome `www`, valor `SEU-USUARIO.github.io`.
3. Quando o GitHub validar, marque **Enforce HTTPS**.

## Como atualizar o conteúdo

Quase tudo está em **`js/dados.js`**. Lá estão os lugares do mapa, as entradas do diário, os desvios e os links das redes. Copie um bloco, cole logo abaixo e mude os textos. No GitHub, abra o ficheiro, clique no lápis (Edit), altere e faça **Commit changes**. O site atualiza sozinho em um minuto.

- **Mapa e quilômetros:** cada lugar precisa de `lat` e `lng` (no Google Maps, clique com o botão direito num ponto e copie os dois números). A rota e o contador seguem a ordem das datas.
- **Fotos:** coloque a imagem na pasta `img/` (ex.: `img/porto.jpg`) e escreva `foto: "img/porto.jpg"`. Reduza as fotos antes (até uns 300 KB cada) para o site abrir rápido.
- **Áudios:** crie uma pasta `audio/` e use `src: "audio/ficheiro.mp3"`.
- **Vídeos:** cole o link do YouTube em `video:`.
- **Exemplos:** tudo o que tiver `exemplo: true` é ilustração. Apague esses blocos quando pôr o seu.

## Newsletter

O formulário já está no rodapé de todas as páginas, mas ainda não está ligado a nenhum serviço. Escolha um (Buttondown, MailerLite ou Formspree têm planos gratuitos), crie a lista e cole o endereço do formulário em `js/dados.js`, no campo `newsletter.action`.

## Estrutura

```
index.html        página inicial
jornada.html      mapa interativo + contador de distância
diario.html       diário e relatos
desvios.html      fotos, frases, áudios e notas
quem-sou.html     Derec Alvarenga
css/style.css     identidade visual (cores no topo do ficheiro)
js/dados.js       TODO o conteúdo
js/main.js        topo, rodapé, contadores, diário, desvios
js/mapa.js        mapa (Leaflet)
img/              fotografias e favicon
```

O mapa usa a biblioteca Leaflet e mapas do OpenStreetMap, carregados da internet; por isso o mapa só aparece com ligação à rede.
