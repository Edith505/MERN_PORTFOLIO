import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
})
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  const origin = process.env.PORTFOLIO_URL || 'http://127.0.0.1:4186'
  const requests = []
  page.on('request', request => requests.push(request))
  await page.goto(origin)
  page.setDefaultTimeout(4500)
  await page.locator('#home').waitFor()
  const monogram = page.locator('header nav a[href="/#home"] img')
  await monogram.evaluate((image) => image.decode())
  assert.equal(
    await monogram.getAttribute('src'),
    await page.locator('link[rel="icon"]').getAttribute('href'),
  )
  await monogram.hover()
  assert.equal(await monogram.evaluate((image) => getComputedStyle(image).transform), 'none')
  await page.evaluate(() => document.fonts.ready)
  assert(await page.evaluate(() => [...document.fonts].some(font => font.family === 'Manrope' && font.status === 'loaded')))
  const cv = page.locator('#home a[download]')
  if (await cv.count()) {
    const response = await page.request.get(
      new URL(await cv.getAttribute('href'), origin).href,
    )
    assert.equal((await response.body()).subarray(0, 5).toString(), '%PDF-')
  }
  for (const width of [
    320, 375, 480, 768, 820, 1024, 1090, 1280, 1440, 1920, 2560,
  ]) {
    await page.setViewportSize({ width, height: 900 })
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      'overflow ' + width,
    )
    await page.locator('#home img').evaluate((i) => i.decode())
    assert.equal(
      await page.locator('header a[href$="#projects"],#projects').count(),
      2,
    )
    assert(
      await page.evaluate(() =>
        [...document.querySelectorAll('a[href*="#"]')].every((a) =>
          document.getElementById(a.hash.slice(1)),
        ),
      ),
    )
    if (width <= 1024) {
      const menu = page.getByRole('button', { name: 'Menu', exact: true })
      await menu.press('Enter')
      await page.keyboard.press('Tab')
      await page.keyboard.press('Escape')
      assert(await menu.evaluate((el) => el === document.activeElement))
      await menu.click()
      await page.locator('header nav a[href="/#experience"]').click()
      assert.equal(await menu.getAttribute('aria-expanded'), 'false')
    } else
      assert(
        await page
          .locator('header nav ul')
          .evaluate(
            (el) =>
              Math.abs(
                el.getBoundingClientRect().left +
                  el.offsetWidth / 2 -
                  innerWidth / 2,
              ) < 2,
          ),
      )
  }
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 850 })
    if (width === 375)
      await page.getByRole('button', { name: 'Menu', exact: true }).click()
    await page.locator('header nav a[href="/#projects"]').click()
    await page.waitForURL('**/#projects')
    const cards = page.locator('#projects article')
    assert.equal(await cards.count(), 5)
    await page
      .locator('#projects button[aria-label="Projets suivants"]')
      .click()
    await page.waitForFunction(
      () => document.getElementById('project-list').scrollLeft > 0,
    )
    await page
      .getByRole('button', { name: 'Infonuagique', exact: true })
      .click()
    assert.equal(await cards.count(), 2)
    await page.getByRole('searchbox').fill('IAM')
    assert.equal(await cards.count(), 1)
    assert.match(await cards.innerText(), /AWS/)
    await page.getByRole('button', { name: 'Effacer', exact: true }).click()
    const ids = ['networking', 'azure', 'devops', 'aws', 'development']
    for (const [index, id] of ids.entries()) {
      const card = cards.nth(index)
      await card.scrollIntoViewIfNeeded()
      await card.locator('img').evaluate((img) => img.decode())
      const title = await card.locator('h3').innerText()
      await card.locator('a').click()
      await page.waitForURL('**/projects/' + id + '-placeholder')
      await page.getByRole('heading', { name: title, exact: true, level: 1 }).waitFor()
      assert.match(
        await page.locator('article header').innerText(),
        /En préparation/,
      )
      await page.locator('details summary').click()
      assert.equal(await page.locator('details li').count(), 4)
      await page.getByText('Retour aux projets').click()
      await page.locator('#projects').waitFor()
      await page.waitForFunction(
        () =>
          document.getElementById('projects').getBoundingClientRect().top <
          innerHeight,
      )
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.getByRole('button', { name: 'Sécurité', exact: true }).click()
  assert.equal(await page.locator('#skills article').count(), 1)
  await page.getByRole('button', { name: 'Toutes' }).click()
  assert.equal(await page.locator('#skills article').count(), 6)
  await page.locator('summary').first().press('Enter')
  assert(
    await page
      .locator('details')
      .first()
      .evaluate((el) => el.open),
  )
  await page.getByRole('button', { name: 'Switch to English' }).click()
  await page.reload()
  await page.locator('html[lang=en-CA]').waitFor({ state: 'attached' })
  assert.match(await page.title(), /Networking/)
  assert.equal(await page.locator('#projects article').count(), 5)
  await page
    .getByRole('link', { name: 'View project · Cisco Enterprise Network' })
    .click()
  await page.reload()
  await page
    .getByRole('heading', { name: 'Cisco Enterprise Network' })
    .waitFor()
  await page.getByRole('link', { name: 'M Eddy, home' }).press('Enter')
  await page.locator('#home').waitFor()
  await page.locator('header nav a[href="/#projects"]').click()
  await page.waitForURL('**/#projects')
  await page.locator('#name').fill('Test')
  await page.locator('#email').fill('invalid')
  assert.equal(
    await page.locator('form').evaluate((el) => el.checkValidity()),
    false,
  )
  await page.locator('#email').fill('example@example.org')
  await page.locator('#message').fill('Test & Québec')
  await page.locator('[type=submit]').click()
  assert.match(
    decodeURIComponent(await page.locator('form a[href^="mailto:"]').getAttribute('href')),
    /Test & Québec/,
  )
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (value) => (window.copied = value) },
    }),
  )
  await page.getByRole('button', { name: 'Copy email' }).click()
  await page.getByText('Email copied.').waitFor()
  assert.equal(
    await page.evaluate(() => window.copied),
    await page.locator('#contact a[href^="mailto:"]').first().innerText(),
  )
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.reload()
  await page.waitForFunction(
    () =>
      document.querySelector('#home').getAnimations({ subtree: true }).length >
      0,
  )
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 375, height: 850 })
  await page.getByRole('button', { name: 'Menu', exact: true }).click()
  await page.getByRole('button', { name: 'Passer au français' }).click()
  assert.equal(await page.locator('html').getAttribute('lang'), 'fr-CA')
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 850 })
    for (const path of ['privacy', 'legal', 'accessibility']) {
      await page.locator('footer a[href="/' + path + '"]').press('Enter')
      await page.waitForURL(origin + '/' + path)
      assert.equal((await page.reload()).status(), 200)
      for (const locale of ['fr', 'en']) {
        await page.locator('html[lang="' + locale + '-CA"]').waitFor({ state: 'attached' })
        const title = await page.locator('h1').innerText()
        assert.equal(await page.title(), title + ' | M Eddy')
        assert.equal(await page.locator('meta[property="og:title"]').getAttribute('content'), await page.title())
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
        if (width === 320) await page.locator('header button[aria-controls]').click()
        await page.locator('header button[lang]').click()
        if (width === 320) await page.keyboard.press('Escape')
      }
      await page.locator('footer a[href="#root"]').press('Enter')
      await page.waitForFunction(() => window.scrollY === 0)
    }
    for (const id of ['home','about','skills','experience','projects','contact']) {
      await page.goto(origin + '/legal')
      await page.locator('footer nav a[href="/#' + id + '"]').press('Enter')
      await page.waitForURL('**/#' + id)
      await page.waitForFunction(target => {
        const box = document.getElementById(target)?.getBoundingClientRect()
        return box && box.top >= 0 && box.top < innerHeight
      }, id)
    }
  }
  assert.equal((await page.request.get(origin + '/licenses.txt')).status(), 200)
  assert.deepEqual(await page.context().cookies(), [])
  assert.deepEqual(await page.evaluate(() => Object.entries(localStorage)), [['language', 'fr']])
  assert.equal(await page.evaluate(() => sessionStorage.length), 0)
  assert(requests.every(req => new URL(req.url()).origin === origin && req.method() === 'GET'))
  for (const route of ['/projects/unknown-project', '/inconnu']) {
    await page.goto(origin + route)
    await page.getByText('Page introuvable').waitFor()
  }
  assert.deepEqual(errors, [])
  console.log(
    '11 widths, keyboard, filters, disclosures, locale, routes, clipboard and draft passed.',
  )
} finally {
  await browser.close()
}
