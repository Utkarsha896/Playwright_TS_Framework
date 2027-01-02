

import {test,expect} from "@playwright/test";
import{LoginPage} from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import{CartPage} from '../pages/cartPage';
import {checkoutpage} from '../pages/checkoutPage';
import {ENV} from '../config/env';

test('tc_Inv_01 verify Inventory page is displayed',async({page})=>{

    const loginpage = new LoginPage(page);
    const inventorypage = new InventoryPage(page);

    //login
    await loginpage.navigate();
    await loginpage.login(ENV.username,ENV.password);

    //verify product page
    await inventorypage.verifyProductPage();
    await expect(inventorypage.pageTitle).toHaveText('Products');

})

test ('tc_Inv_02 Verify total product count' ,async({page})=>{
    const loginpage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    //login
   await loginpage.navigate();  
   await loginpage.login(ENV.username,ENV.password);

    //product count

  await inventoryPage.verifyProductPage();
const productcount = await inventoryPage.getProductCount();
 console.log("ProductCount:"+ productcount);
await expect(productcount).toBe(6);

    })

    test('tc_Inv_03 verify product names and  prices are dispalyed',async({page})=>{
        const loginpage = new LoginPage(page);
        const inventorypage = new InventoryPage(page);

        //login
        await loginpage.navigate();
        await loginpage.login(ENV.username,ENV.password);
        // product page
        await inventorypage.verifyProductPage();

        //print all Product Names
        const productNames = await inventorypage.getAllProductNames();
         console.log(productNames);
       //wait expect(productNames).toBe(6);

        // print all product prices
         const productPrice = await inventorypage.getAllproductPrice();
         console.log(productPrice);


    })

    test('tc_Inv_04 verify sorting by Name A-Z',async({page})=>{

        const loginpage = new LoginPage(page);
        const inventorypage = new InventoryPage(page);

        //login
     await loginpage.navigate();
     await  loginpage.login(ENV.username,ENV.password);

        //product page
        await inventorypage.verifyProductPage();

        await inventorypage.sortproducts('Name (A to Z)');
         const SortedProduct = await inventorypage.getAllProductNames();
         console.log("Sorted Product from A-Z:"+ SortedProduct);

         // verify sorting
         expect(SortedProduct[0]).toBe('Sauce Labs Backpack');
         expect(SortedProduct[5]).toBe('Test.allTheThings() T-Shirt (Red)');

    })

    test('tc_Inv_05 verify sorting by Name Z-A',async({page})=>{

        const loginpage = new LoginPage(page);
        const inventorypage = new InventoryPage(page);
        //login
        await loginpage.navigate();
        await loginpage.login(ENV.username,ENV.password);

        //verifyproduct page
        await inventorypage.verifyProductPage();

        //sort product
        await inventorypage.sortproducts('Name (Z to A)');
        const sortedproductZA= await inventorypage.getAllProductNames();
        console.log("Sorted Product from Z-A:",sortedproductZA);
        // verify sorting
         expect(sortedproductZA[0]).toBe('Test.allTheThings() T-Shirt (Red)');
         expect(sortedproductZA[5]).toBe('Sauce Labs Backpack');

    });

    test('tc_Inv_06 verify sorting by price low to High',async({page})=>{
        const loginpage = new LoginPage(page);
        const inventorypage = new InventoryPage(page);

        //login
        await loginpage.navigate();
        await loginpage.login(ENV.username,ENV.password);
        //verifyproduct page
        await inventorypage.verifyProductPage();
        // sort product
        await inventorypage.sortproducts('Price (low to high)');

        const sortproductlowtohigh = await inventorypage.getAllproductPrice();
        console.log("Sorted Product price(low to high:",sortproductlowtohigh );

        //verifying sorting 
        expect(sortproductlowtohigh[0]).toBe('$7.99');
        expect(sortproductlowtohigh[5]).toBe('$49.99');

    })

    test('tc_Inv_07 verify sorting by price High to low',async({page})=>{
        const loginpage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);

        //login
        await loginpage.navigate();
        await loginpage.login(ENV.username,ENV.password);

        //verify product page
        await  inventoryPage.verifyProductPage();
        // sort product
        await inventoryPage.sortproducts('Price (high to low)');

        const  sortproducthightolow = await inventoryPage.getAllproductPrice();
        console.log('Sorted Product price high to low:',sortproducthightolow);
        expect(sortproducthightolow[0]).toBe('$49.99');
        expect(sortproducthightolow[5]).toBe('$7.99');
    
    })

    test("tc_Inv_08 verify adding Multipal products to cart",async({page})=>
    {
        const loginpage = new LoginPage(page);
        const inventorypage = new InventoryPage(page);
        const cartpage = new  CartPage(page);
        //login

        await loginpage.navigate();
        await loginpage.login(ENV.username,ENV.password);
        
        //verify product page
        await inventorypage.verifyProductPage();
        // add product
        await inventorypage.addProductToCart('Sauce Labs Onesie');
        await inventorypage.addProductToCart('Sauce Labs Fleece Jacket');

        // click on cart icon
        await  inventorypage.goToCart();
        //verify you are on cart page
        await cartpage.verifycartPage();
        // count the produc 
       const productcount = await cartpage.getcartProductCount();
       console.log("product count:",productcount);
       expect(productcount).toBe(2);

       const productName = await cartpage.getAllProductName();
       console.log("product Names:",productName);
       expect(productName).toContain('Sauce Labs Onesie');
       expect(productName).toContain('Sauce Labs Fleece Jacket');

    }
)


