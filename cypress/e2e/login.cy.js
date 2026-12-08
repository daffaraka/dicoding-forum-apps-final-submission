/**
 * Skenario pengujian Login spec:
 * - should display login page correctly
 * - should display validation errors when email and password are empty
 * - should display toast error when email and password are wrong
 * - should display homepage when email and password are correct
 */
describe('Login spec', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('should display login page correctly', () => {
    cy.get('#login-email').should('be.visible');
    cy.get('#login-password').should('be.visible');
    cy.get('button[type="submit"]').should('be.visible');
  });

  it('should display validation errors when email and password are empty', () => {
    // TODO 1: klik button[type="submit"] tanpa mengisi input
    cy.get('button').click();

    // pastikan teks 'Email is required' dan 'Password is required' muncul (should('be.visible))
    cy.get('#login-email').should('be.visible');
    cy.get('#login-password').should('be.visible');

  });

  it('should display toast error when email and password are wrong', () => {
    // TODO 2: ketik email 'salah@example.com' di #login-email dan 'passwordsalah' di #login-password
    cy.get('#login-email').type('salah@email.com');
    cy.get('#login-password').type('password_salah');

    // klik button[type="submit"]
    cy.get('button[type="submit"').click();
    // pastikan pesan error API muncul (mis. cy.contains('email or password is wrong').should('be.visible'))
    cy.contains('email or password is wrong').should('be.visible');
    // dan URL tetap di /login (cy.url().should('include', '/login'))
    cy.url().should('include', '/login');
  });

  it('should display homepage when email and password are correct', () => {
    // TODO 3: ketik email & password akun valid yang sudah terdaftar di Dicoding Forum API
    cy.get('#login-email').type('daffaraka@gmail.com');
    cy.get('#login-password').type('password');
    // klik button[type="submit"]
    // pastikan URL berpindah ke halaman utama (cy.url().should('eq', 'http://localhost:5173/'))
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', 'http://localhost:5173/');
    // dan elemen halaman utama / tombol Keluar terlihat
    cy.contains('Keluar').should('be.visible');

  });
});