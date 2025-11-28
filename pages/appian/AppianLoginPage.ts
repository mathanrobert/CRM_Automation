import {Page} from "playwright";
import { expect } from "@playwright/test";

export class AppianLoginPage
{
    private authFile = 'playwright/.auth/';
    constructor(appianPage : Page)
    {
        this.appianPage= appianPage;
        this.appianPage.setViewportSize({ width: 1272, height: 590 });
    }
    private appianPage : Page;

    private unameInputBox = '#un';
    private pwdInputBox  ='#pw' 
    private loginBtn = '#jsLoginButton'; // Role Locator changes for user name input page and password input page, using locators instead  
    private errorid = '#errorMsg';


    async loginAppian(userName: string, pwd: string, authFileLocation: string)
    {
    console.log("Logging into Appian with user "+process.env.AppianURL);
    await this.appianPage.goto(process.env.AppianURL, {waitUntil:'domcontentloaded',timeout: 30000});
    await this.appianPage.waitForTimeout(5000);
    let loginRequired = await this.appianPage.locator(this.unameInputBox).isVisible();
    if(loginRequired)
    {
        console.log("Entering username");
        await this.appianPage.locator(this.unameInputBox).fill(userName);
        //await this.appianPage.locator(this.loginBtn).click();   
        console.log("Entering password"); 
        await this.appianPage.locator(this.pwdInputBox).fill(pwd,{timeout: 45000});
        await this.appianPage.locator(this.loginBtn).click();
        await this.appianPage.waitForTimeout(8000);
        await this.appianPage.evaluate(()=> {
         (document.body.style as any).zoom = '75%';
      })
      
      
        //await this.appianPage.context().storageState({ path: this.authFile+authFileLocation+".json" });    
        if(await this.appianPage.locator(this.errorid).isVisible()){
            throw new Error('Login Failed : Incorrect login');
        }
    }
        return this;
    } 
//_________________________________________________________________________________________________

}