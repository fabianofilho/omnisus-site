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

## Publicar

Qualquer hospedagem de arquivos estáticos serve. Na Vercel, sem configuração:

```bash
vercel deploy          # prévia
vercel deploy --prod   # produção
```
