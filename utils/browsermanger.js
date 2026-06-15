import { chromium, firefox, webkit } from 'playwright'


// Browser helper
export class BrowserPage {
    static async launchBrowser(browser = 'chromium') {
        const availableBrowsers = { chromium, firefox, webkit }
        let key = browser
        
        const browserFactory = availableBrowsers[key]
        
        const isChromium = browserFactory === chromium
        const browserInstance = await browserFactory.launch({
            headless: false,
            args: isChromium ? ['--start-maximized'] : []
        })

        const context = await browserInstance.newContext({
            viewport: null,
            recordVideo: { dir: 'videos' }
        })

        const page = await context.newPage()
        return { browser: browserInstance, context, page }
    }
}
