import { Given, When, Then, DataTable } from '@badeball/cypress-cucumber-preprocessor';
import { loginPage } from '../../pages/Login.page.js';
import { loginContext } from '../../fixtures/loginContext.js';
import { registerCommand } from 'cypress-wait-for-stable-dom'

registerCommand()

Given(`user visit the loginPage`, () => {
   cy.visit(loginContext.loginUrl);
});

When(`user input username and password`, () => {
    loginPage.login(loginContext.admin);
});

When(`click on submit button`, () => {
   loginPage.clickLogin();
});

Then(`user should access the panel`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
    loginPage.getsucesslogin().should('be.visible');
});