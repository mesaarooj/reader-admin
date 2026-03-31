// components/TextEditor.tsx
import React, { useEffect,useState } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill/dist/quill.snow.css';  // Import quill styles

interface InputProps {
    label: string;
    isRequired?: boolean;
    register:any,
    errorVal:any,
    setValue:(value:string)=>void
  }

// Since react-quill relies on the window object, we must dynamically import it
// to prevent server-side rendering issues.
const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
  loading: () => <p>Loading...</p>,
});

const TextEditor= ({label,isRequired,setValue,errorVal,register}:InputProps) => {
    const [editorValue, setEditorValue] = useState('');
    const handleEditorChange = (value:string) => {
        setEditorValue(value);
        setValue(value); // Pass updated value to parent component
      };

      useEffect(() => {
        register('content');  // Include validation rules as necessary
      }, [register]);

    const modules = {
        toolbar: [
        [{ header: [1, 2, false] }],
        ['bold', 'italic', 'underline'],
        [{ list: 'ordered' }, { list: 'bullet' }],
        ['link', 'image'] // Toolbar options (customize as needed)
        ],
    };

  return (
    <div className="w-full mb-3">
      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
        {label} {isRequired && <span className="text-meta-1">*</span>}
      </label>

      <ReactQuill theme="snow" value={editorValue} onChange={handleEditorChange} modules={modules} className="w-full" />
        {errorVal && <span className="text-red">{errorVal?.message}</span>}

    </div>    
  );
};

export default TextEditor;
