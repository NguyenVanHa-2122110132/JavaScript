export default function Button({ children, onClick, variant = "primary" }) {
    const styles = {
        primary: "bg-gold text-white px-4 py-2 rounded-lg hover:opacity-90",
        danger: "bg-red-500 text-white px-4 py-2 rounded-lg hover:opacity-90",
        outline: "border border-borderCustom px-4 py-2 rounded-lg hover:bg-gray-50",
    };
    return <button onClick={onClick} className={styles[variant]}>{children}</button>;
}