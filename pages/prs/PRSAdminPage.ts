import {Page} from "playwright";
import {  expect } from "@playwright/test";
import { PRSCommonActions } from "./PRSCommonActions";
import { PlaywrightUtilities } from "../../utilities/PlaywrightUtilities";
import { PRSApiURLs } from "../../constants/ApiURL";
export class PRSAdminPage extends PRSCommonActions
{
    constructor(prspage : Page)
    {
        super(prspage);
    }

    
/**
   * This method will set the Grace Period via the API
   * @remarks 
   * @param graceperiod - Grace Period   
   *
   */
 async setGracePeriodViaAPI(graceperiod: string)
 {
    const getResponse = await PlaywrightUtilities.getApiCall(this.prspage, process.env.PRSURL+PRSApiURLs.PRSAdminUkraineCountryID);
    const prs_countryid = getResponse.value[0].prs_countryid;
    const payLoad = '{"prs_graceperiodindays":'+graceperiod+'}'
    await PlaywrightUtilities.patchApiCall(this.prspage,
                                        process.env.PRSURL+PRSApiURLs.PRSAdminCountry+"("+prs_countryid+")",
                                        payLoad);

 }
//_________________________________________________________________________________________________
 

}