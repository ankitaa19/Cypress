import LoginPage from './pages/loginPage'
import AdminPage from './pages/adminPage'

describe('OrangeHRM Admin User Creation', () => {

  it('Login and create new user', () => {

    // Login
    LoginPage.visit()

    LoginPage.login(
      'Admin',
      'admin123'
    )

    // Verify dashboard loaded
    cy.url()
      .should('include', 'dashboard')

    cy.wait(3000)

    // Navigate to Admin
    AdminPage.navigateToAdmin()

    // Click Add User
    AdminPage.clickAddButton()

    // Verify add user page
    cy.url()
      .should('include', 'save')

    // Fill employee name
    AdminPage.fillEmployeeName('A')

    // Select role
    AdminPage.selectUserRole('Admin')

    // Select status
    AdminPage.selectStatus('Enabled')

    // Username
    AdminPage.fillUsername(
      'john' + Date.now()
    )

    // Password
    AdminPage.fillPassword(
      'Password@123'
    )

    // Confirm Password
    AdminPage.fillConfirmPassword(
      'Password@123'
    )

    // Save user
    AdminPage.saveUser()

    // Verify success
    AdminPage.verifyUserCreation()

  })

})
