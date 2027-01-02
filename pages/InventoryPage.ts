import { Page,  Locator } from "@playwright/test";

export class InventoryPage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly productList: Locator;
    readonly cartIcon: Locator;
    readonly sortmenu : Locator;


constructor(page:Page){
     this.page = page ;

     this.pageTitle = page.locator('.title');
     this.productList = page.locator('.inventory_list');
     this.cartIcon = page.locator ('.shopping_cart_link');
     this.sortmenu = page.locator('.product_sort_container');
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

async sortproducts(sortOption:string){
    await this.sortmenu.selectOption({label:sortOption});
}

async getAllProductNames(){
    return await this.page.locator('.inventory_item_name').allInnerTexts();
}

async getAllproductPrice(){
    return await this.page.locator('.inventory_item_price').allInnerTexts();    
}
}
