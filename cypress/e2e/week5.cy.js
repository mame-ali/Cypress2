
describe('Exercises', () => {
  it('Excercise1, locate elements by ID, class, and attribute', () => {
    cy.visit('https://rahulshettyacademy.com/angularpractice/');
    cy.get(".form-control").eq(0).type("Mame")
    cy.get(".form-control").eq(1).type("mame@gmail.com")
    cy.get(".form-control").eq(2).type("123456")
    // cy.get('form.ng-dirty > :nth-child(4) > .form-check-label').check()
    cy.get('.form-check-input').eq(0).check().should("be.checked")
    cy.get('#exampleFormControlSelect1').select("Male")
    cy.get('.form-check-input').eq(1).check().should("be.checked")
    cy.get('.form-check-input').eq(3).should("be.disabled")

  cy.get('input[name="bday"]')
  .type('1998-03-15')
  .should('have.value', '1998-03-15');

//  cy.get('.btn btn-success').click();
 cy.get('.btn').click()



  });

  it("Ex2", ()=>{
    cy.visit("https://demoqa.com/modal-dialogs")
    cy.get('.modal-body').should("not.exist")

  });
  it.only("Ex3", ()=>{
    cy.visit('https://practicetestautomation.com/practice-test-login/');
    cy.get('#username').type("student")
    cy.get('#password').type("password123")
    cy.get("#submit").click()

    cy.url().should('include', '/logged-in-successfully/');

   
    cy.contains('Congratulations').should('be.visible');
    cy.contains('successfully logged in').should('be.visible');

    

  })

})