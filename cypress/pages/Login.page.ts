import { loginElements } from '../elements/Login.elements.js';
import type { LoginUser } from '../@types/user.ts'

class LoginPage {
  typeUsername(username) {
    cy.get(loginElements.username).type(username);
  }

  typePassword(password) {
    cy.get(loginElements.password).type(password);
  }

  clickLogin() {
    cy.get(loginElements.confirmlogin).click();
  }

  getsucesslogin() {
    return cy.get(loginElements.sucessLogin);
  }

  login(loginUser) {
    this.typeUsername(loginUser.username);
    this.typePassword(loginUser.password);
  }
}

export const loginPage = new LoginPage();