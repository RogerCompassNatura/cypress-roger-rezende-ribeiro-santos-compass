describe('Login do site Serverest', () => {
    beforeEach(() => {
        cy.visit('/login')
    })

    it('Validar login com sucesso', () => {
        cy.login('fulano@qa.com', 'teste');

        cy.url()
            .should('include', '/admin/home');

        cy.get('[data-testid="logout"]')
            .should('be.visible');

        cy.contains('Bem Vindo')
            .should('exist');

        cy.get('.lead')
            .should('have.text', 'Este é seu sistema para administrar seu ecommerce.');
    });

    it('Validar login sem sucesso', () => {
        cy.login('fulano@qa.com.br', 'teste');

        cy.contains('Email e/ou senha inválidos')
            .should('be.visible');
    });
})