import type { CategorySummary } from '../../types/budget';

interface CategoryListProps {
  categories: CategorySummary[];
}
const CategoryList = ({ categories }: CategoryListProps) => {
  return (
    <>
      <p>Category</p>
      {categories.length === 0 ? (
        <p>No categories allocated yet.</p>
      ) : (
        <ul>
          {categories.map((category) => (
            <li key={category.categoryName}>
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
    </>
  );
};

export default CategoryList;
