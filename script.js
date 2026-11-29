
const formulario = document.getElementById("form-tarefa");
const input = document.getElementById("nova-tarefa");
const lista = document.querySelector(".lista-tarefas");
const botoes = document.querySelectorAll(".filtro");

let tarefas = [
    {
        texto: "Estudar para a prova",
        concluida: false
    },
    {
        texto: "Fazer atividade de GitFlow",
        concluida: true
    }
];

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

formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    tarefas.push({
        texto: input.value,
        concluida: false
    });

    input.value = "";
    render();
});

render();
