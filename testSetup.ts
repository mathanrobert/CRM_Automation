import { Page } from '@playwright/test';
import {PlaywrightUtilities} from "./utilities/PlaywrightUtilities";


export let pageAppian: Page
export let pageAppianInitialized = false;

export async function setupAppianPage()
{
   if (pageAppianInitialized && pageAppian) {
     return;
   }
   pageAppian = await PlaywrightUtilities.setupPage("AppianUser");
   pageAppianInitialized = true;
} 

export async function closeAppianPage()
{
   await pageAppian.close();
}
//_________________________________________________________________________________________________
