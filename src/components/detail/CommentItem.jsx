import PropTypes from 'prop-types';
import UserAvatar from '../common/UserAvatar';
import VoteControls from '../common/VoteControls';
import { postedAt } from '../../utils/formatDate';
import { parseSafeHtml } from '../../utils/sanitizeHtml';

function CommentItem({
  id,
  content,
  createdAt,
  owner,
  upVotesBy,
  downVotesBy,
  authUserId,
  onUpVote,
  onDownVote,
}) {
  return (
    <article className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <UserAvatar src={owner.avatar} name={owner.name} size="sm" />
          <span className="text-sm font-semibold text-stone-900">{owner.name}</span>
        </div>
        <time dateTime={createdAt} className="text-xs text-stone-500">
          {postedAt(createdAt)}
        </time>
      </div>

      <div className="forum-content mt-3 text-sm leading-relaxed text-stone-700">
        {parseSafeHtml(content)}
      </div>

      <div className="mt-3 pt-2">
        <VoteControls
          upVotesBy={upVotesBy}
          downVotesBy={downVotesBy}
          authUserId={authUserId}
          onUpVote={() => onUpVote(id)}
          onDownVote={() => onDownVote(id)}
        />
      </div>
    </article>
  );
}

const commentItemShape = {
  id: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
  owner: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
  }).isRequired,
  upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
};

CommentItem.propTypes = {
  ...commentItemShape,
  authUserId: PropTypes.string,
  onUpVote: PropTypes.func.isRequired,
  onDownVote: PropTypes.func.isRequired,
};

CommentItem.defaultProps = {
  authUserId: null,
};

export { commentItemShape };
export default CommentItem;
