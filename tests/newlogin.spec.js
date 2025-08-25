import {test} from '@playwright/test';
import {LoginPage} from '../pageObjects/login.po';
const testData=require('../fixtures/loginfixture.json');
test.beforeEach(async({page})=>{
    await page.goto('/');
})
test.describe('Valid login tests',()=>{
    test('Login using valid username and password',async({page})=>{
        const login=new LoginPage(page);
        await login.login(testData.validuser.userName,testData.validuser.password);
        await login.VerifyValidLogin();
    });
}) 
test.describe('Invalid login tests',()=>{
    test('Login using Invalid username and password',async({page})=>{
        const login=new LoginPage(page);
        await login.login(testData.inValidUser.userName,testData.inValidUser.password);
        await login.verifyInvalidLogin();
    });
}) 


  