import { webkit, test, chromium } from "@playwright/test"

test('Launch multi browser', async () => {
    // Launch Microsoft Edge using Chromium
    let edgeBrowser = await chromium.launch({ headless: false, channel: 'msedge' })
    let edgeContext = await edgeBrowser.newContext()
    let edgePage = await edgeContext.newPage()

    await edgePage.goto('https:///www.redbus.in/')
    console.log("Page Title:", await edgePage.title());
    console.log("Page Title:", edgePage.url());

    // Launch WebKit browser
    let webkitBrowser = await webkit.launch({ headless: false })
    let webkitContext = await webkitBrowser.newContext()
    let webkitPage = await webkitContext.newPage()

    // Navigate to flipkart
    await webkitPage.goto('https:///www.flipkart.com')
    console.log("webkit Page Title:", await webkitPage.title());
    console.log("webkit Page Title:", webkitPage.url());
}
)