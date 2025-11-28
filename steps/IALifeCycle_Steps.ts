import { Given, When, Then } from './fixtures';
import { TestData as TestDataClass } from '../utilities/TestData';

// Add your step definitions here

Then("the user submits the Pipeline Conception task", async function ({ iaProjectPage, TestData }) {
    // Debugging: log whether the fixture arrived
    console.log('IALifeCycle_Steps: TestData fixture value ->', TestData);

    // If the fixture is unexpectedly undefined, instantiate a fallback TestData so tests can continue
    const dataToUse = TestData ?? new TestDataClass();
    if (!TestData) {
        console.warn('Warning: TestData fixture was undefined. Using fallback TestData instance.');
    }

    await iaProjectPage.pipelineConception(dataToUse);
});
