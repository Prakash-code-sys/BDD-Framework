// import { chromium,firefox,webkit } from "playwright";


// class BrowserClass{
//     static async launchBrowser(browser='chromium'){

//         const availableBrowsers = {chromium,firefox,webkit}

//         const selectedBrowser = availableBrowsers[browser]
//         const isChromium = selectedBrowser ==='chromium'

//         const browserInstance = await selectedBrowser.launch({healdless:false,args: isChromium? ['--start-maximized']:[] })

//         const context = await browserInstance.newContext({
//             viewport:'null',
//             recordVideo:{dir:'videos'}
//         })

//         const page = await context.newPage()

//         return {browser :browserInstance,context,page}
//         }
// }