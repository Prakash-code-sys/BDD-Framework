// import {dotenv} from 'dotenv'
// dotenv.config()
// import{Before,After,Status} from '@cucumber/cucumber'
// import {fs, readFileSync} from 'fs'

// Before(async function(){
//     const browserName = await process.env.BROWSER;
//     const browserDetails = await BrowserPage.launchBrowser(browserName)
//     this.browser = browserDetails.browserInstance
//     this.context = browserDetails.context
//     this.page = browserDetails.page
// })

// After(async function(scenario) {
//     if(scenario.result.status === Status.FAILED){
//         screenshotPath: `screenshot/${Date.now()}.png`
//         if(this.page){
//             await this.page.screenshot({path:screenshotPath,fullPage:true})
//             const screenshot = readFileSync(screenshotPath)
//             await this.attach(screenshot,'Image.png')
//         }
//     }
//     await this.page.close();
//     await this.context.close()
//     await this.browser.close()

    
// })