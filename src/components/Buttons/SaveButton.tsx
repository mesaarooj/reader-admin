import React from 'react'
interface LabelProps{
    label:string;
}

const SaveButton = ({label}:LabelProps) => {
  return (
    <button type='submit' className="flex w-full justify-center rounded bg-primary p-3 font-medium text-gray hover:bg-opacity-90">
        {label}
    </button>
  )
}

export default SaveButton