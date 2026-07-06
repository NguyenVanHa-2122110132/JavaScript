export default function CartItem({ item }) {
    return (
        <div className="flex items-center justify-between border-b py-3">
            <span className="font-medium">{item.name}</span>
            <span className="text-muted">x{item.quantity}</span>
            <span className="text-gold">{item.price.toLocaleString('vi-VN')}đ</span>
        </div>
    );
}