# EPX — Central de Mensagens & Emojis V1.8

Aplicativo web estático para navegar por mensagens, perguntas para movimentar o chat, emojis e ferramentas de escrita, com suporte a vários idiomas. O pacote também inclui configuração PWA para instalar o app no celular e abrir uma versão já carregada sem conexão. A versão 1.8 amplia as mensagens de interação, cria uma área de assuntos por categoria e reforça a tolerância a dados locais inválidos e falhas de cópia. Esta revisão reorganiza a navegação e deixa as categorias mais visíveis em telas grandes e pequenas, mantém o editor interno com revisão de texto, inclui sorteio de emoji por grupo e uma busca que filtra emojis digitados ou colados; o sorteio acompanha os resultados do filtro.

## Arquivos

Todos os arquivos necessários ficam juntos nesta pasta, sem subpastas:

- `index.html`: página principal.
- `styles.css` e `app.js`: estilos, interações e conteúdo.
- `manifest.json`: nome, ícones e configuração de instalação.
- `sw.js`: cache do app shell e suporte offline.
- Arquivos `.png`: ícones do app e QR Codes de apoio.
- `.nojekyll` e `.gitignore`: configuração para publicação e controle de arquivos temporários.

## Publicar pelo GitHub Pages

1. Extraia o ZIP no computador.
2. Envie **todos os arquivos que estão dentro do ZIP** diretamente para a raiz do repositório `epx-central-mensagens-emojis`, substituindo os arquivos antigos. Não envie somente o ZIP nem uma pasta contendo os arquivos.
3. No GitHub, abra **Settings → Pages** e confirme **Deploy from a branch**, a branch principal e a pasta `/ (root)`.
4. Aguarde a publicação do GitHub Pages.

## Instalar no Android

1. Abra `https://menddani30-oss.github.io/epx-central-mensagens-emojis/` no Chrome e aguarde o carregamento.
2. Se o app já estava aberto, atualize a página depois da publicação.
3. Abra o menu do Chrome (⋮) e escolha **Instalar app**. Se essa opção não aparecer, use **Adicionar à tela inicial**.

O manifesto e o service worker usam caminhos relativos para funcionar no endereço do repositório GitHub Pages. A primeira visita precisa de conexão para carregar o app e preparar o modo offline.
