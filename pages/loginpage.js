import { expect } from "@playwright/test";

// goto()
// login(username, password)
// assertLoginSuccess()
// assertLoginFailure()

export class Homepage {
  constructor(page) {
    this.page = page;
    this.username = page.locator("#username");
    this.password = page.locator("#password");
    this.submit = page.locator("button[type='submit']");
    this.flashMessage = page.locator("#flash");
    this.secureHeader = page.locator("h2");
  }

  async goto() {
    await this.page.goto("https://the-internet.herokuapp.com/login", {
      waitUntil: "domcontentloaded",
      timeout: 50000, // 30 seconds
    });
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }

  async assertLoginSuccess() {
    await expect(this.flashMessage).toContainText(
      "You logged into a secure area!"
    );
  }

  async assertLoginFailure() {
    await expect(this.flashMessage).toContainText("Your username is invalid!");
  }
}
