import { test,expect } from '@playwright/test'
import { packageplanpage } from '../pages/VDB-Badgephoto/packageplanSample'
import { parse } from 'csv-parse/sync' // csv-parse/sync library to read and parse csv file
import fs from 'fs'
import path from 'path'
import {VDB_PackagePlan} from '../testdata_stgProd.json'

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
    for(const packagedata of VDB_PackagePlan){
    for (const data of results) {

        test(`Contine user with / without Gold Plan selection ${data.username}`, async ({ page }) => {
            const packageplan = new packageplanpage(page)
            await packageplan.launchURL("https://login-stg.awsdsi.ghx.com/login")
            await packageplan.loginAsValidUser(data.username, data.password)
            await packageplan.ClickVendormateCredentialLink()
            await packageplan.clickContinueButton()         
             const isPackageFlowDisplayed = await packageplan.handlePackagePlanFlow()
             if(isPackageFlowDisplayed == true)
             {
                            
            await packageplan.isVisiblePackageScreenTitle()
            await packageplan.isVisiblePlanTitleAsGold("Gold")
  await packageplan.isVisibleGoldPlanListViewContent("Hours")             
            await packageplan.isVisibleContinueGoldButton()
            await packageplan.clickConfirmButton()
             }
            await packageplan.clickUserIcon();
            await packageplan.clickLogout();

        })
    }

    }

})