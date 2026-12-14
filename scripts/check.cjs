// Run against the local preview only. No external requests or form submissions.
const assert = require('node:assert/strict')
const { chromium, webkit } = require('playwright')

const base = 'http://127.0.0.1:4322'
const writer = 'http://127.0.0.1:4321'
const workspaces = { write: 'writing', plan: 'planning', research: 'research', revise: 'revisions' }

async function checkCoast(page) {
  const art = page.locator('.bay img')
  await art.evaluateAll(images => Promise.all(images.map(img => img.decode())))
  const controls = page.locator('.studio-products')
  const before = await controls.boundingBox()
  await page.mouse.move(80, 310)
  await page.waitForFunction(() => document.querySelector('.bay img:last-child').getBoundingClientRect().x >
    document.querySelector('.bay').getBoundingClientRect().x + 4)
  await page.mouse.move(1180, 330)
  await page.waitForFunction(() => document.querySelector('.bay img:last-child').getBoundingClientRect().x <
    document.querySelector('.bay').getBoundingClientRect().x - 4)
  assert.deepEqual(await controls.boundingBox(), before)
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.waitForFunction(() => [...document.querySelectorAll('.bay img')].every(img =>
    getComputedStyle(img).translate === 'none' && getComputedStyle(img).animationName === 'none'))
  await page.emulateMedia({reducedMotion:'no-preference'})
}

async function checkLandscape(page, mobile) {
  const scene = page.locator('.writer-landscape')
  await scene.locator('img').evaluate(img => img.decode())
  if (!mobile) {
    await scene.locator('canvas').first().waitFor({state:'visible'})
    assert.ok(await scene.evaluate(el => {
      const source = el.querySelector('img')
      const planes = [...el.querySelectorAll('.scene-layers canvas')]
      return getComputedStyle(el).filter === 'none' && planes.length === 4 && planes.every(layer =>
        getComputedStyle(layer).opacity === '1' && getComputedStyle(layer).scale === getComputedStyle(source).scale)
    }))
    await page.emulateMedia({reducedMotion:'reduce'})
    await scene.locator('canvas').first().waitFor({state:'detached'})
    await page.emulateMedia({reducedMotion:'no-preference'})
  } else {
    assert.equal(await scene.locator('canvas').count(), 0)
  }
}

async function check(engine) {
  const browser = await engine.launch()
  try {
    for (const mobile of [false, true]) {
      const page = await browser.newPage({
        hasTouch: mobile,
        viewport: { width: mobile ? 390 : 1280, height: 820 },
        reducedMotion: mobile ? 'reduce' : 'no-preference',
        javaScriptEnabled: !mobile
      })
      const errors = []
      await page.route('**/*', route => {
        const url = new URL(route.request().url())
        if (url.origin === base || url.origin === writer) return route.continue()
        errors.push('Unexpected request to ' + url.origin)
        return route.abort()
      })
      page.on('pageerror', e => errors.push(e.message))
      page.on('response', response => {
        if (response.status() >= 400) errors.push(response.url())
      })
      const follow = async locator => {
        if (mobile) return locator.tap()
        await locator.focus()
        return page.keyboard.press('Enter')
      }

      for (const route of ['/', '/kingsley-writer']) {
        await page.goto(base + route)
        assert.equal(await page.locator('h1').count(), 1)
        await page.evaluate(() => document.fonts.ready)
        assert.ok(await page.evaluate(() => [...document.fonts].some(face =>
          face.family === 'Lora' && face.style === 'italic' && face.weight === '400' && face.status === 'loaded')))
        const marks = await page.locator('.writer-name').evaluateAll(names => names.map(name => {
          const writer = name.querySelector('i')
          const normal = getComputedStyle(name)
          const accent = getComputedStyle(writer)
          return [name.firstChild.textContent.trim(), normal.fontStyle, writer.textContent.replace(/\.$/, ''),
            accent.fontStyle, accent.fontFamily.includes('Lora') && accent.fontWeight === '400', normal.color !== accent.color]
        }))
        assert.deepEqual(marks, Array(2).fill(['Kingsley', 'normal', 'Writer', 'italic', true, true]))
        for (const width of [320, 390, 768, 881, 1440]) {
          await page.setViewportSize({ width, height: 820 })
          for (const size of ['100%', '200%']) {
            const dimensions = await page.evaluate(async size => {
              document.documentElement.style.fontSize = size
              await document.fonts.ready
              const rect = selector => document.querySelector(selector).getBoundingClientRect()
              return {
                overflow: document.documentElement.scrollWidth - innerWidth,
                overlaps: rect('header').bottom > rect('.hero__content,.writer-copy').top
              }
            }, size)
            assert.deepEqual(dimensions, {overflow:0, overlaps:false}, engine.name() + route + ' ' + width + 'px ' + size)
          }
        }
      }
      await page.setViewportSize({width:mobile ? 390 : 1280, height:820})
      await page.goto(base + '/')
      if (!mobile) await checkCoast(page)
      await follow(page.locator('.studio-products a[href="#neon-landing"]'))
      await page.waitForURL(base + '/#neon-landing')
      const game = page.locator('.game__cta a[href="/neon-landing"]')
      await game.scrollIntoViewIfNeeded()
      await follow(game)
      await page.waitForURL(base + '/neon-landing')
      await page.goto(base + '/')
      await follow(page.locator('.studio-products a[href="#kingsley-writer"]'))
      await page.waitForURL(base + '/#kingsley-writer')
      const explore = page.locator('#kingsley-writer a')
      await page.waitForFunction(() => getComputedStyle(document.querySelector('.writer-copy')).opacity === '1')
      await checkLandscape(page, mobile)
      await follow(explore)
      await page.waitForURL(base + '/kingsley-writer')
      await checkLandscape(page, mobile)
      await follow(page.locator('a[href="#tour"]'))
      await page.waitForURL(base + '/kingsley-writer#tour')
      for (const [id, path] of Object.entries(workspaces)) {
        if (mobile) await page.locator('label[for=' + id + ']').tap()
        else if (id === 'write') await page.locator('#write').focus()
        else await page.keyboard.press('ArrowRight')
        const active = page.locator('.writer-panel:visible')
        assert.equal(await active.count(), 1)
        assert.ok(await page.locator('#' + id).isChecked())
        assert.equal(await active.locator('a').getAttribute('href'), writer + '/features/' + path)
        await active.locator('img').scrollIntoViewIfNeeded()
        await active.locator('img').evaluate(img => img.decode())
      }
      const links = await page.locator('a').evaluateAll(links => links.map(a => a.href))
      for (const url of new Set(links)) {
        assert.ok([base, writer].includes(new URL(url).origin))
        assert.equal((await page.request.get(url, {maxRedirects:0})).status(), 200, url)
      }
      assert.deepEqual(errors, [])
      console.log(engine.name(), mobile ? 'touch and no script' : 'keyboard', 'passed')
      await page.close()
    }
  } finally {
    await browser.close()
  }
}
;(async () => {
  await check(chromium)
  await check(webkit)
})().catch(error => { console.error(error); process.exitCode = 1 })
