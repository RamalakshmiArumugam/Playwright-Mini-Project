import { Page } from 'playwright';
import { clickElement, fillInputField, getTextContent, isVisible, isVisibleBoolean } from '../../framework/common-actions';
 
export class AdminHomePage {
    readonly page: Page;
 
    // Locators
    readonly crmDbContinueBtn = "//input[@class='vmBtnSubmit']";
    readonly crmSupportTxt = "//a[contains(text(),'CrM Support')]";
    readonly crmDashboardTxt = "//a[contains(text(),'CrM Dashboard')]";
    readonly searchAllEntitiesSubMenu = "//a[contains(text(),'Search All Entities')]";
    readonly supplierManagementMenu = "//a[text()='Supplier Management']";
    readonly auditTrailMenu = "//a[text()='Audit Trail']";
    readonly searchRepsSubMenu = "//a[text()='Search Reps']";
    readonly restoreRepsSubMenu = "//a[text()='Restore Reps']";
    readonly providerManagementMenu = "//a[contains(text(),'Provider Management')]";
    readonly searchProviderSubMenu = "//a[contains(text(),'Search Provider')]";
    readonly profileNameTxt = "//a[@id='headerUsername']//div[contains(@class,'binding')]";
    readonly vendorMateCredentialingHeaderText = "//span[@class='header-title']/b";
    readonly pcmSupportTab = ".//*[@id='navbar-collapse']/ul/li[2]/a";
    readonly searchSupplierLnk = "//a[text()='Search Supplier']";
    readonly pricingTierLink = "//a[text()='Pricing Tier']";
    readonly configurationLink = "//a[text()='Configuration']";
    readonly documentManagementToolLink = "//a[contains(text(),'Document Management Tool')]";
    readonly dmtSearchLink = "//a[contains(text(),'DMT Search')]";
    readonly searchPrepaidSupplierSubMenuLnk = "//a[contains(.,'Search Prepaid')]";
    readonly thresholdTicketsSubMenuLnk = "//a[contains(.,'Threshold Tickets')]";
    readonly mergeSupplierSubMenu = "//a[text()='Merge Supplier']";
    readonly cpmSupportMenu = "//a[contains(text(),'CPM Support')]";
    readonly feinCheckQueueSubMenu = "//a[contains(text(),'FEIN Check Queue')]";
    readonly rmHeaderText = "//p[contains(text(),'Logged in as:')]//b[1]";
    readonly newMergeRequestBtn = "#addNewMergeSupplier";
    readonly salesForceTxt = "#salesForceId";
    readonly moveRepBtn = "#addNewMoveRep";
    readonly moveSearchRepTxt = "#moveUserLegalName";
    readonly noResultFoundTxt = "//div[input[@id='moveUserLegalName']]/div/div/following-sibling::div";
    readonly supplierToBeDeletedTxt = "(//div[@class='angucomplete-holder'])[2]/input";
    readonly supplierToBeRetainedTxt = "(//div[@class='angucomplete-holder'])[1]/input";
    readonly previewBtn = "//button[@validation-submit='addMergeRequestForm']";
    readonly tierManagementLnk = "//a[text()='Tier Management']";
    readonly moveRepLnk = "//a[text()='Move Reps']";
    readonly prepaidSupplierLnk = "//li[a[contains(.,'Prepaid Suppliers')]]";
    readonly mergeSupplierActiveCountLbl = "//td[label[contains(text(),'Total Paid user(s) count')]]//following-sibling::td[contains(@class,'delete')]";
    readonly paymentLink = "//a[contains(text(),'Payment')]";
    readonly feinDownTxt = "//span[@class='highlight']";
    readonly searchTransactionLink = "//a[contains(text(),'Search Transactions')]";
    readonly pricingConfigurationSel = "//a[text()='Pricing Configuration']";
    readonly tierPlansBtn = "//a[text()='Tier Plans']";
 
    constructor(page: Page) {
        this.page = page;
    }
 
    async verifyRMHeaderText(loggedInName: string): Promise<void> {
        await isVisible(this.page, this.rmHeaderText);
        const headerText = await getTextContent(this.page, this.rmHeaderText);
        if (!headerText.includes(loggedInName)) {
            throw new Error(`RM header text does not match: ${headerText}`);
        }
    }
 
    async clickCpmSupportLink(): Promise<void> {
        await clickElement(this.page, this.cpmSupportMenu);
    }
 
    async clickCrmSupportMenu(): Promise<void> {
        await clickElement(this.page, this.crmSupportTxt);
    }
 
    async clickCrmDashboardSubMenu(): Promise<void> {
        await clickElement(this.page, this.crmDashboardTxt);
    }
 
    async clickDMTSearchSubMenu(): Promise<void> {
        await clickElement(this.page, this.documentManagementToolLink);
        await clickElement(this.page, this.dmtSearchLink);
    }
 
    async verifySearchTransactionSubMenu(): Promise<boolean> {
        return await isVisibleBoolean(this.page, this.searchTransactionLink);
    }
 
    async clickSearchTransactionSubMenu(): Promise<void> {
        await clickElement(this.page, this.searchTransactionLink);
    }
 
    async clickCPMSupportMenu(): Promise<void> {
        await clickElement(this.page, this.cpmSupportMenu);
    }
 
    async clickProviderManagementMenu(): Promise<void> {
        await clickElement(this.page, this.providerManagementMenu);
    }
 
    async clickProfileName(): Promise<void> {
        await clickElement(this.page, this.profileNameTxt);
    }
 
    async clickSearchAllEntitiesSubMenu(): Promise<void> {
        await clickElement(this.page, this.searchAllEntitiesSubMenu);
    }
 
    async clickSearchProviderSubMenu(): Promise<void> {
        await clickElement(this.page, this.searchProviderSubMenu);
    }
 
    async clickSupplierManagementMenu(): Promise<void> {
        await clickElement(this.page, this.supplierManagementMenu);
    }
 
    async clickSearchSupplierSubMenu(): Promise<void> {
        await clickElement(this.page, this.searchSupplierLnk);
    }
 
    async clickSpecificMenuName(menuName: string): Promise<void> {
        const menuLocator = `//a[text()='${menuName}']`;
        await clickElement(this.page, menuLocator);
    }
 
    async clickPricingTierConfigurationSubMenu(): Promise<void> {
        await clickElement(this.page, this.pricingConfigurationSel);
        await clickElement(this.page, this.tierPlansBtn);
    }
 
    async verifySearchRepsSubMenu(): Promise<boolean> {
        return await isVisibleBoolean(this.page, this.searchRepsSubMenu);
    }
 
    async clickSearchRepsSubMenu(): Promise<void> {
        await clickElement(this.page, this.searchRepsSubMenu);
    }
 
    async clickRestoreRepsSubMenu(): Promise<void> {
        await clickElement(this.page, this.restoreRepsSubMenu);
    }
 
    async clickSearchPrepaidSupplierSubmenu(): Promise<void> {
        await clickElement(this.page, this.searchPrepaidSupplierSubMenuLnk);
    }
 
    async clickThresholdTicketsSubmenu(): Promise<void> {
        await clickElement(this.page, this.thresholdTicketsSubMenuLnk);
    }
 
    async clickMergeSupplierSubMenu(): Promise<void> {
        await clickElement(this.page, this.mergeSupplierSubMenu);
    }
 
    async clickCrmSupportTab(): Promise<void> {
        await clickElement(this.page, this.crmSupportTxt);
    }
 
    async clickCrmDashboard(): Promise<void> {
        await clickElement(this.page, this.crmDashboardTxt);
    }
 
    async verifyCpmHeaderText(header: string): Promise<void> {
        const headerText = await getTextContent(this.page, this.vendorMateCredentialingHeaderText);
        if (headerText !== header) {
            throw new Error(`Header text does not match: ${headerText}`);
        }
    }
 
    async clickPcmSupportTab(): Promise<void> {
        await clickElement(this.page, this.pcmSupportTab);
    }
 
    async clickFeinCheckQueueSubMenu(): Promise<void> {
        await clickElement(this.page, this.feinCheckQueueSubMenu);
    }
 
    async clickNewMergeRequest(): Promise<void> {
        await clickElement(this.page, this.newMergeRequestBtn);
    }
 
    async enterSalesForceId(salesforceId: string): Promise<void> {
        await fillInputField(this.page, this.salesForceTxt, salesforceId);
    }
 
    async enterSupplierToBeRetained(retainedId: string): Promise<void> {
        await fillInputField(this.page, this.supplierToBeRetainedTxt, retainedId);
    }
 
    async enterSupplierToBeDeleted(deletedId: string): Promise<void> {
        await fillInputField(this.page, this.supplierToBeDeletedTxt, deletedId);
    }
 
    async clickPreviewButton(): Promise<void> {
        await clickElement(this.page, this.previewBtn);
    }
}