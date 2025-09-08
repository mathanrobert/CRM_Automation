import {Page} from "playwright";
import { RoleLocator } from "../../utilities/CustomTypes";

export class PRSLoginPage
{
    private authFile = 'playwright/.auth/';

    constructor(prspage : Page)
    {
        this.prspage = prspage;
    }
    private prspage : Page;
    private unameInputBox:RoleLocator = ['textbox', { name: 'Sign in using your Windows' }];
    private pwdInputBox:RoleLocator  = ['textbox', { name: 'Enter the password for' }];
    private loginBtn = '#idSIButton9'; // Role Locator changes for user name input page and password input page, using locators instead  

  /**
   * This method will visit PRS portal and login using creds
   *
   * @remarks
   * 
   * Can handle only User with Otp step disabled
   * If the auth session loaded Before scenario is still valid, the cred input step would be skipped
   * @param userName - User Name
   * @param pwd - Password
   *
   */
    async loginPRS(userName: string, pwd: string, authFileLocation: string)
    {
    await this.prspage.goto(process.env.PRSURL, {waitUntil:'domcontentloaded',timeout: 30000});
    await this.prspage.waitForTimeout(5000);
    await this.prspage.keyboard.press('Control+-');
    let loginRequired = await this.prspage.getByRole(...this.unameInputBox).isVisible();
    if(loginRequired)
    {
        await this.prspage.getByRole(...this.unameInputBox).fill(userName);
        await this.prspage.locator(this.loginBtn).click();    
        await this.prspage.getByRole(...this.pwdInputBox).fill(pwd,{timeout: 45000});
        await this.prspage.locator(this.loginBtn).click();
        await this.prspage.waitForTimeout(5000);
        await this.prspage.context().storageState({ path: this.authFile+authFileLocation+".json" });    
    }
    return this;
    } 
//_________________________________________________________________________________________________

}