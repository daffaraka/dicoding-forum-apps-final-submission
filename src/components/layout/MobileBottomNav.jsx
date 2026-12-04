import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import { Award, MessageSquareText, PenSquare, User } from 'lucide-react';
import { cn } from '../../utils/cn';

function MobileBottomNav({ authUser }) {
  const itemClass = ({ isActive }) => cn(
    'flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-xs font-medium transition-colors',
    isActive ? 'text-amber-700' : 'text-stone-500 hover:text-stone-800'
  );

  return (
    <nav
      aria-label="Navigasi mobile"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-stone-200 bg-white/95 backdrop-blur md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center justify-around">
        <NavLink to="/" end className={itemClass}>
          <MessageSquareText className="h-5 w-5" />
          <span>Diskusi</span>
        </NavLink>
        <NavLink to={authUser ? '/new' : '/login'} className={itemClass}>
          <PenSquare className="h-5 w-5" />
          <span>Buat</span>
        </NavLink>
        <NavLink to="/leaderboards" className={itemClass}>
          <Award className="h-5 w-5" />
          <span>Peringkat</span>
        </NavLink>
        {!authUser && (
          <NavLink to="/login" className={itemClass}>
            <User className="h-5 w-5" />
            <span>Masuk</span>
          </NavLink>
        )}
      </div>
    </nav>
  );
}

MobileBottomNav.propTypes = {
  authUser: PropTypes.shape({
    id: PropTypes.string.isRequired,
  }),
};

MobileBottomNav.defaultProps = {
  authUser: null,
};

export default MobileBottomNav;
