import { animationDocumentSchema, compileDataBindings } from '@kokoa/clotho'
import {
  mountPlayer,
  mountScrollPlayer,
  mountPresenter,
  bindUrlState,
  shareUrl,
} from '@kokoa/clotho/dom'
import { defineClothoPlayer } from '@kokoa/clotho/element'
import { hydrateClothoEmbeds } from '@kokoa/clotho/mdx'
const mode =
  new URLSearchParams(location.search).get('demo') ||
  (new URLSearchParams(location.search).has('c') ? 'deeplink' : 'presenter')
const configs = {
  presenter: [
    'Presenter mode',
    '키보드로 한 구간씩 재생하고, 발표자 노트를 분리합니다.',
    '→ 다음 구간 · N 노트 · B 블랙아웃',
  ],
  scroll: [
    'Scrollytelling',
    '읽는 속도로 재생하고, 위로 스크롤하면 자연스럽게 되감습니다.',
    '실제 스크롤 위치 → 문서의 재생 시각',
  ],
  element: [
    'Web Component',
    '<clotho-player> 하나로 삽입하고 독립된 스타일을 유지합니다.',
    'Shadow DOM · 테마 변경 · 재생 속도 제어',
  ],
  deeplink: [
    'Chapter deep links',
    'URL로 특정 챕터와 재생 속도를 공유합니다.',
    '챕터 이동 → 공유 링크 → 링크를 다시 열어 상태 복원',
  ],
  checkpoint: [
    'Interactive checkpoint',
    '정해진 시점에서 멈추고, 독자의 응답을 기다립니다.',
    '데이터 바인딩으로 채운 장애 상황에서 복구 순서를 선택합니다.',
  ],
  responsive: [
    'Responsive stage',
    '컨테이너 폭에 맞춰 배치를 바꾸고 재생 시각은 유지합니다.',
    '같은 JSON의 regular / compact variant',
  ],
  mdx: [
    'Markdown / MDX embed',
    '정적 포스터를 먼저 보여주고, 필요할 때 플레이어로 전환합니다.',
    '빌드 시 생성된 SVG → 브라우저에서 hydrate',
  ],
  tooling: [
    'Authoring tools',
    '실제 CLI 실행 결과로 문서의 변경과 가시성을 살펴봅니다.',
    'diff · explain · storyboard / 캡처 전에 실제 명령을 실행한 결과',
  ],
}
document.body.classList.add(mode)
const [title, sub, cap] = configs[mode]
document.querySelector('#title').textContent = title
document.querySelector('#subtitle').textContent = sub
document.querySelector('#caption').textContent = cap
const stage = document.querySelector('#stage'),
  tools = document.querySelector('#tools'),
  readout = document.querySelector('#readout')
const caption = (s) => (document.querySelector('#caption').textContent = s)
const button = (label, fn) => {
  const b = document.createElement('button')
  b.textContent = label
  b.onclick = fn
  tools.append(b)
  return b
}
const raw = await (
  await fetch(
    `./documents/${['checkpoint', 'responsive'].includes(mode) ? 'incident-walkthrough' : 'camera'}.json`,
  )
).json()
raw.settings = {
  ...raw.settings,
  autoplay: false,
  loop: false,
  showChapterList: true,
  chapterListPosition: 'bottom',
}
if (mode !== 'checkpoint') raw.checkpoints = []
if (['checkpoint', 'responsive'].includes(mode)) {
  raw.settings.showCaption = false
  raw.settings.showChapterList = false
}
if (mode === 'presenter')
  raw.chapters = raw.chapters.map((c) => ({
    ...c,
    notes: `발표자 메모: ${c.label} 단계의 원인과 다음 동작을 설명합니다.`,
  }))
const parsed = animationDocumentSchema.parse(raw)
const bound = compileDataBindings(parsed)
const doc = bound.document
const observe = (h) => {
  window.handle = h
  h.player.subscribe(
    (s) =>
      (readout.textContent = `t = ${(s.time / 1000).toFixed(2)}s · ${s.playing ? 'playing' : 'paused'}`),
  )
}
if (mode !== 'scroll') document.querySelector('#range').style.height = 'auto'
if (mode === 'scroll') {
  document.body.classList.add('scroll')
  const range = document.querySelector('#range')
  window.handle = mountScrollPlayer(stage, doc, { range, pin: false, snapToChapters: true })
  window.addEventListener(
    'scroll',
    () => (readout.textContent = `scrollY = ${Math.round(scrollY)}px`),
  )
} else if (mode === 'presenter') {
  observe(mountPresenter(stage, doc))
  button('다음 구간 →', () => window.handle.next())
  button('발표자 노트 N', () => window.handle.toggleNotes())
  button('블랙아웃 B', () => window.handle.toggleBlackout())
} else if (mode === 'element') {
  defineClothoPlayer()
  const el = document.createElement('clotho-player')
  el.setAttribute('src', './documents/camera.json')
  el.setAttribute('autoplay', 'false')
  el.setAttribute('theme', 'light')
  stage.append(el)
  await new Promise((r) => el.addEventListener('clotho-ready', r, { once: true }))
  observe({ player: el.player })
  button('재생', () => el.player.play())
  button('Dark theme', () => {
    el.setAttribute('theme', 'dark')
    caption('호스트 페이지는 그대로, 웹 컴포넌트만 다크 테마로 전환합니다.')
  })
  button('Light theme', () => el.setAttribute('theme', 'light'))
  button('1.5×', () => el.player.setSpeed(1.5))
} else if (mode === 'mdx') {
  stage.innerHTML = await (await fetch('./embed.html')).text()
  button('플레이어로 전환', async () => {
    await hydrateClothoEmbeds({ root: stage, eager: true, player: { autoplay: true } })
    caption('정적 SVG를 실제 DOM 플레이어로 전환했습니다.')
  })
} else if (mode === 'tooling') {
  const data = await (await fetch('./tooling.json')).json()
  stage.innerHTML = '<pre id="terminal"></pre>'
  for (const [key, val] of Object.entries(data)) {
    button(key, () => {
      stage.innerHTML =
        key === 'storyboard' ? '<img src="./storyboard.png" style="width:100%">' : '<pre></pre>'
      if (key !== 'storyboard') stage.firstChild.textContent = val
      caption(`실제 실행: clotho ${key}`)
    })
  }
  tools.firstChild.click()
} else {
  const h = mountPlayer(stage, doc, { player: { autoplay: false } })
  observe(h)
  if (mode === 'deeplink') {
    bindUrlState(h.player, doc)
    const out = document.createElement('output')
    tools.append(out)
    button('Worker 챕터', () => {
      h.player.seek(3200)
      out.textContent = shareUrl(h.player, doc)
    })
    button('1.5×', () => {
      h.player.setSpeed(1.5)
      out.textContent = shareUrl(h.player, doc)
    })
    button('공유 링크 열기', () => {
      location.href = shareUrl(h.player, doc)
    })
  } else if (mode === 'responsive') {
    h.player.seek(2400)
    button('Compact 350px', () => {
      stage.classList.add('compact')
      caption('가로 배치를 세로 배치로 바꾸면서 t = 2.40s를 유지합니다.')
    })
    button('Regular 900px', () => {
      stage.classList.remove('compact')
      caption('다시 넓혀도 문서와 재생 위치는 유지됩니다.')
    })
  } else button('재생', () => h.player.play())
}
window.ready = true
