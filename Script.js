const form = document.getElementById('form');
const campo = document.getElementById('campo');
const lista = document.getElementById('lista');
const vazio = document.getElementById('vazio');
const botoes = document.querySelectorAll('.filtro');
const btnAdd = document.getElementById('btn-add');
const spinner = document.getElementById('spinner');
const erro = document.getElementById('erro');

const CHAVE = 'afazeres:tarefas';

function carregar() {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE));
    return Array.isArray(dados) ? dados : []; // fallback se for null
  } catch {
    return [];
  }
}

function salvar() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(tarefas));
  } catch { /* armazenamento indisponível */ }
}

let tarefas = carregar();
let filtro = 'todas';

function visiveis() {
  return tarefas.filter(t =>
    filtro === 'todas' ||
    (filtro === 'pendentes' && !t.concluida) ||
    (filtro === 'concluidas' && t.concluida)
  );
}

function render() {
  lista.innerHTML = '';
  const itens = visiveis();

  itens.forEach(t => {
    const li = document.createElement('li');
    li.className = 'tarefa' + (t.concluida ? ' concluida' : '');

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = t.concluida;
    cb.setAttribute('aria-label', 'Concluir: ' + t.texto);
    cb.addEventListener('change', () => {
      t.concluida = cb.checked;
      salvar();
      render();
    });

    const texto = document.createElement('span');
    texto.className = 'texto';
    texto.textContent = t.texto;

    const badge = document.createElement('span');
    badge.className = 'badge ' + (t.concluida ? 'concluida' : 'pendente');
    badge.textContent = t.concluida ? 'Concluída' : 'Pendente';

    li.append(cb, texto, badge);
    lista.appendChild(li);
  });

  vazio.hidden = itens.length > 0;
  botoes.forEach(b => b.classList.toggle('ativo', b.dataset.filtro === filtro));
}

botoes.forEach(b => b.addEventListener('click', () => {
  filtro = b.dataset.filtro;
  render();
}));

function mostrarErro(msg) {
  erro.textContent = msg;
  erro.hidden = !msg;
  campo.classList.toggle('invalido', Boolean(msg));
  campo.setAttribute('aria-invalid', msg ? 'true' : 'false');
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const texto = campo.value.trim();

  if (!texto) {
    mostrarErro('Escreva uma tarefa antes de adicionar.');
    campo.focus();
    return;
  }
  mostrarErro('');

  btnAdd.disabled = true;
  spinner.hidden = false;

  setTimeout(() => {
    tarefas.push({ id: Date.now(), texto, concluida: false });
    salvar();
    campo.value = '';
    spinner.hidden = true;
    btnAdd.disabled = false;
    render();
    campo.focus();
  }, 600);
});

campo.addEventListener('input', () => mostrarErro(''));

render();

// Modo escuro
const btnTema = document.getElementById('tema');
const CHAVE_TEMA = 'afazeres:tema';

function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema;
  btnTema.setAttribute('aria-pressed', String(tema === 'escuro'));
  btnTema.textContent = tema === 'escuro' ? 'Modo claro' : 'Modo escuro';
}

function temaInicial() {
  try {
    const t = localStorage.getItem(CHAVE_TEMA);
    if (t === 'claro' || t === 'escuro') return t;
  } catch { /* ignora */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro';
}

btnTema.addEventListener('click', () => {
  const novo = document.documentElement.dataset.tema === 'escuro' ? 'claro' : 'escuro';
  aplicarTema(novo);
  try { localStorage.setItem(CHAVE_TEMA, novo); } catch { /* ignora */ }
});

aplicarTema(temaInicial());
