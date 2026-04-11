import type { Page } from 'playwright';
import { clickElement, executeMongoQuery, fillInputField, isVisible, pressKey } from '../../framework/common-actions';
import { MongoClient } from 'mongodb';
import { MongoClientManager } from '../MongoClientManager';

export class SSOLoginPage {
    readonly page: Page;
    readonly usernameField;
    readonly passwordField;
    readonly loginButton;
    readonly nextButton;   
    readonly newSupplierLink;

    constructor(page: Page) {   
        this.page = page;
        this.usernameField ='#j_username';
        this.nextButton = '#login-next';
        this.passwordField = '#j_password';
        this.loginButton = '#login';
        this.newSupplierLink = "//a[text()='Vendormate new supplier registration']";    
         
    }

    async invokeLoginURL(url: string) {
        await this.page.goto(url);
        await this.page.waitForLoadState('load');
    }

    async login(email: string, password: string) {
        await fillInputField(this.page, this.usernameField, email);
        await clickElement(this.page, this.nextButton);
        await fillInputField(this.page, this.passwordField, password);
        await clickElement(this.page, this.loginButton);
        this.page.waitForLoadState('domcontentloaded');
    }

    async enterEmailInput(email : string) {
        await fillInputField(this.page, this.usernameField, email);
        await pressKey(this.page, 'Enter'); // Press Enter to submit the form
     }

     async clickNewRegistrationLink(){
        await clickElement(this.page, this.newSupplierLink);
     }

    // async getVendorInvitationURL(email: string) {
    // const url = 'mongodb://cpm:XJkfaB.Pd,4@@vm-stg-db-cm-config-server01.awsvmdsi.ghx.com:27017/cpm';
    // var query = `db.getCollection("user_verification_details").find({"userVO.email":"${email}"})`; // Replace with your database name
    // const collectionName = 'user_verification_details'; // Replace with your collection name

    //    const vendorInvitationURL = executeMongoQuery(
    //         url,   
    //         query,
    //         collectionName);
    //     console.log("Vendor Invitation URL : " + vendorInvitationURL);
    //     return vendorInvitationURL;
    // }



    async getVendorInvitationURL(email: string): Promise<string | null> {
        // MongoDB connection details
        const url = 'mongodb://cpm:XJkfaB.Pd%2C4%40@vm-stg-db-cm-config-server01.awsvmdsi.ghx.com:27017/cpm';
        const dbName = 'cpm'; // Replace with your database name
        const collectionName = 'user_verification_details'; // Replace with your collection name
    
        // Create a new MongoClient instance
        const mongoClient = new MongoClient(url);
    
        try {
            // Connect to MongoDB
            await mongoClient.connect();
            console.log('Connected to MongoDB successfully');
    
            // Access the database and collection
            const db = mongoClient.db(dbName);
            const collection = db.collection(collectionName);
    
            // Query the collection for the vendor invitation URL
            const query = { "userVO.email": email }; // JSON query
            const document = await collection.findOne(query);
    
            if (document && document.verificationLinkUrl) {
                console.log("Vendor Invitation URL: " + document.verificationLinkUrl);
                return document.verificationLinkUrl;
            } else {
                console.log("No Vendor Invitation URL found for email: " + email);
                return null;
            }
        } catch (error) {
            console.error("Error fetching Vendor Invitation URL:", error);
            return null;
        } finally {
            // Close the MongoDB connection
            await mongoClient.close();
            console.log('MongoDB connection closed');
        }
    }


}