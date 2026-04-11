import { test, expect } from '@playwright/test'
import { Profilepage } from '../pages/VDB/profilepage'
import { Homepage } from '../pages/VDB/Homepage'
import { AccountsPage } from '../pages/VDB/Accountspage'

test.use({ storageState: './auth.json' })
test.describe('GHX Vendor dashboard', () => {
    

    test('Verify Account Search in Home page ', async ({ page }) => {

         await page.goto('https://dashboard-stg.awsdsi.ghx.com/vdb/#/home')       
        const homepage1 = new Homepage(page)
        await expect(page).toHaveURL("https://dashboard-stg.awsdsi.ghx.com/vdb/#/home")
        await homepage1.VerifyAccountSearch()

    }
    )
    test('Verify Profile page', async ({ page }) => {
        await page.goto('https://dashboard-stg.awsdsi.ghx.com/vdb/#/home');
        const profilepage1 = new Profilepage(page)
        await profilepage1.clickProfileMenu()
        await expect(page).toHaveURL("https://dashboard-stg.awsdsi.ghx.com/vdb/#/my-profile")

    })

    test('Verify Accounts page', async ({ page }) => {
        await page.goto('https://dashboard-stg.awsdsi.ghx.com/vdb/#home');
        const accounts = new AccountsPage(page)
        await accounts.View_AccountsPage()
        await expect(page).toHaveURL("https://dashboard-stg.awsdsi.ghx.com/vdb/#/account-list?tab=registeredAccounts")
    })
    test.afterAll(async ({ browser }) => {
        await browser.close()
    });
})