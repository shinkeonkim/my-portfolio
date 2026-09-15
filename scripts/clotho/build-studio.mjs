import { readFileSync, writeFileSync, cpSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve, dirname } from 'node:path'
import { spawnSync } from 'node:child_process'
import { animationDocumentSchema } from '@kokoa/clotho'
import { renderEmbed } from '@kokoa/clotho/mdx'
const here = dirname(fileURLToPath(import.meta.url)),
  out = resolve(here, '../../.private/clotho-studio')
mkdirSync(out, { recursive: true })
cpSync(resolve(here, 'studio/index.html'), resolve(out, 'index.html'))
cpSync(resolve(here, 'documents'), resolve(out, 'documents'), { recursive: true })
cpSync(resolve(here, 'node_modules/@kokoa/clotho/dist/clotho.css'), resolve(out, 'clotho.css'))
const result = await Bun.build({
  entrypoints: [resolve(here, 'studio/browser.js')],
  outdir: out,
  target: 'browser',
  minify: false,
})
if (!result.success) throw new Error(result.logs.join('\n'))
const doc = animationDocumentSchema.parse(
  JSON.parse(readFileSync(resolve(here, 'documents/camera.json'), 'utf8')),
)
writeFileSync(resolve(out, 'embed.html'), renderEmbed(doc, { poster: 1800 }))
const before = JSON.parse(readFileSync(resolve(here, 'documents/groups.json'), 'utf8'))
const after = structuredClone(before)
after.elements[0].x += 50
after.title = 'Group transforms · revised'
writeFileSync(resolve(out, 'before.json'), JSON.stringify(before))
writeFileSync(resolve(out, 'after.json'), JSON.stringify(after))
const cli = resolve(here, 'node_modules/@kokoa/clotho/dist/cli/index.js')
const run = (args) => {
  const r = spawnSync('bun', [cli, ...args], { encoding: 'utf8' })
  if (r.status !== 0 && !(args[0] === 'diff' && r.status === 1))
    throw new Error(r.stderr || r.stdout)
  return (
    '$ clotho ' +
    args.map((x) => x.replaceAll(out + '/', '').replaceAll(here + '/documents/', '')).join(' ') +
    '\n\n' +
    r.stdout
  )
}
const transcript = {
  diff: run(['diff', resolve(out, 'before.json'), resolve(out, 'after.json')]),
  explain: run([
    'explain',
    resolve(here, 'documents/groups.json'),
    '--at',
    '2200',
    '--element',
    'inner-b',
  ]),
  storyboard: run([
    'storyboard',
    resolve(here, 'documents/camera.json'),
    '--out',
    resolve(out, 'storyboard.png'),
    '--per-row',
    '3',
  ]),
}
writeFileSync(resolve(out, 'tooling.json'), JSON.stringify(transcript))
console.log(out)
