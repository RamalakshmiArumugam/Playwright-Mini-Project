import { test, expect, chromium } from '@playwright/test';

import { SSOLoginPage } from '../pages/sso/ssologinpage';
import { regUser } from './testdatavendor';
import { PricingWelcomePage } from '../pages/regui/pricingwelcome-page';
import { RepDetailsPage } from '../pages/regui/repdetails-page';
import { RegisterCompanyPage } from '../pages/regui/registercompany-page';
import { OktaLoginPage } from '../pages/sso/okta-page';
import { SSOHomePage } from '../pages/sso/sso-home-page';
import { AdminHomePage } from '../pages/admin/admin-home-page';
import { SearchAllEntititesPage } from '../pages/admin/search-all-entities-page';
import { FeinCheckQueuePage } from '../pages/admin/feincheckqueue-page';
import { SupervisorDetailPage } from '../pages/regui/supervisor-details-page';
import { ProfileCreatedPage } from '../pages/regui/profile-created-page';
import { SetupPasswordPage } from '../pages/regui/setup-password-page';
import { TermsOfServicePage } from '../pages/regui/termsofservice-page';
import { RepWelcomePage } from '../pages/regui/rep-welcome-page';
import { AddHealthSystemPage } from '../pages/regui/add-health-system-page';
import { AccessTierPage } from '../pages/regui/access-tier-page';
import { PackageBuyoutPage } from '../pages/regui/package-buyout-page';
import { BillingAddressPage } from '../pages/regui/billing-address-page';
import { BillingPaymentPage } from '../pages/regui/billing-payment-page';
import { VendorHomePage } from '../pages/vendor/vendor-home-page';
import { VendorAccountsPage } from '../pages/vendor/vendor-accounts-page';

test('new user registration', async ({ browser, page }) => {

    var context = browser.contexts()[0];

    var ssoPage = new SSOLoginPage(page);
    await ssoPage.invokeLoginURL(regUser.baseurl);

    await ssoPage.clickNewRegistrationLink();
    

    page = await context.waitForEvent('page');

    var pricingWelcomePage = new PricingWelcomePage(page);

    await pricingWelcomePage.clickRegisterButton();

    var repDetailsPage = new RepDetailsPage(page);
    const registerCompanyPage = new RegisterCompanyPage(page);

    const randomFiveDigitNumber = Math.floor(10000 + Math.random() * 90000);

    const repEmail = `${regUser.emailfirst}${randomFiveDigitNumber}${regUser.emaillast}`;

    const companyName = regUser.companyName + Math.floor(Math.random() * 10000);

    await repDetailsPage.verifyRegistrationPageHeaders("Welcome", "Join the GHX Vendormate Network");
    await repDetailsPage.enterEmailAddress(repEmail);
    await repDetailsPage.enterFirstName(regUser.firstName);
    await repDetailsPage.enterLastName(regUser.lastName);
    await repDetailsPage.enterMiddleName(regUser.middleName);
    await repDetailsPage.enterWorkPhone(regUser.workPhone);
    const newSupplierFein = await repDetailsPage.enterRandomGeneratedNewFein(regUser.feinId);
    await repDetailsPage.clickRegisterWithCompanyButton();


    await registerCompanyPage.enterCompanyDetails([companyName, '', regUser.companyPhone, '', regUser.streetLine1, '', regUser.country, regUser.state, regUser.city, regUser.postalCode]);
    await registerCompanyPage.chooseFile(regUser.imageFilePath);
    await registerCompanyPage.submitRequest();
    await registerCompanyPage.verifyTaxIdPopupHeader("Federal Tax ID Not Found");
    await registerCompanyPage.verifyTaxIdPopupText("Your request was sent successfully. You will receive an email from our team with next steps soon. At this time you will be exited from the registration process.");
    await registerCompanyPage.closePopup();


    ssoPage = new SSOLoginPage(page);
    await ssoPage.invokeLoginURL(regUser.baseurl);
    await ssoPage.enterEmailInput(regUser.rmUserName);

    const oktaLoginPage = new OktaLoginPage(page);
    await oktaLoginPage.login(regUser.rmUserName, regUser.rmPassword);

    var ssoHomePage = new SSOHomePage(page);
   // await ssoHomePage.clickVMLink();

    const searchAllEntitiesPage = new SearchAllEntititesPage(page);
    await searchAllEntitiesPage.verifytextlimitMessage();

    const adminHomePage = new AdminHomePage(page);
    await adminHomePage.clickCpmSupportLink();
    await adminHomePage.clickFeinCheckQueueSubMenu();

    const feinCheckQueuePage = new FeinCheckQueuePage(page);
    await feinCheckQueuePage.enterNewFeinId(newSupplierFein);
    await feinCheckQueuePage.clickEntityName(companyName);
    await feinCheckQueuePage.enterInternalNotes("Internal notes for the supplier.");
    await feinCheckQueuePage.clickCompleted();

    await ssoHomePage.clickLogoutButton();

    const pageTwo = await context.newPage();

    ssoPage = new SSOLoginPage(pageTwo);

    await ssoPage.invokeLoginURL(regUser.baseurl);

    await ssoPage.clickNewRegistrationLink();

    const pageThree = await context.waitForEvent('page');

    pricingWelcomePage = new PricingWelcomePage(pageThree);
    await pricingWelcomePage.clickRegisterButton();

    repDetailsPage = new RepDetailsPage(pageThree);

    await repDetailsPage.enterEmailAddress(repEmail);
    await repDetailsPage.clickRegisterWithCompanyButton();

    const supervisorDetailPage = new SupervisorDetailPage(pageThree);   
    await supervisorDetailPage.enterSupervisorDetail([regUser.supervisorFirstName, regUser.supervisorLastName, regUser.supervisorEmail, regUser.supervisorPhone]);

    const profileCreatedPage = new ProfileCreatedPage(pageThree);

    var invitationUrl = await ssoPage.getVendorInvitationURL(repEmail);
    if (invitationUrl === null) {
        throw new Error("Vendor Invitation URL is null");
    }

    console.log("Vendor Invitation URL: " + invitationUrl);

    ssoPage = new SSOLoginPage(pageThree);

    await ssoPage.invokeLoginURL(invitationUrl);

    const setupPasswordPage = new SetupPasswordPage(pageThree);
    await setupPasswordPage.enterAndSubmitConfirmPassword(regUser.password, regUser.password);

    var tosPage = new TermsOfServicePage(pageThree);
    await tosPage.clickAgreeAndContinueFirstButton();
    await tosPage.clickAgreeAndContinueSecondButton();


    var repWelcomePage = new RepWelcomePage(pageThree);

    repWelcomePage.verifySelectMyHealthSystemButtonDisplayed();
    repWelcomePage.verifySelectMyAccessTierButtonDisplayed();
    await repWelcomePage.clickSelectMyHealthSystemsButton();


    var addHealthSystemPage = new AddHealthSystemPage(pageThree);

    addHealthSystemPage.enterHealthSystemInputText(regUser.healthSystemName);
    addHealthSystemPage.clickSearchButton();
    addHealthSystemPage.selectCustomerCheckbox();
    await addHealthSystemPage.clickContinueButton();

    var accessTierPage = new AccessTierPage(pageThree);
    await accessTierPage.verifyPaymentPageTierPlanTitle("Annual Access Tiers", "Select Access Level");


    const tierPlanAmounts = await accessTierPage.getTierPlanAmounts();
    const access5Amount = parseInt(tierPlanAmounts[0]); 
    console.log("Access 5 Amount:", access5Amount);

    await accessTierPage.clickSelectAccessLevel("Access 5", "By registering with this health system(s) you will cause a tier upgrade for your company. All reps will be subject to incremental charges and the appropriate fee at renewal. This will take effect following your payment.");


    var packageBuyoutPage = new PackageBuyoutPage(pageThree);
    await packageBuyoutPage.verifyContinueWithPackageButton(["Continue", "with", "Gold"]);
    await packageBuyoutPage.verifyPurchasePlatinumButton(["Purchase", "Platinum"]);
    await packageBuyoutPage.verifyPurchaseDiamondButton(["Purchase", "Diamond"]);
    
    
    await packageBuyoutPage.clickContinuePlatinum();
    var billingAddressPage = new BillingAddressPage(pageThree);
    await billingAddressPage.clickAgreeAndContinueButton();
    await billingAddressPage.verifyBillingAddressPageHeader("Acknowledgement & Billing Address");
    await billingAddressPage.verifyTotalAmountValue(access5Amount + 78.00); // Assuming the total amount includes the access tier amount and a fixed fee of $78.00
    await billingAddressPage.clickBackButton();

    await packageBuyoutPage.clickContinueDiamond();
    await billingAddressPage.clickAgreeAndContinueButton();
    await billingAddressPage.verifyBillingAddressPageHeader("Acknowledgement & Billing Address");
    await billingAddressPage.verifyTotalAmountValue(access5Amount + 130.00); // Assuming the total amount includes the access tier amount and a fixed fee of $130.00
    await billingAddressPage.clickBackButton();

    await packageBuyoutPage.clickContinueGold();
    await billingAddressPage.clickAgreeAndContinueButton();
    await billingAddressPage.verifyBillingAddressPageHeader("Acknowledgement & Billing Address");
    await billingAddressPage.verifyTotalAmountValue(access5Amount + 0.00); // Assuming the total amount includes the access tier amount and a fixed fee of $0.00

    await billingAddressPage.clickCreditCardChargeCheckbox();
    await billingAddressPage.clickCredentialingCheckbox();
    await billingAddressPage.clickRegistrationCheckbox();
    await billingAddressPage.clickNotificationCheckbox();

    await billingAddressPage.enterBillingAddress1(regUser.billingAddress1);
    await billingAddressPage.enterBillingAddress2(regUser.billingAddress2);
    await billingAddressPage.enterBillingCity(regUser.billingCity);
    await billingAddressPage.selectBillingCountry(regUser.billingCountry);
    await billingAddressPage.selectBillingState(regUser.billingState);    
    await billingAddressPage.enterBillingAddressZip(regUser.billingZip);
    await billingAddressPage.enterBillingAddressEmail(regUser.billingEmail);
    await billingAddressPage.clickBillingContinueButton();


    var billingPaymentPage = new BillingPaymentPage(pageThree);
    await billingPaymentPage.enterCardDetailsAndCheckout([
        regUser.cardHolderName,
        regUser.cardType,
        regUser.cardNumber,
        regUser.expMonth,
        regUser.expYear,
        regUser.cvcNumber
    ]);
    await packageBuyoutPage.handleDoNotShowMessage();

    var nvdHome = new VendorHomePage(pageThree);
    await nvdHome.verifyVendorHomePageHeader(" Vendormate Credentialing ");

    await packageBuyoutPage.handleDoNotShowMessage();

    await packageBuyoutPage.continueGoldAndConfirm();


    await nvdHome.clickAccountsTab();


    var accountsPage = new VendorAccountsPage(pageThree);
    
   
   
   
   
    await nvdHome.clickLogoutLink();








    //code to pause the script for debugging purposes
    //await pageThree.pause();

    // quit the browser context
    await context.close(); // Close the context to quit the browser

});