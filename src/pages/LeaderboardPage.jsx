import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import LeaderboardList from '../components/leaderboards/LeaderboardList';
import { asyncReceiveLeaderboards } from '../states/leaderboards/action';

function LeaderboardPage() {
  const dispatch = useDispatch();
  const leaderboards = useSelector((states) => states.leaderboards);
  const authUser = useSelector((states) => states.authUser);

  useEffect(() => {
    dispatch(asyncReceiveLeaderboards());
  }, [dispatch]);

  return (
    <section className="mx-auto max-w-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          Klasemen Pengguna Aktif
        </h1>
        <p className="mt-1 text-sm text-stone-500">
          Daftar kontributor teratas berdasarkan aktivitas thread dan komentar.
        </p>
      </div>

      <LeaderboardList leaderboards={leaderboards} authUserId={authUser?.id} />
    </section>
  );
}

export default LeaderboardPage;
