import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { PenSquare } from 'lucide-react';
import CategoryFilterBar from '../components/threads/CategoryFilterBar';
import ThreadList from '../components/threads/ThreadList';
import { asyncPopulateUsersAndThreads } from '../states/shared/action';
import {
  asyncToggleDownVoteThread,
  asyncToggleUpVoteThread,
} from '../states/threads/action';
import { setCategoryFilterActionCreator } from '../states/categoryFilter/action';

function HomePage() {
  const dispatch = useDispatch();
  const threads = useSelector((states) => states.threads);
  const users = useSelector((states) => states.users);
  const authUser = useSelector((states) => states.authUser);
  const categoryFilter = useSelector((states) => states.categoryFilter);

  useEffect(() => {
    dispatch(asyncPopulateUsersAndThreads());
  }, [dispatch]);

  const categories = useMemo(
    () => [...new Set(threads.map((thread) => thread.category).filter(Boolean))],
    [threads]
  );

  const filteredThreads = useMemo(() => {
    const usersById = new Map(users.map((user) => [user.id, user]));
    const visibleThreads = categoryFilter
      ? threads.filter((thread) => thread.category === categoryFilter)
      : threads;

    return visibleThreads.map((thread) => ({
      ...thread,
      owner: usersById.get(thread.ownerId) || null,
    }));
  }, [threads, users, categoryFilter]);

  function handleSelectCategory(category) {
    dispatch(setCategoryFilterActionCreator(category));
  }

  function handleUpVote(threadId) {
    dispatch(asyncToggleUpVoteThread(threadId));
  }

  function handleDownVote(threadId) {
    dispatch(asyncToggleDownVoteThread(threadId));
  }

  return (
    <section className="mx-auto max-w-3xl">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">
            Diskusi Terbaru
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Bertanya, berbagi pengalaman, dan berdiskusi bersama komunitas developer.
          </p>
        </div>

        {authUser && (
          <Link
            to="/new"
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-amber-800 sm:hidden"
          >
            <PenSquare className="h-4 w-4" />
            <span>Buat Thread</span>
          </Link>
        )}
      </div>

      <CategoryFilterBar
        categories={categories}
        activeCategory={categoryFilter}
        onSelectCategory={handleSelectCategory}
      />

      <ThreadList
        threads={filteredThreads}
        authUserId={authUser?.id}
        onUpVote={handleUpVote}
        onDownVote={handleDownVote}
      />
    </section>
  );
}

export default HomePage;
