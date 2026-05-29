describe('login Test'), ()=> {
    it ('Should navigate correctly', ()=> {
        cy.visit('https://example.cypress.io')
        cy.contains('type').click()
        cy.url().should('include','/commands/actions')
    })
    
    
    
}