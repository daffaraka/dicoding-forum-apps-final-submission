import PropTypes from 'prop-types';
import ThreadItem, { threadItemShape } from './ThreadItem';
import EmptyState from '../common/EmptyState';

function ThreadList({ threads, authUserId, onUpVote, onDownVote }) {
  if (threads.length === 0) {
    return (
      <EmptyState
        title="Belum ada diskusi di kategori ini"
        description="Coba pilih kategori lain atau mulai topik diskusi baru untuk memantik percakapan."
      />
    );
  }

  return (
    <div className="space-y-3.5">
      {threads.map((thread) => (
        <ThreadItem
          key={thread.id}
          {...thread}
          authUserId={authUserId}
          onUpVote={onUpVote}
          onDownVote={onDownVote}
        />
      ))}
    </div>
  );
}

ThreadList.propTypes = {
  threads: PropTypes.arrayOf(PropTypes.shape(threadItemShape)).isRequired,
  authUserId: PropTypes.string,
  onUpVote: PropTypes.func.isRequired,
  onDownVote: PropTypes.func.isRequired,
};

ThreadList.defaultProps = {
  authUserId: null,
};

export default ThreadList;
