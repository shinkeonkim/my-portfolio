import { chromium } from 'playwright'
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
const here = dirname(fileURLToPath(import.meta.url)),
  out = resolve(here, '../../public/images/projects/clotho'),
  scratch = resolve(here, '../../.private/clotho-recordings')
mkdirSync(scratch, { recursive: true })
const browser = await chromium.launch({ headless: true })
const modes = process.argv.slice(2)
const report = []
try {
  for (const mode of modes.length
    ? modes
    : [
        'presenter',
        'scroll',
        'element',
        'deeplink',
        'checkpoint',
        'responsive',
        'mdx',
        'tooling',
      ]) {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      recordVideo: { dir: scratch, size: { width: 1280, height: 720 } },
      deviceScaleFactor: 1,
    })
    const p = await context.newPage()
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    await p.goto(`http://127.0.0.1:5181/?demo=${mode}`)
    await p.waitForFunction(() => window.ready, {}, { timeout: 15000 })
    await p.evaluate(() => document.fonts.ready)
    await p.waitForTimeout(700)
    const click = async (label) => {
      await p.getByRole('button', { name: label, exact: true }).click()
      await p.waitForTimeout(1400)
    }
    if (mode === 'presenter') {
      await p.keyboard.press('ArrowRight')
      await p.waitForTimeout(2200)
      await click('발표자 노트 N')
      await p.screenshot({ path: resolve(out, `${mode}.png`) })
      await p.keyboard.press('ArrowRight')
      await p.waitForTimeout(2000)
      await click('블랙아웃 B')
      await click('블랙아웃 B')
    }
    if (mode === 'scroll') {
      for (const dy of [450, 450, 450, -450, -450]) {
        await p.mouse.wheel(0, dy)
        await p.waitForTimeout(1400)
      }
      await p.screenshot({ path: resolve(out, `${mode}.png`) })
    }
    if (mode === 'element') {
      await click('재생')
      await click('Dark theme')
      await p.screenshot({ path: resolve(out, `${mode}.png`) })
      await click('1.5×')
      await click('Light theme')
      await p.waitForTimeout(1200)
    }
    if (mode === 'deeplink') {
      await click('Worker 챕터')
      await click('1.5×')
      await p.screenshot({ path: resolve(out, `${mode}.png`) })
      await click('공유 링크 열기')
      await p.waitForFunction(() => window.ready)
      const state = await p.evaluate(() => window.handle.player.getState())
      if (state.time !== 3200 || state.speed !== 1.5)
        throw new Error('Deep-link restore failed: ' + JSON.stringify(state))
      await p.waitForTimeout(1600)
    }
    if (mode === 'checkpoint') {
      await click('재생')
      await p.getByText('어떤 구성 요소를 먼저 복구할까요?', { exact: true }).waitFor()
      await p.waitForTimeout(1200)
      await p.screenshot({ path: resolve(out, `${mode}.png`) })
      await p.getByText('Queue 적체 해소', { exact: true }).click()
      await p.waitForTimeout(2500)
    }
    if (mode === 'responsive') {
      await click('Compact 350px')
      await p.screenshot({ path: resolve(out, `${mode}.png`) })
      await p.waitForTimeout(1200)
      await click('Regular 900px')
      const state = await p.evaluate(() => window.handle.player.getState())
      if (state.time !== 2400) throw new Error('Responsive time changed')
      await click('Compact 350px')
    }
    if (mode === 'mdx') {
      await p.waitForTimeout(1200)
      await click('플레이어로 전환')
      await p.waitForTimeout(1800)
      await p.screenshot({ path: resolve(out, `${mode}.png`) })
      await p.waitForTimeout(2500)
    }
    if (mode === 'tooling') {
      await p.waitForTimeout(1800)
      await click('explain')
      await p.screenshot({ path: resolve(out, `${mode}.png`) })
      await click('storyboard')
      await p.waitForTimeout(2200)
    }
    if (errors.length) throw new Error(errors.join('\n'))
    const video = p.video()
    await context.close()
    const input = await video.path()
    const result = spawnSync(
      'ffmpeg',
      [
        '-y',
        '-loglevel',
        'error',
        '-i',
        input,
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
        resolve(out, `${mode}.mp4`),
      ],
      { encoding: 'utf8' },
    )
    if (result.status) throw new Error(result.stderr)
    report.push({ mode, errors })
    console.log('Recorded', mode)
  }
  writeFileSync(resolve(scratch, 'report.json'), JSON.stringify(report, null, 2))
} finally {
  await browser.close()
}
