import PropTypes from 'prop-types';

function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center">
      <h3 className="text-base font-semibold text-stone-900">{title}</h3>
      {description && (
        <p className="mx-auto mt-1.5 max-w-md text-sm text-stone-500">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

EmptyState.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  action: PropTypes.node,
};

EmptyState.defaultProps = {
  description: '',
  action: null,
};

export default EmptyState;
