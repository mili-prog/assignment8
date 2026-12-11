import { categories } from "../data/categories";

function CategoryFilter({ filter, setFilter }) {

  return (
    <select
      value={filter}
      onChange={e => setFilter(e.target.value)}
    >
      <option value="All">All Categories</option>

      {categories.map(category => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}

    </select>
  );
}

export default CategoryFilter;