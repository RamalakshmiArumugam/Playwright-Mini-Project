import type { Page } from 'playwright'
import { clickElement, fillInputField, getTextContent, isEnabled, isVisible } from '../../framework/common-actions'
import logger from '../../Logger/logger'

export class Profilepage // Loginpage is class name
{
    readonly page: Page
    readonly user_icon
    readonly profilepage
    readonly verifyFirstHeader
    readonly verify_badegphoto_title
    readonly Edit_badgephoto_button
    readonly choosefile_badgephoto_button
    readonly save_badgephoto_button
    readonly fileinput_badgephoto
    readonly delete_badgephoto_button
    readonly confirm_delete_button
    readonly confirm_popup_title
    readonly delete_button_disable
    readonly logout
    constructor(page: Page) {
        this.page = page
        this.user_icon = "//span[@data-toggle='dropdown']/mat-icon";
        this.profilepage = '#my-profile-header'
        this.verifyFirstHeader = `//*[@id="mat-expansion-panel-header-0"]/span[1]/mat-panel-title`
        //Badgephoto section elements
        this.verify_badegphoto_title = `//*//mat-expansion-panel[5]/mat-expansion-panel-header`
        this.Edit_badgephoto_button = "#badge-photo-edit-btn"
        this.choosefile_badgephoto_button = "#badge-photo-choose-btn"
        this.save_badgephoto_button = '#badge-photo-save-btn'
        this.fileinput_badgephoto = `//input[@type="file"]`
        this.delete_badgephoto_button = '#badge-photo-delete-btn'
        this.confirm_delete_button = `//div[@class='modal-footer ng-star-inserted']//button[2]//span[@class='mat-button-wrapper']`
        this.confirm_popup_title = `//*[@id="mat-dialog-0"]//button[contains(@class, 'mat-button')][2]`
        this.delete_button_disable = `//button[@id='badge-photo-delete-btn']`
        this.logout = "//a[text()='Logout']"

    }
    async gotoProfileMenu() {
        logger.info('Navigating to Profile page');
        await clickElement(this.page, this.user_icon)
        await clickElement(this.page, this.profilepage)
    }
    async isVisibleFirstHeaderTitle(expectedHeader: string): Promise<void> {
        logger.info(`Validating first header on profile page: Expected Header is "${expectedHeader}"`);
        const actualHeader = (await getTextContent(this.page, this.verifyFirstHeader)).trim();
        if (actualHeader !== expectedHeader) {
            logger.error(`Validating first header on profile page : Expected header is : ${expectedHeader}, but found: ${actualHeader}`)
        }
    }
    async isVisibleBadgePhotoTitle(expectedHeader: string): Promise<void> {
        const actualHeader = (await getTextContent(this.page, this.verify_badegphoto_title)).trim();

        logger.info(`Validating Badge Photo section header: Expected Header is "${expectedHeader}"  Actual: "${actualHeader}"`);

        if (actualHeader !== expectedHeader) {
            logger.error(`Validating Badge Photo section header: Expected header is : ${expectedHeader}, but found: ${actualHeader}`);
        }
    }
    async clickBadgephotoSection() {
        logger.info(`Clicking on "Badge Photo" section on profile page`)
        await clickElement(this.page, this.verify_badegphoto_title)
    }
    async clickEditButton() {
        logger.info(`Clicking on "Edit" button in the "Badge Photo" section`)

        await clickElement(this.page, this.Edit_badgephoto_button)
    }
    async isVisibleChooseFileButton() {
        logger.info(`Validating "Choose File" button is visible`)

        await isVisible(this.page, this.choosefile_badgephoto_button)

    }
    async clickChooseFileButton() {
        logger.info(`Clicking on "Choose File" button in the "Badge Photo" section`)

        await clickElement(this.page, this.choosefile_badgephoto_button)
        await this.page.waitForLoadState('domcontentloaded')
    }
    async uploadBadgePhoto(filepath: string) {
        logger.info(`Uploaded Badge Photo Successfully: "${filepath}"`)
        await this.page.setInputFiles(this.fileinput_badgephoto, filepath)
        await this.page.waitForLoadState('domcontentloaded')

    }
    async isEnableSavebutton() {
        logger.info(`Validating "Save" button is Enabled after file upload`)
        await isEnabled(this.page, this.save_badgephoto_button)

    }
    async clickSaveButton() {
        logger.info(`Clicking on "Save" button`)
        await clickElement(this.page, this.save_badgephoto_button)
        await this.page.waitForLoadState('load'); // Wait for network to be idle after clicking

    }

    async isEnableDeleteButton() {
        logger.info(`Validating "Delete" button is Enabled after file upload`)

        await isEnabled(this.page, this.delete_badgephoto_button)
    }


    async clickDeleteButton() {
        logger.info(`Clicking on "Delete" button`)

        await clickElement(this.page, this.delete_badgephoto_button)
    }


    async isVisibleDeleteTitleInConfirmPopup(expectedTitle: string): Promise<void> {
        const actualTitle = (await getTextContent(this.page, this.confirm_popup_title)).trim();

        logger.info(`Verifying delete confirm popup title: Expected Title: "${expectedTitle}", Actual Title: "${actualTitle}"`)

        if (actualTitle !== expectedTitle) {
            logger.error(`Expected Title: ${expectedTitle}, but found: ${actualTitle}`);
        }
    }
    async clickDeleteButtonInConfirmPopup() {
        logger.info(`Clicking on "Delete" button, Badge Photo Deleted successfully`)
        await clickElement(this.page, this.confirm_delete_button)
    }
    async deleteButtonIsDisable(): Promise<void> {
        logger.info(`Validating "Delete"button is Disabled after badge photo deleted`);
        await isVisible(this.page, this.delete_button_disable);

    }
    async applicationLogout() {
        logger.info("Application Logout Successfully")
        await clickElement(this.page, this.user_icon)
        await clickElement(this.page, this.logout)
    }
}