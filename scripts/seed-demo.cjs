require('dotenv/config');

const { PrismaClient } = require('../src/generated/prisma');

const prisma = new PrismaClient();

const PASSWORD = 'Needuk@2026';
const now = new Date();
const daysFromNow = (days) => new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
const daysAgo = (days) => daysFromNow(-days);

const badges = {
  teamwork: {
    badgeId: 'teamwork',
    badgeName: 'Trabalho em Grupo',
    badgeDescription: 'Reconhece quem colabora ativamente com o time e fortalece o espirito de equipe.',
    badgeIcon: '🤝',
    badgeColor: '#6366F1',
    badgeKeywords: ['colaboracao', 'grupo', 'time', 'cooperacao', 'coletivo', 'ajuda'],
  },
  innovator: {
    badgeId: 'innovator',
    badgeName: 'Inovador',
    badgeDescription: 'Premia quem apresenta ideias originais e solucoes criativas para os desafios.',
    badgeIcon: '💡',
    badgeColor: '#10B981',
    badgeKeywords: ['criatividade', 'inovacao', 'ideias', 'original', 'criativo'],
  },
  problemSolver: {
    badgeId: 'problem-solver',
    badgeName: 'Resolve Problemas',
    badgeDescription: 'Valoriza quem identifica problemas e encontra solucoes eficientes.',
    badgeIcon: '🧠',
    badgeColor: '#3B82F6',
    badgeKeywords: ['solucao', 'resolver', 'problema', 'analitico', 'investigativo'],
  },
  communication: {
    badgeId: 'communication',
    badgeName: 'Comunicacao Clara',
    badgeDescription: 'Premia quem compartilha informacoes e feedbacks de forma objetiva.',
    badgeIcon: '🗣️',
    badgeColor: '#F97316',
    badgeKeywords: ['comunicacao', 'feedback', 'clareza', 'explicacao', 'transparencia'],
  },
  leadership: {
    badgeId: 'leadership',
    badgeName: 'Lideranca',
    badgeDescription: 'Reconhece quem inspira, organiza e apoia o time rumo aos objetivos.',
    badgeIcon: '👑',
    badgeColor: '#8B5CF6',
    badgeKeywords: ['lider', 'organizacao', 'inspiracao', 'ajuda', 'conducao'],
  },
  commitment: {
    badgeId: 'commitment',
    badgeName: 'Comprometimento',
    badgeDescription: 'Destaque para quem mantem entregas consistentes e responsabilidade com o time.',
    badgeIcon: '📌',
    badgeColor: '#0EA5E9',
    badgeKeywords: ['responsabilidade', 'entrega', 'consistencia', 'compromisso', 'pontualidade'],
  },
};

const users = [
  {
    id: 'demo-aluno-ana',
    name: 'Ana Beatriz Lima',
    email: 'ana.aluna@needuk.demo',
    userType: 'aluno',
    cpf: '123.456.789-09',
    telefone: '(85) 98888-1001',
    endereco: 'Rua das Flores, 120',
    cidade: 'Fortaleza',
    estado: 'CE',
    cep: '60160-230',
    plan: 'premium',
    curso: 'Sistemas de Informacao',
    universidade: 'Universidade Federal do Ceara',
    periodo: '6',
    aboutMe: 'Estudante de tecnologia com foco em produto, dados e experiencia do usuario. Gosto de transformar problemas reais em solucoes simples de usar.',
    goldMedals: 2,
    silverMedals: 1,
    bronzeMedals: 0,
    experiences: [
      {
        id: 'demo-exp-ana-1',
        company: 'Needuk Lab',
        role: 'Bolsista de Produto',
        details: 'Mapeamento de jornada, entrevistas com usuarios e prototipos para empregabilidade estudantil.',
        startDate: daysAgo(220),
        endDate: null,
      },
      {
        id: 'demo-exp-ana-2',
        company: 'Empresa Junior Tech',
        role: 'Analista de UX',
        details: 'Apoio em discovery, wireframes e testes de usabilidade.',
        startDate: daysAgo(520),
        endDate: daysAgo(260),
      },
    ],
  },
  {
    id: 'demo-aluno-bruno',
    name: 'Bruno Carvalho Souza',
    email: 'bruno.aluno@needuk.demo',
    userType: 'aluno',
    cpf: '987.654.321-00',
    telefone: '(85) 97777-1002',
    endereco: 'Av. Beira Mar, 900',
    cidade: 'Fortaleza',
    estado: 'CE',
    cep: '60165-121',
    plan: 'plus',
    curso: 'Ciencia da Computacao',
    universidade: 'Universidade de Fortaleza',
    periodo: '7',
    aboutMe: 'Desenvolvedor em formacao, com experiencia em React, Node.js e automacao. Busco oportunidades para construir produtos com impacto.',
    goldMedals: 1,
    silverMedals: 2,
    bronzeMedals: 1,
    experiences: [
      {
        id: 'demo-exp-bruno-1',
        company: 'Startup Garage',
        role: 'Desenvolvedor Front-end Junior',
        details: 'Criacao de componentes React, integracao com APIs e manutencao de dashboards.',
        startDate: daysAgo(180),
        endDate: null,
      },
    ],
  },
  {
    id: 'demo-aluno-carla',
    name: 'Carla Mendes Rocha',
    email: 'carla.aluna@needuk.demo',
    userType: 'aluno',
    cpf: '456.789.123-10',
    telefone: '(85) 96666-1003',
    endereco: 'Rua Afonso Celso, 45',
    cidade: 'Fortaleza',
    estado: 'CE',
    cep: '60140-190',
    plan: 'free',
    curso: 'Administracao',
    universidade: 'Centro Universitario Christus',
    periodo: '5',
    aboutMe: 'Perfil analitico e comunicativo, com interesse em processos, recrutamento e indicadores de performance.',
    goldMedals: 0,
    silverMedals: 2,
    bronzeMedals: 2,
    experiences: [
      {
        id: 'demo-exp-carla-1',
        company: 'Consultoria Integrar',
        role: 'Estagiaria de Operacoes',
        details: 'Acompanhamento de indicadores, organizacao de rotinas e suporte a melhoria de processos.',
        startDate: daysAgo(130),
        endDate: null,
      },
    ],
  },
  {
    id: 'demo-aluno-diego',
    name: 'Diego Henrique Alves',
    email: 'diego.aluno@needuk.demo',
    userType: 'aluno',
    cpf: '741.852.963-20',
    telefone: '(85) 95555-1004',
    endereco: 'Rua Monsenhor Bruno, 310',
    cidade: 'Fortaleza',
    estado: 'CE',
    cep: '60115-190',
    plan: 'pro',
    curso: 'Engenharia de Software',
    universidade: 'Universidade Federal do Ceara',
    periodo: '8',
    aboutMe: 'Interesse em backend, arquitetura e IA aplicada. Tenho perfil investigativo e gosto de documentar solucoes.',
    goldMedals: 2,
    silverMedals: 0,
    bronzeMedals: 1,
    experiences: [
      {
        id: 'demo-exp-diego-1',
        company: 'DataLab Academico',
        role: 'Pesquisador de IA Aplicada',
        details: 'Prototipos com modelos de linguagem, avaliacao de prompts e analise de dados educacionais.',
        startDate: daysAgo(300),
        endDate: null,
      },
    ],
  },
  {
    id: 'demo-gestor-mariana',
    name: 'Mariana Torres',
    email: 'mariana.professora@needuk.demo',
    userType: 'gestor',
    cpf: '321.654.987-00',
    telefone: '(85) 98888-2001',
    endereco: 'Campus do Pici, Bloco 910',
    cidade: 'Fortaleza',
    estado: 'CE',
    cep: '60455-760',
    plan: 'pro',
    nomeUniversidade: 'Universidade Federal do Ceara',
    departamento: 'Coordenacao de Projetos Integradores',
    cargoGestor: 'Professora Orientadora',
    aboutMe: 'Professora orientadora de projetos integradores, conectando desafios reais de empresas com times multidisciplinares de alunos.',
    goldMedals: 0,
    silverMedals: 0,
    bronzeMedals: 0,
  },
  {
    id: 'demo-gestor-paulo',
    name: 'Paulo Nogueira',
    email: 'paulo.professor@needuk.demo',
    userType: 'gestor',
    cpf: '159.753.486-20',
    telefone: '(85) 97777-2002',
    endereco: 'Av. Washington Soares, 1321',
    cidade: 'Fortaleza',
    estado: 'CE',
    cep: '60811-905',
    plan: 'premium',
    nomeUniversidade: 'Universidade de Fortaleza',
    departamento: 'Carreiras e Empregabilidade',
    cargoGestor: 'Coordenador de Parcerias',
    aboutMe: 'Gestor de empregabilidade com foco em trilhas de carreira, parcerias corporativas e acompanhamento de estudantes.',
    goldMedals: 0,
    silverMedals: 0,
    bronzeMedals: 0,
  },
  {
    id: 'demo-recrutador-julia',
    name: 'Julia Fernandes',
    email: 'julia.recrutadora@needuk.demo',
    userType: 'recrutador',
    cnpj: '12.345.678/0001-90',
    telefone: '(85) 98888-3001',
    endereco: 'Av. Santos Dumont, 2500',
    cidade: 'Fortaleza',
    estado: 'CE',
    cep: '60150-161',
    plan: 'pro',
    nomeEmpresa: 'TechNova Solucoes',
    cargo: 'Tech Recruiter',
    setor: 'tecnologia',
    aboutMe: 'Recrutadora especializada em talentos junior e estagios de tecnologia para times de produto, dados e engenharia.',
    goldMedals: 0,
    silverMedals: 0,
    bronzeMedals: 0,
  },
  {
    id: 'demo-recrutador-renato',
    name: 'Renato Araujo',
    email: 'renato.recrutador@needuk.demo',
    userType: 'recrutador',
    cnpj: '98.765.432/0001-10',
    telefone: '(85) 97777-3002',
    endereco: 'Rua Barbosa de Freitas, 1800',
    cidade: 'Fortaleza',
    estado: 'CE',
    cep: '60170-021',
    plan: 'premium',
    nomeEmpresa: 'Impacta Consultoria',
    cargo: 'Gerente de Gente e Gestao',
    setor: 'servicos',
    aboutMe: 'Responsavel por programas de estagio, avaliacao de competencias e integracao universidade-empresa.',
    goldMedals: 0,
    silverMedals: 0,
    bronzeMedals: 0,
  },
];

const activities = [
  {
    id: 'demo-activity-app-carreiras',
    title: 'App de Carreiras para Alunos',
    description: 'Projeto integrador para desenhar e validar uma solucao que ajude estudantes a montar portfolio, encontrar vagas e acompanhar candidaturas.',
    status: 'completed',
    startDate: daysAgo(90),
    endDate: daysAgo(15),
    createdBy: 'demo-gestor-mariana',
    leaderId: 'demo-aluno-ana',
    participants: [
      ['demo-aluno-ana', 'Lider de produto'],
      ['demo-aluno-bruno', 'Desenvolvedor front-end'],
      ['demo-aluno-carla', 'Pesquisa e operacoes'],
      ['demo-aluno-diego', 'Backend e IA'],
    ],
    links: [
      ['demo-link-app-figma', 'Prototipo navegavel', 'https://example.com/prototipo-needuk'],
      ['demo-link-app-repo', 'Repositorio do projeto', 'https://github.com/example/needuk-demo'],
    ],
    observations: [
      ['demo-obs-app-1', 'demo-gestor-mariana', 'Time apresentou boa evolucao entre discovery, prototipo e entrega final. Ana conduziu muito bem a priorizacao.'],
      ['demo-obs-app-2', 'demo-aluno-bruno', 'Integramos o fluxo de curriculo com a listagem de vagas e validamos com tres alunos convidados.'],
    ],
  },
  {
    id: 'demo-activity-feira-talentos',
    title: 'Feira de Talentos Needuk 2026',
    description: 'Organizacao de uma feira com recrutadores parceiros, pitch de alunos e apresentacao dos melhores portfolios.',
    status: 'pending',
    startDate: daysAgo(10),
    endDate: daysFromNow(20),
    createdBy: 'demo-gestor-paulo',
    leaderId: 'demo-gestor-paulo',
    participants: [
      ['demo-aluno-ana', 'Pitch de produto'],
      ['demo-aluno-bruno', 'Demo tecnica'],
      ['demo-aluno-carla', 'Relacionamento com empresas'],
      ['demo-recrutador-julia', 'Banca avaliadora'],
      ['demo-recrutador-renato', 'Banca avaliadora'],
    ],
    links: [
      ['demo-link-feira-agenda', 'Agenda da feira', 'https://example.com/agenda-feira-talentos'],
    ],
    observations: [
      ['demo-obs-feira-1', 'demo-gestor-paulo', 'Prioridade da semana: revisar curriculos e confirmar empresas participantes.'],
    ],
  },
  {
    id: 'demo-activity-desafio-dados',
    title: 'Desafio de Dados para RH',
    description: 'Analise de dados anonimizados de recrutamento para gerar indicadores de diversidade, tempo de contratacao e aderencia de candidatos.',
    status: 'completed',
    startDate: daysAgo(150),
    endDate: daysAgo(100),
    createdBy: 'demo-recrutador-renato',
    leaderId: 'demo-aluno-diego',
    participants: [
      ['demo-aluno-diego', 'Ciencia de dados'],
      ['demo-aluno-carla', 'Analise de processos'],
      ['demo-gestor-paulo', 'Mentoria academica'],
    ],
    links: [
      ['demo-link-dados-dashboard', 'Dashboard final', 'https://example.com/dashboard-rh'],
    ],
    observations: [
      ['demo-obs-dados-1', 'demo-recrutador-renato', 'O dashboard sintetizou indicadores importantes para tomada de decisao em recrutamento.'],
    ],
  },
];

const vacancies = [
  {
    id: 'demo-vacancy-frontend',
    recruiterId: 'demo-recrutador-julia',
    title: 'Estagio em Desenvolvimento Front-end',
    description: 'Atuacao em squad de produto criando interfaces em React, consumindo APIs e acompanhando metricas de uso.',
    skills: ['React', 'TypeScript', 'HTML', 'CSS', 'Git'],
    preferredCourses: ['Ciencia da Computacao', 'Sistemas de Informacao', 'Engenharia de Software'],
    keywords: ['frontend', 'react', 'estagio', 'produto'],
    modality: 'hibrido',
    seniority: 'estagio',
    contractType: 'bolsa',
    workload: '30h semanais',
    salaryMin: 140000,
    salaryMax: 180000,
    salaryCurrency: 'BRL',
    benefits: ['Vale transporte', 'Mentoria tecnica', 'Horario flexivel'],
    deadline: daysFromNow(25),
    locationCity: 'Fortaleza',
    locationState: 'CE',
    locationCountry: 'Brasil',
    companyName: 'TechNova Solucoes',
    contactEmail: 'talentos@technova.demo',
    contactPhone: '(85) 98888-3001',
    contactUrl: 'https://example.com/technova-carreiras',
    contactNotes: 'Processo seletivo com desafio tecnico curto e entrevista com lider de produto.',
    status: 'OPEN',
    isDraft: false,
    applications: [
      ['demo-application-frontend-bruno', 'demo-aluno-bruno', 'PENDING', null, null, 'Tenho experiencia com React e dashboards academicos. Gostaria de contribuir com componentes acessiveis.', 'https://portfolio.example.com/bruno'],
      ['demo-application-frontend-ana', 'demo-aluno-ana', 'ACCEPTED', 'demo-recrutador-julia', daysAgo(2), 'Tenho vivencia em produto e UX, alem de base tecnica para colaborar com o time.', 'https://portfolio.example.com/ana'],
    ],
  },
  {
    id: 'demo-vacancy-produto',
    recruiterId: 'demo-recrutador-julia',
    title: 'Analista Junior de Produto',
    description: 'Vaga para apoiar discovery, priorizacao, escrita de historias e acompanhamento de indicadores de produto digital.',
    skills: ['Discovery', 'UX Research', 'Metricas', 'Figma', 'Comunicacao'],
    preferredCourses: ['Sistemas de Informacao', 'Administracao', 'Engenharia de Software'],
    keywords: ['produto', 'ux', 'discovery'],
    modality: 'remoto',
    seniority: 'junior',
    contractType: 'clt',
    workload: '40h semanais',
    salaryMin: 320000,
    salaryMax: 420000,
    salaryCurrency: 'BRL',
    benefits: ['Plano de saude', 'Auxilio home office', 'Cursos pagos'],
    deadline: daysFromNow(40),
    locationCity: null,
    locationState: null,
    locationCountry: 'Brasil',
    companyName: 'TechNova Solucoes',
    contactEmail: 'produto@technova.demo',
    contactPhone: '(85) 98888-3001',
    contactUrl: 'https://example.com/produto-junior',
    contactNotes: 'Portfolio de projetos academicos conta bastante.',
    status: 'OPEN',
    isDraft: false,
    applications: [
      ['demo-application-produto-carla', 'demo-aluno-carla', 'PENDING', null, null, 'Tenho perfil analitico e experiencia em operacoes, com interesse em produto e pesquisa.', 'https://portfolio.example.com/carla'],
      ['demo-application-produto-ana', 'demo-aluno-ana', 'PENDING', null, null, 'Ja conduzi discovery e prototipacao no projeto integrador de carreiras.', 'https://portfolio.example.com/ana'],
    ],
  },
  {
    id: 'demo-vacancy-dados',
    recruiterId: 'demo-recrutador-renato',
    title: 'Estagio em People Analytics',
    description: 'Apoio em analise de indicadores de RH, construcao de paineis e organizacao de bases para tomada de decisao.',
    skills: ['Excel', 'SQL', 'Power BI', 'Comunicacao', 'Analise de Dados'],
    preferredCourses: ['Administracao', 'Ciencia da Computacao', 'Engenharia de Software'],
    keywords: ['rh', 'dados', 'people analytics', 'estagio'],
    modality: 'presencial',
    seniority: 'estagio',
    contractType: 'bolsa',
    workload: '30h semanais',
    salaryMin: 120000,
    salaryMax: 160000,
    salaryCurrency: 'BRL',
    benefits: ['Vale alimentacao', 'Trilha de desenvolvimento', 'Mentoria de carreira'],
    deadline: daysFromNow(18),
    locationCity: 'Fortaleza',
    locationState: 'CE',
    locationCountry: 'Brasil',
    companyName: 'Impacta Consultoria',
    contactEmail: 'rh@impacta.demo',
    contactPhone: '(85) 97777-3002',
    contactUrl: 'https://example.com/impacta-vagas',
    contactNotes: 'Diferencial: ter participado de projetos com dados reais ou simulados.',
    status: 'OPEN',
    isDraft: false,
    applications: [
      ['demo-application-dados-diego', 'demo-aluno-diego', 'ACCEPTED', 'demo-recrutador-renato', daysAgo(4), 'Participei do desafio de dados para RH e desenvolvi dashboard com indicadores de recrutamento.', 'https://portfolio.example.com/diego'],
      ['demo-application-dados-carla', 'demo-aluno-carla', 'REJECTED', 'demo-recrutador-renato', daysAgo(3), 'Tenho interesse em indicadores e melhoria de processos.', 'https://portfolio.example.com/carla'],
    ],
  },
  {
    id: 'demo-vacancy-draft',
    recruiterId: 'demo-recrutador-renato',
    title: 'Programa Trainee de Consultoria',
    description: 'Rascunho de programa trainee para consultoria em processos e transformacao digital.',
    skills: ['Comunicacao', 'Analise de Processos', 'Excel'],
    preferredCourses: ['Administracao', 'Sistemas de Informacao'],
    keywords: ['trainee', 'consultoria', 'processos'],
    modality: 'hibrido',
    seniority: 'junior',
    contractType: 'clt',
    workload: '40h semanais',
    salaryMin: 280000,
    salaryMax: 360000,
    salaryCurrency: 'BRL',
    benefits: ['Plano de carreira'],
    deadline: daysFromNow(60),
    locationCity: 'Fortaleza',
    locationState: 'CE',
    locationCountry: 'Brasil',
    companyName: 'Impacta Consultoria',
    contactEmail: 'trainee@impacta.demo',
    contactPhone: '(85) 97777-3002',
    contactUrl: 'https://example.com/trainee-impacta',
    contactNotes: 'Rascunho para demonstrar gestao de vagas antes da publicacao.',
    status: 'OPEN',
    isDraft: true,
    applications: [],
  },
];

async function upsertUser(user, passwordHash) {
  const { experiences = [], ...data } = user;
  await prisma.user.upsert({
    where: { email: data.email },
    update: data,
    create: {
      ...data,
      emailVerified: true,
    },
  });

  await prisma.account.upsert({
    where: { id: `demo-account-${data.id}` },
    update: {
      accountId: data.id,
      providerId: 'credential',
      userId: data.id,
      password: passwordHash,
    },
    create: {
      id: `demo-account-${data.id}`,
      accountId: data.id,
      providerId: 'credential',
      userId: data.id,
      password: passwordHash,
    },
  });

  for (const experience of experiences) {
    await prisma.experience.upsert({
      where: { id: experience.id },
      update: {
        userId: data.id,
        company: experience.company,
        role: experience.role,
        details: experience.details,
        startDate: experience.startDate,
        endDate: experience.endDate,
      },
      create: {
        ...experience,
        userId: data.id,
      },
    });
  }
}

async function upsertActivity(activity) {
  await prisma.activity.upsert({
    where: { id: activity.id },
    update: {
      title: activity.title,
      description: activity.description,
      status: activity.status,
      startDate: activity.startDate,
      endDate: activity.endDate,
      createdBy: activity.createdBy,
      leaderId: activity.leaderId,
    },
    create: {
      id: activity.id,
      title: activity.title,
      description: activity.description,
      status: activity.status,
      startDate: activity.startDate,
      endDate: activity.endDate,
      createdBy: activity.createdBy,
      leaderId: activity.leaderId,
    },
  });

  for (const [userId, role] of activity.participants) {
    await prisma.activityParticipant.upsert({
      where: { activityId_userId: { activityId: activity.id, userId } },
      update: { role },
      create: { activityId: activity.id, userId, role, joinedAt: daysAgo(80) },
    });
  }

  for (const [id, title, url] of activity.links) {
    await prisma.activityLink.upsert({
      where: { id },
      update: { activityId: activity.id, title, url },
      create: { id, activityId: activity.id, title, url },
    });
  }

  for (const [id, userId, content] of activity.observations) {
    await prisma.activityObservation.upsert({
      where: { id },
      update: { activityId: activity.id, userId, content },
      create: { id, activityId: activity.id, userId, content },
    });
  }
}

async function upsertAward({ activityId, badge, awardedById, awardedToId, note }) {
  await prisma.activityBadgeAward.upsert({
    where: {
      activityId_awardedById_awardedToId_badgeId: {
        activityId,
        awardedById,
        awardedToId,
        badgeId: badge.badgeId,
      },
    },
    update: {
      badgeName: badge.badgeName,
      badgeDescription: badge.badgeDescription,
      badgeIcon: badge.badgeIcon,
      badgeColor: badge.badgeColor,
      badgeKeywords: badge.badgeKeywords,
      note,
    },
    create: {
      activityId,
      awardedById,
      awardedToId,
      note,
      ...badge,
    },
  });
}

async function upsertInvitation({ id, activityId, invitedEmail, invitedBy, status, acceptedBy }) {
  await prisma.activityInvitation.upsert({
    where: { id },
    update: { activityId, invitedEmail, invitedBy, status, acceptedBy },
    create: { id, activityId, invitedEmail, invitedBy, status, acceptedBy },
  });
}

async function upsertVacancy(vacancy) {
  const { applications, ...data } = vacancy;
  await prisma.vacancy.upsert({
    where: { id: data.id },
    update: data,
    create: data,
  });

  for (const [id, applicantId, status, decidedById, decidedAt, coverLetter, portfolioUrl] of applications) {
    await prisma.vacancyApplication.upsert({
      where: { vacancyId_applicantId: { vacancyId: data.id, applicantId } },
      update: {
        status,
        decidedById,
        decidedAt,
        coverLetter,
        portfolioUrl,
        resumeUrl: `https://example.com/curriculos/${applicantId}.pdf`,
        additionalInfo: 'Candidatura criada automaticamente para demonstracao do fluxo completo.',
      },
      create: {
        id,
        vacancyId: data.id,
        applicantId,
        status,
        decidedById,
        decidedAt,
        coverLetter,
        portfolioUrl,
        resumeUrl: `https://example.com/curriculos/${applicantId}.pdf`,
        additionalInfo: 'Candidatura criada automaticamente para demonstracao do fluxo completo.',
      },
    });
  }
}

async function upsertNotification({ id, userId, type, title, message, read = false }) {
  await prisma.notification.upsert({
    where: { id },
    update: {
      userId,
      type,
      title,
      message,
      read,
      readAt: read ? daysAgo(1) : null,
    },
    create: {
      id,
      userId,
      type,
      title,
      message,
      read,
      readAt: read ? daysAgo(1) : null,
    },
  });
}

async function main() {
  const { hashPassword } = await import('better-auth/crypto');
  const passwordHash = await hashPassword(PASSWORD);

  for (const user of users) {
    await upsertUser(user, passwordHash);
  }

  for (const activity of activities) {
    await upsertActivity(activity);
  }

  await upsertInvitation({
    id: 'demo-invite-feira-1',
    activityId: 'demo-activity-feira-talentos',
    invitedEmail: 'parceiro.empresa@demo.com',
    invitedBy: 'demo-gestor-paulo',
    status: 'pending',
    acceptedBy: null,
  });
  await upsertInvitation({
    id: 'demo-invite-app-1',
    activityId: 'demo-activity-app-carreiras',
    invitedEmail: 'bruno.aluno@needuk.demo',
    invitedBy: 'demo-gestor-mariana',
    status: 'accepted',
    acceptedBy: 'demo-aluno-bruno',
  });

  await upsertAward({
    activityId: 'demo-activity-app-carreiras',
    badge: badges.leadership,
    awardedById: 'demo-gestor-mariana',
    awardedToId: 'demo-aluno-ana',
    note: 'Conduziu o time com organizacao e clareza durante todo o projeto.',
  });
  await upsertAward({
    activityId: 'demo-activity-app-carreiras',
    badge: badges.teamwork,
    awardedById: 'demo-aluno-ana',
    awardedToId: 'demo-aluno-bruno',
    note: 'Ajudou o time a entregar componentes reutilizaveis e documentados.',
  });
  await upsertAward({
    activityId: 'demo-activity-app-carreiras',
    badge: badges.communication,
    awardedById: 'demo-gestor-mariana',
    awardedToId: 'demo-aluno-carla',
    note: 'Organizou achados de pesquisa de forma objetiva para o grupo.',
  });
  await upsertAward({
    activityId: 'demo-activity-app-carreiras',
    badge: badges.problemSolver,
    awardedById: 'demo-aluno-bruno',
    awardedToId: 'demo-aluno-diego',
    note: 'Resolveu a integracao de dados do prototipo com muita autonomia.',
  });
  await upsertAward({
    activityId: 'demo-activity-desafio-dados',
    badge: badges.innovator,
    awardedById: 'demo-recrutador-renato',
    awardedToId: 'demo-aluno-diego',
    note: 'Propos uma visualizacao simples para um problema complexo de RH.',
  });
  await upsertAward({
    activityId: 'demo-activity-desafio-dados',
    badge: badges.commitment,
    awardedById: 'demo-gestor-paulo',
    awardedToId: 'demo-aluno-carla',
    note: 'Manteve consistencia nas entregas e no alinhamento com o parceiro.',
  });
  await upsertAward({
    activityId: 'demo-activity-feira-talentos',
    badge: badges.teamwork,
    awardedById: 'demo-gestor-paulo',
    awardedToId: 'demo-aluno-ana',
    note: 'Apoio essencial na preparacao dos pitches dos alunos.',
  });

  for (const vacancy of vacancies) {
    await upsertVacancy(vacancy);
  }

  const notifications = [
    {
      id: 'demo-notification-ana-medal',
      userId: 'demo-aluno-ana',
      type: 'medal',
      title: 'Novo emblema recebido',
      message: 'Voce recebeu o emblema Lideranca no projeto App de Carreiras para Alunos.',
      read: false,
    },
    {
      id: 'demo-notification-bruno-vaga',
      userId: 'demo-aluno-bruno',
      type: 'vacancy_published',
      title: 'Nova vaga compativel',
      message: 'A vaga Estagio em Desenvolvimento Front-end combina com seu perfil.',
      read: true,
    },
    {
      id: 'demo-notification-carla-candidatura',
      userId: 'demo-aluno-carla',
      type: 'application_update',
      title: 'Candidatura em analise',
      message: 'Sua candidatura para Analista Junior de Produto esta em analise.',
      read: false,
    },
    {
      id: 'demo-notification-julia-candidato',
      userId: 'demo-recrutador-julia',
      type: 'application_received',
      title: 'Nova candidatura recebida',
      message: 'Ana Beatriz Lima se candidatou para Analista Junior de Produto.',
      read: false,
    },
    {
      id: 'demo-notification-paulo-feira',
      userId: 'demo-gestor-paulo',
      type: 'activity_update',
      title: 'Feira de Talentos em andamento',
      message: 'Revise os participantes e confirme os recrutadores convidados.',
      read: true,
    },
  ];

  for (const notification of notifications) {
    await upsertNotification(notification);
  }

  const summary = {
    password: PASSWORD,
    users: await prisma.user.count(),
    accounts: await prisma.account.count(),
    activities: await prisma.activity.count(),
    participants: await prisma.activityParticipant.count(),
    invitations: await prisma.activityInvitation.count(),
    observations: await prisma.activityObservation.count(),
    links: await prisma.activityLink.count(),
    badgeAwards: await prisma.activityBadgeAward.count(),
    vacancies: await prisma.vacancy.count(),
    applications: await prisma.vacancyApplication.count(),
    notifications: await prisma.notification.count(),
    demoUsers: users.map((user) => ({
      email: user.email,
      type: user.userType,
      name: user.name,
    })),
  };

  console.log(JSON.stringify(summary, null, 2));
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
