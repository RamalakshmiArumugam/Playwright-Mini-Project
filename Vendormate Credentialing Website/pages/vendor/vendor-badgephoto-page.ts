import type { Page } from 'playwright';
import { clickElement, isVisible, isEnabled } from '../../framework/common-actions';

export class VendorBadgePhotoPage {
    readonly page: Page;
    readonly badgePhotoEdit_btn;
    readonly badgePhotoChooseFile_btn;
    readonly badgePhotoSave_btn;
    readonly badgePhotoChooseInput_btn;
      

    constructor(page: Page) {
        this.page = page;
        this.badgePhotoEdit_btn ='#badge-photo-edit-btn';
        this.badgePhotoChooseFile_btn = '#badge-photo-choose-btn';
        this.badgePhotoSave_btn = '#badge-photo-save-btn';
        this.badgePhotoChooseInput_btn = '//input[@type="file"]';
        
           
    }

    async isEditButtonEnabled(){
        await isVisible(this.page, this.badgePhotoEdit_btn);
    }

    async clickBadgePhotoEditButton() {
        await clickElement(this.page, this.badgePhotoEdit_btn);
    }

    async clickBadgePhotoChooseFileButton() {
        await clickElement(this.page, this.badgePhotoChooseFile_btn);
    }

    async isBadgePhotoSaveButtonVisible() {
        await isVisible(this.page, this.badgePhotoSave_btn);
    }

    async uploadFile() {
        const filePath = 'C:/Users/Thanush.kumar/Downloads/Upload Documents/badge1.jpg'; // Replace with the actual file path
        await this.page.setInputFiles(this.badgePhotoChooseInput_btn, filePath);
    }

    async clickBadgePhotoSaveButton() {
        await clickElement(this.page, this.badgePhotoSave_btn);
        await this.page.waitForLoadState('domcontentloaded');
    }


    
}