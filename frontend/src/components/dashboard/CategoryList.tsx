import type { CategorySummary } from '../../types/budget';

interface CategoryListProps {
  categories: CategorySummary[];
  onAddCategory: () => void;
}
const CategoryList = ({ categories, onAddCategory }: CategoryListProps) => {
  return (
    <>
      <p className='p-4 rounded-md'>Category</p>
      {categories.length === 0 ? (
        <p>No categories allocated yet.</p>
      ) : (
        <ul className='flex flex-col gap-4'>
          {categories.map((category) => (
            <li key={category.categoryName} className='border rounded-md p-4'>
              <p>
                Category name: <span>{category.categoryName}</span>
              </p>
              <p>
                Amount: <span>{category.amount}</span>
              </p>
              <p>
                Category Spent: <span>{category.categorySpent}</span>
              </p>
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
