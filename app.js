const STORAGE_KEY = 'frontendGrowthRepositoryState.v1';

const ROADMAP = [
  { week:1,title:'Escopo, closures e imutabilidade',axis:'JavaScript Base',focus:'entender como funções lembram variáveis, como escopo funciona e por que mutação gera bugs em React.',goal:'conseguir explicar closures, escopo léxico, mutabilidade e cópia de objetos, conectando isso com bugs reais de estado em React.',study:['Escopo global, escopo de função e escopo de bloco','var, let e const','Closures com contador, factory e handlers','Valor vs referência','Mutação acidental','Cópia rasa de objetos e arrays'],sources:['MDN JavaScript Guide','MDN Closures','MDN var, let e const','Um componente próprio com mutação de estado ou array'],podcast:'Criar episódio sobre escopo, closures e mutabilidade em JavaScript.',post:'Closures e mutabilidade: dois conceitos que todo front-end precisa dominar',acceptance:['Criar um exemplo próprio de closure','Refatorar mutação de array/objeto para versão imutável','Explicar stale values em React','Rascunhar o post da semana'],delivery:'Mini laboratório de closure + refatoração imutável.'},
  { week:2,title:'Promises, async/await e ordem de execução',axis:'JavaScript Assíncrono',focus:'entender fluxo assíncrono para parar de chutar ordem de execução e tratamento de erro.',goal:'prever ordem de execução, tratar erros e usar Promise.all, Promise.allSettled e AbortController.',study:['Promise','then/catch/finally','async/await','try/catch','Execução paralela vs sequencial','AbortController'],sources:['MDN Using Promises','MDN async function','MDN await','MDN AbortController'],podcast:'Criar episódio sobre Promises, async/await e tratamento de erro.',post:'async/await sem mágica: como pensar em código assíncrono',acceptance:['Resolver 5 exercícios de ordem de execução','Implementar 3 requests paralelos com falhas parciais','Implementar fetch cancelável','Rascunhar o post'],delivery:'Lab de requisições paralelas, sequenciais e canceláveis.'},
  { week:3,title:'DOM, eventos, HTTP e storage',axis:'Browser',focus:'entender o ambiente onde React roda.',goal:'construir mini aplicação sem React para entender DOM, eventos, fetch, HTTP e localStorage.',study:['DOM','Eventos','Bubbling','Event delegation','Fetch','Status HTTP','localStorage','sessionStorage'],sources:['MDN DOM Introduction','MDN Event bubbling','MDN Fetch API','MDN Web Storage API'],podcast:'Criar episódio sobre navegador como plataforma do front-end.',post:'Antes do React: o navegador que todo front-end precisa entender',acceptance:['Criar todo list sem React','Explicar bubbling','Tratar HTTP 404/500 corretamente','Rascunhar post'],delivery:'Todo list sem framework com persistência local.'},
  { week:4,title:'Tipos, unions e modelagem de dados',axis:'TypeScript Base',focus:'parar de apenas anotar tipos e começar a modelar intenção.',goal:'modelar dados de usuário, evento, carrinho e post com tipos explícitos, unions e literais.',study:['Tipos primitivos','Arrays','type vs interface','Union types','Literal types','Optional properties','Tipagem de funções'],sources:['TypeScript Handbook Everyday Types','TypeScript Handbook Object Types','TypeScript Handbook Functions','Código próprio com any ou tipo frouxo'],podcast:'Criar episódio sobre TypeScript básico aplicado ao front-end.',post:'TypeScript como modelagem de intenção, não decoração de código',acceptance:['Modelar User, Event, Ticket, CartItem e PaymentMethod','Remover any de trecho real ou simulado','Usar union literal para status','Rascunhar post'],delivery:'Modelo de domínio tipado com unions.'},
  { week:5,title:'Narrowing, discriminated unions, generics e utility types',axis:'TypeScript Intermediário',focus:'criar tipos que impedem estados impossíveis.',goal:'modelar estados de tela e respostas de API com discriminated unions, generics e utility types.',study:['Narrowing','typeof','in','igualdade','Discriminated unions','Generics','Pick','Omit','Partial','Record','Awaited'],sources:['TypeScript Handbook Narrowing','TypeScript Handbook Generics','TypeScript Handbook Utility Types','Tela própria com loading/error/data separados'],podcast:'Criar episódio sobre TypeScript intermediário para front-end.',post:'Discriminated unions: como evitar estados impossíveis no front-end',acceptance:['Criar RequestState<T>','Usar o tipo em componente React real ou simulado','Criar ApiResponse<T>','Refatorar loading/error/data para estado mutuamente exclusivo','Rascunhar post'],delivery:'Refatoração de estado assíncrono com union discriminada.'},
  { week:6,title:'Componentes, props, state e composição',axis:'React Mental Model',focus:'pensar em React antes de criar componentes aleatórios.',goal:'quebrar uma tela em componentes, definir estado mínimo, separar dados derivados e usar composição.',study:['Componentes','Props','State','Estado mínimo','Dados derivados','Composição','children','Thinking in React'],sources:['React.dev Quick Start','React.dev Thinking in React','React.dev Passing Props',"React.dev State: A Component's Memory"],podcast:'Criar episódio sobre modelo mental do React.',post:'Thinking in React: como um dev pleno quebra uma tela',acceptance:['Escolher uma tela real e desenhar árvore de componentes','Listar todo estado da tela','Remover estado derivado','Criar componente com children','Rascunhar post'],delivery:'Mapeamento completo de uma tela real em componentes.'},
  { week:7,title:'useEffect sem vício',axis:'React Effects',focus:'usar effects apenas para sincronizar com sistemas externos.',goal:'auditar useEffects e classificar como necessário, desnecessário, derivação, sincronização externa ou bug potencial.',study:['O que é Effect','Quando não usar useEffect','Estado derivado','Dependências','Cleanup','Stale closures'],sources:['React.dev Synchronizing with Effects','React.dev You Might Not Need an Effect','React.dev Lifecycle of Reactive Effects','3 componentes próprios com useEffect'],podcast:'Criar episódio aprofundado sobre useEffect.',post:'Você provavelmente está usando useEffect demais',acceptance:['Auditar 3 useEffects','Remover 1 effect desnecessário','Explicar evento vs renderização vs effect','Rascunhar post'],delivery:'Checklist de auditoria de effects.'},
  { week:8,title:'Hooks customizados e separação de responsabilidades',axis:'Custom Hooks',focus:'extrair comportamento reutilizável sem abstração inútil.',goal:'criar hooks pequenos e úteis para comportamento.',study:['Quando criar custom hook','Quando não criar custom hook','Reutilização de lógica stateful','Assinatura de entrada e saída','Hook como API interna'],sources:['React.dev Reusing Logic with Custom Hooks','React.dev Rules of Hooks','Um componente próprio grande com muita lógica'],podcast:'Criar episódio sobre custom hooks.',post:'Custom Hooks: quando extrair lógica e quando não complicar',acceptance:['Criar useDebounce','Criar useLocalStorage tipado conceitualmente','Extrair lógica de componente grande','Rascunhar post'],delivery:'Refatoração para hooks pequenos e reaproveitáveis.'},
  { week:9,title:'Estado local, global e server state',axis:'Estado e Cache',focus:'parar de jogar tudo no Zustand/Context.',goal:'classificar estado como local, derivado, global, persistido ou server state.',study:['Estado local','Estado derivado','Estado global','Estado persistido','Server state','Cache','Invalidação','React Query','Zustand'],sources:['TanStack Query Overview','TanStack Query Important Defaults','React.dev Sharing State Between Components','Zustand docs'],podcast:'Criar episódio sobre tipos de estado no front-end.',post:'Nem todo estado é igual: local, global e server state',acceptance:['Criar tabela classificando 10 estados','Implementar lista com conceito de React Query','Implementar estado global pequeno conceitualmente com Zustand','Justificar ferramenta usada','Rascunhar post'],delivery:'Tabela de classificação + protótipo de cache.'},
  { week:10,title:'Testes orientados ao comportamento',axis:'Testes',focus:'testar o que o usuário vê e faz, não detalhes internos.',goal:'escrever testes que validam comportamento real.',study:['Teste unitário','Teste de integração','E2E','React Testing Library','Queries por acessibilidade','user-event','Mocks de API','Loading/error/success'],sources:['Testing Library Introduction','React Testing Library docs','Testing Library Queries','Um componente próprio com formulário ou request'],podcast:'Criar episódio sobre testes em React orientados ao comportamento.',post:'Testar React é testar comportamento, não detalhes internos',acceptance:['Escrever 5 testes para componente real ou simulado','Testar 1 fluxo assíncrono','Evitar teste de implementação interna','Rascunhar post'],delivery:'Pacote mínimo de testes de comportamento.'},
  { week:11,title:'Performance real em React SPA',axis:'Performance',focus:'medir antes de otimizar.',goal:'fazer mini relatório de performance por tela.',study:['Renderizações desnecessárias','React DevTools Profiler','LCP','INP','TBT','CLS','Bundle size','Lazy loading','Memoização'],sources:['web.dev Core Web Vitals','React.dev Profiler','React.dev memo/useMemo/useCallback','Trace, Lighthouse ou PageSpeed de rota real'],podcast:'Criar episódio sobre performance em React SPA sem achismo.',post:'Performance em React: primeiro mede, depois otimiza',acceptance:['Medir 1 rota','Identificar 3 gargalos prováveis','Propor 3 ações sem alterar visual','Explicar por que useMemo não deve ser reflexo','Rascunhar post'],delivery:'Relatório de performance e plano de ação.'},
  { week:12,title:'Projeto de consolidação: Frontend Growth Lab',axis:'Projeto Final',focus:'juntar JS, TS, React, estado, testes, performance e documentação.',goal:'criar projeto pequeno, mas bem arquitetado, que prove maturidade técnica.',study:['Dashboard de estudos','CRUD de temas estudados','Busca com debounce','Filtro por status','Estado local + server state simulado','Tipos fortes conceituais','Testes principais','README técnico'],sources:['Todos os resumos das semanas 1-11','Código do projeto','Posts do blog criados'],podcast:'O que muda quando um front-end júnior começa a pensar como pleno',post:'Meu plano para evoluir de front-end júnior para pleno',acceptance:['Projeto funcionando','Sem any desnecessário no conceito TypeScript','Pelo menos 5 testes planejados ou escritos','README explicando decisões e trade-offs','Relatório curto de performance','Post final'],delivery:'Projeto final integrado com documentação e critérios.'}
];

const PROMPTS = [
  {id:'create-notebook',category:'Criar notebook',title:'PROMPT — Criar notebook',text:`Estou criando um notebook no NotebookLM sobre: [TEMA].\n\nMeu objetivo é evoluir de front-end júnior para pleno, tapando lacunas em JavaScript, TypeScript, React, arquitetura front-end, testes e performance.\n\nQuero que você atue como um curador técnico de estudos.\n\nIndique quais fontes devo buscar, adicionar e priorizar neste notebook.\n\nOrganize as fontes em:\n1. Fontes obrigatórias oficiais\n2. Fontes complementares confiáveis\n3. Fontes práticas com exemplos reais\n4. Fontes minhas que devo adicionar\n5. Fontes ou tipos de conteúdo que devo evitar\n\nPara cada fonte, explique: Nome, tipo, confiabilidade, relevância, lacuna coberta, como estudar no NotebookLM e prioridade.\n\nDepois organize: nome sugerido, objetivo, ordem de leitura, estrutura, perguntas iniciais, prompt para resumo, prompt para podcast, prompt para post, checklist e exercícios.`},
  {id:'gaps',category:'Diagnóstico de lacunas',title:'PROMPT — Diagnóstico de lacunas',text:`Com base exclusivamente nas fontes deste notebook, crie um diagnóstico de lacunas para um front-end júnior que quer evoluir para pleno.\n\nOrganize em: conceitos superficiais, conceitos para dominar, erros comuns, sinais de maturidade, exercícios práticos e perguntas de entrevista.\n\nUse exemplos em JavaScript, TypeScript e React quando fizer sentido. Não invente informações externas às fontes.`},
  {id:'deep-study',category:'Estudo aprofundado',title:'PROMPT — Estudo aprofundado',text:`Estou estudando este tema para evoluir de front-end júnior para pleno.\n\nExplique em 5 níveis: explicação simples, explicação técnica correta, lacunas comuns, exemplos práticos em código e perguntas de entrevista/revisão ativa.\n\nUse somente as fontes do notebook.`},
  {id:'podcast',category:'Podcast',title:'PROMPT — Podcast',text:`Com base exclusivamente nas fontes deste notebook, crie um roteiro de podcast técnico, didático e aprofundado.\n\nFormato conversa entre dois hosts (júnior e pleno).\nRegras: usar somente fontes, explicar progressivamente, exemplos de código, destacar erros comuns, explicar trade-offs e terminar com checklist prático.`},
  {id:'active-review',category:'Revisão ativa',title:'PROMPT — Revisão ativa',text:`Gere perguntas de revisão ativa sobre este tema.\nQuero 10 conceituais, 10 práticas com código, 5 estilo entrevista técnica e 5 de debugging.\nNão me dê as respostas primeiro.`},
  {id:'blog-post',category:'Post de blog',title:'PROMPT — Post de blog',text:`Quero escrever um post técnico para meu blog pessoal sobre este tema.\nCrie estrutura com título forte, introdução, explicação didática, exemplos ruins e bons, erros comuns, aplicação real, checklist final e 5 perguntas de revisão ativa.\nUse somente as fontes do notebook.`},
  {id:'interview',category:'Entrevista técnica',title:'PROMPT — Entrevista técnica',text:`Com base nas fontes do notebook, simule entrevista técnica sobre [TEMA] para front-end pleno.\nFaça perguntas progressivas, avalie minhas respostas e indique lacunas.`},
  {id:'code-review',category:'Revisão de código',title:'PROMPT — Revisão de código',text:`Analise este código e faça code review focado em legibilidade, bugs, performance, testes e arquitetura front-end.\nSugira melhorias com justificativa e trade-offs.`},
  {id:'acceptance',category:'Critério de aceite',title:'PROMPT — Critério de aceite',text:`Com base no tema, gere critérios de aceite objetivos para validar domínio prático de front-end.\nInclua sinais de pronto, entregas e checklist final.`},
  {id:'readme',category:'Transformar aprendizado em README',title:'PROMPT — Transformar aprendizado em README',text:`Transforme os aprendizados em um README técnico com contexto, decisões, trade-offs, arquitetura, testes, performance e próximos passos.`}
];

const BLOG_POSTS = ROADMAP.map((week) => ({ week: week.week, title: week.post }));
const PODCASTS = ROADMAP.map((week) => ({ week: week.week, theme: week.title, prompt: week.podcast }));
const REVIEW_QUESTIONS = ROADMAP.map((week) => ({ week: week.week, questions: [`Explique o foco da semana ${week.week}.`, `Qual armadilha comum de ${week.axis} você quer evitar?`, `Como aplicar esse conteúdo no seu projeto atual?`] }));

let state = {};

function escapeHTML(text = '') {
  return String(text).replace(/[&<>'"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[m]));
}

function defaultState() {
  return {
    nav: 'dashboard',
    copiedPrompts: 0,
    weeks: Object.fromEntries(ROADMAP.map((w) => [w.week, { status: 'Não iniciado', criteria: Array(w.acceptance.length).fill(false), notes: '' }])),
    notes: [],
    blogPosts: BLOG_POSTS.map((p) => ({ ...p, status: 'Ideia', link: '', observations: '', published: false })),
    podcasts: PODCASTS.map((p) => ({ ...p, status: 'Não gerado', learnings: '' })),
    review: [],
    filters: { axis: 'Todos', status: 'Todos', week: 'Todas', q: '' }
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    state = { ...defaultState(), ...saved };
  } catch {
    state = defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function axisClass(axis) {
  const key = axis.toLowerCase();
  if (key.includes('javascript')) return 'axis-javascript';
  if (key.includes('typescript')) return 'axis-typescript';
  if (key.includes('react') || key.includes('hooks')) return 'axis-react';
  if (key.includes('teste')) return 'axis-testes';
  if (key.includes('performance')) return 'axis-performance';
  if (key.includes('browser')) return 'axis-browser';
  if (key.includes('estado') || key.includes('arquitetura')) return 'axis-arquitetura';
  if (key.includes('projeto')) return 'axis-projeto';
  return '';
}

function getFilteredWeeks() {
  return ROADMAP.filter((w) => {
    const ws = state.weeks[w.week];
    const f = state.filters;
    const text = [w.title, w.axis, w.focus, w.goal, ...w.sources, ...w.study].join(' ').toLowerCase();
    return (f.axis === 'Todos' || w.axis === f.axis)
      && (f.status === 'Todos' || ws.status === f.status)
      && (f.week === 'Todas' || String(w.week) === f.week)
      && (!f.q || text.includes(f.q.toLowerCase()));
  });
}

function updateDashboard() {
  const weeksDone = Object.values(state.weeks).filter((w) => w.status === 'Concluído').length;
  const criteriaDone = Object.values(state.weeks).flatMap((w) => w.criteria).filter(Boolean).length;
  const criteriaTotal = ROADMAP.reduce((acc, w) => acc + w.acceptance.length, 0);
  const currentWeek = ROADMAP.find((w) => state.weeks[w.week].status !== 'Concluído') || ROADMAP[ROADMAP.length - 1];
  const cards = [
    ['Semanas concluídas', weeksDone],
    ['Total de semanas', ROADMAP.length],
    ['Prompts copiados', state.copiedPrompts],
    ['Posts planejados', state.blogPosts.length],
    ['Podcasts planejados', state.podcasts.length],
    ['Critérios concluídos', `${criteriaDone}/${criteriaTotal}`]
  ];
  document.getElementById('dashboard-cards').innerHTML = cards.map(([k,v]) => `<article class="card"><p class="small">${k}</p><h3>${v}</h3></article>`).join('');
  document.getElementById('next-action').innerHTML = `<h3>Próxima ação recomendada</h3><p>Avance na <strong>Semana ${currentWeek.week}</strong>: ${currentWeek.title}.</p><div class="progress-bar"><span style="width:${Math.round((weeksDone/ROADMAP.length)*100)}%"></span></div>`;
  document.getElementById('current-week').innerHTML = `<h3>Semana atual</h3><p><strong>${currentWeek.title}</strong></p><p class="small">${currentWeek.goal}</p>`;
}

function renderRoadmap() {
  const list = document.getElementById('roadmap-list');
  const weeks = getFilteredWeeks();
  if (!weeks.length) {
    list.innerHTML = '<article class="card">Nenhuma semana corresponde aos filtros.</article>';
    return;
  }
  list.innerHTML = weeks.map((w) => {
    const ws = state.weeks[w.week];
    const criteria = w.acceptance.map((item, i) => `<label><input data-action="toggle-criterion" data-week="${w.week}" data-index="${i}" type="checkbox" ${ws.criteria[i] ? 'checked' : ''}/> ${escapeHTML(item)}</label>`).join('<br>');
    return `<article class="card ${axisClass(w.axis)}">
      <div class="week-header"><h3>Semana ${w.week}: ${escapeHTML(w.title)}</h3><span class="badge status-${ws.status}">${ws.status}</span></div>
      <p><strong>Eixo:</strong> ${escapeHTML(w.axis)}</p>
      <p><strong>Foco:</strong> ${escapeHTML(w.focus)}</p>
      <p><strong>Objetivo:</strong> ${escapeHTML(w.goal)}</p>
      <p><strong>Estudar exatamente isto:</strong></p><ul>${w.study.map((s) => `<li>${escapeHTML(s)}</li>`).join('')}</ul>
      <p><strong>Fontes:</strong></p><ul>${w.sources.map((s) => `<li>${escapeHTML(s)}</li>`).join('')}</ul>
      <p><strong>Entrega prática:</strong> ${escapeHTML(w.delivery)}</p>
      <p><strong>Post:</strong> ${escapeHTML(w.post)}</p>
      <p><strong>Podcast:</strong> ${escapeHTML(w.podcast)}</p>
      <hr>
      <p><strong>Critério de aceite</strong></p>${criteria}
      <div class="actions-row">
        <select data-action="week-status" data-week="${w.week}">
          ${['Não iniciado','Em andamento','Concluído'].map((s) => `<option ${ws.status===s?'selected':''}>${s}</option>`).join('')}
        </select>
        <button data-action="finish-week" data-week="${w.week}">Marcar semana como concluída</button>
        <button data-action="copy-prompt" data-text="${escapeHTML(w.podcast)}">Copiar prompt do podcast</button>
        <button data-action="copy-prompt" data-text="${escapeHTML('Crie um plano de estudo aprofundado para: '+w.title)}">Copiar prompt de estudo</button>
      </div>
      <textarea data-action="week-note" data-week="${w.week}" rows="3" placeholder="Anotação da semana">${escapeHTML(ws.notes)}</textarea>
    </article>`;
  }).join('');
}

function renderPrompts() {
  const list = document.getElementById('prompts-list');
  const q = state.filters.q.toLowerCase();
  const prompts = PROMPTS.filter((p)=> !q || (p.title+p.category+p.text).toLowerCase().includes(q));
  list.innerHTML = prompts.map((p) => `<article class="card"><p class="small">${escapeHTML(p.category)}</p><h3>${escapeHTML(p.title)}</h3><textarea data-action="edit-prompt" data-id="${p.id}" rows="8">${escapeHTML(p.text)}</textarea><div class="actions-row"><button data-action="copy-prompt" data-text="${escapeHTML(p.text)}">Copiar</button></div></article>`).join('');
}

function renderNotes() {
  const list = document.getElementById('notes-list');
  const s = document.getElementById('note-search').value.toLowerCase();
  const fw = document.getElementById('note-filter-week').value;
  const fs = document.getElementById('note-filter-status').value;
  const notes = state.notes.filter((n) => (!s || JSON.stringify(n).toLowerCase().includes(s)) && (fw === 'Todas' || String(n.week) === fw) && (fs === 'Todos' || n.status === fs));
  if (!notes.length) {
    list.innerHTML = '<article class="card">Nenhuma anotação encontrada.</article>';
    return;
  }
  list.innerHTML = notes.map((n) => `<article class="card"><h3>${escapeHTML(n.title)}</h3><p class="small">Tema: ${escapeHTML(n.topic)} | Semana: ${n.week} | Status: ${escapeHTML(n.status)} | ${escapeHTML(n.date)}</p><p>${escapeHTML(n.content)}</p><p class="small">Tags: ${escapeHTML(n.tags)}</p><div class="actions-row"><button data-action="edit-note" data-id="${n.id}">Editar</button><button class="btn-danger" data-action="delete-note" data-id="${n.id}">Excluir</button></div></article>`).join('');
}

function renderPosts() {
  const list = document.getElementById('blog-list');
  const f = state.filters;
  const posts = state.blogPosts.filter((p) => (f.week === 'Todas' || String(p.week) === f.week) && (!f.q || JSON.stringify(p).toLowerCase().includes(f.q.toLowerCase())));
  list.innerHTML = posts.map((p, i) => `<article class="card"><h3>Semana ${p.week}: ${escapeHTML(p.title)}</h3><div class="form-grid"><select data-action="post-status" data-index="${i}">${['Ideia','Rascunho','Revisado','Publicado'].map((s)=>`<option ${p.status===s?'selected':''}>${s}</option>`).join('')}</select><input data-action="post-link" data-index="${i}" value="${escapeHTML(p.link)}" placeholder="Link do post"/><textarea data-action="post-observations" data-index="${i}" rows="2" placeholder="Observações">${escapeHTML(p.observations)}</textarea><label><input data-action="post-published" data-index="${i}" type="checkbox" ${p.published?'checked':''}/> Publicado</label></div></article>`).join('');
}

function renderPodcasts() {
  const list = document.getElementById('podcasts-list');
  const f = state.filters;
  const data = state.podcasts.filter((p) => (f.week === 'Todas' || String(p.week) === f.week) && (!f.q || JSON.stringify(p).toLowerCase().includes(f.q.toLowerCase())));
  list.innerHTML = data.map((p, i) => `<article class="card"><h3>Semana ${p.week}: ${escapeHTML(p.theme)}</h3><div class="form-grid"><select data-action="podcast-status" data-index="${i}">${['Não gerado','Gerado','Ouvido','Revisado'].map((s)=>`<option ${p.status===s?'selected':''}>${s}</option>`).join('')}</select><textarea rows="3" readonly>${escapeHTML(p.prompt)}</textarea><button data-action="copy-prompt" data-text="${escapeHTML(p.prompt)}">Copiar prompt do episódio</button><textarea data-action="podcast-learnings" data-index="${i}" rows="3" placeholder="Aprendizados principais">${escapeHTML(p.learnings)}</textarea></div></article>`).join('');
}

function renderReview() {
  const list = document.getElementById('review-list');
  if (!state.review.length) {
    list.innerHTML = '<article class="card">Clique em “Gerar perguntas sugeridas”.</article>';
    return;
  }
  list.innerHTML = state.review.map((r, i) => `<article class="card"><h3>Semana ${r.week}</h3><p>${escapeHTML(r.question)}</p><textarea data-action="review-answer" data-index="${i}" rows="2" placeholder="Sua resposta">${escapeHTML(r.answer||'')}</textarea><textarea data-action="review-correction" data-index="${i}" rows="2" placeholder="Correção/análise">${escapeHTML(r.correction||'')}</textarea><select data-action="review-score" data-index="${i}">${['Errei','Acertei parcial','Acertei'].map((s)=>`<option ${r.score===s?'selected':''}>${s}</option>`).join('')}</select></article>`).join('');
}

async function copyToClipboard(text) {
  await navigator.clipboard.writeText(text);
  state.copiedPrompts += 1;
  saveState();
  updateDashboard();
  showToast('Prompt copiado!');
}

function resetData() {
  if (!confirm('Tem certeza que deseja apagar todos os dados locais?')) return;
  state = defaultState();
  saveState();
  refreshAll();
}

function updateSearchResults() {
  const holder = document.getElementById('search-results-content');
  const q = state.filters.q.trim().toLowerCase();
  if (!q) { document.getElementById('search-results').classList.add('hidden'); return; }
  document.getElementById('search-results').classList.remove('hidden');
  const rows = [];
  ROADMAP.forEach(w=>{ if(JSON.stringify(w).toLowerCase().includes(q)) rows.push(`Semana ${w.week}: ${w.title}`); });
  PROMPTS.forEach(p=>{ if(JSON.stringify(p).toLowerCase().includes(q)) rows.push(`Prompt: ${p.title}`); });
  state.notes.forEach(n=>{ if(JSON.stringify(n).toLowerCase().includes(q)) rows.push(`Nota: ${n.title}`); });
  state.blogPosts.forEach(p=>{ if(JSON.stringify(p).toLowerCase().includes(q)) rows.push(`Post S${p.week}: ${p.title}`); });
  state.podcasts.forEach(p=>{ if(JSON.stringify(p).toLowerCase().includes(q)) rows.push(`Podcast S${p.week}: ${p.theme}`); });
  holder.innerHTML = rows.length ? rows.map((r)=>`<article class="card">${escapeHTML(r)}</article>`).join('') : '<article class="card">Sem resultados.</article>';
}

function setNav(nav) {
  state.nav = nav;
  document.querySelectorAll('.section').forEach((s) => s.classList.add('hidden'));
  document.getElementById(nav).classList.remove('hidden');
  document.querySelectorAll('#main-nav button').forEach((b) => b.classList.toggle('active', b.dataset.nav === nav));
  location.hash = nav;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.style.display = 'block';
  setTimeout(() => (el.style.display = 'none'), 1300);
}

function refreshAll() {
  updateDashboard();
  renderRoadmap();
  renderPrompts();
  renderNotes();
  renderPosts();
  renderPodcasts();
  renderReview();
  updateSearchResults();
}

function setupFilters() {
  const axis = document.getElementById('filter-axis');
  const status = document.getElementById('filter-status');
  const week = document.getElementById('filter-week');
  axis.innerHTML = ['Todos', ...new Set(ROADMAP.map((w) => w.axis))].map((x)=>`<option>${x}</option>`).join('');
  status.innerHTML = ['Todos','Não iniciado','Em andamento','Concluído'].map((x)=>`<option>${x}</option>`).join('');
  week.innerHTML = ['Todas', ...ROADMAP.map((w)=>String(w.week))].map((x)=>`<option>${x}</option>`).join('');

  document.getElementById('note-week').innerHTML = ROADMAP.map((w)=>`<option value="${w.week}">Semana ${w.week}</option>`).join('');
  document.getElementById('note-filter-week').innerHTML = ['Todas', ...ROADMAP.map((w)=>String(w.week))].map((x)=>`<option>${x}</option>`).join('');
  document.getElementById('note-filter-status').innerHTML = ['Todos','Rascunho','Revisar','Consolidado'].map((x)=>`<option>${x}</option>`).join('');

  axis.value = state.filters.axis;
  status.value = state.filters.status;
  week.value = state.filters.week;
}

function setupEvents() {
  document.getElementById('main-nav').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-nav]');
    if (!b) return;
    setNav(b.dataset.nav);
    saveState();
  });

  document.body.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.jump) return setNav(b.dataset.jump);
    if (b.dataset.action === 'finish-week') {
      const week = Number(b.dataset.week);
      state.weeks[week].status = 'Concluído'; saveState(); refreshAll();
    }
    if (b.dataset.action === 'copy-prompt') copyToClipboard(b.dataset.text || '');
    if (b.dataset.action === 'delete-note') {
      state.notes = state.notes.filter((n) => n.id !== b.dataset.id); saveState(); renderNotes();
    }
    if (b.dataset.action === 'edit-note') {
      const n = state.notes.find((x) => x.id === b.dataset.id); if (!n) return;
      ['id','title','topic','week','status','tags','content'].forEach((k)=>{ const el = document.getElementById(`note-${k}`); if(el) el.value = n[k]; });
      setNav('notes');
    }
  });

  document.body.addEventListener('change', (e) => {
    const t = e.target;
    const action = t.dataset.action;
    if (action === 'toggle-criterion') { const w = state.weeks[Number(t.dataset.week)]; w.criteria[Number(t.dataset.index)] = t.checked; }
    if (action === 'week-status') state.weeks[Number(t.dataset.week)].status = t.value;
    if (action === 'week-note') state.weeks[Number(t.dataset.week)].notes = t.value;
    if (action === 'post-status') state.blogPosts[Number(t.dataset.index)].status = t.value;
    if (action === 'post-link') state.blogPosts[Number(t.dataset.index)].link = t.value;
    if (action === 'post-observations') state.blogPosts[Number(t.dataset.index)].observations = t.value;
    if (action === 'post-published') state.blogPosts[Number(t.dataset.index)].published = t.checked;
    if (action === 'podcast-status') state.podcasts[Number(t.dataset.index)].status = t.value;
    if (action === 'podcast-learnings') state.podcasts[Number(t.dataset.index)].learnings = t.value;
    if (action === 'review-answer') state.review[Number(t.dataset.index)].answer = t.value;
    if (action === 'review-correction') state.review[Number(t.dataset.index)].correction = t.value;
    if (action === 'review-score') state.review[Number(t.dataset.index)].score = t.value;
    saveState(); refreshAll();
  });

  document.getElementById('global-search').addEventListener('input', (e) => { state.filters.q = e.target.value; saveState(); refreshAll(); });
  document.getElementById('filter-axis').addEventListener('change', (e) => { state.filters.axis = e.target.value; saveState(); refreshAll(); });
  document.getElementById('filter-status').addEventListener('change', (e) => { state.filters.status = e.target.value; saveState(); refreshAll(); });
  document.getElementById('filter-week').addEventListener('change', (e) => { state.filters.week = e.target.value; saveState(); refreshAll(); });
  document.getElementById('note-search').addEventListener('input', renderNotes);
  document.getElementById('note-filter-week').addEventListener('change', renderNotes);
  document.getElementById('note-filter-status').addEventListener('change', renderNotes);

  document.getElementById('note-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const note = {
      id: document.getElementById('note-id').value || crypto.randomUUID(),
      title: document.getElementById('note-title').value.trim(),
      topic: document.getElementById('note-topic').value.trim(),
      week: Number(document.getElementById('note-week').value),
      status: document.getElementById('note-status').value,
      tags: document.getElementById('note-tags').value.trim(),
      content: document.getElementById('note-content').value.trim(),
      date: new Date().toLocaleString('pt-BR')
    };
    const idx = state.notes.findIndex((n)=>n.id===note.id);
    if (idx >= 0) state.notes[idx] = note; else state.notes.unshift(note);
    e.target.reset();
    saveState(); renderNotes(); showToast('Anotação salva!');
  });

  document.getElementById('generate-review').addEventListener('click', () => {
    state.review = REVIEW_QUESTIONS.flatMap((x) => x.questions.map((q) => ({ week: x.week, question: q, answer: '', correction: '', score: 'Errei' })));
    saveState(); renderReview();
  });

  document.getElementById('export-data').addEventListener('click', () => {
    document.getElementById('export-output').value = JSON.stringify(state, null, 2);
    showToast('Dados exportados no campo abaixo.');
  });

  const modal = document.getElementById('import-modal');
  document.getElementById('open-import').addEventListener('click', () => modal.showModal());
  document.getElementById('confirm-import').addEventListener('click', () => {
    try {
      const incoming = JSON.parse(document.getElementById('import-input').value);
      state = { ...defaultState(), ...incoming };
      saveState();
      modal.close();
      refreshAll();
      showToast('Importação concluída.');
    } catch {
      showToast('JSON inválido.');
    }
  });

  document.getElementById('reset-data').addEventListener('click', resetData);
}

(function init() {
  loadState();
  setupFilters();
  setupEvents();
  refreshAll();
  const nav = location.hash.replace('#', '') || state.nav;
  setNav(['dashboard','roadmap','prompts','notes','blog','podcasts','review','data'].includes(nav) ? nav : 'dashboard');
})();
