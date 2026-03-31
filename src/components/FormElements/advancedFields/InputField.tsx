import React from "react";
interface InputProps {
  label: string;
  placeholder?: string;
  isRequired?: boolean;
  fieldName: string;
  isFullWidth: boolean;
  errorVal:string,
  value:any,
  onChange:any;
  onBlur?:any;
  type?:string;
}
const InputField = ({
  label,
  placeholder,
  isRequired=false,
  fieldName,
  isFullWidth,
  errorVal,
  value,
  onChange,
  onBlur,
  type='text'
}: InputProps) => {

  return (
    <div className={isFullWidth ? "mb-4.5" : "w-full xl:w-1/2"}>
      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
        {label} {isRequired && <span className="text-meta-1">*</span>}
      </label>

      <div className="relative">
        <input
          type={type}
          name={fieldName}
          placeholder={placeholder || ""}
          className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
          value={value || ''}
          onChange={onChange}
          onBlur={onBlur}
        />

      {errorVal && <span className="text-red">{errorVal}</span>}
      </div>
    </div>
  );
};

export default InputField;
