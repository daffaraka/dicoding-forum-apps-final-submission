import PropTypes from 'prop-types';
import CommentItem, { commentItemShape } from './CommentItem';
import EmptyState from '../common/EmptyState';

function CommentList({ comments, authUserId, onUpVote, onDownVote }) {
  return (
    <section className="space-y-3">
      <h2 className="text-base font-semibold text-stone-900">
        Komentar ({comments.length})
      </h2>

      {comments.length === 0 ? (
        <EmptyState
          title="Belum ada komentar"
          description="Jadilah yang pertama memberikan tanggapan pada diskusi ini."
        />
      ) : (
        <div className="space-y-3">
          {comments.map((comment) => (
            <CommentItem
              key={comment.id}
              {...comment}
              authUserId={authUserId}
              onUpVote={onUpVote}
              onDownVote={onDownVote}
            />
          ))}
        </div>
      )}
    </section>
  );
}

CommentList.propTypes = {
  comments: PropTypes.arrayOf(PropTypes.shape(commentItemShape)).isRequired,
  authUserId: PropTypes.string,
  onUpVote: PropTypes.func.isRequired,
  onDownVote: PropTypes.func.isRequired,
};

CommentList.defaultProps = {
  authUserId: null,
};

export default CommentList;
