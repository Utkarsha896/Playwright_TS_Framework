import { from } from "node:stream/iter";
import{test,expect} from '@playwright/test';
import{LoginPage} from '../pages/LoginPage';
import{ InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/cartPage';
import { checkoutpage } from "../pages/checkoutPage";
import { ENV } from "../config/env";

test('tc_chkout_01 Verify Checkout Page', async({page})=>{

const loginpage = new LoginPage(page);
const  inventoryPage = new InventoryPage(page);
const cartPage = new CartPage(page);
const checkoutPage = new checkoutpage(page);

//login 
await loginpage.navigate();
await loginpage.login(ENV.username,ENV.password);

//add to product
await inventoryPage.addProductToCart('Sauce Labs Backpack');

//go to cart
await inventoryPage.goToCart();

//click on checkout button
 await cartPage.ProceedToCheckout();

 //verify checkout page
 await checkoutPage.VerifyCheckoutPage();

})

test('tc_chkout_02 Verify Mandatory Field Validation', async({page}) =>{
 const loginpage = new LoginPage(page);
 const inventorypage = new InventoryPage(page);
 const cartpage = new CartPage(page);
 const  checkoutPage =  new checkoutpage(page);

 //login
 await loginpage.navigate();
 await loginpage.login(ENV.username,ENV.password);

 //add product to cart
 await inventorypage.addProductToCart('Sauce Labs Backpack');
 await inventorypage.goToCart();

 //click on checkout button
 await  cartpage.ProceedToCheckout();

 // verify you are on checkout page
  await checkoutPage.VerifyCheckoutPage();

  //click on  continue button
    await checkoutPage.continueToOverview();

    await page.waitForTimeout(2000);

   const errormsg = await page.locator('[data-test="error"]').allInnerTexts()
 expect(errormsg).toContain ('Error: First Name is required');
 console.log(errormsg);
})

test('tc_chkout_03 Verify Checkout with Valid Customer Deatils' ,async({page})=>
    {
        const loginpage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartpage = new CartPage(page);
        const  checkoutPage = new checkoutpage(page);

        //login
        await loginpage.navigate();
        await loginpage.login(ENV.username, ENV.password);

        //Add product to cart
        await inventoryPage.addProductToCart('Sauce Labs Backpack');

        //go to cart
        await inventoryPage.goToCart();

        //navigate to checkout
        await cartpage.ProceedToCheckout();

        //Enter valid customer information
        await checkoutPage.fillCustomerInformation( 'utkarsha','patil','411033');

        //proceed to checkout click on continue button
        await checkoutPage.continueToOverview();

        //verify overiviewpage
        await checkoutPage.VerifyOverviewPage();
        const overviewTitle = page.locator('[data-test="title"]');
        expect(overviewTitle).toHaveText('Checkout: Overview');

        //click on finish button
        await checkoutPage.finishButtonClick();

        //verify finish button
        await checkoutPage.VerifyFinishPage();
    }
)

test('tc_chkout_04 Verify product details on Overview page',async({page})=>
{
    const loginpage = new LoginPage(page);
    const inventorypage = new InventoryPage(page);
    const cartpage = new CartPage(page);
    const checkoutPage = new checkoutpage(page);

    //login
    await loginpage.navigate();
    await loginpage.login(ENV.username,ENV.password);
    // add product
    await inventorypage.addProductToCart('Sauce Labs Backpack');
    //goto cart
    await inventorypage.goToCart();
    //proceed to checkout 
    await cartpage.ProceedToCheckout();
    //fill information
    await checkoutPage.fillCustomerInformation('xyz','abc','433222');
    //click on continue button
    await checkoutPage.continueToOverview();
    // verify Overview page
    await checkoutPage.VerifyOverviewPage();
    //verify product name & Price
    await checkoutPage.verifyOverviewProductName('Sauce Labs Backpack');
    await checkoutPage.verifyOveriviewProductprice('29.99');

}
)

test('tc_chkout_05 Verify price total calculation',async({page})=>{
    const loginpage =new LoginPage(page);
    const inventorypage = new InventoryPage(page);
    const cartpage = new CartPage(page);
    const checkoutPage = new checkoutpage(page);

    //login
    await loginpage.navigate();
    await loginpage.login(ENV.username,ENV.password);
     
    //add product to cart
    await inventorypage.addProductToCart('Sauce Labs Backpack');
    //nvigate to product 
    await inventorypage.goToCart();
    //proceed to checkout
    await cartpage.ProceedToCheckout();

    // fill information
    await checkoutPage.fillCustomerInformation('utk','patil','411022');

    //click on continue
    await checkoutPage.continueToOverview();

    //verify price total
    await checkoutPage.verifyPriceTotal();
//console.log(page.locator('[data-test="total-label"]'));

})
 test('tc_chkout_06 Verify successful order completion',async({page})=>{

    const loginpage = new LoginPage (page);
    const  inventorypage = new InventoryPage(page);
    const cartpage = new CartPage(page);
    const checkoutPage = new checkoutpage(page);

    // login page
    await  loginpage.navigate();
    await loginpage.login(ENV.username,ENV.password);

     //navigate to addto product
    await inventorypage.addProductToCart('Sauce Labs Backpack');
    await inventorypage.goToCart();

    //proceed to checkout
    await cartpage.ProceedToCheckout();

    //fill customer  information
     await checkoutPage.fillCustomerInformation('utkarsha','patil','411033');

     //click on continue button
     await checkoutPage.continueToOverview();
 
     //click on finish button
     await checkoutPage.finishButtonClick();
     await checkoutPage.VerifyFinishPage();
     await checkoutPage.Clickonpdfbtn();

    // verify pdf file name
    await checkoutPage.verifyPDFFileName();


 })
