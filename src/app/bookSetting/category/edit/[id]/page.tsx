"use client";
import React, { useEffect, useState } from "react";
import IndexButton from "@/components/Buttons/IndexButton";
import SaveButton from "@/components/Buttons/SaveButton";
import ContentLoader from "@/components/ContentLoader";
import InputField from "@/components/FormElements/advancedFields/InputField";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { getCategory, getParentCategoryList, removeCredential,updateCategory } from "@/services";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import SmContentLoader from "@/components/SmContentLoader";
import SwitchInput from "@/components/FormElements/switch/SwitchInput";
import { Category } from "@/types/interfaces/category/category";
import { categorySchema } from "@/app/validation/categorySchema";
import AsyncSelectDropdown from "@/components/FormElements/select/AsyncSelectDropdown";
import { FilterDropdownOption } from "@/types/interfaces/Filter/filterDropdownOption";

const initialValues: Category = {
  name: "",
  status: true,
};

const CategoryEdit = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [category, setCategory] = useState<Category | null>(null);
  const [statusVal, setStatusVal] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState<FilterDropdownOption | null>(null);

  const getCategoryData = async (id: number) => {
    setIsLoading(true);
    try {
      const result = await getCategory(id || 0);
      setIsLoading(false);
      const response = await result.json();
      const resData = response.data;

      if (response.statusCode == 401) {
        removeCredential();
        return router.push("/signin");
      }

      if (result.status == 200 || result.status == 201) {
        setIsLoading(false);
        const { name, status } = resData;
        setCategory({ name, status });
        if(resData.parent_id){
          setSelectedOptions({ value: resData.parent_id, label: resData.parent.name });
        }
        setStatusVal(status);
      } else {
        toast.error(response.message);
      }

      // Handle successful login response
    } catch (error) {
      console.error("Exception:category load:", error);
      toast.success("Exception:category load: " + error);
      // Handle login errors
    }
  };

  const fetchParentCategories= async (searchParam:string):Promise<FilterDropdownOption[]> => {
    try {
      if(searchParam.length<3){
        return [];
      }
      const result = await getParentCategoryList('?query='+searchParam);
      setIsLoading(false);
      const response = await result.json();
      const resData = response.data;

      // check if the user is not authorized
      if(response.statusCode==401){
        removeCredential();
        return [];
      }

      if (result.status == 200 || result.status == 201) {
        const newOptions= resData.map((item: any) => ({ value: item.id,label: item.name }));
        return newOptions;
      } else {
        return [];
      }

      // Handle successful login response
    } catch (error) {
      console.log('Exception:category load:',error);
      return [];
    }
  };

  const parseBoolean = (str: string): boolean => {
    return str.toLowerCase() === "true";
  };

  useEffect(() => {
    getCategoryData(parseInt(params.id));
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
    initialValues: category || initialValues,
    enableReinitialize: true,
    validationSchema: categorySchema,
    onSubmit: async (values, action) => {
      setIsLoading(true);
      try {
        const statusVal = parseBoolean(String(values.status));
        const newVal = { ...values, status: statusVal };
        console.log("values:", newVal);
        const result = await updateCategory(newVal, parseInt(params.id) || 0);
        const response = await result.json();

        setIsLoading(false);

        // check if the user is not authorized
        if (response.statusCode == 401) {
          removeCredential();
          return router.push("/signin");
        }

        if (result.status == 200 || result.status == 201) {
          action.resetForm();
          toast.success(response.message);
          return router.push("/bookSetting/category");
        } else {
          if (response.statusCode == 400) {
            const mesg = Object.values(response.message).join(" ");
            toast.error(mesg);
            return;
          } else {
            toast.error(response.message);
            return;
          }
        }

        // Handle successful login response
      } catch (error) {
        console.error("Exception submitting in category editForm form:", error);
        toast.error("Exception submitting in category editForm form:" + error);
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
                Edit Category
              </h3>
              {/* index button */}
              <div className="flex flex-wrap gap-5 xl:gap-7.5">
                <IndexButton title="Go to categories" url="/bookSetting/category" />
              </div>
              {/* button end */}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="p-6.5">
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  
                  <AsyncSelectDropdown
                    label="Parent Category"
                    selectedOption={selectedOptions}
                    setSelectedOption={setSelectedOptions}
                    getOptions={fetchParentCategories}
                    setFieldValue={setFieldValue}
                    fieldName="parent_id"
                    isLoading={false}
                    isFullWidth={false}
                    errorVal={errors.parent_id && touched.parent_id ? errors.parent_id : ""}
                  />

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

export default CategoryEdit;
