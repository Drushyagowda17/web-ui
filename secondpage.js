
const { test, expect } = require('@playwright/test');

test('Student Registration Form Automation', async ({ page }) => {

    await page.goto('https://demoqa.com/automation-practice-form');
    console.log('Registration Form opened.');

    await page.locator('#firstName').fill('abc');
    console.log('First Name entered.');

    await page.locator('#lastName').fill('aaa');
    console.log('Last Name entered.');

    await page.locator('#userEmail').fill('abc@gmail.com');
    console.log('Email entered.');

    await page.locator('label[for="gender-radio-2"]').click();
    console.log('Gender selected.');

    await page.locator('#userNumber').fill('9999999999');
    console.log('Mobile Number entered.');

    await page.locator('#dateOfBirthInput').fill('15 Dec 2026');
    console.log('Date of Birth entered.');

    await page.locator('#subjectsInput').fill('English');
    await page.locator('#subjectsInput').press('Enter');
    console.log('Subject selected.');

    await page.locator('label[for="hobbies-checkbox-1"]').click();
    await page.locator('label[for="hobbies-checkbox-2"]').click();
    await page.locator('label[for="hobbies-checkbox-3"]').click();
    console.log('Hobbies selected.');

    await page.locator('#currentAddress').fill('Mangalore, Karnataka');
    console.log('Current Address entered.');

    await page.locator('#state').click();
    await page.getByText('NCR', { exact: true }).click();
    console.log('State selected.');

    await page.locator('#city').click();
    await page.getByText('Banglore', { exact: true }).click();
    console.log('City selected.');

    await page.locator('#submit').click();
    console.log('Submit button clicked.');

    await expect(page.locator('.modal-title')).toHaveText('Thanks for submitting the form');
    console.log('Success Message verified.');

    console.log('Student Registration Form Automation Completed Successfully!');

});
