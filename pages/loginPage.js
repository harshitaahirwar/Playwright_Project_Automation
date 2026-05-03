import { setTimeout } from "node:timers/promises";

export class  LoginPage {
  constructor(page) {
    this.page = page;
//this.closepopup = this.page.getByRole('button', { name: /x/i  });
//this.closepopup = this.page.locator('span[role="button"]:has-text("×")');
this.search = this.page.locator('input[name="q"]:not([readonly])');
//this.suggestion = this.page.locator('a:has-text("earbuds")');
 this.list = this.page.locator('ul li a:has-text("earbuds")');


  }

  async navigate(url = '/') {
    await this.page.goto(url);
  }

// async handlePopUp(){
//   if ( await this.closepopup.isVisible())
//   {
//     await this.closepopup.click();
//   }}


async handlePopUp() {
  try {
    const popup = this.page.locator('span[role="button"]');

    await popup.first().waitFor({ timeout: 5000 });

    console.log("Popup count:", await popup.count());

    await popup.first().click({ force: true });

  } catch (e) {
    console.log("Popup not handled:", e.message);
  }
}
// async handlePopUp() {


//   try {
//     await this.closepopup.waitFor({ state: 'visible', timeout: 3000 });
//     await this.closepopup.click();
//   } catch {
//     // popup didn't appear → ignore
//   }
// }
  async searchProduct(ProductName){

await this.search.fill(ProductName) 
//await this.suggestion.first().waitFor();
//const list = this.page.locator('ul li a:has-text("earbuds")');

await this.list.first().waitFor();   

console.log(await this.list.count()); 

 const texts = await this.list.allTextContents();

console.log(texts);

const suggestionsData = [
  'boat',
  'true wireless',
  'realme',
  'under 500',
  'oneplus',
  'noise',
  'noise cancellation',
  'under 200'
];
// for (const item of suggestionsData) {
//   await this.page
//     .locator('a:has-text("earbuds")')
//     .filter({ hasText: new RegExp(item, 'i') })
//     .first()
//     .click();
// console.log(item)
//  await this.page.waitForLoadState('domcontentloaded');
//   await this.page.goBack();
//     await this.page.waitForLoadState('domcontentloaded');
//  await this.search.click();
 
// await this.search.fill(ProductName);
 
// await this.search.press('ArrowDown');




for (const item of suggestionsData) {

  await this.search.fill(''); //it clears all text incase text is present
  await this.search.type(`earbuds ${item}`, { delay: 100 });

  // const list = this.page.locator('a:has-text("earbuds")');

  const list = this.page.locator('ul li a');

await list.first().waitFor();

const earbudsList = list.filter({ hasText: /earbuds/i });

  await earbudsList.first().waitFor();

  await earbudsList.first().click();

  console.log("Clicked:", item);

  await this.page.goBack();
  await this.page.waitForLoadState('domcontentloaded');
}
}

async fashionHeadline(){
     await  this.page.getByText('Fashion',{exact :true}).click();

     await this.page.waitForLoadState('domcontentloaded');
   await  this.page.getByText('Shop for Loved Ones',{exact :true}).click();
const section = this.page
  .getByText('Clearance offers')
  .locator('../../../..');  // go to parents bcoz not in current level 

const button = section.locator('button:has(svg)');
await button.click();
  

}

async selectSuggestion(item) {
  const list = this.page.locator('ul li a');
  await list.first().waitFor();

  const earbudsList = list.filter({ hasText: /earbuds/i });

  const count = await earbudsList.count();

  for (let i = 0; i < count; i++) {
    const el = earbudsList.nth(i);
    const text = await el.innerText();

    if (text.toLowerCase().includes(item.toLowerCase())) {
      await el.click();
      return;
    }
  }

  // fallback
  await earbudsList.first().click();
}


async footerLinks(){

const links = await  this.page.locator('footer a');

console.log( await links.allTextContents());




}

async cart(){

 // await this.page.getByText('Cart').click();
  await this.page.locator('a[title="Cart"]').click();
}

}



