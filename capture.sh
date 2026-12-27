#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
: "${CAPTURE_URL:?Set CAPTURE_URL to the exact preview URL}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR for screenshots}"

/usr/bin/time -p node -e 'const u=new URL(process.env.CAPTURE_URL); if(!["http:","https:"].includes(u.protocol)) throw new Error("CAPTURE_URL must use HTTP or HTTPS")'
mkdir -p "$CAPTURE_DIR"
CAPTURE_DIR="$(cd "$CAPTURE_DIR" && pwd)"
case "$CAPTURE_DIR/" in
  "$PROJECT_DIR/"*) echo 'CAPTURE_DIR must be outside the source project.' >&2; exit 1 ;;
esac

/usr/bin/time -p node <<'NODE'
const fs = require('node:fs')
const path = require('node:path')
const { createRequire } = require('node:module')
const output = process.env.CAPTURE_DIR
const url = process.env.CAPTURE_URL
const runtime = path.join(process.env.HOME, '.local/share/omgithub-playwright')
const playwrightRequire = createRequire(path.join(runtime, 'package.json'))
let chromium, config
try {
  chromium = playwrightRequire('playwright').chromium
  config = JSON.parse(fs.readFileSync(path.join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json'), 'utf8'))
} catch (error) {
  console.error(`Browser automation setup unavailable: ${error.message}`)
  process.exit(75)
}
if (process.platform === 'linux') {
  try { process.env.DISPLAY ||= ':' + fs.readFileSync(path.join(runtime, 'display'), 'utf8').trim() } catch (error) {
    console.error(`Browser display unavailable: ${error.message}`)
    process.exit(75)
  }
}
const temporary = error => Object.assign(error, { exitCode: 75 })
let browser
;(async () => {
  try {
    browser = await chromium.launch({ ...config.browser.launchOptions, timeout: 30000 }).catch(temporary)
    for (const [name, width, height, mobile] of [['desktop', 1440, 900, false], ['mobile', 390, 844, true]]) {
      const context = await browser.newContext({ viewport: { width, height }, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 }).catch(temporary)
      const page = await context.newPage().catch(temporary)
      page.setDefaultNavigationTimeout(45000)
      let response
      try {
        response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 })
      } catch (error) {
        throw temporary(error)
      }
      if (!response || !response.ok()) {
        const status = response?.status()
        const error = new Error(`Preview returned HTTP ${status ?? 'no response'} for ${url}`)
        error.exitCode = !status || [408, 429, 500, 502, 503, 504].includes(status) ? 75 : 1
        throw error
      }
      await page.locator('body').waitFor({ state: 'visible', timeout: 15000 }).catch(error => {
        error.exitCode = 1
        throw error
      })
      await page.waitForFunction(() => document.body && document.body.innerText.trim().length > 0, { timeout: 15000 }).catch(error => {
        error.exitCode = 1
        throw new Error(`Page loaded but rendered no visible text (${name}): ${error.message}`)
      })
      await page.evaluate(async () => { if (document.fonts) await document.fonts.ready; return true })
      await page.screenshot({ path: path.join(output, `final-${name}.png`), fullPage: false, timeout: 30000 }).catch(error => {
        if (error.name === 'TimeoutError' || !browser.isConnected()) throw temporary(error)
        throw error
      })
      console.log(`Captured ${name} ${width}x${height}: ${path.join(output, `final-${name}.png`)}`)
      await context.close().catch(temporary)
    }
  } catch (error) {
    console.error(error)
    process.exitCode = error.exitCode || 1
  } finally {
    if (browser) await browser.close().catch(error => {
      console.error(`Failed to close capture browser: ${error.message}`)
      process.exitCode ||= 75
    })
  }
})()
NODE
