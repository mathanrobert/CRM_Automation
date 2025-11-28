import { Page } from "playwright";
import { expect } from "@playwright/test";
import { AppianCommonActions } from "./AppianCommonActions";
import { RoleLocator } from "../../utilities/CustomTypes";
import { time } from "console";
export class AppianHomePage extends AppianCommonActions {
    constructor(appianPage: Page) {
        super(appianPage);
    }
    //private appText:RoleLocator = ['img', {name: 'Appian Logo' }];
    //private signinButton = '//button[@data-id="okButton"]';
    private userTitle = '[data-id="SideBySideItem-wrapper"]';
    async checkPageTitle(title: string) {
        try {
            console.log("Checking the Appian page title");
            await expect(this.appianPage).toHaveTitle(/ASB/, { timeout: 6000 });
            console.log("Appian page title is validated" + await this.appianPage.title());
             await this.appianPage.waitForTimeout(2000);
            await expect(this.appianPage.getByText(new RegExp(title))).toBeVisible();
            console.log("User title is " + title);

            return this;
        }
        catch (error) {
            throw (error);
        }
    }
    //_________________________________________________________________________________________________
}