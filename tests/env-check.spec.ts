import {test, expect } from '@playwright/test' ;
import { ENV } from '../config/env';
import { exitCode } from 'node:process';

test('verify environment configuration', async() =>{

    console.log('base URL:', ENV.baseURL);
    console.log('usernmae:',ENV.username);

    expect(ENV.baseURL).toBeTruthy();
    expect(ENV.username).toBeTruthy();
    expect(ENV.password).toBeTruthy();
});