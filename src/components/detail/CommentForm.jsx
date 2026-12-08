import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
// import useInput from '../../hooks/useInput';
import { useForm } from 'react-hook-form';
function CommentForm({ authUser, onAddComment }) {

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      content: ''
    }
  });


  const onSubmit = async (data) => {
    try {
      await onAddComment(data.content);
    } catch (error) {
      console.log(error);
      reset();
    }
  };


  if (!authUser) {
    return (
      <div className="rounded-xl border border-stone-200 bg-white p-5 text-sm text-stone-600">
        Ingin ikut berdiskusi?{' '}
        <Link to="/login" className="font-semibold text-amber-700 hover:underline">
          Masuk ke akun Anda
        </Link>{' '}
        untuk menulis komentar.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-xl border border-stone-200 bg-white p-5"
      noValidate
    >
      <label htmlFor="comment-input" className="block text-sm font-semibold text-stone-900">
        Tulis Komentar
      </label>
      <textarea
        id="comment-input"
        rows={3}
        {...register('content', {
          validate: (value) => value.trim().length > 0 || 'Komentar tidak boleh kosong',
        })}
        placeholder="Bagikan tanggapan atau solusi Anda..."
        className="mt-2 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
      />
      {errors.content && (
        <p className="mt-1 text-xs text-red-600">{errors.content.message}</p>
      )}
      <div className="mt-3 flex justify-end">
        <button
          disabled={isSubmitting}
          type="submit"
          className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? 'Mengirim...' : 'Kirim Komentar'}
        </button>
      </div>
    </form >
  );

}
CommentForm.propTypes = {
  authUser: PropTypes.shape({
    id: PropTypes.string.isRequired,
  }),
  onAddComment: PropTypes.func.isRequired,
};

CommentForm.defaultProps = {
  authUser: null,
};

export default CommentForm;
