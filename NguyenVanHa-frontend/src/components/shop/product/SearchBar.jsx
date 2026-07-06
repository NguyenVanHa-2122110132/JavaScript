import { useState } from 'react';

export default function SearchBar({ onSearch }) {
    const [input, setInput] = useState('');

    const handleSearch = () => {
        onSearch(input.trim());
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleSearch();
    };

    return (
        <div className="flex items-center gap-2">
            <input
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="border border-gray-200 rounded-lg px-4 py-2 text-sm text-dark bg-white w-56 focus:outline-none focus:border-gold"
            />
            <button
                onClick={handleSearch}
                className="px-4 py-2 rounded-lg bg-gold text-white text-sm hover:opacity-90"
            >
                Tìm
            </button>
        </div>
    );
}