"use client";
import React, { useEffect, useState } from "react";
import IndexButton from "@/components/Buttons/IndexButton";
import SaveButton from "@/components/Buttons/SaveButton";
import ContentLoader from "@/components/ContentLoader";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import {
  removeCredential,
  updateMission,
} from "@/services";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { MissionAdd } from "@/types/interfaces/mission/missionAdd";
import dynamic from "next/dynamic";
import SmContentLoader from "@/components/SmContentLoader";
import "react-quill/dist/quill.snow.css";
import ImageUploadField from "@/components/FormElements/fileUpload/ImageUploadField";
import { missionSchema } from "@/app/validation/missionSchema";
import InputField from "@/components/FormElements/advancedFields/InputField";
import MissionEditHook from "@/hooks/mission/missionEditHook";

const ReactQuill = dynamic(() => import("react-quill"), {
  ssr: false, // This will only import ReactQuill on the client-side
  loading: () => <SmContentLoader />, // Optional loading component
});

const MissionEditForm = ({ params }: { params: { key: string } }) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(0);
  const {isLoading,setIsLoading,missions,activeLang,initialValues}=MissionEditHook(params.key);
  const [defaultVal,setDefaultVal]=useState<MissionAdd>(initialValues);
  
  const formik= useFormik({
    initialValues:defaultVal,
    validationSchema: missionSchema,
    onSubmit: async (values, actions) => {
      setIsLoading(true);
      console.log('values==',values);
      const formData=new FormData();
      try {
        if(values.missions.length > 0){
          values.missions.forEach((mission,index)=>{
            formData.append(`missions[${activeLang[index].id}][title]`,mission.title);
            formData.append(`missions[${activeLang[index].id}][image]`,mission.image || '');
            formData.append(`missions[${activeLang[index].id}][description]`,mission.description);
            formData.append(`missions[${activeLang[index].id}][language]`,activeLang[index].id?.toString() || ''); 
          })
        }
        const result = await updateMission(formData,params.key);
        const response = await result.json();

        setIsLoading(false);

        if (response.statusCode == 401) {
          removeCredential();
          return router.push("/signin");
        }

        if (result.status == 200 || result.status == 201) {
          actions.resetForm();
          toast.success(response.message);
          setIsLoading(false);
          return router.push("/pages/mission");
        } else {
          if (response.statusCode == 400) {
            const mesg = Object.values(response.message).join(" ");
            toast.error(mesg);
            setIsLoading(false);
            return;
          } else {
            toast.error(response.message);
            setIsLoading(false);
            return;
          }
        }
      } catch (error) {
        console.error("Exception submitting in mission addForm form:", error);
        toast.error("Exception submitting in mission addForm form:" + error);
        setIsLoading(false);
        return;
      }
    },
  });

  const {
    values,
    setValues,
    errors,
    touched,
    setFieldValue,
    validateForm,
    handleBlur,
    handleChange,
    handleSubmit,
  } =formik;

  const handleEditorChange = async (value: string, index: number,setFieldValue:Function,validateForm:Function) => {
    setFieldValue(`missions[${index}].description`, value);
    await validateForm();
  };

  useEffect(() => {
    if(missions){
        setDefaultVal(missions);
        setValues(missions);
    }
  }, [missions]);

  return (
    <DefaultLayout>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <div className="flex flex-col gap-9">
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <div className="flex-column flex flex-wrap items-center justify-between border-b border-stroke px-6.5 py-5 dark:border-strokedark md:flex-row">
              <h3 className="font-medium text-black dark:text-white">
                Edit Mission
              </h3>
              <div className="flex flex-wrap gap-5 xl:gap-7.5">
                <IndexButton title="Go to authors" url="/pages/mission" />
              </div>
            </div>

            <div className="container mx-auto p-4">
              {/* tab header */}
              <div className="-mb-px flex flex-wrap border-b border-slate-300">
                {activeLang.map((tab, index) => (
                  <button
                    key={index}
                    className={`flex-1 border-b-2 py-2 text-center ${
                      activeTab === index
                        ? "border-blue-500 text-blue-500"
                        : "text-gray-500 border-transparent hover:text-blue-500"
                    }`}
                    onClick={() => setActiveTab(index)}
                  >
                    {tab.name}
                  </button>
                ))}
              </div>
              {/* end tab header */}

              {/* tab content */}
              <div className="p-4">
                <form onSubmit={handleSubmit}>
                  {activeLang.map((lang, index) => (
                    <div
                      key={index}
                      className={`${activeTab === index ? "block" : "hidden"}`}
                    >
                      
                      <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                        <InputField
                          label="Title"
                          placeholder="Enter title"
                          isRequired={true}
                          fieldName={`missions.${index}.title`}
                          errorVal={''}
                          isFullWidth={false}
                          value={values.missions[index]?.title}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        />                       
                      </div>

                      <div className="mb-4.5 flex w-full gap-6 xl:flex-col">
                        <label className="block text-sm font-medium text-black dark:text-white">
                          Description <span className="text-meta-1">*</span>
                        </label>
                        <ReactQuill
                          theme="snow"
                          value={values.missions[index]?.description}
                          onChange={(value) => handleEditorChange(value, index,setFieldValue,validateForm)}
                          modules={{
                            toolbar: [
                              [{ header: [1, 2, false] }],
                              ["bold", "italic", "underline"],
                              [{ list: "ordered" }, { list: "bullet" }],
                              ["link", "image"],
                            ],
                          }}
                        />
                       
                      </div>

                      <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                        <ImageUploadField
                          setFieldValue={setFieldValue}
                          fieldName={`missions.${index}.image`}
                          key={index + 1}
                          coverUrl={values.missions[index]?.image_path}
                        />
                      </div>

                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex items-center justify-center">
                      <ContentLoader />
                    </div>
                  )}
                  {errors!=undefined && errors.missions && typeof errors.missions !== 'string' && 
                  errors.missions.map((error, index) =>{
                    return <span key={index+1} className="text-red">{error && typeof error!='string' && error.description!=undefined && error.description}</span>;
                  })}
                  <SaveButton label="Save" />
                </form>
              </div>
              {/* end tab content */}

            </div>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default MissionEditForm;
