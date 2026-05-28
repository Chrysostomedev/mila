type InputProps = {
  placeholder?: string;
  type?: string;
  name?: string;
};

export default function Input({
  placeholder = 'Votre adresse email',
  type = 'email',
  name = 'email',
}: InputProps) {
  return (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      className="w-full rounded-2xl border border-black/[.08] bg-white px-4 py-3 text-sm text-[#0d0d0d] outline-none transition focus:border-[#e8520a] focus:ring-2 focus:ring-[#e8520a]/20"
    />
  );
}
