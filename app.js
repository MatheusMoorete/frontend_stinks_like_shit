const STORAGE_KEY = 'fgr.simple.roadmap.v2';

const ROADMAP = [
  { week: 1, title: 'Escopo, closures e imutabilidade', axis: 'JavaScript Base', goal: 'Entender escopo léxico, closures e evitar mutação acidental.', study: ['Escopo global/função/bloco','var let const','Closures com contador e handlers','Valor vs referência','Cópia rasa de objetos/arrays'], promptStudy: 'Explique escopo, closures e imutabilidade com exemplos práticos em JavaScript e conexão com bugs de estado em React.', promptPodcast: 'Crie um roteiro de podcast sobre escopo, closures e mutabilidade para dev front-end júnior evoluir para pleno.' },
  { week: 2, title: 'Promises, async/await e ordem de execução', axis: 'JavaScript Assíncrono', goal: 'Prever ordem de execução e tratar erros corretamente.', study: ['Promise','then/catch/finally','async/await','try/catch','Promise.all/allSettled','AbortController'], promptStudy: 'Me ensine async/await sem mágica e mostre ordem de execução com exemplos reais e erros comuns.', promptPodcast: 'Crie podcast técnico sobre Promises, async/await, erros e cancelamento de requests.' },
  { week: 3, title: 'DOM, eventos, HTTP e storage', axis: 'Browser', goal: 'Dominar o ambiente do navegador onde o front-end roda.', study: ['DOM','Eventos e bubbling','Event delegation','Fetch e status HTTP','localStorage/sessionStorage'], promptStudy: 'Explique DOM, eventos, fetch e storage com mini projeto sem React.', promptPodcast: 'Crie episódio sobre navegador como plataforma do front-end moderno.' },
  { week: 4, title: 'Tipos, unions e modelagem de dados', axis: 'TypeScript Base', goal: 'Modelar intenção com tipos explícitos.', study: ['Primitivos e arrays','type vs interface','Union e literal types','Optional properties','Tipagem de funções'], promptStudy: 'Ensine TypeScript para modelagem de domínio com exemplos de User/Event/CartItem.', promptPodcast: 'Crie podcast didático sobre TypeScript básico aplicado ao front-end.' },
  { week: 5, title: 'Narrowing, unions discriminadas e generics', axis: 'TypeScript Intermediário', goal: 'Criar tipos que evitam estados impossíveis.', study: ['Narrowing','Discriminated unions','Generics','Pick/Omit/Partial/Record/Awaited'], promptStudy: 'Explique como modelar RequestState<T> e ApiResponse<T> com TypeScript intermediário.', promptPodcast: 'Faça roteiro de podcast sobre TypeScript intermediário para apps React.' },
  { week: 6, title: 'Componentes, props, state e composição', axis: 'React Mental Model', goal: 'Quebrar tela em componentes com estado mínimo.', study: ['Thinking in React','Props e state','Estado mínimo','Dados derivados','Composição com children'], promptStudy: 'Ensine como decompor uma tela real em componentes React com estado mínimo.', promptPodcast: 'Crie podcast sobre mental model de React para evolução de carreira.' },
  { week: 7, title: 'useEffect sem vício', axis: 'React Effects', goal: 'Usar effect só para sincronização externa.', study: ['O que é Effect','Quando não usar useEffect','Dependências','Cleanup','Stale closures'], promptStudy: 'Audite efeitos em componentes e classifique necessário vs desnecessário com exemplos.', promptPodcast: 'Crie episódio aprofundado sobre uso correto de useEffect e erros comuns.' },
  { week: 8, title: 'Custom hooks', axis: 'Custom Hooks', goal: 'Extrair lógica stateful de forma útil e simples.', study: ['Quando criar hook','Quando não criar hook','API do hook','Reuso de lógica'], promptStudy: 'Mostre como extrair useDebounce e useLocalStorage de um componente grande.', promptPodcast: 'Podcast sobre custom hooks: utilidade real vs abstração desnecessária.' },
  { week: 9, title: 'Estado local, global e server state', axis: 'Estado e Cache', goal: 'Classificar estado e escolher ferramenta certa.', study: ['Estado local/derivado/global','Persistência','Server state e cache','Invalidação','React Query e Zustand'], promptStudy: 'Explique como classificar tipos de estado com tabela prática de 10 exemplos.', promptPodcast: 'Crie roteiro sobre local/global/server state sem achismo.' },
  { week: 10, title: 'Testes orientados ao comportamento', axis: 'Testes', goal: 'Testar o que o usuário vê e faz.', study: ['Unitário/integração/E2E','Testing Library','Queries por acessibilidade','user-event','loading/error/success'], promptStudy: 'Ensine testes de comportamento em React com 5 cenários úteis.', promptPodcast: 'Crie podcast sobre testes focados em comportamento e valor de negócio.' },
  { week: 11, title: 'Performance real em React SPA', axis: 'Performance', goal: 'Medir antes de otimizar.', study: ['Profiler','LCP INP TBT CLS','Bundle size','Lazy loading','Memoização com critério'], promptStudy: 'Monte um mini relatório de performance por tela com gargalos e plano de ação.', promptPodcast: 'Podcast sobre performance real sem achismo em React SPA.' },
  { week: 12, title: 'Projeto final: Frontend Growth Lab', axis: 'Projeto Final', goal: 'Consolidar tudo em projeto pequeno bem arquitetado.', study: ['Dashboard de estudos','CRUD','Busca + filtro','Estado local + server state simulado','README técnico'], promptStudy: 'Ajude a planejar um projeto final de consolidação com critérios de aceite e trade-offs.', promptPodcast: 'Crie episódio final sobre mudança de mentalidade de júnior para pleno.' }
];

let state = loadState();
let selectedWeek = 1;

function escapeHTML(text = '') {
  return String(text).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function defaultState() {
  return {
    copiedPrompts: 0,
    weeks: Object.fromEntries(ROADMAP.map((w) => [w.week, { status: 0, notes: '', customStudyPrompt: w.promptStudy, customPodcastPrompt: w.promptPodcast }]))
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { ...defaultState(), ...saved, weeks: { ...defaultState().weeks, ...(saved?.weeks || {}) } };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function updateDashboard() {
  const done = Object.values(state.weeks).filter((w) => Number(w.status) === 2).length;
  document.getElementById('done-count').textContent = done;
  document.getElementById('copied-count').textContent = state.copiedPrompts;
}

function renderRoadmap() {
  const wrap = document.getElementById('roadmap');
  wrap.innerHTML = ROADMAP.map((w) => {
    const s = Number(state.weeks[w.week].status || 0);
    const badge = s === 2 ? 'Concluído' : s === 1 ? 'Em andamento' : 'Não iniciado';
    return `<button class="node ${selectedWeek === w.week ? 'active' : ''}" data-week="${w.week}">
      <strong>Semana ${w.week}</strong>
      <div>${escapeHTML(w.title)}</div>
      <small>${escapeHTML(w.axis)} <span class="badge s${s}">${badge}</span></small>
    </button>`;
  }).join('');
}

function renderDetails() {
  const week = ROADMAP.find((w) => w.week === selectedWeek);
  const data = state.weeks[selectedWeek];
  const details = document.getElementById('details');

  details.innerHTML = `
    <h3>Semana ${week.week}: ${escapeHTML(week.title)}</h3>
    <p class="muted">${escapeHTML(week.axis)}</p>
    <p><strong>Objetivo:</strong> ${escapeHTML(week.goal)}</p>

    <h4>O que estudar</h4>
    <ul>${week.study.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}</ul>

    <label>Status</label>
    <select id="status-select">
      <option value="0" ${Number(data.status) === 0 ? 'selected' : ''}>Não iniciado</option>
      <option value="1" ${Number(data.status) === 1 ? 'selected' : ''}>Em andamento</option>
      <option value="2" ${Number(data.status) === 2 ? 'selected' : ''}>Concluído</option>
    </select>

    <label>Observações da semana</label>
    <textarea id="week-notes" rows="6" placeholder="Anote dúvidas, referências e aprendizados">${escapeHTML(data.notes)}</textarea>

    <h4>Prompts NotebookLM</h4>
    <label>Prompt de estudo (editável)</label>
    <textarea id="study-prompt" rows="4">${escapeHTML(data.customStudyPrompt)}</textarea>

    <label>Prompt de podcast (editável)</label>
    <textarea id="podcast-prompt" rows="4">${escapeHTML(data.customPodcastPrompt)}</textarea>

    <div class="btn-row">
      <button id="copy-study">Copiar prompt de estudo</button>
      <button id="copy-podcast">Copiar prompt de podcast</button>
    </div>
  `;
}

async function copyToClipboard(text) {
  await navigator.clipboard.writeText(text);
  state.copiedPrompts += 1;
  saveState();
  updateDashboard();
  toast('Prompt copiado');
}

function toast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.style.display = 'block';
  setTimeout(() => (el.style.display = 'none'), 1200);
}

function bindEvents() {
  document.getElementById('roadmap').addEventListener('click', (event) => {
    const button = event.target.closest('[data-week]');
    if (!button) return;
    selectedWeek = Number(button.dataset.week);
    renderRoadmap();
    renderDetails();
    bindDetailEvents();
  });
}

function bindDetailEvents() {
  const status = document.getElementById('status-select');
  const notes = document.getElementById('week-notes');
  const study = document.getElementById('study-prompt');
  const podcast = document.getElementById('podcast-prompt');
  const copyStudy = document.getElementById('copy-study');
  const copyPodcast = document.getElementById('copy-podcast');

  status.onchange = () => {
    state.weeks[selectedWeek].status = Number(status.value);
    saveState();
    updateDashboard();
    renderRoadmap();
  };

  notes.oninput = () => {
    state.weeks[selectedWeek].notes = notes.value;
    saveState();
  };

  study.oninput = () => {
    state.weeks[selectedWeek].customStudyPrompt = study.value;
    saveState();
  };

  podcast.oninput = () => {
    state.weeks[selectedWeek].customPodcastPrompt = podcast.value;
    saveState();
  };

  copyStudy.onclick = () => copyToClipboard(study.value.trim());
  copyPodcast.onclick = () => copyToClipboard(podcast.value.trim());
}

function init() {
  renderRoadmap();
  renderDetails();
  bindEvents();
  bindDetailEvents();
  updateDashboard();
}

init();
