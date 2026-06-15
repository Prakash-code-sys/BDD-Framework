import {Before,After,Status} from '@cucumber/cucumber'
import fs from 'fs';

import { BrowserPage } from '../utils/browsermanger.js';

Before(async function(){
    const browserName = process.env.BROWSER || 'chromium'
    const browserDetails = await BrowserPage.launchBrowser(browserName)
    this.browser = browserDetails.browser;
    this.context = browserDetails.context
    this.page = browserDetails.page
})
After(async function(scenario){
    if(scenario.result.status === Status.FAILED){
        const screenshotPath = `screenshots/${Date.now()}.png`
        if (this.page) {
            await this.page.screenshot({ path: screenshotPath, fullPage: true })
            const screenshot = fs.readFileSync(screenshotPath)
            await this.attach(screenshot, 'image.png')
        }
    }
    await this.page.close();
    await this.context.close()
    await this.browser.close()
})