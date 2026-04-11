import type { Page } from 'playwright'
import { clickElement, fillInputField, isVisible } from '../../framework/common-actions'
import logger from '../../Logger/logger'
export class RMLoginPage {
    readonly page: Page
    readonly emailaddress
    readonly nextbutton
    readonly password
    readonly login_btn

    constructor(page: Page) {
        this.page = page
        this.emailaddress = "#j_username"
        this.nextbutton = "#login-next"
        this.password = '#j_password'
        this.login_btn = '#login'
    }
    async LaunchURL(url: string) {
        logger.info("Launch the  application URL: " + url)
        await this.page.goto(url)
    }
 
    async enterEmailAddress(emailaddress: string) {
        logger.info("Login using valid credentials:" + emailaddress)
        await fillInputField(this.page, this.emailaddress, emailaddress)
        await clickElement(this.page, this.nextbutton)

    }

    //  vmadmintest@ghx.com
    //  CeS#quXE6U*rath!NL+L

}






