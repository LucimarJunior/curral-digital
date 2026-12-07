# Auditoria do curral — 2026-12-07
Referência: baseline df07e93bd8400f976665d42d7976fc49c97d7601, app/dashboard/corral/page.tsx, linhas 772–815. CD-008 confirmado por inspeção estática neste fluxo.

- Pesagem: INSERT em weighings seguido de UPDATE em cattle, sem verificar erro do UPDATE. Pode sobrescrever peso atual mantido pelo trigger, inclusive sob concorrência. Usar RPC existente após verificar assinatura e comportamento.
- Inseminação: UPDATE de dose_count com saldo lido no cliente (linha 796), sem verificar erro, seguido de INSERT de evento (801). Falha no INSERT pode consumir dose sem evento; falha no UPDATE pode registrar evento sem consumir dose; concorrência pode perder decremento. Usar RPC atômica existente, verificar validações e permissões.
- Diagnóstico: intervalo de 28 dias e sequência validados no cliente (731–769), usando inserted_at. Verificar regra de negócio e imposição no servidor; não alterar intervalo sem aprovação.

## Critérios de regressão (ainda não executados)
Em banco isolado com dados sintéticos: (1) duas inseminações concorrentes com uma dose: exatamente uma operação aceita e saldo zero; (2) falha de inserção de evento: saldo intacto; (3) falha de atualização de estoque: nenhum evento; (4) pesagem retroativa não altera peso atual mais recente; (5) repetição de operação não duplica histórico conforme regra de idempotência; (6) acesso cruzado entre fazendas negado; (7) diagnóstico precoce e sequência inválida rejeitados pelo servidor conforme regra aprovada.

CI: API Actions retornou zero execuções para a branch nesta inspeção. Nenhum teste funcional executado; ambiente de banco isolado não confirmado. Nenhuma alteração no aplicativo ou Supabase. Próximo passo: revisar assinaturas RPC e migrações, inventariar demais caminhos de escrita e preparar testes executáveis antes de modificar código.
