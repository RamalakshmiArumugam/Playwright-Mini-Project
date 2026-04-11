import type { Page } from 'playwright';
import { clickElement, fillInputField, isVisible } from '../../framework/common-actions';
import { time } from 'console';
import { TIMEOUT } from 'dns';
 
export class OktaLoginPage {
    readonly page: Page;
    readonly usernameField;
    readonly passwordField;
    readonly signInButton;
   
 
    constructor(page: Page) {
        this.page = page;
        this.usernameField ='#okta-signin-username ';
        this.passwordField = '#okta-signin-password';
        this.signInButton = '#okta-signin-submit';
         
         
    }
 
    async invokeLoginURL(url: string) {
        await this.page.goto(url);
        await this.page.waitForLoadState('domcontentloaded');
    }
 
    async login(email: string, password: string) {
        await fillInputField(this.page, this.usernameField, email)
        await fillInputField(this.page, this.passwordField, password);
        await clickElement(this.page, this.signInButton);
        this.page.waitForLoadState('domcontentloaded');
    }
 
 
}