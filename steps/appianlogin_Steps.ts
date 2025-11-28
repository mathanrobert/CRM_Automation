import { pageAppian } from '../testSetup';
import { Given, When, Then } from './fixtures';
import { AppianLoginPage } from '../pages/appian/AppianLoginPage';
import { chromium, Browser, Page } from '@playwright/test';
import { AppianHomePage } from '../pages/appian/AppianHomePage';

// Add your step definitions here

Given("the user navigate to the appian page", async function ({appianLoginPage,appianHomePage})
{
    console.log("navigating to appian page");
    await appianLoginPage.loginAppian(process.env.Appianuname, process.env.Appianpwd, "AppianUser");
    
});

Then("the user validates the page title", async function({appianHomePage},title: string)
{
    console.log("Validating the title");
    await appianHomePage.checkPageTitle(title);    
}  );

    /*const browser: Browser = await chromium.launch({headless:false});
    const context = await browser.newContext();
    const page: Page = await context.newPage();     
    appianLoginPage=new AppianLoginPage(page);*/