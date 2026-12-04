import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';
import { asyncSetAuthUser } from '../states/authUser/action';

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authUser = useSelector((states) => states.authUser);

  if (authUser) {
    return <Navigate to="/" replace />;
  }

  async function handleLogin({ email, password }) {
    try {
      await dispatch(asyncSetAuthUser({ email, password }));
      navigate('/');
    } catch {
      // Alert error sudah ditangani di thunk
    }
  }

  return (
    <section className="mx-auto max-w-md pt-6">
      <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          Masuk ke RuangDiskusi
        </h1>
        <p className="mt-1.5 mb-6 text-sm text-stone-500">
          Masuk untuk membuat thread, berkomentar, dan memberikan vote.
        </p>

        <LoginForm onLogin={handleLogin} />

        <p className="mt-6 text-center text-sm text-stone-600">
          Belum punya akun?{' '}
          <Link to="/register" className="font-semibold text-amber-700 hover:underline">
            Daftar di sini
          </Link>
        </p>
      </div>
    </section>
  );
}

export default LoginPage;
