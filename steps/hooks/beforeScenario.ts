import { BeforeScenario, AfterScenario,BeforeAll, AfterAll } from '../fixtures';
import { setupAppianPage,  closeAppianPage, } from '../../testSetup';

BeforeScenario(async()=>{
    await setupAppianPage();
})

AfterScenario(async () => {
    await closeAppianPage();
})