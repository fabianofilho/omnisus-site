# TODO, omnisus-site

Página estática de entrada do omnisus, no ar em omni-sus.vercel.app. Aguarda a resposta do Raphael ao aviso de 29/11/2026.

---

## STATUS ATUAL DO ROADMAP

### Concluido e deployado
- [x] **Site de entrada do omnisus com o design do LABDAPS** (commit `a2955af`)
- [x] **Imagem de compartilhamento (og:image) e metatags, no ar em 29/11/2026** (commit `30cf351`)

### EM PROGRESSO (parado aqui, para retomar)
- [ ] **Resposta do Raphael ao aviso de 29/11/2026**: o aviso foi ao grupo "Omnisus + LabSUS" (7 participantes) em 29/11/2026, 14:42. O site segue no ar enquanto isso.
  - **Como retomar:** `cd ~/Projetos/omnisus-site && git log --oneline | head -5` e ver a conversa do grupo.

### PROXIMOS PASSOS NA ORDEM
- [ ] **Aguardar a resposta do Raphael**: é o que destrava os passos seguintes; fonte: PROGRESS.md, Próximos passos, item 1.
- [ ] **Domínio próprio**: opcional; fonte: PROGRESS.md, Próximos passos, item 2.
- [ ] **Link do site no README e no campo Homepage do repositório dele**: só depois da resposta do Raphael, se fizer sentido; fonte: PROGRESS.md, Próximos passos, item 3.

Detalhe e histórico em PROGRESS.md.

---

## INFRA
- Hospedagem: Vercel, projeto omni-sus, deploy manual (`vercel deploy --prod`); o repositório não está ligado à Vercel.
- Sem build, sem backend, sem coleta de dados de visitante.

## HISTORICO
- Decisões, descartados e passos além dos três primeiros (executar `sus.load`, `import_research` e `sus.cite` quando o FTP do DATASUS responder; conferir a lista de domínios depois do deploy): PROGRESS.md.
