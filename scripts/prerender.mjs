// Pré-renderização estática: injeta o HTML renderizado do React em dist/index.html.
// Roda depois de `vite build` e `vite build --ssr` (ver script "build" no package.json).
import { readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = process.cwd()
const ssrDir = path.join(root, '.ssr')
const htmlPath = path.join(root, 'dist', 'index.html')

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const appHtml = render()

const template = await readFile(htmlPath, 'utf-8')
const marker = '<div id="root"></div>'
if (!template.includes(marker)) {
  throw new Error('Marcador <div id="root"></div> não encontrado em dist/index.html')
}

await writeFile(htmlPath, template.replace(marker, `<div id="root">${appHtml}</div>`))
await rm(ssrDir, { recursive: true, force: true })
console.log(`Pré-renderização concluída (${appHtml.length} caracteres de HTML).`)
