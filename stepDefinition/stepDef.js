import { Given, When, Then } from '@cucumber/cucumber'
import { LoginPage } from '../pages/loginPage.js';

Given('Login to the URL', async function () {
  this.loginPage = new LoginPage(this.page)
  await this.loginPage.launchApplication()
});

When('enter the username {string}', async function (username) {
  await this.loginPage.login_user(username)
});

When('enter the password {string}', async function (password) {
  await this.loginPage.login_pass(password)
});

Then('it should navigate to the homepage', async function () {
  await this.loginPage.submit()
  await this.page.waitForURL('**/inventory.html')
});