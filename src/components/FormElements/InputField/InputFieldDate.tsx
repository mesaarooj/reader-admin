import React, { useEffect, useRef, useState } from "react";
import flatpickr from "flatpickr";
interface InputProps {
  label: string;
  placeholder?: string;
  isRequired?: boolean;
  fieldName: string;
  setFieldValue: (fieldName: string, value: any) => void;
  isFullWidth: boolean;
  errorVal:string,
  value:any,
  onChange:any;
  onBlur?:any;
  type?:string;
}
const InputFieldDate = ({
  label,
  placeholder,
  isRequired=false,
  fieldName,
  setFieldValue,
  isFullWidth,
  errorVal,
  value,
  onChange,
  onBlur,
  type='text'
}: InputProps) => {

  const [date, setDate] = useState<string | null>(null);
  const flatpickrRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    // Init flatpickr
    if (!flatpickrRef.current) return;
    flatpickr(flatpickrRef.current, {
      mode: "single",
      static: true,
      monthSelectorType: "static",
      onChange: (selectedDates) => {
        if (selectedDates[0]) {
          const localDate = new Date(selectedDates[0].getTime() - selectedDates[0].getTimezoneOffset() * 60000);
          const formattedDate = localDate.toISOString().substring(0, 10).replace(/-/g, '-');
          setDate(formattedDate as any);
          console.log('selectedDates[0]==',formattedDate);
          setFieldValue(fieldName, formattedDate);
        }
      },
      dateFormat: "Y-m-d",
      enableTime: false,
      allowInput: true,
      prevArrow:
        '<svg className="fill-current" width="7" height="11" viewBox="0 0 7 11"><path d="M5.4 10.8l1.4-1.4-4-4 4-4L5.4 0 0 5.4z" /></svg>',
      nextArrow:
        '<svg className="fill-current" width="7" height="11" viewBox="0 0 7 11"><path d="M1.4 10.8L0 9.4l4-4-4-4L1.4 0l5.4 5.4z" /></svg>',
    });
  }, [setFieldValue, fieldName]);

  return (
    <div className={isFullWidth ? "mb-4.5" : "w-full xl:w-1/2"}>
      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
        {label} {isRequired && <span className="text-meta-1">*</span>}
      </label>

      <div className="relative">
        <input
        autoComplete="off"
          ref={flatpickrRef}
          type={type}
          name={fieldName}
          placeholder={placeholder || ""}
          className="w-full form-datepicker rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
          value={value || ""}
          onChange={onChange}
          onBlur={onBlur}
          data-class="flatpickr-right"
        />

      {errorVal && <span className="text-red">{errorVal}</span>}
      </div>
    </div>
  );
};

export default InputFieldDate;
