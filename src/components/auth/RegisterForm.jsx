import PropTypes from 'prop-types';
// import useInput from '../../hooks/useInput';
import { useForm } from 'react-hook-form';

function RegisterForm({ onRegister }) {
  // const [name, onNameChange] = useInput('');
  // const [email, onEmailChange] = useInput('');
  // const [password, onPasswordChange] = useInput('');

  // function handleSubmit(event) {
  //   event.preventDefault();
  //   onRegister({ name, email, password });
  // }
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ defaultValues: { name: '', email: '', password: '' } });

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
          {...register('name', {
            required: 'Name is required',
            maxLength: {
              value: 40,
              message: 'Name must be at most 40 characters',
            }
          })}
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />

        {errors.name && (<span className='text-sm text-red-500 mt-1'> {errors.name.message} </span>)}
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
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Invalid email format',
            },
          })}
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
          placeholder="Minimal 6 karakter"
          {...register('password', {
            required: 'Password is required',
            minLength: {
              value: 6,
              message: 'Password must be at least 6 characters',
            },
          })}
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />
      </div>

      <button
        disabled={isSubmitting}
        type="submit"
        className="w-full rounded-lg bg-amber-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-800 disabled:opacity-50 disabled:cursor-not-allowed"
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