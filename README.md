# KODE SYSTEMS

Portfólio interativo em Next.js e TypeScript com TilimBR e Info Rotas. Os mapas e as etapas dos projetos são ilustrativos. A mensagem de contato é revisada pelo visitante no WhatsApp.

## Executar no VS Code

Abra a pasta que contém package.json. Com Node.js 22 ou 24 e npm instalados, execute no terminal:

```bash
npm ci
npm run dev
```

Abra http://localhost:3000 ou a URL indicada no terminal. O comando npm run desenvolver também está disponível. Use Ctrl+C para encerrar o servidor. Para verificar a compilação e gerar a pasta estática out, execute npm run build.

## Enviar pelo navegador

Extraia o ZIP. Na raiz do repositório kode-systems, arraste as pastas app e public e os arquivos da raiz juntos. Verifique se package.json está no mesmo nível de app e public. A página inicial deve ficar em app/page.tsx. Confirme o commit na branch main.

## Publicar

Na Vercel, confira se o projeto está vinculado ao repositório correto, especialmente se ele tiver sido recriado. Use a predefinição Next.js e a raiz ./ com npm run build. Defina NEXT_PUBLIC_SITE_URL com a URL pública final, incluindo https e sem barra ao final, para os metadados, o sitemap e o robots.txt. O valor padrão é https://kode-systems.vercel.app.

## Arquivos

- app/page.tsx contém o portfólio, os mapas, as interações e os painéis.
- app/layout.tsx configura fontes, estilos globais e metadados.
- public contém os recursos visuais e os retratos.
- Os componentes anteriores permanecem no código para reutilização. A página inicial exibe apenas o novo portfólio.

O ZIP não contém credenciais, histórico Git, dependências instaladas ou saídas de compilação.
