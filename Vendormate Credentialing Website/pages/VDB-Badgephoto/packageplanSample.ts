import { Page,expect } from '@playwright/test'
import { clickElement, fillInputField, getTextContent, isVisible } from '../../framework/common-actions'
import logger from '../../Logger/logger'
 

export class packageplanpage // Loginpage is class name
{
    readonly page: Page
    readonly email_address
    readonly next_btn
    readonly password
    readonly login_btn
    readonly verdormate_cred_link
    readonly continue_button
    readonly package_title
    readonly continue_gold_button
    readonly confirm_button
    readonly vendormateCred_text
    readonly logout
    readonly user_icon
    readonly plan_gold_title
    readonly plan_gold_contentlist


    constructor(page: Page) {
        this.page = page
        this.email_address = '#j_username'
        this.next_btn = `#login-next`
        this.password = `//input[@id='j_password']`
        this.login_btn = '#login'
        this.verdormate_cred_link = `//span[contains(text(),'Vendormate Credentialing')]`
        this.continue_button = `//div[@class='sys-msg']//div[2]//span/span`
        this.package_title = `//span[@class='catalog-title']`
        this.continue_gold_button = `//*//app-service-packages//div[4]/div/div[3]//button`
        this.confirm_button = `//div[@class="dialog-footer-container"]/button[2]`
        this.vendormateCred_text = `//app-header//mat-toolbar/span`
        this.logout = `//a[text()='Logout']`
        this.user_icon = `//span[@data-toggle='dropdown']/mat-icon` 
        this.plan_gold_title =`(//mat-card-title)[3][@class="mat-card-title"]`
        this.plan_gold_contentlist = `(//div[@class="lisit-view"])[3]`

    }


    async launchURL(url: string)//method
    {
        logger.info("Launch the application URL:" + `${url}`)
        await this.page.goto(url)
    }

    async loginAsValidUser(emailaddress: string, password: string) {
        logger.info("Login with Valid User Credentials")
        // await fillInputField(this.page, this.email_address, emailaddress)
        await this.page.fill(this.email_address, emailaddress)
        await clickElement(this.page, this.next_btn)
        await fillInputField(this.page, this.password, password)
        await clickElement(this.page, this.login_btn)
    }
    async ClickVendormateCredentialLink() {
        logger.info('Click On "Vendormate Credentialing" Link in the dashboard page')
        await clickElement(this.page, this.verdormate_cred_link)

    }


    async clickContinueButton() {
        logger.info("click on 'Continue' button")
        await clickElement(this.page, this.continue_button)

    }
    async isVisiblePackageScreenTitle() {
        // const packagetitledisplay = await getTextContent(this.page, this.package_title)
        const packVisible = await isVisible(this.page, this.package_title)
        const packTitle = await getTextContent(this.page,this.package_title)
        logger.info("Package title is showing: " + `${packTitle}`)
    }
async isVisiblePlanTitleAsGold(expectedTitle:string): Promise<void>
{
        const actualTitle = await getTextContent(this.page,this.plan_gold_title)
     logger.info("Verify the Plan title: Expected Title is: " + `${expectedTitle}` , "Actual Title is : " + `${actualTitle}`)
    await isVisible(this.page, this.plan_gold_title)
    if(actualTitle!=expectedTitle)
        logger.info("Expected Title is: " + `${expectedTitle}` +  "but found: " + `${actualTitle}` )

}
async isVisibleGoldPlanListViewContent(expectedText: string): Promise<void> {
  const locator = this.page.locator(this.plan_gold_contentlist);
  const actualText = await locator.textContent();
  await expect(locator).toContainText(expectedText);
  if (!actualText?.includes(expectedText)) {
    logger.info(`Expected text is not match with actual text : Expected "${expectedText}" but found "${actualText}"`);
  } else {
    logger.info(`Expected text is match with actual text: Expected text "${expectedText}"`);
  }

 } 

    async isVisibleContinueGoldButton() {
        logger.info(`Checking if "Continue with Gold" button is visible...`);
        const isButtonVisible = await isVisible(this.page, this.continue_gold_button);
        if (isButtonVisible) {
            logger.info(`"Continue with Gold" button is visible. Clicking the button...`);
            await clickElement(this.page, this.continue_gold_button);
            const actualText = await getTextContent(this.page, this.continue_gold_button);
            logger.info(`Button text: ${actualText}`);
        } else {
            logger.info('"Continue with Gold" button is not visible on the page.');
        }
    }

    async handlePackagePlanFlow():Promise<boolean> {
        logger.info("Checking if package plan page is displayed...")
        const isDisplayed = await this.page.locator(this.package_title).count();
        
        if (isDisplayed > 0) {
            logger.info("Package plan page is displaying... ")
            return true
             
        }
        else {
            
            logger.info("Package plan page is not displayed");

            return false

        }
    }

    async clickConfirmButton() {

        logger.info("click on 'Confirm' button")
        await clickElement(this.page, this.confirm_button)
    }

    async clickUserIcon() {
        logger.info("click on User icon")
        await clickElement(this.page, this.user_icon)

    }
    async clickLogout() {
        logger.info("Application Logout Successfully")
        await clickElement(this.page, this.logout)

    }

}


