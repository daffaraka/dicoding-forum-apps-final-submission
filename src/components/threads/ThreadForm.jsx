import PropTypes from 'prop-types';
import useInput from '../../hooks/useInput';

function ThreadForm({ onAddThread }) {
  const [title, onTitleChange] = useInput('');
  const [category, onCategoryChange] = useInput('');
  const [body, onBodyChange] = useInput('');

  function handleSubmit(event) {
    event.preventDefault();
    onAddThread({ title, category, body });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="thread-title" className="block text-sm font-medium text-stone-700">
          Judul Diskusi
        </label>
        <input
          id="thread-title"
          type="text"
          value={title}
          onChange={onTitleChange}
          placeholder="Tulis judul topik yang jelas dan ringkas"
          required
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />
      </div>

      <div>
        <label htmlFor="thread-category" className="block text-sm font-medium text-stone-700">
          Kategori <span className="font-normal text-stone-400">(opsional)</span>
        </label>
        <input
          id="thread-category"
          type="text"
          value={category}
          onChange={onCategoryChange}
          placeholder="Contoh: react, redux, karier"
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
          value={body}
          onChange={onBodyChange}
          placeholder="Bagikan pertanyaan, ide, atau pengalaman Anda di sini..."
          required
          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
        />
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="rounded-lg bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-800"
        >
          Terbitkan Thread
        </button>
      </div>
    </form>
  );
}

ThreadForm.propTypes = {
  onAddThread: PropTypes.func.isRequired,
};

export default ThreadForm;