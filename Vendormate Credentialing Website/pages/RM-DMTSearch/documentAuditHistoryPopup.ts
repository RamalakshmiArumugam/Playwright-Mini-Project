import { Page } from '@playwright/test'
import { getTextContent, isVisible } from '../../framework/common-actions'
import logger from '../../Logger/logger'

export class DocumentAuditHistoryPopup {
    readonly page
    readonly document_audit_history_title
    readonly UserID_email_verify
    readonly pagination
    readonly recordsperpage
    readonly defaultrecordsperpage
    readonly document_audit_history_gridtitle

    constructor(page: Page) {
        this.page = page
        this.document_audit_history_title = `//*//div[@role="dialog"][2]//h4`
        this.document_audit_history_gridtitle = `//vision-data-table[@id="viewAuditTrial"]//table//thead`
        this.UserID_email_verify = `//*//table//tbody//tr[2]//td[3]//div//a`
        this.pagination = `//div[@class="dataTables_paginate paging_bs_normal"]//div[1]`
        this.recordsperpage = `//div[@class="btn-group pull-right"]`
        this.defaultrecordsperpage = `//div[@class="btn-group pull-right"]//button[@class="btn btn-default active"]`
    }
    async isVisibleDocumentAuditHistoryTitle() {
        logger.info(`Validating "Document Audit History" title is visible in the "Document Audir History" popup`)
        await isVisible(this.page, this.document_audit_history_title)
    }
  async isVisibleGridTitle(expectedTitle:string): Promise<void> {

             const actualtitle = await getTextContent(this.page, this.document_audit_history_gridtitle)
        logger.info(`Verify "Document Audit History" Grid title is : "Expected grid title :" + ${expectedTitle}, "Actual grid title:" + ${actualtitle}`)
        if (actualtitle !== expectedTitle) {
            logger.error(`Verify "Document Audit History" Grid title is: ${expectedTitle} , but found: ${actualtitle}`)
        }
    }
    
    async isVisibleRepEmailInUserIDColumn(expectedEmailID: string): Promise<void> {
        const actualEmailID = await getTextContent(this.page, this.UserID_email_verify)
        logger.info(`Verify User ID value is : "Expected emailID:" + ${expectedEmailID}, "Actual emailID:" + ${actualEmailID}`)
        if (actualEmailID !== expectedEmailID) {
            logger.error(`Expected Rep Email: ${expectedEmailID} , but found: ${actualEmailID}`)
        }
    }
    async isVisiblePagination() {
        logger.info(`Validating Pagination is visbile in the "Document Audit History Popup"`)
        await isVisible(this.page, this.pagination)
    }
    async validatePagination() {
        const pagination = await getTextContent(this.page, this.pagination)
        logger.info(`Verify Pagination displaying in the "Document Audit History Popup: "` + pagination)
    }
    async isVisibleRecordsPerPageSection() {
        const records = await getTextContent(this.page, this.recordsperpage)
        logger.info(`Validating "Records per page" section is visible in the "Document Audit History" popup: + "${records}"`)
        await isVisible(this.page, this.recordsperpage)
    }

}