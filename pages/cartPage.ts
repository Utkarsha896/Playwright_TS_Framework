import{Page,Locator} from '@playwright/test';

export class CartPage{

    readonly page : Page;
    readonly pageTitle :Locator;
    readonly cartItems :Locator;
    readonly checkoutButton :Locator;
    readonly continueshoppingButton :Locator;
    readonly removeButton :Locator;
    readonly ProductName :Locator;
    readonly ProductPrice :Locator;
    constructor(page:Page){
        this.pageTitle =page.locator('.title');
        this.cartItems =page.locator('[data-test="inventory-item"]');
        this.checkoutButton = page.locator('#checkout');
        this.continueshoppingButton = page.locator('#continue-shopping');
        this.removeButton = page.locator(".cart_button");
        this.ProductName =page.locator('.inventory_item_name');
        this.ProductPrice =page.locator(".inventory_item_price");
    }

    async verifycartPage(){
        await this.pageTitle.waitFor({state : 'visible'});
    }

    async getcartProductCount() {
        return await this.cartItems.count();

    }
// it will give all product name 
    async getAllProductName(){
        return await this.ProductName.allInnerTexts();
    }
    // it will give first product name
     async getProductName(){
        return await this.ProductName.first().innerText();
    }

    async getProductPrice(){
        return await this.ProductPrice.allInnerTexts();
    }

    async removeProduct(productName: string) {
    const product = this.cartItems.filter({ hasText: productName });

    console.log('Product before click:', await product.innerText());
    console.log('Button text:', await product.locator('.cart_button').innerText());

    await product.locator('.cart_button').click();

    // Temporary wait for debugging
   // await this.page.waitForTimeout(1000);

    console.log('Cart rows after click:', await this.cartItems.count());
    console.log('Cart content after click:', await this.cartItems.allInnerTexts());
}

    async continueShopping () {
    await this.continueshoppingButton.click();
}

    async ProceedToCheckout(){
        await this.checkoutButton.click();
        
    }

}