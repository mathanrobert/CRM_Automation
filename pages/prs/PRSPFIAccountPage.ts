import {Page} from "playwright";
import {  expect } from "@playwright/test";
import {PlaywrightUtilities} from "../../utilities/PlaywrightUtilities"
import { PRSCommonActions } from "./PRSCommonActions";
import { TestData } from "../../utilities/TestData";
export class PRSPFIAccountPage extends PRSCommonActions
{
    constructor(prspage : Page)
    {
        super(prspage);
    }

    private nameInputBox = '//input[@aria-label="PFI Name"]';
    private userMenuButton = '//button[@data-id="OverflowButton"]';
    private userFirstNameInputBox = '//input[@aria-label="First Name"]';
    private userLastNameInputBox = '//input[@aria-label="Last Name"]';
    private userPFIUserRoleDD = '//button[@aria-label="PFI User Role"]';
    private userEmailInputBox = '//input[@aria-label="Email"]';    
    private userSaveAndCloseButton = '//button[@data-id="quickCreateSaveAndCloseBtn"]';  
    

/**
   * This method will clear and input PFI Account's name
   *
   * @param name - PFI Name
   *
   */
    async inputPFIAccountName(name: string)
    {
        await PlaywrightUtilities.clearAndEnterTextInInputBox(this.prspage.locator(this.nameInputBox), name);
    }
//_________________________________________________________________________________________________
    
/**
   * This method will create PFI Account with given name and refresh the page
   *
   * @param name - PFI Name
   *
   */
    async createPFIAccountAndSave(name: string)
    {
        await this.prsCommandBar.new();
        await this.inputPFIAccountName(name);
        await this.prsCommandBar.save();
        await this.prsCommandBar.refresh();
    }
//_________________________________________________________________________________________________
        
/**
   * This method will create PFI Account with given name, saves and closes the page
   *
   * @param name - PFI Name
   *
   */
    async createPFIAccountAndAndSaveClose(name: string)
    {
        await this.prsCommandBar.new();
        await this.inputPFIAccountName(name);
        await this.prsCommandBar.saveAndClose();
    }    
//_________________________________________________________________________________________________
 
/**
   * This method will validate first row of PFI Account table
   * @remarks
   * Only PFI Account's Name and Status are validated
   * @param name - PFI Name
   * @param status - PFI Status
   *
   */
    async validateFirstRowValues(name : string, status : string)
    {
        await expect(this.prspage.locator(this.firstRowName)).toHaveText(name);
        await expect(this.prspage.locator(this.firstRowStatus)).toHaveText(status+status);
        await expect(this.prspage.locator(this.firstRowCountry)).toHaveText("Ukraine");
    }
//_________________________________________________________________________________________________

/**
   * This method will create a new user for PFI Account
   * @remarks
   * User created from menu 
   * @param data - Test data 
   *
   */
    async createNewUserFromMenu(data : TestData)
    {
        await this.prspage.locator(this.userMenuButton).click();
        await this.prspage.getByRole('menuitem', { name: 'New PFI User. Add New PFI User' }).click();
        await this.inputNewUserDetails(data);
    }
//_________________________________________________________________________________________________

/**
   * This method will input the new user form, Saves and closes the page 
   * @remarks 
   * @param data - Test data 
   *
   */
    async inputNewUserDetails(data : TestData)
    {
        await this.prspage.locator(this.userPFIUserRoleDD).click();
        await this.prspage.getByRole('option', { name: 'PFI User' }).click();
        await this.prspage.waitForTimeout(1000);
        await this.prspage.locator(this.userFirstNameInputBox).fill(data.UserFirstName);
        await this.prspage.locator(this.userLastNameInputBox).fill(data.UserLastName);
        await this.prspage.locator(this.userEmailInputBox).fill(data.UserEmail);
        await this.prspage.locator(this.userSaveAndCloseButton).click();
    }
//_________________________________________________________________________________________________

/**
   * This method will click and open the user's detail from list of users in Account page 
   * @remarks 
   * @param userFullName - User's full name, <First Name>+" "+<Last Name>  
   *
   */
    async openUserDetails(userFullName: string)
    {
        await this.prspage.locator("(//div[@aria-label='Active PFI Users']//div[text()='"+userFullName+"'])[1]").click();
    }
//_________________________________________________________________________________________________
    
}
