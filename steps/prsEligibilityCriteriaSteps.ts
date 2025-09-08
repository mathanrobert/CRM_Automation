import { PRSNavigationTab } from '../pages/prs/PRSNavigationTab';
import { Given, When, Then } from './fixtures';

When("PRS User is able to disables all ECs for {string}", async function ({prsProjectEligibilityCriteriaTab,prsCommandBar},tranche)
{
    await prsProjectEligibilityCriteriaTab.setAllECtoDisabled(tranche);
});