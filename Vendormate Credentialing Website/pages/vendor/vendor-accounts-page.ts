import type { Page } from 'playwright';
import { clickElement, fillInputField, isVisible } from '../../framework/common-actions';

export class VendorAccountsPage {
    readonly page: Page;
     
     readonly myRepsViewAccessStatus = "(//a[contains(text(),'View Access Status')])[last()]";
     readonly uploadCloseBtn = "//button[@class='close']";
     readonly firstCheckboxBtn = "//span[contains(@class,'mat-checkbox-inner-container')]";
     readonly selectedHealthSystemTxt = "//div[contains(@class,'selected-idns-container')]//table//tbody/tr/td";
     readonly enterHealthSystemDefaultTxt = "//mat-label[.='Enter Health System']";
     readonly accountSearchDropdownSel = "//span[@class='mat-option-text']";
     readonly accountSearchSel = "//mat-select[@formcontrolname='searchType']";
     readonly accountSearchResultChk = "//tbody[@role='rowgroup']//td[contains(@class, 'cdk-column-checkbox')]";
     readonly accountSearchResultTxt = "//tbody[@role='rowgroup']//tr[contains(@class, 'account-element-row')]//td[contains(@class, 'cdk-column-company')]//span//span";
     readonly enterHealthSystemTxt = "//div[span[label[mat-label[.='Enter Health System']]]]/input";
     readonly searchForAccountsLbl = "//mat-expansion-panel-header//following::mat-panel-title";
     readonly searchForAccountsSearchBtn = "//button[@type='submit']";
     readonly locationHyperlink = "//td[contains(@class,'location')]/a[contains(@class,'pointer')]";
     readonly rowsPerPage = "(//mat-select[contains(@aria-label,'Items per page')]/div/div/span/span)[2]";
     readonly paginationNumerical = "(//div[@class='mat-paginator-range-label'])[2]";
     readonly closeButton = "//div[@class='pb-10']/button/span[contains(@class,'wrapper')]";
     readonly addressExpandPanel = "//mat-icon[contains(@class,'cursor-pointer')]";
     readonly accountAddress = ".account-element-detail>.account-element-description";
     readonly accountTabName = "(//mat-expansion-panel//mat-panel-title)[1]";
     readonly registeredAccountsRecord1 = "//a[contains(@class,'location-web-menu')]";
     readonly registeredAccountsLocationLink = "//span[contains(@class,'location-web-menu')]";
     readonly registeredAccountLocationPopupHeader = "//span[@class='modal-title']";
     readonly registeredAccountCloseBtn = "//span[contains(.,'Close')]";
     readonly exportOptionsTxt = "//div[contains(text(),'Export options')]";
     readonly exportCsvBtn = "//any-icon[@iconname='mdi-file-delimited']/mat-icon";
     readonly exportXlsBtn = "//any-icon[@iconname='mdi-file-excel']/mat-icon";
     readonly exportPdfBtn = "//any-icon[@iconname='mdi-file-pdf']/mat-icon";
     readonly registeredAccount3DotsBtn = "(//div[@col-id='customerCompanyName']//button[contains(@class,'mat-menu-trigger')][span[mat-icon]]) [1]";
     readonly viewAccessStatusBtn = "(//button[contains(.,'View Access Status')])[last()]";
     readonly requestAppointmentBtn = "//button/span[contains(text(),'Request Appointment')]";
     readonly inactivateAccountBtn = "//button/span[contains(text(),'Inactivate Account')]";
     readonly activateAccountBtn = "//button/span[contains(text(),'Activate Account')]";
     readonly inactivateAccountPopupHeader = "//span[contains(text(),'Inactivate Account')]";
     readonly activateAccountPopupHeader = "//span[contains(text(),'Activate Account')]";
     readonly healthSystemFirstSuggestedValue = "//mat-option[@role='option'][1]";
     readonly paginationValue1 = "//span[@class='mat-option-text']/../span[text()=' 5 ']";
     readonly paginationValue2 = "//span[@class='mat-option-text']/../span[text()=' 10 ']";
     readonly locationFieldLocation = "//th[@role='columnheader']/../th[text()='Location']";
     readonly locationFieldCity = "//th[@role='columnheader']/../th[text()='City']";
     readonly locationFieldState = "//th[@role='columnheader']/../th[text()='State']";
     readonly forwardArrowNext = "//button[contains(@class,'navigation-next')]/../button[not(@disabled)]";
     readonly forwardArrowLast = "//button[contains(@class,'navigation-last')]/../button[not(@disabled)]";
     readonly forwardArrowPrevious = "//button[contains(@class,'navigation-first')]/../button[not(@disabled)]";
     readonly forwardArrowFirst = "//button[contains(@class,'navigation-previous')]/../button[not(@disabled)]";
     readonly popupWindowYesBtn = "//button/span[contains(text(),'Yes')]";
     readonly clearFiltersBtn = "//button[@data-testid='agGridTopActionsFilterButton']";
     readonly popupWindowCloseBtn = "//mat-icon[contains(text(),'close')]";
     readonly accountNameColumn = "//span[@mattooltipposition='above']/ng-component[contains(@class,'inserted')]";
     readonly accessStatusColumn = "//span[@mattooltipposition='above']/custom-access-column[contains(@class,'inserted')]";
     readonly registrationColumn = "//span[@mattooltipposition='above']/custom-reg-status-column[contains(@class,'inserted')]";
     readonly registeredAccountsHeader = "//div[.='Invitations']/preceding-sibling::div/div[contains(@class,'content')]";
     readonly activeAccountsToggleHeader = "//div[div[ag-grid-pagination[div[div[div[contains(.,'Rows per page')]]]]]]/div/mat-slide-toggle/label/span/following-sibling::span[contains(@class,'content')]";
     readonly accountNameSearchText = "//input[@data-testid='tableHeaderTextFilterInput-customerCompanyName']";
     readonly accountNameSortingBtn = "//i[@data-testid='sort-icon-asc-customerCompanyName']";
     readonly accountsSearchForAccountsSubTabTxt = "//span[contains(@class,'mat-expansion-indicator')]/preceding-sibling::span/mat-panel-title";
     readonly accessStatusSortingBtn = "//i[@data-testid='sort-icon-complianceStatus']";
     readonly accountList = "//div[contains(@class,'modal-body')]/table/tbody/tr";
     readonly registeredBtn = "//div[contains(@class,'account-table-container')]//tbody//tr/td[5]/div/button/span";
     readonly registeredAccountsRowValues = "//div[@role='rowgroup']/div[@row-id]";
     readonly accessStatusPassFail = "//div[@role='rowgroup']/div[@row-id]/div/following-sibling::div/access-link-tooltip-cell/div/div/a";
     readonly registrationCompleteIncomplete = "//reg-status-link-cell[div[span[a]]]";
     readonly noOfRecordsLbl = "//mat-select[@data-testid='tablePaginationPageSizeSelect']/div/div/span/mat-select-trigger/span[@class='page-size-value' and text()='50']";
     readonly noOfRecordsList = "//div[@role='listbox']/mat-option";
     readonly noOfRecordsDropdown = "//span[contains(@class,'page-size-value')]//ancestor::div[contains(@class,'mat-select-trigger')]";
     readonly cancelBtn = "//button[.='Cancel']";
     readonly saveBtn = "//button[text()='Save']";
     readonly accountName = "(//a[contains(@class,'routerLink-1x location-web-menu')])";
     readonly companyCredentialingStatus = "//div[@col-id='registrationCompleted']//span/a";
     readonly deletePopupDeleteBtn = "//button[contains(@class,'confirmation-delete-button')]//span[text()='Delete']";
     readonly deleteBtn = "//div[contains(@class,'mat-menu-content')]//button[contains(text(),'Delete')]";
     readonly editDocBtn = "//div[contains(@class,'mat-menu-content')]//button[contains(text(),'Edit Document')]";
     readonly chooseFileBtn = "//input[@type='file']";
     readonly replaceBtn = "//a[.='Replace']";
     readonly healthcareHeaderTxt = "//h5[@class='customer-heading-title']";
     readonly inAppMessageTxt = "//div[contains(@class,'info-default break-word')]";
     readonly extrasTabBtn = "//button[p[span[contains(text(),'Extras')]]]";
     readonly registrationAllDropdown = "//mat-option[@data-testid='tableHeaderSelectFilterSelectOptionMultiFilter']/span[contains(.,'ALL')]";
     readonly refreshBtn = "//button[span[mat-icon[contains(text(),'cached')]]]";
     readonly clearFilterBtn = "//mat-icon[contains(@class,'mdi-eraser')]";
 

    constructor(page: Page) {
        this.page = page;   
    }

    async verifySpecificAccountNameRegistrationStatus(accountName: string, status: string): Promise<void> {
        console.log(`Verifying Registration status - ${status} - for AccountName --> ${accountName}`);
    
        // Truncate accountName if its length exceeds 20 characters
        const accountNameSubString = accountName.length > 20 ? accountName.substring(0, 20) : accountName;
    
        // Define the locator dynamically based on the accountName substring
        const specificAccountRegistrationStatusLocator = `//div[contains(@class,'account-element-row') and contains(.,'${accountNameSubString}')]//span[contains(@class,'registration-status') and contains(.,'${status}')]`;
    
        // Wait for the element to be visible
        await this.page.waitForSelector(specificAccountRegistrationStatusLocator, { state: 'visible' });
    
        // Scroll to the element
        await this.page.locator(specificAccountRegistrationStatusLocator).scrollIntoViewIfNeeded();
    
        // Verify the text partially matches the expected status
        const actualText = await this.page.locator(specificAccountRegistrationStatusLocator).textContent();
        if (!actualText?.includes(status)) {
            throw new Error(`Expected status "${status}" not found for account "${accountName}". Actual: "${actualText}"`);
        }
    }

   

    
}