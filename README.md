# EPX — Central de Mensagens & Emojis V1.7

Aplicativo web estático para navegar por mensagens, emojis e ferramentas de escrita, com suporte a vários idiomas.

## Arquivos

Todos os arquivos necessários ficam juntos nesta pasta, sem subpastas:

- `index.html`: página principal.
- `styles.css`: estilos e layout responsivo.
- `app.js`: interações e conteúdo do aplicativo.
- Arquivos `.png`: ícones do app e QR Codes de apoio.
- `.nojekyll` e `.gitignore`: configuração para publicação e controle de arquivos temporários.

## Abrir localmente

Abra `index.html` no navegador. O projeto não exige instalação de dependências nem etapa de compilação. Para testar por um servidor local, execute nesta pasta:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Publicar pelo GitHub Pages

1. Crie o repositório e envie todos os arquivos desta pasta diretamente para a raiz do repositório.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, selecione a branch principal e a pasta `/ (root)`, e salve.
4. Aguarde a publicação e use o endereço exibido na área do GitHub Pages.

O HTML aponta para `styles.css`, `app.js` e os arquivos de imagem na mesma pasta, então o app continua funcionando sem subpastas.
