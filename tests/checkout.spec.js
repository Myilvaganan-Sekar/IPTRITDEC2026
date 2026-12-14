	import{test,expect} from '@playwright/test';
	
	test('Checkbox handling', async({page}) =>{
	await page.goto('https://the-internet.herokuapp.com/checkboxes');
	
	await page.locator('input[type="checkbox"]').nth(0).setChecked(true);
	
	const checkboxTwo = await page.locator('input[type="checkbox"]').nth(1);
	console.log('Ensure checkbox is selected',await checkboxTwo.isChecked()); //true

    await expect(checkboxTwo).toBeChecked();
	
	await checkboxTwo.setChecked(false);
	console.log('Ensure checkbox is DeSelected',await checkboxTwo.isChecked());//false
	
    await expect(checkboxTwo).not.toBeChecked();    
	await page.waitForTimeout(3000);
	console.log('Checkbox handling test completed successfully');
	});