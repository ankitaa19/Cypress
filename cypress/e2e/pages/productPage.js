
class ProductsPage {
    addBackpack() {
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    }

    addBikeLight() {
      cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    }

    openCart() {
      cy.get('.shopping_cart_link').click();
    }
  }

  export default new ProductsPage();



  