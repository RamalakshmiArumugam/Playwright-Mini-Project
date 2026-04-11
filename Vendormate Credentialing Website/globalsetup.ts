// import { expect, chromium } from '@playwright/test'
// import { Loginpage } from './pages/VDB/vdbLogin'
//  async function globalsetup() {
//      const browser = await chromium.launch()
//      const context = await browser.newContext()
//      const page = await context.newPage()

//      // Load env variables

//      const url = process.env.BASE_URL
//      const emailaddress = process.env.EMAIL_ADDRESS
//      const password = process.env.PASSWORD

//      const login_page = new Loginpage(page)//object creation

//      await login_page.loginToApplication(url) //method calling
//      console.log(url)
//      console.log(emailaddress)
//      console.log(password)
//      await login_page.validuserlogin(emailaddress, password)
//      await expect(page).toHaveURL("https://login-stg.awsdsi.ghx.com/portal/#/dashboard")
//      await login_page.ClickVendormateCredentialLink()
//      await expect(page).toHaveURL("https://dashboard-stg.awsdsi.ghx.com/vdb/#/home")
//      await context.storageState({ path: "auth.json" })

// }
// export default globalsetup;
