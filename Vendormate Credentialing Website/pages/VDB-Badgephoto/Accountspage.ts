 import type {Page} from 'playwright'
 import {clickElement, fillInputField} from  '../../framework/common-actions'


export class AccountsPage // Loginpage is class name
{
    readonly page: Page
    readonly Accounts_menu
    

constructor(page: Page)
{
    this.page = page
     this.Accounts_menu = '//span[text()="Accounts"]'
}
async  View_AccountsPage()
    {
        await clickElement(this.page, this.Accounts_menu)
        
        
          
    } 
}