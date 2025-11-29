import { test, expect } from '@playwright/test';
import { ContactUsPage } from '../html/ContactUsPage';

// Test class for ContactUs.feature

test.describe('Contact Us Feature', () => {
  test('should launch site, navigate, fill and submit the page', async ({ page }) => {
    const contactUsPage = new ContactUsPage(page);
    await contactUsPage.goto();
    expect(await contactUsPage.getTitle()).toContain('Contact Us');
    // Add steps to fill and submit the page as needed
    await contactUsPage.takeScreenshot();
    // Add assertions for successful submission if required
  });
});
