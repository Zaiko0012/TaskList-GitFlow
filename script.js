
const formulario = document.getElementById("form-tarefa");
const input = document.getElementById("nova-tarefa");
const lista = document.querySelector(".lista-tarefas");
const botoes = document.querySelectorAll(".filtro");

const btnAdd = document.getElementById("btn-add");
const spinner = document.getElementById("spinner");
const erro = document.getElementById("erro");

// Rodada 4 - LocalStorage
const CHAVE = "tasklist:tarefas";

function carregar() {
    try {
        const dados = JSON.parse(localStorage.getItem(CHAVE));
        return Array.isArray(dados) ? dados : [];
    } catch {
        return [];
    }
}

function salvar() {
    try {
        localStorage.setItem(CHAVE, JSON.stringify(tarefas));
    } catch {
        console.error("Não foi possível salvar as tarefas.");
    }
}

let tarefas = carregar();
let filtro = "todas";

function visiveis() {
    return tarefas.filter(t =>
        filtro === "todas" ||
        (filtro === "pendentes" && !t.concluida) ||
        (filtro === "concluidas" && t.concluida)
    );
}

function render() {
    lista.innerHTML = "";

    const itens = visiveis();

    itens.forEach(t => {
        const li = document.createElement("li");

        li.className = "tarefa" +
            (t.concluida ? " concluida" : "");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = t.concluida;
        checkbox.setAttribute("aria-label", "Concluir: " + t.texto);

        checkbox.addEventListener("change", () => {
            t.concluida = checkbox.checked;
            salvar();
            render();
        });

        const texto = document.createElement("span");
        texto.className = "texto";
        texto.textContent = t.texto;

        const status = document.createElement("span");

        status.className = "status " +
            (t.concluida ? "concluida" : "pendente");

        status.textContent = t.concluida
            ? "Concluída"
            : "Pendente";

        li.append(checkbox, texto, status);
        lista.appendChild(li);
    });

    botoes.forEach(b => {
        b.classList.toggle("ativo", b.dataset.filtro === filtro);
    });
}

botoes.forEach(b => {
    b.addEventListener("click", () => {
        filtro = b.dataset.filtro;
        render();
    });
});

function mostrarErro(mensagem) {
    erro.textContent = mensagem;
    erro.hidden = !mensagem;

    input.classList.toggle("invalido", Boolean(mensagem));
    input.setAttribute("aria-invalid", String(Boolean(mensagem)));
}

formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    if (btnAdd.disabled) {
        return;
    }

    const texto = input.value.trim();

    if (!texto) {
        mostrarErro("Digite uma tarefa antes de adicionar.");
        input.focus();
        return;
    }

    mostrarErro("");

    btnAdd.disabled = true;
    spinner.hidden = false;

    setTimeout(() => {
        tarefas.push({
            texto: texto,
            concluida: false
        });

        salvar();

        input.value = "";
        spinner.hidden = true;
        btnAdd.disabled = false;

        render();
        input.focus();

    }, 600);
});

input.addEventListener("input", () => {
    mostrarErro("");
});

render();

// Rodada 5 - Modo escuro

const btnTema = document.getElementById("tema");
const CHAVE_TEMA = "tasklist:tema";

function aplicarTema(tema) {
    document.documentElement.dataset.tema = tema;

    btnTema.textContent = tema === "escuro"
        ? "Modo claro"
        : "Modo escuro";

    btnTema.setAttribute(
        "aria-pressed",
        String(tema === "escuro")
    );
}

function temaInicial() {
    try {
        const tema = localStorage.getItem(CHAVE_TEMA);

        if (tema === "claro" || tema === "escuro") {
            return tema;
        }
    } catch {
        console.error("Não foi possível carregar o tema.");
    }

    return "claro";
}

btnTema.addEventListener("click", () => {
    const temaAtual = document.documentElement.dataset.tema;

    const novoTema = temaAtual === "escuro"
        ? "claro"
        : "escuro";

    aplicarTema(novoTema);

    try {
        localStorage.setItem(CHAVE_TEMA, novoTema);
    } catch {
        console.error("Não foi possível salvar o tema.");
    }
});

aplicarTema(temaInicial());
