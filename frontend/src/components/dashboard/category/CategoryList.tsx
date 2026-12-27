import { Tags, Trash2 } from 'lucide-react';
import type { CategorySummary } from '../../../types/budget';
import { cn } from '../../../lib/utils';
import { formatCurrency } from '../../../utils/formatCurrency';

interface CategoryListProps {
  categories: CategorySummary[];
  onAddCategory: () => void;
  onEditCategory: (category: CategorySummary) => void;
  onDeleteCategory: (category: CategorySummary) => void;
  onEditAllocation: (category: CategorySummary) => void;
  onAddExpense: (category: CategorySummary) => void;
  currency: string;
}
const CategoryList = ({
  categories,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
  onEditAllocation,
  onAddExpense,
  currency,
}: CategoryListProps) => {
  return (
    <>
      <h2 className='text-lg font-semibold text-text-primary'>Categories</h2>
      {categories.length === 0 ? (
        <div className='flex flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-surface px-6 py-10 text-center'>
          <div className='rounded-full bg-primary-soft p-4'>
            <Tags size={24} className='text-primary' />
          </div>

          <div className='flex flex-col gap-1'>
            <h3 className='font-semibold text-text-primary'>
              No Categories Yet
            </h3>
            <p className='max-w-sm text-sm text-text-muted'>
              Start organizing your budget by adding your first category
            </p>
          </div>

          <button
            type='button'
            onClick={onAddCategory}
            className='rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90'
          >
            Add Your First Category
          </button>
        </div>
      ) : (
        <>
          <ul className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
            {categories.map((category) => {
              const progress =
                category.amount > 0
                  ? (category.categorySpent / category.amount) * 100
                  : 0;
              const progressColor =
                progress < 50
                  ? 'bg-green-500'
                  : progress <= 70
                    ? 'bg-yellow-500'
                    : 'bg-red-500';
              return (
                <li
                  key={category.id}
                  className='flex flex-col gap-4 rounded-xl border border-border bg-surface p-5'
                >
                  <div className='flex items-center justify-between'>
                    <h3 className='min-w-0 wrap-break-word font-semibold text-text-primary'>
                      {category.categoryName}
                    </h3>

                    <button
                      onClick={() => onDeleteCategory(category)}
                      className='rounded-md p-2 text-red-500 transition-colors hover:bg-red-50'
                      aria-label='Delete category'
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className='flex items-center justify-between'>
                    <div className='min-w-0'>
                      <div className='flex flex-col gap-1'>
                        <p className='text-xs font-medium text-text-muted'>
                          Spent
                        </p>
                        <p className='text-base font-semibold text-text-primary sm:text-lg'>
                          {formatCurrency(category.categorySpent, currency)}
                        </p>
                      </div>
                    </div>

                    <div className='min-w-0 text-right'>
                      <div className='flex flex-col gap-1'>
                        <p className='text-xs font-medium text-text-muted'>
                          Allocation
                        </p>
                        <p className='text-base font-semibold text-text-primary sm:text-lg'>
                          {formatCurrency(category.amount, currency)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className='flex items-center justify-between'>
                    <p className='text-xs font-medium text-text-muted'>
                      Budget used
                    </p>
                    <p className='text-base font-semibold text-text-primary sm:text-lg'>
                      {Math.round(progress)}%
                    </p>
                  </div>

                  <div className='h-2.5 w-full overflow-hidden rounded-full bg-border'>
                    <div
                      className={cn('h-full w-0 rounded-full', progressColor)}
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    ></div>
                  </div>

                  <div className='flex items-center justify-between'>
                    <p className='text-xs font-medium text-text-muted'>
                      Remaining
                    </p>
                    <p className='text-base font-semibold text-text-primary sm:text-lg'>
                      {formatCurrency(category.remaining, currency)}
                    </p>
                  </div>

                  <div className='flex flex-wrap justify-end gap-3'>
                    <button
                      onClick={() => onEditCategory(category)}
                      className='text-xs font-medium text-primary transition-colors hover:opacity-70'
                    >
                      Edit name
                    </button>
                    <button
                      onClick={() => onAddExpense(category)}
                      className='text-xs font-medium text-primary transition-colors hover:opacity-70'
                    >
                      Add Expense
                    </button>
                    <button
                      onClick={() => onEditAllocation(category)}
                      className='text-xs font-medium text-primary transition-colors hover:opacity-70'
                    >
                      Edit allocation
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <button
            onClick={onAddCategory}
            className='rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90'
          >
            Add category
          </button>
        </>
      )}
    </>
  );
};

export default CategoryList;
