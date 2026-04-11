import { test, expect } from '@playwright/test'
import { RMLoginPage } from '../pages/RM-DMTSearch/rm-loginpage'
import { OktaLoginPage } from '../pages/RM-DMTSearch/okta-loginpage'
import { DMTSearchPage } from '../pages/RM-DMTSearch/dmtsearchpage'
import { DMTVerificationPopup } from '../pages/RM-DMTSearch/dmtverificationpage'
import { DocumentAuditHistoryPopup } from '../pages/RM-DMTSearch/documentAuditHistoryPopup'
import { VAT_Testdata } from "../testdata_stgProd.json"

test("Validating DMTSearch- View Audit Trail Functionality", async ({ page }) => {
    const baseurl = process.env.BASE_URL as string
    const emailaddress = process.env.EMAIL_ADDRESS as string
    const password = process.env.PASSWORD as string
    for (const data of VAT_Testdata) {
        let documentaudithistory = new DocumentAuditHistoryPopup(page)
        let dmtsearchpage = new DMTSearchPage(page)
        await test.step("Login as RM", async () => {
            const rmlogin = new RMLoginPage(page)
            await rmlogin.LaunchURL(baseurl)
            await rmlogin.enterEmailAddress(emailaddress)
            const oktalogin1 = new OktaLoginPage(page)
            await oktalogin1.loginAsValidUserInOktaPage(emailaddress, password)
            // await expect(page).toHaveURL("https://login-stg.awsdsi.ghx.com/portal/#/dashboard")
            await oktalogin1.isVisibleVCLink()
            await oktalogin1.clickVCLink()
            // await expect(page).toHaveURL("https://cpm-stg.awsdsi.ghx.com/cpm/#/searchEntity")

        })

        await test.step("Navigate to DMT Search", async () => {
            const dmtsearchpage = new DMTSearchPage(page)
            await dmtsearchpage.clickCrmSupportMenu()
            await dmtsearchpage.isVisibleDMTSubmenu("Document Management Tool")
            await dmtsearchpage.hoverDMTSubmenu()
            await dmtsearchpage.clickDMTSearchSubmenu()

        })


        await test.step("Click Specific document of the Rep by entering the rep Email in filter", async () => {

            await dmtsearchpage.isVisibleFilterPageTitle("Top Level Filter")
            await dmtsearchpage.clickVerificationStatusDropdown()
            await dmtsearchpage.selectVerificationStatus(data.VerificationStatusDropdownField)
            await dmtsearchpage.fillDocumentName(data.documentName)
            await dmtsearchpage.fillRepName(data.Rep_Emailaddress)
            await dmtsearchpage.clickSearchButton()
            await dmtsearchpage.clickDocumentNameInSearchResultPage()

        })

        await test.step(`Click "View Audit Trail" button in DMT Verification Popup`, async () => {
            const dmtverificationpopup = new DMTVerificationPopup(page)
            await dmtverificationpopup.isVisibleDMTVerificationTitle()
            await dmtverificationpopup.isVisibleViewAuditTrailLink()
            await dmtverificationpopup.clickViewAuditTrailLink()

        })
        await test.step(`Verify grid title in the "DocumentAuditHistory" popup`, async () => {
            await documentaudithistory.isVisibleGridTitle(data.Grid_Title)
        })
        await test.step("Verify the User ID value in Document Audit History popup", async () => {
            await documentaudithistory.isVisibleDocumentAuditHistoryTitle()
            await documentaudithistory.isVisibleRepEmailInUserIDColumn(data.Rep_Emailaddress)
        })
        await test.step("Verify Pagination in the Popup", async () => {
            await documentaudithistory.isVisiblePagination()
            await documentaudithistory.validatePagination()
        })
        await test.step("Verify Number of Records buttons in the Popup", async () => {
            await documentaudithistory.isVisibleRecordsPerPageSection()
        })

    }

})
