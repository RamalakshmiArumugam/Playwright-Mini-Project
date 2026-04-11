import { Page } from 'playwright';
import { clickElement, fillInputField, getTextContent, isVisible, isVisibleBoolean } from '../../framework/common-actions';
 
export class SearchAllEntititesPage {
    readonly page: Page;
 
    // Locators
    readonly textlimit_lbl = "//b[contains(.,'Showing the first')]";
    
 
    constructor(page: Page) {
        this.page = page;
    }   
 
    async verifytextlimitMessage(): Promise<void> {
        await isVisible(this.page, this.textlimit_lbl);
    }
 
    
}