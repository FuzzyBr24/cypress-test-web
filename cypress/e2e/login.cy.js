describe('Login', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  it('Deve realizar login com sucesso', () => {
    cy.fixture('users').then((user) => {
      cy.login(user.standard.username, user.standard.password)
      cy.url().should('include', 'inventory')
    })
  })

  it('Deve exibir erro ao tentar login inválido', () => {
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').should('be.visible')
  })

})