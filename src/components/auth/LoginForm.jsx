import PropTypes from 'prop-types';
import useInput from '../../hooks/useInput';

function LoginForm({ onLogin }) {
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');

  function handleSubmit(event) {
    event.preventDefault();
    onLogin({ email, password });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="login-email" className="block text-sm font-medium text-stone-700">
          Email
        </label>
        <input
          id="login-email"
          type="email"
          value={email}
          onChange={onEmailChange}
          placeholder="nama@email.com"
          required
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />
      </div>

      <div>
        <label htmlFor="login-password" className="block text-sm font-medium text-stone-700">
          Kata Sandi
        </label>
        <input
          id="login-password"
          type="password"
          value={password}
          onChange={onPasswordChange}
          placeholder="Masukkan kata sandi"
          required
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-stone-800"
      >
        Masuk
      </button>
    </form>
  );
}

LoginForm.propTypes = {
  onLogin: PropTypes.func.isRequired,
};

export default LoginForm;