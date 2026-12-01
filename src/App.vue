<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { courses, getPage, normalizePath, profile, projects } from './content.js'
import Icon from './components/Icon.vue'
import ProjectVisual from './components/ProjectVisual.vue'

const props = defineProps({ path: { type: String, default: '/' } })
const page = computed(() => getPage(props.path))
const menuOpen = ref(false)
const filter = ref('todos')
const copied = ref(false)
let copyTimer
const filteredProjects = computed(() => projects.filter(p => filter.value === 'todos' || p.filter === filter.value))
const project = computed(() => page.value.project)
const projectLink = p => `/projetos/${p.slug}/`
const isCurrent = value => normalizePath(props.path) === value
const contactHref = computed(() => ['resume','404'].includes(page.value.type) ? '/#contato' : '#contato')
const filters = [{id:'todos',label:'Todos os projetos'}, {id:'profissional',label:'Experiência profissional'}, {id:'vue',label:'Vue.js'}, {id:'react',label:'React'}]
async function copyEmail() {
  try { await navigator.clipboard.writeText(profile.email); copied.value = true; clearTimeout(copyTimer); copyTimer = setTimeout(() => copied.value = false, 3000) }
  catch { window.location.href = `mailto:${profile.email}` }
}
function closeOnEscape(event) {
  if (event.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false
    document.querySelector('.menu-toggle')?.focus()
  }
}
function printResume() { window.print() }
onMounted(() => document.addEventListener('keydown', closeOnEscape))
onUnmounted(() => { document.removeEventListener('keydown', closeOnEscape); clearTimeout(copyTimer) })
</script>

<template>
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <header class="site-header" :class="{'menu-is-open':menuOpen}">
    <div class="container nav-shell">
      <a class="brand" href="/" aria-label="Bruno Neves, início"><span class="brand-mark">bn<span>.</span></span><span class="brand-name">bruno neves<span>DESENVOLVEDOR FRONTEND</span></span></a>
      <button class="menu-toggle" type="button" :aria-expanded="menuOpen" aria-controls="main-nav" @click="menuOpen = !menuOpen">{{ menuOpen ? 'Fechar' : 'Menu' }}<span :class="{'is-open':menuOpen}"><i></i><i></i></span></button>
      <nav id="main-nav" class="main-nav" :class="{'is-open':menuOpen}" aria-label="Navegação principal">
        <a href="/projetos/" :aria-current="isCurrent('/projetos/') ? 'page' : undefined" @click="menuOpen=false">Projetos</a>
        <a href="/sobre/" :aria-current="isCurrent('/sobre/') ? 'page' : undefined" @click="menuOpen=false">Sobre mim</a>
        <a href="/curriculo/" :aria-current="isCurrent('/curriculo/') ? 'page' : undefined" @click="menuOpen=false">Currículo</a>
        <a :href="contactHref" class="nav-contact" @click="menuOpen=false">Vamos conversar <Icon name="mail" /></a>
      </nav>
    </div>
  </header>

  <main id="conteudo" tabindex="-1">
    <template v-if="page.type === 'home'">
      <section class="hero container" aria-labelledby="hero-title">
        <div class="row align-items-center g-5">
          <div class="col-lg-7 hero-copy">
            <p class="availability"><span></span> Disponível para oportunidades</p>
            <p class="intro-line">Olá, eu sou Bruno Neves.</p>
            <h1 id="hero-title">Bom design.<br>Código bem feito.<br><span>Experiências reais.</span></h1>
            <p class="hero-description">Transformo ideias em interfaces claras, responsivas e feitas para pessoas. Meu foco é frontend, com <strong>Vue.js e JavaScript.</strong></p>
            <div class="hero-actions"><a class="button button-primary" href="#projetos">Explore meus projetos</a><a class="text-link" href="/sobre/">Conheça minha trajetória</a></div>
            <div class="hero-footnote"><span class="tiny-portrait"><img src="/images/bruno.webp" alt="" width="40" height="40" decoding="async"></span><span>Frontend no CPV Grupo Educacional<br><strong>Da interface à evolução da aplicação.</strong></span></div>
          </div>
          <div class="col-lg-5 hero-art" aria-label="Prévia de um projeto desenvolvido em Vue.js">
            <div class="hero-art-label"><span class="mono">DESIGN EM CÓDIGO</span><Icon name="code" /></div>
            <div class="hero-grid"></div>
            <div class="hero-browser"><ProjectVisual :project="projects[1]" hero /></div>
            <div class="floating-label label-vue"><span class="vue-symbol">V</span> Vue.js <span class="label-divider"></span><span>Interfaces vivas</span></div>
            <div class="floating-label label-responsive"><Icon name="mobile" /><span>Do mobile ao desktop.<br><strong>Cada detalhe importa.</strong></span><span class="mini-check"><Icon name="check" /></span></div>
            <div class="art-bottom"><span class="mono">PENSADO PARA PESSOAS.</span><span class="mono">CONSTRUÍDO COM CUIDADO.</span></div>
          </div>
        </div>
      </section>
      <div class="tech-strip"><div class="container tech-strip-inner"><span class="tech-strip-label">MINHA BASE DE TRABALHO</span><span>Vue.js</span><span>JavaScript</span><span>HTML & CSS</span><span>Bootstrap</span><span>Figma</span><span class="tech-strip-note">Design e desenvolvimento, juntos.</span></div></div>
      <section id="projetos" class="section-space container" aria-labelledby="projects-heading">
        <div class="section-heading"><div><p class="eyebrow">DA IDEIA À INTERFACE</p><h2 id="projects-heading">Trabalho que fala<br><span class="muted-heading">por mim.</span></h2></div><div class="section-heading-aside"><p>Experiência profissional e estudos.<br>Contexto, escolhas e código para explorar.</p><a class="text-link" href="/projetos/">Ver todos os projetos</a></div></div>
        <article class="featured-project">
          <a :href="projectLink(projects[0])" class="featured-visual" aria-label="Conhecer minha atuação no CPV"><ProjectVisual :project="projects[0]" /></a>
          <div class="featured-copy"><p class="eyebrow">EXPERIÊNCIA PROFISSIONAL</p><h3>{{ projects[0].short }}</h3><p>{{ projects[0].description }}</p><ul class="tags" aria-label="Tecnologias do CPV"><li v-for="tag in projects[0].tags" :key="tag">{{tag}}</li></ul><a class="text-link" :href="projectLink(projects[0])">Conheça minha atuação</a><div class="featured-client"><span class="client-symbol">cpv</span><span>CPV Grupo Educacional<br><small>Desenvolvimento frontend</small></span></div></div>
        </article>
        <div class="row g-4 mt-2"><article v-for="p in projects.slice(1,3)" :key="p.slug" class="col-md-6 project-card"><a :href="projectLink(p)" class="project-image-link" :aria-label="`Conhecer o projeto ${p.title}`"><ProjectVisual :project="p" /></a><div class="project-card-heading"><div><p class="project-kind">{{ p.category }}</p><h3><a :href="projectLink(p)">{{p.title}}</a></h3></div><span class="project-mini-icon"><Icon name="code" /></span></div><p>{{p.description}}</p><ul class="tags" :aria-label="`Tecnologias de ${p.title}`"><li v-for="tag in p.tags" :key="tag">{{tag}}</li></ul></article></div>
      </section>
      <section class="about-band"><div class="container"><div class="row g-5 align-items-center"><div class="col-lg-5"><p class="eyebrow">ALÉM DAS LINHAS DE CÓDIGO</p><h2>Curioso por natureza.<br><span class="muted-heading">Frontend por escolha.</span></h2><a class="text-link" href="/sobre/">Mais sobre mim</a></div><div class="col-lg-7 about-band-copy"><p>Minha trajetória no CPV começou na infraestrutura de TI. Encontrei no frontend o ponto de encontro entre <strong>lógica, design e a experiência de quem usa.</strong></p><p>Hoje, desenvolvo e evoluo interfaces institucionais. Curso Ciência da Computação na UNIP e sigo transformando aprendizado em prática.</p><div class="principles"><span><Icon name="mobile" /> Mobile first</span><span><Icon name="layers" /> Componentes reutilizáveis</span><span><Icon name="globe" /> Web acessível</span></div></div></div></div></section>
    </template>

    <template v-else-if="page.type === 'projects'">
      <section class="container inner-intro"><p class="eyebrow">PORTFÓLIO SELECIONADO</p><h1>Ideias em prática.<br><span class="muted-heading">Código com contexto.</span></h1><p class="lead-text">O que desenvolvi, como participei e o que aprendi. Conheça minha experiência profissional e os projetos que fazem parte da minha formação.</p></section>
      <section class="container project-index" aria-label="Seleção de projetos"><div class="filter-bar" role="group" aria-label="Filtrar projetos"><button v-for="item in filters" :key="item.id" :aria-pressed="filter===item.id" @click="filter=item.id">{{item.label}}</button></div><p class="filter-result" aria-live="polite">{{filteredProjects.length}} {{filteredProjects.length === 1 ? 'projeto selecionado' : 'projetos selecionados'}}</p><div class="row g-4"><article class="col-md-6 project-card" v-for="p in filteredProjects" :key="p.slug"><a class="project-image-link" :href="projectLink(p)" :aria-label="`Conhecer ${p.title}`"><ProjectVisual :project="p" /></a><p class="project-kind">{{p.category}}</p><h2><a :href="projectLink(p)">{{p.title}}</a></h2><p>{{p.description}}</p><ul class="tags" :aria-label="`Tecnologias de ${p.title}`"><li v-for="tag in p.tags" :key="tag">{{tag}}</li></ul><a :href="projectLink(p)" class="text-link">Explorar projeto</a></article></div><div class="study-note"><Icon name="github" /><div><h2>O aprendizado continua.</h2><p>Exercícios, estudos acadêmicos e experiências com outras tecnologias estão no meu GitHub.</p></div><a class="button button-outline" :href="profile.github" target="_blank" rel="noopener noreferrer">Explorar GitHub <Icon name="github" /></a></div></section>
    </template>

    <template v-else-if="page.type === 'detail'">
      <article class="container case-study"><nav class="breadcrumbs" aria-label="Localização"><a href="/projetos/">Projetos</a><span>/</span><span aria-current="page">{{project.title}}</span></nav><p class="eyebrow">{{project.kind}}</p><h1>{{project.title}}<span>{{project.short}}</span></h1><p class="lead-text">{{project.summary}}</p><dl class="case-meta"><div><dt>Minha participação</dt><dd>{{project.role}}</dd></div><div><dt>Período / situação</dt><dd>{{project.period}}</dd></div><div><dt>Tecnologias</dt><dd>{{project.tags.join(' · ')}}</dd></div></dl><ProjectVisual :project="project" /><div class="row g-5 case-body"><aside class="col-lg-3"><p class="eyebrow">NESTE PROJETO</p><nav aria-label="Seções do projeto"><a href="#desafio">O desafio</a><a href="#implementacao">Minha atuação</a><a href="#resultado">A entrega</a><a href="#aprendizado">O aprendizado</a></nav><a v-if="project.code" class="button button-outline" :href="project.code" target="_blank" rel="noopener noreferrer">Ver código <Icon name="github" /></a></aside><div class="col-lg-8 offset-lg-1"><section id="desafio"><p class="eyebrow">O PONTO DE PARTIDA</p><h2>O desafio.</h2><p>{{project.problem}}</p></section><section id="implementacao"><p class="eyebrow">ESCOLHAS E IMPLEMENTAÇÃO</p><h2>Minha atuação.</h2><div v-for="[title, text] in project.approach" :key="title" class="approach-item"><Icon name="check" /><div><h3>{{title}}</h3><p>{{text}}</p></div></div></section><section id="resultado"><p class="eyebrow">DO CÓDIGO À PRÁTICA</p><h2>A entrega.</h2><p>{{project.result}}</p></section><section id="aprendizado" class="learning-box"><Icon name="code" /><h2>O que levo deste projeto.</h2><p>{{project.learning}}</p></section></div></div><div class="case-bottom"><p>Explore outras interfaces e experiências.</p><a class="button button-outline" href="/projetos/">Voltar aos projetos</a></div></article>
    </template>

    <template v-else-if="page.type === 'about'">
      <section class="container inner-intro about-intro"><div class="row g-5 align-items-center"><div class="col-lg-8"><p class="eyebrow">PESSOA ANTES DO CÓDIGO</p><h1>Prazer, Bruno.<br><span class="muted-heading">Vamos construir algo?</span></h1><p class="lead-text">Desenvolvedor frontend com foco em Vue.js e JavaScript. Gosto de entender o problema, organizar as ideias e transformar o design em uma experiência que funciona.</p><div class="hero-actions"><a class="button button-primary" :href="contactHref">Vamos conversar</a><a class="text-link" href="/curriculo/">Ver currículo</a></div></div><div class="col-lg-4 portrait-frame"><img src="/images/bruno.webp" alt="Bruno Neves, desenvolvedor frontend" width="502" height="497" decoding="async" fetchpriority="high"><span>Bruno Neves · Frontend Developer</span></div></div></section>
      <section class="container section-space trajectory"><div class="row g-5"><div class="col-lg-4"><p class="eyebrow">EXPERIÊNCIA DE VERDADE</p><h2>Uma trajetória.<br><span class="muted-heading">Muitas evoluções.</span></h2><p>CPV Grupo Educacional<br><span class="text-muted-custom">Na empresa desde março de 2021.</span></p></div><div class="col-lg-8 timeline"><article><span class="timeline-date">JUL/2022 — ATUAL</span><h3>Desenvolvedor Front End</h3><p>Desenvolvimento e manutenção do frontend institucional. Participação na migração de WordPress para Vue.js 2 e na evolução para Vue.js 3 e Nuxt, com componentes reutilizáveis, interfaces responsivas, SSR, SSG e SEO técnico. Consumo de APIs REST disponibilizadas pela equipe de backend.</p><ul class="tags"><li>Vue.js</li><li>Nuxt</li><li>JavaScript</li><li>Bootstrap</li></ul></article><article><span class="timeline-date">JAN/2022 — JUL/2022</span><h3>Desenvolvedor WordPress</h3><p>Criação e manutenção de páginas institucionais com HTML, CSS e JavaScript; ajustes de temas e plugins, responsividade e SEO on-page.</p></article><article><span class="timeline-date">MAR/2021 — JAN/2022</span><h3>Técnico de Informática</h3><p>Suporte presencial e remoto, manutenção de computadores e periféricos e apoio a redes e plataformas educacionais.</p></article><a class="text-link" href="/projetos/cpv/">Conheça minha atuação no CPV</a></div></div></section>
      <section class="about-band"><div class="container"><p class="eyebrow">TECNOLOGIA COM PROPÓSITO</p><h2>O que uso.<br><span class="muted-heading">E onde faz sentido.</span></h2><div class="row g-4 skills-grid"><div class="col-md-4"><Icon name="code" /><h3>Construir interfaces</h3><p>Vue.js, JavaScript, HTML e CSS na construção de componentes, navegação e interações.</p></div><div class="col-md-4"><Icon name="mobile" /><h3>Cuidar da experiência</h3><p>Bootstrap, Sass e Figma para conectar layouts responsivos, hierarquia visual e implementação.</p></div><div class="col-md-4"><Icon name="globe" /><h3>Pensar na entrega</h3><p>Nuxt, SSR, SSG e SEO técnico aplicados à evolução do frontend institucional do CPV.</p></div></div></div></section>
      <section class="container section-space education"><div class="section-heading"><div><p class="eyebrow">APRENDER. APLICAR. EVOLUIR.</p><h2>A base continua<br><span class="muted-heading">em construção.</span></h2></div><p class="section-heading-aside">Formação conectada ao que<br>construo todos os dias.</p></div><article class="degree"><span class="degree-symbol"><Icon name="layers" /></span><div><p class="eyebrow">GRADUAÇÃO EM ANDAMENTO</p><h3>Ciência da Computação</h3><p>Universidade Paulista · UNIP<br>Agosto de 2025 — atual</p></div></article><div class="course-list"><details v-for="course in courses" :key="course.title"><summary><span><strong>{{course.title}}</strong><small>{{course.school}}</small></span><Icon name="plus" /></summary><div class="course-content"><p>{{course.context}}</p><a v-if="course.link" class="text-link" :href="course.link" target="_blank" rel="noopener noreferrer">Ver estudos no GitHub</a></div></details></div><p class="education-note">Também estudo fundamentos de JavaScript e desenvolvimento backend com Java e Spring Boot. Meu foco profissional permanece no frontend.</p></section>
    </template>

    <template v-else-if="page.type === 'resume'">
      <section class="container resume-page"><div class="resume-toolbar"><p>Uma visão objetiva da minha experiência.</p><button class="button button-primary" @click="printResume">Imprimir / salvar PDF <Icon name="print" /></button></div><article class="resume-paper"><header><h1>Bruno Neves</h1><p class="resume-role">Desenvolvedor Frontend · Vue.js e JavaScript</p><p>Brasil · {{profile.email}}</p><p class="resume-links"><a :href="profile.github">github.com/bruno-b-neves</a><a :href="profile.linkedin">linkedin.com/in/bruno-barbosa-neves-1b15621ab</a></p></header><section><h2>Perfil profissional</h2><p>Desenvolvedor frontend no CPV desde julho de 2022. Experiência na migração de WordPress para Vue.js 2 e na evolução para Vue.js 3 e Nuxt. Atuação com componentes reutilizáveis, interfaces responsivas, estratégias de renderização e SEO técnico.</p></section><section><h2>Experiência</h2><h3>CPV Grupo Educacional</h3><p>Na empresa desde março de 2021 · Frontend desde julho de 2022</p><ul><li><strong>Jul/2022 — atual · Desenvolvedor Front End:</strong> desenvolvimento e manutenção do frontend institucional com Vue.js, Nuxt e JavaScript. Participação na migração de WordPress para Vue 2 e na evolução para Vue 3 e Nuxt, com componentes reutilizáveis, responsividade, SSR, SSG e SEO técnico. Consumo de APIs REST disponibilizadas pela equipe de backend.</li><li><strong>Jan/2022 — jul/2022 · Desenvolvedor WordPress:</strong> criação e manutenção de páginas institucionais, ajustes de temas e plugins, responsividade e SEO on-page.</li><li><strong>Mar/2021 — jan/2022 · Técnico de Informática:</strong> suporte a usuários, manutenção de equipamentos e apoio a redes e plataformas educacionais.</li></ul></section><section><h2>Competências</h2><p>Vue.js 2 e 3 · JavaScript · HTML semântico · CSS · Nuxt · Vue Router · Vuex · Bootstrap · Sass/SCSS · Figma · Consumo de APIs REST · Mobile first · SSR e SSG · SEO técnico</p></section><section><h2>Formação</h2><p><strong>Bacharelado em Ciência da Computação</strong> — UNIP<br>Agosto de 2025 — atual</p><p>Vue.js 2 — O Guia Completo (Cod3r / Udemy) · Web Moderno com JavaScript (Cod3r / Udemy) · UI Design (Udemy) · Responsive Web Design (freeCodeCamp).</p></section><section><h2>Projetos e código</h2><p><a href="/projetos/">Conheça os projetos no portfólio</a> · <a :href="profile.github">Repositórios no GitHub</a></p></section></article></section>
    </template>

    <section v-else class="container not-found"><p class="eyebrow">ERRO 404</p><h1>Esse caminho<br><span class="muted-heading">ainda não existe.</span></h1><p>Mas tem bastante coisa para explorar por aqui.</p><a class="button button-primary" href="/">Voltar ao início</a></section>

    <section v-if="page.type !== 'resume' && page.type !== '404'" id="contato" class="contact-section" aria-labelledby="contact-heading"><div class="container"><div class="contact-top"><p class="availability"><span></span> Disponível para oportunidades</p><span class="mono">BRASIL · TRABALHO REMOTO</span></div><div class="row g-4 align-items-end"><div class="col-lg-8"><h2 id="contact-heading">Seu próximo projeto<br>pode começar <span>aqui.</span></h2><p>Uma oportunidade no time ou uma ideia para tirar do papel?<br>Vamos conversar sobre o que podemos construir juntos.</p><div class="contact-actions"><a class="button button-primary" :href="`mailto:${profile.email}`">Vamos conversar <Icon name="mail" /></a><button class="copy-email" @click="copyEmail"><Icon :name="copied ? 'check' : 'copy'" />{{ copied ? 'E-mail copiado!' : 'Copiar e-mail' }}</button><span class="sr-only" aria-live="polite">{{copied ? 'Endereço de e-mail copiado para a área de transferência.' : ''}}</span></div></div><div class="col-lg-4 contact-socials"><a :href="profile.linkedin" target="_blank" rel="noopener noreferrer"><span>Vamos nos conectar</span><strong>LinkedIn <Icon name="linkedin" /></strong></a><a :href="profile.github" target="_blank" rel="noopener noreferrer"><span>Um pouco mais de código</span><strong>GitHub <Icon name="github" /></strong></a></div></div></div></section>
  </main>
  <footer class="site-footer"><div class="container footer-inner"><a class="footer-brand" href="/">bn<span>.</span></a><p>Design com intenção. Código com cuidado.</p><span>© 2026 Bruno Neves</span><a href="#conteudo">Voltar ao topo</a></div></footer>
</template>
