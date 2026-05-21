class AdminPage {

  navigateToAdmin() {

    cy.contains('span', 'Admin')
      .should('be.visible')
      .click()

    cy.wait(2000)
  }

  clickAddButton() {

    cy.contains('button', 'Add')
      .should('be.visible')
      .click()

    cy.wait(3000)
  }

  fillEmployeeName(firstName) {

    cy.get(
      'input[placeholder="Type for hints..."]',
      { timeout: 10000 }
    )
    .should('be.visible')
    .type(firstName)

    cy.wait(2000)

    // Select first suggestion
    cy.get('.oxd-autocomplete-option')
      .first()
      .click()
  }

  selectUserRole(role) {

    cy.get('.oxd-select-text')
      .eq(0)
      .click()

    cy.contains('div[role="option"]', role)
      .click()
  }

  selectStatus(status) {

    cy.get('.oxd-select-text')
      .eq(1)
      .click()

    cy.contains('div[role="option"]', status)
      .click()
  }

  fillUsername(username) {

    cy.get('input')
      .eq(2)
      .clear()
      .type(username)
  }

  fillPassword(password) {

    cy.get('input[type="password"]')
      .eq(0)
      .clear()
      .type(password)
  }

  fillConfirmPassword(password) {

    cy.get('input[type="password"]')
      .eq(1)
      .clear()
      .type(password)
  }

  saveUser() {

    cy.contains('button', 'Save')
      .click()
  }

  verifyUserCreation() {

    cy.get('.oxd-toast', {
      timeout: 10000
    })
    .should('be.visible')
  }
}

export default new AdminPage()
