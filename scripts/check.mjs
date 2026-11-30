import assert from 'node:assert/strict'
import { readFile, readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { getPage, routes } from '../src/content.js'

let checks = 0
const titles = new Set()
const descriptions = new Set()
for (const path of routes) {
  const html = await readFile(join('dist', path, 'index.html'), 'utf8')
  const page = getPage(path)
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length, 1, `${path}: precisa de um h1`)
  assert(html.includes('<html lang="pt-BR">'), `${path}: idioma`)
  assert(html.includes(`name="description"`), `${path}: descrição`)
  assert(html.includes('rel="canonical"'), `${path}: canonical`)
  assert(html.includes('application/ld+json'), `${path}: dados estruturados`)
  assert(html.includes('name="robots" content="index, follow'), `${path}: indexação`)
  assert(html.includes('<main'), `${path}: conteúdo principal`)
  const mainText = html.match(/<main[\s\S]*?<\/main>/)?.[0].replace(/<[^>]*>/g, '').trim() || ''
  assert(mainText.length > 250, `${path}: conteúdo legível deve existir sem executar JavaScript`)
  assert(!titles.has(page.title), `${path}: título único`); titles.add(page.title)
  assert(!descriptions.has(page.description), `${path}: descrição única`); descriptions.add(page.description)
  for (const [,link] of html.matchAll(/(?:href|src)="(\/[^"#]*)"/g)) {
    if(link === '/') continue
    const clean = decodeURI(link.split(/[?#]/)[0])
    const target = join('dist', clean, clean.endsWith('/') ? 'index.html' : '')
    const info = await stat(target).catch(()=>null)
    assert(info, `${path}: destino interno ausente ${link}`)
  }
  for(const [,json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(json)
  checks += 1
}
const error = await readFile('dist/404.html','utf8')
assert(error.includes('noindex, follow'))
assert(!error.includes('rel="canonical"'))
const sitemap = await readFile('dist/sitemap.xml','utf8')
assert.equal((sitemap.match(/<loc>/g)||[]).length, routes.length)
assert(!(await readFile('dist/robots.txt','utf8')).includes('Disallow: /'))
let jsGzip = 0, cssGzip = 0
for(const file of await readdir('dist/assets')) {
  const content = await readFile(join('dist/assets',file))
  const gz = gzipSync(content).length
  if(file.endsWith('.js')) jsGzip += gz
  if(file.endsWith('.css')) cssGzip += gz
}
assert(jsGzip < 80000, 'Orçamento: JavaScript deve ficar abaixo de 80 KB gzip')
assert(cssGzip < 25000, 'Orçamento: CSS deve ficar abaixo de 25 KB gzip')
for(const file of await readdir('dist/images')) assert((await stat(join('dist/images',file))).size < 100000, `Imagem acima de 100 KB: ${file}`)
console.log(`✓ ${checks} páginas: HTML completo, metadados únicos, semântica, JSON-LD e destinos internos.`)
console.log('✓ 404 noindex, sitemap e robots.txt.')
console.log(`✓ Recursos compactados: JavaScript ${(jsGzip/1024).toFixed(1)} KB / CSS ${(cssGzip/1024).toFixed(1)} KB. Imagens abaixo de 100 KB.`)
