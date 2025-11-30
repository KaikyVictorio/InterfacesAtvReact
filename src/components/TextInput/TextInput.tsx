interface TextInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export const TextInput = ({ label, value, onChange }: TextInputProps) => (
  <label>
    {label}
    <input value={value} onChange={e => onChange(e.target.value)} />
  </label>
);
