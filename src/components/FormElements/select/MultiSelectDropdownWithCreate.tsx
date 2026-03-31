import SmContentLoader from "@/components/SmContentLoader";
import { FilterDropdownOption } from "@/types/interfaces/Filter/filterDropdownOption";
import dynamic from "next/dynamic";

const AsyncCreatableSelect = dynamic(
  () => import("react-select/async-creatable"),
  {
    ssr: false, // Disable server-side rendering for this component
  },
);

interface OptionTypeProps {
  selectedOptions: FilterDropdownOption[];
  setSelectedOptions: (options: FilterDropdownOption[]) => void;
  getOptions: (inputValue: string) => Promise<FilterDropdownOption[]>;
  optionCreate: (value: string) => Promise<FilterDropdownOption>;
  isLoading: boolean;
  label: string;
  setFieldValue: (fieldName: string, value: any) => void;
  placeholder?: string;
  isRequired?: boolean;
  fieldName: string;
  isFullWidth: boolean;
  errorVal: any;
  defaultValue?:any;
}
const MultiSelectDropdownWithCreate = ({
  selectedOptions,
  setSelectedOptions,
  getOptions,
  optionCreate,
  isLoading,
  label,
  setFieldValue,
  placeholder,
  isRequired,
  fieldName,
  isFullWidth,
  errorVal,
  defaultValue
}: OptionTypeProps) => {
  const handleChange = (selectedOptions: any) => {
    const values = selectedOptions.map((option: any) => option.value);
    setSelectedOptions(selectedOptions);
    setFieldValue(fieldName, values);
  };

  const handleCreate = async (inputValue: string) => {
    try {
      const newOption = await optionCreate(inputValue);
      setSelectedOptions([newOption, ...selectedOptions]);
    } catch (error) {
      console.error("Error creating new option:", error);
    }
  };

  return (
    <>
      <div className={isFullWidth ? "mb-4.5" : "w-full xl:w-1/2"}>
        <label className="mb-3 block text-sm font-medium text-black dark:text-white">
          {label} {isRequired && <span className="text-meta-1">*</span>}
        </label>

        <div className="relative">
          <AsyncCreatableSelect
            isMulti
            isSearchable
            defaultOptions={selectedOptions}
            loadOptions={getOptions}
            placeholder={placeholder || ""}
            onChange={handleChange}
            onCreateOption={handleCreate}
            value={selectedOptions}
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
          {isLoading && <SmContentLoader />}
          {errorVal && <span className="text-red">{errorVal}</span>}
        </div>
      </div>
    </>
  );
};

export default MultiSelectDropdownWithCreate;
