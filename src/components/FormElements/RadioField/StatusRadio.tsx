import React from "react";

interface InputProps {
  fieldName: string;
  defaultVal: boolean;
  register: any;
  errorVal: any;
}

const StatusRadio = ({
  fieldName,
  defaultVal,
  register,
  errorVal,
}: InputProps) => {

  return (
    <>
      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
        Status
      </label>
      <div className="mb-5 flex items-center space-x-4">
        <label className="flex items-center">
          <input
            type="radio"
            name={fieldName}
            value="true"
            {...register(fieldName)}
            className="text-blue-600 focus:ring-blue-500"
            defaultChecked={defaultVal === true}
          />
          <span className="ml-2">Active</span>
        </label>
        <label className="flex items-center">
          <input
            type="radio"
            name={fieldName}
            {...register(fieldName)}
            value="false"
            defaultChecked={defaultVal === false}
            className="text-blue-600 focus:ring-blue-500"
          />
          <span className="ml-2">Inactive</span>
        </label>
      </div>
      {errorVal && <span className="text-red">{errorVal?.message}</span>}
    </>
  );
};

export default StatusRadio;
