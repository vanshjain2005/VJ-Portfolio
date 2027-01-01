import json
import os
import re
import socket
import sys
import threading
import urllib.error
import urllib.request
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright

PORTFOLIO_DIR = Path(r"C:\Users\Shashank Jain\.gemini\antigravity\scratch\vj-portfolio").resolve()
GROUND_TRUTH_PATH = Path(
    r"C:\Users\Shashank Jain\.gemini\antigravity\scratch\teamwork_tmp\e66e57a4-a6dd-435e-82c0-810938cc26d0\ref_vansh\vansh_extracted_full.json"
)
SHOTS_DIR = Path(
    r"C:\Users\Shashank Jain\.gemini\antigravity\scratch\teamwork_tmp\e66e57a4-a6dd-435e-82c0-810938cc26d0\verify_shots"
)
SCRATCH_CWD = Path(
    r"C:\Users\Shashank Jain\.gemini\antigravity\scratch\teamwork_tmp\e66e57a4-a6dd-435e-82c0-810938cc26d0"
)

EXPECTED_ASSETS = [
    "/",
    "assets/favicon.svg",
    "styles/tokens.css",
    "styles/base.css",
    "styles/sections.css",
    "js/data.js",
    "js/effects.js",
    "js/interactions.js",
    "js/main.js",
    "assets/fonts/archivo-latin.woff2",
    "assets/fonts/geist-latin.woff2",
    "assets/fonts/jetbrains-mono-latin.woff2",
    "assets/images/hero-portrait.png",
    "assets/images/portrait.jpg",
    "assets/images/farline-real.png",
    "assets/images/inaura-real.png",
    "assets/images/nova-real.png",
    "assets/images/rakshi-real.png",
    "assets/images/ishika-real.png",
    "assets/images/unjudged-real.png",
    "assets/images/kinship-real.png",
]

FORBIDDEN_STRINGS = [
    # Kaushik reference strings
    "kaushik",
    "kaushikpjain",
    "kaushik_jain5",
    "kaushikpjain57",
    "krunal randive",
    "tiyasha ghosh",
    "srm institute",
    "srm ist",
    "kattankulathur",
    "dentsu",
    "manyata tech park",
    "andhra loyola",
    "harper's high school",
    "abap cloud",
    "sap certified",
    "cisco python essentials",
    "precog",
    "dualscope",
    "icetci",
    "icccnt",
    "cert r4.2",
    "insider threat",
    "ai interview simulator",
    "enterprise knowledge assistant",
    "object counting in images",
    "railway system dbms",
    "doctime",
    "9.35",
    "6th semester",
    "may 2027",
    "code craft chase",
    "dbms query quest",
    "qwen3",
    "kaushik-portfolio-nine.vercel.app",
    "10.1109/ICETCI",
    "1JKx8mmZobP3rVvBgO28JO5z-Jk0h6U-D",
    # Benchmark portfolio strings
    "rauno",
    "freiberg",
    "devouring details",
    "paco",
    "coursey",
    "emil",
    "kowalski",
    "sonner",
    "vaul",
    "dennis",
    "snellenberg",
    "brittany",
    "chiang",
    "klaviyo",
    "korok",
    "maxime",
    "heckel",
    "aristide",
    "benoist",
    "jesper",
    "landberg",
    "lynn",
    "fisher",
    "leerob",
    "lee robinson",
    "lusion",
    "bruno",
    "simon",
]

EXPECTED_MILESTONES = [
    "400+ LeetCode Algorithms Solved",
    "Algo University Fellowship",
    "Myntra HackerRamp Finalist",
    "Creative WebGL & 3D Shaders",
    "Full-Stack Architecture Honors",
    "CodeChef Competitive Distinction",
    "GenAI & LLM Architecture",
    "40k+ Community Mentorship",
]

EXPECTED_MODE_1 = [
    "Custom Portfolio Websites",
    "Business & Brand Websites",
    "Interactive & 3D Websites",
    "High-Converting Landing Pages",
    "Smart AI Web Tools",
    "Custom Web Applications",
]

EXPECTED_MODE_2 = [
    "Design + Development Together",
    "Built Custom Around Your Brand",
    "Looks Great on Every Screen",
    "Under 1-Second Loading",
    "Engaging & Smooth Motion",
    "Built to Get You Results",
]

TEXT_FILE_EXTENSIONS = {
    ".html",
    ".css",
    ".js",
    ".mjs",
    ".json",
    ".svg",
    ".md",
    ".txt",
    ".py",
    ".yml",
    ".yaml",
}


class QuietStaticHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript; charset=utf-8",
        ".mjs": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".svg": "image/svg+xml",
        ".woff2": "font/woff2",
        ".png": "image/png",
        ".jpg": "image/jpeg",
    }

    def log_message(self, format, *args):
        pass


def start_static_server(directory: Path):
    handler = partial(QuietStaticHandler, directory=str(directory))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, port


def verify_http_assets(base_url: str):
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    for rel in EXPECTED_ASSETS:
        url = f"{base_url}/" if rel == "/" else f"{base_url}/{rel}"
        req = urllib.request.Request(url, method="GET")
        try:
            with opener.open(req, timeout=10) as resp:
                status = resp.status
                body = resp.read()
        except urllib.error.HTTPError as e:
            raise AssertionError(f"HTTP {e.code} fetching {url}") from e
        assert status == 200, f"Expected 200 for {url}, got {status}"
        assert len(body) > 0, f"Empty response body for {url}"
    print(f"[PASS] HTTP 200 verified for all {len(EXPECTED_ASSETS)} assets on {base_url}")


def attach_runtime_listeners(page, errors: dict):
    page.on(
        "console",
        lambda msg: errors["console"].append(msg.text) if msg.type == "error" else None,
    )
    page.on("pageerror", lambda exc: errors["page"].append(str(exc)))
    page.on(
        "requestfailed",
        lambda req: errors["failed"].append(
            f"{req.url} ({req.failure})"
        ),
    )
    page.on(
        "response",
        lambda res: errors["http"].append(f"{res.status} {res.url}")
        if res.status >= 400
        else None,
    )


def assert_no_runtime_errors(errors: dict, label: str):
    assert not errors["console"], f"[{label}] console.error(s): {errors['console']}"
    assert not errors["page"], f"[{label}] pageerror(s): {errors['page']}"
    assert not errors["failed"], f"[{label}] requestfailed: {errors['failed']}"
    assert not errors["http"], f"[{label}] HTTP >= 400: {errors['http']}"


def assert_no_horizontal_overflow(page, label: str):
    metrics = page.evaluate(
        """() => {
            const exp = document.querySelector('section#experience');
            return {
                innerWidth: window.innerWidth,
                docScrollWidth: document.documentElement.scrollWidth,
                bodyScrollWidth: document.body.scrollWidth,
                expScrollWidth: exp ? exp.scrollWidth : 0
            };
        }"""
    )
    assert metrics["docScrollWidth"] <= metrics["innerWidth"], (
        f"[{label}] documentElement overflow: {metrics}"
    )
    assert metrics["bodyScrollWidth"] <= metrics["innerWidth"], (
        f"[{label}] body overflow: {metrics}"
    )
    assert metrics["expScrollWidth"] <= metrics["innerWidth"], (
        f"[{label}] section#experience overflow: {metrics}"
    )


def load_all_images_and_verify(page, label: str):
    page.evaluate(
        """async () => {
            const imgs = Array.from(document.querySelectorAll('img'));
            for (const img of imgs) {
                img.loading = 'eager';
                img.scrollIntoView({ behavior: 'instant', block: 'center' });
            }
            window.scrollTo(0, 0);
        }"""
    )
    page.wait_for_timeout(350)
    statuses = page.evaluate(
        """() => Array.from(document.querySelectorAll('img')).map(img => ({
            src: img.getAttribute('src'),
            complete: img.complete,
            naturalWidth: img.naturalWidth,
            naturalHeight: img.naturalHeight
        }))"""
    )
    assert len(statuses) >= 9, f"[{label}] Expected >= 9 images, got {len(statuses)}"
    broken = [s for s in statuses if not s["complete"] or s["naturalWidth"] <= 0]
    assert not broken, f"[{label}] Broken images: {broken}"


def verify_focus_trap(page, container_selector: str, label: str):
    tab_count = page.evaluate(
        f"""() => {{
            const root = document.querySelector({json.dumps(container_selector)});
            return root ? root.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])').length : 0;
        }}"""
    )
    assert tab_count >= 1, f"[{label}] Expected focusable elements inside {container_selector}"
    steps = min(max(tab_count + 2, 4), 14)
    for _ in range(steps):
        page.keyboard.press("Tab")
        inside = page.evaluate(
            f"""() => {{
                const root = document.querySelector({json.dumps(container_selector)});
                return Boolean(root && root.contains(document.activeElement));
            }}"""
        )
        assert inside, f"[{label}] Focus escaped {container_selector} on Tab"

    page.keyboard.press("Shift+Tab")
    inside_back = page.evaluate(
        f"""() => {{
            const root = document.querySelector({json.dumps(container_selector)});
            return Boolean(root && root.contains(document.activeElement));
        }}"""
    )
    assert inside_back, f"[{label}] Focus escaped {container_selector} on Shift+Tab"


def verify_desktop(browser, base_url: str, ground_truth: dict):
    context = browser.new_context(
        viewport={"width": 1440, "height": 900},
        permissions=["clipboard-read", "clipboard-write"],
    )
    page = context.new_page()
    errors = {"console": [], "page": [], "failed": [], "http": []}
    attach_runtime_listeners(page, errors)

    page.goto(base_url, wait_until="networkidle")
    page.evaluate("() => document.fonts.ready")
    page.wait_for_timeout(300)

    load_all_images_and_verify(page, "desktop")
    assert_no_horizontal_overflow(page, "desktop-initial")

    # Verify duplicated marquee items have aria-hidden="true"
    marquee_check = page.evaluate(
        """() => {
            const items = Array.from(document.querySelectorAll('#marquee-track .marquee-item'));
            const half = items.length / 2;
            return {
                total: items.length,
                primaryHidden: items.slice(0, half).some(el => el.getAttribute('aria-hidden') === 'true'),
                duplicateAllHidden: items.slice(half).every(el => el.getAttribute('aria-hidden') === 'true')
            };
        }"""
    )
    assert marquee_check["total"] == 12, f"Expected 12 marquee items, got {marquee_check}"
    assert not marquee_check["primaryHidden"], f"Primary marquee items should not be aria-hidden: {marquee_check}"
    assert marquee_check["duplicateAllHidden"], f"Duplicated marquee items must be aria-hidden='true': {marquee_check}"
    print("[PASS] Marquee duplicate aria-hidden='true' verified")

    # Screenshot hero & full page (after initial load)
    page.locator(".hero").screenshot(path=str(SHOTS_DIR / "desktop_hero.png"))

    # 1. Hero focus switcher 01 -> 02 -> 03
    expected_hero = [
        ("VANSH", "JAIN", "// DESIGNER & DEVELOPER"),
        ("CRAFT &", "MOTION", "// INTERACTIVE & SPATIAL WEB"),
        ("AI &", "SYSTEMS", "// AI VOICE & WEB SYSTEMS"),
    ]
    hero_tabs = page.locator("#hero-seg .hero-tab")
    assert hero_tabs.count() == 3, f"Expected 3 hero tabs, got {hero_tabs.count()}"
    for idx, (l1, l2, tag) in enumerate(expected_hero):
        hero_tabs.nth(idx).click()
        page.wait_for_timeout(120)
        assert hero_tabs.nth(idx).get_attribute("aria-selected") == "true"
        active_title = page.locator("#hero-title-stack .hero-title-layer.is-active").inner_text()
        active_tag = page.locator("#hero-copy-stack .hero-copy-layer.is-active .hero-tag").inner_text()
        active_desc = page.locator("#hero-copy-stack .hero-copy-layer.is-active .hero-desc").inner_text()
        normalized = re.sub(r"\s+", " ", active_title).strip()
        assert l1.strip() in normalized and l2.strip() in normalized, (
            f"Hero mode {idx} title mismatch: {normalized!r}"
        )
        assert tag in active_tag and len(active_desc.strip()) > 20
    hero_tabs.nth(0).click()
    page.wait_for_timeout(120)
    print("[PASS] Hero 3-mode focus switcher verified (01 -> 02 -> 03)")

    # 2. Skills domain filter & live search
    page.locator("#skills").scroll_into_view_if_needed()
    page.wait_for_timeout(350)
    sk_filters = page.locator("#sk-filters .sk-filter")
    assert sk_filters.count() == 6, f"Expected 6 skill filters, got {sk_filters.count()}"
    sk_filters.nth(3).click()  # 3D & Visuals
    page.wait_for_timeout(120)
    assert page.locator("#sk-grid .sk-state.is-dim").count() == 4
    assert page.locator("#sk-grid .sk-state.is-focus").count() == 1
    assert "Focused on" in page.locator("#sk-status").inner_text()

    sk_input = page.locator("#sk-q")
    sk_input.fill("Three.js")
    page.wait_for_timeout(120)
    assert page.locator("#sk-grid .sk-chip.hit").count() == 1
    assert page.locator("#sk-grid .sk-chip.miss").count() == 25
    assert "1 matching skill" in page.locator("#sk-status").inner_text()

    # Clear via button
    page.locator("#sk-clear").click()
    page.wait_for_timeout(120)
    assert page.locator("#sk-grid .sk-chip.hit").count() == 0
    assert page.locator("#sk-grid .sk-chip.miss").count() == 0
    assert "Showing all 26 capabilities" in page.locator("#sk-status").inner_text()

    # Search + Escape restore
    sk_input.fill("GSAP")
    page.wait_for_timeout(100)
    assert page.locator("#sk-grid .sk-chip.hit").count() >= 1
    sk_input.press("Escape")
    page.wait_for_timeout(100)
    assert sk_input.input_value() == ""
    assert page.locator("#sk-grid .sk-chip.hit").count() == 0
    print("[PASS] Skills domain filter, live search, clear & Escape restore verified")

    # 3. 3D Carousel across all 7 projects + inert/tabindex checks
    page.locator("#work").scroll_into_view_if_needed()
    page.wait_for_timeout(350)

    def check_carousel_slot_a11y(expected_idx: int):
        counter_text = re.sub(r"\s+", " ", page.locator("#proj-counter").inner_text()).strip()
        assert counter_text == f"0{expected_idx + 1} / 07", f"Counter mismatch: {counter_text!r}"
        state = page.evaluate(
            """() => {
                const slots = Array.from(document.querySelectorAll('#proj-track .proj-slot'));
                return slots.map(s => {
                    const card = s.querySelector('.proj-card');
                    const hit = s.querySelector('.proj-hit');
                    const controls = Array.from(s.querySelectorAll('.proj-card a, .proj-card button'));
                    return {
                        slot: Number(s.dataset.slot),
                        inert: card.hasAttribute('inert'),
                        ariaHidden: card.getAttribute('aria-hidden'),
                        hitDisabled: hit.disabled,
                        allControlsNegTab: controls.every(c => c.getAttribute('tabindex') === '-1'),
                        anyControlsPosTab: controls.some(c => c.getAttribute('tabindex') !== '-1')
                    };
                });
            }"""
        )
        for item in state:
            if item["slot"] == 0:
                assert not item["inert"] and item["ariaHidden"] is None
                assert item["hitDisabled"] is True
                assert item["anyControlsPosTab"] is True
            else:
                assert item["inert"] and item["ariaHidden"] == "true", f"Non-active card missing inert/aria-hidden: {item}"
                assert item["allControlsNegTab"], f"Non-active card controls reachable by Tab: {item}"

    check_carousel_slot_a11y(0)
    for step in range(1, 8):
        page.locator("#proj-next").click()
        page.wait_for_timeout(120)
        check_carousel_slot_a11y(step % 7)

    page.locator("#proj-prev").click()
    page.wait_for_timeout(120)
    check_carousel_slot_a11y(6)

    # Tile jump to project 03 (index 2: Nova Voice AI)
    page.locator("#proj-index .proj-tile").nth(2).click()
    page.wait_for_timeout(150)
    check_carousel_slot_a11y(2)
    print("[PASS] 3D Carousel next/prev/tile jump & inert/disabled invariants verified across 7 projects")

    # 4. Case Study Modal (#project-modal) open, content, focus trap, Escape restore
    active_case_btn = page.locator("#proj-track .proj-slot[data-slot='0'] .proj-case-btn")
    active_case_btn.evaluate("el => el.dataset.testTrigger = 'nova-case-btn'")
    active_case_btn.click()
    page.wait_for_timeout(200)

    modal = page.locator("#project-modal")
    assert not modal.is_hidden()
    assert page.evaluate("() => document.body.classList.contains('is-locked')")
    assert page.evaluate("() => document.activeElement && document.activeElement.id === 'modal-close'"), (
        "Expected #modal-close to receive initial focus immediately on modal open"
    )
    modal_text = modal.inner_text()
    nova_gt = next(p for p in ground_truth["PROJECTS"] if p["id"] == "nova-voice-ai")
    for field_text in [
        nova_gt["overview"],
        nova_gt["problem"],
        nova_gt["solution"],
        nova_gt["outcome"],
        nova_gt["process"][0]["title"],
        nova_gt["process"][2]["description"],
        nova_gt["technicalDetails"][0],
    ]:
        assert field_text in modal_text, f"Missing modal content: {field_text[:60]!r}"

    page.screenshot(path=str(SHOTS_DIR / "desktop_modal.png"))
    verify_focus_trap(page, "#project-modal", "desktop-modal")

    # Single-active-overlay rule: opening #cmd-palette while #project-modal is open closes #project-modal
    page.evaluate("() => document.getElementById('cmd-open-btn').click()")
    page.wait_for_timeout(180)
    assert modal.is_hidden(), "Single-active-overlay violated: #project-modal stayed open when #cmd-palette opened"
    cmd_palette = page.locator("#cmd-palette")
    assert not cmd_palette.is_hidden()
    assert page.evaluate("() => document.activeElement && document.activeElement.id === 'cmd-input'")
    page.keyboard.press("Escape")
    page.wait_for_timeout(150)
    assert cmd_palette.is_hidden()

    # Re-open modal from trigger and close with Escape to check focus restoration
    active_case_btn.click()
    page.wait_for_timeout(180)
    page.keyboard.press("Escape")
    page.wait_for_timeout(150)
    assert modal.is_hidden()
    assert not page.evaluate("() => document.body.classList.contains('is-locked')")
    assert page.evaluate("() => document.activeElement && document.activeElement.dataset.testTrigger === 'nova-case-btn'"), (
        "Escape on #project-modal did not restore focus to trigger"
    )
    print("[PASS] Case Study Modal content, focus trap, Escape focus restore & overlay coordination verified")

    # 5. Command Palette (#cmd-palette) open via trigger, focus trap, filter, execute, Escape restore
    cmd_btn = page.locator("#cmd-open-btn")
    cmd_btn.click()
    page.wait_for_timeout(180)
    assert not cmd_palette.is_hidden()
    assert page.evaluate("() => document.activeElement && document.activeElement.id === 'cmd-input'")
    page.screenshot(path=str(SHOTS_DIR / "desktop_cmd_palette.png"))
    verify_focus_trap(page, "#cmd-palette", "desktop-cmd-palette")

    # Return focus to #cmd-input, filter for INAURA, execute via Enter
    page.locator("#cmd-input").focus()
    page.locator("#cmd-input").fill("INAURA")
    page.wait_for_timeout(100)
    assert page.locator("#cmd-list .cmd-item").count() == 1
    page.locator("#cmd-input").press("Enter")
    page.wait_for_timeout(200)
    assert cmd_palette.is_hidden()
    assert not modal.is_hidden()
    assert "INAURA" in modal.inner_text()
    page.keyboard.press("Escape")
    page.wait_for_timeout(150)

    # Open via #cmd-open-btn and close via Escape -> restores focus to #cmd-open-btn; Ctrl+K must not open it
    page.keyboard.press("Control+k")
    page.wait_for_timeout(120)
    assert cmd_palette.is_hidden(), "Ctrl+K shortcut should be removed"
    cmd_btn.click()
    page.wait_for_timeout(150)
    page.keyboard.press("Escape")
    page.wait_for_timeout(150)
    assert cmd_palette.is_hidden()
    assert page.evaluate("() => document.activeElement && document.activeElement.id === 'cmd-open-btn'")
    print("[PASS] Search button (#cmd-open-btn) focus, filter, project execution, trap, Escape restore & no Ctrl+K verified")

    # 6. Expertise dual-mode tablist
    page.locator("#expertise").scroll_into_view_if_needed()
    page.wait_for_timeout(350)
    ds_tabs = page.locator("#ds-tabs .ds-tab")
    assert ds_tabs.count() == 2
    panel_text_m1 = page.locator("#ds-panel-wrap").inner_text()
    for item in EXPECTED_MODE_1:
        assert item in panel_text_m1, f"Missing Mode 1 item: {item}"
    ds_tabs.nth(1).click()
    page.wait_for_timeout(150)
    assert ds_tabs.nth(1).get_attribute("aria-selected") == "true"
    panel_text_m2 = page.locator("#ds-panel-wrap").inner_text()
    for item in EXPECTED_MODE_2:
        assert item in panel_text_m2, f"Missing Mode 2 item: {item}"
    ds_tabs.nth(0).click()
    page.wait_for_timeout(120)
    print("[PASS] Expertise dual-mode tablist (6 service tracks + 6 principles) verified")

    # 7. Contact form live payload, validation, submit & Copy Email
    page.locator("#contact").scroll_into_view_if_needed()
    page.wait_for_timeout(350)

    # Invalid submit
    page.locator("#c-submit").click()
    page.wait_for_timeout(120)
    assert not page.locator("#err-name").is_hidden()
    assert not page.locator("#err-email").is_hidden()
    assert not page.locator("#err-message").is_hidden()
    assert not page.locator("#err-consent").is_hidden()
    assert page.locator("#c-name").get_attribute("aria-invalid") == "true"
    assert page.locator("#c-email").get_attribute("aria-invalid") == "true"
    assert page.locator("#c-message").get_attribute("aria-invalid") == "true"

    # Live payload preview
    page.locator("#c-name").fill("Maya Lin")
    page.locator("#c-email").fill("maya@example.com")
    page.locator("#c-message").fill("Custom 3D portfolio launch next month.")
    page.wait_for_timeout(100)
    payload_text = page.locator("#payload-preview").inner_text()
    assert "Maya Lin" in payload_text and "maya@example.com" in payload_text
    assert "Custom 3D portfolio launch next month." in payload_text

    page.locator("#c-consent").check()
    page.locator("#c-submit").click()
    page.wait_for_timeout(150)
    sent_el = page.locator("#contact-sent")
    assert not sent_el.is_hidden()
    sent_html = sent_el.inner_html()
    assert "mailto:jainvansh24712@gmail.com" in sent_html
    assert "https://wa.me/918296025261" in sent_html
    assert page.locator(".toast-wrap .toast").count() >= 1

    # Copy Email
    page.locator("#copy-email-btn").click()
    page.wait_for_timeout(150)
    assert page.locator("#copy-email-label").inner_text() == "Copied!"
    copied = page.evaluate("() => navigator.clipboard.readText()")
    assert copied == "jainvansh24712@gmail.com", f"Unexpected clipboard value: {copied!r}"
    assert page.locator(".toast-wrap .toast").count() >= 1
    print("[PASS] Contact form live payload, validation, mailto/WhatsApp, Copy Email & toast verified")

    # Capture section & full-page desktop screenshots (after all sections revealed)
    page.evaluate("() => window.scrollTo(0, 0)")
    page.wait_for_timeout(200)
    for sec_id, shot_name in [
        ("#about", "desktop_about.png"),
        ("#experience", "desktop_experience.png"),
        ("#skills", "desktop_skills.png"),
        ("#work", "desktop_projects.png"),
        ("#expertise", "desktop_expertise.png"),
        ("#credentials", "desktop_credentials.png"),
        ("#contact", "desktop_contact.png"),
    ]:
        loc = page.locator(sec_id)
        loc.scroll_into_view_if_needed()
        page.wait_for_timeout(350)
        loc.screenshot(path=str(SHOTS_DIR / shot_name))

    page.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
    page.wait_for_timeout(300)
    page.locator("footer.footer").screenshot(path=str(SHOTS_DIR / "desktop_footer.png"))
    page.evaluate("() => window.scrollTo(0, 0)")
    page.wait_for_timeout(250)
    page.screenshot(path=str(SHOTS_DIR / "desktop_full.png"), full_page=True)

    # 8. Content fidelity check on rendered DOM
    dom_text = page.evaluate("() => document.body.innerText")
    dom_html = page.content()
    page_title = page.title()

    assert "Vansh Jain" in page_title and "Creative Developer & UI/UX Designer" in page_title, (
        f"Unexpected page title: {page_title!r}"
    )

    for expected_core in [
        "Vansh Jain",
        "jainvansh24712@gmail.com",
        "+91 8296025261",
        "github.com/vanshjain2005",
        "in/vansh-jain-4b176b293",
        "@vansh_.jain10",
    ]:
        assert expected_core in dom_text, f"Missing core Vansh detail in DOM text: {expected_core!r}"

    for proj in ground_truth["PROJECTS"]:
        assert proj["title"] in dom_text, f"Missing project title: {proj['title']!r}"
        assert proj["liveUrl"] in dom_html, f"Missing project liveUrl: {proj['liveUrl']!r}"

    for milestone in EXPECTED_MILESTONES:
        assert milestone in dom_text, f"Missing milestone: {milestone!r}"

    for contact_href in [
        "mailto:jainvansh24712@gmail.com",
        "https://www.linkedin.com/in/vansh-jain-4b176b293",
        "https://github.com/vanshjain2005",
        "https://www.instagram.com/vansh_.jain10/?__pwa=1#",
        "https://wa.me/918296025261",
    ]:
        assert contact_href in dom_html, f"Missing contact href in DOM: {contact_href!r}"

    # Zero leakage scan on rendered DOM
    lower_dom_text = dom_text.lower()
    lower_dom_html = dom_html.lower()
    dom_hits = []
    for forbidden in FORBIDDEN_STRINGS:
        f_low = forbidden.lower()
        if f_low in lower_dom_text or f_low in lower_dom_html:
            dom_hits.append(forbidden)
    assert not dom_hits, f"Forbidden reference string(s) leaked into rendered DOM: {dom_hits}"
    print("[PASS] Desktop content fidelity & DOM zero-leakage scan verified")

    assert_no_horizontal_overflow(page, "desktop-end")
    assert_no_runtime_errors(errors, "desktop")
    context.close()


def verify_mobile_viewport(browser, base_url: str, width: int, height: int, capture_shots: bool):
    label = f"mobile-{width}x{height}"
    context = browser.new_context(viewport={"width": width, "height": height})
    page = context.new_page()
    errors = {"console": [], "page": [], "failed": [], "http": []}
    attach_runtime_listeners(page, errors)

    page.goto(base_url, wait_until="networkidle")
    page.evaluate("() => document.fonts.ready")
    page.wait_for_timeout(300)

    load_all_images_and_verify(page, label)
    assert_no_horizontal_overflow(page, f"{label}-initial")

    if capture_shots:
        page.screenshot(path=str(SHOTS_DIR / "mobile_hero.png"))

    # Mobile menu open, body lock, Tab trap, Escape restore
    burger = page.locator("#nav-burger")
    mobile_menu = page.locator("#mobile-menu")
    burger.click()
    page.wait_for_timeout(200)
    assert not mobile_menu.is_hidden()
    assert burger.get_attribute("aria-expanded") == "true"
    assert page.evaluate("() => document.body.classList.contains('is-locked')")
    assert page.evaluate("() => document.activeElement && document.activeElement.id === 'mobile-close'"), (
        f"[{label}] Expected #mobile-close to receive initial focus"
    )
    if capture_shots:
        page.screenshot(path=str(SHOTS_DIR / "mobile_menu.png"))

    verify_focus_trap(page, "#mobile-menu", f"{label}-menu")

    page.keyboard.press("Escape")
    page.wait_for_timeout(150)
    assert mobile_menu.is_hidden()
    assert burger.get_attribute("aria-expanded") == "false"
    assert not page.evaluate("() => document.body.classList.contains('is-locked')")
    assert page.evaluate("() => document.activeElement && document.activeElement.id === 'nav-burger'"), (
        f"[{label}] Escape on mobile menu did not restore focus to #nav-burger"
    )

    # Mobile search button opens & closes #cmd-palette and restores focus; Ctrl+K stays disabled
    if width == 390:
        page.keyboard.press("Control+k")
        page.wait_for_timeout(120)
        cmd_palette = page.locator("#cmd-palette")
        assert cmd_palette.is_hidden(), f"[{label}] Ctrl+K shortcut should be removed"
        page.locator("#cmd-open-btn").click()
        page.wait_for_timeout(180)
        assert not cmd_palette.is_hidden()
        assert page.evaluate("() => document.activeElement && document.activeElement.id === 'cmd-input'")
        page.keyboard.press("Escape")
        page.wait_for_timeout(150)
        assert cmd_palette.is_hidden()
        restored = page.evaluate(
            "() => ({ tag: document.activeElement ? document.activeElement.tagName : null, id: document.activeElement ? document.activeElement.id : null })"
        )
        assert restored["id"] == "cmd-open-btn", (
            f"[{label}] Search Escape lost focus: {restored}"
        )
        print(f"[PASS] {label} search button open/Escape restored focus to {restored}")

    print(f"[PASS] {label} menu open, body lock, Tab trap & Escape restore verified")

    # Mobile sections overflow check (including #experience) & screenshots
    for sec_sel in ["#experience", "#skills", "#work", "#expertise", "#credentials", "#contact"]:
        loc = page.locator(sec_sel)
        loc.scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        assert_no_horizontal_overflow(page, f"{label}-{sec_sel.lstrip('#')}")
        if capture_shots and sec_sel == "#work":
            loc.screenshot(path=str(SHOTS_DIR / "mobile_projects.png"))
        elif capture_shots and sec_sel == "#contact":
            loc.screenshot(path=str(SHOTS_DIR / "mobile_contact.png"))

    if capture_shots:
        page.evaluate("() => window.scrollTo(0, 0)")
        page.wait_for_timeout(250)
        page.screenshot(path=str(SHOTS_DIR / "mobile_full.png"), full_page=True)

    assert_no_horizontal_overflow(page, f"{label}-end")
    assert_no_runtime_errors(errors, label)
    context.close()


def verify_mobile(browser, base_url: str):
    verify_mobile_viewport(browser, base_url, 390, 844, capture_shots=True)
    verify_mobile_viewport(browser, base_url, 360, 740, capture_shots=False)


def verify_reduced_motion(browser, base_url: str):
    context = browser.new_context(
        viewport={"width": 1440, "height": 900},
        reduced_motion="reduce",
    )
    page = context.new_page()
    errors = {"console": [], "page": [], "failed": [], "http": []}
    attach_runtime_listeners(page, errors)

    page.goto(base_url, wait_until="networkidle")
    page.emulate_media(reduced_motion="reduce")
    page.wait_for_timeout(250)

    stuck = page.evaluate(
        """() => {
            return Array.from(document.querySelectorAll('.reveal'))
                .map((el, i) => ({
                    index: i,
                    id: el.id || el.className,
                    opacity: Number(window.getComputedStyle(el).opacity)
                }))
                .filter(item => item.opacity < 1);
        }"""
    )
    assert not stuck, f"Reduced-motion reveals stuck below opacity 1: {stuck}"
    assert_no_runtime_errors(errors, "reduced-motion")
    context.close()
    print("[PASS] Reduced-motion check verified: zero .reveal elements below opacity 1")


def scan_repo_files_for_leakage():
    self_path = Path(__file__).resolve()
    hits = []
    for path in sorted(PORTFOLIO_DIR.rglob("*")):
        if not path.is_file():
            continue
        if path.resolve() == self_path:
            continue
        if ".git" in path.parts or "__pycache__" in path.parts:
            continue
        if path.suffix.lower() not in TEXT_FILE_EXTENSIONS:
            continue
        content = path.read_text(encoding="utf-8", errors="ignore").lower()
        for forbidden in FORBIDDEN_STRINGS:
            if forbidden.lower() in content:
                hits.append((str(path.relative_to(PORTFOLIO_DIR)), forbidden))
    assert not hits, f"Forbidden reference strings found in repo files: {hits}"
    print("[PASS] Repo source scan verified: zero forbidden reference strings")


def main():
    SHOTS_DIR.mkdir(parents=True, exist_ok=True)
    SCRATCH_CWD.mkdir(parents=True, exist_ok=True)

    with GROUND_TRUTH_PATH.open("r", encoding="utf-8") as fh:
        ground_truth = json.load(fh)

    scan_repo_files_for_leakage()

    server, port = start_static_server(PORTFOLIO_DIR)
    base_url = f"http://127.0.0.1:{port}"
    orig_cwd = os.getcwd()
    try:
        verify_http_assets(base_url)
        os.chdir(str(SCRATCH_CWD))
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            try:
                verify_desktop(browser, base_url, ground_truth)
                verify_mobile(browser, base_url)
                verify_reduced_motion(browser, base_url)
            finally:
                browser.close()
    finally:
        os.chdir(orig_cwd)
        server.shutdown()
        server.server_close()

    print("[PASS] ALL VERIFICATION CHECKS PASSED")


if __name__ == "__main__":
    main()
