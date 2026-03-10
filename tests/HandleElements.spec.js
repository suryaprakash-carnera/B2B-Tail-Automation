// @ts-check
import { test, expect } from '@playwright/test';

test('Click on the link', async ({ page }) => {
  await page.goto('https://artoftesting.com/samplesiteforselenium');

  await page.locator('text=This is a link').click();

  await page.waitForTimeout(5000);

  await page.close();
});

test('TextBoxInput', async ({page}) => {

await page.goto('https://artoftesting.com/samplesiteforselenium');

await page.locator('input[id=fname]').fill('learn playwright');

await page.waitForTimeout(5000);

await page.close();
});

test('SubmitButton',  async ({page}) => {

  await page.goto('https://artoftesting.com/samplesiteforselenium');

  await page.locator('button[type=button]').click();

  await page.waitForTimeout(5000);

  await page.close();

});

test('alertbox with dbl click and ok', async ({page}) => {

  await page.goto('https://artoftesting.com/samplesiteforselenium');

  await page.locator('button[id=idOfButton]').dblclick();

  await page.waitForTimeout(5000);  

  await page.locator('button[id=idOfButton]').waitFor({ state: 'visible' });

});

test('Radio button', async ({page}) =>{

  await page.goto('https://artoftesting.com/samplesiteforselenium');

  await page.locator('input[id=male]').check();

  await page.waitForTimeout(5000);

  await page.locator('input[id=female]').check();

  await page.close();
});

test('Checkbox', async ({page}) =>{

  await page.goto('https://artoftesting.com/samplesiteforselenium');

  await page.locator('input[value=Automation]').check();

  await page.waitForTimeout(5000);

  await page.locator('input[value=Performance]').check();

  await page.close();
});

test('dropdown', async ({page}) =>{

  await page.goto('https://artoftesting.com/samplesiteforselenium');

  await page.selectOption('#testingDropdown', 'Automation');


  await page.waitForTimeout(5000);

  await page.close();
}); 

test('Generate alert box', async ({ page }) => {

  await page.goto('https://artoftesting.com/samplesiteforselenium');

  // Handle alert
  page.once('dialog', async dialog => {
    console.log(dialog.message());
    await dialog.accept();
  });

  // Click alert button
await page.locator('[onclick="generateAlertBox()"]').click();
});

test('Handle Confirm Box - OK', async ({ page }) => {

  await page.goto('https://artoftesting.com/samplesiteforselenium');

  page.once('dialog', async dialog => {
    console.log(dialog.message());
    await dialog.accept();   // Click OK
  });

  await page.locator('[onclick="generateConfirmBox()"]').click();

    await expect(page.locator('#demo')).toHaveText('You pressed OK!');


});

test('Handle Confirm Box - Cancel', async ({ page }) => {

  await page.goto('https://artoftesting.com/samplesiteforselenium');

  page.once('dialog', async dialog => {
    console.log(dialog.message());
    await dialog.dismiss();   // Click Cancel
  });

  await page.locator('[onclick="generateConfirmBox()"]').click();

    await expect(page.locator('#demo')).toHaveText('You pressed Cancel!');


});

test('Drag and Drop Example', async ({ page }) => {

  await page.goto('https://artoftesting.com/samplesiteforselenium');

  const source = page.locator('#myImage');
  const target = page.locator('#targetDiv');

  await source.dragTo(target);

});