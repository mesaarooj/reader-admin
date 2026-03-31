import { FilterDropdownOption } from "@/types/interfaces/Filter/filterDropdownOption";
import dynamic from "next/dynamic";

const Select = dynamic(() => import("react-select"), {
  ssr: false, // Disable server-side rendering for this component
});
interface OptionTypeProps {
  options: FilterDropdownOption[];
  setFieldValue: (fieldName: string, value: any) => void;
  selectedOptions?: FilterDropdownOption | null;
  label: string;
  placeholder?: string;
  isRequired?: boolean;
  fieldName: string;
  isFullWidth: boolean;
  errorVal: any;
}
const SingleSelectDropdown = ({
  options,
  setFieldValue,
  selectedOptions,
  label,
  placeholder,
  isRequired,
  fieldName,
  isFullWidth,
  errorVal,
}: OptionTypeProps) => {
  // Handler with proper type annotations
  const handleChange = (option: any) => {
    setFieldValue(fieldName, option.value);
  };

  if (!selectedOptions) {
    return (
      <div className={isFullWidth ? "mb-4.5" : "w-full xl:w-1/2"}>
        <label className="mb-3 block text-sm font-medium text-black dark:text-white">
          {label} {isRequired && <span className="text-meta-1">*</span>}
        </label>

        <div className="relative">
          <img src="/spinner.gif" alt="loading" className="h-6 w-6" />
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={isFullWidth ? "mb-4.5" : "w-full xl:w-1/2"}>
        <label className="mb-3 block text-sm font-medium text-black dark:text-white">
          {label} {isRequired && <span className="text-meta-1">*</span>}
        </label>

        <div className="relative">
          {selectedOptions && (
            <Select
              options={options}
              placeholder={placeholder || "Select an option"}
              name={fieldName}
              defaultValue={selectedOptions}
              onChange={handleChange}
              styles={{
                control: (provided, state) => ({
                  ...provided,
                  height: "3rem",
                  borderColor: state.isFocused ? "#2563eb" : "#ccc",
                  ":hover": {
                    borderColor: "#ccc", // Adjust hover color as needed
                  },
                }),
              }}
            />
          )}
          {errorVal && <span className="text-red">{errorVal}</span>}
        </div>
      </div>
    </>
  );
};

export default SingleSelectDropdown;
