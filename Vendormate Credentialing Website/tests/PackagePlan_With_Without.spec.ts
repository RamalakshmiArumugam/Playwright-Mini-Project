import { test } from '@playwright/test'
import { Loginpage } from '../pages/VDB-Badgephoto/loginpage'
import { parse } from 'csv-parse/sync' // csv-parse/sync library to read and parse csv file
import fs from 'fs'
import path from 'path' 

type UserRecord = {
    username: string
    password: string
}
const filepath = path.join(__dirname, '../tests/testdata.csv') // read file path
const filecontent = fs.readFileSync(filepath, 'utf-8') // read file content
const results = parse(filecontent,
    {
        columns: true, // Treat the first row as column headers

        skip_empty_lines: true
    }) as UserRecord[]

test.describe(`login using 2 credentials parallell`, () => {
 
    for (const data of results) {

        test(`Contine user with / without Gold Plan selection ${data.username}`, async ({ page }) => {
            const login = new Loginpage(page)
            await login.launchURL("https://login-stg.awsdsi.ghx.com/login")
            await login.loginAsValidUser(data.username, data.password)
            await login.ClickVendormateCredentialLink()
            await login.clickContinueButton()
            await login.handlePackagePlanFlow()
            await login.clickUserIcon();
            await login.clickLogout();

        })
    }

   

})