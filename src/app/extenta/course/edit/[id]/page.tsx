"use client";
import React, { useEffect, useState } from "react";
import IndexButton from "@/components/Buttons/IndexButton";
import SaveButton from "@/components/Buttons/SaveButton";
import ContentLoader from "@/components/ContentLoader";
import InputField from "@/components/FormElements/advancedFields/InputField";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { getCourse, removeCredential, updateCourse } from "@/services";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import SwitchInput from "@/components/FormElements/switch/SwitchInput";
import { courseSchema } from "@/app/validation/courseSchema";
import MultiSelectDropdownWithCreate from "@/components/FormElements/select/MultiSelectDropdownWithCreate";
import CourseAddHook from "@/hooks/course/courseAddHook";
import { FilterDropdownOption } from "@/types/interfaces/Filter/filterDropdownOption";
import { CourseAddModel } from "@/types/interfaces/course/courseAddModel";

const initialValues: CourseAddModel = {
  name: "",
  courseCode: "",
  status: true,
  universityIds:[]
};

const CourseEdit = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [uniSelctedOptions, setUniSelectedOptions] = useState<FilterDropdownOption[]>([]);
  const {uniLoader,createUniversity,getUniversities}=CourseAddHook();
  const [course, setCourse] = useState<CourseAddModel | null>(null);

  const getCourseData = async (id: number) => {
    setIsLoading(true);
    try {
      const result = await getCourse(id || 0);
      setIsLoading(false);
      const response = await result.json();
      const resData = response.data;

      if (response.statusCode == 401) {
        removeCredential();
        return router.push("/signin");
      }

      if (result.status == 200 || result.status == 201) {
        if(resData.universities){
          const uniData=resData.universities.map((uni:any)=>{
            return {label:uni.name,value:uni.id};
          });
          setUniSelectedOptions(uniData);
        }
        setCourse({
            name: resData.name,
            courseCode: resData.courseCode,
            status: resData.status,
            universityIds: resData.universities.map((uni:any)=>uni.id),
        });
        setIsLoading(false);
        return;
      } else {
        toast.error(response.message);
        setIsLoading(false);
        return;
      }

      // Handle successful login response
    } catch (error) {
      console.error("Exception:course data load:", error);
      toast.success("Exception:course data load: " + error);
      setIsLoading(false);
      return;
      // Handle login errors
    }
  };

    const {
      values,
      errors,
      touched,
      setFieldValue,
      handleBlur,
      handleChange,
      handleSubmit,
    } = useFormik({
      initialValues: course || initialValues,
      validationSchema: courseSchema,
      enableReinitialize: true,
      onSubmit: async (values,action) => {
        setIsLoading(true);
        try {
          const result = await updateCourse(values,parseInt(params.id) || 0);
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
            return router.push("/extenta/course");
          } else {
            if(response.statusCode == 400){
              const mesg=Object.values(response.message).join(' ');
              toast.error(mesg);
                setIsLoading(false);
              return;
            }else{
                toast.error(response.message);
            setIsLoading(false);
                return;
            }
          }

          // Handle successful login response
        } catch (error) {
          console.error("Exception submitting in course editForm form:", error);
          toast.error("Exception submitting in course editForm form:" + error);
          return;
          // Handle login errors
        }
      },
    });

    useEffect(() => {
        getCourseData(parseInt(params.id));
      },[params.id]);

  return (
    <DefaultLayout>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <div className="flex flex-col gap-9">
          {/* <!-- Contact Form --> */}
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <div className="flex-column flex flex-wrap items-center justify-between border-b border-stroke px-6.5 py-5 dark:border-strokedark md:flex-row">
              <h3 className="font-medium text-black dark:text-white">
                Edit Course
              </h3>
              {/* index button */}
              <div className="flex flex-wrap gap-5 xl:gap-7.5">
                <IndexButton title="Go to courses" url="/extenta/course" />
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

                <InputField
                    label="Course Code"
                    placeholder="Enter code"
                    isRequired={true}
                    fieldName="courseCode"
                    errorVal={errors.courseCode && touched.courseCode ? errors.courseCode : ""}
                    isFullWidth={false}
                    value={values.courseCode}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />

                  </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">

                <MultiSelectDropdownWithCreate
                    isLoading={uniLoader}
                    selectedOptions={uniSelctedOptions}
                    setSelectedOptions={setUniSelectedOptions}
                    getOptions={getUniversities}
                    optionCreate={createUniversity}
                    label="Universities"
                    setFieldValue={setFieldValue}
                    placeholder="Type to select universities..."
                    isRequired={true}
                    fieldName="universityIds"
                    isFullWidth={false}
                    errorVal={
                      errors.universityIds && touched.universityIds
                        ? errors.universityIds
                        : ""
                    }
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
              <SaveButton label="Update" />
              {/* </div> */}
            </form>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default CourseEdit;
