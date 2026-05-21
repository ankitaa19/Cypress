  class CartPage {
    verifyItems(count) {
      cy.get('.cart_item').should('have.length', count);
    }

    checkout() {
      cy.get('[data-test="checkout"]').click();
    }
  }

  export default new CartPage();

