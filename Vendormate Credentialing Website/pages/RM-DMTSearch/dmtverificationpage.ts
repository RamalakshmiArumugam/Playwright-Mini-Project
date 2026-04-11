import{Page} from '@playwright/test'
import { clickElement, isVisible } from '../../framework/common-actions'
export class DMTVerificationPopup
{
    readonly page
    readonly dmtverificationtitle
    readonly viewAuditTrail_link

    constructor(page:Page){
        
    this.page= page
    this.dmtverificationtitle=  `//h4[@class="modal-title"]`
    this.viewAuditTrail_link= `//div[@class="form-group"]//a[4]`

    }
    async isVisibleDMTVerificationTitle()
    {
        await isVisible(this.page,this.dmtverificationtitle)
    }
    async isVisibleViewAuditTrailLink()
    {
        await isVisible(this.page,this.viewAuditTrail_link)
    }
    async clickViewAuditTrailLink()
    {
        await clickElement(this.page,this.viewAuditTrail_link)
    }
    }