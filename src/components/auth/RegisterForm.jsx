import PropTypes from 'prop-types';
import useInput from '../../hooks/useInput';

function RegisterForm({ onRegister }) {
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');

  function handleSubmit(event) {
    event.preventDefault();
    onRegister({ name, email, password });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="register-name" className="block text-sm font-medium text-stone-700">
          Nama Lengkap
        </label>
        <input
          id="register-name"
          type="text"
          value={name}
          onChange={onNameChange}
          placeholder="Nama tampilan Anda"
          required
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />
      </div>

      <div>
        <label htmlFor="register-email" className="block text-sm font-medium text-stone-700">
          Email
        </label>
        <input
          id="register-email"
          type="email"
          value={email}
          onChange={onEmailChange}
          placeholder="nama@email.com"
          required
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />
      </div>

      <div>
        <label htmlFor="register-password" className="block text-sm font-medium text-stone-700">
          Kata Sandi
        </label>
        <input
          id="register-password"
          type="password"
          value={password}
          onChange={onPasswordChange}
          placeholder="Minimal 6 karakter"
          minLength={6}
          required
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-amber-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-800"
      >
        Daftar Akun
      </button>
    </form>
  );
}

RegisterForm.propTypes = {
  onRegister: PropTypes.func.isRequired,
};

export default RegisterForm;