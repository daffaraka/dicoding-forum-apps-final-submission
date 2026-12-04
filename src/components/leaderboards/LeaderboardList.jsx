import PropTypes from 'prop-types';
import LeaderboardItem, { leaderboardItemShape } from './LeaderboardItem';
import EmptyState from '../common/EmptyState';

function LeaderboardList({ leaderboards, authUserId }) {
  if (leaderboards.length === 0) {
    return (
      <EmptyState
        title="Data leaderboard belum tersedia"
        description="Peringkat pengguna aktif akan muncul di sini."
      />
    );
  }

  return (
    <ol className="space-y-2.5">
      {leaderboards.map((item, index) => (
        <LeaderboardItem
          key={item.user.id}
          rank={index + 1}
          user={item.user}
          score={item.score}
          isCurrentUser={Boolean(authUserId && authUserId === item.user.id)}
        />
      ))}
    </ol>
  );
}

LeaderboardList.propTypes = {
  leaderboards: PropTypes.arrayOf(PropTypes.shape(leaderboardItemShape)).isRequired,
  authUserId: PropTypes.string,
};

LeaderboardList.defaultProps = {
  authUserId: null,
};

export default LeaderboardList;
