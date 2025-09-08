import { Page } from '@playwright/test';
import {PlaywrightUtilities} from "./utilities/PlaywrightUtilities";

export let pagePRS: Page;
export let pageAdminPRS: Page;
export let pageClient: Page;


/**
   * This method will create all 3 user's  browser pages 
   * Admin will be headless
   */
export async function setupPages()
{
 pagePRS = await PlaywrightUtilities.setupPage("PRSuser");
 pageAdminPRS = await PlaywrightUtilities.setupPage("PRSAdminuser", true);
 pageClient = await PlaywrightUtilities.setupPage("ExternalClient");
}
//_________________________________________________________________________________________________
/**
   * This method will create all PRSuser  browser page 
   */
export async function setupPRSPage()
{
pagePRS = await PlaywrightUtilities.setupPage("PRSuser");
}
//_________________________________________________________________________________________________
/**
   * This method will create all 2 PRS user's  browser pages 
   * Admin will be headless
   */
export async function setupPRSPageWithAdmin()
{
pagePRS = await PlaywrightUtilities.setupPage("PRSuser");
pageAdminPRS = await PlaywrightUtilities.setupPage("PRSAdminuser", true);
}
//_________________________________________________________________________________________________
/**
   * This method will create external user's  browser page
   */
export async function setupClientPage()
{
pageClient = await PlaywrightUtilities.setupPage("ExternalClient");
}
//_________________________________________________________________________________________________
/**
   * This method will close all 3 user's  browser pages 
   * Admin will be headless
   */

export async function closePages()
{
   await pagePRS.close();
   await pageClient.close();
   await pageAdminPRS.close();
   }
//_________________________________________________________________________________________________
/**
   * This method will close PRS user's  browser pages 
   */
   export async function closePRSPage()
{
   await pagePRS.close();
   }
//_________________________________________________________________________________________________
/**
   * This method will close  2 PRS user's  browser pages
   */
   export async function closePRSPagesWithAdmin()
   {
      await pagePRS.close();
      await pageAdminPRS.close();
      }
  //_________________________________________________________________________________________________
/**
   * This method will close external user's  browser page
   */
   export async function closeClientPage()
{
   await pageClient.close();
   }
//_________________________________________________________________________________________________
   