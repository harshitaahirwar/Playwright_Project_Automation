import { test as base } from '@playwright/test';

import { LoginPage } from '../pages/loginPage';


export const test = base.extend({

loginpage: async ({page},use)=>{
await use(new LoginPage(page))
}

});

export { expect } from '@playwright/test';