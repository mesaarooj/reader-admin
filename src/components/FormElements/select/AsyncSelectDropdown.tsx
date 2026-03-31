import { FilterDropdownOption } from "@/types/interfaces/Filter/filterDropdownOption";
import dynamic from "next/dynamic";

const AsyncSelect = dynamic(() => import('react-select/async'), {
  ssr: false,
});

interface OptionTypeProps {
  selectedOption: FilterDropdownOption | null;
  setSelectedOption: (selectedOption: FilterDropdownOption) => void;
  getOptions: (param:string) => Promise<FilterDropdownOption[]>;
  setFieldValue:any;
  isLoading?: boolean;
  label: string | null;
  placeholder?: string;
  isRequired?: boolean;
  isFullWidth: boolean;
  errorVal: any;
  fieldName: string;
}
const AsyncSelectDropdown = ({
  selectedOption,
  setSelectedOption,
  getOptions,
  setFieldValue,
  isLoading,
  label,
  placeholder,
  isRequired,
  isFullWidth,
  errorVal,
  fieldName
}: OptionTypeProps) => {
    const handleChange = (options: any) => {
      console.log("Selected Options:", options);
      setSelectedOption(options);
      setFieldValue(fieldName,options?.value);
  };

  return (
    <>
      <div className={isFullWidth ? "" : "w-full xl:w-1/2"}>
        { 
        label && <label className="mb-3 block text-sm font-medium text-black dark:text-white">
          {label} {isRequired && <span className="text-meta-1">*</span>}
        </label>
        }

        <div className="relative">
          <AsyncSelect
            defaultOptions
            value={selectedOption} 
            loadOptions={getOptions}
            placeholder={placeholder || "Type to search..."}
            onChange={handleChange}
            isClearable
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

export default AsyncSelectDropdown;
