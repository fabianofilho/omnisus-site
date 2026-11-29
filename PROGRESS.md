# PROGRESS: omnisus-site

## Objetivo
Site próprio do omnisus para mostrar o que é e como instalar, com o design do LABDAPS.

## Estado em 29/11/2026
- Página estática pronta (`index.html`, `styles.css`, `main.js`, `assets/`), conferida na
  prévia local em 1280 px e em 375 px: sem estouro horizontal, sem erro no console, abas de
  instalação e botões de copiar funcionando, versão lida do PyPI.
- Todos os links externos respondem (docs 200; arquivos do GitHub conferidos pela API).
- Executado de verdade: `uv pip install omnisus` (0.5.1) e `omnisus doctor`. Não executado:
  `sus.load`, `import_research` e `sus.cite`, porque o FTP do DATASUS falhou no teste
  (`FtpUnavailable`, 3 tentativas); esses trechos são cópia literal da documentação.
- No ar desde 29/11/2026 em https://omni-sus.vercel.app (projeto `omni-sus` na conta
  `fabianofilho`, deploy `omnisus-site-l2dj32bg4-fabianofilho.vercel.app`). Conferido no
  navegador: página, CSS, JS, logo e versão do PyPI carregam, sem erro no console.
- O domínio antigo `omnisus-site.vercel.app` segue ligado ao projeto, sem apontar para nada
  (404). Um `vercel deploy --prod` simples o religaria; ver Próximos passos.
- Código em https://github.com/fabianofilho/omnisus-site (privado), branch `main`. Sem
  domínio próprio. O repositório não está ligado à Vercel: o deploy é manual.

## Próximos passos
1. Fabiano aprova o conteúdo e o uso da logo do LABDAPS.
2. Tirar `omnisus-site.vercel.app` do projeto no painel da Vercel (Settings, Domains). Até
   lá, para atualizar o site: `vercel deploy --prod --skip-domain` e depois
   `vercel alias set <url-do-deploy> omni-sus.vercel.app`.
3. Decidir se o repositório fica público; domínio próprio é opcional.
4. Avisar o Raphael (autor principal) e, se fizer sentido, pôr o link do site no README e
   no campo Homepage do repositório.
5. Opcional: imagem de compartilhamento (og:image), que hoje não existe.

## Decisões e motivos
- HTML estático na Vercel, não Streamlit: página de instalação não precisa de servidor, e o
  Streamlit hiberna e não carrega o design do LAB direito.
- Sem build (nada de Astro): é uma página só; o padrão Astro das landings de MCP traz o tema
  IA.med e o `base` de `iamed.cc`.
- Todos os links apontam para `raphaelfh/omnisus`, que é o repositório de onde o PyPI e a
  documentação saem. O `fabianofilho/omnisus` está parado em 19/10/2026.
- O site é porta de entrada, não segunda documentação: resume e leva ao mkdocs.
- Tokens, tipografia e logo copiados do artifact "LAB · DataSUS · Pré-processamento".
- Sem contagem de bases no texto, para não envelhecer; a versão vem do PyPI no navegador.

## Restrições ativas
- Comandos e código copiados literalmente do README e da documentação do omnisus.
- Sem travessão, aspas curvas, reticências Unicode ou emoji.
- Nada público sem ok explícito do Fabiano.

## Descartado
- Streamlit, Astro com Tailwind, colocar o site dentro do repositório `omnisus`.
