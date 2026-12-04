import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

const SIZE_MAP = {
  sm: 'h-6 w-6',
  md: 'h-8 w-8',
  lg: 'h-10 w-10',
};

function UserAvatar({ src, name, size }) {
  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      className={cn(
        'shrink-0 rounded-full border border-stone-200 bg-stone-100 object-cover',
        SIZE_MAP[size]
      )}
    />
  );
}

UserAvatar.propTypes = {
  src: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
};

UserAvatar.defaultProps = {
  size: 'md',
};

export default UserAvatar;
