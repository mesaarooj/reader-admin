import React, { useEffect, useState } from "react";

interface SwitchInputProps {
    label:string,
    fieldName:string,
    defaultVal:string,
    setFieldValue?:any,
    handleStatus?:any,
    uniqueKey?:string | null
    id?:number
}
const SwitchInput = ({label,fieldName,defaultVal,handleStatus,id,uniqueKey,setFieldValue}:SwitchInputProps) => {
  const [enabled, setEnabled] = useState<boolean>(defaultVal == "true");
  const handleChange=(e:any)=>{
    const isChecked = e.target.checked;
    setEnabled(isChecked); // Update local state
    setFieldValue && setFieldValue(fieldName, isChecked); // Propagate changes up
    if(handleStatus){
      if(uniqueKey){
        console.log('in this');
        handleStatus(uniqueKey, isChecked);
      }else{
        handleStatus(id, isChecked);
      }
    }
  }
  
  useEffect(() => {
    setEnabled(defaultVal === "true");
}, [defaultVal]);

  return (
    <div>
      {label!='' && <label className="mb-3 block text-sm font-medium text-black dark:text-white">{label}</label>}
    
      <label className="flex cursor-pointer items-center" htmlFor={"toggle"+id}>
     
      <div className="relative mt-3">
        <input
        id={"toggle"+id} 
        type="checkbox" 
        defaultValue={defaultVal}
        name={fieldName}
        checked={enabled} 
        className="peer sr-only"
        onChange={handleChange} 
        />
        <div className="block h-8 w-14 rounded-full bg-meta-9 dark:bg-[#5A616B]"></div>
          <div
            className={`absolute left-1 top-1 h-6 w-6 rounded-full bg-white transition ${
              enabled && "!right-1 !translate-x-full !bg-primary dark:!bg-white"
            }`}
          ></div>
        </div>
      </label>
    </div>
  );
};

export default SwitchInput;
