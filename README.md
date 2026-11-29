# omnisus-site

Página de entrada do [omnisus](https://github.com/raphaelfh/omnisus): o que é, como
instalar e os primeiros passos, com o design do LABDAPS. Não substitui a
[documentação](https://raphaelfh.github.io/omnisus/); leva até ela.

Página estática, sem build, sem backend e sem coleta de dados de visitante:
`index.html`, `styles.css`, `main.js` e `assets/`.

## Rodar localmente

```bash
python3 -m http.server 4173
```

Abre em `http://localhost:4173`.

## De onde vem o conteúdo

Comandos, trechos de código e avisos foram copiados do `README.md`, do
`docs/guides/getting-started.md` e do `docs/pesquisa/index.md` do repositório
`raphaelfh/omnisus`. Em 29/11/2026 a instalação e o `omnisus doctor`
foram executados com a versão 0.5.1; os trechos que baixam dados não foram executados,
porque o FTP do DATASUS não respondeu no teste. Quando a biblioteca mudar, atualize aqui a partir dessas fontes.
A versão mostrada no topo é lida do PyPI no navegador; a lista de bases não traz
contagens para não envelhecer.

## Imagem de compartilhamento

`assets/og.png` (1200x630) sai de `og/og.html`, que não vai para a hospedagem. Para gerar de novo:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=8000 --screenshot="$PWD/assets/og.png" "file://$PWD/og/og.html"
```

As metatags `og:url` e `og:image` no `index.html` levam o endereço `https://omni-sus.vercel.app`; se o domínio mudar, troque lá.

## Publicar

Qualquer hospedagem de arquivos estáticos serve. Na Vercel, sem configuração:

```bash
vercel deploy          # prévia
vercel deploy --prod   # produção
```
