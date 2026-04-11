import type { Page } from 'playwright'
import { clickElement, fillInputField, isVisible } from '../../framework/common-actions'
import logger from '../../Logger/logger'
export class OktaLoginPage {
    readonly page: Page
    readonly username
    readonly password
    readonly SignIn
    readonly vendormate_cred_link

    constructor(page: Page) {
        this.page = page
        this.username = '#okta-signin-username'
        this.password = '#okta-signin-password'
        this.SignIn = '#okta-signin-submit'
        this.vendormate_cred_link = '//div[@class="dashboard-container"]//div[8]//mat-card-content[2]'

    }
    
    async loginAsValidUserInOktaPage(username: string, password: string) {
        logger.info("Login using valid credentials in the Okta Login page " + username,  password)
        await fillInputField(this.page, this.username, username)
        await fillInputField(this.page, this.password, password)
        await clickElement(this.page, this.SignIn)
        await this.page.waitForLoadState('load')

    }
    async isVisibleVCLink() {
        logger.info(`"vendormate credentialing" link is displaying in the Dashboard page`)
        await isVisible(this.page, this.vendormate_cred_link)
    }
    async clickVCLink() {
        logger.info(`click "Vendormate credentialing link`)
        await clickElement(this.page, this.vendormate_cred_link)
        await this.page.waitForLoadState('load')
    }
        


}


//  vmadmintest@ghx.com
//  CeS#quXE6U*rath!NL+L






