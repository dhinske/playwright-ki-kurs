// Video 2.1: TypeScript-Grundlagen, Objekte und Arrays
// Ausführen: npx tsx demos/modul-2/2.1-grundlagen.ts

// 1. Variablen und Basistypen: TypeScript erkennt die Typen selbst (Typinferenz)
const shopName = 'TestShop'; // string
const priceCents = 7999; // number, Preise rechnen wir in Cent
const inStock = true; // boolean
let cartCount = 0; // let, weil wir den Wert gleich ändern
cartCount = cartCount + 1;
console.log(shopName, priceCents, inStock, cartCount);

// 2. Template-Strings: Werte in Text einsetzen
const productId = 1;
const productPath = `/produkt/${productId}`;
console.log(`Detailseite: ${productPath}`);

// 3. Objekte: zusammengehörige Werte unter einem Namen
const testUser = { email: 'kunde@testshop.de', password: 'Test1234!' };
console.log(testUser.email);

// Destrukturierung: Felder direkt als Variablen herausholen
// Genau so bekommt später jeder Playwright-Test sein page-Objekt: async ({ page }) => { … }
const { email, password } = testUser;
console.log(email, password.length);

// 4. Arrays: Listen von Werten
const categories = ['Bücher', 'Elektronik', 'Haushalt', 'Sport'];
console.log(categories.length, categories[0]);

// 5. Rechnen mit Typen: hier live den Fehler einbauen (siehe README)
const quantity = 2;
const totalCents = priceCents * quantity;
console.log(`Summe: ${totalCents} Cent`);
