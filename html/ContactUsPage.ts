import { Page } from '@playwright/test';

export class ContactUsPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('file:///C:/Playwright/CRM_Automation/html/ContactUs.html');
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  async takeScreenshot(): Promise<void> {
    await this.page.screenshot({ path: 'C:/Playwright/CRM_Automation/Screenshots/ContactUs.jpg' });
  }

  // Add more methods to interact with ContactUs.html as needed
}
