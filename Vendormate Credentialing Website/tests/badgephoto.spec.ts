import { test } from '@playwright/test'
import { Profilepage } from '../pages/VDB-Badgephoto/profilepage'
import { Loginpage } from '../pages/VDB-Badgephoto/loginpage'


test.describe('Upload and Delete Badge Photo in VDB', () => {
    let profilepage1: Profilepage
    test.beforeEach(async ({ page }) => {
        const login = new Loginpage(page)
        await test.step("Login into the Application", async () => {
            await login.launchURL("https://login-stg.awsdsi.ghx.com/login")
            await login.loginAsValidUser("arunraj.selvaraj+pcsupplierinitialnew14082563@happiestminds.com", "Testuser@18")
            await login.ClickVendormateCredentialLink()
        })
        profilepage1 = new Profilepage(page)
         await test.step("Navigate to Profile page", async () => {
            await profilepage1.gotoProfileMenu()
        })
    })
    test('upload badge photo', async ({ page }) => {
        await page.goto('https://dashboard-stg.awsdsi.ghx.com/vdb/#/my-profile');
        test.step("Verify the first header in profile page", async () => {
            await profilepage1.isVisibleFirstHeaderTitle(" Contact & Personal Information ")
        })
        await profilepage1.isVisibleBadgePhotoTitle("Badge Photo")
        await profilepage1.clickBadgephotoSection()
        await profilepage1.clickEditButton()
        await profilepage1.isVisibleChooseFileButton()
        await profilepage1.clickChooseFileButton()
        const filepath = "C:\\Users\\Ramalakshmi.a\\Downloads\\BadgePhoto.jpeg"
        await profilepage1.uploadBadgePhoto(filepath)
        await profilepage1.isEnableSavebutton()
        await profilepage1.clickSaveButton()
        await profilepage1.isEnableDeleteButton()
       


    })
    test('Delete Upload Badge Photo', async ({ page }) => {
        await page.goto('https://dashboard-stg.awsdsi.ghx.com/vdb/#my-profile');
        await profilepage1.clickBadgephotoSection()
        await profilepage1.clickEditButton()
        await profilepage1.clickDeleteButton()
        await profilepage1.isVisibleDeleteTitleInConfirmPopup('Delete')
        await profilepage1.clickDeleteButtonInConfirmPopup()
        await profilepage1.clickEditButton()
        await profilepage1.deleteButtonIsDisable()
        await profilepage1.applicationLogout()
    })
    //after all test, browser closed
    test.afterAll(async ({ browser }) => {
        await browser.close();
    });
});