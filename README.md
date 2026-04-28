# Frontend Growth Repository

Aplicação local (offline-first) feita em **HTML + CSS + JavaScript puro** para organizar estudos e evolução de front-end júnior para pleno.

## Objetivo
Centralizar seu processo de estudo com:
- Roadmap de 12 semanas
- Biblioteca de prompts do NotebookLM
- Anotações pessoais
- Planejamento de posts do blog
- Planejamento de podcasts
- Revisão ativa
- Busca global e filtros
- Persistência em `localStorage`

## Como rodar
1. Baixe/clone este repositório.
2. Abra o arquivo `index.html` no navegador.
3. Pronto: sem build, sem dependências externas, sem servidor obrigatório.

## Funcionalidades
- **Dashboard** com métricas de progresso e próxima ação recomendada
- **Roadmap completo de 12 semanas** com:
  - foco, objetivo, estudo, fontes, entrega, aceites
  - status (`Não iniciado`, `Em andamento`, `Concluído`)
  - check de critérios
  - anotação por semana
  - botões para copiar prompts de estudo/podcast
- **Prompts NotebookLM** em cards editáveis com botão de cópia
- **Anotações (CRUD)**
  - criar, editar, excluir
  - busca por texto
  - filtros por semana/status
- **Posts do Blog**
  - 12 posts pré-cadastrados
  - status, link, observações e publicado
- **Podcasts**
  - episódios por semana
  - status, prompt e aprendizados
- **Revisão ativa**
  - geração local de perguntas por semana
  - resposta, correção e avaliação
- **Dados**
  - exportar JSON
  - importar JSON
  - resetar com confirmação
- **Navegação SPA** por hash:
  - `#dashboard`, `#roadmap`, `#prompts`, `#notes`, `#blog`, `#podcasts`, `#review`, `#data`

## Estrutura de arquivos
```
/
├── index.html
├── styles.css
├── app.js
└── README.md
```

## Uso no celular
- Abra `index.html` no navegador mobile (ou sirva os arquivos localmente).
- O layout é responsivo/mobile-first com adaptação de sidebar para fluxo vertical.

## Exportação e importação
### Exportar
1. Vá em **Dados**.
2. Clique em **Exportar dados**.
3. Copie o JSON exibido.

### Importar
1. Vá em **Dados**.
2. Clique em **Importar dados**.
3. Cole o JSON no modal e confirme.

## Decisões técnicas
- Estado único global (`state`) para simplificar manutenção.
- Persistência com `localStorage` por chave versionada.
- Renderização por funções dedicadas:
  - `loadState`, `saveState`, `updateDashboard`, `renderRoadmap`, `renderPrompts`, `renderNotes`, `renderPosts`, `renderPodcasts`, `renderReview`, `copyToClipboard`, `resetData`.
- `escapeHTML` para evitar quebra de HTML com entradas do usuário.
- Event delegation com `data-action` para reduzir repetição de listeners.

## Limitações atuais
- Não há sincronização em nuvem (dados somente locais).
- Não há integração real com IA/NotebookLM (estrutura pronta para copiar/colar prompts).
- Revisão ativa usa perguntas pré-cadastradas (sem geração dinâmica externa).

## Roadmap futuro
- Temas visuais (claro/escuro)
- Ordenação avançada e relatórios
- Backup automático em arquivo local
- Modo impressão de plano semanal
- Painel de insights por dificuldade e tempo gasto

## Próximos passos sugeridos
1. Começar pela Semana 1 e registrar progresso diário.
2. Gerar podcast e post por semana com os prompts.
3. Fazer exportação semanal para backup do histórico.
