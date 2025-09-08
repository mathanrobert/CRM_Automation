import { BeforeScenario, AfterScenario } from '../fixtures';
import { setupPages ,setupPRSPage, setupClientPage, closePages, closePRSPage, closeClientPage } from '../../testSetup';
BeforeScenario ({tags:"@all"},async () => {
    await setupPages();

})
//_________________________________________________________________________________________________
BeforeScenario ({tags:"@PRSalone"},async () => {
    await setupPRSPage();

})
//_________________________________________________________________________________________________
BeforeScenario ({tags:"@Clientalone"},async () => {
    await setupClientPage();

})
//_________________________________________________________________________________________________

AfterScenario ({tags:"@all"},async () => {
    await closePages();

})
//_________________________________________________________________________________________________
AfterScenario ({tags:"@PRSalone"},async () => {
    await closePRSPage();

})
//_________________________________________________________________________________________________
AfterScenario ({tags:"@Clientalone"},async () => {
    await closeClientPage();

})
//_________________________________________________________________________________________________


AfterScenario (async () => {
    // await teardown();

})