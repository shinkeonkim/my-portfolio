import { createRequire } from 'node:module'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { spawn } from 'node:child_process'
import { once } from 'node:events'

const here = dirname(fileURLToPath(import.meta.url))
const deps = process.argv[2] ?? here
const require = createRequire(resolve(deps, 'package.json'))
const { animationDocumentSchema, compileCharts } = await import(
  pathToFileURL(require.resolve('@kokoa/clotho'))
)
const { renderDocumentGifFrame } = await import(pathToFileURL(require.resolve('@kokoa/clotho/gif')))
const { Resvg } = require('@resvg/resvg-js')
const out = resolve(here, '../../public/images/projects/clotho')
mkdirSync(out, { recursive: true })
const fontFiles = ['Pretendard-Regular.otf', 'Pretendard-Bold.otf'].map((n) =>
  resolve(homedir(), 'Library/Fonts', n),
)
const W = 1280,
  H = 720,
  FPS = 30
const esc = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const text = (x, y, s, size = 24, color = '#0f172a', bold = false) =>
  `<text x="${x}" y="${y}" font-family="Pretendard" font-size="${size}" fill="${color}" font-weight="${bold ? 700 : 400}">${esc(s)}</text>`
const rect = (x, y, w, h, fill = '#ffffff') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${fill}"/>`
const wrap = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${rect(0, 0, W, H, '#f4f5f9')}${body}</svg>`
const raster = (svg) =>
  new Resvg(svg, {
    font: { fontFiles, loadSystemFonts: false, defaultFontFamily: 'Pretendard' },
  }).render()
const save = (name, svg) => writeFileSync(resolve(out, `${name}.png`), raster(svg).asPng())
const specs = [
  {
    id: 'camera',
    title: 'Camera',
    sub: '보고 싶은 요소를 지정하면, 카메라가 따라갑니다.',
    note: '전체 흐름 → 요소 확대 → 이동 대상 추적',
    why: '좌표를 직접 관리하지 않고 요소의 현재 경계로 화면을 계산합니다.',
    time: 4200,
  },
  {
    id: 'spotlight',
    title: 'Spotlight',
    sub: '색의 의미는 그대로 두고, 시선만 모읍니다.',
    note: '단일 요소 → 연결된 흐름 → 영역 강조',
    why: '정상·경고·오류 색을 덮지 않고 주변을 어둡게 만듭니다.',
    time: 4000,
  },
  {
    id: 'groups',
    title: 'Group transforms',
    sub: '함께 움직이는 요소와, 경계를 넘는 연결선.',
    note: '부모 이동 + 중첩 회전 + 연결선 앵커',
    why: '부모 변환을 상속해도 화살표는 대상 요소에 연결됩니다.',
    time: 2200,
  },
  {
    id: 'trail',
    title: 'Motion trail',
    sub: '지나온 경로도 문서와 시각에서 다시 계산합니다.',
    note: '연속 이동은 선으로 · 단계 이동은 점으로',
    why: '누적 상태 없이 계산하므로 타임라인을 되감아도 흔적이 쌓이지 않습니다.',
    time: 3200,
  },
]
specs.push(...JSON.parse(readFileSync(resolve(here, 'extra-specs.json'), 'utf8')))
const docs = Object.fromEntries(
  specs.map((s) => [
    s.id,
    compileCharts(
      animationDocumentSchema.parse(
        JSON.parse(readFileSync(resolve(here, `documents/${s.id}.json`), 'utf8')),
      ),
    ).document,
  ]),
)
function stage(id, t, x, y, w, h) {
  const doc =
    id === 'styles'
      ? {
          ...docs[id],
          style: {
            preset: ['clean', 'sketch', 'mono'][Math.min(2, Math.floor(t / 3000))],
            seed: 'portfolio',
            roughness: 1.6,
          },
        }
      : docs[id]
  if (id === 'styles') t %= 4000
  const scale = Math.min(w / doc.canvas.width, h / doc.canvas.height)
  const sw = doc.canvas.width * scale,
    sh = doc.canvas.height * scale
  const svg = renderDocumentGifFrame(doc, t, { layout: 'stage', fontFamily: 'Pretendard' })
  return svg.replace(
    '<svg ',
    `<svg x="${x + (w - sw) / 2}" y="${y + (h - sh) / 2}" width="${sw}" height="${sh}" `,
  )
}
function frame(s, t) {
  return wrap(
    text(48, 48, 'CLOTHO 0.5.0 / FEATURE STUDY', 17, '#6366f1', true) +
      text(48, 110, s.title, 48, '#0f172a', true) +
      text(48, 152, s.sub, 25, '#475569') +
      rect(40, 184, 1200, 370) +
      stage(s.id, t, 64, 196, 1152, 346) +
      text(48, 603, s.note, 25, '#4338ca', true) +
      text(48, 644, s.why, 20, '#64748b') +
      `<rect x="48" y="683" width="${(1184 * t) / docs[s.id].duration}" height="4" fill="#6366f1"/>` +
      text(1060, 48, `${(t / 1000).toFixed(1)} / ${docs[s.id].duration / 1000}s`, 18, '#64748b'),
  )
}
let hero =
  text(48, 52, 'OPEN SOURCE / CLOTHO 0.5.0', 18, '#6366f1', true) +
  text(48, 145, 'Clotho', 88, '#0f172a', true) +
  text(48, 205, '설명을 움직이는 그림으로.', 37, '#0f172a', true) +
  text(48, 247, 'JSON 하나로 작성하고, 여러 환경에서 같은 화면으로.', 23, '#64748b')
for (const [i, s] of specs.slice(0, 4).entries()) {
  const x = 48 + (i % 2) * 604,
    y = 285 + Math.floor(i / 2) * 178
  hero +=
    rect(x, y, 580, 158) +
    text(x + 20, y + 31, s.title, 20, '#4338ca', true) +
    stage(s.id, s.time, x + 16, y + 42, 548, 104)
}
hero +=
  text(48, 680, 'React · Vue · DOM · SVG · GIF', 21, '#475569') +
  text(812, 680, 'Engine  /  Editor  /  Docs', 21, '#6366f1', true)
save('cover', wrap(hero))
let architecture =
  text(48, 58, 'CLOTHO / ARCHITECTURE', 18, '#6366f1', true) +
  text(48, 128, '화면의 기준은 문서와 시각입니다.', 43, '#0f172a', true) +
  text(
    48,
    177,
    '작성 방식과 렌더링 환경이 달라도, 재생 규칙은 하나의 코어에 둡니다.',
    24,
    '#64748b',
  )
const box = (x, y, w, title, lines, color = '#ffffff') =>
  rect(x, y, w, 148, color) +
  text(x + 24, y + 43, title, 26, '#0f172a', true) +
  lines.map((s, i) => text(x + 24, y + 82 + i * 30, s, 19, '#475569')).join('')
architecture +=
  box(48, 260, 270, '입력', ['JSON 문서 + 시각 t', '에디터 / 코드 / AI 저작']) +
  box(
    418,
    260,
    380,
    '공통 런타임',
    ['상태 계산 → Scene graph', '카메라 · 이펙트 · 그룹 변환'],
    '#e0e7ff',
  ) +
  box(898, 260, 334, '출력', ['React · Vue · DOM', '정적 SVG · GIF 프레임'])
architecture += text(343, 343, '→', 50, '#6366f1') + text(823, 343, '→', 50, '#6366f1')
architecture +=
  box(48, 470, 560, 'Clotho Editor', [
    '저장소·이미지 업로드를 호스트에서 주입',
    'JSON을 편집하고 동일한 플레이어로 미리보기',
  ]) +
  box(636, 470, 596, 'Clotho Docs', [
    '공개 npm 패키지로 실행하는 문서 예제',
    '스키마 · 저작 가이드 · AI Skill · 갤러리',
  ]) +
  text(48, 675, '동일한 문서 + 동일한 시각 → 동일한 화면', 24, '#4338ca', true)
save('architecture', wrap(architecture))
for (const s of specs.filter((s) => !process.env.CLIP || s.id === process.env.CLIP)) {
  save(s.id, frame(s, s.time))
  const duration = Math.min(docs[s.id].duration, 12000),
    count = Math.ceil((duration * FPS) / 1000)
  const ff = spawn(
    'ffmpeg',
    [
      '-y',
      '-loglevel',
      'error',
      '-f',
      'rawvideo',
      '-pix_fmt',
      'rgba',
      '-s',
      `${W}x${H}`,
      '-r',
      String(FPS),
      '-i',
      '-',
      '-an',
      '-c:v',
      'libx264',
      '-preset',
      'fast',
      '-crf',
      '21',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      resolve(out, `${s.id}.mp4`),
    ],
    { stdio: ['pipe', 'inherit', 'inherit'] },
  )
  const completed = once(ff, 'close')
  ff.stdin.on('error', () => {})
  for (let i = 0; i < count; i++) {
    if (!ff.stdin.write(raster(frame(s, (i * 1000) / FPS)).pixels)) await once(ff.stdin, 'drain')
  }
  ff.stdin.end()
  const [code] = await completed
  if (code !== 0) throw new Error(`ffmpeg ${s.id}: ${code}`)
  console.log(`Rendered ${s.id}: ${count} frames`)
}
