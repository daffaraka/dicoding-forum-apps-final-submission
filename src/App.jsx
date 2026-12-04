import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Route, Routes } from 'react-router-dom';
import LoadingBarWrapper from './components/layout/LoadingBarWrapper';
import AppHeader from './components/layout/AppHeader';
import MobileBottomNav from './components/layout/MobileBottomNav';
import HomePage from './pages/HomePage';
import ThreadDetailPage from './pages/ThreadDetailPage';
import CreateThreadPage from './pages/CreateThreadPage';
import LeaderboardPage from './pages/LeaderboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { asyncPreloadProcess } from './states/isPreload/action';
import { asyncUnsetAuthUser } from './states/authUser/action';
import { Toaster } from 'react-hot-toast';

function App() {
  const dispatch = useDispatch();
  const authUser = useSelector((states) => states.authUser);
  const isPreload = useSelector((states) => states.isPreload);

  useEffect(() => {
    dispatch(asyncPreloadProcess());
  }, [dispatch]);

  function handleSignOut() {
    dispatch(asyncUnsetAuthUser());
  }

  if (isPreload) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#f7f6f2] text-stone-900">
      <Toaster position='top-center' toastOptions={{ duration: 2500 }} />
      <LoadingBarWrapper />
      <AppHeader authUser={authUser} onSignOut={handleSignOut} />

      <main className="mx-auto max-w-5xl px-4 pt-6 pb-24 sm:px-6 md:pb-12">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/threads/:id" element={<ThreadDetailPage />} />
          <Route path="/new" element={<CreateThreadPage />} />
          <Route path="/leaderboards" element={<LeaderboardPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </main>

      <MobileBottomNav authUser={authUser} />
    </div>
  );
}

export default App;
