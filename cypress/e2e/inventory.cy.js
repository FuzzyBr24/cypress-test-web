describe('Inventory', () => {

  beforeEach(() => {
    cy.fixture('users').then((user) => {
      cy.login(user.standard.username, user.standard.password)
    })
  })

  it('Deve listar produtos', () => {
    cy.get('.inventory_item').should('have.length.greaterThan', 0)
  })

  it('Deve adicionar produto ao carrinho', () => {
    cy.get('.inventory_item').first().contains('Add to cart').click()
    cy.get('.shopping_cart_badge').should('contain', '1')
  })

})