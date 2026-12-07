# Auditoria estática — genealogia e importação — 2026-12-07

Fonte: app/dashboard/herd/page.tsx na branch engineering/quality-foundation, linhas 155–156, 494–533, 593–616, 687–739 e 891–938. AGENTS.md, decisões, requisitos e registro de erros consultados. CI: API retornou total_count=0 para a branch.

## CD-011 — Identificador parental inconsistente
lookupParent aceita IDE ou IDV e apenas atualiza parentMatch; cadastro grava o texto original em mother_id/father_id. A árvore e busca de descendentes consultam IDV exclusivamente. Assim, se IDE difere do IDV, uma busca bem-sucedida pode resultar em vínculo não resolvido e contornar a checagem de desmame. O cadastro não exige parentMatch válido. Confirmado por inspeção, não reproduzido no banco. Não assumir que pais externos sejam proibidos: definir representação explícita antes de alterar. Prevenção: resolver identificador inequívoco, persistir referência canônica, tratar ambiguidade e erros, verificar sexo/fazenda e ciclos conforme regra aprovada; migrar somente após inventário.

## CD-012 — Importação geral parcialmente gravada
Linhas 908–933: INSERT cattle seguido de INSERT weighings separado; se segundo falhar, catch contabiliza erro mas não desfaz primeiro. Retry pode encontrar duplicidade e deixar pesagem ausente. Confirmado por inspeção; não confundir com importação Tru-Test. Prevenção: comparar contrato da RPC import_cattle_batch com todos os campos existentes (inclusive genealogia), preservar semântica de importação e usar transação por linha ou lote conforme contrato.

## Regressões propostas (não executadas)
1. Mãe com IDV M-001 e IDE 900000000000001: cadastrar filho via cada identificador; mesma genealogia e descendência.
2. Mãe com filho não desmamado: repetir cadastro por IDE e IDV; mesma decisão.
3. Identificador ambíguo entre IDE de um animal e IDV de outro: não vincular silenciosamente.
4. Pai/mãe inexistente, sexo incompatível, outra fazenda e autorreferência: aplicar regra de negócio aprovada sem vínculo incorreto.
5. Importação com falha injetada na pesagem: nenhum animal parcialmente criado; retry cria exatamente um animal e uma pesagem.
6. Importação simultânea com mesmos identificadores: nenhuma duplicidade, resultado explícito.

Sem ambiente isolado confirmado; nenhum teste de escrita, alteração de produção ou correção funcional nesta etapa. Não modificar regra de desmame nem representação de pais externos sem decisão do proprietário.
