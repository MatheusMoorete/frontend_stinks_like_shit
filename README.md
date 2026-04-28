# Frontend Growth Repository

Versão simplificada, inspirada na ideia de roadmap visual (estilo roadmap.sh), mas com foco em estudo pessoal.

## Objetivo
Ter um roadmap de 12 semanas onde você clica em cada caixa e vê:
- o que estudar naquela semana;
- observações pessoais (salvas localmente);
- prompts editáveis para usar no NotebookLM;
- status da semana.

## Como usar
1. Abra `index.html` no navegador.
2. Clique em qualquer semana do roadmap.
3. Preencha suas observações e ajuste os prompts.
4. Copie os prompts com um clique.

## Funcionalidades
- Interface simples e limpa (sem framework, sem build step)
- Roadmap com 12 caixas clicáveis
- Painel lateral com detalhes da semana
- Status por semana: Não iniciado / Em andamento / Concluído
- Área de observações por semana
- Prompt de estudo e prompt de podcast (editáveis)
- Contador de semanas concluídas e prompts copiados
- Persistência local via `localStorage`

## Estrutura
- `index.html` → estrutura da página
- `styles.css` → visual dark e responsivo
- `app.js` → dados das 12 semanas + comportamento
- `README.md` → documentação

## Limitações
- Não há integração direta com APIs externas
- Não gera conteúdo por IA automaticamente (apenas organiza/copia prompts)
- Sem autenticação/sincronização em nuvem

## Próximo passo sugerido
Adicionar botão de exportar/importar JSON para backup do progresso.
