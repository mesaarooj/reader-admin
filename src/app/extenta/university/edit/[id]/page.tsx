"use client";
import React, { useEffect, useState } from "react";
import { authorSchema } from "@/app/validation/authorSchema";
import IndexButton from "@/components/Buttons/IndexButton";
import SaveButton from "@/components/Buttons/SaveButton";
import ContentLoader from "@/components/ContentLoader";
import InputField from "@/components/FormElements/advancedFields/InputField";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { getUniversity, removeCredential, updateUniversity } from "@/services";
import { Author } from "@/types/interfaces/author/author";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import SmContentLoader from "@/components/SmContentLoader";
import SwitchInput from "@/components/FormElements/switch/SwitchInput";
import { University } from "@/types/interfaces/university/university";

const initialValues: Author = {
  name: "",
  status: true,
};

const SemesterEdit = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [university, setUniversity] = useState<University | null>(null);
  const [statusVal, setStatusVal] = useState(null);

  const getUniversityData = async (id: number) => {
    setIsLoading(true);
    try {
      const result = await getUniversity(id || 0);
      const response = await result.json();
      const resData = response.data;

      if (response.statusCode == 401) {
        removeCredential();
        return router.push("/signin");
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        const { name, status } = resData;
        setUniversity({ name, status });
        setStatusVal(status);
        setIsLoading(false);
      } else {
        setIsLoading(false);
        toast.error(response.message);
      }

      // Handle successful login response
    } catch (error) {
      console.error("Exception:university load:", error);
      toast.success("Exception:university load: " + error);
      setIsLoading(false);
      // Handle login errors
    }
  };

  const parseBoolean = (str: string): boolean => {
    return str.toLowerCase() === "true";
  };

  useEffect(() => {
    getUniversityData(parseInt(params.id));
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
    initialValues: university || initialValues,
    enableReinitialize: true,
    validationSchema: authorSchema,
    onSubmit: async (values, action) => {
      setIsLoading(true);
      try {
        const statusVal = parseBoolean(String(values.status));
        const newVal = { ...values, status: statusVal };
        const result = await updateUniversity(newVal, parseInt(params.id) || 0);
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
          return router.push("/extenta/university");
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
                Edit University
              </h3>
              {/* index button */}
              <div className="flex flex-wrap gap-5 xl:gap-7.5">
                <IndexButton title="Go to universities" url="/extenta/university" />
              </div>
              {/* button end */}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="p-6.5">
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <InputField
                    label="Name"
                    placeholder="Enter name"
                    isRequired={true}
                    fieldName="name"
                    errorVal={errors.name && touched.name ? errors.name : ""}
                    isFullWidth={false}
                    value={values.name}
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

export default SemesterEdit;
