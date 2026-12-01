export const profile = {
  name: 'Bruno Neves',
  email: 'brunobneves95@gmail.com',
  github: 'https://github.com/bruno-b-neves',
  linkedin: 'https://www.linkedin.com/in/bruno-barbosa-neves-1b15621ab/',
}

export const projects = [
  {
    slug: 'cpv', title: 'CPV Grupo Educacional', short: 'Um frontend. Duas evoluções.',
    category: 'Experiência profissional', filter: 'profissional', tags: ['Vue.js', 'Nuxt', 'JavaScript', 'Bootstrap'],
    description: 'Do WordPress ao Vue 3: minha atuação na construção e modernização do frontend institucional.',
    summary: 'Atuo no desenvolvimento frontend do CPV desde julho de 2022, com participação na migração do WordPress para Vue.js 2 e na evolução para Vue.js 3 e Nuxt.',
    role: 'Desenvolvimento frontend', period: 'jul/2022 — atual', kind: 'Experiência no CPV',
    problem: 'Evoluir as interfaces institucionais em WordPress para uma aplicação com componentes reutilizáveis e, depois, modernizar a base em Vue 2 e Vue CLI.',
    approach: [
      ['Uma base de componentes', 'Desenvolvimento do frontend em Vue.js 2, com Vue Router para navegação, Vuex para estado e BootstrapVue para os layouts.'],
      ['Evolução da arquitetura', 'Migração de interfaces e componentes para Vue.js 3 e Nuxt, com Bootstrap 5 e Sass/SCSS.'],
      ['Renderização e descoberta', 'Aplicação de SSR e SSG conforme as necessidades das páginas. Implementação de títulos, descrições, URLs canônicas e Open Graph.'],
      ['Experiência em diferentes telas', 'Construção mobile-first, HTML semântico e atenção à acessibilidade e ao carregamento de recursos.'],
    ],
    result: 'Frontend organizado em componentes reutilizáveis, com evolução da stack, estratégias de renderização e SEO técnico. Uma experiência prática que reúne manutenção, implementação e decisões de arquitetura.',
    learning: 'Modernizar uma aplicação exige entender a base existente, preservar suas necessidades e escolher a estratégia de renderização de acordo com cada página.',
    image: null, code: null,
  },
  {
    slug: 'knowledge', title: 'Knowledge', short: 'Conhecimento bem organizado.',
    category: 'Projeto de curso · Cod3r', filter: 'vue', tags: ['Vue.js', 'JavaScript', 'Full stack'], image: '/images/knowledge.webp',
    description: 'Uma base de conhecimento que conecta a interface ao backend para organizar conteúdos.',
    summary: 'Aplicação full stack desenvolvida na formação Web Moderno, da Cod3r, com foco em interface e integração entre frontend e backend.',
    role: 'Implementação durante o curso', period: 'Projeto concluído', kind: 'Estudo prático · Cod3r',
    problem: 'Construir uma aplicação de gerenciamento de conhecimento e entender como suas interfaces se conectam a um backend.',
    approach: [['Interface e componentes', 'Implementação da interface da aplicação em Vue.js e JavaScript, seguindo o projeto da formação.'], ['Integração com backend', 'Prática de comunicação entre as camadas de uma aplicação full stack e organização do conteúdo apresentado na interface.']],
    result: 'Uma aplicação de gerenciamento de conhecimento com frontend e backend integrados. O código está disponível para análise no repositório da formação.',
    learning: 'O projeto conecta a construção de componentes à estrutura de uma aplicação completa. É um trabalho de formação, desenvolvido a partir das aulas da Cod3r.',
    code: 'https://github.com/bruno-b-neves/curso-web-morderno/tree/master/knowledge/versao-inicial/frontend',
  },
  {
    slug: 'tarefas', title: 'Gerenciador de tarefas', short: 'Menos distração. Mais organização.',
    category: 'Projeto de curso · Cod3r', filter: 'vue', tags: ['Vue.js 2', 'JavaScript', 'CSS'], image: '/images/tarefas.webp',
    description: 'Uma aplicação interativa para organizar atividades e acompanhar tarefas do dia a dia.',
    summary: 'Projeto da formação Vue.js 2 — O Guia Completo, da Cod3r. Uma interface dedicada à organização de tarefas e atualização dinâmica de informações.',
    role: 'Implementação durante o curso', period: 'Projeto concluído', kind: 'Estudo prático · Cod3r',
    problem: 'Aplicar os fundamentos de Vue.js em uma interface que permita organizar tarefas e acompanhar as atividades.',
    approach: [['Reatividade na prática', 'Uso de Vue.js 2 e JavaScript para atualizar a interface a partir das interações do usuário.'], ['Uma interface objetiva', 'Construção com HTML e CSS, colocando em prática a organização visual de uma aplicação de tarefas.']],
    result: 'Aplicação interativa de organização de tarefas, com o código publicado junto aos projetos do curso de Vue.js.',
    learning: 'Uma oportunidade de conectar componentes, eventos e reatividade em uma aplicação com um objetivo bem definido.',
    code: 'https://github.com/bruno-b-neves/curso-de-vuejs/tree/main/projeto-02-tarefas',
  },
  {
    slug: 'crud-react', title: 'CRUD com React', short: 'Dados e interface em sintonia.',
    category: 'Projeto de curso · Cod3r', filter: 'react', tags: ['React', 'JavaScript', 'CRUD'], image: '/images/react.webp',
    description: 'Gerenciamento de usuários com operações de cadastro, consulta, edição e exclusão.',
    summary: 'Aplicação de gerenciamento de usuários desenvolvida na formação Web Moderno, da Cod3r, integrando uma interface React ao backend.',
    role: 'Implementação durante o curso', period: 'Projeto concluído', kind: 'Estudo prático · Cod3r',
    problem: 'Entender o fluxo de uma aplicação de gerenciamento de usuários, conectando formulários e listagens a operações no backend.',
    approach: [['Operações CRUD', 'Implementação de uma interface para cadastrar, consultar, atualizar e excluir usuários.'], ['Integração de camadas', 'Estudo da comunicação entre frontend e backend usando React e JavaScript.']],
    result: 'Aplicação de gerenciamento de usuários com operações CRUD e integração com backend. Código disponível no repositório do curso.',
    learning: 'O projeto amplia o repertório em desenvolvimento de interfaces com React, como parte dos estudos complementares à experiência profissional em Vue.',
    code: 'https://github.com/bruno-b-neves/curso-web-morderno/tree/master/REACT/crud/frontend',
  },
]

export const courses = [
  {title: 'Vue.js 2 — O Guia Completo', school: 'Cod3r · Udemy', context: 'Componentes, reatividade, Vue Router e Vuex. Conhecimentos aplicados no frontend do CPV.', link: 'https://github.com/bruno-b-neves/curso-de-vuejs'},
  {title: 'Web Moderno com JavaScript', school: 'Cod3r · Udemy', context: 'Fundamentos de desenvolvimento web e integração frontend e backend em aplicações práticas.', link: 'https://github.com/bruno-b-neves/curso-web-morderno'},
  {title: 'UI Design', school: 'Udemy', context: 'Figma, composição visual, hierarquia, wireframes e prototipação.'},
  {title: 'Responsive Web Design', school: 'freeCodeCamp', context: 'HTML semântico, CSS, acessibilidade e layouts responsivos.'},
]

export const routes = ['/', '/projetos/', '/sobre/', '/curriculo/', ...projects.map(p => `/projetos/${p.slug}/`)]
export function normalizePath(path) { return path === '/' ? '/' : '/' + path.replace(/^\/+|\/+$/g, '') + '/' }
export function getPage(path) {
  const normalized = normalizePath(path)
  if (normalized === '/') return {type:'home', title:'Bruno Neves | Desenvolvedor Frontend · Vue.js e JavaScript', description:'Interfaces responsivas com Vue.js e JavaScript. Conheça a experiência de Bruno Neves no CPV, seus projetos e sua trajetória em desenvolvimento frontend.'}
  if (normalized === '/projetos/') return {type:'projects', title:'Projetos | Bruno Neves · Desenvolvedor Frontend', description:'Explore a experiência profissional no CPV e projetos de estudo em Vue.js, React e JavaScript, com contexto, decisões técnicas e código.'}
  if (normalized === '/sobre/') return {type:'about', title:'Sobre e experiência | Bruno Neves · Frontend', description:'Conheça minha trajetória no CPV, da infraestrutura ao frontend, minha experiência com Vue.js e Nuxt e minha formação em Ciência da Computação.'}
  if (normalized === '/curriculo/') return {type:'resume', title:'Currículo | Bruno Neves · Desenvolvedor Frontend', description:'Resumo profissional de Bruno Neves: experiência em frontend no CPV, Vue.js, JavaScript, Nuxt, Bootstrap e formação em Ciência da Computação.'}
  const project = projects.find(p => normalized === `/projetos/${p.slug}/`)
  if (project) return {type:'detail', project, title:`${project.title} | Projeto · Bruno Neves`, description:project.summary}
  return {type:'404', title:'Página não encontrada | Bruno Neves', description:'Esta página não existe. Explore os projetos de Bruno Neves ou volte à página inicial.'}
}
