"use client";
import { useFormik } from "formik";
import IndexButton from "@/components/Buttons/IndexButton";
import SaveButton from "@/components/Buttons/SaveButton";
import ContentLoader from "@/components/ContentLoader";
import InputField from "@/components/FormElements/advancedFields/InputField";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { removeCredential } from "@/services/authServices";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import DropzoneField from "@/components/FormElements/fileUpload/DropzoneField";
import SwitchInput from "@/components/FormElements/switch/SwitchInput";
import { ExtentaBookAdd } from "@/types/interfaces/extentaBook/extentaBookAdd";
import ExtentaBookAddHook from "@/hooks/extentaBook/extentaBookAddHook";
import { extentaBookSchema } from "@/app/validation/extentaBookSchema";
import AsyncSelectDropdown from "@/components/FormElements/select/AsyncSelectDropdown";
import dynamic from "next/dynamic";
import SmContentLoader from "@/components/SmContentLoader";
import { getExtentaBook, updateExtentaBook } from "@/services";
import "react-quill/dist/quill.snow.css"; // Include CSS for styling
import ExtentaBookCommonHook from "@/hooks/extentaBook/extentaBookCommonHook";
import { useRouter } from "next/navigation";

const ReactQuill = dynamic(() => import("react-quill"), {
  ssr: false, // This will only import ReactQuill on the client-side
  loading: () => <SmContentLoader />, // Optional loading component
});

const initialValues: ExtentaBookAdd = {
  title: "",
  reference: "",
  code: "",
  file: null,
  thumbnail: null,
  thumbnail_path: "",
  year: "",
  isbn: "",
  description: "",
  extenta: 0,
  university: 0,
  course: 0,
  semester: 0,
  status: 0,
};

const EditExtentaBook = ({ params }: { params: { id: string } }) => {
  const {
    isLoading,
    setIsLoading,
    uploadedFile,
    setUploadedFile,
    uniSelectedOption,
    setUniSelectedOption,
    courseSelectedOption,
    setCourseSelectedOption,
    semesterSelectedOption,
    setSemesterSelectedOption,
    extentaSelectedOption,
    setExtentaSelectedOption,
    getCourses
  } = ExtentaBookAddHook();
  const [extentaBook,setExtentaBook] = useState<ExtentaBookAdd | null>(null);

  const router = useRouter();

  const fetchExtentaBook = async ({id}:{id:number}) => {
    try {
      const result = await getExtentaBook(id);
      if (result.status == 200) {
        const response = await result.json();
        const resData=response.data;
        setExtentaBook(resData);       
        setUniSelectedOption({
          value: resData.university.id,
          label: resData.university.name,
        });
        setFieldValue("university", resData.university.id);
        setCourseSelectedOption({
          value: resData.course.id,
          label: resData.course.name,
        });
        setFieldValue("course", resData.course.id);
        setSemesterSelectedOption({
          value: resData.semester.id,
          label: resData.semester.name,
        });
        setFieldValue("semester", resData.semester.id);
        setExtentaSelectedOption({
          value: resData.extenta.id,
          label: resData.extenta.title,
        });
        setFieldValue("extenta", resData.extenta.id);
        setUploadedFile(resData.file);
        setFieldValue("title", resData.title);
        setFieldValue("code", resData.code);
        setFieldValue("year", resData.year);
        setFieldValue("isbn", resData.isbn);
        setFieldValue("description", resData.description);
        setFieldValue("reference", resData.reference);
        setFieldValue("status", resData.status);
      }
    } catch (error) {
      console.error("Exception fetching extenta book:", error);
      toast.error("Exception fetching extenta book:" + error);
      return;
    }
  }

  useEffect(() => {
    if (params.id) {
      fetchExtentaBook({id:Number(params.id)});
    }
   
  }, [params.id]);

  useEffect(() => {
    if(extentaBook){
      setFieldValue('thumbnail_path',extentaBook.thumbnail_path);
    }
  }, [extentaBook]);

  const { getUniversities, getSemesters, getExtentas } =
    ExtentaBookCommonHook();

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
  } = useFormik({
    initialValues,
    validationSchema: extentaBookSchema,
    onSubmit: async (values, action) => {
      setIsLoading(true);
      try {
        const formData = new FormData();
        formData.append("title", values.title);
        formData.append("code", values.code || "");
        if(values.university!=null && values.university!=undefined && values.university!){
            formData.append("university",values.university.toString());
        }
        if(values.course!=null && values.course!=undefined && values.course!){
            formData.append("course",values.course.toString());
        }
        if(values.semester!=null && values.semester!=undefined && values.semester!){
            formData.append("semester",values.semester.toString());
        }
        if(values.extenta!=null && values.extenta!=undefined){
            formData.append("extenta",values.extenta.toString());
        }
        formData.append("year", values.year || "");
        formData.append("isbn", values.isbn || "");
        formData.append("description", values.description || "");
        formData.append("reference", values.reference || "");
        formData.append("status", values.status ? 'true' : 'false');

        formData.append("file", values.file || "");
        formData.append("thumbnail", values.thumbnail || "");
        console.log("values=====", values);

        const result = await updateExtentaBook(formData, Number(params.id));
        setIsLoading(false);
        const response = await result.json();
        console.log("response=====", response);

        // check if the user is not authorized
        if (response.statusCode == 401) {
          removeCredential();
          return router.push("/signin");
        }

        if (result.status == 200 || result.status == 201) {
          action.resetForm();
          toast.success(response.message);
          return router.push("extenta/extentaBook");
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
        console.error("Exception submitting in addForm form:", error);
        toast.error("Exception submitting in addForm form:" + error);
        return;
        // Handle login errors
      }
    },
  });

  const handleEditorChange = (value: string, index: number) => {
    setFieldValue("description", value);
  };

  return (
    <DefaultLayout>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <div className="flex flex-col gap-9">
          {/* <!-- Contact Form --> */}
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <div className="flex-column flex flex-wrap items-center justify-between border-b border-stroke px-6.5 py-5 dark:border-strokedark md:flex-row">
              <h3 className="font-medium text-black dark:text-white">
                Edit Extenta Book
              </h3>
              {/* index button */}
              <div className="flex flex-wrap gap-5 xl:gap-7.5">
                <IndexButton title="Go to books" url="/extenta/extentaBook" />
              </div>
              {/* button end */}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="p-6.5">
                <div className="mb-4.5 flex items-center space-x-4">
                  <DropzoneField
                    setUploadedFile={setUploadedFile}
                    uploadedFile={uploadedFile}
                    setFieldValue={setFieldValue}
                    coverUrl={values.thumbnail_path}
                  />
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <InputField
                    label="Title"
                    placeholder="Enter title"
                    isRequired={true}
                    fieldName="title"
                    errorVal={errors.title && touched.title ? errors.title : ""}
                    isFullWidth={false}
                    value={values.title || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />

                  <InputField
                    label="Code"
                    placeholder="Enter coode..."
                    isRequired={false}
                    fieldName="code"
                    errorVal={errors.code && touched.code ? errors.code : ""}
                    isFullWidth={false}
                    value={values.code || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <AsyncSelectDropdown
                    selectedOption={uniSelectedOption}
                    setSelectedOption={setUniSelectedOption}
                    getOptions={getUniversities}
                    label="University"
                    setFieldValue={setFieldValue}
                    placeholder="Type & Select university..."
                    isRequired={true}
                    fieldName="university"
                    isFullWidth={false}
                    errorVal={
                      errors.university && touched.university
                        ? errors.university
                        : ""
                    }
                  />

                  <AsyncSelectDropdown
                    selectedOption={courseSelectedOption}
                    setSelectedOption={setCourseSelectedOption}
                    getOptions={getCourses}
                    label="Course"
                    setFieldValue={setFieldValue}
                    placeholder="Type & Select course..."
                    isRequired={true}
                    fieldName="course"
                    isFullWidth={false}
                    errorVal={
                      errors.course && touched.course ? errors.course : ""
                    }
                  />
                </div>
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <AsyncSelectDropdown
                    selectedOption={semesterSelectedOption}
                    setSelectedOption={setSemesterSelectedOption}
                    getOptions={getSemesters}
                    label="Semester"
                    setFieldValue={setFieldValue}
                    placeholder="Type & Select semester..."
                    isRequired={true}
                    fieldName="semester"
                    isFullWidth={false}
                    errorVal={
                      errors.semester && touched.semester
                        ? errors.semester
                        : ""
                    }
                  />

                  <AsyncSelectDropdown
                    selectedOption={extentaSelectedOption}
                    setSelectedOption={setExtentaSelectedOption}
                    getOptions={getExtentas}
                    label="Extenta"
                    setFieldValue={setFieldValue}
                    placeholder="Type & Select extenta..."
                    isRequired={true}
                    fieldName="extenta"
                    isFullWidth={false}
                    errorVal={
                      errors.extenta && touched.extenta
                        ? errors.extenta
                        : ""
                    }
                  />
                </div>
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <InputField
                    label="Year"
                    placeholder="Enter year"
                    isRequired={true}
                    fieldName="year"
                    errorVal={errors.year && touched.year ? errors.year : ""}
                    isFullWidth={false}
                    value={values.year || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />

                  <InputField
                    label="ISBN"
                    placeholder="Enter ISBN"
                    isRequired={false}
                    fieldName="isbn"
                    errorVal={errors.isbn && touched.isbn ? errors.isbn : ""}
                    isFullWidth={false}
                    value={values.isbn || ""}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <InputField
                    label="Reference"
                    placeholder="Enter reference..."
                    isRequired={false}
                    fieldName="reference"
                    errorVal={
                      errors.reference && touched.reference
                        ? errors.reference
                        : ""
                    }
                    isFullWidth={false}
                    value={values.reference || ""}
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

                <div className="mb-4.5 flex gap-6 xl:flex-col w-full">
                  <label className="block text-sm font-medium text-black dark:text-white">
                    {`Description`}{" "}
                  </label>

                  <ReactQuill
                    theme="snow"
                    onChange={(value) => handleEditorChange(value, 0)}
                    value={values.description || ""}
                    modules={{
                      toolbar: [
                        [{ header: [1, 2, false] }],
                        ["bold", "italic", "underline"],
                        [{ list: "ordered" }, { list: "bullet" }],
                        ["link", "image"], // Customize toolbar as needed
                      ],
                    }}
                  />
                  {errors.description && (
                    <span className="text-red">{errors.description}</span>
                  )}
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

export default EditExtentaBook;
