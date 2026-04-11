import{Page} from '@playwright/test'
import { clickElement,fillInputField, isVisible } from '../../framework/common-actions'

export class Homepage
{
readonly page: Page
readonly EnterHealthSystem
// readonly AccountSearch_text
readonly search_button


constructor(page: Page)
{
    this.page= page
    this.EnterHealthSystem =  "//input[@formcontrolname='healthSystem']"
    // this.AccountSearch_text = '//h4[.//b[text()="ACCOUNT SEARCH"]]'
this.search_button= "//button[span[contains(text(),'Search')]]";

}
async VerifyAccountSearch()
{
    // await isVisible(this.page,this.AccountSearch_text)
    await fillInputField(this.page, this.EnterHealthSystem,"Memorial Health")
    await clickElement(this.page,this.search_button)
}
}