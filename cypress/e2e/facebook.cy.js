

describe("facebook", ()=>{
    it("facebook test1 ", ()=>{
        cy.visit("https://facebook.com");
        cy.get('[data-testid="royal-email"]').type("what")
    })
})