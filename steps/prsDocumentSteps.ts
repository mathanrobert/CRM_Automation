import { PRSNavigationTab } from '../pages/prs/PRSNavigationTab';
import { Given, When, Then } from './fixtures';

When("PRS User is able to upload project's document", async function ({prsProjectDocumentTab,prsCommandBar},dataTable)
{
    var DocTable = dataTable.hashes(); 
     for(const doc of DocTable)
    {
    await prsProjectDocumentTab.selectDocument(doc.Tranche, doc.Document);
    await prsProjectDocumentTab.uploadDocument();
    // await prsCommandBar.saveAndClose();
    await prsCommandBar.save();
    await prsCommandBar.back();
    }
});
//_________________________________________________________________________________________________
