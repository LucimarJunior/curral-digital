# Registro de erros e riscos
Estados: confirmado por inspeção, hipótese, reproduzido, corrigido, testado. Nenhum item abaixo está corrigido/testado nesta etapa.
| ID | Achado | Prevenção proposta | Estado |
|---|---|---|---|
| CD-001 | Cascatas de exclusão de usuário/fazenda/animal | Política de retenção, RESTRICT onde adequado, exclusão lógica, testes de preservação | Confirmado por metadados |
| CD-002 | RPCs de pesagem/inseminação sem chave explícita de idempotência | Identificador de operação e teste de repetição | Confirmado por código SQL |
| CD-003 | Tru-Test não confronta IDV recebido com cadastro existente | Validar conflito conforme regra de negócio, nunca sobrescrever automaticamente | Confirmado por código SQL |
| CD-004 | Políticas de sanidade/reprodução verificam farm_id; consistência com cattle_id ainda não demonstrada | Inspecionar triggers e testar referências cruzadas | Hipótese de vulnerabilidade |
| CD-005 | Divergência entre migrações e banco real | Baseline de esquema sanitizado e teste de migração limpa | Confirmado por inventário |
| CD-006 | Três constraints UNIQUE equivalentes de IDV | Mapear dependências antes de limpeza | Confirmado por metadados |
| CD-007 | cattle_weighings vazia, sem políticas | Mapear referências antes de remoção | Confirmado por consultas |
| CD-008 | Fallbacks de gravação potencialmente não atômicos | Revisar frontend e remover apenas após testes | Pendente de revisão de código |
| CD-009 | CI existente limitado a caminhos Tru-Test | CI geral e regressões | Confirmado por workflow |
| CD-010 | Consulta de auditoria usou coluna inexistente em pg_tables | Usar pg_class.relforcerowsecurity; validar catálogo antes de instruir | Corrigido na consulta, execução confirmada pelo proprietário |
