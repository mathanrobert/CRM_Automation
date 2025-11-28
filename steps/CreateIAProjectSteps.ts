import { Given, When, Then } from './fixtures';
import { TestData as TestDataClass } from '../utilities/TestData';

// Add your step definitions here
Then("the user starts a new IA project", async function ({ appianCommonActions}) {
    await appianCommonActions.clickIAProject();
});
//________________________________________________________________________________________
Then("the user selects an enterprise", async function ({ appianEnterprise, TestData }) {
   await appianEnterprise.selectEnterprise(TestData);
});
//________________________________________________________________________________________
Then("the user selects a funding agreement", async function ({ appianFundingAgreement,TestData }) {
   await appianFundingAgreement.selectFundingAgreement(TestData);
});
//________________________________________________________________________________________
Then("the user selects TCLM Analyst", async function ({ appianCommonActions,TestData }) {
   await appianCommonActions.Select_TCLMAnalyst(TestData);
});
