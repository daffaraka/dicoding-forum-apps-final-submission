import PropTypes from 'prop-types';
import { Link, NavLink } from 'react-router-dom';
import { LogOut, PenSquare } from 'lucide-react';
import UserAvatar from '../common/UserAvatar';
import { cn } from '../../utils/cn';

function AppHeader({ authUser, onSignOut }) {
  const navClass = ({ isActive }) => cn(
    'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'bg-stone-900 text-stone-50'
      : 'text-stone-600 hover:bg-stone-200/70 hover:text-stone-900'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-700 text-sm font-bold text-white">
              DF
            </span>
            <span className="text-base font-bold tracking-tight text-stone-900">
              RuangDiskusi
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
            <NavLink to="/" end className={navClass}>
              Diskusi
            </NavLink>
            <NavLink to="/leaderboards" className={navClass}>
              Leaderboard
            </NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {authUser ? (
            <>
              <Link
                to="/new"
                className="hidden items-center gap-1.5 rounded-lg bg-amber-700 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-amber-800 sm:inline-flex"
              >
                <PenSquare className="h-4 w-4" />
                <span>Buat Thread</span>
              </Link>
              <div className="hidden items-center gap-2 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 sm:flex">
                <UserAvatar src={authUser.avatar} name={authUser.name} size="sm" />
                <span className="max-w-28 truncate text-xs font-medium text-stone-800">
                  {authUser.name}
                </span>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                title="Keluar"
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-100"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-100"
              >
                Masuk
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-stone-900 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-stone-800"
              >
                Daftar
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

AppHeader.propTypes = {
  authUser: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
  }),
  onSignOut: PropTypes.func.isRequired,
};

AppHeader.defaultProps = {
  authUser: null,
};

export default AppHeader;
