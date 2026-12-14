const listaDisciplinas = document.getElementById("listaDisciplinas");
const botaoAdicionar = document.getElementById("adicionarDisciplina");
const botaoImprimir = document.getElementById("imprimir");
const mediaAprovacaoInput = document.getElementById("mediaAprovacao");
const mediaGeralElemento = document.getElementById("mediaGeral");
const resultadoGeralElemento = document.getElementById("resultadoGeral");

function criarLinha(nome = "", notas = ["", "", "", ""]) {
    const linha = document.createElement("tr");

    linha.innerHTML = `
        <td><input class="disciplina" type="text" value="${nome}" placeholder="Ex.: Matemática"></td>
        ${notas.map((nota) => `
            <td><input class="nota" type="number" min="0" max="10" step="0.1" value="${nota}" placeholder="0.0"></td>
        `).join("")}
        <td class="media">—</td>
        <td><span class="status status-pendente">Pendente</span></td>
        <td><button class="remove-button" type="button">Remover</button></td>
    `;

    linha.querySelectorAll("input").forEach((input) => {
        input.addEventListener("input", atualizarBoletim);
    });

    linha.querySelector(".remove-button").addEventListener("click", () => {
        linha.remove();
        atualizarBoletim();
    });

    listaDisciplinas.appendChild(linha);
    atualizarBoletim();
}

function lerNota(input) {
    if (input.value === "") {
        return null;
    }

    const nota = Number(input.value);
    if (!Number.isFinite(nota) || nota < 0 || nota > 10) {
        return null;
    }

    return nota;
}

function atualizarBoletim() {
    const mediaAprovacao = Math.min(10, Math.max(0, Number(mediaAprovacaoInput.value) || 0));
    const medias = [];
    let disciplinasComNota = 0;

    document.querySelectorAll("#listaDisciplinas tr").forEach((linha) => {
        const camposNota = [...linha.querySelectorAll(".nota")];
        const notas = camposNota.map(lerNota);
        const notasValidas = notas.filter((nota) => nota !== null);
        const mediaElemento = linha.querySelector(".media");
        const situacaoElemento = linha.querySelector(".status");

        if (notasValidas.length === 0) {
            mediaElemento.textContent = "—";
            situacaoElemento.textContent = "Pendente";
            situacaoElemento.className = "status status-pendente";
            return;
        }

        disciplinasComNota++;
        const media = notasValidas.reduce((total, nota) => total + nota, 0) / notasValidas.length;
        medias.push(media);
        mediaElemento.textContent = media.toFixed(1);

        if (notasValidas.length < camposNota.length) {
            situacaoElemento.textContent = "Pendente";
            situacaoElemento.className = "status status-pendente";
        } else if (media >= mediaAprovacao) {
            situacaoElemento.textContent = "Aprovado";
            situacaoElemento.className = "status status-aprovado";
        } else {
            situacaoElemento.textContent = "Reprovado";
            situacaoElemento.className = "status status-reprovado";
        }
    });

    if (medias.length === 0) {
        mediaGeralElemento.textContent = "0.0";
        resultadoGeralElemento.textContent = "Pendente";
        resultadoGeralElemento.className = "status status-pendente";
        return;
    }

    const mediaGeral = medias.reduce((total, media) => total + media, 0) / medias.length;
    mediaGeralElemento.textContent = mediaGeral.toFixed(1);

    const todasNotasPreenchidas = [...document.querySelectorAll("#listaDisciplinas tr")]
        .every((linha) => [...linha.querySelectorAll(".nota")].every((input) => lerNota(input) !== null));

    if (!todasNotasPreenchidas || disciplinasComNota === 0) {
        resultadoGeralElemento.textContent = "Pendente";
        resultadoGeralElemento.className = "status status-pendente";
    } else if (mediaGeral >= mediaAprovacao) {
        resultadoGeralElemento.textContent = "Aprovado";
        resultadoGeralElemento.className = "status status-aprovado";
    } else {
        resultadoGeralElemento.textContent = "Reprovado";
        resultadoGeralElemento.className = "status status-reprovado";
    }
}

botaoAdicionar.addEventListener("click", () => criarLinha());
mediaAprovacaoInput.addEventListener("input", atualizarBoletim);
botaoImprimir.addEventListener("click", () => window.print());

criarLinha("Matemática");
criarLinha("Português");
criarLinha("Ciências");
