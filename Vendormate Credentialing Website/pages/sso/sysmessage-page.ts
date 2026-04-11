import type { Page } from 'playwright';
import { clickElement } from '../../framework/common-actions';

export class SysMessagePage {
    readonly page: Page;
    readonly continueButton;
    

    constructor(page: Page) {
        this.page = page;
        this.continueButton = "//span[text()=' Continue ']";      
    }    

    async clickContinueButton() {
        clickElement(this.page, this.continueButton);
    }

   

    




}

function expect(page: any) {
    throw new Error('Function not implemented.');
}
