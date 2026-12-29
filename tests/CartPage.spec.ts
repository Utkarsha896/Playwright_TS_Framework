import{test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/cartPage';   
import { ENV } from '../config/env';

test('Tcid_001 Verify added product is displayed in cart' , async ({page})=>{

//login
const loginPage = new LoginPage(page);
const inventorypage = new InventoryPage(page);
const cartpage = new CartPage(page);

await loginPage.navigate();
await loginPage.login(ENV.username,ENV.password);

// Add product to cart 

await inventorypage.addProductToCart('Sauce Labs Backpack');
await inventorypage.goToCart();

// verify  cart page
await  cartpage.verifycartPage();

//verifyproduct Name

const productNames = await cartpage.getAllProductName();
console.log(productNames);


});

test('Tcid_002 - Verify multiple products in cart',async({page})=>
{
    const loginpage = new LoginPage(page);
    const inventorypage = new InventoryPage(page);
    const cartpage = new CartPage(page);

    //login
    await loginpage.navigate();
    await loginpage .login(ENV.username, ENV.password);
//Navigate To cart
    await inventorypage.addProductToCart('Sauce Labs Bolt T-Shirt');
    await inventorypage.addProductToCart('Sauce Labs Onesie');
    await inventorypage.goToCart();

    //verify Products
    const productNames = await cartpage.getAllProductName();
    expect(productNames).toContain('Sauce Labs Bolt T-Shirt');
    expect(productNames).toContain('Sauce Labs Onesie');
    expect(productNames).toHaveLength(2);

});

test('Tcid_003 - verify product price',async({page}) =>{
    const loginpage = new LoginPage(page);
    const inventorypage = new InventoryPage(page);
    const cartpage = new CartPage(page);

    //login 
    await loginpage.navigate();
    await loginpage.login(ENV.username,ENV.password);

    //Add product to cart
    await inventorypage.addProductToCart('Sauce Labs Backpack');

    //navigate to cart
     await inventorypage.goToCart();

     const productPrice = await cartpage.getProductPrice();
     console.log(productPrice);


});

test('Tcid_004 - Remove a specific product from the cart',async({page}) =>{
const loginpage = new LoginPage(page);
const inventorypage = new InventoryPage(page);
const cartpage = new CartPage(page);

//login
await loginpage.navigate();
await loginpage.login(ENV.username,ENV.password);

//add product to cart 
await inventorypage.addProductToCart('Sauce Labs Bike Light');
await inventorypage.goToCart();
 // get product count 
 const allcartcount = await cartpage.getcartProductCount();
 console.log("All Cart Count:" + allcartcount);
//remove product from cart
await cartpage.removeProduct('Sauce Labs Bike Light');
 
//verify backpack is removed
 const productNames = await cartpage.getAllProductName();
 expect(productNames).not.toContain('Sauce Labs Bike Light');
 const presentcartcount = await cartpage.getcartProductCount();
 console.log("All product count after removing the item:" + presentcartcount );

await page.waitForTimeout(10000);

 //comapre cart count 
expect(presentcartcount).toBe(allcartcount -1);

});

test('Tcid_005 - Verify Continue Shopping functionality',async({page})=>{
   const loginpage = new LoginPage(page);
   const inventorypage = new InventoryPage(page);
   const cartpage = new CartPage(page);

   await loginpage.navigate();
   await loginpage.login(ENV.username,ENV.password);

   // add product to the cart
   await inventorypage.addProductToCart('Sauce Labs Bike Light');

   // navigate to cart
   await inventorypage.goToCart();

   //click on continu shopping
   await cartpage.continueShopping();

   //verify that inventory page is display
   await inventorypage.verifyProductPage();

});


test('Tcid_006 verify checkout button navigation',async({page})=>
{
    const loginpage = new LoginPage(page);
    const inventorypage = new InventoryPage(page);
    const  cartpage = new CartPage(page);

    //login
    await  loginpage.navigate();
    await loginpage.login(ENV.username,ENV.password);

    //add toproduct
    await inventorypage.addProductToCart('Sauce Labs Bike Light');

    //navigate to cart 
    await inventorypage.goToCart();

    //click checkout
    await cartpage.ProceedToCheckout();
 
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information');



})
