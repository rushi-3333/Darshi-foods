"""Run with Python Playwright and Chromium. Set BASE_URL to test a local build."""
import os
from playwright.sync_api import sync_playwright, expect

url = os.environ.get("BASE_URL", "https://rushi-darshi-foods.vercel.app").rstrip("/") + "/menu.html"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.set_default_timeout(10000)
    page.goto(url, wait_until="domcontentloaded", timeout=90000)
    page.locator(".filters_menu li").first.wait_for()
    page.locator('[data-filter=".pizza"]').click()
    page.locator("#navSearchInput").evaluate("(el) => { el.value='burger'; el.dispatchEvent(new Event('input')) }")
    expect(page.locator("#searchResultLabel")).to_contain_text("No results")
    page.get_by_role("button", name="Clear filters").click()
    expect(page.locator(".filters-content .box:visible")).to_have_count(9)
    browser.close()
