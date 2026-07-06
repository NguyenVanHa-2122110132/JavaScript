export default function SortFilter({ value, onChange }) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 text-sm text-dark bg-white focus:outline-none focus:border-gold"
        >
            <option value="">Sắp xếp</option>
            <option value="price_asc">Giá tăng dần</option>
            <option value="price_desc">Giá giảm dần</option>
            <option value="newest">Mới nhất</option>
        </select>
    );
}