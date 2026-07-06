export default function CategoryFilter({ categories, value, onChange }) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm text-dark bg-white focus:outline-none focus:border-gold"
        >
            <option value="">Tất cả danh mục</option>
            {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                    {cat.category_name ?? cat.name}
                </option>
            ))}
        </select>
    );
}