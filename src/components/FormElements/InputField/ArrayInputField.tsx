import React from "react";
interface InputProps {
  label: string;
  placeholder?: string;
  isRequired?: boolean;
  fieldName: string;
  isFullWidth: boolean;
  register:any,
  registerVal:any,
  errorVal:any
}
const ArrayInputField = ({
  label,
  placeholder,
  isRequired=false,
  fieldName,
  isFullWidth,
  register,
  errorVal,
registerVal
}: InputProps) => {
  return (
    <div className={isFullWidth ? "mb-4.5" : "w-full xl:w-1/2"}>
      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
        {label} {isRequired && <span className="text-meta-1">*</span>}
      </label>

      <div className="relative">
        <input
          type='text'
          name={fieldName}
          {...register(registerVal)}
          placeholder={placeholder || ""}
          className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
        />
      {errorVal && <span className="text-red">{errorVal?.message}</span>}
      </div>
    </div>
  );
};

export default ArrayInputField;
