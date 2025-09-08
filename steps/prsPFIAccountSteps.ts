import { InputTextGenerators } from '../utilities/InputTextGenerators';
import { Given, When, Then } from './fixtures';
import {ActivateAccountMessageBoxTexts, DeactivateAccountMessageBoxTexts} from '../constants/MessageBoxTexts'
When("PRS user creates a new PFI's Account", async function({prsCommandBar, prsPFIAccountPage, TestData})  
{
    
    TestData.PFIName= "PFI"+InputTextGenerators.timeStamp();
    TestData.PFIStatus='Active';
    await prsPFIAccountPage.createPFIAccountAndAndSaveClose(TestData.PFIName);
})
//_________________________________________________________________________________________________

Then("PRS lists the newly created PFI's Account listed in active PFI tables", async function({prsPFIAccountPage, TestData})  
{
    await prsPFIAccountPage.search(TestData.PFIName);
    await prsPFIAccountPage.validateFirstRowValues(TestData.PFIName,TestData.PFIStatus);

})
//_________________________________________________________________________________________________

When("PRS user deactivates the newly created PFI's Account", async function({prsCommandBar, prsPFIAccountPage, TestData})  
{
    await prsPFIAccountPage.search(TestData.PFIName);
    await prsPFIAccountPage.clickFirstListed();
    await prsCommandBar.deactivate();
    await prsPFIAccountPage.validateMessageBox(DeactivateAccountMessageBoxTexts);
    await prsPFIAccountPage.acceptMessageBox();
    TestData.PFIStatus='Inactive';
})
//_________________________________________________________________________________________________

Then("PRS lists the newly created PFI's Account listed in inactive PFI tables", async function({prsPFIAccountPage, TestData})
{
    await prsPFIAccountPage.setToInactiveTableList();
    await prsPFIAccountPage.search(TestData.PFIName);
    await prsPFIAccountPage.validateFirstRowValues(TestData.PFIName,TestData.PFIStatus);

})
//_________________________________________________________________________________________________

When("PRS user activates the newly created PFI's Account", async function({prsCommandBar, prsPFIAccountPage, TestData})
{
    await prsPFIAccountPage.search(TestData.PFIName);
    await prsPFIAccountPage.clickFirstListed();
    await prsCommandBar.activate();
    await prsPFIAccountPage.validateMessageBox(ActivateAccountMessageBoxTexts);
    await prsPFIAccountPage.acceptMessageBox();
    TestData.PFIStatus='Active';
})
//_________________________________________________________________________________________________