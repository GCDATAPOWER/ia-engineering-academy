# API planejada

Não existe API conectada nesta entrega. A aplicação não transmite respostas nem exige conta.

| Método | Caminho futuro | Uso |
|---|---|---|
| GET | /health | Estado da API |
| GET | /v1/modules | Catálogo versionado |
| GET | /v1/modules/{module_id}/lessons | Aulas do módulo |
| POST | /v1/sync/events | Sincronizar eventos idempotentes |
| GET | /v1/progress | Buscar estado consolidado |
| POST | /v1/tutor/messages | Solicitar ajuda contextual |

Rotas autenticadas exigirão autorização por recurso e validação Pydantic. Tutor fica indisponível sem provedor; nenhuma chave de modelo ficará no frontend.
