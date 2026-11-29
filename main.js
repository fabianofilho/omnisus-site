// Botões de copiar: copiam o texto do <pre> do mesmo bloco.
for (const botao of document.querySelectorAll(".copiar")) {
  botao.addEventListener("click", async () => {
    const texto = botao.parentElement.querySelector("pre").innerText.trim();
    await navigator.clipboard.writeText(texto);
    const rotulo = botao.querySelector("span");
    const icone = botao.querySelector("use");
    botao.classList.add("feito");
    rotulo.textContent = "Copiado";
    icone.setAttribute("href", "#i-ok");
    setTimeout(() => {
      botao.classList.remove("feito");
      rotulo.textContent = "Copiar";
      icone.setAttribute("href", "#i-copiar");
    }, 1600);
  });
}

// Abas de instalação, com setas do teclado.
const abas = [...document.querySelectorAll('[role="tab"]')];
function selecionar(aba) {
  for (const outra of abas) {
    const ativa = outra === aba;
    outra.setAttribute("aria-selected", String(ativa));
    outra.tabIndex = ativa ? 0 : -1;
    document.getElementById(outra.getAttribute("aria-controls")).hidden = !ativa;
  }
}
for (const aba of abas) {
  aba.addEventListener("click", () => selecionar(aba));
  aba.addEventListener("keydown", (evento) => {
    const passo = { ArrowRight: 1, ArrowLeft: -1 }[evento.key];
    if (!passo) return;
    const proxima = abas[(abas.indexOf(aba) + passo + abas.length) % abas.length];
    selecionar(proxima);
    proxima.focus();
  });
}

// Versão publicada no PyPI. Sem resposta, o link fica com o texto padrão.
fetch("https://pypi.org/pypi/omnisus/json")
  .then((resposta) => {
    if (!resposta.ok) throw new Error(`PyPI respondeu ${resposta.status}`);
    return resposta.json();
  })
  .then((dados) => {
    document.getElementById("versao").textContent = `Versão ${dados.info.version} no PyPI`;
  })
  .catch((erro) => console.warn("Não foi possível ler a versão no PyPI:", erro));
