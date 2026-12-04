import PropTypes from 'prop-types';
import { ThumbsDown, ThumbsUp } from 'lucide-react';
import { cn } from '../../utils/cn';

function VoteControls({
  upVotesBy,
  downVotesBy,
  authUserId,
  onUpVote,
  onDownVote,
}) {
  const isUpVoted = Boolean(authUserId && upVotesBy.includes(authUserId));
  const isDownVoted = Boolean(authUserId && downVotesBy.includes(authUserId));

  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={onUpVote}
        aria-pressed={isUpVoted}
        aria-label="Up-vote"
        className={cn(
          'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors',
          isUpVoted
            ? 'border-emerald-700 bg-emerald-700 text-white'
            : 'border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 hover:bg-stone-100'
        )}
      >
        <ThumbsUp className="h-3.5 w-3.5" />
        <span>{upVotesBy.length}</span>
      </button>

      <button
        type="button"
        onClick={onDownVote}
        aria-pressed={isDownVoted}
        aria-label="Down-vote"
        className={cn(
          'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors',
          isDownVoted
            ? 'border-rose-700 bg-rose-700 text-white'
            : 'border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 hover:bg-stone-100'
        )}
      >
        <ThumbsDown className="h-3.5 w-3.5" />
        <span>{downVotesBy.length}</span>
      </button>
    </div>
  );
}

VoteControls.propTypes = {
  upVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  downVotesBy: PropTypes.arrayOf(PropTypes.string).isRequired,
  authUserId: PropTypes.string,
  onUpVote: PropTypes.func.isRequired,
  onDownVote: PropTypes.func.isRequired,
};

VoteControls.defaultProps = {
  authUserId: null,
};

export default VoteControls;
