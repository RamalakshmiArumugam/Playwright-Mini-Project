import { devices,defineConfig } from '@playwright/test';
// import dotenv from 'dotenv'
// import path from 'path'
 
// dotenv.config({ path: `./env-files/.env.${process.env.ENV || 'stage'}`})
 


export default defineConfig({

  // globalSetup: './globalsetup.ts',
  globalTimeout: 600 * 1000,  
 // Entire test run

  // Timeout for each test and default is 30s
  timeout: 600 * 1000, 

  expect: {
    timeout: 50000, // 5 seconds  // Each expect() call and default is 5s
  },
  //retries: 2, // Number of retries for failed tests

  // Directory containing test files
  testDir: 'tests',
  fullyParallel:false,
  workers:process.env.CI ? 1: undefined,
  
  reporter: 'html',

  use: {
    // Browser options
    headless: false,
    launchOptions:{
      slowMo: 1200
    }, 
    
     // Context options
    viewport: { width: 1280, height: 720 },

    // Artifacts
    screenshot: 'only-on-failure',

    trace: 'on',
    video: 'on-first-retry',
    
  },

  projects: [
    {
      
       name: 'Chromium',
       use: {...devices['Chrome'] },
     },
      // name: 'Mobile Safari',
      // use: { 
      //   ...devices['iPhone 13']
      //  },
      
    
    // {
    //   name: 'Firefox',
    //   use: { browserName: 'firefox' },
    // },
    // {
    //   name: 'WebKit',
    //   use: { browserName: 'webkit' },
    // },
  ],
});