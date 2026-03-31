import React, { useRef } from "react";
import InputField from "../FormElements/InputField/InputField";
import "react-quill/dist/quill.snow.css"; // Include CSS for styling
import dynamic from "next/dynamic";

const ReactQuill = dynamic(() => import("react-quill"), {
    ssr: false, // This will only import ReactQuill on the client-side
    loading: () => <p>Loading...</p>, // Optional loading component
  });

interface EmailTemplateFormProps {
    register: any;
    errors: any;
    handleEditorChange: (value:string) => void;
    languageId: number;
    langName: string;
}

const EmailTemplateForm = ({register,errors,handleEditorChange,languageId,langName}:EmailTemplateFormProps) => {
  const quillRef = useRef(null);

  return (
    <>
      <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
        <InputField
          label={`Name ( In ${langName} )`}
          placeholder="Enter template name"
          isRequired={true}
          type="text"
          fieldName={`name[${languageId}][]`}
          register={register}
          errorVal={errors.name}
          isFullWidth={false}
        />
        <InputField
          label="Slug"
          placeholder="Enter slug"
          type="text"
          isRequired={true}
          fieldName={`slug[${languageId}][]`}
          register={register}
          errorVal={errors.slug}
          isFullWidth={false}
        />
        <InputField
          label={`Subject ( In ${langName} )`}
          placeholder="Enter subject"
          type="text"
          isRequired={true}
          fieldName={`subject[${languageId}][]`}
          register={register}
          errorVal={errors.subject}
          isFullWidth={false}
        />
      </div>

      <div className="mb-3 w-full">
        <label className="mb-3 block text-sm font-medium text-black dark:text-white">
        {`Content ( In ${langName} )`} <span className="text-meta-1">*</span>
        </label>

        <ReactQuill
          theme="snow"
          onChange={handleEditorChange}
          modules={{
            toolbar: [
              [{ header: [1, 2, false] }],
              ["bold", "italic", "underline"],
              [{ list: "ordered" }, { list: "bullet" }],
              ["link", "image"], // Customize toolbar as needed
            ],
          }}
        />
        {errors.content && <p className="error">{errors.content.message}</p>}
      </div>

    </>
  );
};

export default EmailTemplateForm;
