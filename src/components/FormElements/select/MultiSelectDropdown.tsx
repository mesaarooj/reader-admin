import { FilterDropdownOption } from "@/types/interfaces/Filter/filterDropdownOption";
import CreatableSelect from 'react-select/creatable';

interface OptionTypeProps {
  options: FilterDropdownOption[];
  setOptions: (options: FilterDropdownOption[]) => void;
  label: string;
  setFieldValue: (fieldName: string, value: any) => void;
  placeholder?: string;
  isRequired?: boolean;
  fieldName: string;
  isFullWidth: boolean;
  errorVal: any;
}
const MultiSelectDropdown = ({
  options,
  setOptions,
  label,
  setFieldValue,
  placeholder,
  isRequired,
  fieldName,
  isFullWidth,
  errorVal,
}: OptionTypeProps) => {
    const handleChange = (selectedOptions: any) => {
      const values = selectedOptions.map((option: any) => option.value);
      setFieldValue(fieldName,values);
  };

  return (
    <>
      <div className={isFullWidth ? "mb-4.5" : "w-full xl:w-1/2"}>
        <label className="mb-3 block text-sm font-medium text-black dark:text-white">
          {label} {isRequired && <span className="text-meta-1">*</span>}
        </label>

        <div className="relative">
          <CreatableSelect 
            isMulti 
            options={options} 
            placeholder={placeholder || ""}
            onChange={handleChange}
            styles={{
            control: (provided, state) => ({
                ...provided,
                height: '3rem',
                borderColor: state.isFocused ? '#2563eb' : '#ccc',
                ':hover': {
                borderColor: '#ccc', // Adjust hover color as needed
                },
            }),
          }}
          />
          {errorVal && <span className="text-red">{errorVal}</span>}
        </div>
      </div>
    </>
  );
};

export default MultiSelectDropdown;
