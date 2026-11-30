import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { render } from '../.ssr/entry-server.js'
import { getPage, profile, projects, routes } from '../src/content.js'

const siteUrl = (process.env.SITE_URL || process.env.URL || 'https://bruno-neves-portfolio-vue.cozysundae8.chatgpt.site').replace(/\/$/, '')
if (!/^https:\/\/[^/]+$/.test(siteUrl)) throw new Error('SITE_URL deve ser uma origem HTTPS, sem caminho.')
const template = await readFile(resolve('dist/index.html'), 'utf8')
const escape = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const structured = (path, page) => {
  const person = {'@type':'Person','@id':`${siteUrl}/#bruno`,name:profile.name,jobTitle:'Desenvolvedor Frontend',url:`${siteUrl}/`,image:`${siteUrl}/images/bruno.webp`,sameAs:[profile.github,profile.linkedin],knowsAbout:['Vue.js','JavaScript','HTML','CSS','Desenvolvimento frontend'],affiliation:{'@type':'CollegeOrUniversity',name:'Universidade Paulista (UNIP)'}}
  const graph = [person, {'@type':page.type === 'about' ? 'AboutPage' : 'WebPage','@id':`${siteUrl}${path}`,url:`${siteUrl}${path}`,name:page.title,description:page.description,inLanguage:'pt-BR',about:{'@id':`${siteUrl}/#bruno`}}]
  if(page.type === 'detail') graph.push({'@type':'CreativeWork',name:page.project.title,description:page.project.summary,url:`${siteUrl}${path}`,author:{'@id':`${siteUrl}/#bruno`},genre:page.project.kind})
  if(page.type === 'projects') graph.push({'@type':'ItemList',itemListElement:projects.map((p,i)=>({'@type':'ListItem',position:i+1,url:`${siteUrl}/projetos/${p.slug}/`,name:p.title}))})
  return {'@context':'https://schema.org','@graph':graph}
}
for (const path of [...routes, '/404/']) {
  const page = getPage(path)
  const noIndex = page.type === '404'
  const head = `<title>${escape(page.title)}</title>
    <meta name="description" content="${escape(page.description)}">
    <meta name="robots" content="${noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
    ${noIndex ? '' : `<link rel="canonical" href="${siteUrl}${path}">`}
    <meta property="og:type" content="website">
    <meta property="og:locale" content="pt_BR">
    <meta property="og:site_name" content="Bruno Neves · Frontend">
    <meta property="og:title" content="${escape(page.title)}">
    <meta property="og:description" content="${escape(page.description)}">
    <meta property="og:url" content="${siteUrl}${path}">
    <meta property="og:image" content="${siteUrl}/social.png">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="Bruno Neves — Desenvolvedor Frontend. Vue.js e JavaScript.">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escape(page.title)}">
    <meta name="twitter:description" content="${escape(page.description)}">
    <meta name="twitter:image" content="${siteUrl}/social.png">
    <script type="application/ld+json">${JSON.stringify(structured(path,page)).replaceAll('<','\\u003c')}</script>`
  const html = template.replace('<!--page-head-->', head).replace('<!--app-html-->', await render(path))
  const filename = path === '/404/' ? 'dist/404.html' : join('dist', path, 'index.html')
  await mkdir(resolve(filename, '..'), {recursive:true})
  await writeFile(filename, html)
}
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(path=>`  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')}\n</urlset>\n`)
// Netlify serves the real 404 document instead of masking unknown pages with HTTP 200.
await writeFile('dist/_redirects', '/* /404.html 404\n')
await rm('.ssr', {recursive:true,force:true})
console.log(`✓ ${routes.length} páginas pré-renderizadas, 404, sitemap.xml e robots.txt.`)
