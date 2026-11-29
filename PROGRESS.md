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
  `fabianofilho`, deploy `omni-r5xqwwlzp-fabianofilho.vercel.app`, commit 30cf351). Conferido no
  navegador: página, CSS, JS, logo e versão do PyPI carregam, sem erro no console.
- Imagem de compartilhamento desde 29/11/2026: `assets/og.png` (1200x630), gerada de
  `og/og.html` (fora do deploy, ver README), com `og:url`, `og:image` e `twitter:card` no
  `index.html`. No ar: a imagem responde 200 e as metatags estão na página. Não conferido:
  a prévia dentro do WhatsApp e do LinkedIn.
- Segunda tentativa de executar `sus.load` em 29/11/2026, de outro Mac e outra rede: a
  listagem do FTP passou uma vez e o download de `DORR2023.dbc` falhou nas 3 tentativas. Os
  trechos que baixam dados seguem sem execução.
- O domínio antigo `omnisus-site.vercel.app` segue ligado ao projeto, sem apontar para nada
  (404). Um `vercel deploy --prod` simples o religaria; ver Próximos passos.
- Código em https://github.com/fabianofilho/omnisus-site (público desde 29/11/2026), branch `main`. Sem
  domínio próprio. O repositório não está ligado à Vercel: o deploy é manual.

## Próximos passos
1. Avisar o Raphael por WhatsApp (decidido em 29/11/2026); o texto passa pelo Fabiano antes
   de sair.
2. Tirar `omnisus-site.vercel.app` do projeto: o Fabiano decidiu tirar em 29/11/2026, mas a
   remoção pela CLI (`vercel api ... -X DELETE`) pede confirmação que o Claude não pode dar.
   Fazer no painel da Vercel (Settings, Domains) ou rodar o comando à mão. Até lá, para
   atualizar o site: `vercel deploy --prod --skip-domain` e depois
   `vercel alias set <url-do-deploy> omni-sus.vercel.app`.
3. Domínio próprio é opcional.
4. Depois da resposta do Raphael: se fizer sentido, pôr o link do site no README e no campo
   Homepage do repositório dele.
5. Executar `sus.load`, `import_research` e `sus.cite` quando o FTP do DATASUS responder.

## Decisões e motivos
- HTML estático na Vercel, não Streamlit: página de instalação não precisa de servidor, e o
  Streamlit hiberna e não carrega o design do LAB direito.
- Sem build (nada de Astro): é uma página só; o padrão Astro das landings de MCP traz o tema
  IA.med e o `base` de `iamed.cc`.
- Todos os links apontam para `raphaelfh/omnisus`, que é o repositório de onde o PyPI e a
  documentação saem. O `fabianofilho/omnisus` teve o último push em 18/11/2026 e estava 308
  commits atrás em 29/11/2026.
- 29/11/2026: o site fica no ar enquanto o Raphael é avisado (não sai do ar à espera dele).
- O site é porta de entrada, não segunda documentação: resume e leva ao mkdocs.
- Tokens, tipografia e logo copiados do artifact "LAB · DataSUS · Pré-processamento".
- Sem contagem de bases no texto, para não envelhecer; a versão vem do PyPI no navegador.

## Restrições ativas
- Comandos e código copiados literalmente do README e da documentação do omnisus.
- Sem travessão, aspas curvas, reticências Unicode ou emoji.
- Nada público sem ok explícito do Fabiano.

## Descartado
- Streamlit, Astro com Tailwind, colocar o site dentro do repositório `omnisus`.
