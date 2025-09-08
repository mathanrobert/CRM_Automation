import {Page} from "playwright";
import {  expect } from "@playwright/test";
import {PlaywrightUtilities} from "../../utilities/PlaywrightUtilities"
import { PRSCommonActions } from "./PRSCommonActions";
export class PRSProjectSearchPage extends PRSCommonActions
{
    constructor(prspage : Page)
    {
        super(prspage);
    }
}