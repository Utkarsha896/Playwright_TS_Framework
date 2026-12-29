import { Page,  Locator } from "@playwright/test";

export class InventoryPage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly productList: Locator;
    readonly cartIcon: Locator;


constructor(page:Page){
     this.page = page ;

     this.pageTitle = page.locator('.title');
     this.productList = page.locator('.inventory_list');
     this.cartIcon = page.locator ('.shopping_cart_link')
}

//const inventorypage = new InventoryPage(page);
  

// this method will  verify that the product  heading is visible
async verifyProductPage(){
    await this.pageTitle.waitFor({state : 'visible'});

}

// this methosd  will  give  count of product avilable on product page

async getProductCount(){

    return await this.page.locator('.inventory_item').count();

}

async addProductToCart(productName: string) {

    const product = this.page.locator('.inventory_item')
    .filter({ hasText: productName});

    await product.locator('button').click();
}

async goToCart(){
    await this.cartIcon.click();
}
}