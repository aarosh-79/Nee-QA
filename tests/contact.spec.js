import {  test } from "@playwright/test";
import { request } from "http";
import { LoginPage } from "../pageObjects/login.po.js";
import { ContactPage } from "../pageObjects/contact.po.js";
const {authenticateUser,createEntity}=require('../helper.spec.js')
const testData = require("../fixtures/contactfixture.json");
const logindata=require("../fixtures/loginfixture.json");

let accessToken

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  const login = new LoginPage(page);
  await login.login("kequingmain55@gmail.com", "heheboii88");
  await login.VerifyValidLogin();
});

test.describe("Valid contact tests", () => {
  test("Valid Contact", async ({ page }) => {
    const contact = new ContactPage(page);

    await contact.addContact(
      testData.validContact.FirstName,
      testData.validContact.LastName,
      testData.validContact.DateofBirth,
      testData.validContact.Email,
      testData.validContact.Phone,
      testData.validContact.StreetAddress1,
      testData.validContact.StreetAddress2,
      testData.validContact.City,
      testData.validContact.StateofProvince,
      testData.validContact.postalCode,
      testData.validContact.Country
    );

    // await contact.verifyValidContact();
  });
test('Contact Edit test',async ({page,request})=>{
    const Data={
        "firstName": "John",
        "lastName": "Doe",
        "birthdate": "1990-06-30",
        "email": "johndoe@gmail.com",
        "phone": "9898989898",
        "street1": " Address 1",
        "city": "City 1",
        "stateProvince": "State 1",
        "postalCode": "12345",
        "country": "Nepal"
    };
    const contact=new ContactPage(page);
    accessToken=await authenticateUser(logindata.validuser.userName,logindata.validuser.password,{request});
    await createEntity(Data,accessToken,'/contacts',{request});
    page.reload();
    await contact.viewCreatedContact();
    await contact.contactEdit(contactTestData.contactEdit.firstName);
    await contact.validContactCreated(contactTestData.contactEdit.firstName,contactTestData.contact.lastName);
  })
test.only('Contact Delete test',async ({page,request})=>{
    const Data={
        "firstName": "John",
        "lastName": "Doe",
        "birthdate": "1990-06-30",
        "email": "johndoe@gmail.com",
        "phone": "9898989898",
        "street1": " Address 1",
        "city": "City 1",
        "stateProvince": "State 1",
        "postalCode": "12345",
        // "country": "Nepal"
    };
    const contact=new ContactPage(page);
    accessToken=await authenticateUser(logindata.validuser.userName,logindata.validuser.password,{request});
    await createEntity(Data,accessToken,'/contacts',{request});
    page.reload();
    await contact.viewContact();
    const id=await getEntity(accessToken,'/contacts','200',{request});
    await contact.contactDelete();
    await validateEntity(accessToken,'/contacts/$id','404',{request});
  })
});
test.afterEach(async({page})=>{
  await page.close();
});
