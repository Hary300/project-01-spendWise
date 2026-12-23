import type { CategorySummary } from '../../../types/budget';

interface CategoryListProps {
  categories: CategorySummary[];
  onAddCategory: () => void;
  onEditCategory: (category: CategorySummary) => void;
  onDeleteCategory: (category: CategorySummary) => void;
  onEditAllocation: (category: CategorySummary) => void;
  onEditSpent: (category: CategorySummary) => void;
}
const CategoryList = ({
  categories,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
  onEditAllocation,
  onEditSpent,
}: CategoryListProps) => {
  return (
    <>
      <h2 className='p-4 rounded-md'>Categories</h2>
      {categories.length === 0 ? (
        <p>No categories allocated yet.</p>
      ) : (
        <ul className='flex flex-col gap-4'>
          {categories.map((category) => (
            <li key={category.id} className='border rounded-md p-4'>
              <div>
                <p>
                  Category name: <span>{category.categoryName}</span>
                </p>
                <button
                  onClick={() => onEditCategory(category)}
                  className='bg-blue-500'
                >
                  Edit category name
                </button>
                <button
                  onClick={() => onDeleteCategory(category)}
                  className='bg-red-500'
                >
                  Delete category
                </button>
              </div>
              <div>
                <p>
                  Amount: <span>{category.amount}</span>
                </p>
                <button
                  onClick={() => onEditAllocation(category)}
                  className='bg-blue-500'
                >
                  Edit allocation
                </button>
              </div>
              <div>
                <p>
                  Category spent: <span>{category.categorySpent}</span>
                </p>
                <button
                  onClick={() => onEditSpent(category)}
                  className='bg-blue-500'
                >
                  Edit spent
                </button>
              </div>
              <p>
                Remaining: <span>{category.remaining}</span>
              </p>
            </li>
          ))}
        </ul>
      )}
      <button onClick={onAddCategory} className='bg-blue-500'>
        Add category
      </button>
    </>
  );
};

export default CategoryList;
