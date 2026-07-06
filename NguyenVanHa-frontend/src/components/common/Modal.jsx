export default function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-dark">{title}</h3>
          {onClose && <button onClick={onClose} className="text-muted hover:text-dark">✕</button>}
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}