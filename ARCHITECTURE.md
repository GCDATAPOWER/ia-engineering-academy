# Arquitetura

## Diagnóstico

O repositório estava vazio, sem aplicação ou instruções locais. Node.js 24 e Python 3.12 estavam disponíveis. A primeira entrega usa React, TypeScript e Vite; persistência local não exige backend.

## Estrutura atual

public contém manifest, ícone vetorial e service worker. src/App.tsx contém navegação e interações. src/curriculum.ts mantém o currículo estruturado. src/styles.css contém identidade visual responsiva.

## Decisões

- Currículo separado da apresentação; aulas tipadas em TypeScript.
- Progresso e tentativas locais em localStorage para operação sem conta.
- Service worker cacheia shell e recursos same-origin depois que são carregados.
- Simulador usa entradas explícitas e mostra a regra.
- Nenhum código arbitrário é executado no servidor.
- Sem provedor de IA configurado, não há tutor simulado.

## Limites e riscos

localStorage não sincroniza aparelhos, não tem fila de sincronização e pode ser apagado pelo navegador. A cache inicial só fica disponível depois que recursos foram carregados online. O service worker não implementa seleção ou remoção real de pacotes offline. O progresso não é protegido por autenticação. As aulas são material inicial estruturado; profundidade e exemplos precisam ser revisados antes de marcar domínio pedagógico.

## Próxima arquitetura

Para sincronizar, a PWA manterá uma outbox de eventos com IDs idempotentes e timestamps em IndexedDB. A API FastAPI validará usuário e versão; conflitos de respostas serão apresentados com ambas as versões para decisão explícita. PostgreSQL armazenará tentativas imutáveis. LLMs serão opcionais, atrás de serviço de provedor no backend.
