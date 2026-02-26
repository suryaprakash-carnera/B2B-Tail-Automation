// @ts-check
import { test, expect } from '@playwright/test';
import { loginpage } from './page/loginpage';

let loginpage1; 


//Test case for sign-in with valid user
//test('Login B2B', async ({ page }) => {
//await page.goto('https://app-dev.b2btail.com/login'); // visit b2b login page
//await page.fill('input[type="email"]', 'suryaprakash+1@getcarnera.com');// fill email field 
  //await page.fill('input[type="password"]', 'Admin@123'); // fill password field 
// await page.click('button[type="submit"]'); // click login button 

//});

test.beforeEach(async ({ page }) => {
  loginpage1 = new loginpage(page);
 await loginpage1.page.goto(process.env.BASE_URL); // navigate to login page before each test
});


// Test case for sign-in with valid user
test('Login B2b with valid credentials', async ({ page }) => {
   // const loginpage1 = new loginpage(page); // create an instance of loginpage class and pass page object
//await loginpage1.b2bloginpage(); // navigate to login page
await loginpage1.login('suryaprakash+1@getcarnera.com', 'Admin@123');
await expect(page).toHaveURL('https://app-dev.b2btail.com/business-info'); // verify user is navigated to dashboard page after login
} );

// Test case for sign-in with INvalid user
/* test('Login B2b with invalid credentials', async ({ page }) => {
//await loginpage1.b2bloginpage(); // navigate to login page
await loginpage1.login('suryaprakash+2@getcarnera.com', 'Admin@123');
await expect(page.locator('.text-destructive')).toHaveText('Invalid email or password');
} ); */