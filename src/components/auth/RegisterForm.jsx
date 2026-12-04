import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';

function RegisterForm({ onRegister }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { name: '', email: '', password: '' },
  });

  async function onSubmit(data) {
    await onRegister(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div>
        <label htmlFor="register-name" className="block text-sm font-medium text-stone-700">
          Nama Lengkap
        </label>
        <input
          id="register-name"
          type="text"
          placeholder="Nama tampilan Anda"
          {...register('name', { required: 'Nama lengkap wajib diisi' })}
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="register-email" className="block text-sm font-medium text-stone-700">
          Email
        </label>
        <input
          id="register-email"
          type="email"
          placeholder="nama@email.com"
          {...register('email', {
            required: 'Email wajib diisi',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Format email tidak valid',
            },
          })}
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="register-password" className="block text-sm font-medium text-stone-700">
          Kata Sandi
        </label>
        <input
          id="register-password"
          type="password"
          placeholder="Minimal 6 karakter"
          {...register('password', {
            required: 'Kata sandi wajib diisi',
            minLength: { value: 6, message: 'Kata sandi minimal 6 karakter' },
          })}
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />
        {errors.password && (
          <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-amber-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-800 disabled:opacity-60"
      >
        {isSubmitting ? 'Mendaftar...' : 'Daftar Akun'}
      </button>
    </form>
  );
}

RegisterForm.propTypes = {
  onRegister: PropTypes.func.isRequired,
};

export default RegisterForm;
