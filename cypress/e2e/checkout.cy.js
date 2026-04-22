describe('Checkout', () => {

  beforeEach(() => {
    cy.fixture('users').then((user) => {
      cy.login(user.standard.username, user.standard.password)
    })

    cy.get('.inventory_item').first().contains('Add to cart').click()
    cy.get('.shopping_cart_link').click()
  })

  it('Deve finalizar compra com sucesso', () => {
    cy.get('[data-test="checkout"]').click()

    cy.get('[data-test="firstName"]').type('Fernando')
    cy.get('[data-test="lastName"]').type('Barreto')
    cy.get('[data-test="postalCode"]').type('12345')

    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="finish"]').click()

    cy.contains('Thank you for your order').should('be.visible')
  })

})