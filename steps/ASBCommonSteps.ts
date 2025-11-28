
import { Given, When, Then } from './fixtures';
import {credentials} from '../constants/Credentials';
Given("the user logs in using {string} user", async function({appianHomePage, appianLoginPage}, userType: string)
{
    const creds= credentials[userType.toUpperCase()];
    if(!creds) throw new Error(`Unknown user type: ${userType}`);
    await appianLoginPage.loginAppian(creds.username, creds.password, "AppianUser");
    await appianHomePage.checkPageTitle(creds.usertitle,);    
});

When("the user searches the {string} for the IA Project", async function ({appianLoginPage,appianHomePage,iaProjectPage}, taskname:string){
    console.log("Searching the task");
    await appianHomePage.searchTask(taskname); 
});

//_________________________________________________________________________________________________

/*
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
//_________________________________________________________________________________________________*/