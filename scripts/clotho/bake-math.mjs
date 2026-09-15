import { mathjax } from 'mathjax-full/js/mathjax.js'
import { TeX } from 'mathjax-full/js/input/tex.js'
import { SVG } from 'mathjax-full/js/output/svg.js'
import { liteAdaptor } from 'mathjax-full/js/adaptors/liteAdaptor.js'
import { RegisterHTMLHandler } from 'mathjax-full/js/handlers/html.js'
import { AllPackages } from 'mathjax-full/js/input/tex/AllPackages.js'
import svgpath from 'svgpath'
import { animationDocumentSchema, bakeMathElements } from '@kokoa/clotho'
import { writeFileSync, readFileSync } from 'node:fs'
const adaptor = liteAdaptor()
RegisterHTMLHandler(adaptor)
const engine = mathjax.document('', {
  InputJax: new TeX({ packages: AllPackages }),
  OutputJax: new SVG({ fontCache: 'none' }),
})
const doc = animationDocumentSchema.parse({
  clothoVersion: 1,
  id: 'math-baked',
  duration: 8000,
  canvas: { width: 900, height: 300 },
  elements: [
    {
      type: 'math',
      id: 'formula',
      x: 60,
      y: 175,
      fontSize: 44,
      color: '#4338ca',
      tex: 'x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}',
      alt: '이차방정식의 근의 공식',
      appearances: [{ start: 0, end: 8000 }],
      tracks: [
        {
          property: 'x',
          keyframes: [
            { time: 0, value: 60 },
            { time: 3500, value: 240 },
            { time: 7000, value: 60 },
          ],
        },
      ],
    },
    {
      type: 'text',
      id: 'note',
      x: 450,
      y: 35,
      content: 'TeX → glyph paths → ordinary Clotho elements',
      textAnchor: 'middle',
      fontSize: 20,
      color: '#64748b',
      appearances: [{ start: 0, end: 8000 }],
    },
  ],
})
const result = bakeMathElements(doc, (element) => {
  const root = engine.convert(element.tex, { display: true })
  const svg = adaptor.firstChild(root)
  const glyphs = []
  function visit(node, transforms) {
    if (adaptor.kind(node) === '#text') return
    const transform = adaptor.getAttribute(node, 'transform')
    const combined = [...transforms, ...(transform ? [transform] : [])]
    let d = adaptor.getAttribute(node, 'd')
    if (adaptor.kind(node) === 'rect') {
      const x = +(adaptor.getAttribute(node, 'x') || 0),
        y = +(adaptor.getAttribute(node, 'y') || 0),
        w = +adaptor.getAttribute(node, 'width'),
        h = +adaptor.getAttribute(node, 'height')
      d = `M${x} ${y}h${w}v${h}h${-w}Z`
    }
    if (d)
      glyphs.push({
        d: svgpath(d)
          .transform(`scale(${element.fontSize / 1000}) ` + combined.join(' '))
          .round(4)
          .toString(),
        fill: element.color,
      })
    for (const child of adaptor.childNodes(node)) visit(child, combined)
  }
  visit(svg, [])
  return { glyphs, bakedBy: 'mathjax@3.2.2' }
})
if (result.baked.length !== 1) throw new Error('No math baked')
writeFileSync(
  new URL('./documents/math-baked.json', import.meta.url),
  JSON.stringify(result.document, null, 2) + '\n',
)
const file = new URL('./extra-specs.json', import.meta.url),
  specs = JSON.parse(readFileSync(file, 'utf8'))
if (!specs.some((s) => s.id === 'math-baked'))
  specs.push({
    id: 'math-baked',
    title: 'Math / TeX → paths',
    sub: '수식을 한 번 조판해, 렌더러 없이 재생 가능한 문서로.',
    note: '0.4.2 수식 요소 + 0.5.0 bakeMathElements',
    why: 'MathJax가 만든 실제 글리프를 path로 저장하고 이동 트랙을 그대로 적용합니다.',
    time: 3500,
    version: '0.5.0',
  })
writeFileSync(file, JSON.stringify(specs, null, 2) + '\n')
console.log('Baked', result.baked, 'glyphs', result.document.elements.length - 2)
