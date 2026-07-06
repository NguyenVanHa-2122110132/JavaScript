import { useState } from 'react';

export default function PriceFilter({ onApply }) {
    const [min, setMin] = useState('');
    const [max, setMax] = useState('');

    const handleApply = () => {
        onApply(min, max);
    };

    const handleReset = () => {
        setMin('');
        setMax('');
        onApply('', '');
    };

    return (
        <div className="flex items-center gap-2">
            <input
                type="number"
                placeholder="Giá từ"
                value={min}
                onChange={(e) => setMin(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-dark bg-white w-28 focus:outline-none focus:border-gold"
            />
            <span className="text-gray-400 text-sm">—</span>
            <input
                type="number"
                placeholder="Đến"
                value={max}
                onChange={(e) => setMax(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-dark bg-white w-28 focus:outline-none focus:border-gold"
            />
            <button
                onClick={handleApply}
                className="px-3 py-2 rounded-lg bg-gold text-white text-sm hover:opacity-90"
            >
                Lọc
            </button>
            {(min || max) && (
                <button
                    onClick={handleReset}
                    className="px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-500 hover:bg-gray-100"
                >
                    Xóa
                </button>
            )}
        </div>
    );
}