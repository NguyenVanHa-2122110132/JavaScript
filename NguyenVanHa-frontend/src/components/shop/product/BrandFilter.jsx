export default function BrandFilter({ brands, value, onChange }) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm text-dark bg-white focus:outline-none focus:border-gold"
        >
            <option value="">Tất cả thương hiệu</option>
            {brands.map((brand) => (
                <option key={brand.id} value={brand.id}>
                    {brand.name}
                </option>
            ))}
        </select>
    );
}