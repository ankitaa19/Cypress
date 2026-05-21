class LoginPage {

  visit() {
    cy.visit(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    )
  }

  login(username, password) {

    cy.get('input[name="username"]', {
      timeout: 10000
    })
    .should('be.visible')
    .type(username)

    cy.get('input[name="password"]')
      .should('be.visible')
      .type(password)

    cy.get('button[type="submit"]')
      .click()
  }
}

export default new LoginPage()
