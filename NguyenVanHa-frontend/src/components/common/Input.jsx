export default function Input({ value, onChange, ...rest }) {
  return (
    <input
      value={value}
      onChange={onChange}
      className="w-full border border-borderCustom rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-gold"
      {...rest}
    />
  );
}