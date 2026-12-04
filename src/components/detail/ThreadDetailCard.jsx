import PropTypes from 'prop-types';
import UserAvatar from '../common/UserAvatar';
import VoteControls from '../common/VoteControls';
import { postedAt } from '../../utils/formatDate';
import { parseSafeHtml } from '../../utils/sanitizeHtml';

function ThreadDetailCard({
  title,
  body,
  category,
  createdAt,
  owner,
  upVotesBy,
  downVotesBy,
  authUserId,
  onUpVote,
  onDownVote,
}) {
  return (
    <article className="rounded-xl border border-stone-200 bg-white p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        {category && (
          <span className="inline-block rounded-md bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-700/15">
            #{category}
          </span>
        )}
        <time dateTime={createdAt} className="text-xs text-stone-500">
          {postedAt(createdAt)}
        </time>
      </div>

      <h1 className="text-2xl font-bold leading-tight text-stone-900 sm:text-3xl">
        {title}
      </h1>

      <div className="mt-4 flex items-center gap-2.5 border-b border-stone-100 pb-4">
        <UserAvatar src={owner.avatar} name={owner.name} size="md" />
        <div>
          <p className="text-sm font-semibold text-stone-900">{owner.name}</p>
          <p className="text-xs text-stone-500">Pembuat thread</p>
        </div>
      </div>

      <div className="forum-content mt-5 text-sm leading-relaxed text-stone-800 sm:text-base">
        {parseSafeHtml(body)}
      </div>

      <div className="mt-6 border-t border-stone-100 pt-4">
        <VoteControls
          upVotesBy={upVotesBy}
          downVotesBy={downVotesBy}
          authUserId={authUserId}
          onUpVote={onUpVote}
          onDownVote={onDownVote}
        />
      </div>
    </article>
  );
}

ThreadDetailCard.propTypes = {
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  category: PropTypes.string,
  createdAt: PropTypes.string.isRequired,
  owner: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
  }).isRequired,
  upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  authUserId: PropTypes.string,
  onUpVote: PropTypes.func.isRequired,
  onDownVote: PropTypes.func.isRequired,
};

ThreadDetailCard.defaultProps = {
  category: '',
  authUserId: null,
};

export default ThreadDetailCard;
