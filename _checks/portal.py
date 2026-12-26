"""Prueba de navegador. Usar con Python, Playwright y Chromium."""
import sys
from urllib.parse import unquote
from playwright.sync_api import sync_playwright

base = sys.argv[1].rstrip('/') + '/'
errors = []
with sync_playwright() as api:
    browser = api.chromium.launch(executable_path='/usr/bin/chromium')
    for width in [1440, 390, 320, 810, 1060]:
        page = browser.new_page(viewport=dict(width=width, height=850), reduced_motion='reduce',
                                permissions=['clipboard-read', 'clipboard-write'])
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
        page.set_default_timeout(4000)
        page.goto(base)
        def verify():
            assert page.evaluate('document.body.scrollWidth <= innerWidth'), (width, page.url)
            assert page.evaluate('Array.from(document.images).every(i=>i.naturalWidth>0)')
            assert page.locator('h1').count() == 1
            assert not errors, errors
        verify()
        if width in [1440,390]:
            page.screenshot(path=f'/tmp/portal-{width}.png',full_page=True)
        urls = page.locator('.services a').evaluate_all('links=>links.map(a=>a.href)')
        assert len(set(urls)) == 5
        page.click('#theme')
        page.reload()
        assert page.locator('body.light').count()
        if width <= 1050:
            page.click('#menu')
        page.click('nav a[href$="#atencion"]')
        for i in range(3):
            page.click(f'.cards [data-open="{i}"]')
            assert page.locator('#service').is_visible() == (i == 0)
            message = f'Prueba {i} ñ & #'
            page.fill('textarea', message)
            page.click('form .action')
            assert page.evaluate('navigator.clipboard.readText()') == message
            assert unquote(page.locator('#email').get_attribute('href')).endswith(message)
            page.keyboard.press('Escape')
        with page.expect_download() as file:
            page.click('a[download]')
        assert 'assi@enet.cu' in file.value.path().read_text()
        for url in [base+'about/',base+'admin/'] + urls:
            page.goto(url)
            verify()
            if url not in urls:
                continue
            if width == 1440 and 'software' in url:
                page.screenshot(path='/tmp/ficha.png',full_page=True)
            page.click('.detail [data-intent="Soporte técnico"]')
            assert 'Problema observado' in page.input_value('textarea')
            page.keyboard.press('Escape')
            page.click('.detail [data-intent="Cotización"]')
            assert 'Plazo deseado' in page.input_value('textarea')
            title = page.inner_text('h1')
            assert page.input_value('#service') == title
            assert title in page.input_value('textarea')
            page.fill('textarea',message)
            page.select_option('#service','')
            page.select_option('#service',title)
            assert page.input_value('textarea') == message
            with page.expect_download() as file:
                page.click('#save')
            assert file.value.path().read_text() == message
            page.keyboard.press('Escape')
        print(width, 'OK', flush=True)
        page.close()
