"use client";
import {
  EmailTemplateSchemaType,
  emailTemplateSchema,
} from "@/app/validation/emailTemplateSchema";
import IndexButton from "@/components/Buttons/IndexButton";
import SaveButton from "@/components/Buttons/SaveButton";
import ContentLoader from "@/components/ContentLoader";
import ArrayInputField from "@/components/FormElements/InputField/ArrayInputField";
import InputField from "@/components/FormElements/InputField/InputField";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import LanguageTab from "@/components/Tabs/LanguageTab";
import EmailTemplateUpdateHook from "@/hooks/emailTemplate/emailTemplateUpdateHook";
import { removeCredential } from "@/services/authServices";
import { updateEmailTemplate } from "@/services/emailTemplateService";
import { EmailTemplate } from "@/types/interfaces/emailTemplate/emailTemplate";
import { yupResolver } from "@hookform/resolvers/yup";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import "react-quill/dist/quill.snow.css"; // Include CSS for styling

const ReactQuill = dynamic(() => import("react-quill"), {
  ssr: false, // This will only import ReactQuill on the client-side
  loading: () => <p>Loading...</p>, // Optional loading component
});


const EditEmailTemplate = ({ params }: { params: { id: string } }) => {
  const [formReady, setFormReady] = useState(false);
  const router = useRouter();
  const quillRef = useRef(null);
  const [mainSlug,setMainSlug]=useState<string>("");
  const { templates, isLoading, setIsLoading, activeLang, activeTab, setActiveTab,id } = EmailTemplateUpdateHook({
    id: params.id,
  });

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm({
    resolver: yupResolver(emailTemplateSchema)
  });

  useFieldArray({
    control,
    name: "entries",
  });

  useEffect(() => {
    if (templates && templates.length > 0) {
      const tempArr: EmailTemplate[]=[];
      let tempNotFound = false;
      setMainSlug(templates[0].slug);
      activeLang.forEach(lang => {
        templates.forEach((element) => {
          if (lang.id === element.languageId) {
            tempArr.push(element);
            tempNotFound=false;
          }else{
            tempNotFound=true;
          }
        });

        if(tempNotFound==true){
          tempArr.push({ name: "", slug: "", subject: "", content: "", languageId: 0});
        }  
      });
      reset({ entries: tempArr });
      console.log("new template arr==", tempArr);
  }
  }, [templates, reset]);

  const onSubmit = async (data: EmailTemplateSchemaType) => {
    setIsLoading(true);
    try {
      console.log("data info===", data);
      const submitData = data.entries;
      console.log("data info entires===", submitData);
      const result = await updateEmailTemplate(submitData, params.id);
      setIsLoading(false);
      const response = await result.json();

      // check if the user is not authorized
      if (response.statusCode == 401) {
        removeCredential();
        return router.push("/signin");
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        console.log("response==", response);
        toast.success(response.message);
        return router.push("/email-template");
      } else {
        toast.error(response.message);
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Error submitting form:" + error);
      return;
      // Handle login errors
    }
  };

  const handleEditorChange = (value: string, index: number) => {
    setValue(`entries.${index}.content`, value);
  };

  return (
    <DefaultLayout>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <div className="flex flex-col gap-9">
          {/* <!-- Contact Form --> */}
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <div className="flex-column flex flex-wrap items-center justify-between border-b border-stroke px-6.5 py-5 dark:border-strokedark md:flex-row">
              <h3 className="font-medium text-black dark:text-white">
                Edit Email Template
              </h3>
              {/* index button */}
              <div className="flex flex-wrap gap-5 xl:gap-7.5">
                <IndexButton
                  title="Go to email templates"
                  url="/email-template"
                />
              </div>
              {/* button end */}
            </div>
            {templates && templates.length > 0 ? (
              <>
               <LanguageTab
               activeTab={activeTab}
               setActiveTab={setActiveTab}
               activeLanguageList={activeLang}
             />
              <form onSubmit={handleSubmit(onSubmit)}>
              <div className="p-4">
                {
                  // tabs
                  
                  activeLang.map(
                    (language, index) =>
                      activeTab === language.code && (
                        <div className="p-6.5" key={index}>
                          <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                            <input {...register(`entries.${index}.languageId`)} value={language.id} type="hidden" />
                            <input {...register(`entries.${index}.slug`)} value={mainSlug} type="hidden" />
                            
                            <ArrayInputField
                              label={`Name ( In ${language.name} )`}
                              placeholder="Enter template name"
                              isRequired={true}
                              fieldName={'name'}
                              register={register}
                              registerVal={`entries.${index}.name`}
                              errorVal={errors.entries?.[index]?.name}
                              isFullWidth={false}
                            />
                           
                            <ArrayInputField
                              label={`Subject ( In ${language.name} )`}
                              placeholder="Enter subject"
                              isRequired={true}
                              fieldName={`subject`}
                              register={register}
                              registerVal={`entries.${index}.subject`}
                              errorVal={errors.entries?.[index]?.subject}
                              isFullWidth={false}
                             
                            />
                          </div>

                          <div className="mb-3 w-full">
                            <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                              {`Content ( In ${language.name} )`}{" "}
                              <span className="text-meta-1">*</span>
                            </label>

                            <ReactQuill
                              theme="snow"
                              onChange={(value) => handleEditorChange(value, index)}
                              value={templates?.[index]?.content} // Access the 'content' property using optional chaining
                              modules={{
                                toolbar: [
                                  [{ header: [1, 2, false] }],
                                  ["bold", "italic", "underline"],
                                  [{ list: "ordered" }, { list: "bullet" }],
                                  ["link", "image"], // Customize toolbar as needed
                                ],
                              }}
                            />
                          {errors.entries?.[index]?.content && <span className="text-red">{errors.entries?.[index]?.content?.message}</span>}
                          </div>
                        </div>
                      ),
                  )
                }
              </div>

              <div className="mb-4 ml-10 mr-10">
                {isLoading && (
                  <div className="flex items-center justify-center">
                    <ContentLoader />
                  </div>
                )}
                <SaveButton label="Save" />
              </div>

              </form>
              </>
            ) : (
              <div className="flex items-center justify-center">
                {isLoading ? (
                  <ContentLoader />
                ) : (
                  <p className="py-4">Data not found</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default EditEmailTemplate;
