import { expect, Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  get usernameInput() {
    return this.page.locator('#txtusername');
  }

  get passwordInput() {
    return this.page.locator('#txtpassword');
  }

  get loginButton() {
    return this.page.getByRole('button', { name: 'Login' });
  }

  async goto() {
    await this.page.goto(process.env.BASE_URL || 'https://example.com');
  }

  async loginScreenshot() {
    await expect.soft(this.page).toHaveScreenshot('login-page.png');
    await expect.soft(this.usernameInput).toHaveScreenshot('username.png');
    await expect.soft(this.passwordInput).toHaveScreenshot('password.png');
    await expect.soft(this.loginButton).toHaveScreenshot('login.png');
  };

  async login(username?: string, password?: string) {
    const finalUsername = username || process.env.LOGINUSERNAME;
    const finalPassword = password || process.env.LOGINPASSWORD;
  
    if (!finalUsername || !finalPassword) {
      throw new Error('Login failed: Username or password not provided and environment variables USERNAME or PASSWORD are missing.');
    }
  
    console.log(`Logging in with username: ${finalUsername}`);
  
    try {
      await this.usernameInput.fill(finalUsername);
      await this.passwordInput.fill(finalPassword);
      await this.loginButton.click();
      console.log('Login button clicked successfully');
    } catch (error) {
      console.error(`Login failed: ${error}`);
      await this.page.screenshot({ path: `debug-login-failure-${Date.now()}.png` });
      throw new Error(`Login failed: ${error}`);
    }
  }
}
