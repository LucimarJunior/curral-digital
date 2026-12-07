# Resultado verificado do CI Tru-Test — 2026-12-07

Revisados AGENTS.md, docs/ESTADO-ATUAL.md, DECISOES.md, REQUISITOS.md, audits/REGISTRO-DE-ERROS.md, relatório CI anterior, parser e testes.

Execução push 47783404434, job 146507578978, SHA 3cde760c4a9f5a60783a408992e5fe0344caa2ad, branch engineering/quality-foundation. Logs consultados diretamente: checkout confirmou SHA; Node 22.23.5, npm 10.9.9; npm ci --ignore-scripts --no-audit --no-fund concluído. Comando node --experimental-strip-types --test tests/trutest-parser.test.mts: TAP 5 testes, 5 aprovados, 0 falhas, 0 ignorados, duração 98.739904 ms. Conclusão do job e workflow: success. Horário registrado no log: 08:46 UTC.

Evidência: https://github.com/LucimarJunior/curral-digital/actions/runs/47783404434/job/146507578978

Cobertura: preservação de IDE/IDV, duplicidade normalizada, peso/data/hora/IDE inválidos, coluna obrigatória ausente, métricas opcionais. Apenas parser puro com dados sintéticos; nenhum acesso ao banco ou deploy pelo workflow revisado. CD-009 parcialmente endereçado, não encerrado: falta CI geral e proteção obrigatória. Não prova importação ponta a ponta, idempotência ou integridade de banco.

Avisos não bloqueantes: actions checkout/setup-node v4 usam runtime Node 20 depreciado (runner força Node 24); dependências npm depreciadas; aviso MODULE_TYPELESS_PACKAGE_JSON. Não alterar package.json globalmente só para silenciar aviso sem avaliar compatibilidade. Investigar atualizações de actions e dependências em etapa própria. Nenhuma alteração funcional ou de produção nesta etapa.
