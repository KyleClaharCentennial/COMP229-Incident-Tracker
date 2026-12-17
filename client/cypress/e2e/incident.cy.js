// End-to-end test: a real browser signs in, reports an incident, checks it is listed, then deletes it
describe("Incident Tracker end-to-end", () => {
  const stamp = Date.now();
  const email = `e2e${stamp}@example.com`;
  const password = "test123";
  const title = `E2E incident ${stamp}`;

  // Create a fresh user through the API so the test does not depend on existing data
  before(() => {
    cy.request("POST", "http://localhost:3000/api/users", { name: "E2E User", email, password });
  });

  it("signs in, reports an incident and deletes it", () => {
    cy.visit("/signin");
    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password);
    cy.contains("button", "Sign In").click();
    cy.contains("My Profile").should("be.visible");          // navbar shows signed-in links

    cy.contains("nav a", "Report Incident").click();
    cy.get('input[name="title"]').type(title);
    cy.get('textarea[name="description"]').type("Created by the Cypress test");
    cy.get('select[name="priority"]').select("High");
    cy.contains("button", "Create Incident").click();
    cy.contains("td", title).should("be.visible");           // new incident is in the list
    cy.screenshot("incident-created");

    cy.on("window:confirm", () => true);                     // accept the "Delete?" dialog
    cy.contains("tr", title).contains("button", "Delete").click();
    cy.contains("td", title).should("not.exist");            // incident is gone
  });
});
