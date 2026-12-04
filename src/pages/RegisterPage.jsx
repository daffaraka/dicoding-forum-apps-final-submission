import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import RegisterForm from '../components/auth/RegisterForm';
import { asyncRegisterUser } from '../states/users/action';

function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authUser = useSelector((states) => states.authUser);

  if (authUser) {
    return <Navigate to="/" replace />;
  }

  async function handleRegister({ name, email, password }) {
    try {
      await dispatch(asyncRegisterUser({ name, email, password }));
      navigate('/login');
    } catch {
      // Alert error sudah ditangani di thunk
    }
  }

  return (
    <section className="mx-auto max-w-md pt-6">
      <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          Buat Akun Baru
        </h1>
        <p className="mt-1.5 mb-6 text-sm text-stone-500">
          Bergabung untuk ikut berdiskusi dan berbagi ilmu bersama komunitas.
        </p>

        <RegisterForm onRegister={handleRegister} />

        <p className="mt-6 text-center text-sm text-stone-600">
          Sudah punya akun?{' '}
          <Link to="/login" className="font-semibold text-amber-700 hover:underline">
            Masuk di sini
          </Link>
        </p>
      </div>
    </section>
  );
}

export default RegisterPage;
