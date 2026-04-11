import type { Page } from 'playwright';
import { clickElement, fillInputField, isVisible } from '../../framework/common-actions';
 
export class SSOHomePage {
    readonly page: Page;
    readonly vendormateCredentialing_link;
    readonly username_sel;
    readonly logout_btn;
   
 
    constructor(page: Page) {
        this.page = page;
        this.vendormateCredentialing_link = "//span[contains(text(),'Vendormate Credentialing')]";
        this.username_sel = "//span[@data-toggle='dropdown']/mat-icon";
        this.logout_btn = "//a[text()='Logout']";
    }
 
    async clickVMLink() {
        await clickElement(this.page, this.vendormateCredentialing_link);
        await this.page.waitForLoadState('load');
    }

    async clickLogoutButton() {
        await clickElement(this.page, this.username_sel);
        await clickElement(this.page, this.logout_btn);    
    }

    
    
 


    
   
 
 
}