import {Page} from "playwright";
import {  expect } from "@playwright/test";
import {PlaywrightUtilities} from "../../utilities/PlaywrightUtilities"
import { PRSCommonActions } from "./PRSCommonActions";
import { TestData } from "../../utilities/TestData";
export class PRSUserDetailsPage extends PRSCommonActions
{    
    constructor(prspage : Page)
    {
        super(prspage);
    }
    
    private userFirstNameInputBox = '//input[@aria-label="First Name"]';
    private userLastNameInputBox = '//input[@aria-label="Last Name"]';
    private userPFIUserRoleDD = '//button[@aria-label="PFI User Role"]';
    private userEmailInputBox = '//input[@aria-label="Email"]';

/**
   * This method will validate the user details in PFI User Details page
   * @remarks 
   * This will validate First & Last Name, User Role and Email ID
   * @param data - Test data 
   *
   */
    async validateUserDetails(data: TestData)
    {
        await expect(this.prspage.locator(this.userFirstNameInputBox)).toHaveValue(data.UserFirstName);
        await expect(this.prspage.locator(this.userLastNameInputBox)).toHaveValue(data.UserLastName);
        await expect(this.prspage.locator(this.userPFIUserRoleDD)).toHaveText(data.UserRole);
        await expect(this.prspage.locator(this.userEmailInputBox)).toHaveValue(data.UserEmail);
    }
//_________________________________________________________________________________________________
}