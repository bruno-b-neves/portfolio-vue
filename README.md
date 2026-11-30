# Bruno Neves · Portfólio Frontend

**[Ver portfólio publicado](https://bruno-neves-frontend.netlify.app/)**

Portfólio profissional em **Vue 3, Vite, Bootstrap 5 e JavaScript**, com foco em conteúdo objetivo, experiência mobile e descoberta por mecanismos de busca.

Apresenta minha trajetória no CPV Grupo Educacional, projetos profissionais e de estudo, formação, contatos e um currículo com impressão em PDF pelo navegador.

## Executar localmente

Requer Node.js 22.12 ou superior.

```bash
npm ci
npm run dev
```

Para gerar e conferir a versão de produção:

```bash
npm run build
npm run check
npm run preview
```

O build gera o conteúdo completo de cada página em HTML. O Vue hidrata os filtros, o menu e os demais controles no navegador. O resultado publicável está em `dist/`.

## Páginas

| Rota | Conteúdo |
| --- | --- |
| `/` | Apresentação, projetos selecionados e contato. |
| `/projetos/` | Projetos com filtros por contexto e tecnologia. |
| `/projetos/cpv/` | Minha atuação na evolução do frontend institucional do CPV. |
| `/projetos/knowledge/` | Base de conhecimento desenvolvida em curso. |
| `/projetos/tarefas/` | Gerenciador de tarefas desenvolvido em curso. |
| `/projetos/crud-react/` | Estudo de CRUD com React. |
| `/sobre/` | Experiência, competências e formação. |
| `/curriculo/` | Resumo profissional pronto para impressão ou PDF. |

Os projetos de curso são identificados como estudos. O portfólio não apresenta métricas de impacto sem medição ou tecnologias de estudo como experiência profissional.

## Publicar no Netlify

1. Importe este repositório no Netlify usando **Add new project → Import an existing project → GitHub**.
2. Selecione a branch `main`.
3. Confira as configurações abaixo e publique.

| Configuração | Valor |
| --- | --- |
| Base directory | Raiz do repositório; deixe vazio. |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Node.js | `22` |

O arquivo `netlify.toml` já contém essas configurações. Depois da conexão, pushes em `main` acionam novos builds no Netlify.

O script de pré-renderização usa a variável automática `URL` do Netlify para gerar canonicals, sitemap e URLs sociais com o domínio principal do projeto. Defina `SITE_URL` para priorizar um domínio específico. Após mudar de domínio, gere um novo build.

Exemplo para build local com uma origem personalizada:

```bash
SITE_URL=https://seu-dominio.com.br npm run build
```

O `.env.example` documenta a variável. O script Node lê o ambiente do processo: copiar o exemplo para `.env` não o carrega automaticamente.

Não adicione um redirecionamento SPA para `/index.html`. As páginas já possuem HTML próprio. O build gera `_redirects` com resposta HTTP 404 para endereços inexistentes e `404.html` com `noindex`.

## SEO, desempenho e acessibilidade

- HTML semântico pré-renderizado, um `h1` por página e links rastreáveis.
- Títulos e descrições próprios, canonical, Open Graph e Twitter Cards.
- Dados estruturados JSON-LD, sitemap.xml e robots.txt.
- Fontes WOFF2 locais, previews WebP e lazy loading fora do destaque.
- Apenas o grid do Bootstrap; ícones SVG incorporados e interações em Vue.
- Link para pular ao conteúdo, foco visível, estados acessíveis e Escape no menu.
- Respeito à preferência por movimento reduzido e estilos de impressão.
- Contato direto por e-mail, LinkedIn e GitHub, sem armazenamento de mensagens.

`npm run check` verifica o HTML, os metadados, os destinos internos, o sitemap, o robots.txt e os limites de recursos: 80 KB gzip de JavaScript, 25 KB gzip de CSS e 100 KB por imagem de projeto. Esses limites não representam uma pontuação Lighthouse nem uma medição de Core Web Vitals em produção.

## Organização

| Arquivo / diretório | Responsabilidade |
| --- | --- |
| `src/content.js` | Perfil, contatos, projetos, formação, rotas e metadados. |
| `src/App.vue` | Estrutura das páginas e interações. |
| `src/components/` | Ícones e composição visual dos projetos. |
| `src/styles.css` | Tokens, estilos, breakpoints e impressão. |
| `scripts/prerender.mjs` | HTML estático, SEO, robots e sitemap. |
| `scripts/check.mjs` | Verificações da saída de produção. |
| `public/` | Imagens, fontes e arquivos estáticos. |

As versões das dependências estão fixadas em `package.json` e `package-lock.json`. Edite os arquivos-fonte e gere novamente o build; não edite `dist/` diretamente.

## Contato

[LinkedIn](https://www.linkedin.com/in/bruno-barbosa-neves-1b15621ab/) · [GitHub](https://github.com/bruno-b-neves)
