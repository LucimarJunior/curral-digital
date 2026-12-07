# Fazenda experimental — plano de regressão
Status: planejado, não executado. Nunca utilizar Supabase de produção, inclusive via Preview. Confirmar isolamento e usar dados sintéticos.
Fixture proposta: 200 animais (80 matrizes, 50 garrotes, 40 novilhas, 25 bezerros, 5 touros), 20 piquetes, 8 lotes, 4 pastagens. Criar também segundo proprietário/fazenda para isolamento. Começar com fixtures mínimas antes da carga completa.
## Cenários
- Cadastro: fazendas, animais individual/coletivo, IDE/IDV, duplicidades, busca eletrônica, Tru-Test.
- Pesagem: inicial, sucessiva, retroativa, GMD/GPV/classificação, correção, reimportação, sincronização do peso atual, peso inválido.
- Sanidade: medicação de entrada, vacinação, vermifugação, dosagem por peso, histórico, carência.
- Manejo: pastos, piquetes, lotes, transferências, lotação.
- Genealogia: mãe/pai, vínculo bezerro, ciclos, sexo dos progenitores.
- Reprodução: sêmen, IATF, inseminação, diagnóstico positivo/negativo, repetição, prenhez, aborto, nascimento, peso ao nascer, cadastro do bezerro, histórico da matriz; rejeitar inseminação de macho.
- Segurança: isolamento entre usuários e fazendas, exclusões, falhas de conexão, concorrência, duplicidade, backup/restauração isolados, responsividade móvel.
## Aceitação
Para cada cenário registrar requisito, fixture, passos, resultado esperado/observado, comando, evidência, commit e status. Funcionalidade ausente é requisito pendente, não teste aprovado. Cada defeito confirmado deve ter ID no registro de erros, reprodução, correção e teste de regressão. Não declarar sucesso sem execução. Não realizar merge ou migração de produção sem aprovação.
