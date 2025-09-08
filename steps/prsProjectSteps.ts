import { PRSCommandBar } from '../pages/prs/PRSCommandBar';
import { PlaywrightUtilities } from '../utilities/PlaywrightUtilities';
import { Given, When, Then } from './fixtures';
Then("PRS should list the newly created stage in a new project", async function({prsNavigationTab, prsCommandBar, prsProjectDetailTab, TestData})
{
    
    await prsNavigationTab.navigateToProjects();
    await prsCommandBar.new();
    await prsProjectDetailTab.isStageNameAvailable(TestData.StageName,true);
})
//_________________________________________________________________________________________________
Then("PRS should not list the newly created stage in a new project", async function({prsNavigationTab, prsCommandBar, prsProjectDetailTab, TestData})
{
    
    await prsNavigationTab.navigateToProjects();
    await prsCommandBar.new();
    await prsProjectDetailTab.isStageNameAvailable(TestData.StageName,false);
})
//_________________________________________________________________________________________________
When("PRS User inititates a new project", async function({ prsCommandBar, prsProjectDetailTab, prsNavigationTab, prsProjectOperationAndTranchesTab, TestData})
{
    await prsProjectDetailTab.deleteTestOpsIDIfUsedByApi(TestData.OpsID);
    await prsCommandBar.new();
    await prsProjectDetailTab.fillProjectDetails(TestData);    
    await prsNavigationTab.navigateProjectSubTabOperationAndTranches();
    await prsProjectOperationAndTranchesTab.enterAndAddOpsID(TestData.OpsID);
    await prsProjectDetailTab.awaitForOpsID(TestData.OpsID);    
    await prsNavigationTab.navigateProjectSubTabOperationAndTranches();
    await prsProjectOperationAndTranchesTab.awaitForTrancheToBeListed(); 
    await prsProjectOperationAndTranchesTab.trancheAandBShouldBeListed(); 
})
//_________________________________________________________________________________________________

Then("PRS Project has valid Project Team Info", async function({prsNavigationTab, prsProjectProjectTeamTab, TestData})
{
    await prsNavigationTab.navigateProjectSubTabProjectTeam();  
    await prsProjectProjectTeamTab.validateProjectTeamInfo(TestData.OpsName,TestData.OpsRole);
})
//_________________________________________________________________________________________________
When("PRS User selects and fill Tranche {string}", async function({prsNavigationTab, prsProjectOperationAndTranchesTab, prsProjectTrancheTab, prsCommandBar,TestData}, tranche: string)
{
    
    await prsNavigationTab.navigateProjectSubTabOperationAndTranches();
    switch(tranche.toUpperCase())
    {
        case "A":
            await prsProjectOperationAndTranchesTab.selectAndOpenTrancheA();
            await prsProjectTrancheTab.fillTrancheScreen(TestData.TrancheA);
            break;
        case "B":
            await prsProjectOperationAndTranchesTab.selectAndOpenTrancheB();
            await prsProjectTrancheTab.fillTrancheScreen(TestData.TrancheB);
            break;
    }
    
    await prsCommandBar.save();
    await prsCommandBar.back();
    
    });
//_________________________________________________________________________________________________
Then("PRS Project's Tranche {string} has valid values with {string} Status", async function({prsNavigationTab, prsProjectOperationAndTranchesTab, prsProjectTrancheTab, prsCommandBar,TestData}, tranche: string, status: string)
{
    await prsCommandBar.refresh();
    await prsNavigationTab.navigateProjectSubTabOperationAndTranches();
    switch(tranche.toUpperCase())
    {
        case "A":
            await prsProjectOperationAndTranchesTab.selectAndOpenTrancheA();
            await prsProjectTrancheTab.checkTrancheScreenValue(TestData.TrancheA);
            break;
        case "B":
            await prsProjectOperationAndTranchesTab.selectAndOpenTrancheB();
            await prsProjectTrancheTab.checkTrancheScreenValue(TestData.TrancheB);
            break;
    }
    await prsProjectTrancheTab.checkTrancheStatus(status);
    await prsCommandBar.back();
    });
//_________________________________________________________________________________________________
    
        
When("PRS User navigates to project's document tab", async function ({prsNavigationTab})
{
    await prsNavigationTab.navigateProjectSubTabDocuments();

});
//_________________________________________________________________________________________________
    
        
When("PRS User navigates to project's eligibilty criteria tab", async function ({prsNavigationTab})
{
    await prsNavigationTab.navigateProjectSubTabEligibilityCriteria();

});
//_________________________________________________________________________________________________ 
        
When("PRS User navigates to project's report tab", async function ({prsNavigationTab})
{
    await prsNavigationTab.navigateProjectSubTabReports();

});
//_________________________________________________________________________________________________