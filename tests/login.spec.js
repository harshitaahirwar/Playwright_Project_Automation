// tests/search.spec.js
import { test, expect } from '../fixtures/baseTest';
import {  LoginPage } from '../pages/loginPage';


test('Login page', async ({ loginpage }) => {

    // const basepage=  new LoginPage(page);
    await loginpage.navigate('/');
     await loginpage.handlePopUp();
   //  await loginpage.selectSuggestion('earbuds');

    await loginpage.fashionHeadline();
    await loginpage.footerLinks();
    await loginpage.cart();
 

});