import { test as base, createBdd } from 'playwright-bdd';
import { AppianLoginPage } from '../pages/appian/AppianLoginPage';
import { AppianHomePage } from '../pages/appian/AppianHomePage';
import { AppianFundingAgreement } from '../pages/appian/AppianFundingAgreement';
import { AppianEnterprise } from '../pages/appian/AppianEnterprise';
import { AppianCommonActions } from '../pages/appian/AppianCommonActions';
import { IAProjectPage } from '../pages/appian/IAProjectPage';
import { AppianCommandBar } from '../pages/appian/AppianCommandBar';
import { pageAppian, setupAppianPage, closeAppianPage } from '../testSetup';
import { TestData } from '../utilities/TestData';

type Fixtures = {
  // set types of your fixtures
  appianLoginPage:AppianLoginPage;
  appianHomePage:AppianHomePage;
  appianEnterprise:AppianEnterprise;
  appianFundingAgreement:AppianFundingAgreement;
  appianCommonActions:AppianCommonActions;
  iaProjectPage:IAProjectPage;
  appianCommandBar:AppianCommandBar;
  TestData: TestData;
  pageAppian; 
   
};


export const test = base.extend<Fixtures>({
  
  appianLoginPage:async ({},use)=>{await use(new AppianLoginPage(pageAppian))},
  appianHomePage:async ({}, use)=>{await use(new AppianHomePage(pageAppian))},
  appianEnterprise:async ({}, use)=>{await use(new AppianEnterprise(pageAppian))},
  appianFundingAgreement:async ({}, use)=>{await use(new AppianFundingAgreement(pageAppian))},
  appianCommonActions:async ({}, use)=>{await use(new AppianCommonActions(pageAppian))},
  iaProjectPage:async({}, use)=>{await use(new IAProjectPage(pageAppian))},
  pageAppian: async ({}, use) => {
    // Ensure the shared page is initialized. setupAppianPage is idempotent if already run.
    if (!pageAppian) {
      console.log('fixtures: pageAppian not initialized, calling setupAppianPage()');
      await setupAppianPage();
    }
    await use(pageAppian);
  },
  TestData:async ({},use)=>{
    console.log('fixtures: creating TestData fixture');
    await use(new TestData());
  },
//_________________________________________________________________________________________________
});

export const { Given, When, Then,BeforeScenario, AfterScenario, BeforeAll, AfterAll } = createBdd(test);
