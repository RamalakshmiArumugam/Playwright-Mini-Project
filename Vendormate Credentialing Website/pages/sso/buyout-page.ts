import type { Page } from 'playwright';
import { clickElement } from '../../framework/common-actions';

export class BuyoutPage {
    readonly page: Page;
    readonly continueWithGoldButton;
    readonly confirmButton;
    

    constructor(page: Page) {
        this.page = page;
        this.continueWithGoldButton = "//button/span[contains(.,'Gold')]";      
        this.confirmButton = "//button/span[contains(.,'Confirm')]";
    }
    

    async clickContinueWithGoldButton() {
        await clickElement(this.page, this.continueWithGoldButton);
        await clickElement(this.page, this.confirmButton);
        await this.page.waitForLoadState('domcontentloaded');
    }

}


