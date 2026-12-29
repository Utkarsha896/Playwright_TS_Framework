
import{test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { ENV } from '../config/env';

test('Tcid_002 verify add product to cart functionality', async({page}) =>{
    //
    const loginpage = new LoginPage(page);
    const inventorypage = new InventoryPage(page);

 // login to the page

 await loginpage.navigate();
await loginpage.login(ENV.username, ENV.password);


// verify product page
await inventorypage.verifyProductPage();

//count  products
const productCount = await inventorypage.getProductCount();
console.log('Total products:',productCount);
expect(productCount).toBe(6);

//Add product to cart 

await inventorypage.addProductToCart('Sauce Labs Backpack');

await inventorypage.goToCart();

await expect(page.locator('.inventory_item_name')).
toHaveText('Sauce Labs Backpack');

});