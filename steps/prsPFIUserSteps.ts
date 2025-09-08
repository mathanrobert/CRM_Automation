import { InputTextGenerators } from '../utilities/InputTextGenerators';
import { Given, When, Then } from './fixtures';
import {ActivateAccountMessageBoxTexts, DeactivateAccountMessageBoxTexts} from '../constants/MessageBoxTexts'
When("PRS User creates a new Account and creates an user for it", async function({prsPFIAccountPage, TestData})
{
    TestData.PFIName= "PFI"+InputTextGenerators.timeStamp();
    TestData.PFIStatus='Active';
    TestData.UserFirstName= "AutomationTestUser";
    TestData.UserLastName= "LN"+InputTextGenerators.timeStamp();
    TestData.UserRole= "PFI User";
    TestData.UserEmail= TestData.UserFirstName+"_"+TestData.UserLastName+"@test.com";

    await prsPFIAccountPage.createPFIAccountAndSave(TestData.PFIName);
    await prsPFIAccountPage.createNewUserFromMenu(TestData);
})
//_________________________________________________________________________________________________

Then("PRS saves the newly created PFI user with inputted details", async function({prsPFIAccountPage, prsUserDetailsPage,TestData})
{
 

    await prsPFIAccountPage.openUserDetails(TestData.UserFirstName+" "+TestData.UserLastName);
    await prsUserDetailsPage.validateUserDetails(TestData);
})
//_________________________________________________________________________________________________