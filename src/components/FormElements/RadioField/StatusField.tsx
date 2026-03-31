import React, { useEffect, useState } from "react";

interface InputProps {
  fieldName: string;
  defaultVal: boolean;
  errorVal: any;
  setFieldValue?: (fieldName: string, value: any) => void;
  onChange:any
}

const StatusField = ({
  fieldName,
  defaultVal,
  errorVal,
  setFieldValue,
  onChange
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
            onChange={onChange}
            className="text-blue-600 focus:ring-blue-500"
            defaultChecked={defaultVal?true:false}
          />
          <span className="ml-2">Active</span>
        </label>

        <label className="flex items-center">
          <input
            type="radio"
            name={fieldName}
            value="false"
            onChange={onChange}
            defaultChecked={!defaultVal?true:false}
            className="text-blue-600 focus:ring-blue-500"
          />
          <span className="ml-2">Inactive</span>
        </label>
      </div>
      {errorVal && <span className="text-red">{errorVal?.message}</span>}
    </>
  );
};

export default StatusField;
