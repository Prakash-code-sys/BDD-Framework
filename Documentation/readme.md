```Required dependencies```
_________________________________

1.npm install playwright -->install only libraries of playwright
2.npm install dotenv
3.npm install fs
4.npm install @cucumber/cucumber
5.npm init playwright@latest -- install entire playwright framework including config, spec.js
---------------------------------
```Required extensions```
1.cucumber

```Folder Structure```
1.Feature -> Login.feature
2.Pages -> Base page,loginpage,home page
3.step definitions -> creating methods from feature file where need to write logic
4.utils --> browsermanager.js,excel reuse
5.reports-> allure report
6.support -> hooks-> before ,after 
        Before- browser details,url
        After - failed scenario,browser close
7.cucumber.js
8.playwright.config.js
9. .env
10.package.json


```To generate snippets```
npx cucumber-js Feature/login.feature --require "support/*.js" --require "stepDefinition/*.js"