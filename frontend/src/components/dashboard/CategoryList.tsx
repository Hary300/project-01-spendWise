import type { CategorySummary } from '../../types/budget';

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
      <p className='p-4 rounded-md'>Category</p>
      {categories.length === 0 ? (
        <p>No categories allocated yet.</p>
      ) : (
        <ul className='flex flex-col gap-4'>
          {categories.map((category) => (
            <li key={category.categoryName} className='border rounded-md p-4'>
              <div>
                <p>
                  Category name: <span>{category.categoryName}</span>
                </p>
                <button
                  onClick={() => onEditCategory(category)}
                  className='bg-amber-600'
                >
                  Edit Category Name
                </button>
                <button
                  onClick={() => onDeleteCategory(category)}
                  className='bg-green-400'
                >
                  Delete Category
                </button>
              </div>
              <div>
                <p>
                  Amount: <span>{category.amount}</span>
                </p>
                <button
                  onClick={() => onEditAllocation(category)}
                  className='bg-indigo-500'
                >
                  Edit Allocation
                </button>
              </div>
              <div>
                <p>
                  Category Spent: <span>{category.categorySpent}</span>
                </p>
                <button
                  onClick={() => onEditSpent(category)}
                  className='bg-pink-400'
                >
                  Edit Spent
                </button>
              </div>
              <p>
                Remaining: <span>{category.remaining}</span>
              </p>
            </li>
          ))}
        </ul>
      )}
      <button onClick={onAddCategory} className='bg-green-300'>
        Add category
      </button>
    </>
  );
};

export default CategoryList;
