 import LoginPage from './pages/loginPage';
import ProductsPage from './pages/productPage';
import CartPage from './pages/cartPage';
import CheckoutPage from './pages/checkoutPage';

describe('Shopping Cart Automation with POM', () => {

  it('Add items and checkout', () => {
    LoginPage.visit();
    LoginPage.login('standard_user', 'secret_sauce');
    cy.wait(3000); // wait after login

    ProductsPage.addBackpack();
    cy.wait(3000);
    ProductsPage.addBikeLight();
    cy.wait(3000);
    ProductsPage.openCart();

    CartPage.verifyItems(2);
    CartPage.checkout();
    cy.wait(3000);

    CheckoutPage.fillForm('Muskaan', 'Tester', '400706');
    CheckoutPage.finish();
    cy.wait(3000);

    CheckoutPage.verifySuccess();
  });
});







  