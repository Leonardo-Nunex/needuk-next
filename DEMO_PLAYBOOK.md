# Playbook de Demonstracao NeedUK

Este playbook descreve o fluxo completo para apresentar o sistema com a base demo ja cadastrada no Neon.

URL local:

```text
http://localhost:3000
```

Senha padrao para todos os usuarios demo:

```text
Needuk@2026
```

## Visao Geral

O NeedUK conecta tres perfis principais:

- Aluno: constroi perfil, participa de atividades, recebe medalhas, monta curriculo e se candidata a vagas.
- Professor/Gestor: cria e orienta atividades, acompanha alunos, registra observacoes e reconhece competencias.
- Recrutador: publica vagas, acompanha candidaturas, analisa talentos e decide candidatos.

O ciclo ideal de apresentacao e:

1. Professor cria ou acompanha uma atividade academica.
2. Alunos participam, adicionam evidencias e recebem reconhecimentos.
3. O curriculo e o banco de talentos passam a refletir essas experiencias.
4. Recrutador publica uma vaga e visualiza candidatos.
5. Aluno se candidata.
6. Recrutador aceita ou recusa a candidatura.
7. O aluno acompanha o resultado por notificacoes e pelo status da vaga.

## Contas Demo

| Perfil | Email | Papel na demo |
| --- | --- | --- |
| Aluno | `ana.aluna@needuk.demo` | Perfil mais completo para mostrar curriculo, medalhas, atividades e candidaturas |
| Aluno | `bruno.aluno@needuk.demo` | Perfil tecnico, candidato a vaga front-end |
| Aluno | `carla.aluna@needuk.demo` | Perfil de administracao/operacoes, candidata a produto e people analytics |
| Aluno | `diego.aluno@needuk.demo` | Perfil de dados/backend, candidato aceito em people analytics |
| Professor/Gestor | `mariana.professora@needuk.demo` | Professora orientadora de projeto integrador |
| Professor/Gestor | `paulo.professor@needuk.demo` | Coordenador de empregabilidade e feira de talentos |
| Recrutador | `julia.recrutadora@needuk.demo` | Recrutadora da TechNova Solucoes, dona de vagas de tecnologia/produto |
| Recrutador | `renato.recrutador@needuk.demo` | Recrutador da Impacta Consultoria, dono de vagas de dados/consultoria |

## Fluxo Do Aluno

Conta recomendada:

```text
ana.aluna@needuk.demo
```

Objetivo da narrativa:

Mostrar como o aluno transforma experiencias academicas e profissionais em portfolio, curriculo e oportunidades.

Roteiro sugerido:

1. Entrar com `ana.aluna@needuk.demo`.
2. Abrir o dashboard para mostrar a navegacao autenticada.
3. Ir para perfil/curriculo.
4. Mostrar dados academicos:
   - curso: Sistemas de Informacao
   - universidade: Universidade Federal do Ceara
   - periodo: 6
5. Mostrar experiencias:
   - Bolsista de Produto no Needuk Lab
   - Analista de UX na Empresa Junior Tech
6. Ir para atividades.
7. Abrir `App de Carreiras para Alunos`.
8. Mostrar:
   - Ana como lider de produto
   - participantes do projeto
   - observacoes do professor
   - links do prototipo e repositorio
   - medalhas recebidas
9. Ir para vagas.
10. Mostrar vagas abertas e candidaturas da Ana:
    - aceita em Estagio em Desenvolvimento Front-end
    - em analise para Analista Junior de Produto
11. Fechar a narrativa explicando que o aluno sai de uma experiencia academica para um curriculo mais forte e uma candidatura rastreavel.

Pontos importantes para destacar:

- O aluno nao depende apenas de um curriculo estatico.
- Atividades, medalhas e participacoes viram evidencia de competencia.
- O status da candidatura fica visivel.
- O curriculo pode ser usado como ponte para recrutadores.

## Fluxo Do Professor/Gestor

Conta recomendada:

```text
mariana.professora@needuk.demo
```

Objetivo da narrativa:

Mostrar o professor como responsavel por organizar, orientar e validar experiencias dos alunos.

Roteiro sugerido:

1. Entrar com `mariana.professora@needuk.demo`.
2. Abrir atividades.
3. Abrir `App de Carreiras para Alunos`.
4. Mostrar que Mariana criou/orientou a atividade.
5. Mostrar participantes:
   - Ana como lider
   - Bruno como desenvolvedor front-end
   - Carla em pesquisa e operacoes
   - Diego em backend e IA
6. Mostrar observacoes registradas na atividade.
7. Mostrar links do projeto.
8. Mostrar medalhas concedidas:
   - Lideranca para Ana
   - Comunicacao Clara para Carla
9. Trocar para `paulo.professor@needuk.demo`, se quiser mostrar outro contexto.
10. Abrir `Feira de Talentos Needuk 2026`.
11. Mostrar uma atividade em andamento, com professores, alunos e recrutadores no mesmo fluxo.

Pontos importantes para destacar:

- O professor da contexto e confiabilidade para as experiencias dos alunos.
- A atividade funciona como uma vitrine estruturada do trabalho feito.
- Observacoes e medalhas ajudam a traduzir comportamento e competencia.
- O gestor pode aproximar universidade e mercado.

## Fluxo Do Recrutador

Conta recomendada:

```text
julia.recrutadora@needuk.demo
```

Objetivo da narrativa:

Mostrar como a empresa publica vagas, recebe candidatos e usa evidencias do sistema para decidir.

Roteiro sugerido:

1. Entrar com `julia.recrutadora@needuk.demo`.
2. Ir para vagas.
3. Abrir a area de gerenciamento de vagas, se disponivel no menu.
4. Mostrar vagas da TechNova:
   - Estagio em Desenvolvimento Front-end
   - Analista Junior de Produto
5. Abrir uma vaga.
6. Mostrar candidaturas:
   - Ana aceita em front-end
   - Bruno pendente em front-end
   - Ana e Carla pendentes em produto
7. Explicar que o recrutador consegue comparar perfil, curso, experiencias, medalhas e participacoes.
8. Trocar para `renato.recrutador@needuk.demo`, se quiser mostrar outro cenario.
9. Mostrar:
   - Estagio em People Analytics
   - Programa Trainee de Consultoria como rascunho
10. Destacar candidaturas com status diferentes:
    - Diego aceito
    - Carla recusada
    - outras pendentes

Pontos importantes para destacar:

- O recrutador nao ve apenas uma lista fria de candidatos.
- Cada candidatura pode ser analisada junto com atividades, medalhas e curriculo.
- Vagas podem ser abertas, fechadas ou mantidas como rascunho.
- O ciclo de decisao gera rastreabilidade para aluno e empresa.

## Fluxo De Ponta A Ponta Para Apresentacao

Use este roteiro se tiver pouco tempo:

1. Login como professor:
   - `mariana.professora@needuk.demo`
   - Mostrar atividade `App de Carreiras para Alunos`.
   - Destacar participantes, observacoes, links e medalhas.
2. Login como aluno:
   - `ana.aluna@needuk.demo`
   - Mostrar curriculo/perfil, atividades, medalhas e vagas.
   - Destacar que a experiencia do projeto aparece como evidencia.
3. Login como recrutador:
   - `julia.recrutadora@needuk.demo`
   - Mostrar vagas e candidaturas.
   - Explicar como a empresa avalia candidatos com mais contexto.

Mensagem central:

```text
O NeedUK transforma atividades academicas em evidencias de carreira e conecta alunos, professores e recrutadores em um fluxo unico.
```

## Dados Cadastrados Na Base Demo

Resumo atual do seed:

| Entidade | Quantidade |
| --- | ---: |
| Usuarios | 8 |
| Alunos | 4 |
| Professores/Gestores | 2 |
| Recrutadores | 2 |
| Atividades | 3 |
| Participacoes em atividades | 12 |
| Convites | 2 |
| Observacoes | 4 |
| Links de atividades | 4 |
| Medalhas concedidas | 7 |
| Vagas | 4 |
| Candidaturas | 6 |
| Notificacoes | 5 |

## Historias Demo Cadastradas

### App de Carreiras para Alunos

Projeto integrador orientado por Mariana. Ana lidera o produto, Bruno atua em front-end, Carla em pesquisa/operacoes e Diego em backend/IA.

Use para demonstrar:

- criacao e acompanhamento de atividade
- lideranca de aluno
- participacao colaborativa
- observacoes do professor
- links de evidencia
- medalhas por competencia

### Feira de Talentos Needuk 2026

Atividade em andamento coordenada por Paulo, com alunos e recrutadores participantes.

Use para demonstrar:

- aproximacao universidade-empresa
- atividade ainda aberta
- participacao de recrutadores
- notificacoes e acompanhamento

### Desafio de Dados para RH

Atividade criada por Renato com alunos e gestor, focada em dados de recrutamento.

Use para demonstrar:

- empresa propondo desafio real
- aluno liderando solucao tecnica
- resultado conectado a vaga de People Analytics

## Vagas Demo

### TechNova Solucoes

Recrutadora:

```text
julia.recrutadora@needuk.demo
```

Vagas:

- Estagio em Desenvolvimento Front-end
- Analista Junior de Produto

Candidaturas:

- Ana aceita em Front-end
- Bruno pendente em Front-end
- Ana pendente em Produto
- Carla pendente em Produto

### Impacta Consultoria

Recrutador:

```text
renato.recrutador@needuk.demo
```

Vagas:

- Estagio em People Analytics
- Programa Trainee de Consultoria (rascunho)

Candidaturas:

- Diego aceito em People Analytics
- Carla recusada em People Analytics

## Como Recriar A Base Demo

Se precisar resetar ou reexecutar os dados demo:

```bash
node scripts/seed-demo.cjs
```

O script e idempotente: ele atualiza os registros demo em vez de duplicar as entidades principais.

## Checklist Antes Da Apresentacao

1. Subir o servidor:

```bash
npm run dev
```

2. Abrir:

```text
http://localhost:3000
```

3. Testar login com:

```text
ana.aluna@needuk.demo
Needuk@2026
```

4. Conferir telas principais:

- `/dashboard`
- `/activities`
- `/vacancies`
- `/talents`
- `/curriculum`

5. Se alguma tela falhar apos muitas recompilacoes, reiniciar o servidor local.

## Observacoes Para O Pitch

Use frases curtas:

- Para alunos: "Tudo que o aluno faz vira evidencia de carreira."
- Para professores: "O professor valida e organiza experiencias reais."
- Para recrutadores: "A empresa avalia candidatos com contexto, nao so com curriculo frio."
- Para a plataforma: "O valor esta em conectar universidade, talento e oportunidade no mesmo fluxo."
