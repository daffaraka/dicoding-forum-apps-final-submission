import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ThreadDetailCard from '../components/detail/ThreadDetailCard';
import CommentForm from '../components/detail/CommentForm';
import CommentList from '../components/detail/CommentList';
import {
  asyncAddComment,
  asyncReceiveThreadDetail,
  asyncToggleDownVoteComment,
  asyncToggleDownVoteThreadDetail,
  asyncToggleUpVoteComment,
  asyncToggleUpVoteThreadDetail,
} from '../states/threadsDetail/action';

function ThreadDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const threadDetail = useSelector((states) => states.threadDetail);
  const authUser = useSelector((states) => states.authUser);

  useEffect(() => {
    dispatch(asyncReceiveThreadDetail(id));
  }, [id, dispatch]);

  function handleUpVoteThread() {
    dispatch(asyncToggleUpVoteThreadDetail());
  }

  function handleDownVoteThread() {
    dispatch(asyncToggleDownVoteThreadDetail());
  }

  async function handleAddComment(content) {
    await dispatch(asyncAddComment({ threadId: id, content }));
  }

  function handleUpVoteComment(commentId) {
    dispatch(asyncToggleUpVoteComment(commentId));
  }

  function handleDownVoteComment(commentId) {
    dispatch(asyncToggleDownVoteComment(commentId));
  }

  if (!threadDetail) {
    return (
      <section className="mx-auto max-w-3xl">
        <div className="rounded-xl border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">
          Memuat detail diskusi...
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Kembali ke Daftar Diskusi</span>
      </Link>

      <ThreadDetailCard
        {...threadDetail}
        authUserId={authUser?.id}
        onUpVote={handleUpVoteThread}
        onDownVote={handleDownVoteThread}
      />

      <CommentForm authUser={authUser} onAddComment={handleAddComment} />

      <CommentList
        comments={threadDetail.comments}
        authUserId={authUser?.id}
        onUpVote={handleUpVoteComment}
        onDownVote={handleDownVoteComment}
      />
    </section>
  );
}

export default ThreadDetailPage;
