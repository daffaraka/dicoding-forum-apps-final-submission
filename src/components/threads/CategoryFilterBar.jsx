import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

function CategoryFilterBar({ categories, activeCategory, onSelectCategory }) {
  if (categories.length === 0) {
    return null;
  }

  return (
    <section aria-label="Filter kategori" className="mb-6">
      <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-stone-500">
        Kategori Populer
      </p>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              aria-pressed={isActive}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
                isActive
                  ? 'border-amber-700 bg-amber-700 text-white'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-100'
              )}
            >
              #{category}
            </button>
          );
        })}
      </div>
    </section>
  );
}

CategoryFilterBar.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeCategory: PropTypes.string.isRequired,
  onSelectCategory: PropTypes.func.isRequired,
};

export default CategoryFilterBar;
