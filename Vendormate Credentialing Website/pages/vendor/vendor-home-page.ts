import type { Page } from 'playwright';
import { clickElement, fillInputField, isVisible } from '../../framework/common-actions';

export class VendorHomePage {
    readonly page: Page;
    
    // Locators
    readonly vendorContinueBtn = "//button[@id='hideMessageBtn']";
    readonly vendorPageHeaderTxt = "//span[@class ='text-wrap example-spacer']";
    readonly continueBtn = "//button[span[text()=' Continue ']]";
    readonly noHealthSystemsSelectedTxt = "//div[contains(@class,'selected-idns-container')]/div";
    readonly selectedHealthSystemsLbl = "//thead//tr//th[contains(@class, 'customerName')]";
    readonly statusDropdownList = "//div[@role='listbox']//mat-option/span";
    readonly statusDropdownBtn = "//span[text()='All Requirements']";
    readonly doubleArrowBtn = "//span[.=' double_arrow ']";
    readonly footerCustomerCareTxt = "//a[@data-testid='footerLinkCustomerCare']";
    readonly footerPrivacyPolicyTxt = "//a[@data-testid='footerLinkPrivacyPolicy']";
    readonly footerTermOfUseTxt = "//a[@data-testid='footerLinkTermsofuse']";
    readonly footerPolicyTxt = "//span[contains(@class,'footer-center-slot')]/span";
    readonly dropdownBtn = "//span[@data-toggle='dropdown']";
    readonly profilePictureImg = "//div[@class='profile-icon']";
    readonly appsTooltipTxt = "(//div[a[mat-icon[.='apps']]])[1]";
    readonly tvTooltipTxt = "(//mat-icon[.='tv'])[1]";
    readonly newHealthSystemTooltipTxt = "//button[span[.=' + New Health System ']]";
    readonly helpTooltipTxt = "(//a[span[mat-icon[.='help']]])[1]";
    readonly messageCentreTooltipTxt = "(//button[span[mat-icon[.='email']]])[1]";
    readonly notificationTooltipTxt = "//div[button[span[contains(text(), ' + New Health System ')]]]/following-sibling::button";
    readonly homeBtn = "//span[text()='Home']";
    readonly myCredentialsBtn = "//span[text()='My Credentials']";
    readonly myCredentialsTabBtn = "//span[text()='insert_drive_file']/following-sibling::span";
    readonly myDocumentsBtn = "//span[text()='My Documents']";
    readonly accountsBtn = "//span[text()='Accounts']";
    readonly manageRepsBtn = "//span[text()='Manage Reps']";
    readonly myRepsBtn = "//span[text()='My Reps']";
    readonly accountOnboardingBtn = "//span[.='Account Onboarding']";
    readonly reportsBtn = "//span[text()='Reports']";
    readonly resourceCenterBtn = "//span[text()='Resource Center']";
    readonly credentialingAddOnsBtn = "//span[text()='Credentialing Add-Ons']";
    readonly inviteToVendormateBtn = "//span[text()='Invite to Vendormate']";
    readonly actionsBtn = "//span[text()='Actions']";
    readonly requestAppointmentTabBtn = "//span[text()='Request Appointment']";
    readonly viewRequestsBtn = "//span[.='View Requests']";
    readonly addNewHealthSystemBtn = "(//span[@class='mat-ripple mat-button-ripple']/preceding-sibling::span[contains(@class,'wrapper')])";
    readonly expandYourReachRegisterBtn = "//div[@class='actions']/a/button[@mattooltip='Register']";
    readonly expandYourReachLbl = "//div[@fxlayout='column']/p/b";
    readonly expandYourReachMessageLbl = "//label[contains(@class,'description expand')]";
    readonly enterHealthSystemText = "//div[span[label[mat-label[.='Enter Health System']]]]/input";
    readonly accountSearchHeader = "(//h4[contains(@class,'account-title-class')])[2]";
    readonly accountSearchBtn = "//button[@type='submit']";
    readonly locationLink = "//td[contains(@class,'location')]/a[contains(@class,'padding')]";
    readonly rowsPerPage = "(//mat-select[contains(@aria-label,'Items per page')]/div/div/span/span)[2]";
    readonly paginationNumerical = "(//div[@class='mat-paginator-range-label'])[2]";
    readonly closeBtn = "//span[contains(text(),'Close')]";
    readonly closeSymbol = "//mat-icon[@data-testid='genericDialogViewCloseButton']";
    readonly shareRepCredentialsTabBtn = "//span[.='Share Rep Credentials']";
    readonly locationFieldLocation = "//th[@role='columnheader']/../th[text()='Location']";
    readonly locationFieldCity = "//th[@role='columnheader']/../th[text()='City']";
    readonly locationFieldState = "//th[@role='columnheader']/../th[text()='State']";
    readonly paginationValue1 = "//span[@class='mat-option-text']/../span[text()=' 5 ']";
    readonly forwardArrowNext = "//button[contains(@class,'navigation-next')]/../button[not(@disabled)]";
    readonly forwardArrowLast = "//button[contains(@class,'navigation-last')]/../button[not(@disabled)]";
    readonly forwardArrowPrevious = "//button[contains(@class,'navigation-first')]/../button[not(@disabled)]";
    readonly forwardArrowFirst = "//button[contains(@class,'navigation-previous')]/../button[not(@disabled)]";
    readonly accountList = "//table[not(contains(@class,'single-account-search'))]/tbody/tr";
    readonly registrationIncompleteBtn = "//tbody[contains(@role,'rowgroup')]/tr/td[5]/span/button";
    readonly registrationCompleteBtn = "//tbody[contains(@role,'rowgroup')]/tr/td[5]/span/a/button";
    readonly registeredBtn = "//tbody[contains(@role,'rowgroup')]/tr/td[5]/span/a/button/span[@class='mat-button-wrapper']";
    readonly registerNowBtn = "//tbody[contains(@role,'rowgroup')]/tr/td[5]/span/button/span";
    readonly resumeBtn = "//tbody[contains(@role,'rowgroup')]/tr/td[5]/span/a/button";
    readonly accountArrowIcon = "//mat-icon[contains(@class,'cursor-pointer')]";
    readonly starIcon = "span>span>.mat-icon";
    readonly repsWithBadgingActivityBtn = "//div[span[contains(text(),'Reps with badging Activity')]]";
    readonly registerButtonArrow = "//i[contains(@class,'material-icons icn-custom')]";
    readonly favoritesContent = "//h4[contains(@class,'account-title')]/b[text()='Favorites ']";
    readonly firstAddedFavorites = "//div[contains(@class,'fav-container')]/p[1]";
    readonly secondAddedFavorites = "//div[contains(@class,'fav-container')]/p[2]";
    readonly thirdAddedFavorites = "//div[contains(@class,'fav-container')]/p[3]";
    readonly removeFavoritesAccount = "//div[contains(@class,'fav-container')]/p/span[contains(@class,'icon')]";
    readonly availableFavoritesAccount = "//div[contains(@class,'fav-container')]/p";
    readonly favoritesIcon = "//div[contains(@class,'fav-container')]/p/span";
    readonly firstAddedAccountName = "//div[contains(@class,'fav-container')]/p[1]/span[contains(@class,'fav-list')]";
    readonly starIconImg = "//mat-icon[text()=' star_outline ' or text()=' star ']";
    readonly backToListBtn = "//mat-icon[@mattooltip='Back to list']";
    readonly accountDetailsHeader = "//div[@class='account-details-container']/b";
    readonly accessDeniedTxt = "//span[text()='Access has been denied. Your user account lacks permissions for this product.']";
    readonly clickHereLink = "//u[text()='click here']";
    readonly vendormateCredentialingHeader = "//div[contains(@class,'logo-container')]/following-sibling::span[contains(@class,'text-wrap')]/b";
    readonly userNameDropdown = "//div/span[@data-toggle='dropdown'][mat-icon[text()='expand_more']]";
    readonly profileButton = "//div[@class='dropdown-divider clear-both']/following-sibling::a[text()='Profile']";
    readonly accountsHeader = "//mat-expansion-panel-header//mat-panel-title";
    readonly selectAnAppointmentTxt = "//h5[@id='appointmentHeading']";
    readonly requestAppointmentText = "//mat-expansion-panel-header//mat-panel-title";
    readonly helpLink = "(//mat-icon[.='help' and @role='img'])[1]";
    readonly messageCenterIcon = "//button[@mattooltip='Message Center']/span/mat-icon[text()='email']";
    readonly messagesHeaderTxt = "//span[contains(@class,'logo-text')]";
    readonly messageCenterSubjectTxt = "//div[@class='subject']";
    readonly inAppMessageTxt = "//div[contains(@class,'info-default break-word')]";
    readonly tierManagementLink = "//a[contains(.,'Tier Management')]";
    readonly paymentMethodLink = "(//a[contains(text(),'Payment Method')])[1]";
    readonly badgingActivityLink = "//*[@seriesName='Warning']//*[@barHeight!='0']";
    readonly accountRegistrationStatusBtn = "//a[contains(@class,'routerLink')]/button/span";
    readonly accountNameLbl = "//td[contains(@class,'companyName')]/span/span";
    readonly companyProfileLink = "//a[contains(.,'Company Profile')]";
    readonly myCredentialsTabHighlightedBtn = "//a[contains(@ui-sref,'my-credentials')]/button";
    readonly accountsTabHighlightedBtn = "//a[@ui-sref='account-list']//button";
    readonly defaultSearchOptionLbl = "//mat-select[@formcontrolname='searchType']//span[contains(@class,'min-line')]";
    readonly searchFilterList = "//mat-select[@formcontrolname='searchType']//div[contains(@class,'arrow-wrapper')]";
    readonly filtersLbl = "//div[@role='listbox']//span";
    readonly accountSearchTxt = "//input[@role='combobox']";
    readonly infoIconImg = "//tr[@role='row']//td[@role='cell']//following::td//span[contains(@class,'cursor')]";
    readonly infoIconTooltipMessageLbl = "//div[@class='mat-tooltip mat-tooltip-show']";
    readonly starIconTooltipMessageLbl = "//div[@class='mat-tooltip mat-tooltip-show']";
    readonly locationsPopupHeaderLbl = "//span[@class='modal-title']";
    readonly locationsPopupStateNamesLbl = "//td[contains(@class,'stateName')]";
    readonly locationPopupLocationNameLbl = "//td[contains(@class,'column-id')]";
    readonly locationPopupCityNameLbl = "//td[contains(@class,'column-city')]";
    readonly expandMoreIconImg = "//td[contains(@class,'companyName')]//following::mat-icon[contains(text(),'expand_more')]";
    readonly addNewHealthSystemTooltipMessageLbl = "//div[@class='mat-tooltip mat-tooltip-show']";
    readonly accountAddressLbl = "//div[contains(@class,'account-element-description')]";
    readonly addressExpansionIconImg = "//tbody[@role='rowgroup']//tr[contains(@class,'account-element')]";
    readonly menuTooltipBtn = "//div[contains(@class,'menu-position')]/button";
    readonly accountsDonutChartImg = "//*[@class='apexcharts-inner apexcharts-graphical']";
    readonly manageRepsTabHighlightedBtn = "//a[@ui-sref='manage-rep-users']//button";
    readonly accountsHeaderLbl = "//h4[@class='account-title-class title-color']/b";
    readonly accountsDonutDescriptionLbl = "//h4[@class='account-title-class title-color']/following-sibling::p";
    readonly accountsDropdownLbl = "//mat-select[contains(@class,'select home-accounts')]//div/span/span";
    readonly complianceDonutImg = "//*[@class='apexcharts-pie']//*[@class='apexcharts-slices'][*[@seriesName='Others']]";
    readonly accountsDropdownSel = "//mat-select[contains(@class,'select home-accounts')]";
    readonly registrationDonutImg = "//*[@class='apexcharts-pie']//*[@class='apexcharts-slices'][*[@seriesName='Incomplete']]";
    readonly shareMyCredentialsBtn = "#share-my-credentials-new";
    readonly bodyTag = "//body";
    readonly credentialingLbl = "//div[contains(@class, 'info critical-policy-info')]//b[contains(@class, 'ng-star-inserted')]";
    readonly credentialingDesLbl = "//div[contains(@class,'critical-policy-description')]";
    readonly credentialingDesBtn = "//button[contains(@class,'credentialing-add-on-width')]";
    readonly filterBtn = "//button[span[div[span[contains(text(),'Filters')]]]]";
    readonly filterApplyBtn = "//span[contains(text(),'Apply')]";
    readonly refreshBtn = "//span[contains(text(),'Refresh')]";
    readonly prepareForYourVisitLbl = "//p[@class='text-primary']/b";
    readonly viewAccessStatusDescriptionLbl = "//p[@class='text-primary']/following-sibling::div";
    readonly viewAccessStatusBtn = "//div[@class='actions']/button";
    readonly profileDropdownBtn = "(//mat-icon[.='expand_more'])[1]";



    

    constructor(page: Page) {
        this.page = page;
        
    }

    async clickLogoutLink() {
        await clickElement(this.page, this.profileDropdownBtn);
        await this.page.getByText('Logout').first().click();
    }   

    async verifyVendorHomePageHeader(expectedHeader: string): Promise<void> {
        console.log(`Verifying Vendor Home Page Header: ${expectedHeader}`);
        const actualHeader = await this.page.textContent(this.vendorPageHeaderTxt);
        if (actualHeader !== expectedHeader) {
            throw new Error(`Expected header: ${expectedHeader}, but found: ${actualHeader}`);
        }
    }

    async clickAccountsTab(): Promise<void> {
        console.log("Clicking on Accounts tab");
        await clickElement(this.page, this.accountsBtn);
    }

    
}