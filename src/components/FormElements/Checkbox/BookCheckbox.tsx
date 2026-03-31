import React, { useState } from 'react';
interface CheckboxProps {
    label: string;
    isChecked: boolean;
    onChange: (isChecked: boolean) => void;
}
const BookCheckbox = ({ label, isChecked, onChange }:CheckboxProps) => {
  const [checked, setChecked] = useState(isChecked);

  const handleChange = (event:any) => {
    const isChecked = event.target.checked;
    setChecked(isChecked);
    if (onChange) {
      onChange(isChecked);
    }
  };

  return (
    <label>
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
      />
      {label}
    </label>
  );
};

export default BookCheckbox;
