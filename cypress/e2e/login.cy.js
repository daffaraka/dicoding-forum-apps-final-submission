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
    cy.get('button[type="submit"]').click();

    cy.contains('Email is required').should('be.visible');
    cy.contains('Password is required').should('be.visible');
  });

  it('should display toast error when email and password are wrong', () => {
    cy.intercept('POST', 'https://forum-api.dicoding.dev/v1/login', {
      statusCode: 400,
      body: {
        status: 'fail',
        message: 'email or password is wrong',
      },
    }).as('loginFailed');

    cy.get('#login-email').type('salah@email.com');
    cy.get('#login-password').type('password_salah');
    cy.get('button[type="submit"]').click();

    cy.wait('@loginFailed');
    cy.contains('email or password is wrong').should('be.visible');
    cy.url().should('include', '/login');
  });

  it('should display homepage when email and password are correct', () => {
    cy.intercept('POST', 'https://forum-api.dicoding.dev/v1/login', {
      statusCode: 200,
      body: {
        status: 'success',
        message: 'ok',
        data: { token: 'fake-access-token' },
      },
    }).as('loginSuccess');

    cy.intercept('GET', 'https://forum-api.dicoding.dev/v1/users/me', {
      statusCode: 200,
      body: {
        status: 'success',
        message: 'ok',
        data: {
          user: {
            id: 'user-1',
            name: 'Daffa Raka',
            email: 'daffaraka@gmail.com',
            avatar: 'https://ui-avatars.com/api/?name=Daffa+Raka',
          },
        },
      },
    }).as('getOwnProfile');

    cy.intercept('GET', 'https://forum-api.dicoding.dev/v1/users', {
      statusCode: 200,
      body: { status: 'success', message: 'ok', data: { users: [] } },
    });

    cy.intercept('GET', 'https://forum-api.dicoding.dev/v1/threads', {
      statusCode: 200,
      body: { status: 'success', message: 'ok', data: { threads: [] } },
    });

    cy.get('#login-email').type('daffaraka@gmail.com');
    cy.get('#login-password').type('password');
    cy.get('button[type="submit"]').click();

    cy.wait('@loginSuccess');
    cy.wait('@getOwnProfile');
    cy.url().should('eq', 'http://localhost:5173/');
    cy.contains('Keluar').should('be.visible');
  });
});
