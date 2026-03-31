"use client";
import React from "react";
import IndexButton from "@/components/Buttons/IndexButton";
import SaveButton from "@/components/Buttons/SaveButton";
import ContentLoader from "@/components/ContentLoader";
import InputField from "@/components/FormElements/advancedFields/InputField";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { removeCredential, storeExtenta } from "@/services";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import SwitchInput from "@/components/FormElements/switch/SwitchInput";
import { examSchema } from "@/app/validation/examSchema";
import { ExamAdd } from "@/types/interfaces/exam/examAdd";

const initialValues: ExamAdd = {
  title: "",
  code: "",
  status: true,
};

const ExamAddForm = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);

  const {
    values,
    errors,
    touched,
    setFieldValue,
    handleBlur,
    handleChange,
    handleSubmit,
  } = useFormik({
    initialValues,
    validationSchema: examSchema,
    onSubmit: async (values, action) => {
      setIsLoading(true);
      try {
        const result = await storeExtenta(values);
        const response = await result.json();
        // check if the user is not authorized
        if (response.statusCode == 401) {
          removeCredential();
          return router.push("/signin");
        }

        if (result.status == 200 || result.status == 201) {
          action.resetForm();
          toast.success(response.message);
          setIsLoading(false);
          return router.push("/extenta/exam");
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

        // Handle successful login response
      } catch (error) {
        console.error("Exception submitting in exam addForm form:", error);
        toast.error("Exception submitting in exam addForm form:" + error);
        setIsLoading(false);
        return;
        // Handle login errors
      }
    },
  });

  return (
    <DefaultLayout>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <div className="flex flex-col gap-9">
          {/* <!-- Contact Form --> */}
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <div className="flex-column flex flex-wrap items-center justify-between border-b border-stroke px-6.5 py-5 dark:border-strokedark md:flex-row">
              <h3 className="font-medium text-black dark:text-white">
                Add Exam
              </h3>
              {/* index button */}
              <div className="flex flex-wrap gap-5 xl:gap-7.5">
                <IndexButton title="Go to semesters" url="/extenta/exam" />
              </div>
              {/* button end */}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="p-6.5">
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <InputField
                    label="Title"
                    placeholder="Enter title"
                    isRequired={true}
                    fieldName="title"
                    errorVal={errors.title && touched.title ? errors.title : ""}
                    isFullWidth={false}
                    value={values.title}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />

                  <InputField
                    label="Code"
                    placeholder="Enter code"
                    isRequired={true}
                    fieldName="code"
                    errorVal={errors.code && touched.code ? errors.code : ""}
                    isFullWidth={false}
                    value={values.code}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />

                  <SwitchInput
                    label="Status"
                    fieldName="status"
                    defaultVal={String(values.status)}
                    setFieldValue={setFieldValue}
                  />
                </div>
              </div>

              {isLoading && (
                <div className="flex items-center justify-center">
                  <ContentLoader />
                </div>
              )}
              <SaveButton label="Save" />
              {/* </div> */}
            </form>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default ExamAddForm;
