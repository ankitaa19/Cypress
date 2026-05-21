import LoginPage from './pages/loginPage';
import AdminPage from './pages/adminPage';

describe('OrangeHRM Admin - User Creation', () => {

  it('Admin login and create a new user', () => {
    // Admin login
    LoginPage.visit();
    LoginPage.login('Admin', 'admin123');
    cy.wait(3000);

    // Navigate to Admin module
    AdminPage.navigateToAdmin();

    // Navigate to User Management
    AdminPage.navigateToUserManagement();
    cy.wait(2000);

    // Click Add button to create new user
    AdminPage.clickAddButton();

    // Fill user form
    AdminPage.fillUserForm('john.doe', 'password123', 'password123', 'John', 'Doe');
    cy.wait(2000);

    // Save the user
    AdminPage.saveUser();

    // Verify user creation
    AdminPage.verifyUserCreation('john.doe');
  });
});
