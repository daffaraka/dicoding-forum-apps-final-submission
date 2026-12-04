import PropTypes from 'prop-types';
import UserAvatar from '../common/UserAvatar';
import { cn } from '../../utils/cn';

function LeaderboardItem({ rank, user, score, isCurrentUser }) {
  return (
    <li
      className={cn(
        'flex items-center justify-between gap-4 rounded-xl border px-4 py-3.5',
        isCurrentUser
          ? 'border-amber-700/40 bg-amber-50/70'
          : 'border-stone-200 bg-white'
      )}
    >
      <div className="flex min-w-0 items-center gap-3.5">
        <span
          className={cn(
            'flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold',
            rank <= 3
              ? 'bg-stone-900 text-stone-50'
              : 'bg-stone-100 text-stone-600'
          )}
        >
          {rank}
        </span>
        <UserAvatar src={user.avatar} name={user.name} size="md" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-stone-900">
            {user.name}
            {isCurrentUser && (
              <span className="ml-2 rounded-md bg-amber-700 px-1.5 py-0.5 text-[10px] font-medium text-white">
                Anda
              </span>
            )}
          </p>
        </div>
      </div>

      <div className="shrink-0 text-right">
        <span className="text-base font-bold text-stone-900">{score}</span>
        <span className="ml-1 text-xs text-stone-500">poin</span>
      </div>
    </li>
  );
}

const leaderboardItemShape = {
  user: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
  }).isRequired,
  score: PropTypes.number.isRequired,
};

LeaderboardItem.propTypes = {
  ...leaderboardItemShape,
  rank: PropTypes.number.isRequired,
  isCurrentUser: PropTypes.bool,
};

LeaderboardItem.defaultProps = {
  isCurrentUser: false,
};

export { leaderboardItemShape };
export default LeaderboardItem;
