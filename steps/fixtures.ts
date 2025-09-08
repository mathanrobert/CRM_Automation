import { test as base, createBdd } from 'playwright-bdd';
import { ClientPortalLoginPage } from '../pages/client/ClientPortalLoginPage';
import { ClientPortalProjectPage } from '../pages/client/ClientPortalProjectPage';
import { ClientPortalProjectListPage } from '../pages/client/ClientPortalProjectListPage';
import { PRSCommandBar } from '../pages/prs/PRSCommandBar';
import { PRSHomePage } from '../pages/prs/PRSHomePage';
import { PRSLoginPage } from '../pages/prs/PRSLoginPage';
import { PRSNavigationTab } from '../pages/prs/PRSNavigationTab';
import { PRSProjectDocumentTab } from '../pages/prs/prsProject/PRSProjectDocumentTab';
import { PRSProjectSearchPage } from '../pages/prs/PRSProjectSearchPage';
import { PRSStagePage } from '../pages/prs/PRSStagePage';
import { pagePRS, pageClient, pageAdminPRS } from '../testSetup';
import { TestData } from '../utilities/TestData';
import { PRSProjectDetailTab } from '../pages/prs/prsProject/PRSProjectDetailTab';
import { PRSPFIAccountPage } from '../pages/prs/PRSPFIAccountPage';
import { PRSUserDetailsPage } from '../pages/prs/PRSUserDetailsPage';
import { PRSProjectOperationAndTranchesTab } from '../pages/prs/prsProject/PRSProjectOperationAndTranchesTab';
import { PRSProjectProjectTeamTab } from '../pages/prs/prsProject/PRSProjectProjectTeamTab';
import { PRSProjectEligibilityCriteriaTab } from '../pages/prs/prsProject/PRSProjectEligibilityCriteriaTab';
import { PRSProjectReportsTab } from '../pages/prs/prsProject/PRSProjectReportsTab';
import { PRSProjectTrancheTab } from '../pages/prs/prsProject/PRSProjectTrancheTab';
import { PRSAdminPage } from '../pages/prs/PRSAdminPage';

type Fixtures = {
  // set types of your fixtures
  prsHomePage: PRSHomePage;
  prsLoginPage: PRSLoginPage;
  prsNavigationTab: PRSNavigationTab;
  prsProjectSearchPage:PRSProjectSearchPage;
  prsCommandBar:PRSCommandBar;
  prsStagePage: PRSStagePage;
  prsPFIAccountPage : PRSPFIAccountPage;
  prsUserDetailsPage: PRSUserDetailsPage;
  prsProjectDetailTab: PRSProjectDetailTab;
  prsProjectOperationAndTranchesTab: PRSProjectOperationAndTranchesTab;
  prsProjectProjectTeamTab: PRSProjectProjectTeamTab;
  prsProjectDocumentTab:PRSProjectDocumentTab;
  prsProjectEligibilityCriteriaTab: PRSProjectEligibilityCriteriaTab;
  prsProjectReportsTab: PRSProjectReportsTab;
  prsProjectTrancheTab: PRSProjectTrancheTab;

  
  prsAdminLoginPage: PRSLoginPage;
  prsAdminHomePage: PRSHomePage;
  prsAdminPage: PRSAdminPage;
//_________________________________________________________________________________________________

  clientPortalLoginPage: ClientPortalLoginPage;
  clientPortalProjectPage: ClientPortalProjectPage;
  clientPortalProjectListPage: ClientPortalProjectListPage;
//_________________________________________________________________________________________________
  pagePRS;
  pageClient;

//_________________________________________________________________________________________________
  TestData: TestData;
};


export const test = base.extend<Fixtures>({
  // add your fixtures
  //PRS
  prsHomePage:async ({},use)=>{await use(new PRSHomePage(pagePRS))},
  prsLoginPage:async ({},use)=>{await use(new PRSLoginPage(pagePRS))}, 
  prsNavigationTab:async ({},use)=>{await use(new PRSNavigationTab(pagePRS))}, 
  prsProjectSearchPage:async ({},use)=>{await use(new PRSProjectSearchPage(pagePRS))}, 
  prsCommandBar:async ({},use)=>{await use(new PRSCommandBar(pagePRS))},
  prsStagePage:async ({},use)=>{await use(new PRSStagePage(pagePRS))},
  prsPFIAccountPage:async ({},use)=>{await use(new PRSPFIAccountPage(pagePRS))},
  prsUserDetailsPage:async ({},use)=>{await use(new PRSUserDetailsPage(pagePRS))},
  prsProjectDetailTab:async ({},use)=>{await use(new PRSProjectDetailTab(pagePRS))},
  prsProjectOperationAndTranchesTab:async ({},use)=>{await use(new PRSProjectOperationAndTranchesTab(pagePRS))},

  prsProjectProjectTeamTab: async ({},use)=>{await use(new PRSProjectProjectTeamTab(pagePRS))}, 
  prsProjectDocumentTab:async ({},use)=>{await use(new PRSProjectDocumentTab(pagePRS))}, 
  prsProjectEligibilityCriteriaTab: async ({},use)=>{await use(new PRSProjectEligibilityCriteriaTab(pagePRS))}, 
  prsProjectReportsTab:async ({},use)=>{await use(new  PRSProjectReportsTab(pagePRS))}, 
  prsProjectTrancheTab:async ({},use)=>{await use(new  PRSProjectTrancheTab(pagePRS))}, 
  
  prsAdminLoginPage:async ({},use)=>{await use(new PRSLoginPage(pageAdminPRS))}, 
  prsAdminHomePage:async ({},use)=>{await use(new PRSHomePage(pageAdminPRS))},
  prsAdminPage:async ({},use)=>{await use(new PRSAdminPage(pageAdminPRS))},
//_________________________________________________________________________________________________
  
  //Client
  clientPortalLoginPage:async ({},use)=>{await use(new ClientPortalLoginPage(pageClient))},
  clientPortalProjectPage:async ({},use)=>{await use(new ClientPortalProjectPage(pageClient))},
  clientPortalProjectListPage:async ({},use)=>{await use(new ClientPortalProjectListPage(pageClient))},
//_________________________________________________________________________________________________
  //Others
  pagePRS:async ({},use)=>{await use(pagePRS)},
  pageClient:async ({},use)=>{await use(pageClient)},
  TestData:async ({},use)=>{await use(new TestData())},
//_________________________________________________________________________________________________
});

export const { Given, When, Then,BeforeScenario, AfterScenario } = createBdd(test);
