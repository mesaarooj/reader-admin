import React from "react";
interface InputProps {
  label: string;
  placeholder?: string;
  isRequired?: boolean;
  type: string;
  fieldName: string;
  isFullWidth: boolean;
  showPassword?: boolean;
  setShowPassword?: (showPassword: boolean) => void;
  isPassword?: boolean;
  register:any,
  errorVal:any
}
const InputField = ({
  label,
  placeholder,
  isRequired=false,
  type,
  fieldName,
  isFullWidth,
  showPassword = false,
  setShowPassword,
  isPassword = false,
  register,
  errorVal
}: InputProps) => {
  const togglePasswordVisibility = () => {
    if (setShowPassword !== undefined) {
      setShowPassword(!showPassword);
    }
  };
  return (
    <div className={isFullWidth ? "mb-4.5" : "w-full xl:w-1/2"}>
      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
        {label} {isRequired && <span className="text-meta-1">*</span>}
      </label>

      <div className="relative">
        <input
          type={showPassword ? "text" : type}
          name={fieldName}
          {...register(fieldName)}
          placeholder={placeholder || ""}
          className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
        />

        {isPassword && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute inset-0 left-auto right-5 flex items-center"
          >
            {!showPassword ? (
              <svg
              className="text-gray-800 h-6 w-6 dark:text-white"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3.933 13.909A4.357 4.357 0 0 1 3 12c0-1 4-6 9-6m7.6 3.8A5.068 5.068 0 0 1 21 12c0 1-3 6-9 6-.314 0-.62-.014-.918-.04M5 19 19 5m-4 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
            </svg>
            ) : (
              <svg
                className="text-gray-800 h-6 w-6 dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeWidth={2}
                  d="M21 12c0 1.2-4.03 6-9 6s-9-4.8-9-6c0-1.2 4.03-6 9-6s9 4.8 9 6Z"
                />
                <path
                  stroke="currentColor"
                  strokeWidth={2}
                  d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
              </svg>
            )}
          </button>
        )}

      {errorVal && <span className="text-red">{errorVal?.message}</span>}
      </div>
    </div>
  );
};

export default InputField;
