export default function AdminHeader() {
    return (
        <div className="bg-gray-800 text-white p-4 text-center border-b border-gray-700">
            <h2 className="font-bold text-lg">Ha Admin</h2>
            <p className="text-yellow-400 text-sm">Chào, Nguyễn Văn Hà (Chủ shop)</p>
            <p className="text-gray-400 text-xs">(Administrator)</p>
            <button className="mt-3 w-full border border-red-500 text-red-400 py-2 rounded text-sm hover:bg-red-500 hover:text-white transition-colors">
                ↪ Đăng xuất
            </button>
        </div>
    );
}