"use client";
import React, { useEffect, useState } from "react";
import IndexButton from "@/components/Buttons/IndexButton";
import SaveButton from "@/components/Buttons/SaveButton";
import ContentLoader from "@/components/ContentLoader";
import InputField from "@/components/FormElements/advancedFields/InputField";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { getExtenta, removeCredential, updateExtenta } from "@/services";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import SmContentLoader from "@/components/SmContentLoader";
import SwitchInput from "@/components/FormElements/switch/SwitchInput";
import { ExamAdd } from "@/types/interfaces/exam/examAdd";
import { examSchema } from "@/app/validation/examSchema";

const initialValues: ExamAdd = {
  title: "",
    code: "",
  status: true,
};

const ExamEdit = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [exam, setExam] = useState<ExamAdd | null>(null);
  const [statusVal, setStatusVal] = useState(null);

  const getExamData = async (id: number) => {
    setIsLoading(true);
    try {
      const result = await getExtenta(id || 0);
      const response = await result.json();
      const resData = response.data;

      if (response.statusCode == 401) {
        removeCredential();
        return router.push("/signin");
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        const { title,code, status } = resData;
        setExam({ title,code, status });
        setStatusVal(status);
        setIsLoading(false);
      } else {
        setIsLoading(false);
        toast.error(response.message);
      }

      // Handle successful login response
    } catch (error) {
      console.error("Exception:semester load:", error);
      toast.success("Exception:semester load: " + error);
      setIsLoading(false);
      // Handle login errors
    }
  };

  const parseBoolean = (str: string): boolean => {
    return str.toLowerCase() === "true";
  };

  useEffect(() => {
    getExamData(parseInt(params.id));
  }, [params.id]);

  const {
    values,
    errors,
    touched,
    handleBlur,
    setFieldValue,
    handleChange,
    handleSubmit,
  } = useFormik({
    initialValues: exam || initialValues,
    enableReinitialize: true,
    validationSchema: examSchema,
    onSubmit: async (values, action) => {
      setIsLoading(true);
      try {
        console.log("values===", values);
        const statusVal = parseBoolean(String(values.status));
        const newVal = { ...values, status: statusVal };
        const result = await updateExtenta(newVal, parseInt(params.id) || 0);
        const response = await result.json();
        console.log("response===", response);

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
        console.error("Exception submitting in university editForm form:", error);
        toast.error("Exception submitting in university editForm form:" + error);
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
                Edit Semester
              </h3>
              {/* index button */}
              <div className="flex flex-wrap gap-5 xl:gap-7.5">
                <IndexButton title="Go to semester" url="/extenta/semester" />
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

                  {statusVal != null ? (
                    <SwitchInput
                      label="Status"
                      fieldName="status"
                      defaultVal={String(values.status)}
                      setFieldValue={setFieldValue}
                    />
                  ) : (
                    <SmContentLoader />
                  )}

                </div>
              </div>

              {isLoading && (
                <div className="flex items-center justify-center">
                  <ContentLoader />
                </div>
              )}

              <SaveButton label="Update" />
              {/* </div> */}
            </form>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default ExamEdit;
