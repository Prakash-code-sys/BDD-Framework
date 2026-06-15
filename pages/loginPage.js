import { BasePage } from './basePage.js'

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.usernameInput = page.locator('#user-name')
    this.passwordInput = page.locator('#password')
    this.clickBtn = page.locator('#login-button')
  }

  async launchApplication() {
    await this.openUrl('https://www.saucedemo.com/')
  }

  async login_user(username) {
    await this.enterText(this.usernameInput, username)
  }

  async login_pass(pass) {
    await this.enterText(this.passwordInput, pass)
  }

  async submit() {
    await this.clickElement(this.clickBtn)
  }
}

