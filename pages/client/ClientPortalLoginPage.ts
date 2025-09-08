import {Page} from "playwright";

export class ClientPortalLoginPage
{
    private authFile = 'playwright/.auth/';

    constructor(pageClient : Page)
    {
        this.pageClient = pageClient;
    }
    private pageClient : Page;
    private unameInputBox = '#email';
    private pwdInputBox = '#password';
    private loginBtn = '#next';

  /**
   * This method will visit Client portal and login using creds
   *
   * @remarks
   * 
   * Otp step need to be either disabled or pause code need to be uncommented and need to be manually inputed
   * If the auth session loaded Before scenario is still valid, the cred input step would be skipped
   * @param userName - User Name
   * @param pwd - Password
   * @param authFileLocation - Auth file to be loaded
   *
   */
    async loginClient(userName: string, pwd: string, authFileLocation: string)
    {
    await this.pageClient.goto(process.env.CLIENTPORTALURL, {waitUntil:'domcontentloaded'});
    await this.pageClient.waitForTimeout(5000);
    let loginRequired = await this.pageClient.locator(this.unameInputBox).isVisible();
    if(loginRequired)
    {
        await this.pageClient.locator(this.unameInputBox).fill(userName);
        await this.pageClient.locator(this.loginBtn).click();    
        await this.pageClient.locator(this.pwdInputBox).fill(pwd,{timeout: 45000});
        await this.pageClient.locator(this.loginBtn).click();
        await this.pageClient.pause();//pausing for inputting OTP
        await this.pageClient.waitForTimeout(5000);
        await this.pageClient.context().storageState({ path: this.authFile+authFileLocation+".json" });

    }
 
    
    return this;
    } 
//_________________________________________________________________________________________________

}