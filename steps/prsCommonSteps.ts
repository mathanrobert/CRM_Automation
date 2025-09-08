import { PRSNavigationTab } from '../pages/prs/PRSNavigationTab';
import { Given, When, Then } from './fixtures';

Given("PRS User logs in using test login", async function({prsLoginPage, prsHomePage, clientPortalLoginPage})
{
    await prsLoginPage.loginPRS(process.env.PRSuname,process.env.PRSpwd,"PRSuser")
    await prsHomePage.checkPageTitle();
});
//_________________________________________________________________________________________________


Given("Users logs in using test login", async function({prsLoginPage,prsAdminLoginPage, prsHomePage, prsAdminHomePage, clientPortalLoginPage})
{
    await Promise.all([ 
         prsLoginPage.loginPRS(process.env.PRSuname,process.env.PRSpwd,"PRSuser"),
         prsAdminLoginPage.loginPRS(process.env.PRSAdmuname,process.env.PRSAdmpwd,"PRSAdminuser"),
         clientPortalLoginPage.loginClient(process.env.Clientuname,process.env.Clientpwd,"ExternalClient")
    ]);
    await prsHomePage.checkPageTitle();
    await prsAdminHomePage.checkPageTitle();    
    });
//_________________________________________________________________________________________________
   
        
When("PRS User navigates to hands-on project's document tab", async function ({prsNavigationTab,prsProjectSearchPage})
{
    await prsNavigationTab.navigateToProjects();
    await prsProjectSearchPage.search("AutomationBK1_Project");
    await prsProjectSearchPage.clickFirstListed();
    await prsNavigationTab.navigateProjectSubTabDocuments();

});
//_________________________________________________________________________________________________
   
        
When("PRS User navigates to project  - shortcut", async function ({prsNavigationTab,prsProjectSearchPage})
{
    await prsNavigationTab.navigateToProjects();
    await prsProjectSearchPage.search("AutomationProject19875a4e609");
    await prsProjectSearchPage.clickFirstListed();
    await prsNavigationTab.navigateProjectSubTabDocuments();

});
//_________________________________________________________________________________________________

Then("PRS User able to upload Tranche A's Certificate of Incumbency", async function ({prsProjectDocumentTab,prsCommandBar})
{
await prsProjectDocumentTab.selecttrancheA_Certificate();
// await prsProjectDocumentTab.deleteSelectedDocument;
await prsProjectDocumentTab.uploadDocument();
await prsCommandBar.saveAndClose();
await prsProjectDocumentTab.selecttrancheA_Certificate();
});
//_________________________________________________________________________________________________


Given("PRS User logs in and navigates to {string} page", async function({prsLoginPage, prsHomePage, prsNavigationTab}, navPage: string)  
{
    await prsLoginPage.loginPRS(process.env.PRSuname,process.env.PRSpwd,"PRSuser")
    await prsHomePage.checkPageTitle();
    await navToTab(prsNavigationTab,navPage);
});
//_________________________________________________________________________________________________
    
Given("PRS User navigates to {string} page", async function({prsNavigationTab}, navPage: string)  
{
    await navToTab(prsNavigationTab,navPage);
});
//_________________________________________________________________________________________________

 async function navToTab(prsNavigationTab:PRSNavigationTab, navPage: string)
{
    switch(navPage.toLocaleLowerCase())
    {
        case "stages":
            await prsNavigationTab.navigateToStages();
            break;
        case "pfi":
            await prsNavigationTab.navigateToPFI();
            break;
        case "projects":
            await prsNavigationTab.navigateToProjects();
            break;
        case "dashboard":
            await prsNavigationTab.navigateToDashboard();
            break;
    }
 }
//_________________________________________________________________________________________________