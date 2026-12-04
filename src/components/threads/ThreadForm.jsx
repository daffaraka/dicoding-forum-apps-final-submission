import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';

function ThreadForm({ onAddThread }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { title: '', category: '', body: '' },
  });

  async function onSubmit(data) {
    await onAddThread(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div>
        <label htmlFor="thread-title" className="block text-sm font-medium text-stone-700">
          Judul Diskusi
        </label>
        <input
          id="thread-title"
          type="text"
          placeholder="Tulis judul topik yang jelas dan ringkas"
          {...register('title', { required: 'Judul diskusi wajib diisi' })}
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />
        {errors.title && (
          <p className="mt-1 text-xs text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="thread-category" className="block text-sm font-medium text-stone-700">
          Kategori <span className="font-normal text-stone-400">(opsional)</span>
        </label>
        <input
          id="thread-category"
          type="text"
          placeholder="Contoh: react, redux, karier"
          {...register('category')}
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />
      </div>

      <div>
        <label htmlFor="thread-body" className="block text-sm font-medium text-stone-700">
          Isi Diskusi
        </label>
        <textarea
          id="thread-body"
          rows={6}
          placeholder="Bagikan pertanyaan, ide, atau pengalaman Anda di sini..."
          {...register('body', { required: 'Isi diskusi wajib diisi' })}
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />
        {errors.body && (
          <p className="mt-1 text-xs text-red-600">{errors.body.message}</p>
        )}
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-800 disabled:opacity-60"
        >
          {isSubmitting ? 'Menerbitkan...' : 'Terbitkan Thread'}
        </button>
      </div>
    </form>
  );
}

ThreadForm.propTypes = {
  onAddThread: PropTypes.func.isRequired,
};

export default ThreadForm;
