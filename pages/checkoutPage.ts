import {Page, Locator, expect} from '@playwright/test';

export class checkoutpage{
    readonly page : Page;
    readonly checkoutPageTitle :Locator;
    readonly firstName: Locator;
    readonly LastName:Locator;
    readonly zipcode : Locator;
    readonly Cancelbutton: Locator;
    readonly  ContinueButton : Locator;
    readonly OverviewpageTitle : Locator;
    readonly finishButton : Locator;
    readonly finishpage : Locator;
    readonly generatepdforder : Locator;
    readonly overviewproductName:Locator;
    readonly itemprice : Locator;
    readonly  Tax:Locator;
    readonly Totalprice :Locator;


    constructor(page:Page){
       this.checkoutPageTitle = page.locator('.title');
        this.firstName = page.locator("#first-name");
        this.LastName = page.locator('#last-name');
        this.zipcode = page.locator('#postal-code');
        this.Cancelbutton=page.locator('[data-test="cancel"]');
        this.ContinueButton =page.locator('[data-test="continue"]');
        this.OverviewpageTitle =page.locator('[data-test="title"]');
        this.finishButton = page.locator('#finish');
        this.finishpage = page.locator('[data-test="complete-header"]');
        this.generatepdforder = page.locator('#generate-pdf-order');
        this.overviewproductName =page.locator('[data-test="inventory-item-name"]');
        this.itemprice = page.locator('[data-test="subtotal-label"]');
        this.Tax = page.locator('[data-test="tax-label"]');
        this.Totalprice =page.locator('[data-test="total-label"]');
        this.page = page;
    }

    async VerifyCheckoutPage(){
        await this.checkoutPageTitle.waitFor({state:'visible'});
        expect (this.checkoutPageTitle).toHaveText('Checkout: Your Information');
        
    }

    async fillCustomerInformation( firstName:string,
        LastName:string,
        zipcode:string
    ){
     await this.firstName.fill(firstName);
     await this.LastName.fill(LastName);
     await this.zipcode.fill(zipcode);
    }

    async continueToOverview(){
        await this.ContinueButton.click();
    }

    async VerifyOverviewPage(){
        await this.OverviewpageTitle.waitFor({state :'visible'});
    }

    async finishButtonClick(){
        await this.finishButton.click();
    }

    async VerifyFinishPage(){
        await this.finishpage.waitFor({state:'visible'});
        expect(this.finishpage).toHaveText('Thank you for your order!');

    }

    async Clickonpdfbtn(){
        await this.generatepdforder.click();
    }

   async verifyPDFFileName() {
    const downloadPromise = this.page.waitForEvent('download');

    await this.generatepdforder.click();

    const download = await downloadPromise;

    await expect(download.suggestedFilename())
        .toContain('swag-labs-order');
}

    async verifyOverviewProductName(expectedProductName: string){

        await expect(this.overviewproductName).toHaveText(expectedProductName);

 }
     async verifyOveriviewProductprice(expectedPrice:string){
      // const itempricetxt = this.itemprice.innerText();
        await expect( this.itemprice).toContainText(expectedPrice);
     }


    async verifyPriceTotal(){

        //It gives only text 
        const itemTotalText = await this.itemprice.innerText();
        const Taxtext = await this.Tax.innerText();
        const TotalPriceText = await this.Totalprice.innerText();
 console.log ('ItemTotal:' + itemTotalText,
            'Taxtext:' +Taxtext,
            'TotalPriceText:'+ TotalPriceText);

            // Remove unwanted text using replace() to do the addition
            const itemTotal = Number(itemTotalText.replace('Item total: $',''));
            const tax = Number(Taxtext.replace('Tax: $',''));
            const actualTotal = Number(TotalPriceText.replace('Total: $',''));

            const expectedTotal = itemTotal +tax;

            expect(actualTotal).toBeCloseTo(expectedTotal,2);
    }
}