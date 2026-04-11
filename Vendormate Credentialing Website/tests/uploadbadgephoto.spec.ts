import { test, expect } from '@playwright/test';

import { SSOLoginPage } from '../pages/sso/ssologinpage';
import { SysMessagePage } from '../pages/sso/sysmessage-page';
import { repuser } from './testdatavendor';
import { BuyoutPage } from '../pages/sso/buyout-page';
import { VendorHomePage } from '../pages/vendor/vendor-home-page';
import { VendorMyProfilePage } from '../pages/vendor/vendor-myprofile-page';
import { VendorBadgePhotoPage } from '../pages/vendor/vendor-badgephoto-page';

test('User can login', async ({ page }) => {
    const ssoPage = new SSOLoginPage(page);    
    await ssoPage.invokeLoginURL(repuser.vendorurl);
    
    
    await ssoPage.login(repuser.email, repuser.password);

    await ssoPage.isuserIsLoggedIn();

    const sysMessagePage = new SysMessagePage(page);

    await sysMessagePage.clickContinueButton();


    const buyoutPage = new BuyoutPage(page);
    await buyoutPage.clickContinueWithGoldButton();

    const vendorhome = new VendorHomePage(page);
    await vendorhome.clickUserProfileIcon();
    await vendorhome.clickProfileLink();


    const myProfilePage = new VendorMyProfilePage(page);
    await myProfilePage.clickBadgePhotoButton();

    const myProfileBadgePhoto = new VendorBadgePhotoPage(page);
    await myProfileBadgePhoto.clickBadgePhotoEditButton();
    await myProfileBadgePhoto.clickBadgePhotoChooseFileButton();
    await myProfileBadgePhoto.isBadgePhotoSaveButtonVisible();
    await myProfileBadgePhoto.uploadFile();
    await myProfileBadgePhoto.clickBadgePhotoSaveButton();
    await myProfileBadgePhoto.isEditButtonEnabled();

    await vendorhome.clickUserProfileIcon();
    await vendorhome.clickLogoutLink();


    



    await page.waitForTimeout(10000); // Wait for 10 seconds to observe the result


   

});