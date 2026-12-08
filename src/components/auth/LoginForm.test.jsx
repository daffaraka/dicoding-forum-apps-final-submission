/**
 * Skenario pengujian LoginForm component:
 * - should handle email typing correctly
 * - should handle password typing correctly
 * - should show validation errors when submitted empty
 * - should call onLogin function when login button is clicked with valid inputs
 */


import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './LoginForm';


describe('LoginForm component', () => {
  it('should handle email typing correctly', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<LoginForm onLogin={() => { }} />);

    const emailInput = screen.getByLabelText('Email');

    // Act
    await user.type(emailInput, 'user@example.com');
    // Assert
    expect(emailInput).toHaveValue('user@example.com');
  });


  it('should handle pssword typing correctly', async () => {
    const user = userEvent.setup();
    render(<LoginForm onLogin={() => { }} />);
    const passwordInput = screen.getByLabelText('Kata Sandi');

    await user.type(passwordInput, 'password');

    expect(passwordInput).toHaveValue('password');
  });


  it('should show validation errors when submitted empty', async () => {
    // TODO 2: setup userEvent, buat mockLogin = vi.fn(), render <LoginForm onLogin={mockLogin} />
    const user = userEvent.setup();
    const mockLogin = vi.fn();
    render(<LoginForm onLogin={mockLogin} />);

    // klik tombol submit: screen.getByRole('button', { name: 'Masuk gan' })
    const submitButton = screen.getByRole('button', { name: 'Masuk gan' });
    await user.click(submitButton);

    // Assert
    // assert await screen.findByText('Email is required') toBeInTheDocument()
    await expect(screen.findByText('Email is required')).resolves.toBeInTheDocument();
    // assert await screen.findByText('Password is required') toBeInTheDocument()
    await expect(screen.findByText('Password is required')).resolves.toBeInTheDocument();
    // assert expect(mockLogin).not.toHaveBeenCalled()
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it('should call onLogin function when login button is clicked with valid inputs', async () => {
    // TODO 3: setup userEvent, mockLogin = vi.fn(), render <LoginForm onLogin={mockLogin} />
    const user = userEvent.setup();
    const mockLogin = vi.fn();
    render(<LoginForm onLogin={mockLogin} />);

    // ketik email 'user@example.com' dan password 'passwordtest'
    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Kata Sandi');
    // Act
    await user.type(emailInput, 'user@example.com');

    await user.type(passwordInput, 'passwordtest');


    // klik tombol submit
    const submitButton = screen.getByRole('button', { name: 'Masuk gan' });

    await user.click(submitButton);
    // assert expect(mockLogin).toHaveBeenCalledWith({
    expect(mockLogin).toHaveBeenCalledWith({
      email: 'user@example.com',
      password: 'passwordtest',
    });
  });
});