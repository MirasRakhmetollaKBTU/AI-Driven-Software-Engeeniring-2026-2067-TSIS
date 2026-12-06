"""Exercise the static Angular build in Chromium without exposing a network server."""
import argparse
import math
import mimetypes
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BUILD = ROOT / 'dist' / 'personal-research-journey' / 'browser'
ORIGIN = 'http://personal-journey.test'
LOCALES = {'kk': 'Қазақша', 'ru': 'Русский', 'en': 'English'}
COUNTS = [6, 5, 6, 6, 6]


def serve_built_file(route):
    url = urlparse(route.request.url)
    path = (BUILD / (url.path.lstrip('/') or 'index.html')).resolve()
    if url.scheme != 'http' or url.netloc != 'personal-journey.test':
        route.abort()
    elif not path.is_relative_to(BUILD) or not path.is_file():
        route.fulfill(status=404, body='Not found')
    else:
        route.fulfill(path=str(path), content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')


def run(browser, output):
    context = browser.new_context(has_touch=True, is_mobile=True, viewport=dict(width=1440, height=900))
    context.route('**/*', serve_built_file)
    page = context.new_page()
    page.set_default_timeout(4000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.add_init_script("""window.playCount=0;
        const start=AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start=function(...a){ window.playCount++; return start.apply(this,a) };""")
    find = page.locator
    master = find('.master')
    keys = find('.keys button')
    toggles = find('.switches button')
    dials = find('.knob')
    menu = find('nav button')

    def capture(name):
        if output:
            output.mkdir(exist_ok=True, parents=True)
            page.evaluate('document.fonts.ready')
            page.screenshot(path=output / ('radio-' + name + '.png'), animations='disabled')

    from datetime import datetime
    page.clock.install(time=datetime(2026, 12, 6, 11, 59, 50).astimezone())
    page.goto(ORIGIN)
    expect(find('.clock')).to_have_attribute('aria-label', 'Local time 11:59 AM')
    page.clock.fast_forward(12000)
    expect(find('.clock')).to_have_attribute('aria-label', 'Local time 12:00 PM')
    expect(master).to_have_attribute('aria-checked', 'false')
    expect(find('.glass.active')).to_have_count(0)
    assert page.evaluate('playCount') == 0
    page.wait_for_timeout(400)
    print('Chrome', browser.version, 'Three.js canvas', find('canvas').get_attribute('data-rendered'))
    capture('desktop-off')
    toggles.first.focus()
    page.keyboard.press('Tab')
    expect(master).to_be_focused()
    assert master.evaluate("e=>getComputedStyle(e).outlineStyle") != 'none' 
    master.press('Space')
    expect(find('.glass.active')).to_have_count(3)
    assert page.evaluate('playCount') == 1
    capture('desktop-on')
    find('.utility button').first.click()
    toggles.first.click()
    expect(find('.glass.active')).to_have_count(2)
    master.click()
    expect(find('.glass.active')).to_have_count(0)
    toggles.last.click()
    master.click()
    expect(find('.glass.active')).to_have_count(0)
    toggles.last.click()
    expect(find('.glass.active')).to_have_count(2)
    toggles.first.click()
    expect(find('.glass.active')).to_have_count(3)
    assert page.evaluate('playCount') == 1
    find('.utility button').first.click()
    assert page.evaluate('playCount') == 2
    print('PASS cold start, audio gesture/mute, master, individual latches and restoration')
    dials.nth(1).press('Home')
    expect(find('.radio')).to_have_css('filter', 'brightness(0.76)')
    dials.nth(1).press('End')
    expect(find('.radio')).to_have_css('filter', 'brightness(1.06)')
    dials.last.press('ArrowRight')
    expect(menu.nth(1)).to_have_attribute('aria-current','true')
    def turn(knob, degrees):
        box = knob.bounding_box()
        x, y = box['x'] + box['width']/2, box['y'] + box['height']/2
        radius = box['width'] * 0.29
        page.mouse.move(x, y - radius)
        page.mouse.down()
        for step in range(1, 9):
            angle = math.radians(degrees * step / 8)
            page.mouse.move(x + radius * math.sin(angle), y - radius * math.cos(angle))
        page.mouse.up()

    turn(dials.last, 54)
    expect(menu.nth(3)).to_have_attribute('aria-current','true')
    for i,n in enumerate(COUNTS):
        keys.nth(2).click()
        expect(find('details')).to_have_count(n)
        find('summary').first.click()
        expect(find('details').first).to_have_attribute('open','')
        keys.nth(3).click()
        keys.nth(1).click()
    menu.nth(5).click()
    keys.nth(0).click()
    keys.nth(2).click()
    expect(find('.display h3')).to_contain_text('Biosignals')
    keys.last.click()
    expect(find('.display button')).to_have_count(5)
    menu.nth(9).click()
    expect(find('a')).to_have_attribute('href','https://github.com/MirasRakhmetolla')
    expect(menu).to_have_count(11)
    expect(find('input,form')).to_have_count(0)
    print('PASS keyboard and pointer dials, brightness, 29 courses, interests, Enter/Back, contact')
    for index, selector, file in [(1, '.campus-photo', 'university.webp'), (2, '.campus-photo', 'school.webp')]:
        menu.nth(index).click()
        image = find(selector)
        expect(image).to_have_attribute('src', './assets/portfolio/' + file)
        assert image.evaluate('async image => { await image.decode(); return image.naturalWidth > 0 }')
    assert find('prj-portrait img').evaluate('async image => { await image.decode(); return image.naturalWidth > 0 }')
    assert find('.picture .glass').evaluate("""e=>getComputedStyle(e,'::before').animationName==='flicker' &&
        getComputedStyle(e,'::after').backgroundImage.includes('repeating-linear-gradient')""")
    page.emulate_media(reduced_motion='reduce')
    assert find('.picture .glass').evaluate("e=>getComputedStyle(e,'::before').animationName==='none'")
    print('PASS public photos and CRT overlays, reduced motion')
    page.reload()
    expect(master).to_be_visible()
    assert not find('canvas').get_attribute('data-rendered')
    for w,h in [(320,568),(375,812),(390,844),(844,390),(768,1024),(1024,768),(1440,900)]:
        page.set_viewport_size({'width':w,'height':h})
        page.reload()
        expect(master).to_be_visible()
        if w==390:
            dials.first.press('End')
            capture('mobile-off')
        master.tap()
        expect(find('.glass.active')).to_have_count(3)
        phone = min(w, h) < 600 or w < 760
        assert bool(find('.stage.reading').count()) == phone
        if phone:
            expect(find('.identity-group .clock')).to_be_visible()
            expect(find('.dial-group .knob')).to_have_count(3)
            assert find('.output .glass').evaluate('e=>e.offsetHeight>=310')
        if w==390:
            capture('mobile-on')
            dials.first.scroll_into_view_if_needed()
            turn(dials.first, 60)
            expect(find('html')).to_have_attribute('lang', 'kk')
            turn(dials.first, -60)
            expect(find('html')).to_have_attribute('lang', 'en')
            expect(find('.stage')).not_to_have_class('stage rotated')
            expect(find('.mode')).to_have_count(0)
        assert find('.picture .glass').evaluate('e=>Math.abs(e.offsetHeight-e.offsetWidth)<2')
        for lang in LOCALES:
            dials.first.tap()
            expect(find('html')).to_have_attribute('lang', lang)
            expect(find('.glowing')).to_have_count(int(lang=='en'))
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            if not phone: assert find('.radio').evaluate("""e=>{const r=e.getBoundingClientRect();return r.left>=-1&&r.top>=-1&&r.bottom<=innerHeight+1&&r.right<=innerWidth+1}"""),(w,lang)
            for i in range(11):
                menu.nth(i).evaluate('e=>e.click()')
                expect(menu.nth(i)).to_have_attribute('aria-current','true')
                assert find('.display').evaluate("e=>e.scrollWidth<=e.clientWidth+1"),(w,lang,i)
            dials.last.tap()
            expect(menu.first).to_have_attribute('aria-current','true')
            menu.nth(3).tap()
            keys.nth(1).tap()
            expect(find('.display button').nth(1)).to_have_class('selected')
            keys.nth(2).tap()
            expect(find('details')).to_have_count(5)
            keys.nth(3).tap()
            expect(find('.display button')).to_have_count(5)
        print('PASS touch, bounds, all 11 sections in kk/ru/en',w,h)
    dials.first.tap()
    page.goto(ORIGIN+'/#/login')
    page.reload()
    master.tap()
    expect(find('html')).to_have_attribute('lang','kk')
    expect(find('.display')).to_contain_text('Бет табылмады.')
    expect(find('input,form')).to_have_count(0)
    assert not errors,errors
    page.emulate_media(reduced_motion='no-preference')
    page.add_init_script('window.WebGL2RenderingContext = undefined')
    page.reload()
    master.click()
    expect(find('.display')).to_contain_text('Бет табылмады.')
    expect(dials.last).to_be_enabled()
    dials.last.press('End')
    expect(menu.last).to_have_attribute('aria-current','true')
    assert not find('canvas').get_attribute('data-rendered')
    print('PASS clock transition, visible keyboard focus and no-WebGL fallback')
    print('PASS locale retention and removed-route fallback, no page exceptions')
    context.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--screenshots', type=Path)
    args = parser.parse_args()
    with sync_playwright() as playwright:
        with playwright.chromium.launch(channel='chrome', timeout=15000) as browser:
            run(browser, args.screenshots)
