# omnisus-site

## Estado e turno da noite
- Estado: ler TODO.md (EM PROGRESSO, depois PROXIMOS PASSOS NA ORDEM) e BACKLOG.md na raiz antes de agir. A /stop atualiza o TODO.md.
- Turno da noite (/night-review): branch noite/AAAA-MM-DD, relatório NOITE-AAAA-MM-DD.md na raiz, só commit local.
- Push de branch própria e PR em rascunho, quando o Fabiano pediu o trabalho: ok. Push na main, merge, deploy, publicação e envio externo: só com ok explícito dele (no turno da noite, nada disso).
- Segredo, .env e dado de paciente nunca entram em TODO, BACKLOG, CLAUDE.md ou relatório.
- PROGRESS.md: histórico, decisões e aprendizados até a migração completa pela /stop.

## O projeto
Página estática de entrada do omnisus (github.com/raphaelfh/omnisus), sem build: `index.html`, `styles.css`, `main.js`, `assets/`. O conteúdo (comandos, trechos e avisos) é cópia literal do README e da documentação de raphaelfh/omnisus; ver README.md.

## Comandos
- Rodar local: `python3 -m http.server 4173` (abre em http://localhost:4173).
- Deploy: manual na Vercel (projeto omni-sus), com o repositório não ligado à Vercel. Deploy só com ok explícito do Fabiano.

## Restrições
- Comandos e código copiados literalmente do README e da documentação do omnisus.
- Sem travessão, aspas curvas, reticências Unicode ou emoji.
- Nada público sem ok explícito do Fabiano.
