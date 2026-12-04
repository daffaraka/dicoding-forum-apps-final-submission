import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ThreadForm from '../components/threads/ThreadForm';
import { asyncAddThread } from '../states/threads/action';

function CreateThreadPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authUser = useSelector((states) => states.authUser);

  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  async function handleAddThread({ title, category, body }) {
    try {
      await dispatch(asyncAddThread({ title, category, body }));
      navigate('/');
    } catch {
      // Alert error sudah ditangani di thunk
    }
  }

  return (
    <section className="mx-auto max-w-2xl">
      <Link
        to="/"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Kembali</span>
      </Link>

      <div className="rounded-xl border border-stone-200 bg-white p-6">
        <h1 className="text-xl font-bold text-stone-900">Buat Diskusi Baru</h1>
        <p className="mt-1 mb-6 text-sm text-stone-500">
          Tuliskan pertanyaan atau topik yang ingin Anda diskusikan.
        </p>
        <ThreadForm onAddThread={handleAddThread} />
      </div>
    </section>
  );
}

export default CreateThreadPage;
