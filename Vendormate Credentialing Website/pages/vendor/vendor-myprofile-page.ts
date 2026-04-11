import type { Page } from 'playwright';
import { clickElement, fillInputField, isVisible } from '../../framework/common-actions';

export class VendorMyProfilePage {
    readonly page: Page;
    readonly badgePhoto_btn;
      

    constructor(page: Page) {
        this.page = page;
        this.badgePhoto_btn ='//mat-panel-title[text()=" Badge Photo "]';
        
           
    }

    async clickBadgePhotoButton() {
        await clickElement(this.page, this.badgePhoto_btn);    
    }


    
}