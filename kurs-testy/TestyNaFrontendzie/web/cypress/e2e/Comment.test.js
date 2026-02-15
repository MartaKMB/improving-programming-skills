describe("Comment", () => {
    beforeEach(() => {
      cy.visit("/");
      cy.contains("Buty sportowe - Adidas").click();
      cy.contains("Dodaj nowy komentarz").click();
    });
  
    it("shows form to add comments", () => {
      cy.contains("Komentarz");
    });
  
    it("successfully add comment", () => {
      cy.get("#userName").type("Marta");
      cy.get('#comment').type("Komentarz testowy. Komentarz testowy.");
      cy.contains("Dodaj nowy").click();
      cy.contains("Marta");
      cy.contains("Komentarz testowy. Komentarz testowy.");
    });
  });
  