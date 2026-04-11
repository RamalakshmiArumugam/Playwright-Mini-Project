import type { Page } from '@playwright/test'
import { clickElement, fillInputField, getTextContent, isVisible, pressKey, waitForNavigation } from '../../framework/common-actions'
import logger from '../../Logger/logger'
export class DMTSearchPage {
    readonly page: Page
    readonly CrmSupport_menu
    readonly dmt_search_submenu
    readonly dmt_submenu
    readonly filterpagetitle
    readonly verification_status_fieldname
    readonly verificationstatus_dropdown
    readonly repname
    readonly documentname
    readonly search
    readonly badgephoto_link

    constructor(page: Page) {
        this.page = page
        this.CrmSupport_menu = "//*//app-top-nav/div/div[2]/ul/li[2]"
        this.dmt_submenu = '//*[@id="navbar-collapse"]/ul/li[2]//ul//li[2]//a'
        // '//ul[@class="dropdown-menu header-dropdown-menu ng-scope"]//li[1]//a'
        this.dmt_search_submenu = `//ul[@class="dropdown-menu header-dropdown-menu ng-scope"]//li[2]//a`
        //  `//ul[@class="dropdown-menu header-dropdown-menu ng-scope"]//li[2]//a`
        this.filterpagetitle = "//vision-data-table//div[2]//b[1]"
        this.verification_status_fieldname = `//form//div[1]//div[1]//label//span//b`
        this.verificationstatus_dropdown = `//form[@name="documentSearchForm"]//div//select[@id="verificationStatus"]`
        this.repname = `//form//input[@id="repName"]`
        this.documentname = '//form//input[@id="documentName"]'
        this.search = `//button[@type="submit"]`
        this.badgephoto_link = `//td[@class="text-left"]//span//a`
    }
    async clickCrmSupportMenu() {
        logger.info(`click "CrM Support" Menu in the RM Dashboard`)
        await clickElement(this.page, this.CrmSupport_menu)
    }
    async isVisibleDMTSubmenu(expectedTitle: string): Promise<void> {

        const actualTitle = (await getTextContent(this.page, this.dmt_submenu)).trim()
        logger.info(`Validating DMT Submenu is visible  : + Expected Submenu name:  "${expectedTitle}" Actual: "${actualTitle}"`);
        if (actualTitle !== expectedTitle) {
            logger.error(`Validating DMT Submenu is visible and Expected Submenu name is: ${expectedTitle}, but found: ${actualTitle}`)
        }
    }
    async hoverDMTSubmenu() {
        logger.info(`Hovering on "Document Management Tool" Submenu`)
        await this.page.hover(this.dmt_submenu)
           

    }

    async clickDMTSearchSubmenu() {
        logger.info(`Click "DMT Search" Submenu under the "Document Managment Tool" Menu`)
        await clickElement(this.page, this.dmt_search_submenu)

    }

    async isVisibleFilterPageTitle(expectedTitle: string): Promise<void> {
        const actualTitle = (await getTextContent(this.page, this.filterpagetitle)).trim()
        // logger.info(`Verify DMT Search Filter page title is: + Expected Title:  "${expectedTitle}" Actual: "${actualTitle}"`);
        if (actualTitle !== expectedTitle) {
            logger.error(`Validating DMT Search Filter page title: Expected Title is: ${expectedTitle}, but found: ${actualTitle}`)
        }
    }
    async clickVerificationStatusDropdown() 
    {
        logger.info(`Clicking "Verification Status" field dropdown in the "DMT Search Filter Page`)
        await clickElement(this.page, this.verificationstatus_dropdown)
    }

    async selectVerificationStatus(optionValue: string): Promise<void> 
    {
        const title = await getTextContent(this.page, this.verification_status_fieldname)
        logger.info(`Selecting "${optionValue}" from the: "${title}" field`)
        await this.page.selectOption(this.verificationstatus_dropdown, optionValue)

    }
    async fillRepName(repname: string) {
        logger.info("Entered repname is:" + repname)
        await fillInputField(this.page, this.repname, repname)
    }
    async fillDocumentName(documentname: string) {
        logger.info(`Entered Document Name is:  + "${documentname}`)
        await fillInputField(this.page, this.documentname, documentname)

    }
    async clickSearchButton() {
        logger.info(`Clicking on "Search" button in the DMT Filter page`)
        await clickElement(this.page, this.search)
    }
    async clickDocumentNameInSearchResultPage() {
        logger.info(`Clicking on "Badge Photo" link under the "Document Name" column in "DMT search Results Page" `)
        await clickElement(this.page, this.badgephoto_link)
    }
}