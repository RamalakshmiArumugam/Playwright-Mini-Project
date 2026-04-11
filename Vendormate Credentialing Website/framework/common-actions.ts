import type { Page } from 'playwright';
import { ExplainVerbosity, MongoClient } from 'mongodb';

import { expect } from 'playwright/test';

export async function isVisible(page: Page, locator: string): Promise<boolean> {
    await page.waitForSelector(locator)
    return await page.isVisible(locator);
}

export async function isVisibleBoolean(page: Page, locator: string): Promise<boolean> {
    try {
        await page.waitForSelector(locator, { timeout: 2000 }); // Adjust timeout as needed
        return await page.isVisible(locator);
    } catch (error) {
        return false; // Return false if the element is not found
    }
}

// Click on an element
export async function clickElement(page: Page, locator: string): Promise<void> {
    await page.waitForSelector(locator);
    await page.click(locator);
   // await page.waitForLoadState('load'); // Wait for network to be idle after clicking
}

// Fill input field
export async function fillInputField(page: Page, locator: string, value: string): Promise<void> { 
    await page.waitForSelector(locator)
    await page.fill(locator,value)
}

// Select a dropdown option by value
export async function selectDropdownByValue(page: Page, locator: string, value: string): Promise<void> {
    await page.waitForSelector(locator);
    await page.selectOption(locator, { value });
}

 
// Get text content of an element
export async function getTextContent(page: Page, locator: string): Promise<string> {
    await page.waitForSelector(locator);
    return await page.textContent(locator) || '';
}

// Check if an element is enabled
export async function isEnabled(page: Page, locator: string): Promise<boolean> {
    await page.waitForSelector(locator);
    return await page.isEnabled(locator);
}

// Wait for navigation
export async function waitForNavigation(page: Page): Promise<void> {
    await page.waitForNavigation();
}

// Take a screenshot
export async function takeScreenshot(page: Page, path: string): Promise<void> {
    await page.screenshot({ path });
}

// method to press a key on the keyboard
export async function pressKey(page: Page, key: string): Promise<void> {
    await page.keyboard.press(key);
    await page.waitForLoadState('load'); // Wait for network to be idle after pressing the key
}

//method to upload a file
export async function uploadFile(page: Page, locator: string, filePath: string): Promise<void> {
    page.locator(locator).setInputFiles(filePath);
}

// method to scroll to an element
// export async function scrollToElement(page: Page, locator: string): Promise<void> {
//     await page.waitForSelector(locator);
//     const element = await page.$(locator);
//     if (element) {
//         await element.scrollIntoViewIfNeeded();
//     } else {
//         console.error(`Element not found: ${locator}`);
//     }
// }


export async function scrollToElement(page: Page, locator: string): Promise<void> {
    try {
        // Wait for the element to be attached to the DOM
        await page.waitForSelector(locator, { state: 'attached' });

        // Scroll to the element
        const element = await page.locator(locator);
        await element.scrollIntoViewIfNeeded();
    } catch (error) {
        console.error(`Error scrolling to element: ${locator}`, error);
        throw new Error(`Failed to scroll to element: ${locator}`);
    }
}


// /**
//  * Executes a query on a MongoDB collection and returns the result as a string.
//  * @param mongoClient - The MongoDB client connection.
//  * @param query - The query string in JSON format.
//  * @param collectionName - The name of the collection to query.
//  * @returns The query result as a string.
//  */
// export async function executeMongoQuery(
//     mongoClient: MongoClient,
//     query: string,
//     collectionName: string
// ): Promise<string> {
//     try {
//         const db = mongoClient.db(); // Use the default database
//         const collection = db.collection(collectionName);

//         // Parse the query string into a JSON object
//         const parsedQuery = JSON.parse(query);

//         // Execute the query and fetch the results
//         const results = await collection.find(parsedQuery).toArray();

//         // Convert the results to a string and return
//         return JSON.stringify(results, null, 2);
//     } catch (error) {
//         console.error('Error executing MongoDB query:', error);
//         throw new Error('Failed to execute MongoDB query');
//     }
// }

