"""Run with Python Playwright and Chromium. Set BASE_URL to test a local build."""
import os
from playwright.sync_api import sync_playwright, expect

url = os.environ.get("BASE_URL", "https://rushi-darshi-foods.vercel.app").rstrip("/") + "/menu.html"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.set_default_timeout(30000)
    page.route("**/api/orders", lambda route: route.fulfill(json=[]))
    page.goto(url, wait_until="domcontentloaded")
    root = url.removesuffix("menu.html")
    page.locator('[data-item-name="Delicious Burger"]').first.click()
    page.goto(root + "cart.html")
    if os.getenv("CASE", "both") != "limit":
        assert page.inner_text("#billGST") == "₹0.75"
        assert page.inner_text("#billTotal") == "₹15.75"
        page.goto(root + "payment.html")
        assert page.inner_text("#paymentTotal") == "₹15.75"
        page.route("**/api/orders", lambda route: route.fulfill(json=[
            {"id":"example","total":15.75,"date":"2030-01-01","status":"placed"}
        ]))
        page.goto(root + "order-history.html")
        expect(page.locator(".order-total")).to_have_text("₹15.75")
        page.goto(root + "cart.html")
    page.evaluate("DarshiCart.updateQuantity('Delicious-Burger_15', 999)")
    page.reload()
    assert page.locator(".qty-plus").is_disabled()
    page.goto(url)
    page.locator('[data-item-name="Delicious Burger"]').first.click()
    assert page.evaluate("DarshiCart.getTotalItems()") == 999
    expect(page.locator("#cart-toast")).to_contain_text("999")
    browser.close()
