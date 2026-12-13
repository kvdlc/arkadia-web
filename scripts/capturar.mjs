/**
 * Capturas y verificación de Residencial Arkadia.
 *
 * Uso: node scripts/capturar.mjs [url]
 *
 * Requiere el navegador compartido de Blis Corp (Playwright + Chromium).
 * Deja las capturas en `capturas/`, imprime un resumen JSON y cierra el
 * navegador al terminar.
 */
import { createRequire } from 'node:module'
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const require = createRequire('/workspace/.tools/package.json')
const { chromium } = require('playwright')

const URL = process.argv[2] ?? 'http://127.0.0.1:3110/'
const SALIDA = '/workspace/arkadia-web/capturas'

await mkdir(SALIDA, { recursive: true })

const navegador = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})

const resumen = {}

async function nuevaPagina(ancho, alto, url = URL) {
  const contexto = await navegador.newContext({
    viewport: { width: ancho, height: alto },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
    locale: 'es-EC',
    serviceWorkers: 'block',
  })
  const pagina = await contexto.newPage()
  const errores = []
  pagina.on('console', (mensaje) => {
    if (mensaje.type() === 'error') errores.push(mensaje.text())
  })
  pagina.on('pageerror', (error) => errores.push(String(error)))
  await pagina.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await pagina.evaluate(() => document.fonts.ready)
  await pagina.waitForTimeout(700)
  return { contexto, pagina, errores }
}

/** Recorre la página para que carguen las imágenes con lazy loading. */
async function cargarLazy(pagina) {
  const alto = await pagina.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < alto; y += 650) {
    await pagina.evaluate((posicion) => window.scrollTo(0, posicion), y)
    await pagina.waitForTimeout(70)
  }
  await pagina.evaluate(() => window.scrollTo(0, 0))
  await pagina.waitForTimeout(400)
}

async function desborde(pagina) {
  return pagina.evaluate(() => {
    const doc = document.documentElement
    const culpables = []
    if (doc.scrollWidth > doc.clientWidth + 1) {
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect()
        if (r.right > doc.clientWidth + 1 || r.left < -1) {
          culpables.push({
            tag: el.tagName,
            clase: (el.getAttribute('class') ?? '').slice(0, 120),
            derecha: Math.round(r.right),
            izquierda: Math.round(r.left),
          })
        }
      }
    }
    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
      culpables: culpables.slice(0, 12),
    }
  })
}

async function imagenesRotas(pagina) {
  return pagina.evaluate(() =>
    [...document.images]
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.getAttribute('src')),
  )
}

async function ocultarFijos(pagina) {
  await pagina.addStyleTag({
    content:
      'header{display:none!important}.wa-flotante{display:none!important}.fixed.bottom-24{display:none!important}',
  })
}

try {
  // ---------- Desktop 1440 ----------
  {
    const { contexto, pagina, errores } = await nuevaPagina(1440, 900)
    await cargarLazy(pagina)

    await pagina.screenshot({ path: join(SALIDA, 'hero-desktop.png') })
    await pagina.locator('#proyecto').scrollIntoViewIfNeeded()
    await pagina.waitForTimeout(200)
    await pagina.screenshot({ path: join(SALIDA, 'proyecto-desktop.png') })

    const hotspots = await pagina.locator('#plano button[aria-label^="Lote C"]').count()
    await pagina.locator('#plano').scrollIntoViewIfNeeded()
    await pagina.waitForTimeout(200)
    await pagina.screenshot({ path: join(SALIDA, 'plano-desktop.png') })

    // Selecciona C11 y comprueba el panel.
    const c11 = pagina.locator('#plano button[aria-label^="Lote C11"]').first()
    if (await c11.count()) {
      await c11.click()
      await pagina.waitForTimeout(300)
    }
    const panel = (await pagina.locator('[data-testid="lote-seleccionado"]').textContent())?.trim()
    const panelTexto = (await pagina.locator('#plano').innerText()).includes('937,25')

    const filas = await pagina.locator('#ficha tbody tr').count()
    await pagina.locator('#ficha').scrollIntoViewIfNeeded()
    await pagina.waitForTimeout(200)
    await pagina.screenshot({ path: join(SALIDA, 'ficha-desktop.png') })

    const fotos = await pagina.locator('#galeria button[aria-label^="Ampliar:"]').count()
    await pagina.locator('#galeria').scrollIntoViewIfNeeded()
    await pagina.waitForTimeout(200)
    await pagina.screenshot({ path: join(SALIDA, 'galeria-desktop.png') })

    await pagina.screenshot({ path: join(SALIDA, 'home-desktop-full.png'), fullPage: true })

    const datos = await desborde(pagina)
    const rotas = await imagenesRotas(pagina)

    await ocultarFijos(pagina)
    for (const [id, archivo] of [
      ['proyecto', 'sec-proyecto.png'],
      ['plano', 'sec-plano.png'],
      ['ficha', 'sec-ficha.png'],
      ['amenidades', 'sec-amenidades.png'],
      ['servicios', 'sec-servicios.png'],
      ['galeria', 'sec-galeria.png'],
      ['ubicacion', 'sec-ubicacion.png'],
      ['contacto', 'sec-contacto.png'],
    ]) {
      const el = pagina.locator(`#${id}`)
      if (await el.count()) {
        await el.scrollIntoViewIfNeeded()
        await pagina.waitForTimeout(250)
        await el.screenshot({ path: join(SALIDA, archivo) }).catch(() => {})
      }
    }

    resumen.desktop = {
      ...datos,
      rotas,
      errores,
      hotspots,
      filas,
      fotos,
      loteSeleccionado: panel,
      panelMuestra937: panelTexto,
    }
    await contexto.close()
  }

  // ---------- Tablet 1024 ----------
  {
    const { contexto, pagina, errores } = await nuevaPagina(1024, 768)
    await cargarLazy(pagina)
    await pagina.screenshot({ path: join(SALIDA, 'hero-tablet.png') })
    await pagina.locator('#plano').scrollIntoViewIfNeeded()
    await pagina.waitForTimeout(250)
    await pagina.screenshot({ path: join(SALIDA, 'plano-tablet.png') })
    const datos = await desborde(pagina)
    const rotas = await imagenesRotas(pagina)
    resumen.tablet = { ...datos, rotas, errores }
    await contexto.close()
  }

  // ---------- Móvil 390 ----------
  {
    const { contexto, pagina, errores } = await nuevaPagina(390, 844)
    await cargarLazy(pagina)
    await pagina.screenshot({ path: join(SALIDA, 'hero-movil.png') })

    const abrir = pagina.getByRole('button', { name: 'Abrir menú' })
    if (await abrir.count()) {
      await abrir.click()
      await pagina.waitForTimeout(400)
      await pagina.screenshot({ path: join(SALIDA, 'menu-movil.png') })
      const cerrar = pagina.getByRole('button', { name: 'Cerrar menú' })
      if (await cerrar.count()) await cerrar.click()
      await pagina.waitForTimeout(300)
    }

    await ocultarFijos(pagina)

    const plano = pagina.locator('#plano')
    if (await plano.count()) {
      await plano.scrollIntoViewIfNeeded()
      await pagina.waitForTimeout(300)
      await pagina.screenshot({ path: join(SALIDA, 'plano-movil.png') })
    }

    const ficha = pagina.locator('#ficha')
    if (await ficha.count()) {
      await ficha.scrollIntoViewIfNeeded()
      await pagina.waitForTimeout(300)
      await ficha.screenshot({ path: join(SALIDA, 'ficha-movil.png') })
    }

    const galeria = pagina.locator('#galeria')
    if (await galeria.count()) {
      await galeria.scrollIntoViewIfNeeded()
      await pagina.waitForTimeout(300)
      await galeria.screenshot({ path: join(SALIDA, 'galeria-movil.png') })
      const foto = pagina.locator('#galeria button[aria-label^="Ampliar:"]').first()
      if (await foto.count()) {
        await foto.click()
        await pagina.waitForTimeout(500)
        await pagina.screenshot({ path: join(SALIDA, 'galeria-visor.png') })
        const cerrarVisor = pagina.getByRole('button', { name: 'Cerrar el visor' })
        if (await cerrarVisor.count()) await cerrarVisor.click()
        await pagina.waitForTimeout(300)
      }
    }

    const contacto = pagina.locator('#contacto')
    if (await contacto.count()) {
      await contacto.scrollIntoViewIfNeeded()
      await pagina.waitForTimeout(300)
      await contacto.screenshot({ path: join(SALIDA, 'contacto-movil.png') })
    }

    const datos = await desborde(pagina)
    const rotas = await imagenesRotas(pagina)
    resumen.movil = { ...datos, rotas, errores }
    await contexto.close()
  }

  // ---------- Política de privacidad ----------
  for (const [ancho, alto, archivo] of [
    [1440, 900, 'politica-desktop.png'],
    [390, 844, 'politica-movil.png'],
  ]) {
    const { contexto, pagina, errores } = await nuevaPagina(
      ancho,
      alto,
      `${URL.replace(/\/$/, '')}/politica-de-privacidad`,
    )
    await pagina.screenshot({ path: join(SALIDA, archivo) })
    const datos = await desborde(pagina)
    resumen[archivo.includes('movil') ? 'privacidadMovil' : 'privacidadDesktop'] = {
      ...datos,
      errores,
    }
    await contexto.close()
  }
} finally {
  await navegador.close()
}

console.log(JSON.stringify(resumen, null, 2))
