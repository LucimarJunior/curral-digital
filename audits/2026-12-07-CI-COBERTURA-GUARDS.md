# Auditoria 2026-12-07 — cobertura CI

O run 47822412766, commit 2966f24e009fa2790df12015584c80bb9731136b, consta como success. Contudo `.github/workflows/quality-foundation-parser.yml` executa explicitamente apenas `tests/trutest-parser.test.mts`; não executa `tests/write-path-guards.test.mts` acrescentado nesse commit. O resultado verde não demonstra aprovação dos guards CD-008/CD-012. Evidência: https://github.com/LucimarJunior/curral-digital/actions/runs/47822412766

Prevenção: criar job diagnóstico separado para guards, revisar cada expressão contra código real, executar e registrar falhas antes de corrigir; não confundir sucesso do parser com aprovação global. Não tornar testes ainda não validados obrigatórios sem revisão.

Parser: `Number(weightRaw.replace(',', '.'))` aceita hexadecimal (por exemplo 0x12c = 300); `optionalNumber` também aceita essa notação. Trata-se de hipótese de formato inválido, não de defeito confirmado contra especificação do equipamento. Preservar decimais e ganhos negativos. Nenhuma mudança de regra de negócio nesta etapa.

Revisados AGENTS.md, docs/DECISOES.md, docs/REQUISITOS.md, docs/ESTADO-ATUAL.md, audits/REGISTRO-DE-ERROS.md, parser, testes e workflow. Sem acesso ou escrita no banco; sem execução nova de testes nesta etapa.
