describe('Exercises', () => {
  it('Excercise1, locate elements by ID, class, and attribute', () => {
    cy.visit('https://rahulshettyacademy.com/angularpractice/');
    cy.get(':nth-child(1) > .form-control').type("Muhammad");
    
    
  })
})