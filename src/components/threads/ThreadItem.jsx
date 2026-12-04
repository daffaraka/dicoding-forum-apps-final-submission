import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import UserAvatar from '../common/UserAvatar';
import VoteControls from '../common/VoteControls';
import { postedAt } from '../../utils/formatDate';
import { stripHtml } from '../../utils/sanitizeHtml';

function ThreadItem({
  id,
  title,
  body,
  category,
  createdAt,
  totalComments,
  upVotesBy,
  downVotesBy,
  owner,
  authUserId,
  onUpVote,
  onDownVote,
}) {
  const previewText = stripHtml(body);

  return (
    <article className="rounded-xl border border-stone-200 bg-white p-5 transition-colors hover:border-stone-300">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        {category && (
          <span className="inline-block rounded-md bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-700/15">
            #{category}
          </span>
        )}
        <time dateTime={createdAt} className="text-xs text-stone-500">
          {postedAt(createdAt)}
        </time>
      </div>

      <h2 className="text-lg font-semibold leading-snug text-stone-900">
        <Link to={`/threads/${id}`} className="transition-colors hover:text-amber-700">
          {title}
        </Link>
      </h2>

      {previewText && (
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">
          {previewText}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-3.5">
        <div className="flex items-center gap-3">
          <VoteControls
            upVotesBy={upVotesBy}
            downVotesBy={downVotesBy}
            authUserId={authUserId}
            onUpVote={() => onUpVote(id)}
            onDownVote={() => onDownVote(id)}
          />
          <Link
            to={`/threads/${id}`}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>{totalComments}</span>
          </Link>
        </div>

        {owner && (
          <div className="flex items-center gap-2">
            <UserAvatar src={owner.avatar} name={owner.name} size="sm" />
            <span className="text-xs font-medium text-stone-700">{owner.name}</span>
          </div>
        )}
      </div>
    </article>
  );
}

const threadItemShape = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  category: PropTypes.string,
  createdAt: PropTypes.string.isRequired,
  totalComments: PropTypes.number.isRequired,
  upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  owner: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
  }),
};

ThreadItem.propTypes = {
  ...threadItemShape,
  authUserId: PropTypes.string,
  onUpVote: PropTypes.func.isRequired,
  onDownVote: PropTypes.func.isRequired,
};

ThreadItem.defaultProps = {
  category: '',
  owner: null,
  authUserId: null,
};

export { threadItemShape };
export default ThreadItem;
