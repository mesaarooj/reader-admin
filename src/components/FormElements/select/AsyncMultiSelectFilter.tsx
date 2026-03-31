import SmContentLoader from "@/components/SmContentLoader";
import { FilterDropdownOption } from "@/types/interfaces/Filter/filterDropdownOption";
import dynamic from "next/dynamic";

const AsyncSelect = dynamic(() => import('react-select/async'), {
  ssr: false,
});

interface OptionTypeProps {
  selectedOptions: FilterDropdownOption[];
  setSelectedOptions: (selectedOptions: FilterDropdownOption[]) => void;
  getOptions: (inputValue: string) => void;
  isLoading: boolean;
  label: string | null;
  placeholder?: string;
  isRequired?: boolean;
  isFullWidth: boolean;
  errorVal: any;
}
const AsyncMultiSelectFilter = ({
  selectedOptions,
  setSelectedOptions,
  getOptions,
  isLoading,
  label,
  placeholder,
  isRequired,
  isFullWidth,
  errorVal,
}: OptionTypeProps) => {
    const handleChange = (selectedOptions: any) => {
      // const values = selectedOptions.map((option: any) => option.value);
      setSelectedOptions(selectedOptions);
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
            isMulti
            cacheOptions
            defaultOptions 
            loadOptions={getOptions} 
            placeholder={placeholder || ""}
            onChange={handleChange}
            value={selectedOptions}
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
          
          { isLoading && <SmContentLoader /> }

          {errorVal && <span className="text-red">{errorVal}</span>}
        </div>
      </div>
    </>
  );
};

export default AsyncMultiSelectFilter;
