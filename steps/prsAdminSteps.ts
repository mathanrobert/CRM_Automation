import { PRSCommandBar } from '../pages/prs/PRSCommandBar';
import { PlaywrightUtilities } from '../utilities/PlaywrightUtilities';
import { Given, When, Then } from './fixtures';
When("Set the Grace period for {string} Report", async function({prsAdminPage, TestData}, report)
{
    await prsAdminPage.setGracePeriodViaAPI(0+"");
})
//_________________________________________________________________________________________________

