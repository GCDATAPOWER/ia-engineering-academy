# Modelo de dados proposto

A primeira versão não usa banco remoto: localStorage guarda ia-academy-v1 com tentativas, aulas concluídas, aula atual, minutos e identificadores de conteúdo preparado.

O modelo futuro deve incluir:

- users: identidade e hash de senha; nunca armazenar senha em texto.
- learning_paths, modules, lessons, lesson_sections, concepts: currículo versionado.
- exercises, exercise_attempts: enunciados e histórico imutável de respostas.
- assessments, assessment_results: critérios e resultado por versão.
- learning_progress, study_sessions, review_schedule, flashcards: estado derivado, tempo e repetição espaçada.
- projects, achievements, downloaded_content_metadata, tutor_conversations: projetos, marcos, cache e histórico opcional.

Relacione tentativas ao usuário, exercício e versão do conteúdo. Use UUIDs, timestamps UTC, restrições de integridade e migrações Alembic. Não sobrescreva tentativas antigas ao sincronizar; use event IDs idempotentes e preserve conflitos para revisão explícita.
