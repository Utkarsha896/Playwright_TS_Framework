import {test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import {ENV} from '../config/env';

test('Tcid_001 Verify Successful login',async({page}) => {

    const loginpgage = new LoginPage(page);

    await loginpgage.navigate();

    await loginpgage.login(ENV.username, ENV.password);

    await expect(page).toHaveURL(/inventory.html/);

    await expect(
        page.locator('.title')    
    ).toHaveText('Products');

});