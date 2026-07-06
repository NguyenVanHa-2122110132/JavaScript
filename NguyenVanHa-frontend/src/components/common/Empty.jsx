export default function Empty({ message = "Không có dữ liệu" }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-muted">
            <span className="text-4xl mb-3">📭</span>
            <p>{message}</p>
        </div>
    );
}